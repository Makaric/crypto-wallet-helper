# Nexus Decoder — Crypto Wallet Helper

> *«Кто владеет своими ключами — владеет собой.»*

A cyberpunk terminal that suggests possible crypto address formats using regular expressions. It runs entirely in your browser, with no dependencies or API calls.

**[Live Demo](https://makaric.github.io/crypto-wallet-helper/)**

## Features

- **Instant format matching** — paste a public address to see the first matching format and whether other patterns also match
- **Multiple address families** — EVM, Bitcoin, Solana, TRON, XRP Ledger, Dogecoin, and Litecoin
- **Zero dependencies** — Vanilla JS, no frameworks, no API calls
- **Terminal UI** — dark theme, neon glow, scanlines, monospace font

## Recognized address formats

| Address format | Prefix | Example |
|---------|--------|---------|
| EVM (e.g. Ethereum, BNB Smart Chain, Polygon) | `0x` | `0x4A88CEA080F9A2e60324799EF91400d13aEE439a` |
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

Open `index.html` in your browser and paste a public address. Never paste a private key or recovery phrase.

## What the result means

`FORMAT_VALID` means the input matched a pattern. The tool does not verify checksums, check whether the address exists on-chain, look up balances, or verify ownership. A single pattern match is not proof that an address is valid.

Some formats overlap. For example, a `0x` address cannot distinguish Ethereum from BNB Smart Chain or Polygon. Do not use the result to choose a transfer network; confirm the network with the recipient or wallet provider.

## License

MIT

---

**Part of the Void Nomad Universe** · Built by [@Makaric](https://github.com/Makaric)
