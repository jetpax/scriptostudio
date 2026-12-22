# Setting Up a Board

Studio sets a board up over USB: it installs the firmware, gives the board your Wi-Fi, and pairs this browser with it. You need Chrome or Edge, which provide Web Serial, and a USB cable that carries data.

## Set up a new board

1. Plug the board in.
2. Click **Set up a new board** in the sidebar. Studio opens **Firmware**, under **Settings**, and the browser asks for the board's port.
3. Studio reads the chip, its flash and its PSRAM, and shows the firmware it picked: the build, and the botIQ release it comes from.
4. Choose your board under **Board**. The generic board for the chip is chosen to start with.
5. Click **Install the firmware**, then **Go ahead**. This erases everything on the board, its scripts, settings and certificates too.
6. When the install is done, click **Give it Wi-Fi**. Choose your network from the list and type its password.

Studio then names the board `botiq-xxxx`, from the end of its MAC address, makes its certificate and writes its board manifest. It restarts the board, pairs this browser with it over the cable, and connects to it over Wi-Fi in the same tab. There's no password to choose and no certificate page.

The firmware comes from the newest platform release on ScriptoHub. Studio checks every part against the release's signature before it writes anything.

## Supported chips

Studio reads the chip, the flash size and, on the S3, the in-package PSRAM, then picks the build:

| Chip | Builds |
|------|--------|
| ESP32-S3 | `ESP32_S3_8` (quad PSRAM), `ESP32_S3_8_OCT` (octal PSRAM), `ESP32_S3_16`, `ESP32_S3_32` |
| ESP32-P4, revision 3.0 or later | `ESP32_P4_16`, `ESP32_P4_32` |
| ESP32-S31 | `ESP32_S31_32` |

The 16 MB and 32 MB S3 builds need octal PSRAM. A quad PSRAM part gets `ESP32_S3_8`, even on larger flash.

An ESP32-P4 older than revision 3.0 can't run botIQ: those chips differ too much from the newer ones for one build to serve both. Studio reads the revision and says so instead of installing. Early P4 boards have revision 1 chips, so check a board's chip revision before you buy it.

## Boards

**Board** lists the boards for your chip:

| Chip | Boards |
|------|--------|
| ESP32-S3 | Generic ESP32-S3, RetroVMS Mini, Seeed XIAO ESP32-S3, Waveshare ESP32-S3 Touch LCD 1.46, Touch LCD 1.69, LCD 1.47, ESP32-S3-RLCD-4.2, Touch AMOLED 1.64, 1.75 and 1.75C, Xteink X4 Pro, Onyx BOOX Picco, LCDWiki ESP32-S3 3.5" Display (ES3C35P) |
| ESP32-P4 | Generic ESP32-P4, Scripto P4+C6, Waveshare ESP32-P4-WIFI6, ESP32-P4-WIFI6-POE-ETH |
| ESP32-S31 | Generic ESP32-S31, Waveshare ESP32-S31-Zero |

The Xteink X4 Pro and Onyx BOOX Picco need the e-reader build, `ESP32_S3_16_INK`, which drives their screens. Studio here picks a build from the chip's flash and PSRAM alone, so it installs `ESP32_S3_16` and their screens stay blank. Set them up from CalmPilot Studio, at [studio.calmpilot.ink](https://studio.calmpilot.ink/), which installs the e-reader build.

See [Board Configurations](board-configurations.md) for what a manifest holds.

## Other things over USB

**Over USB**, in **Firmware**, has the rest. Each asks for the board's port first:

- **Set up a new board**, as above.
- **Find its name**: the board's name on your network, and the Wi-Fi network it joins.
- **Change its Wi-Fi**: see [Network Setup](network-setup.md).
- **Start its security afresh**: see [Pairing and Security](provisioning.md).

While a board is connected, **Over USB** is folded away, since updates need no cable. Click **Show** to open it. With no board connected, **Over USB: change its Wi-Fi, find its name** in the sidebar opens it too.

A product's own Studio also offers **Go back to its maker's software**, for hardware that came with other software.

## Updates

With a board connected, **Firmware** shows its variant, installed release, firmware build and app slots, and checks ScriptoHub for a newer platform release. **Update** installs it over Wi-Fi, and the board restarts on it. A board with one app slot takes its firmware over USB, from the same panel. See [Updates](../reference/mcp-tools.md#updates) for how a board takes a release.

## Troubleshooting

**The board isn't in the browser's list of ports**

- Use a USB cable that carries data, not a charge-only cable.
- Try another USB port.

**The board doesn't start after the install**

- Check that you chose the right board.
- Install again. The install erases the board first.

**"Couldn't connect to it over Wi-Fi"**

- Check that this computer is on the same network as the board.
- Choose **Start its security afresh**, which pairs this browser again.

## Related

- [Pairing and Security](provisioning.md)
- [Network Setup](network-setup.md)
- [Board Configurations](board-configurations.md)
