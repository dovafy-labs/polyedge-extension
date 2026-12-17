// ==UserScript==
// @name         PolyEdge Orderbook Slippage & Arbitrage X-Ray Launcher
// @namespace    https://polyedge.dovafy.com
// @version      1.0.0
// @description  Read-only quick launcher on Polymarket & Kalshi market pages to inspect real CLOB buy/sell VWAP slippage, NegRisk parity, and cross-venue spreads on PolyEdge.
// @author       Dovafy Labs
// @license      MIT
// @homepageURL  https://github.com/dovafy-labs/polyedge-extension
// @supportURL   https://github.com/dovafy-labs/polyedge-extension/issues
// @downloadURL  https://raw.githubusercontent.com/dovafy-labs/polyedge-extension/main/userscript/polyedge-xray.user.js
// @updateURL    https://raw.githubusercontent.com/dovafy-labs/polyedge-extension/main/userscript/polyedge-xray.user.js
// @match        https://polymarket.com/*
// @match        https://www.polymarket.com/*
// @match        https://kalshi.com/*
// @match        https://www.kalshi.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const HOST_ID = 'polyedge-xray-launcher-host';
  const LIVE_BASE = 'https://polyedge.dovafy.com/live';

  function isMarketRoute(pathname) {
    return (
      /^\/event\/[a-zA-Z0-9._-]+/.test(pathname) ||
      /^\/sports\/[^/]+\/games\/[^/]+/.test(pathname) ||
      /^\/markets\/[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+/.test(pathname) ||
      /^\/markets\/[a-zA-Z0-9._-]{4,}$/.test(pathname)
    );
  }

  function buildInspectUrl(currentHref, sizeUsd) {
    const params = new URLSearchParams({
      q: currentHref,
      side: 'buy',
      size: String(sizeUsd || 2000),
      ref: 'userscript',
    });
    return `${LIVE_BASE}?${params.toString()}#xray-lookup`;
  }

  function ensureLauncher() {
    let host = document.getElementById(HOST_ID);
    const active = isMarketRoute(window.location.pathname);

    if (!active) {
      if (host) host.style.display = 'none';
      return;
    }

    if (!host) {
      host = document.createElement('div');
      host.id = HOST_ID;
      host.style.cssText =
        'position:fixed;right:16px;bottom:16px;z-index:2147483640;font-family:system-ui,-apple-system,sans-serif;';
      const shadow = host.attachShadow({ mode: 'open' });

      const style = document.createElement('style');
      style.textContent = `
        .pe-bar {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 11px;
          border-radius: 999px;
          background: rgba(11, 15, 23, 0.94);
          border: 1px solid rgba(56, 189, 248, 0.38);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
          color: #f1f5f9;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.01em;
          backdrop-filter: blur(8px);
        }
        .pe-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 8px #10b981;
          flex-shrink: 0;
        }
        .pe-link {
          color: #f8fafc;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .pe-link:hover {
          color: #38bdf8;
        }
        .pe-tier {
          color: #94a3b8;
          text-decoration: none;
          padding: 2px 6px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.06);
          font-size: 11px;
          font-variant-numeric: tabular-nums;
        }
        .pe-tier:hover {
          color: #f8fafc;
          background: rgba(56, 189, 248, 0.2);
        }
        .pe-close {
          background: none;
          border: 0;
          color: #64748b;
          cursor: pointer;
          font-size: 14px;
          line-height: 1;
          padding: 0 2px;
        }
        .pe-close:hover {
          color: #cbd5e1;
        }
      `;

      const bar = document.createElement('div');
      bar.className = 'pe-bar';
      bar.innerHTML = `
        <span class="pe-dot" aria-hidden="true"></span>
        <a class="pe-link" data-size="2000" target="_blank" rel="noopener noreferrer" title="Inspect real CLOB orderbook VWAP slippage & NegRisk parity">
          <span>PolyEdge X-Ray</span>
        </a>
        <a class="pe-tier" data-size="500" target="_blank" rel="noopener noreferrer">$500</a>
        <a class="pe-tier" data-size="2000" target="_blank" rel="noopener noreferrer">$2K</a>
        <a class="pe-tier" data-size="5000" target="_blank" rel="noopener noreferrer">$5K</a>
        <button class="pe-close" type="button" aria-label="Hide for this tab" title="Hide">&times;</button>
      `;

      bar.querySelector('.pe-close').addEventListener('click', () => {
        host.dataset.dismissed = '1';
        host.style.display = 'none';
      });

      shadow.appendChild(style);
      shadow.appendChild(bar);
      document.documentElement.appendChild(host);
    }

    if (host.dataset.dismissed === '1') return;
    host.style.display = 'block';

    const href = window.location.href;
    host.shadowRoot.querySelectorAll('a[data-size]').forEach((anchor) => {
      const size = Number(anchor.getAttribute('data-size') || '2000');
      anchor.setAttribute('href', buildInspectUrl(href, size));
    });
  }

  let lastUrl = window.location.href;
  const observer = new MutationObserver(() => {
    if (window.location.href !== lastUrl) {
      lastUrl = window.location.href;
      ensureLauncher();
    }
  });

  ensureLauncher();
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('popstate', ensureLauncher);
})();
