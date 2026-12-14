import{m as e,t}from"./index-D9_doybv.js";var n=`jc.autoOrb.overlay.v1`;function r(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function i(e){return!Number.isFinite(e)||e<=0?`—`:e>=1e3?e.toFixed(1):e>=10?e.toFixed(2):e>=.5?e.toFixed(4):e.toFixed(6)}function a(e){let t=Number(e)||0;return`${t>=0?`+`:`-`}$${Math.abs(t).toFixed(2)}`}function o(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60);return n>0?`${n}h ${String(r).padStart(2,`0`)}m`:`${r}m`}function s(e){let t=(e||``).trim().toUpperCase();for(let e of[`_USDC-PERPETUAL`,`-PERP-INTX`,`-PERP`,`-USDC`,`-USD`,`USDT`,`USDC`])if(t.endsWith(e)&&t.length>e.length){t=t.slice(0,-e.length);break}return t}function c(e){let t=(e||``).trim().toUpperCase();if(t===`AUTO`)return`AUTO (BTC · QQQ)`;if(t===`ALL`)return`ALL WATCHLIST`;if(t===`ALL_CRYPTOS`)return`ALL 22 RECOMMENDED CRYPTOS`;let n=s(e);return n===`SPY`?`SPY (SPX)`:n===`QQQ`?`QQQ (NASDAQ)`:n}function l(){let t=typeof location<`u`?location.hostname:``;if(!e&&(t===`127.0.0.1`||t===`localhost`))return{baseUrl:``,token:``};try{let e=localStorage.getItem(`jc.pcLink.v1`);if(e){let t=JSON.parse(e),n=Array.isArray(t.urls)?t.urls:[],r=Math.max(0,Math.min(n.length-1,Number(t.activeIdx)||0));return{baseUrl:String(n[r]||``).replace(/\/+$/,``),token:String(t.token||``)}}}catch{}return{baseUrl:``,token:``}}async function u(e,t=`GET`,n){let{baseUrl:r,token:i}=l(),a={};t===`POST`&&(a[`Content-Type`]=`application/json`),i&&(a[`X-JC-Token`]=i);let o=await fetch(`${r}${e}`,{method:t,headers:a,body:t===`POST`?JSON.stringify(n??{}):void 0}),s=await o.json().catch(()=>({}));if(!o.ok)throw Error(s.detail||s.error||`HTTP ${o.status}`);return s}function d(e){if(!e||e.length<2)return`<div class="orb-empty-chart">Run a backtest with trades to view equity curve</div>`;let t=[0,...e.map(e=>Number(e.eqUsd)||0)],n=Math.min(...t),r=Math.max(...t);r-n<1e-6&&(r+=1,--n);let i=532/Math.max(1,t.length-1),o=e=>118-(e-n)/(r-n)*104,s=t.map((e,t)=>`${(14+t*i).toFixed(1)},${o(e).toFixed(1)}`).join(` `),c=o(0),l=t[t.length-1],u=l>=0?`#34d399`:`#f43f5e`,d=l>=0?`rgba(52,211,153,0.14)`:`rgba(244,63,94,0.14)`,f=`14,${c.toFixed(1)} ${s} ${(14+(t.length-1)*i).toFixed(1)},${c.toFixed(1)}`;return`
    <svg class="orb-eq-svg" viewBox="0 0 560 132" preserveAspectRatio="none">
      <line x1="14" y1="${c.toFixed(1)}" x2="546" y2="${c.toFixed(1)}" stroke="rgba(255,255,255,0.16)" stroke-dasharray="4 3" />
      <polygon points="${f}" fill="${d}" />
      <polyline points="${s}" fill="none" stroke="${u}" stroke-width="2" stroke-linejoin="round" />
      <text x="18" y="24" fill="#8b95a6" font-size="10" font-family="JetBrains Mono, monospace">Max ${a(r)}</text>
      <text x="542" y="24" text-anchor="end" fill="${u}" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">End ${a(l)}</text>
    </svg>
  `}var f=class{backdrop=null;modal=null;bodyEl=null;isOpen=!1;tab=`engine`;state=null;btState=null;journalData=null;journalMode=``;btSymbol=`ALL_CRYPTOS`;btDays=180;chartSymbol=`BTCUSDT`;pollTimer=null;btPollTimer=null;connected=!1;lastErr=``;overlayLayer=null;onSwitchChart;setOverlayLayer(e){this.overlayLayer=e,this.syncOverlayFromLocalFallback()}setChartSymbol(e){this.chartSymbol=e||`BTCUSDT`,this.pushOverlayState()}init(){this.buildDom(),this.syncOverlayFromLocalFallback(),this.refreshState(),this.pollTimer!==null&&window.clearInterval(this.pollTimer),this.pollTimer=window.setInterval(()=>{(this.isOpen||this.state?.config?.enabled||(this.state?.positions?.length??0)>0)&&this.refreshState()},6e3)}open(){this.backdrop||this.buildDom(),this.isOpen=!0,this.backdrop.classList.remove(`hidden`),this.refreshState(),this.tab===`journal`&&this.refreshJournal(),this.tab===`backtest`&&this.refreshBacktest()}close(){this.isOpen=!1,this.backdrop?.classList.add(`hidden`)}syncOverlayFromLocalFallback(){try{let e=localStorage.getItem(n);if(e&&this.overlayLayer){let t=JSON.parse(e);this.overlayLayer.setConfig(t)}}catch{}}pushOverlayState(){if(!this.overlayLayer||!this.state)return;let e=this.state.config,t={enabled:!!e.showOverlay,sessions:e.sessions||[`asia`,`london`,`ny`],adaptiveSessions:!!e.adaptiveSessions,orbMinutes:e.orbMinutes||15,customOpenUtc:e.customOpenUtc||`13:30`,customDurationMin:e.customDurationMin||390,weekdaysOnly:!!e.weekdaysOnly};try{localStorage.setItem(n,JSON.stringify(t))}catch{}this.overlayLayer.setConfig(t);let r=s(this.chartSymbol),i=(this.state.positions||[]).find(e=>s(e.symbol)===r)||null,a=i?{symbol:i.symbol,side:i.side,entry:i.entry,sl:i.sl,tp1:i.tp1,tp2:i.tp2,tp1Done:i.tp1Done,beDone:i.beDone,mode:i.mode}:null;this.overlayLayer.setActivePosition(a)}updateHeaderButton(){let e=document.getElementById(`orb-btn`);if(!e)return;let t=!!this.state?.config?.enabled,n=this.state?.positions?.length??0;e.classList.toggle(`orb-running`,t);let r=e.querySelector(`.orb-btn-dot`);r||(r=document.createElement(`span`),r.className=`orb-btn-dot`,e.prepend(r)),r.classList.toggle(`on`,t),r.classList.toggle(`live`,t&&this.state?.config?.mode===`live`),e.title=t?`Auto-ORB ACTIVE (${this.state?.config?.mode.toUpperCase()} · ${n} open)`:`Isolated Auto-ORB Opening Range Breakout Engine`}buildDom(){if(this.backdrop)return;let e=document.createElement(`div`);e.id=`orb-backdrop`,e.className=`orb-backdrop hidden`,e.innerHTML=`
      <div class="orb-modal" role="dialog" aria-label="Auto-ORB Strategy">
        <div class="orb-hdr">
          <div class="orb-title-wrap">
            <span class="orb-logo">&#9678;</span>
            <div>
              <div class="orb-title">Auto-ORB <span class="orb-iso-pill">ISOLATED ENGINE</span></div>
              <div class="orb-sub" id="orb-hdr-sub">Standalone Opening Range Breakout · Own Daemon, Overlay, Backtester &amp; Journal</div>
            </div>
          </div>
          <div class="orb-hdr-actions">
            <button type="button" class="btn small" id="orb-refresh-btn" title="Refresh Auto-ORB state">&#8635; Sync</button>
            <button type="button" class="btn small orb-close-btn" id="orb-close-btn" title="Close">&#10005;</button>
          </div>
        </div>
        <div class="orb-tabs" id="orb-tabs">
          <button type="button" class="orb-tab active" data-tab="engine">Live Engine</button>
          <button type="button" class="orb-tab" data-tab="strategy">Strategy Rules</button>
          <button type="button" class="orb-tab" data-tab="backtest">Backtester</button>
          <button type="button" class="orb-tab" data-tab="journal">ORB Journal</button>
        </div>
        <div class="orb-body" id="orb-body"></div>
      </div>
    `,document.body.appendChild(e),this.backdrop=e,this.modal=e.querySelector(`.orb-modal`),this.bodyEl=e.querySelector(`#orb-body`),e.addEventListener(`click`,t=>{t.target===e&&this.close()}),e.querySelector(`#orb-close-btn`)?.addEventListener(`click`,()=>this.close()),e.querySelector(`#orb-refresh-btn`)?.addEventListener(`click`,()=>{this.refreshState(),this.tab===`journal`&&this.refreshJournal()}),e.querySelector(`#orb-tabs`)?.addEventListener(`click`,t=>{let n=t.target.closest(`.orb-tab`);if(!n)return;let r=n.dataset.tab;r&&(this.tab=r,e.querySelectorAll(`.orb-tab`).forEach(e=>e.classList.toggle(`active`,e===n)),this.render(),r===`journal`&&this.refreshJournal(),r===`backtest`&&this.refreshBacktest())}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.isOpen&&this.close()})}async refreshState(){try{let e=await u(`/api/orb/state`);this.state=e,this.connected=!0,this.lastErr=``;let t=new Set([`ALL`,`ALL_CRYPTOS`,...e.config?.watchlist||[],...e.presetSymbols||[]]);t.size&&!t.has(this.btSymbol)&&(this.btSymbol=e.config?.watchlist?.length>1?`ALL`:e.config?.watchlist?.[0]||e.presetSymbols?.[0]||this.btSymbol),this.updateHeaderButton(),this.pushOverlayState(),(this.isOpen&&this.tab===`engine`||this.isOpen&&!this.bodyEl?.innerHTML.trim())&&this.render()}catch(e){this.connected=!1,this.lastErr=e?.message||`Cannot reach PC backend (/api/orb/state)`,this.isOpen&&this.render()}}async refreshJournal(){try{let e=this.journalMode?`?mode=${encodeURIComponent(this.journalMode)}`:``;this.journalData=await u(`/api/orb/journal${e}`),this.isOpen&&this.tab===`journal`&&this.render()}catch(e){this.lastErr=e?.message||`Failed to load ORB journal`,this.isOpen&&this.tab===`journal`&&this.render()}}async refreshBacktest(){try{this.btState=await u(`/api/orb/backtest`),this.isOpen&&this.tab===`backtest`&&this.render(),this.btState?.running?this.scheduleBtPoll():this.btPollTimer!==null&&(window.clearTimeout(this.btPollTimer),this.btPollTimer=null)}catch{}}scheduleBtPoll(){this.btPollTimer!==null&&window.clearTimeout(this.btPollTimer),this.btPollTimer=window.setTimeout(()=>{this.refreshBacktest()},1200)}async patchConfig(e,n){try{let r=await u(`/api/orb/config`,`POST`,e);this.state=r,this.connected=!0,this.updateHeaderButton(),this.pushOverlayState(),this.render(),n&&t(`Auto-ORB · ${n}`)}catch(e){t(`Auto-ORB Error: ${e?.message||`Config update failed`}`)}}render(){this.bodyEl&&(this.state?this.tab===`engine`?this.renderEngineTab():this.tab===`strategy`?this.renderStrategyTab():this.tab===`backtest`?this.renderBacktestTab():this.renderJournalTab():this.bodyEl.innerHTML=`
        <div class="orb-offline-card">
          <div class="orb-offline-title">${this.connected?`Loading Auto-ORB...`:`Auto-ORB PC Backend Offline`}</div>
          <p>${r(this.lastErr||`Start JonnysChart PC server (Start.bat) to run the 24/7 isolated Auto-ORB engine.`)}</p>
        </div>
      `)}renderEngineTab(){let e=this.state,n=e.config,l=e.clocks,d=e.preflight,f=l.active.length?l.active.map(e=>`
          <span class="orb-clock-chip active">
            <b>${r(e.shortLabel)}</b>
            <span>${r(e.phase.replace(`_`,` `))}</span>
            <small>${o(e.remainingSec)} left</small>
          </span>
        `).join(``):l.next?`<span class="orb-clock-chip next">Next Open: <b>${r(l.next.label)}</b> in ${o(l.next.startsInSec)}</span>`:`<span class="orb-clock-chip">No sessions enabled</span>`,p=e.positions.length?e.positions.map(e=>{let t=e.unrealizedPnlUsd>=0?`up`:`down`;return`
            <div class="orb-pos-card">
              <div class="orb-pos-top">
                <div class="orb-pos-id">
                  <span class="orb-side ${e.side===`LONG`?`long`:`short`}">${r(e.side)}</span>
                  <b>${r(e.coin)}</b>
                  <span class="orb-pill-sm ${e.mode===`live`?`live`:`shadow`}">${r(e.mode.toUpperCase())}</span>
                  <span class="orb-pill-sm">${r(e.sessionLabel)} · ${r(e.trigger.replace(`ORB_`,``))}</span>
                  ${e.tp1Done?`<span class="orb-pill-sm up">TP1 BANKED ✓</span>`:``}
                  ${e.protectStage&&e.protectStage!==`INITIAL`?`<span class="orb-pill-sm ${e.protectStage===`PROFIT_LOCK`||e.protectStage===`RUNNER_TRAIL`?`up`:`warn`}">${r(e.protectStage.replace(`_`,` `))}</span>`:e.beDone?`<span class="orb-pill-sm warn">BE/TRAIL</span>`:``}
                </div>
                <div class="orb-pos-pnl ${t}">${a(e.unrealizedPnlUsd)} <span>(${e.currentR>=0?`+`:``}${e.currentR.toFixed(2)}R)</span></div>
              </div>
              <div class="orb-pos-grid">
                <div><small>Entry</small><b>${i(e.entry)}</b></div>
                <div><small>Mark</small><b>${i(e.lastPrice)}</b></div>
                <div><small>SL</small><b class="down">${i(e.sl)}</b></div>
                <div><small>TP1</small><b class="up">${i(e.tp1)}</b></div>
                <div><small>TP2</small><b class="up">${e.tp2>0?i(e.tp2):`Runner`}</b></div>
                <div><small>Size / Risk</small><b>$${e.notionalUsd.toFixed(0)} / $${e.riskUsd.toFixed(0)}</b></div>
              </div>
              <div class="orb-pos-actions">
                <button type="button" class="btn small orb-jump-btn" data-sym="${r(e.symbol)}">View Chart</button>
                <button type="button" class="btn small orb-danger-btn orb-close-pos-btn" data-sym="${r(e.symbol)}">Close Position</button>
              </div>
            </div>
          `}).join(``):`<div class="orb-empty">No active Auto-ORB positions. Waiting for next valid ORB breakout signal.</div>`,m=e.scanner.length?e.scanner.map(e=>{let t=e.phase===`SIGNAL`?`sig`:e.phase===`RETEST_ARMED`||e.phase===`REVERSAL_WATCH`?`retest`:e.phase===`WATCHING`?`watch`:e.phase===`FORMING_ORB`?`form`:`muted`,n=e.signal?`${e.signal.side} @ ${i(e.signal.entry)} (${e.signal.trigger.replace(`ORB_`,``)})`:e.retestSide?`Armed ${e.retestSide} retest`:e.filterNote||`—`,a=e.htf?.ready?e.htf.bias:``,o=a?`<span class="orb-pill-sm ${a===`BULLISH`?`up`:a===`BEARISH`?`down`:`muted`}" title="${r(e.htf?.detail||``)}">${r((e.htf?.timeframe||`4h`).toUpperCase())} ${r(a)}</span>`:`<span class="muted">—</span>`;return`
            <tr class="orb-scan-row" data-sym="${r(e.symbol)}" title="Click to open on chart">
              <td><b>${r(c(e.symbol))}</b></td>
              <td>${r(e.shortLabel||`—`)}</td>
              <td>${o}</td>
              <td><span class="orb-phase ${t}">${r(e.phase.replace(`_`,` `))}</span></td>
              <td class="mono">${i(e.orbHigh)}</td>
              <td class="mono">${i(e.orbLow)}</td>
              <td class="mono">${e.orbRangePct>0?`${e.orbRangePct.toFixed(2)}%`:`—`}</td>
              <td class="mono">${i(e.lastPrice)}</td>
              <td class="orb-note-cell">${r(n)}</td>
            </tr>
          `}).join(``):`<tr><td colspan="9" class="orb-empty-td">Scanning watchlist...</td></tr>`;this.bodyEl.innerHTML=`
      <div class="orb-ctrl-bar">
        <div class="orb-ctrl-left">
          <button type="button" id="orb-toggle-run" class="btn orb-power-btn ${n.enabled?`on`:``}">
            ${n.enabled?`&#9679; AUTO-ORB ACTIVE`:`&#9654; START AUTO-ORB`}
          </button>
          <div class="orb-seg" id="orb-mode-seg">
            <button type="button" class="${n.mode===`shadow`?`active`:``}" data-mode="shadow">Shadow Paper</button>
            <button type="button" class="${n.mode===`live`?`active live`:``}" data-mode="live">Live Coinbase</button>
          </div>
          <label class="orb-inline-chk">
            <input type="checkbox" id="orb-ov-toggle" ${n.showOverlay?`checked`:``} />
            <span>Chart ORB Boxes</span>
          </label>
        </div>
        <div class="orb-ctrl-right">
          <span class="orb-vault-pill ${d.vaultUnlocked?`ok`:`locked`}">
            ${d.vaultUnlocked?`Vault Unlocked · $${d.equityUsd.toFixed(0)}`:`Vault Locked (Shadow OK)`}
          </span>
          ${e.positions.length?`<button type="button" id="orb-flatten-btn" class="btn small orb-danger-btn">Flatten ORB (${e.positions.length})</button>`:``}
        </div>
      </div>

      ${e.ddLocked?`
        <div class="orb-alert-banner">
          <span><b>Daily Drawdown Lock Active</b> (${a(e.dailyRealizedUsd)} realized today). New ORB entries are paused.</span>
          <button type="button" id="orb-reset-dd" class="btn small">Unlock Today</button>
        </div>
      `:``}

      <div class="orb-clock-strip">
        <span class="orb-clock-lbl">SESSIONS</span>
        ${f}
        <span class="orb-cfg-summary">${n.orbMinutes}m ORB → ${n.confirmTfMinutes}m Exec · ${n.entryMode===`retest`?`Retest`:`Close`}${n.htfFilterEnabled?` · ${(n.htfTimeframe||`4h`).toUpperCase()} HTF (${n.htfMode})`:``} · ${n.slMode.toUpperCase()} SL</span>
      </div>

      ${n.confluenceEnabled?(()=>{let t=e.confluence,a=t?.verdict||`WAITING`,o=a.includes(`BULL`)?`up`:a.includes(`BEAR`)?`down`:`muted`,s=(t?.checks||[]).map(e=>`<span class="orb-cf-chip ${e.bull?`bull`:e.bear?`bear`:``}">${e.bull?`▲`:e.bear?`▼`:`·`} ${r(e.name)}</span>`).join(``);return`
          <div class="orb-cf-card">
            <div class="orb-cf-top">
              <div class="orb-cf-title">
                <span class="orb-cf-tag">HIGHER CONFLUENCE LEADER</span>
                <b>${r(t?.symbol?`${c(t.symbol)}${n.confluenceSymbol===`AUTO`?` (AUTO)`:``}`:c(n.confluenceSymbol))}</b>
                <span class="orb-pill-sm">${r(n.confluenceMode.toUpperCase())} SYNC</span>
              </div>
              <div class="orb-cf-verdict ${o}">
                <b>${r(a.replace(`_`,` `))}</b>
                ${t?.ready?`<span>Bull ${t.bullScore}/4 · Bear ${t.bearScore}/4</span>`:`<span>Waiting for session open</span>`}
              </div>
            </div>
            ${t?.ready?`
              <div class="orb-cf-meta">
                <span>Px <b>${i(t.lastPrice)}</b></span>
                <span>ORB <b>${i(t.orbLow)} – ${i(t.orbHigh)}</b></span>
                <span>VWAP <b>${i(t.vwap)}</b></span>
                <span>Open Δ <b class="${t.retPct>=0?`up`:`down`}">${t.retPct>=0?`+`:``}${t.retPct.toFixed(2)}%</b></span>
                <span class="orb-cf-gates">
                  <b class="${t.allowLong?`up`:`muted`}">LONG ${t.allowLong?`✓`:`✕`}</b>
                  <b class="${t.allowShort?`down`:`muted`}">SHORT ${t.allowShort?`✓`:`✕`}</b>
                </span>
              </div>
              <div class="orb-cf-checks">${s}</div>
            `:``}
          </div>
        `})():``}

      <div class="orb-kpi-grid">
        <div class="orb-kpi">
          <small>Today Realized</small>
          <b class="${e.dailyRealizedUsd>=0?`up`:`down`}">${a(e.dailyRealizedUsd)}</b>
          <span>${e.todayMetrics.totalTrades} trades today</span>
        </div>
        <div class="orb-kpi">
          <small>All-Time Net PnL</small>
          <b class="${e.allMetrics.netPnlUsd>=0?`up`:`down`}">${a(e.allMetrics.netPnlUsd)}</b>
          <span>${e.allMetrics.netR>=0?`+`:``}${e.allMetrics.netR.toFixed(2)}R total</span>
        </div>
        <div class="orb-kpi">
          <small>Win Rate / PF</small>
          <b>${e.allMetrics.winRate.toFixed(1)}%</b>
          <span>PF ${e.allMetrics.profitFactor.toFixed(2)} · ${e.allMetrics.totalTrades} trades</span>
        </div>
        <div class="orb-kpi">
          <small>Open ORB Trades</small>
          <b>${e.positions.length} / ${n.maxConcurrentPositions}</b>
          <span>${e.effectiveSizing?.scaled?`Auto $${e.effectiveSizing.riskUsd.toFixed(2)}/tr (${e.effectiveSizing.riskPctEquity}%) · Max $${e.effectiveSizing.maxNotionalUsd.toFixed(0)} · ${n.leverage}x`:`Risk $${n.riskUsd}/trade · ${n.leverage}x`}</span>
        </div>
      </div>

      <div class="orb-section">
        <div class="orb-sec-hdr">Active Auto-ORB Positions</div>
        ${p}
      </div>

      <div class="orb-section">
        <div class="orb-sec-hdr">Live ORB Watchlist Scanner (${n.watchlist.length} symbols)</div>
        <div class="orb-table-wrap">
          <table class="orb-table">
            <thead>
              <tr>
                <th>Coin</th><th>Sess</th><th>HTF Trend</th><th>Phase</th><th>ORB High</th><th>ORB Low</th><th>Range</th><th>Price</th><th>Signal / Filter</th>
              </tr>
            </thead>
            <tbody>${m}</tbody>
          </table>
        </div>
      </div>

      <div class="orb-event-foot">Last event: ${r(e.lastEvent)}</div>
    `,this.bodyEl.querySelector(`#orb-toggle-run`)?.addEventListener(`click`,()=>{!n.enabled&&n.mode===`live`&&!d.vaultUnlocked?t(`Auto-ORB: Unlock Coinbase Vault in Trade panel first, or use Shadow Paper mode.`):this.patchConfig({enabled:!n.enabled},n.enabled?`Auto-ORB paused`:`Auto-ORB started`)}),this.bodyEl.querySelectorAll(`#orb-mode-seg button`).forEach(e=>{e.addEventListener(`click`,()=>{let r=e.dataset.mode;r!==n.mode&&(r===`live`&&!d.vaultUnlocked&&t(`Auto-ORB: Unlock Coinbase Vault in the Trade panel before starting live orders.`),this.patchConfig({mode:r},`Switched Auto-ORB to ${r.toUpperCase()} mode`))})}),this.bodyEl.querySelector(`#orb-ov-toggle`)?.addEventListener(`change`,e=>{let t=e.target.checked;this.patchConfig({showOverlay:t})}),this.bodyEl.querySelector(`#orb-flatten-btn`)?.addEventListener(`click`,async()=>{try{let e=await u(`/api/orb/flatten`,`POST`,{});e.state&&(this.state=e.state),this.pushOverlayState(),this.render(),t(`Auto-ORB: Flattened ${e.closed?.length||0} ORB position(s)`)}catch(e){t(`Auto-ORB: ${e?.message||`Flatten failed`}`)}}),this.bodyEl.querySelector(`#orb-reset-dd`)?.addEventListener(`click`,async()=>{try{this.state=await u(`/api/orb/reset_dd_lock`,`POST`,{}),this.render()}catch{}}),this.bodyEl.querySelectorAll(`.orb-close-pos-btn`).forEach(e=>{e.addEventListener(`click`,async()=>{let n=e.dataset.sym||``;try{let e=await u(`/api/orb/close`,`POST`,{symbol:n});if(e&&e.ok===!1)throw Error(e.error||`Close failed`);e.state&&(this.state=e.state),this.pushOverlayState(),this.render(),t(`Auto-ORB: Closed ${s(n)}`)}catch(e){t(`Auto-ORB: ${e?.message||`Close failed`}`)}})}),this.bodyEl.querySelectorAll(`.orb-jump-btn, .orb-scan-row`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.sym;t&&this.onSwitchChart&&(this.close(),this.onSwitchChart(t))})})}renderStrategyTab(){let e=this.state,t=e.config,n=new Set(t.sessions||[`ny`]),i=new Set(t.watchlist||[]),a=Array.from(new Set([...e.presetSymbols||[],...t.watchlist||[]]));this.bodyEl.innerHTML=`
      <form id="orb-cfg-form" class="orb-form">
        <div class="orb-form-grid">
          <div class="orb-card">
            <div class="orb-card-title">1. Sessions &amp; Opening Range</div>
            <div class="orb-chip-row">
              <label class="orb-chip"><input type="checkbox" name="sess" value="ny" ${n.has(`ny`)?`checked`:``} /><span>NY Cash (09:30 ET)</span></label>
              <label class="orb-chip"><input type="checkbox" name="sess" value="london" ${n.has(`london`)?`checked`:``} /><span>London (08:00 UK)</span></label>
              <label class="orb-chip"><input type="checkbox" name="sess" value="asia" ${n.has(`asia`)?`checked`:``} /><span>Asia (${t.adaptiveSessions?`01:00 UTC · Mon–Fri`:`00:00 UTC`})</span></label>
              <label class="orb-chip"><input type="checkbox" name="sess" value="custom" ${n.has(`custom`)?`checked`:``} /><span>Custom UTC</span></label>
            </div>
            <label class="orb-chk" title="Applies 5.9-year (2021-2026) verified session schedule: Asia 01:00 UTC (Mon–Fri, skips midnight stop-hunt) · London 08:00 UK (24/7) · NY 09:30 ET (Mon–Fri)"><input type="checkbox" name="adaptiveSessions" ${t.adaptiveSessions?`checked`:``} /><span><b>Adaptive Session Schedule</b> (Asia 01:00 Mon–Fri · London 24/7 · 60m→15m)</span></label>
            <div class="orb-f-row">
              <label><span>ORB Length</span>
                <select name="orbMinutes">
                  ${[5,15,30,60].map(e=>`<option value="${e}" ${t.orbMinutes===e?`selected`:``}>${e} min</option>`).join(``)}
                </select>
              </label>
              <label><span>Confirm Candle</span>
                <select name="confirmTfMinutes">
                  ${[1,5,15].map(e=>`<option value="${e}" ${t.confirmTfMinutes===e?`selected`:``}>${e}m close</option>`).join(``)}
                </select>
              </label>
            </div>
            <div class="orb-f-row">
              <label><span>Entry Window (min)</span><input type="number" name="entryWindowMinutes" min="15" max="720" step="15" value="${t.entryWindowMinutes}" /></label>
              <label><span>Custom Open UTC</span><input type="text" name="customOpenUtc" value="${r(t.customOpenUtc)}" placeholder="13:30" /></label>
            </div>
            <label class="orb-chk"><input type="checkbox" name="weekdaysOnly" ${t.weekdaysOnly?`checked`:``} /><span>Weekdays Only (Mon–Fri, skip Sat/Sun)</span></label>
          </div>

          <div class="orb-card">
            <div class="orb-card-title">2. Entry Trigger &amp; Filters</div>
            <div class="orb-f-row">
              <label><span>Entry Mode</span>
                <select name="entryMode">
                  <option value="close" ${t.entryMode===`close`?`selected`:``}>Candle Close Outside ORB</option>
                  <option value="retest" ${t.entryMode===`retest`?`selected`:``}>Breakout + Retest ORB Edge</option>
                </select>
              </label>
              <label><span>Direction</span>
                <select name="direction">
                  <option value="both" ${t.direction===`both`?`selected`:``}>Long &amp; Short</option>
                  <option value="long" ${t.direction===`long`?`selected`:``}>Long Only</option>
                  <option value="short" ${t.direction===`short`?`selected`:``}>Short Only</option>
                </select>
              </label>
            </div>
            <div class="orb-f-row">
              <label><span>Breakout Buffer %</span><input type="number" name="breakoutBufferPct" min="0" max="1" step="0.01" value="${t.breakoutBufferPct}" /></label>
              <label><span>Candle Body / Close Pos</span>
                <div class="orb-pair">
                  <input type="number" name="minBodyRatio" min="0" max="0.9" step="0.05" value="${t.minBodyRatio??.45}" title="Min breakout candle body/range ratio (0=off)" />
                  <input type="number" name="minClosePos" min="0" max="0.95" step="0.05" value="${t.minClosePos??.65}" title="Min close position in direction (0=off)" />
                </div>
              </label>
            </div>
            <div class="orb-f-row">
              <label><span>Min HTF ADX (Chop Gate)</span><input type="number" name="minHtfAdx" min="0" max="60" step="1" value="${t.minHtfAdx??22}" title="Wilder 14 ADX floor on closed HTF bars (0=off)" /></label>
              <label><span>Retest Tol % / Bars</span>
                <div class="orb-pair">
                  <input type="number" name="retestTolerancePct" min="5" max="100" step="5" value="${t.retestTolerancePct}" title="Retest zone % of ORB range" />
                  <input type="number" name="retestMaxBars" min="1" max="30" step="1" value="${t.retestMaxBars}" title="Max bars to wait for retest" />
                </div>
              </label>
            </div>
            <div class="orb-f-row">
              <label><span>Min ORB Range %</span><input type="number" name="minRangePct" min="0" max="5" step="0.05" value="${t.minRangePct}" /></label>
              <label><span>Max ORB Range %</span><input type="number" name="maxRangePct" min="0.2" max="20" step="0.1" value="${t.maxRangePct}" /></label>
            </div>
            <div class="orb-f-row">
              <label title="Crabel Volatility Compression: max ORB box / closed 4h ATR14 (0=off; 0.65 = 5.9y verified compressed ORB with naturally tight SL)"><span>Squeeze ORB/4hATR · Anti-Chase</span>
                <div class="orb-pair">
                  <input type="number" name="maxOrbAtrRatio" min="0" max="5" step="0.05" value="${t.maxOrbAtrRatio??.65}" title="Max ORB range / 4h ATR14 (0=off)" />
                  <input type="number" name="maxExtEma20Atr" min="0" max="10" step="0.1" value="${t.maxExtEma20Atr??1.8}" title="Max distance from 4h EMA20 in 4h ATR (0=off)" />
                </div>
              </label>
              <label title="Cross-Sectional Relative Strength vs Leader over N closed days (0=off; 14 = LONG leaders, SHORT laggards)"><span>RS vs Leader (Days, 0=Off)</span><input type="number" name="rsLookbackDays" min="0" max="90" step="1" value="${t.rsLookbackDays??14}" /></label>
            </div>
            <div class="orb-f-row">
              <label class="orb-chk"><input type="checkbox" name="vwapFilter" ${t.vwapFilter?`checked`:``} /><span>Session VWAP Alignment</span></label>
              <div class="orb-chk"><label class="orb-chk" style="margin:0;padding:0;gap:6px"><input type="checkbox" name="volumeFilter" ${t.volumeFilter?`checked`:``} /><span>Vol &ge;</span></label><input class="orb-mini-in" type="number" name="minVolRatio" min="0.5" max="5" step="0.05" value="${t.minVolRatio}" /><span>x Avg</span></div>
            </div>
            <div class="orb-cf-sep"></div>
            <label class="orb-chk"><input type="checkbox" name="htfFilterEnabled" ${t.htfFilterEnabled?`checked`:``} /><span><b>Higher Timeframe (HTF) Trend Filter</b> (evaluates counter-trend validity)</span></label>
            <div class="orb-f-row">
              <label><span>HTF Timeframe</span>
                <select name="htfTimeframe">
                  <option value="4h+1d" ${t.htfTimeframe===`4h+1d`?`selected`:``}>4h + 1d Macro Trend (5.9Y Verified)</option>
                  <option value="1h+4h" ${t.htfTimeframe===`1h+4h`?`selected`:``}>1h + 4h Dual HTF</option>
                  <option value="4h" ${t.htfTimeframe===`4h`?`selected`:``}>4h Institutional Trend</option>
                  <option value="1h" ${t.htfTimeframe===`1h`?`selected`:``}>1h Intraday Trend</option>
                </select>
              </label>
              <label><span>Counter-Trend Rule</span>
                <select name="htfMode">
                  <option value="aligned" ${t.htfMode===`aligned`?`selected`:``}>Aligned (Must Match HTF, Blocks Neutral)</option>
                  <option value="strict" ${t.htfMode===`strict`?`selected`:``}>Strict (Never Trade Against HTF)</option>
                  <option value="smart" ${t.htfMode===`smart`?`selected`:``}>Smart (Needs EMA20 Reclaim + 4/4 Leader)</option>
                </select>
              </label>
            </div>
            <div class="orb-cf-sep"></div>
            <label class="orb-chk"><input type="checkbox" name="confluenceEnabled" ${t.confluenceEnabled?`checked`:``} /><span><b>Higher Confluence Leader</b> (AUTO: BTC confirms Crypto · QQQ confirms SPX)</span></label>
            <div class="orb-f-row">
              <label><span>Leader Symbol</span>
                <select name="confluenceSymbol">
                  ${[`AUTO`,`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`QQQ_USDC-PERPETUAL`,`SPY_USDC-PERPETUAL`].map(e=>`<option value="${e}" ${t.confluenceSymbol===e?`selected`:``}>${r(c(e))}</option>`).join(``)}
                </select>
              </label>
              <label><span>Sync Strictness</span>
                <select name="confluenceMode">
                  <option value="strong" ${t.confluenceMode===`strong`?`selected`:``}>Strong (3/4+ Bull/Bear)</option>
                  <option value="breakout" ${t.confluenceMode===`breakout`?`selected`:``}>Strict Dual-ORB Breakout</option>
                  <option value="bias" ${t.confluenceMode===`bias`?`selected`:``}>Bias (Mid + VWAP Sync)</option>
                </select>
              </label>
            </div>
          </div>

          <div class="orb-card">
            <div class="orb-card-title">3. Tight Stop, Reversal Catch &amp; Profit-Lock Runner</div>
            <label class="orb-chk" title="Failed upside breakout closing back inside ORB → SHORT from top of ORB (SL above trap high); failed downside breakdown closing back inside ORB → LONG from bottom of ORB (SL below trap low)."><input type="checkbox" name="trapReversalEnabled" ${t.trapReversalEnabled?`checked`:``} /><span><b>Failed-Breakout Trap Reversal</b> (Short from ORB top on failed Long · Long from ORB bottom on failed Short)</span></label>
            <div class="orb-f-row">
              <label class="orb-chk"><input type="checkbox" name="reversalEnabled" ${t.reversalEnabled?`checked`:``} /><span><b>Opposite-Edge Reversal</b> (flip if 1st ORB stops out)</span></label>
              <label class="orb-chk"><input type="checkbox" name="profitLockEnabled" ${t.profitLockEnabled?`checked`:``} /><span><b>4-Stage Profit Lock</b> (Risk-Cut → BE → Floors → Trail)</span></label>
            </div>
            <div class="orb-f-row">
              <label><span>Stop Loss Mode</span>
                <select name="slMode">
                  <option value="opposite" ${t.slMode===`opposite`?`selected`:``}>Opposite ORB Edge (Compressed)</option>
                  <option value="atr4h" ${t.slMode===`atr4h`?`selected`:``}>4h ATR Stop (Vol-Normalized)</option>
                  <option value="midpoint" ${t.slMode===`midpoint`?`selected`:``}>ORB Midpoint 50% (Tight)</option>
                  <option value="atr_capped" ${t.slMode===`atr_capped`?`selected`:``}>Opposite Capped %</option>
                </select>
              </label>
              <label><span>SL Buf % / Cap % / ATR×</span>
                <div class="orb-pair">
                  <input type="number" name="slBufferPct" min="0" max="1" step="0.01" value="${t.slBufferPct}" title="SL Buffer %" />
                  <input type="number" name="maxSlPct" min="0.25" max="15" step="0.1" value="${t.maxSlPct}" title="Max SL Cap %" />
                  <input type="number" name="slAtrMult" min="0.3" max="4" step="0.05" value="${t.slAtrMult??1}" title="4h ATR Multiplier (when SL Mode = 4h ATR)" />
                </div>
              </label>
            </div>
            <label class="orb-chk" title="Keeps trailing stop arming & swing buffer anchored to the full opposite-ORB distance even when initial SL is tightened, so runners keep full breathing room"><input type="checkbox" name="decoupleTrailRisk" ${t.decoupleTrailRisk===!1?``:`checked`} /><span><b>Decouple Trailing Stop from Tight SL</b> (let runners breathe untouched)</span></label>
            <div class="orb-f-row">
              <label class="orb-chk"><input type="checkbox" name="tp1Enabled" ${t.tp1Enabled?`checked`:``} /><span>Partial TP1</span></label>
              <label><span>TP1 R / Close %</span>
                <div class="orb-pair">
                  <input type="number" name="tp1R" min="0.5" max="10" step="0.1" value="${t.tp1R}" />
                  <input type="number" name="tp1ClosePct" min="10" max="90" step="5" value="${t.tp1ClosePct}" />
                </div>
              </label>
            </div>
            <div class="orb-f-row">
              <label><span>Final TP2 (R, 0=Runner)</span><input type="number" name="tp2R" min="0" max="20" step="0.25" value="${t.tp2R}" /></label>
              <label><span>Break-Even Trigger (R)</span><input type="number" name="breakevenR" min="0" max="5" step="0.1" value="${t.breakevenR}" /></label>
            </div>
            <div class="orb-f-row">
              <label class="orb-chk"><input type="checkbox" name="trailEnabled" ${t.trailEnabled?`checked`:``} /><span>Trail Stop</span></label>
              <label><span>Start R / Dist R (Fixed)</span>
                <div class="orb-pair">
                  <input type="number" name="trailStartR" min="0.5" max="10" step="0.1" value="${t.trailStartR}" />
                  <input type="number" name="trailDistanceR" min="0.2" max="5" step="0.05" value="${t.trailDistanceR}" />
                </div>
              </label>
            </div>
            <div class="orb-f-row">
              <label title="Rolling market-structure swing low/high lookback in hours (0 = fixed-R trail; 14h = 365d 4/4-quarter verified crypto trail that moves to BE only once structure clears entry)"><span>Structure Swing (h, 0=Off)</span><input type="number" name="structureTrailHours" min="0" max="72" step="1" value="${t.structureTrailHours??14}" /></label>
              <label title="Arm structure swing trail at this R multiple / buffer in R outside the swing extreme"><span>Struct Arm R / Buf R</span>
                <div class="orb-pair">
                  <input type="number" name="structureTrailArmR" min="0.5" max="10" step="0.1" value="${t.structureTrailArmR??1.5}" />
                  <input type="number" name="structureTrailBufR" min="0" max="1" step="0.05" value="${t.structureTrailBufR??.15}" />
                </div>
              </label>
            </div>
            <div class="orb-f-row">
              <label class="orb-chk"><input type="checkbox" name="eodExit" ${t.eodExit?`checked`:``} /><span>Session EOD Flatten</span></label>
              <label><span>Mins Before Close</span><input type="number" name="eodMinutesBeforeClose" min="1" max="60" step="1" value="${t.eodMinutesBeforeClose}" /></label>
            </div>
          </div>

          <div class="orb-card">
            <div class="orb-card-title">4. Risk Sizing &amp; Watchlist</div>
            <label class="orb-chk" title="Automatically compounds Auto-ORB trade risk, max notional, and daily drawdown cap as your live Coinbase portfolio equity grows (falls back to fixed $ amounts when vault is locked)."><input type="checkbox" name="autoScaleEquity" ${t.autoScaleEquity?`checked`:``} /><span><b>Auto-Scale to Equity (Compound Profits)</b>${e.effectiveSizing?.scaled?` · Live $${e.effectiveSizing.riskUsd.toFixed(2)}/tr · Max $${e.effectiveSizing.maxNotionalUsd.toFixed(0)}`:``}</span></label>
            <div class="orb-f-row">
              <label title="Per-trade risk % / Total ORB margin budget % / Daily max loss % of live equity"><span>Equity % (Risk / Budget / Daily DD)</span>
                <div class="orb-pair">
                  <input type="number" name="riskPctEquity" min="0.2" max="5" step="0.05" value="${t.riskPctEquity??1.25}" title="Risk % of live equity per trade" />
                  <input type="number" name="maxMarginPctEquity" min="10" max="85" step="5" value="${t.maxMarginPctEquity??60}" title="Max % of equity budgeted across concurrent ORB slots" />
                  <input type="number" name="dailyMaxLossPctEquity" min="0" max="25" step="0.5" value="${t.dailyMaxLossPctEquity??3.5}" title="Daily max loss % of live equity (0=off)" />
                </div>
              </label>
            </div>
            <div class="orb-f-row">
              <label><span>Fallback Risk ($)</span><input type="number" name="riskUsd" min="1" max="50000" step="1" value="${t.riskUsd}" /></label>
              <label><span>Fallback Max Notional ($)</span><input type="number" name="maxNotionalUsd" min="5" max="500000" step="10" value="${t.maxNotionalUsd}" /></label>
            </div>
            <div class="orb-f-row">
              <label><span>Leverage (x)</span><input type="number" name="leverage" min="1" max="50" step="1" value="${t.leverage}" /></label>
              <label><span>Fallback Daily Max Loss ($)</span><input type="number" name="dailyMaxLossUsd" min="0" max="50000" step="5" value="${t.dailyMaxLossUsd}" /></label>
            </div>
            <div class="orb-f-row">
              <label><span>Max Trades / Session</span><input type="number" name="maxTradesPerSession" min="1" max="5" step="1" value="${t.maxTradesPerSession}" /></label>
              <label><span>Max Concurrent</span><input type="number" name="maxConcurrentPositions" min="1" max="12" step="1" value="${t.maxConcurrentPositions}" /></label>
            </div>
            <div class="orb-f-row">
              <label><span>Fee / Slippage (bps)</span>
                <div class="orb-pair">
                  <input type="number" name="feeBps" min="0" max="50" step="0.5" value="${t.feeBps}" />
                  <input type="number" name="slippageBps" min="0" max="50" step="0.5" value="${t.slippageBps}" />
                </div>
              </label>
              <label><span>ntfy.sh Topic (Optional)</span><input type="text" name="ntfyTopic" value="${r(t.ntfyTopic)}" placeholder="my-orb-alerts" /></label>
            </div>
          </div>
        </div>

        <div class="orb-card orb-wl-card">
          <div class="orb-wl-hdr">
            <div class="orb-card-title">Watchlist Symbols (${i.size} active)</div>
            <div class="orb-pair" style="gap:6px;flex-wrap:wrap">
              <button type="button" id="orb-crypto-preset-btn" class="btn small orb-save-btn">5.9Y Verified Crypto ORB (22 Coins · Asia+LDN)</button>
              <button type="button" id="orb-majors-preset-btn" class="btn small">Top 8 Majors (5.9Y Verified)</button>
              <button type="button" id="orb-spx-preset-btn" class="btn small">SPX Preset</button>
            </div>
          </div>
          <div class="orb-wl-grid">
            ${a.map(e=>`
              <label class="orb-chip">
                <input type="checkbox" name="wl" value="${r(e)}" ${i.has(e)?`checked`:``} />
                <span>${r(c(e))}</span>
              </label>
            `).join(``)}
          </div>
          <div class="orb-wl-add">
            <input type="text" id="orb-custom-sym" placeholder="Add symbol (e.g. AAPL_USDC-PERPETUAL or DOGEUSDT)" />
            <button type="button" id="orb-add-sym-btn" class="btn small">+ Add</button>
          </div>
        </div>

        <div class="orb-form-actions">
          <button type="submit" class="btn orb-save-btn">Save Auto-ORB Strategy</button>
        </div>
      </form>
    `;let o=e.recommendedCryptoSymbols&&e.recommendedCryptoSymbols.length?e.recommendedCryptoSymbols:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`ZEC_USDC-PERPETUAL`,`AVAX_USDC-PERPETUAL`,`ADA_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`ENA_USDC-PERPETUAL`,`NEAR_USDC-PERPETUAL`,`1000PEPE_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`AAVE_USDC-PERPETUAL`,`DOT_USDC-PERPETUAL`,`DOGE_USDC-PERPETUAL`,`BNB_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`WLD_USDC-PERPETUAL`,`HBAR_USDC-PERPETUAL`,`INJ_USDC-PERPETUAL`,`ETC_USDC-PERPETUAL`];this.bodyEl.querySelector(`#orb-crypto-preset-btn`)?.addEventListener(`click`,()=>{this.patchConfig({watchlist:o,sessions:[`asia`,`london`],adaptiveSessions:!0,weekdaysOnly:!1,orbMinutes:60,confirmTfMinutes:15,entryMode:`close`,breakoutBufferPct:.03,minBodyRatio:.45,minClosePos:.65,entryWindowMinutes:180,minRangePct:.3,maxRangePct:6,maxOrbAtrRatio:.65,maxExtEma20Atr:1.8,rsLookbackDays:14,vwapFilter:!0,volumeFilter:!1,minVolRatio:1.15,htfFilterEnabled:!0,htfTimeframe:`4h+1d`,htfMode:`aligned`,minHtfAdx:20,confluenceEnabled:!0,confluenceSymbol:`AUTO`,confluenceMode:`strong`,reversalEnabled:!1,trapReversalEnabled:!1,profitLockEnabled:!1,slMode:`opposite`,slAtrMult:1,slBufferPct:.05,maxSlPct:4,decoupleTrailRisk:!0,tp1Enabled:!1,tp1R:1.8,tp1ClosePct:45,tp2R:0,breakevenR:0,trailEnabled:!0,trailStartR:2.5,trailDistanceR:1.5,structureTrailHours:48,structureTrailArmR:1.5,structureTrailBufR:.15,eodExit:!1,autoScaleEquity:!0,riskPctEquity:1.25,maxMarginPctEquity:60,dailyMaxLossPctEquity:3.5,leverage:5,maxTradesPerSession:2,maxConcurrentPositions:4,feeBps:6,slippageBps:3},`Applied 5.9Y-Verified Crypto ORB (${o.length} coins · Asia+LDN 60m→15m · Squeeze+RS14 · 48h Trail · Compounding ON)`)}),this.bodyEl.querySelector(`#orb-majors-preset-btn`)?.addEventListener(`click`,()=>{this.patchConfig({watchlist:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`BNB_USDC-PERPETUAL`,`DOGE_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`AVAX_USDC-PERPETUAL`],sessions:[`asia`,`london`],adaptiveSessions:!0,weekdaysOnly:!1,orbMinutes:60,confirmTfMinutes:15,entryWindowMinutes:180,htfFilterEnabled:!0,htfTimeframe:`4h+1d`,htfMode:`aligned`,minHtfAdx:20,minBodyRatio:.45,minClosePos:.65,confluenceEnabled:!0,confluenceSymbol:`AUTO`,confluenceMode:`strong`,minRangePct:.3,maxRangePct:6,maxOrbAtrRatio:.65,maxExtEma20Atr:1.8,rsLookbackDays:14,slMode:`opposite`,slAtrMult:1,maxSlPct:4,decoupleTrailRisk:!0,volumeFilter:!1,reversalEnabled:!1,trapReversalEnabled:!1,profitLockEnabled:!1,tp1Enabled:!1,breakevenR:0,trailEnabled:!0,trailStartR:2.5,trailDistanceR:1.5,structureTrailHours:48,structureTrailArmR:1.5,structureTrailBufR:.15,eodExit:!1,autoScaleEquity:!0,riskPctEquity:1.25,maxMarginPctEquity:60,dailyMaxLossPctEquity:3.5,feeBps:6,slippageBps:3,maxConcurrentPositions:4},`Applied Top 8 Crypto Majors 5.9Y-Verified ORB preset`)}),this.bodyEl.querySelector(`#orb-spx-preset-btn`)?.addEventListener(`click`,()=>{this.patchConfig({watchlist:[`SPY_USDC-PERPETUAL`],sessions:[`ny`],adaptiveSessions:!1,weekdaysOnly:!0,orbMinutes:15,confirmTfMinutes:5,entryMode:`close`,breakoutBufferPct:.03,minBodyRatio:0,minClosePos:0,entryWindowMinutes:180,minRangePct:.2,maxRangePct:2.5,maxOrbAtrRatio:0,maxExtEma20Atr:0,rsLookbackDays:0,vwapFilter:!0,volumeFilter:!1,htfFilterEnabled:!0,htfTimeframe:`4h`,htfMode:`smart`,minHtfAdx:0,confluenceEnabled:!0,confluenceSymbol:`QQQ_USDC-PERPETUAL`,confluenceMode:`breakout`,reversalEnabled:!0,trapReversalEnabled:!1,profitLockEnabled:!0,slMode:`opposite`,slBufferPct:.05,maxSlPct:1.25,decoupleTrailRisk:!0,tp1Enabled:!0,tp1R:1.8,tp1ClosePct:45,tp2R:0,breakevenR:1,trailEnabled:!0,trailStartR:1.8,trailDistanceR:.75,structureTrailHours:0,eodExit:!0,riskUsd:10,maxNotionalUsd:600,leverage:5,maxTradesPerSession:2,dailyMaxLossUsd:25,feeBps:2,slippageBps:1},`Applied SPX 15m ORB -> 5m Exec + 4h Smart HTF + Nasdaq preset`)}),this.bodyEl.querySelector(`#orb-add-sym-btn`)?.addEventListener(`click`,()=>{let e=(this.bodyEl.querySelector(`#orb-custom-sym`)?.value||``).trim().toUpperCase();if(!e)return;let t=Array.from(new Set([...this.state.config.watchlist||[],e]));this.patchConfig({watchlist:t},`Added ${e} to Auto-ORB watchlist`)}),this.bodyEl.querySelector(`#orb-cfg-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=r.getAll(`sess`).map(String),a=r.getAll(`wl`).map(String),o=(e,t)=>{let n=Number(r.get(e));return Number.isFinite(n)?n:t},s={sessions:i.length?i:[`ny`],adaptiveSessions:r.get(`adaptiveSessions`)===`on`,watchlist:a.length?a:t.watchlist,orbMinutes:o(`orbMinutes`,t.orbMinutes),confirmTfMinutes:o(`confirmTfMinutes`,t.confirmTfMinutes),entryWindowMinutes:o(`entryWindowMinutes`,t.entryWindowMinutes),customOpenUtc:String(r.get(`customOpenUtc`)||t.customOpenUtc),weekdaysOnly:r.get(`weekdaysOnly`)===`on`,htfFilterEnabled:r.get(`htfFilterEnabled`)===`on`,htfTimeframe:String(r.get(`htfTimeframe`)),htfMode:String(r.get(`htfMode`)),minHtfAdx:o(`minHtfAdx`,t.minHtfAdx??20),confluenceEnabled:r.get(`confluenceEnabled`)===`on`,confluenceSymbol:String(r.get(`confluenceSymbol`)||t.confluenceSymbol),confluenceMode:String(r.get(`confluenceMode`)),entryMode:String(r.get(`entryMode`))===`retest`?`retest`:`close`,direction:String(r.get(`direction`)),breakoutBufferPct:o(`breakoutBufferPct`,t.breakoutBufferPct),minBodyRatio:o(`minBodyRatio`,t.minBodyRatio??.45),minClosePos:o(`minClosePos`,t.minClosePos??.65),retestTolerancePct:o(`retestTolerancePct`,t.retestTolerancePct),retestMaxBars:o(`retestMaxBars`,t.retestMaxBars),minRangePct:o(`minRangePct`,t.minRangePct),maxRangePct:o(`maxRangePct`,t.maxRangePct),maxOrbAtrRatio:o(`maxOrbAtrRatio`,t.maxOrbAtrRatio??.65),maxExtEma20Atr:o(`maxExtEma20Atr`,t.maxExtEma20Atr??1.8),rsLookbackDays:o(`rsLookbackDays`,t.rsLookbackDays??14),vwapFilter:r.get(`vwapFilter`)===`on`,volumeFilter:r.get(`volumeFilter`)===`on`,minVolRatio:o(`minVolRatio`,t.minVolRatio),reversalEnabled:r.get(`reversalEnabled`)===`on`,trapReversalEnabled:r.get(`trapReversalEnabled`)===`on`,profitLockEnabled:r.get(`profitLockEnabled`)===`on`,slMode:String(r.get(`slMode`)),slAtrMult:o(`slAtrMult`,t.slAtrMult??1),slBufferPct:o(`slBufferPct`,t.slBufferPct),maxSlPct:o(`maxSlPct`,t.maxSlPct),decoupleTrailRisk:r.get(`decoupleTrailRisk`)===`on`,tp1Enabled:r.get(`tp1Enabled`)===`on`,tp1R:o(`tp1R`,t.tp1R),tp1ClosePct:o(`tp1ClosePct`,t.tp1ClosePct),tp2R:o(`tp2R`,t.tp2R),breakevenR:o(`breakevenR`,t.breakevenR),trailEnabled:r.get(`trailEnabled`)===`on`,trailStartR:o(`trailStartR`,t.trailStartR),trailDistanceR:o(`trailDistanceR`,t.trailDistanceR),structureTrailHours:o(`structureTrailHours`,t.structureTrailHours??14),structureTrailArmR:o(`structureTrailArmR`,t.structureTrailArmR??1.5),structureTrailBufR:o(`structureTrailBufR`,t.structureTrailBufR??.15),eodExit:r.get(`eodExit`)===`on`,eodMinutesBeforeClose:o(`eodMinutesBeforeClose`,t.eodMinutesBeforeClose),autoScaleEquity:r.get(`autoScaleEquity`)===`on`,riskPctEquity:o(`riskPctEquity`,t.riskPctEquity??1.25),maxMarginPctEquity:o(`maxMarginPctEquity`,t.maxMarginPctEquity??60),dailyMaxLossPctEquity:o(`dailyMaxLossPctEquity`,t.dailyMaxLossPctEquity??3.5),riskUsd:o(`riskUsd`,t.riskUsd),maxNotionalUsd:o(`maxNotionalUsd`,t.maxNotionalUsd),leverage:o(`leverage`,t.leverage),dailyMaxLossUsd:o(`dailyMaxLossUsd`,t.dailyMaxLossUsd),maxTradesPerSession:o(`maxTradesPerSession`,t.maxTradesPerSession),maxConcurrentPositions:o(`maxConcurrentPositions`,t.maxConcurrentPositions),feeBps:o(`feeBps`,t.feeBps),slippageBps:o(`slippageBps`,t.slippageBps),ntfyTopic:String(r.get(`ntfyTopic`)||``).trim()};this.patchConfig(s,`Auto-ORB strategy saved`)})}renderBacktestTab(){let e=this.state,n=Array.from(new Set([...e.config.watchlist||[],...e.presetSymbols||[]])),o=this.btState,l=o?.result,f=l?.ok?l.metrics:null,p=`<div class="orb-empty">Pick a symbol and lookback window to simulate your exact Auto-ORB rules with real fees &amp; slippage.</div>`;if(o?.running)p=`<div class="orb-loading">Running Auto-ORB backtest on <b>${r(o.symbol)}</b> (${o.days}d)... ${r(o.progress||``)}</div>`;else if(o?.error)p=`<div class="orb-alert-banner">${r(o.error)}</div>`;else if(f){let e=Object.entries(f.bySession||{}).map(([e,t])=>`
        <span class="orb-sess-stat">
          <b>${r(e)}</b> · ${t.trades} tr · ${t.winRate}% WR · <span class="${t.pnlUsd>=0?`up`:`down`}">${a(t.pnlUsd)}</span> (${t.netR>=0?`+`:``}${t.netR.toFixed(1)}R)
        </span>
      `).join(``),t=Object.entries(l.byCoin||{}).sort((e,t)=>(t[1]?.pnlUsd||0)-(e[1]?.pnlUsd||0)).map(([e,t])=>`
          <span class="orb-sess-stat">
            <b>${r(e)}</b> · ${t.trades} tr · ${t.winRate}% WR · <span class="${t.pnlUsd>=0?`up`:`down`}">${a(t.pnlUsd)}</span>
          </span>
        `).join(``),n=!!l.portfolio,o=(l.trades||[]).slice().reverse().map(e=>`
        <tr>
          <td class="mono">${r(e.day)}</td>
          ${n?`<td><b>${r(e.coin||s(e.symbol||``))}</b></td>`:``}
          <td>${r(e.sessionLabel)}</td>
          <td><span class="orb-side ${e.side===`LONG`?`long`:`short`}">${r(e.side)}</span></td>
          <td>${r(String(e.trigger||``).replace(`ORB_`,``))}</td>
          <td class="mono">${Number(e.orbRangePct).toFixed(2)}%</td>
          <td class="mono">${i(e.entry)}</td>
          <td class="mono">${i(e.exit)}</td>
          <td>${r(e.exitReason)}</td>
          <td class="mono ${e.rMultiple>=0?`up`:`down`}">${e.rMultiple>=0?`+`:``}${Number(e.rMultiple).toFixed(2)}R</td>
          <td class="mono ${e.pnlUsd>=0?`up`:`down`}">${a(e.pnlUsd)}</td>
        </tr>
      `).join(``)||`<tr><td colspan="${n?11:10}" class="orb-empty-td">No ORB trades triggered in this window.</td></tr>`,c=l.validation,u=c&&c.outOfSample?.trades>0?`
        <div class="orb-sess-strip">
          <span class="orb-sess-stat"><b>70% IS</b> · ${c.inSample.trades} tr · PF ${c.inSample.profitFactor} · <span class="${c.inSample.netPnlUsd>=0?`up`:`down`}">${a(c.inSample.netPnlUsd)}</span></span>
          <span class="orb-sess-stat"><b>30% OOS</b> · ${c.outOfSample.trades} tr · PF ${c.outOfSample.profitFactor} · <span class="${c.outOfSample.netPnlUsd>=0?`up`:`down`}">${a(c.outOfSample.netPnlUsd)}</span></span>
          ${c.walkForward?.length?`<span class="orb-sess-stat"><b>Walk-Forward</b> · ${c.walkForward.filter(e=>e.netPnlUsd>0).length}/${c.walkForward.length} folds+</span>`:``}
          ${c.monteCarlo?.runs?`<span class="orb-sess-stat"><b>MC P(Profit)</b> · ${c.monteCarlo.pProfit}%</span>`:``}
          ${(c.costStress||[]).slice(1,5).map(e=>`<span class="orb-sess-stat"><b>${r(e.label)}</b> · <span class="${e.netPnlUsd>=0?`up`:`down`}">${a(e.netPnlUsd)}</span> (PF ${e.profitFactor})</span>`).join(``)}
        </div>
      `:``;p=`
        <div class="orb-kpi-grid">
          <div class="orb-kpi"><small>Net PnL (${l.days}d${n?` · ${l.coinCount} coins`:``})</small><b class="${f.netPnlUsd>=0?`up`:`down`}">${a(f.netPnlUsd)}</b><span>${f.netR>=0?`+`:``}${f.netR.toFixed(2)}R</span></div>
          <div class="orb-kpi"><small>Win Rate</small><b>${f.winRate.toFixed(1)}%</b><span>${f.wins}W / ${f.losses}L (${f.totalTrades})</span></div>
          <div class="orb-kpi"><small>Profit Factor</small><b>${f.profitFactor.toFixed(2)}</b><span>Exp ${f.expectancyR>=0?`+`:``}${f.expectancyR.toFixed(2)}R/tr</span></div>
          <div class="orb-kpi"><small>Max Drawdown</small><b class="down">-$${f.maxDrawdownUsd.toFixed(2)}</b><span>L ${f.longWinRate}% · S ${f.shortWinRate}%</span></div>
        </div>
        ${u}
        <div class="orb-eq-wrap">${d(l.equityCurve||[])}</div>
        ${e?`<div class="orb-sess-strip">${e}</div>`:``}
        ${t?`<div class="orb-sess-strip">${t}</div>`:``}
        <div class="orb-table-wrap">
          <table class="orb-table">
            <thead>
              <tr><th>Date</th>${n?`<th>Coin</th>`:``}<th>Sess</th><th>Side</th><th>Mode</th><th>ORB%</th><th>Entry</th><th>Exit</th><th>Reason</th><th>R</th><th>PnL</th></tr>
            </thead>
            <tbody>${o}</tbody>
          </table>
        </div>
      `}this.bodyEl.innerHTML=`
      <div class="orb-bt-bar">
        <label><span>Symbol / Portfolio</span>
          <select id="orb-bt-sym">
            <option value="ALL" ${this.btSymbol===`ALL`?`selected`:``}>ALL WATCHLIST (${e.config.watchlist.length} symbols)</option>
            <option value="ALL_CRYPTOS" ${this.btSymbol===`ALL_CRYPTOS`?`selected`:``}>ALL 22 RECOMMENDED CRYPTOS</option>
            ${n.map(e=>`<option value="${r(e)}" ${e===this.btSymbol?`selected`:``}>${r(c(e))} (${r(e)})</option>`).join(``)}
          </select>
        </label>
        <label><span>Lookback</span>
          <select id="orb-bt-days">
            ${[7,14,30,60,90,180,365].map(e=>`<option value="${e}" ${e===this.btDays?`selected`:``}>${e} Days</option>`).join(``)}
          </select>
        </label>
        <button type="button" id="orb-bt-run" class="btn orb-save-btn" ${o?.running?`disabled`:``}>
          ${o?.running?`Simulating...`:`Run ORB Backtest`}
        </button>
      </div>
      ${p}
    `,this.bodyEl.querySelector(`#orb-bt-sym`)?.addEventListener(`change`,e=>{this.btSymbol=e.target.value}),this.bodyEl.querySelector(`#orb-bt-days`)?.addEventListener(`change`,e=>{this.btDays=Number(e.target.value)||30}),this.bodyEl.querySelector(`#orb-bt-run`)?.addEventListener(`click`,async()=>{try{this.btState=await u(`/api/orb/backtest`,`POST`,{symbol:this.btSymbol,days:this.btDays}),this.render(),this.scheduleBtPoll()}catch(e){t(`Auto-ORB Backtest: ${e?.message||`Failed to start backtest`}`)}})}renderJournalTab(){let e=this.journalData,n=e?.metrics||null,o=(e?.trades||[]).map(e=>`
      <tr>
        <td class="mono">${r(e.day)}</td>
        <td><span class="orb-pill-sm ${e.mode===`live`?`live`:`shadow`}">${r(String(e.mode||``).toUpperCase())}</span></td>
        <td><b>${r(e.coin)}</b></td>
        <td>${r(e.sessionLabel)}</td>
        <td><span class="orb-side ${e.side===`LONG`?`long`:`short`}">${r(e.side)}</span></td>
        <td class="mono">${i(e.entry)}</td>
        <td class="mono">${i(e.exit)}</td>
        <td>${r(e.exitReason)}</td>
        <td class="mono ${e.rMultiple>=0?`up`:`down`}">${e.rMultiple>=0?`+`:``}${Number(e.rMultiple).toFixed(2)}R</td>
        <td class="mono ${e.pnlUsd>=0?`up`:`down`}">${a(e.pnlUsd)}</td>
      </tr>
    `).join(``)||`<tr><td colspan="10" class="orb-empty-td">No Auto-ORB trades logged yet.</td></tr>`;this.bodyEl.innerHTML=`
      <div class="orb-ctrl-bar">
        <div class="orb-seg" id="orb-j-filter">
          <button type="button" class="${this.journalMode===``?`active`:``}" data-m="">All</button>
          <button type="button" class="${this.journalMode===`shadow`?`active`:``}" data-m="shadow">Shadow</button>
          <button type="button" class="${this.journalMode===`live`?`active live`:``}" data-m="live">Live</button>
        </div>
        <button type="button" id="orb-j-clear" class="btn small orb-danger-btn">Clear ${this.journalMode||`All`} Journal</button>
      </div>
      ${n?`
        <div class="orb-kpi-grid">
          <div class="orb-kpi"><small>Net PnL</small><b class="${n.netPnlUsd>=0?`up`:`down`}">${a(n.netPnlUsd)}</b><span>${n.netR>=0?`+`:``}${n.netR.toFixed(2)}R</span></div>
          <div class="orb-kpi"><small>Win Rate</small><b>${n.winRate.toFixed(1)}%</b><span>${n.wins}W / ${n.losses}L</span></div>
          <div class="orb-kpi"><small>Profit Factor</small><b>${n.profitFactor.toFixed(2)}</b><span>Exp ${n.expectancyR>=0?`+`:``}${n.expectancyR.toFixed(2)}R</span></div>
          <div class="orb-kpi"><small>Max DD</small><b class="down">-$${n.maxDrawdownUsd.toFixed(2)}</b><span>${n.totalTrades} trades</span></div>
        </div>
      `:``}
      <div class="orb-table-wrap">
        <table class="orb-table">
          <thead>
            <tr><th>Date</th><th>Mode</th><th>Coin</th><th>Sess</th><th>Side</th><th>Entry</th><th>Exit</th><th>Reason</th><th>R</th><th>PnL</th></tr>
          </thead>
          <tbody>${o}</tbody>
        </table>
      </div>
    `,this.bodyEl.querySelectorAll(`#orb-j-filter button`).forEach(e=>{e.addEventListener(`click`,()=>{this.journalMode=e.dataset.m||``,this.refreshJournal()})}),this.bodyEl.querySelector(`#orb-j-clear`)?.addEventListener(`click`,async()=>{if(confirm(`Clear Auto-ORB ${this.journalMode||`all`} journal trades?`))try{this.journalData=await u(`/api/orb/journal/clear`,`POST`,{mode:this.journalMode}),this.refreshState(),this.render()}catch(e){t(`Auto-ORB: ${e?.message||`Failed to clear journal`}`)}})}};export{f as AutoOrbModal};