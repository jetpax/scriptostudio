# Writing Apps

An App is one JavaScript file, an ES module. It exports three things:

- `__EXTENSION_META__`: what the App is, and its panels.
- `__DEVICE_FILES__`: its board side, the files Studio writes to the board. An App with no board side leaves it out.
- A default export, `App(studio)`, which returns a component for each panel.

See [Apps](index.md) for what installing one does.

## A whole App

Hello Board has one panel. Its board side streams how long the board has been up, and gives agents a tool that greets someone. The panel shows the one and calls the other. Save it as `hello-board.bundle.js`:

```js
export const __EXTENSION_META__ = {
  id: 'hello-board',
  name: 'Hello Board',
  version: [0, 1, 0],
  contract: 2,
  description: 'Shows how long the board has been up, and greets someone from the board.',
  icon: 'dashboard',
  menu: [{ id: 'main', label: 'Hello Board', icon: 'dashboard' }],
  board: { folder: 'hello_board', run_at_boot: true },
}

// String.raw keeps the Python's "\n" as it is written
export const __DEVICE_FILES__ = {
  '/lib/ext/hello_board/main.py': String.raw`import asyncio, time
from lib.sys import streams

async def run():
    while True:
        streams.app_write("hello-board", ("%d\n" % (time.ticks_ms() // 1000)).encode())
        await asyncio.sleep(1)
`,
  '/lib/ext/hello_board/tools/greet.py': String.raw`# === START_CONFIG_PARAMETERS ===
dict(
    info=dict(
        name="Greet",
        description="Says hello to someone.",
        effects=dict(readOnly=True, destructive=False, openWorld=False),
    ),
    args=dict(
        name=dict(label="Who to greet", type=str, value="world"),
    ),
)
# === END_CONFIG_PARAMETERS ===

async def run(args, job):
    return {"text": "Hello, %s!" % args.name}
`,
}

export default function App(studio) {
  const { html, signal, useEffect, device, ui, Panel, toast } = studio
  const up = signal(null)       // seconds, as the board last said
  const name = signal('world')
  const said = signal('')

  async function greet() {
    try {
      const answer = await device.call('hello_board_greet', { name: name.value })
      said.value = answer.text
    } catch (e) {
      toast(e.message, 'error')
    }
  }

  function Main() {
    // The board's stream while this panel shows: lines of text, the newest last
    useEffect(() => {
      const decoder = new TextDecoder()
      let tail = ''
      return device.listen('hello-board', (bytes, lost) => {
        const lines = ((lost ? '' : tail) + decoder.decode(bytes)).split('\n')
        tail = lines.pop()          // the start of a line the next frame finishes
        if (lost) lines.shift()     // after a gap, the first line may be only part of one
        if (lines.length) up.value = Number(lines[lines.length - 1])
      })
    }, [])

    if (!device.connected.value) return html`<${Panel} title="Hello Board"><p>Connect a board.</p><//>`
    return html`
      <${Panel} title="Hello Board">
        <${ui.Card} title="This board">
          <${ui.Stat} label="Up for" value=${up.value ?? '…'} unit="s" />
        <//>
        <${ui.Card} title="Greet">
          <${ui.Field} label="Name">${id => html`
            <${ui.TextInput} id=${id} value=${name.value} onInput=${v => { name.value = v }} />`}<//>
          <${ui.Button} variant="primary" onClick=${greet}>Greet<//>
          ${said.value ? html`<p>${said.value}</p>` : null}
        <//>
      <//>`
  }

  return { main: Main }
}
```

When you install it, Studio writes the two files into `/lib/ext/hello_board/`, records the App on the board, sets it to run at startup and starts `main.py`. The tool appears to agents as `hello_board_greet`, and the panel calls it by the same name.

## `__EXTENSION_META__`

Studio refuses a bundle with no `id`, with a `contract` other than `2`, or with no panels.

| Field | What it is |
|---|---|
| `id` | Lowercase letters, digits and hyphens. The board records the App under it, and names its tools after it, with hyphens as underscores. |
| `name` | Its name in the sidebar and in Browse. |
| `version` | `[major, minor, patch]`. See [Versioning](versioning.md). |
| `contract` | `2`. |
| `description` | A sentence or two, for its card in Browse. |
| `icon` | An icon's name, from the ones Studio carries. The [App API](app-api.md#icons) lists them. |
| `iconSvg` | An icon of its own, as SVG text, for one Studio doesn't carry. It takes the place of `icon`. |
| `menu` | Its panels, in order. See below. |
| `styles` | CSS for its panels, as text. See [App API](app-api.md#styles). |
| `requires` | What it needs of the board. See below. |
| `board` | Where its board side goes. See below. |

### menu

Each entry is one panel:

| Field | What it is |
|---|---|
| `id` | The key of its component in what `App(studio)` returns. An entry with no component is left out. |
| `label` | Its name in the sidebar, for an App with several panels, and on a row of tabs. |
| `short` | A shorter name, for the tabs along the foot of a phone's screen. |
| `icon` | Its icon, by name, as for the App's `icon`. |
| `tab_of` | Another panel's `id`. This panel isn't listed in the sidebar: it's a tab on that panel's page. |
| `tab` | Its name on that row of tabs, where it differs from `label`. |
| `needs` | A ScriptO's id, or a capability. The panel is listed only while the connected board has it. |
| `under` | Another panel's `id`. This panel isn't listed in the sidebar: you reach it from that panel, with `studio.show`. |

### requires

| Field | What it is |
|---|---|
| `botiq` | The botIQ versions it runs on, as a semver range, such as `'>=3.0.21'`. |
| `needs` | Capabilities the board must have, such as `['display']`. Without one, the install stops. |
| `wants` | Capabilities it uses where the board has them. Without one, the install goes on and says what won't work. |

Capabilities are named as the board's `device_info` lists them under `capabilities`: `display`, `touch`, `audio`, `bluetooth`, `can`, `sdcard` and so on.

### board

| Field | What it is |
|---|---|
| `folder` | Its folder under `/lib/ext/`. Use a name Python can import: lowercase letters, digits and underscores, as in `smart_gbw` for `smart-gbw`. |
| `run_at_boot` | `true` to start its `main.py` at every boot. |
| `prune` | `true` if its folder holds only what it ships. An update then takes away the files an earlier version left there. Leave it out if the App keeps data in its folder. |

## `__DEVICE_FILES__`

An object from each file's path on the board to its contents: text, or `{ b64: '…' }` for a binary file such as a compiled `.mpy` or a font.

- `/lib/ext/<folder>/main.py` is the App's own work.
- `/lib/ext/<folder>/tools/<name>.py` is a tool, for agents and for the App's panels.
- Anything else in the folder is a module, imported as `lib.ext.<folder>.<module>`.
- A path under `/sd/` goes on the SD card where the board has one.

Studio writes these only for an App with `board`. When a module comes as `.mpy`, Studio takes away the `.py` an earlier version left beside it. [Device libraries](device-libraries.md) has what the board side can use.

## App(studio)

The default export is a function. Studio calls it once, as it loads the App, with the [`studio` object](app-api.md). It returns an object with a component for each menu `id`.

- Studio draws each component as a Preact component, so it can use the hooks `studio` gives: `useState`, `useEffect`, `useRef` and `useSignal`.
- Each panel draws itself inside `studio.Panel`, which gives it a head with its title and a body that scrolls.
- Draw with `studio.html` and the parts in `studio.ui`. Use these, not a copy of Preact of your own: the hooks must be Studio's.
- Keep what the panels share in signals made in `App`. A component that reads a signal's `.value` draws again when it changes.
- The object may also have `$label(english)`, a function that gives a menu entry's `label`, `short` or `tab` in the page's language. Studio calls it each time it draws the menu.

## Trying it

1. Serve the file from your computer. Studio fetches it from another address, so the server must send `Access-Control-Allow-Origin: *`. Chrome also wants `Access-Control-Allow-Private-Network: true` before a page on the internet can reach your computer. This Node script does both:

    ```js
    // serve.mjs: node serve.mjs
    import { createServer } from 'node:http'
    import { readFile } from 'node:fs/promises'

    createServer(async (req, res) => {
      res.setHeader('Access-Control-Allow-Origin', '*')
      res.setHeader('Access-Control-Allow-Private-Network', 'true')
      if (req.method === 'OPTIONS') return res.writeHead(204).end()
      try {
        const body = await readFile('hello-board.bundle.js')
        res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' }).end(body)
      } catch {
        res.writeHead(404).end()
      }
    }).listen(8766, '127.0.0.1')
    ```

2. Open Studio with the file's address after `?app=`:

    ```
    https://scriptostudio.com/app/?app=http://localhost:8766/hello-board.bundle.js
    ```

    Studio loads the App for this visit. It keeps nothing in this browser until the App is on a board: from then on, a browser that connects to that board gets the App from it, as with any App.

3. Connect a board and open **Browse**. The App is under **In this browser**. Click **Install on this board**. Its panel shows in the sidebar once its board side is on the board.

After a change, reload the page. To put a changed board side on the board, bump `version` first: Browse offers **Update the board** only when this browser's version is newer than the board's.

## Building a larger App

A larger App is written as several files and bundled into one. The Apps on ScriptoHub each have a short `build.mjs` for this, laid out like so:

```
my-app/
├── extension.json      # __EXTENSION_META__, as JSON
├── styles.css          # put in its styles
├── src/index.js        # export default function App(studio)
├── device/             # its folder on the board, file for file
│   ├── main.py
│   └── tools/
└── build.mjs
```

This build makes the bundle with [esbuild](https://esbuild.github.io/) (`npm install esbuild`):

```js
// build.mjs: node build.mjs writes build/<id>.bundle.js
import * as fs from 'node:fs'
import * as path from 'node:path'
import * as esbuild from 'esbuild'

const meta = JSON.parse(fs.readFileSync('extension.json', 'utf-8'))
meta.styles = fs.readFileSync('styles.css', 'utf-8')

const files = {}
const walk = (dir) => {
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name)
    if (fs.statSync(full).isDirectory()) walk(full)
    else if (name.endsWith('.py')) {
      const at = path.relative('device', full).split(path.sep).join('/')
      files[`/lib/ext/${meta.board.folder}/${at}`] = fs.readFileSync(full, 'utf-8')
    }
  }
}
walk('device')

