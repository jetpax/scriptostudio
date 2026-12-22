# Apps

An App adds panels to Studio for something on the board: a reader, a coffee machine, an agent. It has two sides. Its browser side is JavaScript that draws the panels. Its board side is MicroPython in `/lib/ext/<folder>/`, the same as a [ScriptO](../scriptos/index.md): code that runs on its own, tools for agents, or both.

## Apps and ScriptOs

| | ScriptO | App |
|---|---|---|
| Written in | MicroPython | MicroPython on the board, JavaScript in Studio |
| Made by | An agent, with `scripto_create`, or you | A developer, published to ScriptoHub |
| Where you see it | At the top of **Files** in the sidebar | As panels in the sidebar |
| Where it comes from | The board, or **Browse** › **ScriptOs** | **Browse** › **Apps** |

Both live on the board. The panels exist only while Studio is open. An App's own work and its tools for agents keep going with no browser connected.

## Browse

**Browse** sits at the foot of the sidebar's list. If the sidebar shows files, click the **Home** button at its top first. Choose **Apps** at the top of the page. The line beside it names the connected board, its botIQ version and what it has.

The Apps are in groups:

- **In this browser**: the Apps installed here.
- **On ScriptoHub**: the Apps you can install.
- **Written for an earlier Studio**: Apps this Studio can't run. Their cards say **Not yet for Studio 2** and have no buttons.

Type in **Search** to narrow the list by name and description. On a phone there is no Search box. [Available Apps](available-apps.md) lists what's there now.

## Installing an App

Click **Install** on its card. A dialog shows each step as it happens.

1. Studio checks the App against the connected board: the botIQ version it needs, and what the board must have. If the board lacks something the App needs, the install stops with **This board can't run it.** If it lacks something the App only uses for part of its work, the dialog says what won't work, and the install goes on.
2. Studio fetches the App from ScriptoHub and keeps it in this browser, so its panels are there on your next visit.
3. If the App has a board side and a board is connected, Studio puts it on the board. It checks there's room first, so a board is never left with half an App. It writes the files, records the App in `/lib/ext/registry.json` on the board, and starts the App's own work. An App that asks to run at startup is set to.

Studio also leaves a copy of the App's browser side on the board: on its SD card if it has one, else in the App's folder. A browser that connects to the board later loads the App from there, so you install it once per board, not once per browser.

With no board connected, the App goes in this browser only. When you connect a board, the App's card says **In this browser, not on this board**. Click **Install on this board**.

If the board has an App this browser can't get from it, Browse says so at the top. Click **Get it**.

## Where an App's panels are

An App with one panel is listed under **Apps** in the sidebar. An App with several has a heading of its own, with its panels beneath it.

An App with a board side is listed only while a board that has it is connected. With no board, or a board without it, its panels have nothing to talk to.

## Updating

As Studio starts, it replaces each App in this browser that ScriptoHub has a newer version of. A version published while Studio is open shows once Studio fetches the list again: when it is reloaded, or when you click **Check again** in **Software update**. The App's card then shows it, as in **1.5.27 is ready**, with an **Update** button.

The board keeps its own version until you update it. When the board's is older than this browser's, the card says so, as in **This board has 1.5.26**. Click **Update the board**.

## Removing an App

Click **Remove** on its card. A card offering **Update the board** has no Remove: update the board first. If the App is on the board too, choose **From this browser only** or **From both**. Removing it from the board takes away its folder in `/lib/ext/` and its record there. Its data elsewhere on the board stays.

## What an App can add

- Panels in the sidebar, drawn from Studio's own parts.
- MicroPython modules in `/lib/ext/<folder>/`.
- A `main.py` with `async def run()`, which runs on the board and can start at every boot.
- Tools for agents, as files in `tools/`. An agent sees them as `<app>_<tool>`.

## Next

- [Available Apps](available-apps.md)
- [Writing Apps](writing-apps.md)
- [App API](app-api.md)
- [Device libraries](device-libraries.md)
- [Versioning](versioning.md)
