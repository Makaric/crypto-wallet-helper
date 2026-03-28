# Nexus Decoder — Crypto Wallet Helper

> *«Кто владеет своими ключами — владеет собой.»*

Cyberpunk terminal that identifies crypto networks by wallet address using pure Regex. Zero dependencies.

## Features

- **Instant detection** — paste an address, get the network in real time
- **Multi-chain** — ETH, BTC (Legacy/SegWit/Bech32), SOL, TRX, XRP, DOGE, LTC
- **Zero dependencies** — Vanilla JS, no frameworks, no API calls
- **Terminal UI** — dark theme, neon glow, scanlines, monospace font

## Supported Networks

| Network | Prefix | Example |
|---------|--------|---------|
| Ethereum (ETH) | `0x` | `0x4A88CEA080F9A2e60324799EF91400d13aEE439a` |
| Bitcoin Legacy | `1` | `1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa` |
| Bitcoin SegWit | `3` | `3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy` |
| Bitcoin Bech32 | `bc1` | `bc1q6gdlptzwhdqnrt2n96hjfws50seplkmmxurh3v` |
| Solana (SOL) | Base58 | `HxV7H5fkYdoXBv6PhaR538xcMqSQFD7hVbBWdb3H5CHF` |
| TRON (TRX) | `T` | `TMQyjfBgeMhFZQ6DnJxz12xQHY4tcGZgJe` |
| XRP Ledger | `r` | `rN7kFofP2k5tGoeC5PRJGuGLqHwdN2LQHQ` |
| Dogecoin | `D` | `DH5yaieqoZN36fDVciNyRueRGvGLR3mr7L` |
| Litecoin | `ltc1` / `L` / `M` | `ltc1qw508d6qejxtdg4y5r3zarvary0c5xw7kgmn4n9` |

## Usage

```bash
git clone https://github.com/Makaric/crypto-wallet-helper.git
```

Open `index.html` in browser. Paste any address. Done.

## License

MIT

---

**Part of the Void Nomad Universe** · Built by [@Makaric](https://github.com/Makaric)
