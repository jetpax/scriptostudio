# Connection Issues

## Studio can't reach the board

Check these in order:

1. **The network.** The board and this computer need to be on the same network.
2. **Another page.** A board keeps one direct connection, and the page that connects last takes it. If Studio is open in another tab or on another computer, close it there, then try again.
3. **The board.** After a restart, give it a few seconds to join Wi-Fi.
4. **This browser.** Only paired browsers connect without a password. See [Pairing and Security](../device-setup/provisioning.md).

## Connecting with the access password

A browser that isn't paired connects over `wss`, with the board's access password.

1. **The address** is the board's name on your network, such as `botiq-6014.local`. Studio adds `wss://` and `/mcp` for you.
2. **The certificate.** The board signs its own, so your browser refuses it until you've accepted it once. Open `https://<name>/` in a tab, proceed past the warning, then try again. The connection dialog offers a link to this.
3. **The password** is the one set under **Agent access**.

## The board refuses another client

A board holds three WebSockets. A fourth client is refused with a message saying why, and nobody is pushed off. Studio in a paired browser holds none, and its agent holds one once it has run, until you press **Stop** in the chat. Close another client on your computer, or use plain HTTP for it, which holds none between calls.

## Lost the password

Connect the board by USB and open **Firmware**. Under **Over USB**, **Start its security afresh** clears the access password, unpairs every browser, pairs this one and keeps the Wi-Fi. **Change its Wi-Fi** changes only the network. See [Pairing and Security](../device-setup/provisioning.md).

## Studio's agent

**It says the board has no access password yet.** Open **Agent access**, click **Let agents access…** and choose one, then send again.

**It says it couldn't open its own connection.** Open the board's address in this browser and accept its certificate, then send again. The button beside the message opens it.

**It says it needs a key.** Click **Add an API key** under the message box.

**"Your OpenRouter account is out of credits."** Add credit at OpenRouter, or pick a free model.

**A free model stops with a rate limit.** Free models have daily limits. Wait, or choose another model.

**"Connect a board, and an agent can get to work on it."** Studio needs a board connected before the agent can start. A saved chat still shows while you're disconnected.

## An outside agent

**It can't reach the board.** Check that the address and token match **Agent access**. They change if you change the access password.

**A tool is missing or "Unknown tool".** A session can keep the tool list it started with. Start a new session.

**It connected to the wrong board.** Each `claude mcp add` line names one board. See what's configured with `claude mcp list`.
