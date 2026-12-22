# Set Up a Board and Connect

You need an ESP32-S3, ESP32-P4 (revision 3.0 or later) or ESP32-S31 board (other ESP32 chips have no firmware), a USB cable that carries data, and Chrome or Edge, because setup uses Web Serial. Setup pairs your browser with the board, so it connects over your network with no password.

## 1. Open Studio

Go to [scriptostudio.com/app](https://scriptostudio.com/app/). To install it as an app, use **Install Studio as an app** in **About**, or your browser's menu.

## 2. Set up a new board

1. Plug the board in with USB.
2. Click **Set up a new board** in the sidebar. Studio opens **Firmware**, and the browser asks which port the board is on.
3. Studio reads the chip and picks the firmware for it. Choose your board under **Board**, click **Install the firmware**, then **Go ahead**. This erases the board.
4. Click **Give it Wi-Fi**, choose your network and type its password.
5. Studio restarts the board, pairs this browser with it over the cable, and connects to it over Wi-Fi in the same tab.

See [Setting Up a Board](../device-setup/flashing-firmware.md) for the details.

## 3. Connect

The board shows at the top of the sidebar: its name on your network, such as `botiq-6014.local`, and what board it is. Its ScriptOs are in [Files](../user-guide/file-manager.md).

When you open Studio again, it connects to the board by itself. Boards you've used are listed under **Boards you've used**; click one to connect again.

Only this browser is paired. For a phone or another computer, see [Pairing and Security](../device-setup/provisioning.md).

## 4. Add an API key

Studio's agent runs in your browser and uses models through [OpenRouter](https://openrouter.ai), on your own account.

1. Click **Add an API key** under the message box in the Agent, on the right, and paste your key.
2. Click the model's name beside it to choose another model. Tick **Free only** to see the free ones.

The key stays in this browser, in a separate frame that Studio's pages and Apps can't read.

If you'd rather use Claude Code or another agent, see [Other Agents](../agent/other-agents.md). You don't need a key for that.

## 5. Let the agent in

Studio's agent opens a connection of its own to the board, over `wss`. Once for each board:

1. Open **Agent access**, under **Settings**. Click **Let agents access…** and choose a password.
2. Open `https://botiq-6014.local/`, with your board's name, and proceed past your browser's warning. The board signed its certificate itself, so the warning is expected. The page says **Certificate accepted**.

Until then, the agent says what's missing beside the message box, with a button for it.

## 6. Ask for something

In the Agent, type what the board should do, or pick a suggestion. Suggestions come from what the board says it has.

Next: [Your First ScriptO](first-scripto.md).
