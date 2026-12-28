<div align="center">

<img src="./.github/docs/logo.png" alt="" width="96" height="96" />

# My Connection

Find your best Wi-Fi signal.

[Website](https://myconnection.zanin.dev) ·
[Google Play](https://play.google.com/store/apps/details?id=dev.zanin.myconnection) ·
[Changelog](https://myconnection.zanin.dev/changelog) ·
[Privacy](https://myconnection.zanin.dev/privacy-policy)

</div>

<img src="./.github/docs/home.jpg" alt="My Connection home screen" width="260" align="right" />

My Connection is an Android app that shows how good your connection is right now, in plain language. Walk around the house and watch the signal change to find the spot that works best.

### Signal at a glance

- **Live signal ring** with clear levels, from Excellent to Weak.
- **Signal in dBm**, with what's ideal for video calls and streaming.
- **Helpful hints** when the signal is weak or something looks off.
- **Refreshes at your pace**, from every 5 seconds to every minute.

### Every detail of your network

- **Wi-Fi:** network name (SSID), BSSID, security, Wi-Fi standard (Wi-Fi 5, 6, 6E or 7), band and channel.
- **Speed:** Wi-Fi link speed for download and upload.
- **Network:** IP address, subnet mask and properties like metered connections.
- **Explained and ready to copy:** tap a detail to see what it means, or to copy the network name, BSSID or IP.
- **Any connection:** Wi-Fi, mobile data, Ethernet and VPN, showing only what applies.

### Made to feel good

- **Light and dark themes**, plus Android Dynamic Colors (Material You).
- **App shortcuts** on the icon for details, updates, what's new and feedback.
- **What's new in each version**, right in the app.
- **Your language:** English, Portuguese and Spanish.

### Private by design

No account, no ads, and your network data stays on your device. Crash reports are optional and off by default.

Android asks for location permission to reveal the Wi-Fi name (SSID and BSSID). The app uses it only for that, and your location is never stored or shared.

<br clear="right" />

## Development

Built with Expo, React Native and TypeScript. Uses Bun and Biome.

```bash
bun i
bun android
```

The app uses native modules, so it runs on a development build, not Expo Go. A physical device is best, since emulators don't report real Wi-Fi data.

See [CONTRIBUTING.md](.github/CONTRIBUTING.md) for the full setup and how to send changes.

## License

[MIT](LICENSE.md) © Matheus Zanin