const js = await esbuild.build({ entryPoints: ['src/index.js'], bundle: true, format: 'esm', write: false, minify: true })
fs.mkdirSync('build', { recursive: true })
fs.writeFileSync(`build/${meta.id}.bundle.js`, `export const __EXTENSION_META__ = ${JSON.stringify(meta)};
export const __DEVICE_FILES__ = ${JSON.stringify(files)};
${js.outputFiles[0].text}`)
```

Write `__DEVICE_FILES__` with `JSON.stringify(files)`, as here. The copy of the browser side that Studio leaves on the board is the bundle with that text taken out, so the board doesn't hold its files twice.

PFC and the Browser App also compile their modules to `.mpy` with `mpy-cross`, and put them in as `{ b64 }`. The `mpy-cross` must match the board's MicroPython. `main.py` and the tools stay as source, since the board reads them as text.

## Publishing

ScriptoHub's maintainers publish each App. They upload its bundle with the `extension.json` beside it, which gives ScriptoHub's listing the App's `version`, `contract`, `menu`, `requires` and `board`. Browse reads those to check an App against a board before it fetches it. Without `contract: 2` there, Browse lists the App under **Written for an earlier Studio**.

Bump the version before each upload, as [Versioning](versioning.md) says.

## Good habits

- Check `device.connected.value` and `device.has('<id>')` before calling the board, and say in the panel what's missing.
- Talk to the board through your App's tools rather than `exec`. Agents can use the same tools, and a tool can take as long as it needs.
- Keep your data outside the App's folder. Removing the App deletes its folder.

## Next

- [App API](app-api.md)
- [Device libraries](device-libraries.md)
- [Versioning](versioning.md)
