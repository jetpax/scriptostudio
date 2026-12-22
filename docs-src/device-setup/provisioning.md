# Pairing and Security

A board lets in the browsers paired with it, and anything that has its access password.

## Paired browsers

Setting a board up over USB pairs the browser that did it. Studio in that browser connects straight to the board over WebRTC, with a token the board gave it as it paired. There's no password to type and no certificate to accept.

A board keeps one such connection at a time. If Studio has it open in another tab or on another computer, the page that connects last takes it.

## The access password

A board set up over USB has no password, so only its paired browsers can reach it, unless it has a code on its label, which works as a password until you choose one. To let agents in, open **Agent access**, under **Settings**, click **Let agents access…** and choose a password. Anything on your network that has it can run code on the board, read and change every file on it and use its tools, as Studio can. Use a password you use nowhere else.

**Agent access** then shows what to give an agent. See [Other Agents](../agent/other-agents.md). **Change access password** sets a new one.

Studio's own agent needs it too. See [Studio's Agent](../agent/studio-agent.md#before-it-starts).

## The certificate

Setup makes the board a certificate for its name, such as `botiq-6014.local`, signed by the board itself. Paired browsers don't use it. A connection over `wss` does: Studio's agent, and a browser connecting with the access password. Your browser warns about the certificate the first time. Open `https://botiq-6014.local/`, with your board's name, and proceed past the warning. The page says **Certificate accepted**.

## Another browser

A phone or another computer isn't paired. It can connect with the access password: click **Connect a board**, type the board's name and the password, and accept the board's certificate when the dialog offers the link.

To pair a browser, run **Start its security afresh** from it over USB. That unpairs every other browser.

A reader that shows an **Add a phone** code pairs with **Scan a reader's Add a phone code**, in **Connect a board**.

## Find its name

**Find its name**, under **Over USB** in **Firmware**, reads the board's name on your network and the Wi-Fi network it joins, over the cable. It doesn't show the Wi-Fi password.

## Start its security afresh

Use **Start its security afresh**, under **Over USB** in **Firmware**, for a lost access password, a browser to pair, or a certificate for a new name. Over the cable, it:

- Clears the access password and unpairs every browser.
- Makes a new certificate for the board's name.
- Writes the board's manifest again, from the newest release.
- Pairs this browser and connects to the board, as setup does.

Its Wi-Fi is kept. Agents get back in through **Let agents access…**.

## Troubleshooting

**Studio can't connect after pairing**

- Check that this computer is on the same network as the board.
- Give the board a few seconds after it restarts to join Wi-Fi.

**The certificate warning comes back**

- Make sure you proceeded past it on `https://<name>.local/`, with the board's name.
- After a new name, run **Start its security afresh** to make a certificate for it.

## Related

- [Setting Up a Board](flashing-firmware.md)
- [Network Setup](network-setup.md)
- [Connection Issues](../troubleshooting/connection.md)
