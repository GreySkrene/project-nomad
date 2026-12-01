import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const baseUrl = (process.argv[2] || 'http://localhost:8080').replace(/\/$/, '')
const screenshotPath = process.argv[3] ? resolve(process.argv[3]) : null
const edgeCandidates = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
]
const edgePath = process.env.NOMAD_EDGE_PATH || edgeCandidates.find(existsSync)
assert.ok(edgePath, 'Microsoft Edge was not found; set NOMAD_EDGE_PATH to its executable.')

const pause = (milliseconds) =>
  new Promise((resolvePause) => setTimeout(resolvePause, milliseconds))

async function retry(action, attempts = 80) {
  let lastError
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await action()
    } catch (error) {
      lastError = error
      await pause(100)
    }
  }
  throw lastError
}

const port = await new Promise((resolvePort, reject) => {
  const server = createServer()
  server.once('error', reject)
  server.listen(0, '127.0.0.1', () => {
    const address = server.address()
    const value = typeof address === 'object' && address ? address.port : null
    server.close((error) => (error ? reject(error) : resolvePort(value)))
  })
})
assert.ok(port, 'Could not reserve a local DevTools port.')

const profile = mkdtempSync(join(tmpdir(), 'nomad-route-overlay-audit-'))
const edge = spawn(
  edgePath,
  [
    '--headless=new',
    '--no-first-run',
    '--no-default-browser-check',
    '--remote-allow-origins=*',
    '--enable-unsafe-swiftshader',
    '--use-angle=swiftshader',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: 'ignore', windowsHide: true }
)

let socket
try {
  await retry(async () => {
    const response = await fetch(`http://127.0.0.1:${port}/json/version`)
    assert.equal(response.ok, true)
  })

  const targetResponse = await fetch(
    `http://127.0.0.1:${port}/json/new?${encodeURIComponent('about:blank')}`,
    { method: 'PUT' }
  )
  assert.equal(targetResponse.ok, true, 'Could not create an isolated browser tab.')
  const target = await targetResponse.json()

  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolveOpen, reject) => {
    socket.addEventListener('open', resolveOpen, { once: true })
    socket.addEventListener('error', reject, { once: true })
  })

  let nextId = 0
  const pending = new Map()
  const exceptions = []
  const consoleErrors = []
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)
    if (!message.id) {
      if (message.method === 'Runtime.exceptionThrown') {
        exceptions.push(message.params?.exceptionDetails?.text || 'Unspecified browser exception')
      }
      if (message.method === 'Runtime.consoleAPICalled' && message.params?.type === 'error') {
        consoleErrors.push(
          (message.params.args || [])
            .map((argument) => argument.value || argument.description || '')
            .join(' ')
        )
      }
      return
    }
    if (!pending.has(message.id)) return
    const { resolve: resolveCommand, reject, timeout } = pending.get(message.id)
    pending.delete(message.id)
    clearTimeout(timeout)
    if (message.error) reject(new Error(message.error.message))
    else resolveCommand(message.result)
  })

  const send = (method, params = {}) =>
    new Promise((resolveCommand, reject) => {
      const id = ++nextId
      const timeout = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`Edge DevTools command timed out: ${method}`))
      }, 30_000)
      pending.set(id, { resolve: resolveCommand, reject, timeout })
      socket.send(JSON.stringify({ id, method, params }))
    })

  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })
    if (result.exceptionDetails) {
      throw new Error(
        result.exceptionDetails.exception?.description || result.exceptionDetails.text
      )
    }
    return result.result.value
  }

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  })
  await send('Page.navigate', { url: `${baseUrl}/maps` })

  await retry(async () => {
    const ready = await evaluate(`document.body.innerText.includes('Routes')`)
    assert.equal(ready, true)
  })
  await pause(2_000)

  await evaluate(`(() => {
    localStorage.removeItem('nomad:route-draft');
    localStorage.removeItem('nomad:last-route-result');
    localStorage.removeItem('nomad:last-route-selection');
    const routes = [...document.querySelectorAll('button')].find((button) =>
      button.textContent.includes('Routes')
    );
    if (!routes) throw new Error('Routes button was not found.');
    routes.click();
  })()`)

  await retry(async () => {
    const ready = await evaluate(
      `document.body.innerText.includes('Offline routing ready') && !!document.querySelector('[aria-label="Start coordinates"]')`
    )
    assert.equal(ready, true)
  })

  const setCoordinate = async (label, value) => {
    await evaluate(`(() => {
      const input = document.querySelector('[aria-label="${label}"]');
      if (!input) throw new Error('${label} input was not found.');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, '${value}');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    })()`)
  }

  await setCoordinate('Start coordinates', '40.6097, -111.9391')
  await setCoordinate('Destination coordinates', '38.4494, -112.2308')

  await retry(async () => {
    const enabled = await evaluate(`(() => {
      const button = [...document.querySelectorAll('button')].find((candidate) =>
        candidate.textContent.includes('Calculate offline route')
      );
      return !!button && !button.disabled;
    })()`)
    assert.equal(enabled, true)
  })

  await evaluate(`(() => {
    const button = [...document.querySelectorAll('button')].find((candidate) =>
      candidate.textContent.includes('Calculate offline route')
    );
    if (!button) throw new Error('Calculate route button was not found.');
    button.click();
  })()`)

  await retry(async () => {
    const routeReady = await evaluate(`(() => ({
      hasSummary: /\\d+\\.\\d+ miles/.test(document.body.innerText),
      hasError: !!document.querySelector('[role="alert"]'),
      bodyText: document.body.innerText
    }))()`)
    assert.equal(routeReady.hasError, false, routeReady.bodyText)
    assert.equal(routeReady.hasSummary, true)
  }, 200)
  await pause(2_000)

  const capture = await send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: false,
  })
  const screenshot = Buffer.from(capture.data, 'base64')
  if (screenshotPath) writeFileSync(screenshotPath, screenshot)

  // The selected route is painted #f97316 at 95% opacity. Inspect only the map
  // body left of the route panel/header so orange controls cannot satisfy this
  // visual assertion. Antialiasing and the underlying map cause small variation.
  const { data, info } = await sharp(screenshot)
    .extract({ left: 0, top: 120, width: 1000, height: 800 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  let routeColoredPixels = 0
  for (let offset = 0; offset < data.length; offset += info.channels) {
    const red = data[offset]
    const green = data[offset + 1]
    const blue = data[offset + 2]
    if (red >= 210 && green >= 65 && green <= 155 && blue <= 75 && red > green + 75) {
      routeColoredPixels += 1
    }
  }

  const summary = await evaluate(`(() => {
    const heading = [...document.querySelectorAll('h3')].find((element) =>
      /\\d+\\.\\d+ miles/.test(element.textContent)
    );
    return heading?.textContent.trim() || null;
  })()`)

  assert.deepEqual(exceptions, [], `Browser exceptions: ${exceptions.join(' | ')}`)
  assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join(' | ')}`)
  assert.ok(
    routeColoredPixels >= 250,
    `Expected a visible orange route overlay, found only ${routeColoredPixels} route-colored pixels.`
  )
  console.log(
    JSON.stringify(
      {
        summary,
        routeColoredPixels,
        browserExceptions: exceptions.length,
        consoleErrors: consoleErrors.length,
        screenshot: screenshotPath,
      },
      null,
      2
    )
  )
} finally {
  if (socket) socket.close()
  edge.kill()
  await pause(250)
  rmSync(profile, { recursive: true, force: true })
}
