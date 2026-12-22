# Device libraries

An App's board side is MicroPython in its folder, `/lib/ext/<folder>/`. It works as a [ScriptO](../scriptos/writing-scriptos.md) does: a `main.py` that does the App's own work, tools for agents, or both, and the modules they share. It runs with no browser connected. This page covers what it can use on the board.

## The folder

```
/lib/ext/<folder>/
├── main.py           # the App's own work
├── tools/
│   ├── <name>.py     # a tool, named <app>_<name>
│   └── _shared.py    # starts with _: a module the tools share, not a tool
└── <module>.py       # anything else
```

Import your own modules by their full path:

```python
from lib.ext.hello_board import helpers
```

A module can be compiled to `.mpy`, which loads quicker and takes less memory. `main.py` and the tools stay as source, since the board reads them as text.

## main.py

```python
import asyncio

async def run():
    while True:
        ...
        await asyncio.sleep(1)
```

- The board runs `run()` as a task. One interpreter runs everything, so await often. Code that holds the loop too long is stopped by the watchdog.
- If `run()` raises, the board starts it again. Its last error shows in `scriptos_list`.
- With `run_at_boot` in the App's `board`, it starts at every boot, before the network. If the board has crashed three boots in a row, it starts without its boot apps. A reset tries them again.
- Studio starts it when it installs or updates the App.

## Tools

A file in `tools/` is a tool. Its config block becomes the tool's description and arguments:

```python
# === START_CONFIG_PARAMETERS ===
dict(
    info = dict(
        name = "Read parameter",
        description = "What an agent reads to decide to use this.",
        effects = dict(readOnly=True, destructive=False, openWorld=False),
    ),
    args = dict(
        name = dict(label="Parameter name", type=str),
        pin = dict(label="Pin", type=list, optional=True),
        mode = dict(label="Mode", type=dict, items=dict(a="First", b="Second"), value="a"),
        ms = dict(label="Pulse length in ms", type=int, min=10, max=2000),
    ),
    safety = dict(max_calls_per_min=30, timeout_s=5, confirm=True),
)
# === END_CONFIG_PARAMETERS ===

async def run(args, job):
    job.progress(1, 2, "halfway")
    return {"value": args.ms}
```

- Its name is the App's id, with hyphens as underscores, then the file's name: `tools/greet.py` in `hello-board` is `hello_board_greet`.
- An argument's `type` is `str`, `int`, `float` or `bool`. `list` means a GPIO, with the board's pins as its choices. `dict` with `items` is a choice of those keys.
- `value` gives an argument a default. `optional=True` makes it `None` when left out. `min` and `max` bound a number.
- `effects` says what it does: `readOnly`, `destructive`, `openWorld`. One left out takes the cautious default.
- `safety` is optional. `timeout_s` stops the tool for any caller. `max_calls_per_min` and `confirm` bind agents only: with `confirm`, an agent has to pass `confirm: true`. Your panels aren't bound by them.
- `run(args, job)` gets the arguments as attributes: `args.ms`. It returns its answer: text as it is, anything else as JSON. `job.progress(done, total, message)` reports how far along it is.
- What a tool prints goes to its caller, after its answer, not to the terminal.
- A tool runs as a task, so it can take as long as it needs. A panel's `device.call` waits 30 seconds unless you give it longer.

A tool whose config block doesn't check out isn't offered. `scriptos_list` says why, under `tool_errors`.

## Streaming to a panel

`lib.sys.streams.app_write(name, data)` sends bytes to everyone listening on `name`. In the browser, a panel hears them with [`device.listen(name, onData)`](app-api.md#listenname-ondata).

```python
from lib.sys import streams

streams.app_write("hello-board", b"...")
```

It costs little when no one is listening, and never blocks. The stream is lossy: a listener that falls behind loses the oldest bytes. Send records of a fixed size, or lines, so the panel can find where each one starts.

## The board: lib.sys.board

Ask the board for its pins and buses by name, rather than writing in numbers:

```python
from lib.sys import board

led = board.pin("status_led")
scl = board.i2c("i2c0").scl
if board.has("display"):
    ...
```

`board.device(name)` gives a device's entry from the board's description, such as `board.device("touch")`.

## Settings: lib.sys.settings

```python
from lib.sys import settings

name = settings.get("hello_board.name", "world")
settings.set("hello_board.name", "Ada")
settings.save()
```

Settings are kept in `/settings/user_settings.json`. Start your keys with your App's folder name.

## Storage: lib.sys.storage

```python
from lib.sys import storage

if storage.has_sdcard():
    path = storage.sd_root() + "/hello_board/log.txt"
```

`sd_root()` is `"/sd"` with a card mounted, and `""` without. Keep your data outside the App's folder: removing the App deletes its folder, and an App with `prune` set loses anything there it didn't ship.

## CAN: lib.sys.can_tap

`can_tap.watch(ids)` reads the CAN bus without getting in the way of anything else. See [Reading CAN](../scriptos/writing-scriptos.md#reading-can).

## Installing by hand

Studio records an App on the board when it installs it. An agent or script that copies the files itself records the install with the `scripto_installed` tool. It takes `id`, `version`, and optionally `name` and `folder` (the folder under `/lib/ext/`, when it differs from the id with hyphens turned into underscores). Call it once the files are in place.

Then `scripto_run_at_boot` with `on: true` sets it to start at every boot, and `scripto_start` starts it now.

The board keeps its record in `/lib/ext/registry.json`: each id's `version`, `name`, folder, and whether it runs at boot. The `scripto_*` tools keep it, so leave it to them.
