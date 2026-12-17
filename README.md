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

## Quick Install: Chrome, Brave, Arc, Vivaldi or Edge (20 Seconds)

1. **Download the latest release ZIP:**
   - [**Download `polyedge-extension-v1.0.0.zip`**](https://github.com/dovafy-labs/polyedge-extension/releases/download/v1.0.0/polyedge-extension-v1.0.0.zip) (`119 KB`, Manifest V3)
   - Extract the ZIP into a permanent folder on your computer (for example `~/Extensions/polyedge-extension`).
2. **Enable Developer Mode:**
   - Open `chrome://extensions` (or `brave://extensions` / `edge://extensions`).
   - Toggle **Developer mode** ON in the top-right corner.
3. **Load Unpacked:**
   - Click **Load unpacked** (top-left) and select the extracted folder containing `manifest.json`.
   - Pin **PolyEdge** in your browser toolbar, open any `polymarket.com/event/...` or `kalshi.com/markets/...` page, and click the PolyEdge icon to open the live Side Panel.

### Release Integrity (SHA-256)

```text
File:   polyedge-extension-v1.0.0.zip
SHA256: e2157e18a89e341c9d5eed86f7c40f3b73de56251ec72641dbfa9b860781bf24
```

Verify locally before loading:

```bash
# macOS / Linux
shasum -a 256 polyedge-extension-v1.0.0.zip

# Windows PowerShell
Get-FileHash .\polyedge-extension-v1.0.0.zip -Algorithm SHA256
```

---

## Alternative: 1-Click Userscript or Zero-Install Web Terminal

- **Tampermonkey / Violentmonkey (Chrome, Firefox, Safari):** Install [**`userscript/polyedge-xray.user.js`**](https://raw.githubusercontent.com/dovafy-labs/polyedge-extension/main/userscript/polyedge-xray.user.js). It renders an isolated Shadow-DOM pill in the bottom-right corner on Polymarket and Kalshi market pages (`$500` / `$2K` / `$5K`) to inspect exact orderbook depth in one click.
- **Zero-Install Live Web X-Ray:** Paste any Polymarket URL, slug, or Kalshi ticker at [**polyedge.dovafy.com/live#xray-lookup**](https://polyedge.dovafy.com/live#xray-lookup) (server-rendered, zero login, zero client JS).

---

## What PolyEdge Solves

Displayed prediction-market probabilities show the top-of-book midpoint, not what your dollar order actually pays. On thin books, a `$2,000` market buy routinely suffers `300-800+ bps` of hidden VWAP slippage, turning a positive expected-value thesis into an instant loss.

### 1. Real Entry (`Buy`) & Exit (`Sell`) CLOB Orderbook Walkthrough
Walks live Polymarket CLOB `asks` and `bids` dollar-by-dollar across `$100`, `$500`, `$2,000`, `$5,000`, and custom USD sizes. Computes exact fill VWAP, dollar slippage loss, **Safe Clip (`<=1%` slippage cap)**, breakeven win-rate shift, and limit-order savings tips.

![VWAP Orderbook Slippage Side Panel](./assets/screenshot-1-vwap-slippage-1280x800.png)

### 2. Multi-Outcome NegRisk & Binary Complete-Set Arbitrage
Evaluates multi-candidate and multi-bracket events using executable orderbook quotes instead of stale midpoints, flagging non-exhaustive Augmented NegRisk traps (`Other` catch-all buckets) before capital gets locked.

![NegRisk Complete-Set Arbitrage](./assets/screenshot-2-negrisk-arbitrage-1280x800.png)

### 3. Fee-Adjusted Polymarket vs. Kalshi Cross-Venue Comparison
Matches equivalent contracts across Polymarket and Kalshi, deducting Kalshi's parabolic taker fee schedule `0.07 * p * (1 - p)` against live orderbook depth rather than naive headline percentages.

![Cross-Venue Polymarket vs Kalshi Spread](./assets/screenshot-3-cross-venue-kalshi-1280x800.png)

### 4. Smart Crypto Perp Hedge Desk (`BTC` / `ETH` / `SOL`) & Local Watchlist
Detects bullish/bearish polarity on crypto price prediction markets, computes 3x margin and `0.03%` vs `1.00%` fee savings, and pre-fills unsigned Hyperliquid L1 hedge parameters on [SafePerp](https://safeperp.dovafy.com). Pin up to 6 markets locally for 15-minute toolbar badge alerts.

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
