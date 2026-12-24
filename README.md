<p align="center">
  <img src="./assets/icon-128.png" width="84" height="84" alt="PolyEdge Logo" />
</p>

<h1 align="center">PolyEdge Browser Side Panel (Chrome, Brave, Arc & Edge MV3)</h1>

<p align="center">
  <strong>Read-only Polymarket &amp; Kalshi real orderbook VWAP slippage, NegRisk complete-set arbitrage, cross-venue implied probability spreads, and Hyperliquid perp hedge calculator.</strong>
</p>

<p align="center">
  <a href="https://github.com/dovafy-labs/polyedge-extension/releases/latest"><img src="https://img.shields.io/github/v/release/dovafy-labs/polyedge-extension?label=Download%20MV3%20ZIP&color=0ea5e9" alt="Latest Release" /></a>
  <a href="https://polyedge.dovafy.com/live#xray-lookup"><img src="https://img.shields.io/badge/Live%20Web%20X--Ray-polyedge.dovafy.com-10b981" alt="Live Web X-Ray" /></a>
  <a href="https://rapidapi.com/musicton/api/polyedge-polymarket-kalshi-arbitrage-orderbook1"><img src="https://img.shields.io/badge/REST%20API-RapidAPI%20%240%2F%249-3b82f6" alt="RapidAPI" /></a>
  <a href="https://github.com/dovafy-labs/poly-edge-mcp"><img src="https://glama.ai/mcp/servers/dovafy-labs/poly-edge-mcp/badges/score.svg" alt="Glama MCP Score" /></a>
</p>

---

## Why Direct GitHub Distribution?

In August 2026, Google updated the Chrome Web Store *Regulated Goods and Services* policy (`Grey Copper`) to impose a blanket store-wide prohibition on any extension referencing prediction markets, including 100% read-only orderbook analytics tools that never touch wallets or execute trades.

