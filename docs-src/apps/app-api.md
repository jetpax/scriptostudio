# App API

`App(studio)` gets one object, `studio`. This page lists everything on it. [Writing Apps](writing-apps.md) shows it in use.

```js
export default function App(studio) {
  const { html, signal, device, ui, Panel, toast } = studio
  // …
}
```

## The view library

Studio is built with Preact, htm and Preact's signals. An App draws with the same ones.

| Name | What it is |
|---|---|
| `html` | Tagged templates for Preact: ``html`<${ui.Card} title="Live">…<//>` `` |
| `cx(...names)` | Class names joined with spaces, the empty ones left out. |
| `signal(value)` | State. A component that reads its `.value` draws again when it changes. |
| `computed(fn)` | A signal worked out from others. |
| `effect(fn)` | Runs `fn` now, and again whenever a signal it read changes. Returns a function that stops it. Studio stops it too when the App is replaced or removed. |
| `batch(fn)` | Several signal changes, counted as one. |
| `useState`, `useEffect`, `useRef` | Preact's hooks, for use inside a panel's component. |
| `useSignal(value)` | A signal that belongs to one component. |

In `html`, close a void tag (`<input />`), and write entities as the characters themselves, since htm doesn't decode them. Preact doesn't add `px` to a number in a style: write `` `${n}px` ``.

## Panel

Each panel draws itself inside `Panel`:

