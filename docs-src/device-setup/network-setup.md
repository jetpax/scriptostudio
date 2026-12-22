# Network Setup

Set the Wi-Fi network a board joins, and see its network state.

## Change its Wi-Fi over USB

For a board that can't reach its network, after a move or a new router:

1. Plug the board in over USB.
2. In **Firmware**, under **Over USB**, choose **Change its Wi-Fi**, then the board's port.
3. Studio scans and lists the networks the board can see. Choose yours and type its password.
4. The board joins the network and saves it. It also takes its first name, `botiq-xxxx`, again.
5. Click **Unplug and finish**. The board restarts on the new network.

Each network in the list shows its signal in dBm, and **Secured** if it needs a password. About -50 dBm is excellent, -70 is fair and -90 is weak.

## Wi-Fi in Settings

With a board connected, **Wi-Fi**, under **Settings**, shows its connection now: the network, its address, subnet mask, gateway, DNS, signal and MAC. Beneath that you can change:

- **Use Wi-Fi**
- **Network name** and **Password**, the network it joins
- **Name on the network**: the board answers at this name followed by `.local`

Click **Save**. A new network or name takes effect the next time the board starts. The board's certificate is for the name it had; **Start its security afresh** over USB makes one for the new name. See [Pairing and Security](provisioning.md).

**Networks**, below Settings, has the other network panels: Ethernet, Mobile data and CAN where the board's hardware calls for them, and VPN, MQTT and Telephony on every board. See [Settings](../user-guide/settings.md).

## Troubleshooting

**The network doesn't appear**

- The network must broadcast its name. Hidden networks aren't listed.
- Move the board closer to the router.
- Go back and choose **Change its Wi-Fi** again to scan again.

**The connection fails**

Studio says why, as the board reported it: the network refused it, it can't see the network, it lost the signal, or nothing answered in time.

- Check the password.
- Check for MAC filtering on your router.
- Use a 2.4 GHz network.
- If the board joins only while your finger is on its antenna, lower its transmit power. Some cheap boards need this. In the terminal, run `from lib.sys import settings; settings.set("wifi.txpower", 8.5); settings.save()`, then reset the board. It takes 2 to 20 dBm, and `None` puts back the default of 20.

**The wrong network was saved**

Run **Change its Wi-Fi** again and choose another network.

## Related

- [Pairing and Security](provisioning.md)
- [Setting Up a Board](flashing-firmware.md)
- [Connection Issues](../troubleshooting/connection.md)