To keep **PolyEdge** available without compromising features, we distribute the verified, zero-custody Manifest V3 release package directly via **GitHub Releases** (plus a 1-click Userscript for Firefox / Safari / Tampermonkey and a zero-install web terminal at [polyedge.dovafy.com/live](https://polyedge.dovafy.com/live#xray-lookup)).

---

## Install in Chrome, Brave, Arc, Vivaldi or Edge

1. **Download the latest release ZIP:**
   - [**Download `polyedge-extension-v1.0.2.zip`**](https://github.com/dovafy-labs/polyedge-extension/releases/download/v1.0.2/polyedge-extension-v1.0.2.zip) (121,049 bytes, Manifest V3)
   - Extract the ZIP into a permanent folder on your computer (for example `~/Extensions/polyedge-extension`).
2. **Enable Developer Mode:**
   - Open `chrome://extensions` (or `brave://extensions` / `edge://extensions`).
   - Toggle **Developer mode** ON in the top-right corner.
3. **Load Unpacked:**
   - Click **Load unpacked** (top-left) and select the extracted folder containing `manifest.json`.
   - Pin **PolyEdge** in your browser toolbar, open any `polymarket.com/event/...` or `kalshi.com/markets/...` page, and click the PolyEdge icon to open the live Side Panel.

### Release Integrity (SHA-256)

```text
File:   polyedge-extension-v1.0.2.zip
SHA256: 4c7d048f2c4b9c579a635a008c0b17f72e2575fff636ff35925ee997d55e6dfa
```

Verify locally before loading:

```bash
# macOS / Linux
shasum -a 256 polyedge-extension-v1.0.2.zip

# Windows PowerShell
Get-FileHash .\polyedge-extension-v1.0.2.zip -Algorithm SHA256
```

---

## Alternative: 1-Click Userscript or Zero-Install Web Terminal

- **Tampermonkey / Violentmonkey (Chrome, Firefox, Safari):** Install [**`userscript/polyedge-xray.user.js`**](https://raw.githubusercontent.com/dovafy-labs/polyedge-extension/main/userscript/polyedge-xray.user.js). It renders an isolated Shadow-DOM pill in the bottom-right corner on Polymarket and Kalshi market pages (`$500` / `$2K` / `$5K`) to inspect exact orderbook depth in one click.
- **Zero-Install Live Web X-Ray:** Paste any Polymarket URL, slug, or Kalshi ticker at [**polyedge.dovafy.com/live#xray-lookup**](https://polyedge.dovafy.com/live#xray-lookup) (server-rendered, zero login, zero client JS).

---

## What the side panel shows

A market quote shows one price. Your order can fill at several prices. PolyEdge uses the visible order book to estimate what you would pay or receive for the size you enter.

### 1. Estimate slippage for your order size
In this snapshot, a $2,000 buy spans eight price levels. The average price is 87.4¢ per share, compared with a best ask of 86.7¢. The estimated difference is $14.92. A limit order at the best ask may fill partially or remain open.

![A $2,000 example with $14.92 in estimated slippage](./assets/01-depth-1280x800.png)

### 2. Compare closing times across venues
These two contracts both show 87.5%, but their closing times are ten hours apart. Check both UTC timestamps, available depth, fees and settlement rules before comparing prices.

![Polymarket and Kalshi closing times ten hours apart](./assets/02-venues-1280x800.png)

### 3. Multi-Outcome NegRisk & Binary Complete-Set Arbitrage
Review available quotes across outcomes. The panel flags cases where the listed choices may leave out an outcome, such as an “Other” category.

![NegRisk Complete-Set Arbitrage](./assets/screenshot-2-negrisk-arbitrage-1280x800.png)

### 4. Smart Crypto Perp Hedge Desk (`BTC` / `ETH` / `SOL`) & Local Watchlist
For supported BTC, ETH and SOL markets, review an estimated margin and open unsigned parameters on [SafePerp](https://safeperp.dovafy.com). The 0.03% fee shown is an estimate. Check the final rate and cap before signing. Pin up to six markets locally for watchlist alerts.

![Crypto Perp Hedge Calculator](./assets/screenshot-4-crypto-perp-hedge-1280x800.png)

---

## Zero-Custody Security & Minimal Permissions

PolyEdge is strictly read-only. You can inspect `manifest.json` directly inside the unzipped release folder:

| Manifest Field | Scope | Why It Is Needed |
|---|---|---|
| `sidePanel` | Chrome Side Panel API | Renders the companion analytics drawer alongside Polymarket & Kalshi tabs |
| `storage` | `chrome.storage.local` | Saves your local Watchlist (max 6 markets), preferred USD tier, and EN/ZH language toggle |
| `alarms` | `chrome.alarms` (15 min) | Checks pinned Watchlist markets for positive arbitrage or `>=3%` cross-venue spread alerts |
| `host_permissions` | `polyedge.dovafy.com`, `polymarket.com`, `kalshi.com` | Reads current market URL slug/ticker and fetches deterministic orderbook math |

- **Zero `tabs` browsing-history permission** (no scary install warning dialog)
- **Zero `<all_urls>` wildcard access** and **zero `content_scripts` DOM injection** (never modifies or hijacks Polymarket/Kalshi native Buy/Sell buttons)
- **Zero wallet, private-key, seed-phrase, or cookie access**
- **Strict Extension CSP:** `script-src 'self'; object-src 'self'; connect-src https://polyedge.dovafy.com`
- Full privacy policy: [https://polyedge.dovafy.com/privacy](https://polyedge.dovafy.com/privacy)

---

## Automate in Trading Bots & AI Agents (API / MCP / Apify / x402)

Need programmatic JSON feeds for Python quant scripts, LangGraph/AutoGen trading agents, or Claude / Cursor? The same deterministic orderbook engine powering this extension is available across four channels:

1. **RapidAPI REST Subscription (Free `100 req/mo` Basic, `$9/mo` Pro `15,000 req/mo`, `$25/mo` Ultra):**
   - [Subscribe on RapidAPI Hub](https://rapidapi.com/musicton/api/polyedge-polymarket-kalshi-arbitrage-orderbook1)
2. **Claude / Cursor / Windsurf MCP Server (`poly-edge-mcp`):**
   - Local STDIO: `npx -y poly-edge-mcp` ([GitHub & Setup Docs](https://github.com/dovafy-labs/poly-edge-mcp))
   - Remote Streamable HTTP MCP: `https://polyedge.dovafy.com/mcp` ([Glama A-Rated Connector](https://glama.ai/mcp/connectors/com.dovafy.polyedge/poly-edge-prediction-market-analytics))
3. **Apify Store Actor (Pay-per-result cloud batch runs):**
   - [dovafy/polyedge-prediction-market-scanner](https://apify.com/dovafy/polyedge-prediction-market-scanner)
4. **HTTP x402 Pay-Per-Request (Base Mainnet USDC, zero API keys):**
   - Discovery manifest: [https://polyedge.dovafy.com/.well-known/x402](https://polyedge.dovafy.com/.well-known/x402) (`$0.002 - $0.008` per call)

### Technical Guides
- [Polymarket Orderbook Slippage & Real VWAP Execution Guide](https://polyedge.dovafy.com/guides/polymarket-slippage-vwap)
- [Polymarket NegRisk Multi-Outcome Arbitrage & Augmented Traps](https://polyedge.dovafy.com/guides/polymarket-negrisk-arbitrage)
- [Polymarket vs. Kalshi Cross-Venue Arbitrage & Parabolic Fee Math](https://polyedge.dovafy.com/guides/polymarket-vs-kalshi-arbitrage)
- [Connecting Prediction Market Orderbooks to Claude & Cursor via MCP](https://polyedge.dovafy.com/guides/polymarket-mcp-server)

---

## Disclaimer

PolyEdge provides deterministic orderbook depth and market-microstructure analytics for informational and educational purposes only. It does not execute trades, custody funds, or constitute financial, investment, or legal advice.
