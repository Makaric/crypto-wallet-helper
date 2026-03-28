/* =============================================
   NEXUS DECODER — Crypto Address Identifier
   Zero dependencies. Pure Regex.
   ============================================= */

class NexusDecoder {
  constructor() {
    this.networks = [
      {
        name: 'EVM',
        chains: 'ETH / BSC / Polygon',
        type: 'Hex Address (ERC-20)',
        pattern: /^0x[a-fA-F0-9]{40}$/
      },
      {
        name: 'Bitcoin',
        chains: 'BTC',
        type: 'Legacy (P2PKH)',
        pattern: /^1[a-km-zA-HJ-NP-Z1-9]{25,34}$/
      },
      {
        name: 'Bitcoin',
        chains: 'BTC',
        type: 'SegWit (P2SH)',
        pattern: /^3[a-km-zA-HJ-NP-Z1-9]{25,34}$/
      },
      {
        name: 'Bitcoin',
        chains: 'BTC',
        type: 'Native SegWit (Bech32)',
        pattern: /^bc1[a-zA-HJ-NP-Z0-9]{39,59}$/
      },
      {
        name: 'TRON',
        chains: 'TRX',
        type: 'Base58 Address',
        pattern: /^T[A-Za-z1-9]{33}$/
      },
      {
        name: 'Solana',
        chains: 'SOL',
        type: 'Base58 Address',
        pattern: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/
      },
      {
        name: 'XRP Ledger',
        chains: 'XRP',
        type: 'Classic Address',
        pattern: /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/
      },
      {
        name: 'Dogecoin',
        chains: 'DOGE',
        type: 'P2PKH Address',
        pattern: /^D[5-9A-HJ-NP-U][1-9A-HJ-NP-Za-km-z]{32}$/
      },
      {
        name: 'Litecoin',
        chains: 'LTC',
        type: 'SegWit Address',
        pattern: /^ltc1[a-zA-HJ-NP-Z0-9]{25,62}$/
      },
      {
        name: 'Litecoin',
        chains: 'LTC',
        type: 'Legacy Address',
        pattern: /^[LM][1-9A-HJ-NP-Za-km-z]{26,34}$/
      }
    ];
  }

  /**
   * Returns array of all matching networks for a given address.
   * Some addresses (e.g. Base58) may match multiple chains.
   */
  identify(address) {
    const trimmed = address.trim();
    if (!trimmed) return [];

    return this.networks
      .filter(net => net.pattern.test(trimmed))
      .map(net => ({
        network: net.name,
        chains: net.chains,
        type: net.type,
        status: 'FORMAT_VALID'
      }));
  }

  /**
   * Returns first match (primary detection) or null.
   */
  decode(address) {
    const matches = this.identify(address);
    return matches.length > 0 ? matches[0] : null;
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
  const matchCount = document.getElementById('matchCount');

  input.addEventListener('input', () => {
    const val = input.value.trim();

    if (!val) {
      result.classList.add('hidden');
      result.classList.remove('detected');
      unknown.classList.add('hidden');
      return;
    }

    const matches = decoder.identify(val);

    if (matches.length > 0) {
      const primary = matches[0];
      networkName.textContent = `${primary.network} (${primary.chains})`;
      addrType.textContent = primary.type;
      status.textContent = primary.status;

      if (matchCount) {
        matchCount.textContent = matches.length > 1
          ? `+${matches.length - 1} possible`
          : 'exact';
      }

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
