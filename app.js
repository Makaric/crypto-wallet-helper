/* =============================================
   NEXUS DECODER — Crypto Address Identifier
   Zero dependencies. Pure Regex.
   ============================================= */

class NexusDecoder {
  constructor() {
    this.networks = [
      {
        name: 'Ethereum',
        symbol: 'ETH',
        type: 'ERC-20 / Hex Address',
        pattern: /^0x[0-9a-fA-F]{40}$/
      },
      {
        name: 'Bitcoin',
        symbol: 'BTC',
        type: 'Legacy (P2PKH)',
        pattern: /^1[1-9A-HJ-NP-Za-km-z]{25,34}$/
      },
      {
        name: 'Bitcoin',
        symbol: 'BTC',
        type: 'SegWit (P2SH)',
        pattern: /^3[1-9A-HJ-NP-Za-km-z]{25,34}$/
      },
      {
        name: 'Bitcoin',
        symbol: 'BTC',
        type: 'Bech32 (Native SegWit)',
        pattern: /^bc1[a-zA-HJ-NP-Z0-9]{25,62}$/
      },
      {
        name: 'Solana',
        symbol: 'SOL',
        type: 'Base58 Address',
        pattern: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/
      },
      {
        name: 'TRON',
        symbol: 'TRX',
        type: 'Base58 Address',
        pattern: /^T[1-9A-HJ-NP-Za-km-z]{33}$/
      },
      {
        name: 'XRP Ledger',
        symbol: 'XRP',
        type: 'Classic Address',
        pattern: /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/
      },
      {
        name: 'Dogecoin',
        symbol: 'DOGE',
        type: 'P2PKH Address',
        pattern: /^D[5-9A-HJ-NP-U][1-9A-HJ-NP-Za-km-z]{32}$/
      },
      {
        name: 'Litecoin',
        symbol: 'LTC',
        type: 'SegWit Address',
        pattern: /^ltc1[a-zA-HJ-NP-Z0-9]{25,62}$/
      },
      {
        name: 'Litecoin',
        symbol: 'LTC',
        type: 'Legacy Address',
        pattern: /^[LM][1-9A-HJ-NP-Za-km-z]{26,34}$/
      }
    ];
  }

  decode(address) {
    const trimmed = address.trim();
    if (!trimmed) return null;

    for (const net of this.networks) {
      if (net.pattern.test(trimmed)) {
        return {
          network: `${net.name} (${net.symbol})`,
          type: net.type,
          status: 'FORMAT_VALID'
        };
      }
    }

    return null;
  }
}

/* --- UI Binding --- */

document.addEventListener('DOMContentLoaded', () => {
  const decoder = new NexusDecoder();
  const input = document.getElementById('addressInput');
  const result = document.getElementById('result');
  const unknown = document.getElementById('unknown');
  const networkName = document.getElementById('networkName');
  const addrType = document.getElementById('addrType');
  const status = document.getElementById('status');

  input.addEventListener('input', () => {
    const val = input.value.trim();

    if (!val) {
      result.classList.add('hidden');
      result.classList.remove('detected');
      unknown.classList.add('hidden');
      return;
    }

    const match = decoder.decode(val);

    if (match) {
      networkName.textContent = match.network;
      addrType.textContent = match.type;
      status.textContent = match.status;
      result.classList.remove('hidden');
      result.classList.add('detected');
      unknown.classList.add('hidden');
    } else {
      result.classList.add('hidden');
      result.classList.remove('detected');
      unknown.classList.remove('hidden');
    }
  });
});