```js
html`<${Panel} title="Profiles" tools=${html`<${ui.Button} onClick=${add}>Add<//>`}>…<//>`
```

| Prop | What it does |
|---|---|
| `title` | The title in its head. |
| `tools` | Buttons on the right of its head. A phone has no room for them, so put what they do in the body too. |
| `state` | A chip that stays at every width, such as a machine's state. |
| `flush` | No padding round the body, for an editor or a chart that fills it. |
| `class` | More class names for the panel. |

## The kit: `ui`

The parts Studio is built from. Each takes `class`, except `Row`, `Stat`, `Facts`, `Dot`, `Legend` and `Menu`. `Button`, `TextInput`, `NumberInput`, `Select`, `Card` and `Chip` pass any other props on to their element, such as `onClick` and `disabled` on a `Button`.

| Part | Props |
|---|---|
| `Button` | `variant`: `'default'`, `'primary'`, `'outline'`, `'quiet'` or `'danger'`. `size`: `'m'` or `'l'`. |
| `Icon` | `name`, `size` (18 unless you say), `svg`: an SVG's text, in place of a named icon. |
| `Segmented` | One choice of a few, all shown. `options`: `[{ value, label, disabled }]`, `value`, `onChange(value)`, `tone`: `'plain'` or `'accent'`, `label`. |
| `Toggle` | On or off. `checked`, `onChange(on)`, `label`, `disabled`. |
| `Field` | A labelled control. `label`, `hint`, `error`. Its child is a function of the control's id: `` ${id => html`<${ui.TextInput} id=${id} />`} ``. |
| `TextInput` | `value`, `onInput(text)`. |
| `NumberInput` | `value`, `onInput(text)`, `unit`. The value stays text until you read it as a number. |
| `Select` | `value`, `onChange(value)`, `options`: `[{ value, label }]`. |
| `Card` | Groups related things. `title`, `actions`. |
| `Row` | One line in a card. `title`, `detail`, and its control as its child. |
| `Stat` | A reading. `label`, `value`, `unit`. |
| `Facts` | Names and values, aligned. `items`: `[[name, value]]`. |
| `Chip` | A small label. `tone` gives it a state light. |
| `Dot` | A state light. `tone`: `'ok'`, `'warn'`, `'danger'`, `'accent'` or `'idle'`. `pulse`. |
| `Tabs` | `tabs`: `[{ value, label }]`, `value`, `onChange(value)`. |
| `Dialog` | A question or short form. `open`, `onClose`, `title`, `actions` (the one that goes ahead last), `firm`: a click beside it doesn't close it. |
| `Sheet` | A panel that rises from the foot of the screen. `open`, `onClose`, `label`. |
| `Drawer` | A panel that slides in. `side`: `'left'` or `'right'`, `open`, `onClose`, `label`. |
| `ChartFrame` | A card for a chart. `title`, `legend`, `actions`. Its plot area fills what's left. |
| `Legend` | `items`: `[{ label, color, dashed }]`. |
| `Split` | Two panes with a divider that drags. `dir`: `'row'` or `'column'`, `id` (what its size is kept under), `size`, `min`, `max`, `open`. |
| `Menu` | A menu at a point, as a right-click gives. `at`: `{ x, y }`, `items`: `[{ icon, label, hint, tone, disabled, onPick }]`, with `'-'` for a dividing line and `tone: 'danger'` for a red item, `onClose`. |
| `toast` | The same as `studio.toast`. |

### Icons

`Icon`, an App's `icon` and a menu entry's `icon` take one of these names:

`activity`, `adjustments-alt`, `alert-triangle`, `apps`, `arrow-back-up`, `arrow-down`, `arrow-left`, `arrow-right`, `bluetooth`, `board`, `bolt`, `book`, `bug`, `bulb`, `car`, `car-crash`, `cell`, `chart-line`, `check`, `chevron-down`, `chevron-right`, `chevron-up`, `circle`, `clipboard`, `clock-cog`, `cloud-network`, `code`, `continue`, `copy`, `cpu`, `cup`, `cursor-text`, `dashboard`, `device-desktop`, `device-floppy`, `device-sd-card`, `dots`, `download`, `edit`, `external-link`, `file`, `file-download`, `file-plus`, `file-text`, `file-upload`, `filter`, `folder`, `folder-open`, `folder-plus`, `gps`, `hand-click`, `hash`, `home`, `info-circle`, `key`, `language`, `layout-bottombar-collapse`, `layout-navbar-collapse`, `layout-sidebar-left-collapse`, `link`, `list`, `lock`, `maximize`, `menu`, `message`, `message-2`, `minimize`, `moon`, `network`, `packages`, `pen`, `phone`, `pin`, `player-play`, `player-skip-forward`, `player-stop`, `player-track-next`, `plug-connected`, `plus`, `refresh`, `refresh-alert`, `reset`, `robot`, `robot-face`, `run`, `save`, `scale`, `script`, `settings`, `shield-chevron`, `sidebar-right`, `signal-4g`, `sliders`, `square`, `step`, `step-in`, `step-into`, `step-out`, `stop`, `terminal`, `topology-bus`, `trash`, `unlink`, `upload`, `usb`, `wifi`, `x`.

For any other icon, give its SVG: `iconSvg` in `__EXTENSION_META__`, or `svg` on `Icon`.

## toast(text, kind)

Says something briefly at the foot of the screen. `kind` is `'ok'`, or `'error'`, which stays longer.

## show(panelId)

Shows another of this App's panels.

## asked

For an appliance's store page. When the page was opened to get an App, as in `?get=<slug>` from the store's **Get it**, `asked` is a signal holding that ScriptoHub slug; otherwise it holds `null`. Studio opens the panel the appliance's record names as `app.gets`. The App offers the asked-for thing there, and sets `asked` to `null` once it's done with it.

## language and setLanguage(code)

`language` is a signal: the code of the language Studio's words are in, such as `'en'`. `setLanguage(code)` fetches Studio's words in that language and switches to it. It settles `true`, or `false` if Studio has none in that language. An App for a device that has a language of its own sets Studio's to match.

## device

The connected board.

| Signal | What it holds |
|---|---|
| `connected` | Whether a board is connected. |
| `link` | `'off'`, `'connecting'`, `'on'` or `'reconnecting'`. |
| `info` | What the board's `device_info` tool says: its board, chip, identity, capabilities, firmware and platform. |
| `scriptos` | What its `scriptos_list` tool says: a row for each ScriptO and each App's board side, with `id`, `version`, `folder` and `tools`, and for one with a `main.py`, `state`, `run_at_boot`, `restarts` and `error`. |

### call(name, args, timeoutMs)

Calls one of the board's tools and returns its answer: parsed if it's JSON, as text if not. If the board refuses the call or the tool fails, it throws, with the board's words as the message. `args` is `{}` unless you give it. It gives up after 30 seconds unless you give `timeoutMs`.

```js
try {
  const answer = await device.call('hello_board_greet', { name: 'Ada' })
  said.value = answer.text
} catch (e) {
  toast(e.message, 'error')
}
```

A tool that prints adds what it printed after its answer, which then comes back as text.

### exec(code)

Runs Python at the board's prompt and returns what it printed: parsed if it's JSON, as text if not, `null` if nothing. An error throws, with the last line of its traceback. It gives up after 30 seconds. Its output doesn't go to Studio's terminal.

```js
const free = await device.exec('import os\ns = os.statvfs("/")\nprint(s[0] * s[3])')
```

### listen(name, onData)

Hears what the board's code sends on the stream called `name`, with `streams.app_write(name, data)` ([Device libraries](device-libraries.md#streaming-to-a-panel)). Returns a function that stops listening.

`onData(bytes, lost)` gets each frame as a `Uint8Array`, and how many bytes the board dropped just before it. The stream is lossy: when the link can't keep up, the board drops the oldest bytes rather than wait. A frame may hold several writes, or part of one, so send records of a fixed size, or lines.

It opens while a board is connected, and again after the board reconnects. Studio stops it when the App is replaced or removed. To listen only while a panel shows, call it in a `useEffect` and return what it returns, as [Hello Board](writing-apps.md#a-whole-app) does:

```js
useEffect(() => device.listen('hello-board', onData), [])
```

### saveFile(path, data, onProgress)

Writes a file on the board through its file stream: binary, with flow control, and far quicker than a tool call. `data` is text or a `Uint8Array`. `onProgress(percent)` is optional, given 0 to 100. It settles when the board has the whole file, which replaces the old one in one step.

### loadFile(path, onProgress)

Reads a file off the board through the same stream, as a `Uint8Array`. For text, `new TextDecoder().decode(bytes)`.

### has(id)

Whether the board has the ScriptO, or the App's board side, called `id`. A component that asks draws again when the answer changes.

### putOnBoard(onProgress)

Puts this App's board side, as this browser has it, on the connected board: the same as **Update the board** in Browse. Use it in a panel that finds the board without its board side, or with an older one. `onProgress(line)` is optional, given a line such as `"24%"`. It settles once the board side is running there, and throws why if it couldn't be put on.

Once an App is replaced by a newer copy or removed, the old copy's `call`, `exec`, `saveFile`, `loadFile` and `putOnBoard` are refused.

## agent

The Agent beside the App. Nothing is sent until the person sends it.

| Function | What it does |
|---|---|
| `attach({ label, text })` | Puts something with the person's next question. `label` is what they see, `text` what the agent reads. |
| `ask(question, attached)` | Opens the Agent with `question` written in its box. `attached`, `{ label, text }`, is optional. |

```js
agent.ask('Why did this shot run fast?', { label: 'Shot 12', text: JSON.stringify(shot) })
```

## Styles

`styles` in `__EXTENSION_META__` is CSS, added after the kit's and the shell's. Use the theme's custom properties, so the App follows light and dark and a product's colours: `--surface-0` to `--surface-3`, `--line`, `--text`, `--text-muted`, `--accent`, `--action`, `--ok`, `--warn`, `--danger`, `--space-1` to `--space-6`, `--radius-s`, `--radius-m`, `--radius-l`, `--font-sans`, `--font-mono`, and `--text-xs` to `--text-xl`.

Start your class names with a prefix of your own, as PFC's start with `pfc-`, so they don't meet Studio's or another App's.
