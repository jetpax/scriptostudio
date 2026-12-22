# A Tour of Studio

Studio has three columns: the sidebar on the left, what you picked in the centre, and the Agent on the right. A bar along the bottom shows the board's live readings.

## The sidebar, on the left

At the top are the bolt and two buttons. The bolt is grey with no board connected and green with one. Click it to connect, or, with a board connected, to open the Agent.

The two buttons say what the sidebar shows, and the one showing is lit. The house shows the list below. The folder shows **Files** in its place, in three parts: the board's **ScriptOs**, the **Board**'s files, and **This computer**, a folder on your computer. Whatever is in the centre stays there, and opening a file brings Studio forward. Drag the sidebar's right edge to make it wider. See [Files](../user-guide/file-manager.md).

Beneath them is the board: its name on your network and what board it is, with **Disconnect**. With none connected, it offers **Connect a board**, **Set up a new board** and the boards you've used.

Then the list:

- **Apps**: **Studio**, where you work on the board: the editor, the debugger, the terminal and the log. See [Editor](../user-guide/editor-features.md). The Apps you've installed are here too, and one with several pages has a heading of its own. An App whose ScriptO the connected board doesn't have is left out.
- **Settings**: Wi-Fi, Time, SD card, Appearance, About, Agent access, Firmware and Monitor. See [Settings](../user-guide/settings.md).
- **Networks**: the other network panels: VPN, MQTT and Telephony, and Ethernet, Mobile data and CAN where the board has them.

**Browse**, at the foot, finds more Apps and ScriptOs for the connected board.

Each ScriptO in Files shows whether it's running. Hover over one for its start or stop button, and click it to open its code. Right-click it, or click its **⋯**, for **Run at startup**, **Open the code**, **Ask about the crash** when it has crashed, and **Remove**. Click the **ScriptOs** heading to fold the list away.

## Studio, in the centre

The editor fills the top. **Debug** in its toolbar shows the debugger beside the code; while it shows, **Run** runs the file in it, a line at a time. See [Debugging](../user-guide/debugging.md).

Beneath the editor are the **Terminal**, the board's REPL, and the **Log**. **Log** in the terminal's bar shows or hides the Log. See [Terminal](../user-guide/terminal.md).

Drag any divider to resize. Studio remembers all of it.

## The Agent, on the right

Its bar shows the agent's model. Beneath it is the chat with the agent. See [Studio's Agent](../agent/studio-agent.md).

It starts as wide as the centre. Drag its left edge to change that; it keeps its share as the window changes size. The button beside the model opens it over the centre. Close it with its **×** to leave a strip with its name, and click the strip to open it again.

## Stopping things

- **Stop** in the chat ends the agent's turn and its call, and leaves everything else running.
- **Stop** above the editor breaks whatever is running, whichever client started it, and stops ScriptOs and Apps as well.
