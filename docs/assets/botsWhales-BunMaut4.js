import{c as e,u as t}from"./vendor-charts-CwqijZ85.js";import{d as n,f as r,l as i,p as a,t as o}from"./index-vcz7uUnr.js";import{_ as s,a as c,c as l,d as u,f as d,g as f,h as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x}from"./autoTraderEngine-0gzp3ynb.js";var S=`https://stats-data.hyperliquid.xyz/Mainnet/leaderboard`,C=`https://api.hyperliquid.xyz/info`,w=`jc.autobot.v2`,T=`jc.botJournal.v1`,E=`jc.pcLink.v1`;function D(e){try{let t=new URL(e).hostname.toLowerCase();if(t.endsWith(`.ts.net`))return`Tailscale`;let n=t.split(`.`);if(n.length===4){let e=Number(n[0]),t=Number(n[1]);if(e===100&&t>=64&&t<=127)return`Tailscale`;if(e===192&&t===168||e===10||e===172&&t>=16&&t<=31)return`Home Wi-Fi`}}catch{}return`Remote`}function O(e){let t=Array.from(new Set(e.map(e=>e.trim().replace(/\/+$/,``)).filter(Boolean))),n=e=>D(e)===`Home Wi-Fi`?0:D(e)===`Tailscale`?1:2;return t.sort((e,t)=>n(e)-n(t))}function k(e){if(!e.length)return{trades:0,wins:0,losses:0,winRate:0,netUsd:0,totalR:0,avgR:0,expectancyUsd:0,profitFactor:0,maxDdUsd:0,maxLossStreak:0};let t=0,n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=[...e].sort((e,t)=>e.ts-t.ts);for(let e of u){let u=Number(e.pnlUsd)||0,d=Number(e.rMultiple)||0;i+=d,u>0?(t++,n+=u,c=0):u<0&&(r+=-u,c++,c>l&&(l=c)),a+=u,a>o&&(o=a),o-a>s&&(s=o-a)}let d=e.length,f=n-r;return{trades:d,wins:t,losses:d-t,winRate:t/d*100,netUsd:f,totalR:i,avgR:i/d,expectancyUsd:f/d,profitFactor:r>0?n/r:n>0?99:0,maxDdUsd:s,maxLossStreak:l}}function A(){return new Date().toISOString().slice(0,10)}function j(e){if(!Number.isFinite(e)||e<=0)return`–`;let t=e>=1e3?1:e>=10?2:e>=.5?3:e>=.01?4:5;return e.toFixed(t)}var M=class{btn=document.getElementById(`bw-btn`);modal=document.getElementById(`bw-modal`);body=document.getElementById(`bw-body`);hud=document.getElementById(`bot-hud`);hudMode=this.loadHudMode();hudUserHid=!1;srvSyncTimer;advOpen=!1;pairOpen=!1;pcLink=this.loadPcLink();pcLinkErr=``;lastWifiProbeMs=0;remoteInfo=null;lastHudRenderMs=0;hudBgTimer;tab=`autobot`;srvBtState=null;srvBtDays=60;srvBtTf=`30m`;srvBtTrader=`enabled`;previewTrader=`trend`;coinFilter=`all`;coinSearch=``;hudCoinsMode=`active`;lastPcConnState=null;srvBtTimer;srvJournalEntries=[];localJournal=this.loadLocalJournal();journalFilter=`all`;journalBotFilter=`all`;journalShowAll=!1;whales=[];whalesLoading=!1;whalesErr=``;seriesList=[];whaleLines=[];gridLines=[];botLines=[];btMarkerPlugins=[];btMarkersActive=!1;lastWfResult=null;lastEval=null;lastEvalBarKey=``;lastBotLineKey=``;srvState=null;srvSupported=!1;srvPollTimer;dailySummaryOpen=!0;dailySummaryDay=``;dailySummaryCache={};dailySummaryLoading=!1;candles=null;symbol=`BTCUSDT`;lastPrice=0;onMirror=()=>{};onLiveGridOrder=null;getAiSignal=()=>({score:0,confPct:50,summary:``});hasOpenCbPosition=()=>!1;getActiveCbProduct=()=>``;getCbCollateral=()=>null;getAutoPilotOn=()=>!0;getCbPosition=()=>null;getCbPositions=()=>[];onSwitchChart=()=>{};getLiveFunding=()=>null;getLiveBubbles=()=>null;isPcConnected(){return this.isLocalPcHost()?!0:this.srvSupported&&!!this.srvState&&!this.pcLinkErr}getAuthoritativeDayStats(){return!this.srvSupported||!this.srvState?null:this.srvState?.config?.dryRun===!1?{wins:Number(this.srvState.botWins||0),losses:Number(this.srvState.botLosses||0),realizedUsd:Number(this.srvState.botPnlUsd||0),isShadow:!1}:{wins:Number(this.srvState.shadowWins||0),losses:Number(this.srvState.shadowLosses||0),realizedUsd:Number(this.srvState.shadowPnlUsd||0),isShadow:!0}}emitPcLinkChangeIfNeeded(){let e=this.isPcConnected();this.lastPcConnState!==e&&(this.lastPcConnState=e,window.dispatchEvent(new Event(`jc:pc-link-state`)))}whalePlotSeq=0;gridSymbol=``;botSymbol=``;gridLastSide=``;esc(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}baseCoin(e){let t=e.replace(/^CB:/,``).toUpperCase();return t.startsWith(`BIP-`)||t.startsWith(`BIT-`)?`BTC`:t.startsWith(`ETP-`)||t.startsWith(`ET-`)?`ETH`:t.startsWith(`SLP-`)?`SOL`:t.replace(/(_USDC-PERPETUAL|-PERP-INTX|-PERPETUAL|-USD|-EUR|-USDC|-CDE|USDT)$/,``).split(/[-_]/)[0]}loadPcLink(){try{let e=localStorage.getItem(E);if(!e)return null;let t=JSON.parse(e),n=typeof t?.token==`string`?t.token.trim():``;if(!n)return null;let r=O(Array.isArray(t?.urls)?t.urls.filter(e=>typeof e==`string`):typeof t?.url==`string`&&t.url.trim()?[t.url]:[]);return r.length?{urls:r,activeIdx:Math.max(0,Math.min(r.length-1,Number(t?.activeIdx)||0)),token:n}:null}catch{}return null}savePcLink(e){if(e){let t=O(e.urls),n=e.urls[e.activeIdx]||t[0],r=Math.max(0,t.indexOf(n));this.pcLink=t.length?{urls:t,activeIdx:r,token:e.token}:null}else this.pcLink=null;this.pcLinkErr=``;try{this.pcLink?localStorage.setItem(E,JSON.stringify(this.pcLink)):localStorage.removeItem(E)}catch{}}isLocalPcHost(){let e=location.hostname;return e===`localhost`||e===`127.0.0.1`||e===`[::1]`}async fetchSinglePcUrl(e,t,r,i,a){let o=`${e}${r}`;if(typeof window.JCAndroid?.cbCall==`function`){let e=await n(`pc_fetch`,{url:o,method:i,token:t,body:i===`POST`?JSON.stringify(a??{}):``}),r={};try{r=e.body?JSON.parse(e.body):{}}catch{r={}}return{ok:e.status>=200&&e.status<300,status:e.status,data:r}}let s=typeof AbortController<`u`?new AbortController:null,c=s?window.setTimeout(()=>s.abort(),3500):void 0;try{let e=await fetch(o,{method:i,signal:s?.signal,headers:{"X-JC-Token":t,...i===`POST`?{"Content-Type":`application/json`}:{}},body:i===`POST`?JSON.stringify(a??{}):void 0}),n=await e.json().catch(()=>({}));return{ok:e.ok,status:e.status,data:n}}finally{c!==void 0&&clearTimeout(c)}}isNativeAndroidBot(){return!this.isLocalPcHost()&&!this.pcLink&&a()}async triggerFlattenAll(){if(window.confirm(`EMERGENCY KILL-SWITCH:

Pause 24/7 Auto-Trader immediately and MARKET-CLOSE all open Real + Shadow positions?`))try{let e=await this.pcFetch(`/api/cb/autotrader/flatten_all`,`POST`,{});if(e.ok&&e.data){this.srvState=e.data;let t=e.data.flattenResult||{},n=Array.isArray(t.real)?t.real.length:0,r=Number(t.shadowClosed||0);o(`🛑 KILL-SWITCH: Closed ${n} real + ${r} shadow positions`),this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.render()}else o(`Kill-switch failed: ${e.data?.error||`HTTP ${e.status}`}`)}catch(e){o(`Kill-switch error: ${e.message}`)}}renderSvgEquity(e,t=62){if(!Array.isArray(e)||e.length<2)return``;let n=e.map(e=>Number(e.eq)||0),r=Math.min(0,...n),i=Math.max(0,...n),a=Math.max(1e-6,i-r),o=t-8,s=e=>e/Math.max(1,n.length-1)*320,c=e=>4+(i-e)/a*o,l=n.map((e,t)=>`${s(t).toFixed(1)},${c(e).toFixed(1)}`).join(` `),u=c(0).toFixed(1),d=n[n.length-1],f=d>=0?`#2ee59d`:`#f43f5e`,p=d>=0?`rgba(46,229,157,0.16)`:`rgba(244,63,94,0.16)`,m=`0,${u} ${l} 320,${u}`;return`<div style="margin:6px 0;padding:4px 6px;border-radius:7px;background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.06)">
      <div style="display:flex;justify-content:space-between;font-size:9.5px;margin-bottom:2px" class="muted">
        <span>Equity Curve (${n.length} trades)</span>
        <b class="${d>=0?`up`:`down`}">${d>=0?`+`:``}$${d.toFixed(2)}</b>
      </div>
      <svg viewBox="0 0 320 ${t}" width="100%" height="${t}" preserveAspectRatio="none" style="display:block">
        <line x1="0" y1="${u}" x2="320" y2="${u}" stroke="rgba(255,255,255,0.14)" stroke-dasharray="3,3" stroke-width="1" />
        <polygon points="${m}" fill="${p}" />
        <polyline points="${l}" fill="none" stroke="${f}" stroke-width="1.8" stroke-linejoin="round" />
      </svg>
    </div>`}async pcFetch(e,t=`GET`,r){if(this.isLocalPcHost()){let n=await fetch(e,{method:t,headers:t===`POST`?{"Content-Type":`application/json`}:void 0,body:t===`POST`?JSON.stringify(r??{}):void 0}),i=await n.json().catch(()=>({}));return{ok:n.ok,status:n.status,data:i}}if(this.isNativeAndroidBot()){try{if(e===`/api/cb/autotrader`&&t===`GET`)return{ok:!0,status:200,data:await n(`at_get`)};if(e===`/api/cb/autotrader`&&t===`POST`)return{ok:!0,status:200,data:await n(`at_set`,r??{})};if(e===`/api/cb/autotrader/close_shadow`)return{ok:!0,status:200,data:await n(`at_close_shadow`,r??{})};if(e===`/api/cb/autotrader/flatten_all`)return{ok:!0,status:200,data:await n(`at_flatten_all`,{})};if(e===`/api/cb/autotrader/browser_lock`)return{ok:!0,status:200,data:await n(`at_browser_lock`,r??{})};if(e===`/api/cb/journal`||e.startsWith(`/api/cb/journal?`))return{ok:!0,status:200,data:await n(`at_journal`,{})};if(e===`/api/cb/journal/clear`)return{ok:!0,status:200,data:await n(`at_journal_clear`,r??{})};if(e.startsWith(`/api/cb/realized_pnl`)){let t=new URLSearchParams(e.split(`?`)[1]||``);return{ok:!0,status:200,data:await n(`realized_pnl`,{productId:t.get(`product_id`)||``,since:Number(t.get(`since`)||0)})}}}catch(e){return{ok:!1,status:500,data:{error:e.message}}}return{ok:!1,status:404,data:{}}}let i=this.pcLink;if(!i||!i.urls.length)return{ok:!1,status:404,data:{}};let a=i.urls.findIndex(e=>D(e)===`Home Wi-Fi`);t===`GET`&&a>=0&&i.activeIdx!==a&&Date.now()-this.lastWifiProbeMs>=6e4&&(this.lastWifiProbeMs=Date.now(),this.fetchSinglePcUrl(i.urls[a],i.token,`/api/health`,`GET`).then(e=>{if(e.ok&&this.pcLink&&this.pcLink.urls[a]===i.urls[a]){this.pcLink.activeIdx=a;try{localStorage.setItem(E,JSON.stringify(this.pcLink))}catch{}}}).catch(()=>{}));let o=[i.activeIdx,...i.urls.map((e,t)=>t).filter(e=>e!==i.activeIdx)],s=null;for(let n of o){let a=i.urls[n];if(a)try{let o=await this.fetchSinglePcUrl(a,i.token,e,t,r);if(n!==i.activeIdx){i.activeIdx=n;try{localStorage.setItem(E,JSON.stringify(i))}catch{}}return o}catch(e){s=e}}throw s??Error(`All PC routes unreachable`)}async fetchRemoteInfo(){if(this.isLocalPcHost())try{let e=await fetch(`/api/cb/remote_info`);e.ok&&(this.remoteInfo=await e.json())}catch{}}autoBot=this.loadBotState();loadLocalJournal(){try{let e=localStorage.getItem(T);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.slice(-300):[]}catch{return[]}}saveLocalJournal(){try{localStorage.setItem(T,JSON.stringify(this.localJournal.slice(-300)))}catch{}}recordLocalJournal(e){let t=e.ts??Date.now()/1e3,n=Number(e.riskUsd)||0,r=Number(e.pnlUsd)||0,i=n>0?r/n:0;this.localJournal.push({...e,id:`loc-${Math.round(t*1e3)}-${this.localJournal.length}`,ts:t,riskUsd:Number(n.toFixed(2)),pnlUsd:Number(r.toFixed(2)),rMultiple:Number(i.toFixed(3))}),this.localJournal.length>300&&(this.localJournal=this.localJournal.slice(-300)),this.saveLocalJournal()}loadHudMode(){try{let e=localStorage.getItem(`jc.botHud.v1`);if(e===`open`&&i())return`min`;if(e===`open`||e===`min`||e===`off`)return e}catch{}return`off`}setHudMode(e){this.hudMode=e;try{localStorage.setItem(`jc.botHud.v1`,e)}catch{}e===`open`&&window.dispatchEvent(new CustomEvent(`jc:hud-expand`,{detail:{id:`bot`}})),this.renderHud(!0),window.dispatchEvent(new Event(`jc:hud-state`))}renderHud(e=!1){if(!this.hud)return;let t=Date.now();if(!e&&t-this.lastHudRenderMs<1e3)return;this.lastHudRenderMs=t;let n=this.autoBot,r=n.cfg,i=!!this.srvState?.running,a=this.srvState?.config?.dryRun!==!1,s=i&&a&&Array.isArray(this.srvState?.shadowPositions)?this.srvState.shadowPositions:[],c=n.running||i;if(this.hudMode===`off`){this.hud.classList.add(`hidden`);return}this.hud.classList.remove(`hidden`),this.hud.classList.toggle(`minimized`,this.hudMode===`min`);let l=this.getCbPositions(),u=l.length?l:this.getCbPosition()?[this.getCbPosition()]:[],f=r.liveMode?null:n.pos,p=this.lastPrice,m=f?f.symbol===this.symbol&&p>0?p:f.markPrice||f.entry:0,h=i?a:!r.liveMode,g=i?Number(a?this.srvState?.shadowPnlUsd||0:this.srvState?.botPnlUsd||0):this.effectiveDailyPnl(),_=s.reduce((e,t)=>e+Number(t.unrealizedPnl||0),0),v=u.reduce((e,t)=>e+Number(t.pnlUsd||0),0),b=h?g+_:g+v,x=i?Number(a?this.srvState?.shadowWins||0:this.srvState?.botWins||0):n.wins,S=i?Number(a?this.srvState?.shadowLosses||0:this.srvState?.botLosses||0):n.losses,C=i&&this.srvState?.config?Number(this.srvState.config.riskUsd||r.riskUsd):r.riskUsd,w=b>=0?`up`:`down`,T=g>=0?`up`:`down`;if(this.hudMode===`min`){let e=` · <span class="muted">Open: None</span>`;if(s.length){let t=s[0],n=Number(t.unrealizedPnl||0);e=` · <b class="${n>=0?`up`:`down`}">${s.length} Shadow (${this.baseCoin(t.symbol)} ${t.side} ${n>=0?`+`:``}$${n.toFixed(2)})</b>`}else if(f&&m>0){let t=(f.side===`LONG`?m-f.entry:f.entry-m)*(f.notional*f.remFrac/Math.max(1e-9,f.entry))+f.realizedPartUsd;e=` · <b class="${t>=0?`up`:`down`}">1 Open (${this.baseCoin(f.symbol)} ${f.side} ${t>=0?`+`:``}$${t.toFixed(2)})</b>`}else if(u.length){let t=u.reduce((e,t)=>e+t.pnlUsd,0),n=u[0];e=` · <b class="${t>=0?`up`:`down`}">${u.length} Open (${this.baseCoin(n.symbol)} ${n.side}${u.length>1?`+${u.length-1}`:``} ${t>=0?`+`:``}$${t.toFixed(2)})</b>`}this.hud.innerHTML=`<div class="bh-title"><span class="bh-dot${c?` on`:``}"></span>⚡ Bot ${c?`LIVE`:`IDLE`} · <b class="${w}">${b>=0?`+`:``}$${b.toFixed(2)}</b>${e} <span class="muted" style="margin-left:4px">&#9652;</span></div>`,this.hud.onclick=()=>this.setHudMode(`open`);return}this.hud.onclick=null,this.refreshLiveEval();let E=this.lastEval,D=i?a?`24/7 SHADOW PAPER`:`24/7 REAL`:n.running?r.liveMode?`REAL COINBASE`:`PRACTICE`:`STANDBY`,O=n.cooldownUntilMs>t?Math.ceil((n.cooldownUntilMs-t)/6e4):0,k=!i&&r.maxTradesPerDay>0&&n.tradesToday>=r.maxTradesPerDay,A=i&&this.srvState?.thought?String(this.srvState.thought):k?`Daily trade cap reached (${n.tradesToday}/${r.maxTradesPerDay} trades today) — resting until UTC midnight.`:O>0?`Post-loss cooldown (${O}m left) — protecting against chop.`:E?.setup?`Found ${E.setup.grade} ${E.setup.side} (${E.setup.strategyTag}) · R:R ${E.setup.rr.toFixed(1)}:1 · Waiting for candle close.`:E?`${E.regime.replace(`_`,` `)} (ADX ${E.adx.toFixed(0)}): ${E.regimeReason}. ${E.gates.filter(e=>!e.ok).map(e=>`${e.label}: ${e.detail}`).join(` · `)||`Waiting for clean trigger.`}`:`Scanning live candles...`,M=``,N=0;if(s.length&&(N+=s.length,M+=s.map(e=>{let t=e.side===`LONG`,n=Number(e.unrealizedPnl||0),r=Number(e.movePct||0),i=Number(e.stop||e.sl||0),a=Number(e.entry||0),o=a>0?(t?i-a:a-i)*(Number(e.notional||0)*Number(e.remFrac||1)/a):0,s=String(e.trader||`trend`),c=y[s]||y.trend,l=Number(e.notional||0)*Number(e.remFrac||1),u=Math.max(1,Number(e.leverage||1)),d=l/u;return`
        <div class="bh-pos" style="border-color:rgba(167,139,250,0.4);background:rgba(167,139,250,0.08)">
          <div class="bh-pos-top">
            <span class="${t?`up`:`down`}"><b>👻 ${this.baseCoin(e.symbol)} ${e.side} ${e.grade}</b> <span class="lux-trader-pill">${c.icon} ${c.shortName}</span> <small class="muted">($${l.toFixed(2)} · $${d.toFixed(2)}×${u}x)</small></span>
            <span style="display:flex;align-items:center;gap:5px">
              <b class="${n>=0?`up`:`down`}">${n>=0?`+`:``}$${n.toFixed(2)} (${r>=0?`+`:``}${r.toFixed(2)}%)</b>
              <button type="button" class="btn small bh-go-coin" data-pid="${this.esc(e.symbol)}" style="padding:1px 5px;font-size:10px" title="Switch chart to ${this.baseCoin(e.symbol)}">Chart</button>
              <button type="button" class="btn small danger bh-close-sh" data-sym="${this.esc(e.symbol)}" style="padding:1px 5px;font-size:10px">Close</button>
            </span>
          </div>
          <div class="bh-pos-grid">
            <span>Size <b>$${l.toFixed(2)}</b> <small class="muted">(mgn $${d.toFixed(2)})</small></span>
            <span>Entry <b>$${j(a)}</b></span>
            <span>${e.activated?`Trail`:`SL`} <b style="color:${e.activated?`#fb923c`:`#ef4444`}">$${j(i)} (${o>=0?`+`:`-`}$${Math.abs(o).toFixed(2)})</b></span>
            <span>Mark <b>$${j(Number(e.markPrice||a))}</b></span>
          </div>
        </div>`}).join(``)),f&&m>0){N++;let e=f.side===`LONG`,t=f.notional*f.remFrac/Math.max(1e-9,f.entry),n=(e?m-f.entry:f.entry-m)*t+f.realizedPartUsd,r=e?(m-f.entry)/f.entry*100:(f.entry-m)/f.entry*100,i=(e?f.stop-f.entry:f.entry-f.stop)*t,a=f.symbol&&f.symbol!==this.symbol;M+=`
        <div class="bh-pos">
          <div class="bh-pos-top">
            <span class="${e?`up`:`down`}"><b>🤖 ${this.baseCoin(f.symbol)} ${f.side} ${f.grade}</b> (${f.leverage}x · $${f.notional.toFixed(0)})${a?` <small class="muted">· bg</small>`:``}</span>
            <span style="display:flex;align-items:center;gap:6px">
              <b class="${n>=0?`up`:`down`}">${n>=0?`+`:``}$${n.toFixed(2)} (${r>=0?`+`:``}${r.toFixed(2)}%)</b>
              <button id="bh-close-prac" class="btn small danger" style="padding:1px 5px;font-size:10px">Close</button>
            </span>
          </div>
          <div class="bh-pos-grid">
            <span>Entry <b>$${j(f.entry)}</b></span>
            <span>${f.activated?`Trail`:`SL`} <b style="color:${f.activated?`#fb923c`:`#ef4444`}">$${j(f.stop)} (${i>=0?`+`:`-`}$${Math.abs(i).toFixed(2)})</b></span>
            <span>Mark <b>$${j(m)}</b></span>
            <span>Liq <b style="color:#ff5252">${f.liqPrice>0?`$${j(f.liqPrice)}`:`–`}</b></span>
          </div>
        </div>`}let P=this.srvState?.botTrades&&typeof this.srvState.botTrades==`object`?this.srvState.botTrades:{},F=e=>{if(P[e])return P[e];let t=this.baseCoin(e);for(let[e,n]of Object.entries(P))if(this.baseCoin(e)===t)return n;return null},I=new Set;for(let e of u){N++,I.add(e.symbol);let t=e.side===`LONG`,n=e.stopPrice?(t?e.stopPrice-e.entry:e.entry-e.stopPrice)*e.size:null,r=e.leverage<10?e.leverage.toFixed(1):String(Math.round(e.leverage)),i=F(e.symbol),a=i?String(i.trader||`trend`):null,o=a?y[a]||y.trend:null,s=o?`<span class="lux-trader-pill" title="Opened by ${this.esc(o.name)}${i?.tag?` (${this.esc(String(i.tag))})`:``}">${o.icon} ${o.shortName}${i?.grade?` ${this.esc(String(i.grade))}`:``}</span>`:`<span class="lux-trader-pill" style="opacity:0.75" title="Opened manually or outside the Auto-Trader">👤 Manual</span>`,c=Number(i?.pyramidCount||0)>0?` <span style="font-size:9.5px;padding:1px 4px;border-radius:4px;background:rgba(56,189,248,0.16);color:#7dd3fc">📈+${i.pyramidCount}</span>`:``,l=e.size*(e.mark||e.entry||0),u=Number(e.marginUsd||0)>0?Number(e.marginUsd):l/Math.max(1,Number(e.maxLeverage||i?.leverage||e.leverage||1));M+=`
        <div class="bh-pos" style="border-color:rgba(46,229,157,0.35);background:rgba(46,229,157,0.07)">
          <div class="bh-pos-top">
            <span class="${t?`up`:`down`}"><b>⚡ LIVE ${this.baseCoin(e.symbol)} ${e.side}</b> ${s}${c} <b style="color:#e2e8f0">$${l.toFixed(2)}</b> <small class="muted">(${r}× acct)</small></span>
            <span style="display:flex;align-items:center;gap:5px">
              <b class="${e.pnlUsd>=0?`up`:`down`}">${e.pnlUsd>=0?`+`:``}$${e.pnlUsd.toFixed(2)}</b>
              <button type="button" class="btn small bh-go-coin" data-pid="${this.esc(e.symbol)}" style="padding:1px 5px;font-size:10px" title="Switch chart to ${this.baseCoin(e.symbol)}">Chart</button>
            </span>
          </div>
          <div class="bh-pos-grid">
            <span>Size <b style="color:#f8fafc">$${l.toFixed(2)}</b> <small class="muted">($${u.toFixed(2)} mgn)</small></span>
            <span>Entry <b>$${j(e.entry)}</b></span>
            <span>24/7 Stop <b style="color:#fb923c">${e.stopPrice?`$${j(e.stopPrice)}${n===null?``:` (${n>=0?`+`:`-`}$${Math.abs(n).toFixed(2)})`}`:`–`}</b></span>
            <span>Mark <b>$${j(e.mark)}</b> · Liq <b style="color:${e.liqPrice>0?`#ff5252`:`#34d399`}">${e.liqPrice>0?`$${j(e.liqPrice)}`:`Safe`}</b></span>
          </div>
        </div>`}let L=i&&!a&&this.srvState?.botTrades&&typeof this.srvState.botTrades==`object`?Object.entries(this.srvState.botTrades):[];for(let[e,t]of L){if(I.has(e))continue;N++;let n=t.side===`LONG`,r=Number(t.lastPnl||0),i=String(t.trader||`trend`),a=y[i]||y.trend,o=Number(t.notional||t.sizeUsd||0),s=Math.max(1,Number(t.leverage||1)),c=o>0?o/s:0;M+=`
        <div class="bh-pos" style="border-color:rgba(46,229,157,0.35);background:rgba(46,229,157,0.07)">
          <div class="bh-pos-top">
            <span class="${n?`up`:`down`}"><b>⚡ 24/7 ${this.baseCoin(e)} ${t.side} ${this.esc(String(t.grade||``))}</b> <span class="lux-trader-pill">${a.icon} ${a.shortName}</span>${o>0?` <b style="color:#e2e8f0">$${o.toFixed(2)}</b>`:``}</span>
            <span style="display:flex;align-items:center;gap:5px">
              <b class="${r>=0?`up`:`down`}">${r>=0?`+`:``}$${r.toFixed(2)}</b>
              <button type="button" class="btn small bh-go-coin" data-pid="${this.esc(e)}" style="padding:1px 5px;font-size:10px" title="Switch chart to ${this.baseCoin(e)}">Chart</button>
            </span>
          </div>
          <div class="bh-pos-grid">
            ${o>0?`<span>Size <b style="color:#f8fafc">$${o.toFixed(2)}</b> <small class="muted">(~$${c.toFixed(2)} mgn)</small></span>`:``}
            <span>Entry <b>$${j(Number(t.entry||0))}</b></span>
            <span>Mark <b>$${j(Number(t.lastPrice||t.entry||0))}</b></span>
          </div>
        </div>`}M=M?`<div style="font-size:10px;text-transform:uppercase;letter-spacing:.4px;color:#7dd3fc;margin-bottom:3px;font-weight:700">Open Trades: ${N} Active</div>${M}`:`<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px dashed rgba(255,255,255,0.12);margin-bottom:6px;font-size:11px">
        <span class="muted">Open Trades</span>
        <b>None (Flat)</b>
      </div>`;let R=!this.srvSupported||this.srvState?.coinbaseEnabled!==!1&&this.srvState?.config?.coinbaseEnabled!==!1,ee=R&&Array.isArray(this.srvState?.scans)?this.srvState.scans:[],te=new Map(ee.map(e=>[String(e.symbol),e])),z=R&&Array.isArray(this.srvState?.config?.watchlist)?this.srvState.config.watchlist:[],B=R&&Array.isArray(this.srvState?.availableProducts)?this.srvState.availableProducts:[],ne=new Set([...s.map(e=>this.baseCoin(e.symbol)),...u.map(e=>this.baseCoin(e.symbol)),...L.map(([e])=>this.baseCoin(e)),...f?[this.baseCoin(f.symbol)]:[]]),V=new Set(z),H=z.length?z:ee.map(e=>String(e.symbol)),U=B.length?Array.from(new Set([...B.map(e=>e.productId),...H])):H,W=this.hudCoinsMode===`all`?U:H,G=W.length?`<div class="bh-coins-wrap">
          <div class="bh-coins-head">
            <span>${this.hudCoinsMode===`all`?`All Coins (${V.size}/${U.length} ON)`:`Trading Coins (${H.length})`}</span>
            ${U.length>H.length?`<button id="bh-coins-mode" type="button" class="btn small" style="padding:0 5px;font-size:9.5px">${this.hudCoinsMode===`all`?`Traded (${H.length})`:`All (${U.length})`}</button>`:``}
          </div>
          <div class="bh-coins">${W.map(e=>{let t=te.get(e),n=V.size===0||V.has(e),r=this.baseCoin(e),i=ne.has(r),a=n?t?.regime===`TREND_BULL`?`🟢`:t?.regime===`TREND_BEAR`?`🔴`:t?.regime===`RANGE`?`🟡`:t?.regime===`TRANSITION`?`🟠`:`⚪`:`○`,o=n&&t?.grade?` <b class="${t.side===`LONG`?`up`:`down`}">${t.grade}</b>`:``,s=`${t&&n?`${e}: ${t.regime} · ADX ${t.adx} · ${t.reason}`:`${e} (${n?`ON`:`OFF`})`} — Click to turn ${n?`OFF`:`ON`}`;return`<button type="button" class="bh-coin bh-tog-coin${n?``:` is-off`}${i?` is-open`:``}" data-pid="${this.esc(e)}" title="${this.esc(s)}">${a} ${this.esc(r)}${o}</button>`}).join(``)}</div>
        </div>`:``,K=i&&this.srvState?.log?.[0]||n.log[0]||`Waiting for next closed-candle A/A+ setup...`,q=this.srvSupported&&Array.isArray(this.srvState?.enabledTraders)?this.srvState.enabledTraders.filter(e=>e in y):d(this.autoBot.cfg),J=q.length?`<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:5px">${q.map(e=>{let t=y[e];return`<span class="lux-trader-pill">${t.icon} ${t.shortName} <small class="muted">${t.timeframe}</small></span>`}).join(``)}</div>`:``;this.hud.innerHTML=`
      <div class="bh-head">
        <span class="bh-title"><span class="bh-dot${c?` on`:``}"></span>⚡ Auto-Trader <small class="muted">(${D})</small></span>
        <span style="display:flex;gap:4px">
          ${this.srvSupported?`<button id="bh-kill" class="btn small danger" style="padding:1px 6px" title="EMERGENCY KILL-SWITCH: Pause scanner & flatten ALL open positions">🛑</button>`:``}
          <button id="bh-cfg" class="btn small" style="padding:1px 6px" title="Open Auto-Trader Settings">&#9881;&#xFE0E;</button>
          <button id="bh-min" class="btn small" style="padding:1px 6px" title="Minimize to pill">&minus;</button>
          <button id="bh-hide" class="btn small" style="padding:1px 6px" title="Hide HUD">&#10005;</button>
        </span>
      </div>
      ${J}
      <div class="bh-stats">
        <span>${h?`Shadow`:`Today`} <b class="${w}">${b>=0?`+`:``}$${b.toFixed(2)}</b></span>
        <span>Closed <b class="${T}">${g>=0?`+`:``}$${g.toFixed(2)}</b></span>
        <span>${h?`Sim W/L`:`W/L`} <b>${x}/${S}</b></span>
        ${(()=>{let e=this.srvState?.allTimeStats?.[h?`shadow`:`real`];if(e&&Number(e.trades||0)>0){let t=Number(e.netUsd||0);return`<span>Total <b class="${t>=0?`up`:`down`}">${t>=0?`+`:``}$${t.toFixed(2)}</b> <small class="muted">(${e.trades})</small></span>`}return`<span>Risk <b>${r.sizingMode===`risk`?`$${C}`:`$${r.marginUsd}m`}</b></span>`})()}
      </div>
      ${M}
      <div style="padding:5px 7px;border-radius:6px;background:rgba(255,255,255,0.035);border-left:2px solid #38bdf8;font-size:10.6px;margin-bottom:5px;line-height:1.38;color:#d6ebe4">
        <b style="color:#7dd3fc">🧠 Thought:</b> ${this.esc(A)}
      </div>
      ${G}
      <div class="bh-log" title="${this.esc(K)}">${this.esc(K)}</div>
    `;let re=this.hud.querySelector(`#bh-kill`);re&&(re.onclick=()=>{this.triggerFlattenAll()}),this.hud.querySelector(`#bh-cfg`).onclick=()=>{this.tab=`autobot`,this.open()},this.hud.querySelector(`#bh-min`).onclick=()=>{this.hudUserHid=!1,this.setHudMode(`min`)},this.hud.querySelector(`#bh-hide`).onclick=()=>{this.hudUserHid=!0,this.setHudMode(`off`)};let Y=this.hud.querySelector(`#bh-coins-mode`);Y&&(Y.onclick=()=>{this.hudCoinsMode=this.hudCoinsMode===`active`?`all`:`active`,this.renderHud(!0)});for(let e of this.hud.querySelectorAll(`.bh-go-coin`))e.onclick=t=>{t.stopPropagation();let n=e.dataset.pid;n&&this.onSwitchChart(n)};for(let e of this.hud.querySelectorAll(`.bh-tog-coin`))e.onclick=()=>{let t=e.dataset.pid;if(!t||!this.srvSupported||!this.srvState?.config)return;let n=Array.isArray(this.srvState.config.watchlist)?[...this.srvState.config.watchlist]:[],r=n.includes(t),i;if(r){if(n.length<=1){o(`Keep at least 1 active coin in the watchlist`);return}i=n.filter(e=>e!==t)}else i=[...n,t];this.srvState.config.watchlist=i,this.renderHud(!0),o(`${this.baseCoin(t)} ${r?`OFF`:`ON`} (${i.length} active)`),this.pushServerBot({watchlist:i})};for(let e of this.hud.querySelectorAll(`.bh-close-sh`))e.onclick=async()=>{let t=e.dataset.sym;try{let e=await this.pcFetch(`/api/cb/autotrader/close_shadow`,`POST`,{symbol:t});if(e.ok){this.srvState=e.data,this.renderHud(!0);let t=document.activeElement,n=!(!t||!this.body?.contains(t)||t.tagName!==`INPUT`&&t.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!n&&this.render()}}catch{}};let ie=this.hud.querySelector(`#bh-close-prac`);ie&&f&&m>0&&(ie.onclick=()=>{if(n.pos!==f)return;let e=f.side===`LONG`?(m-f.entry)/f.entry:(f.entry-m)/f.entry,t=f.realizedPartUsd+f.notional*f.remFrac*(e-.0012);n.dailyPnlUsd+=t,n.tradeCount++,t>=0?(n.wins++,n.consecLosses=0):(n.losses++,n.consecLosses++),this.logBot(`Manual close ${this.baseCoin(f.symbol)} ${f.side} @ $${j(m)} → ${t>=0?`+`:``}$${t.toFixed(2)}`),this.recordLocalJournal({openedAt:f.entryBarTime||Date.now()/1e3,mode:`practice`,symbol:f.symbol||this.botSymbol||this.symbol,coin:this.baseCoin(f.symbol||this.botSymbol||this.symbol),side:f.side,grade:f.grade,score:f.score??0,regime:f.regime,tag:f.strategyTag,entry:f.entry,exit:m,exitReason:`Manual`,riskUsd:f.riskUsd??Math.max(.5,n.cfg.riskUsd),pnlUsd:t,maePct:f.maePct,mfePct:f.mfePct}),n.pos=null,this.clearBotLines(),this.saveBotState(),this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()})}loadBotState(){let e=A(),t={running:!1,cfg:{...x},dayUtc:e,lastBarTime:0,dailyPnlUsd:0,liveStartCollateral:null,wins:0,losses:0,tradesToday:0,consecLosses:0,cooldownUntilMs:0,maeSum:0,mfeSum:0,tradeCount:0,pos:null,liveTrade:null,log:[]};try{let n=localStorage.getItem(w);if(!n)return t;let r=JSON.parse(n),i=r.dayUtc===e;return{...t,cfg:{...x,...r.cfg||{}},dayUtc:e,dailyPnlUsd:i&&Number(r.dailyPnlUsd)||0,liveStartCollateral:i&&Number.isFinite(Number(r.liveStartCollateral))?Number(r.liveStartCollateral):null,wins:i&&Number(r.wins)||0,losses:i&&Number(r.losses)||0,tradesToday:i&&Number(r.tradesToday)||0,consecLosses:i&&Number(r.consecLosses)||0,cooldownUntilMs:i&&Number(r.cooldownUntilMs)||0,maeSum:i&&Number(r.maeSum)||0,mfeSum:i&&Number(r.mfeSum)||0,tradeCount:i&&Number(r.tradeCount)||0,pos:r.pos&&typeof r.pos.entry==`number`&&r.pos.entry>0?r.pos:null,liveTrade:r.liveTrade&&typeof r.liveTrade.symbol==`string`?r.liveTrade:null,log:Array.isArray(r.log)?r.log.slice(0,20):[]}}catch{return t}}saveBotState(){try{let e=this.autoBot;localStorage.setItem(w,JSON.stringify({cfg:e.cfg,dayUtc:e.dayUtc,dailyPnlUsd:e.dailyPnlUsd,liveStartCollateral:e.liveStartCollateral,wins:e.wins,losses:e.losses,tradesToday:e.tradesToday,consecLosses:e.consecLosses,cooldownUntilMs:e.cooldownUntilMs,maeSum:e.maeSum,mfeSum:e.mfeSum,tradeCount:e.tradeCount,pos:e.pos,liveTrade:e.liveTrade,log:e.log.slice(0,20)}))}catch{}}grid={running:!1,liveMode:!1,lower:0,upper:0,grids:10,budgetUsd:100,leverage:10,stopOutPct:1.5,levels:[],lastIdx:-1,fills:0,realizedUsd:0,lastPrice:0};attachTo(e){this.seriesList.push(e)}setContext(e,t){let n=e!==this.symbol;if(this.symbol=e,this.candles=t,t&&t.c.length&&(this.lastPrice=t.c[t.c.length-1]),n){this.whaleLines.length&&this.clearWhaleLines(),this.gridLines.length&&this.gridSymbol!==e&&this.clearGridLines();let t=this.autoBot.pos;t&&t.symbol!==e?this.clearBotLines():t&&t.symbol===e&&this.lastPrice>0&&this.syncBotLines(this.lastPrice)}}onLiveTick(e){!Number.isFinite(e)||e<=0||(this.lastPrice=e,this.grid.running&&this.grid.levels.length&&(!this.gridSymbol||this.gridSymbol===this.symbol)&&this.stepGrid(e),this.autoBot.running&&(!this.botSymbol||this.botSymbol===this.symbol)&&this.stepAutoBot(e),this.hudMode!==`off`&&this.renderHud(!1))}logBot(e){let t=new Date().toTimeString().slice(0,5);this.autoBot.log.unshift(`${t} · ${e}`),this.autoBot.log.length>20&&this.autoBot.log.pop(),this.saveBotState()}clearBotLines(){for(let{series:e,line:t}of this.botLines)try{e.removePriceLine(t)}catch{}this.botLines=[],this.lastBotLineKey=``}syncBotLines(t){let n=this.autoBot.pos;if(!n||this.autoBot.cfg.liveMode||n.symbol&&n.symbol!==this.symbol){this.botLines.length&&this.clearBotLines();return}let r=n.side===`LONG`,i=n.notional*n.remFrac/Math.max(1e-9,n.entry),a=e=>{let t=(r?e-n.entry:n.entry-e)*i;return`${t>=0?`+`:`-`}$${Math.abs(t).toFixed(2)}`},o=(r?t-n.entry:n.entry-t)*i+n.realizedPartUsd,s=`${n.side}|${j(n.entry)}|${j(n.stop)}|${n.tp1Done}|${Math.round(o*10)}`;if(s===this.lastBotLineKey)return;this.lastBotLineKey=s,this.clearBotLines();let c=(t,n,r,i)=>{if(!(!Number.isFinite(t)||t<=0))for(let a of this.seriesList){let o=a.createPriceLine({price:t,color:n,lineWidth:i?1:2,lineStyle:i?e.Dashed:e.Solid,axisLabelVisible:!0,title:r});this.botLines.push({series:a,line:o})}};c(n.entry,r?`#38bdf8`:`#f472b6`,`🤖 BOT ${n.side} ${n.grade} (${o>=0?`+`:``}$${o.toFixed(2)})`,!1),c(n.stop,n.activated?`#fb923c`:`#ef4444`,`🤖 BOT ${n.activated?`TRAIL`:`SL`} (${a(n.stop)})`,!0),n.tp1Done||c(n.tp1,`#34d399`,`🤖 BOT TP1 35% (${a(n.tp1)})`,!0),n.regime===`RANGE`&&c(n.tp2,`#10b981`,`🤖 BOT TP2 (${a(n.tp2)})`,!0),n.liqPrice>0&&c(n.liqPrice,`#ff1744`,`🤖 BOT LIQ`,!0)}clearBtMarkers(){for(let e of this.btMarkerPlugins)try{e.setMarkers([])}catch{}this.btMarkersActive=!1}plotBtMarkers(e){if(this.clearBtMarkers(),!e.trades.length)return;let n=[];for(let t of e.trades)n.push({time:t.entryTime,position:t.side===`LONG`?`belowBar`:`aboveBar`,color:t.side===`LONG`?`#2ee59d`:`#ef5350`,shape:t.side===`LONG`?`arrowUp`:`arrowDown`,text:`${t.side===`LONG`?`B`:`S`} ${t.grade}`}),n.push({time:t.exitTime,position:t.side===`LONG`?`aboveBar`:`belowBar`,color:t.pnlUsd>=0?`#38bdf8`:`#fb923c`,shape:`circle`,text:`${t.pnlUsd>=0?`+`:``}$${t.pnlUsd.toFixed(1)}`});n.sort((e,t)=>Number(e.time)-Number(t.time));let r=this.seriesList[0];r&&(this.btMarkerPlugins.length?this.btMarkerPlugins[0].setMarkers(n):this.btMarkerPlugins.push(t(r,n)),this.btMarkersActive=!0)}refreshLiveEval(){let e=this.candles;if(!e||e.c.length<36)return;let t=e.c.length-2,n=t>0?e.t[t]-e.t[t-1]:0,r=this.autoBot.cfg,i=v(r.traders),a=d({traders:i}),o=a.length?a:[this.previewTrader],s=`${this.symbol}|${n}|${e.t[t]}|${this.previewTrader}|${o.join(`,`)}|${r.smartAuto}|${r.brain}|${r.direction}|${r.minGrade}|${r.minRr}|${r.maxLeverage}|${r.antiChase}|${r.whaleFilter}|${r.fundingFilter}|${r.sessionOnly}|${r.skipWeekends}`;if(s===this.lastEvalBarKey&&this.lastEval)return;this.lastEvalBarKey=s;let c=h(e),l={aiScore:this.getAiSignal().score,fundingRatePct:this.getLiveFunding(),bubbles:this.getLiveBubbles()},p=f(r,this.previewTrader),m=u(e,c,t,p,l);for(let n of o){if(n===this.previewTrader)continue;let i=u(e,c,t,f(r,n),l);i.setup&&(!m.setup||i.setup.score>m.setup.score)&&(m=i)}this.lastEval=m}effectiveDailyPnl(){let e=this.autoBot;return e.cfg.liveMode&&e.liveTrade?e.dailyPnlUsd+e.liveTrade.lastPnl:e.dailyPnlUsd}lastLockBeatMs=0;async browserLock(e){try{let t=await this.pcFetch(`/api/cb/autotrader/browser_lock`,`POST`,{active:e});return t.status===404?{ok:!0}:t.ok?t.data:{ok:!1,error:`Single-Bot Lock check failed (HTTP ${t.status})`}}catch{return this.srvSupported?{ok:!1,error:`Could not reach PC server for Single-Bot Lock check.`}:{ok:!0}}}async sendGuardPlan(e,t){try{await n(`guard/plan`,{symbol:e,...t})}catch{}}trackLiveTrade(){let e=this.autoBot,t=e.liveTrade;if(!t)return;let n=this.getActiveCbProduct();if(n&&n!==t.symbol)return;let r=this.getCbPosition(),i=Date.now();if(r&&r.symbol===t.symbol&&r.side===t.side){if(t.lastPnl=r.pnlUsd,r.mark>0){t.lastPrice=r.mark;let e=t.entry||r.entry;if(e>0){let n=t.side===`LONG`?(r.mark-e)/e*100:(e-r.mark)/e*100;n<0?t.maePct=Math.max(t.maePct||0,-n):t.mfePct=Math.max(t.mfePct||0,n)}}t.lastSeenAt=i;return}if(i-t.lastSeenAt<15e3||i-t.openedAt<2e4)return;let a={...t};e.liveTrade=null,this.saveBotState();let o=t=>{e.dailyPnlUsd+=t,e.tradeCount++,t>0?(e.wins++,e.consecLosses=0):t<0&&(e.losses++,e.consecLosses++,e.cfg.cooldownMins>0&&(e.cooldownUntilMs=Date.now()+e.cfg.cooldownMins*6e4)),this.logBot(`REAL ${a.side} ${this.baseCoin(a.symbol)} (${a.grade}) closed → ${t>=0?`+`:``}$${t.toFixed(2)} (loss streak ${e.consecLosses})`),this.recordLocalJournal({openedAt:a.openedAt/1e3,mode:`real`,symbol:a.symbol,coin:this.baseCoin(a.symbol),side:a.side,grade:a.grade,score:a.score??0,regime:a.regime??`UNKNOWN`,tag:a.tag??``,entry:a.entry??0,exit:a.lastPrice??a.entry??0,exitReason:`Closed`,riskUsd:a.riskUsd??e.cfg.riskUsd,pnlUsd:t,maePct:a.maePct??0,mfePct:a.mfePct??0}),this.saveBotState(),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()},s=Math.max(0,a.openedAt/1e3-15);this.pcFetch(`/api/cb/realized_pnl?product_id=${encodeURIComponent(a.symbol)}&since=${s.toFixed(0)}`,`GET`).then(e=>{let t=e?.ok&&typeof e.data?.pnlUsd==`number`&&Number.isFinite(e.data.pnlUsd)?e.data.pnlUsd:null;o(t===null?a.lastPnl:t)}).catch(()=>o(a.lastPnl))}stepAutoBot(e){let t=this.autoBot,n=t.cfg,r=this.candles;if(!r||r.c.length<36)return;let i=A();if(t.dayUtc!==i&&(t.dayUtc=i,t.dailyPnlUsd=0,t.wins=0,t.losses=0,t.tradesToday=0,t.consecLosses=0,t.liveStartCollateral=this.getCbCollateral(),this.saveBotState()),n.liveMode){this.trackLiveTrade();let e=Date.now();e-this.lastLockBeatMs>3e4&&(this.lastLockBeatMs=e,this.browserLock(!0).then(e=>{!e.ok&&this.autoBot.running&&this.autoBot.cfg.liveMode&&(this.autoBot.running=!1,this.logBot(`🛑 Single-Bot Lock lost (${e.error||`24/7 Scanner active`}) — Browser Bot paused.`),o(`🛑 Browser Auto-Trader paused: Single-Bot Lock lost.`),this.renderHud(!0))}))}let a=this.effectiveDailyPnl(),s=n.liveMode?!!t.liveTrade||this.hasOpenCbPosition():!!t.pos;if(n.maxDailyLossUsd>0&&a<=-n.maxDailyLossUsd&&s&&!t.pos)return;if(n.maxDailyLossUsd>0&&a<=-n.maxDailyLossUsd&&!s){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🛑 Daily Loss Limit (-$${Math.abs(a).toFixed(2)}) hit — Bot paused for today.`),o(`🛑 Auto-Trader hit Daily Safety Limit and paused.`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}if(n.dailyProfitLockUsd>0&&!s&&a>=n.dailyProfitLockUsd){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🏆 Daily Profit Goal (+$${a.toFixed(2)}) reached after trade closed — No more new entries today!`),o(`🏆 Auto-Trader hit Daily Profit Goal (+$${a.toFixed(2)})!`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}if(n.maxConsecLosses>0&&!s&&t.consecLosses>=n.maxConsecLosses){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🛑 ${t.consecLosses} losses in a row — Auto-paused to avoid chop bleed.`),o(`🛑 Auto-Trader paused after losing streak.`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}let c=r.t[r.t.length-1];if(!n.liveMode&&t.pos){t.pos.symbol&&t.pos.symbol!==this.symbol||this.managePracticePosition(e,c);return}if(c===t.lastBarTime)return;if(t.lastBarTime=c,this.refreshLiveEval(),n.maxTradesPerDay>0&&t.tradesToday>=n.maxTradesPerDay||Date.now()<t.cooldownUntilMs){let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}let l=this.lastEval;if(!l?.setup){let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}let u=l.setup,d=f(n,u.trader);{let t=u.side===`LONG`,n=t?e-u.sl:u.sl-e,r=t?u.tp2-e:e-u.tp2,i=t?u.tp1-e:e-u.tp1,a=n>0?r/n:0,o=d.minFeeTp1Pct??.42;if(n<=0||a<d.minRr||i/e*100<o){this.logBot(`Skipped [${y[u.trader].shortName}] ${u.grade} ${u.side}: price moved since close (live R:R ${a.toFixed(2)} < ${d.minRr})`);let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}}let h=_(d,u.grade,e,u.sl,this.effectiveDailyPnl(),t.consecLosses,u.atrPct),g=u.side===`LONG`?`BUY`:`SELL`;if(n.liveMode&&this.onLiveGridOrder){if(t.liveTrade||this.hasOpenCbPosition())return;if(!this.getAutoPilotOn()){this.logBot(`Skipped ${u.grade} ${u.side}: 24/7 Auto-Pilot is OFF — real trades are never opened without stop management.`);return}let i=this.getActiveCbProduct();if(i&&this.baseCoin(i)!==this.baseCoin(this.symbol)){this.logBot(`Skipped ${u.side}: chart (${this.symbol}) ≠ Coinbase product (${i})`);return}let a=Date.now();t.liveTrade={symbol:i,side:u.side,grade:u.grade,score:u.score,regime:u.regime,tag:u.strategyTag,entry:e,lastPrice:e,riskUsd:h.expectedRiskUsd,maePct:0,mfePct:0,openedAt:a,lastPnl:0,lastSeenAt:a},this.saveBotState(),this.logBot(`🔥 ${u.grade} ${u.side} (${u.strategyTag}) · Risk $${h.expectedRiskUsd.toFixed(2)} · $${h.notionalUsd.toFixed(0)} (${h.leverage}x) → Coinbase`),o(`⚡ Quant Bot ${u.grade} ${u.side} ($${h.notionalUsd.toFixed(0)} @ ${h.leverage}x)`);let s=this.onLiveGridOrder,c=p(n),l=r.t.length>=2?Math.max(60,Math.round(r.t[r.t.length-1]-r.t[r.t.length-2])):1800;this.sendGuardPlan(i,{side:u.side,sl:u.sl,tp1:u.tp1,tp2:u.tp2,regime:u.regime,grade:u.grade,tp1SkimPct:c.tp1SkimPct??0,actR:2,tfSec:l,riskUsd:h.expectedRiskUsd,source:`browser-bot`}).then(()=>s(g,h.notionalUsd,h.leverage)).then(()=>{t.tradesToday++,this.saveBotState(),this.logBot(`LIVE ${u.side} filled! Auto-Pilot follows the bot's SL + exchange backup stop.`);let e=document.activeElement,n=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!n&&this.render()}).catch(e=>{t.liveTrade=null,this.sendGuardPlan(i,{clear:!0}),this.saveBotState(),this.logBot(`Order error: ${e.message}`);let n=document.activeElement,r=!(!n||!this.body?.contains(n)||n.tagName!==`INPUT`&&n.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render()})}else{let n=m(e,u.side===`LONG`,h.leverage);t.tradesToday++,t.pos={symbol:this.symbol,markPrice:e,atrPct:l.atrPct||.5,side:u.side,grade:u.grade,score:u.score,riskUsd:h.expectedRiskUsd,regime:u.regime,strategyTag:u.strategyTag,entry:e,entryBarTime:c,barsHeld:0,lastBarTime:c,sl:u.sl,stop:u.sl,tp1:u.tp1,tp2:u.tp2,liqPrice:n,notional:h.notionalUsd,leverage:h.leverage,remFrac:1,realizedPartUsd:0,extreme:e,activated:!1,beHit:!1,tp1Done:!1,maePct:0,mfePct:0},this.syncBotLines(e),this.saveBotState(),this.logBot(`🔥 ${u.grade} ${u.side} (${u.strategyTag}) @ $${j(e)} · Risk $${h.expectedRiskUsd.toFixed(2)} (${h.leverage}x) · SL $${j(u.sl)} · R:R ${u.rr.toFixed(1)}`),o(`⚡ Practice Bot ${u.grade} ${u.side} @ $${j(e)}`);let r=document.activeElement,i=!(!r||!this.body?.contains(r)||r.tagName!==`INPUT`&&r.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!i&&this.render()}}managePracticePosition(e,t){let n=this.autoBot,r=n.cfg,i=n.pos;if(!i||!Number.isFinite(e)||e<=0)return;let a=i.side===`LONG`;i.markPrice=e,t&&t!==i.lastBarTime&&(i.lastBarTime=t,i.barsHeld++);let o=a?(e-i.entry)/i.entry*100:(i.entry-e)/i.entry*100;o<0&&-o>i.maePct&&(i.maePct=-o),o>i.mfePct&&(i.mfePct=o),a&&e>i.extreme&&(i.extreme=e),!a&&e<i.extreme&&(i.extreme=e);let s=(i.symbol===this.symbol?this.lastEval?.atrPct:i.atrPct)||i.atrPct||.5;i.atrPct=s;let c=p(r),l=Math.max(0,Math.min(.8,(c.tp1SkimPct??0)/100));if(l>0&&!i.tp1Done&&(a?e>=i.tp1:e<=i.tp1)){let e=a?(i.tp1-i.entry)/i.entry:(i.entry-i.tp1)/i.entry,t=i.notional*l*(e-.0007999999999999999);i.realizedPartUsd+=t,i.remFrac-=l,i.tp1Done=!0,this.logBot(`Skimmed ${Math.round(l*100)}% at TP1 on ${this.baseCoin(i.symbol)} @ $${j(i.tp1)} (+$${t.toFixed(2)})`)}let u=a?(i.extreme-i.entry)/i.entry*100:(i.entry-i.extreme)/i.entry*100,d=a?i.entry*1.0014:i.entry*.9986,f=Math.abs(i.entry-i.sl)/Math.max(1e-9,i.entry)*100,m=f>0?Math.max(.75,f*2):Math.max(.55,s*1);if(!i.activated&&u>=m&&(a?e>d:e<d)&&(i.activated=!0,i.beHit=!0,i.stop=a?Math.max(i.stop,d):Math.min(i.stop,d)),i.activated){let e=u>=Math.max(2,s*3.5)?Math.max(.3,s*.6):u>=Math.max(1.2,s*2)?Math.max(.4,s*.9):Math.max(.55,s*1.3),t=a?i.extreme*(1-e/100):i.extreme*(1+e/100),n=a?Math.max(t,d):Math.min(t,d);a&&n>i.stop&&(i.stop=n),!a&&n<i.stop&&(i.stop=n)}i.symbol===this.symbol&&this.syncBotLines(e);let h=a?e<=i.stop:e>=i.stop,g=i.regime===`RANGE`&&(a?e>=i.tp2:e<=i.tp2);if(h||g){let t=a?(e-i.entry)/i.entry:(i.entry-e)/i.entry,o=i.realizedPartUsd+i.notional*i.remFrac*(t-.0012),s=g?`TP2`:i.activated?`Trail`:`SL`;n.dailyPnlUsd+=o,n.maeSum+=i.maePct,n.mfeSum+=i.mfePct,n.tradeCount++,o>=0?(n.wins++,n.consecLosses=0):(n.losses++,n.consecLosses++,r.cooldownMins>0&&(n.cooldownUntilMs=Date.now()+r.cooldownMins*6e4)),this.logBot(`${s} closed ${this.baseCoin(i.symbol)} ${i.side} (${i.grade}) @ $${j(e)} → ${o>=0?`+`:``}$${o.toFixed(2)} (MAE ${i.maePct.toFixed(2)}% / MFE ${i.mfePct.toFixed(2)}%)`),this.recordLocalJournal({openedAt:i.entryBarTime||Date.now()/1e3,mode:`practice`,symbol:i.symbol||this.botSymbol||this.symbol,coin:this.baseCoin(i.symbol||this.botSymbol||this.symbol),side:i.side,grade:i.grade,score:i.score??0,regime:i.regime,tag:i.strategyTag,entry:i.entry,exit:e,exitReason:s,riskUsd:i.riskUsd??Math.max(.5,r.riskUsd),pnlUsd:o,maePct:i.maePct,mfePct:i.mfePct}),n.pos=null,this.clearBotLines(),this.saveBotState(),this.hudMode!==`off`&&this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()}}async pollBackgroundPracticePos(){let e=this.autoBot.pos;if(!e||this.autoBot.cfg.liveMode||!e.symbol||e.symbol===this.symbol)return;let t=this.baseCoin(e.symbol),r={GOLD:`XAUUSDT`,SILVER:`XAGUSDT`,PAXG:`PAXGUSDT`}[t]??`${t}USDT`;try{let t=0,i=await fetch(`https://fapi.binance.com/fapi/v1/ticker/price?symbol=${encodeURIComponent(r)}`);if(i.ok){let e=await i.json();t=Number(e?.price)||0}if(!(t>0)&&e.symbol.startsWith(`CB:`)){let r=await n(`account`,{productId:e.symbol.slice(3)}).catch(()=>null);t=Number(r?.price)||0}Number.isFinite(t)&&t>0&&(this.managePracticePosition(t),this.hudMode!==`off`&&this.renderHud(!0))}catch{}}init(){if(this.btn&&this.modal&&this.body){this.btn.onclick=()=>this.open(),document.getElementById(`bw-close`).onclick=()=>this.close(),this.modal.addEventListener(`click`,e=>{e.target===this.modal&&this.close()}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.modal&&!this.modal.classList.contains(`hidden`)&&this.close()});for(let e of this.modal.querySelectorAll(`.bw-tab`))e.onclick=()=>{this.tab=e.dataset.tab;for(let t of this.modal.querySelectorAll(`.bw-tab`))t.classList.toggle(`active`,t===e);this.render(),this.tab===`whales`&&!this.whales.length&&!this.whalesLoading&&this.loadWhales(),this.tab===`backtest`&&this.srvSupported&&this.fetchServerBacktest(),this.tab===`journal`&&this.srvSupported&&this.fetchServerJournal()};this.fetchServerBot(),this.renderHud(!0),window.addEventListener(`jc:hud-min-all`,()=>{this.hudMode===`open`&&this.setHudMode(`min`)}),window.addEventListener(`jc:hud-expand`,e=>{e?.detail?.id!==`bot`&&i()&&this.hudMode===`open`&&this.setHudMode(`min`)}),clearInterval(this.hudBgTimer),this.hudBgTimer=window.setInterval(()=>{!document.hidden&&(this.hudMode!==`off`||this.srvState?.running)&&(this.fetchServerBot(),this.renderHud(!0)),this.autoBot.pos&&this.autoBot.pos.symbol!==this.symbol&&this.pollBackgroundPracticePos(),(this.autoBot.running&&this.autoBot.cfg.liveMode||this.grid.running&&this.grid.liveMode)&&Date.now()-this.lastLockBeatMs>3e4&&(this.lastLockBeatMs=Date.now(),this.browserLock(!0).then(e=>{e.ok||(this.autoBot.running&&this.autoBot.cfg.liveMode&&(this.autoBot.running=!1,this.logBot(`🛑 Single-Bot Lock lost (${e.error||`24/7 Scanner active`}) — paused.`)),this.grid.running&&this.grid.liveMode&&(this.grid.running=!1,this.clearGridLines()),o(`🛑 Browser Real Bot paused: Single-Bot Lock lost.`),this.renderHud(!0))}))},5e3)}}srvSyncSeq=0;async fetchServerBot(){if(!this.isLocalPcHost()&&!this.pcLink&&!a()){this.srvSupported=!1,this.srvState=null;return}let e=this.srvSyncSeq;try{let t=await this.pcFetch(`/api/cb/autotrader`,`GET`);if(e!==this.srvSyncSeq)return;if(!t.ok){this.srvSupported=!1,!this.isLocalPcHost()&&this.pcLink&&(this.pcLinkErr=t.status===403?`Invalid pairing token — re-pair from PC`:`PC server error (HTTP ${t.status})`,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()),this.emitPcLinkChangeIfNeeded();return}this.srvSupported=!0,this.pcLinkErr=``,this.srvState=t.data,this.emitPcLinkChangeIfNeeded();let n=this.srvState?.config;n&&(n.traders&&typeof n.traders==`object`&&(this.autoBot.cfg.traders=v(n.traders)),typeof n.autoScaleEquity==`boolean`&&(this.autoBot.cfg.autoScaleEquity=n.autoScaleEquity),typeof n.pyramidOn==`boolean`&&(this.autoBot.cfg.pyramidOn=n.pyramidOn),Number(n.pyramidMaxAdds)>0&&(this.autoBot.cfg.pyramidMaxAdds=Math.max(1,Math.min(5,Math.round(Number(n.pyramidMaxAdds))))),Number(n.pyramidScalePct)>0&&(this.autoBot.cfg.pyramidScalePct=Math.max(20,Math.min(100,Number(n.pyramidScalePct)))),this.isLocalPcHost()||(typeof n.smartAuto==`boolean`&&(this.autoBot.cfg.smartAuto=n.smartAuto),Number(n.marginUsd)>0&&(this.autoBot.cfg.marginUsd=Number(n.marginUsd)),Number(n.maxDailyLossUsd)>0&&(this.autoBot.cfg.maxDailyLossUsd=Number(n.maxDailyLossUsd))),this.saveBotState()),this.isLocalPcHost()&&!this.remoteInfo&&this.fetchRemoteInfo();let r=document.activeElement,a=!(!r||!this.body?.contains(r)||r.tagName!==`INPUT`&&r.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!a&&this.render(),this.srvState?.running&&this.hudMode===`off`&&!this.hudUserHid?this.setHudMode(i()?`min`:`open`):this.hudMode!==`off`&&this.renderHud(!0)}catch(e){this.srvSupported=!1,!this.isLocalPcHost()&&this.pcLink&&(this.pcLinkErr=`Cannot reach PC (${e.message||`offline`}) — make sure Start.bat & Wi-Fi/Tailscale are on`,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()),this.emitPcLinkChangeIfNeeded()}}async pushServerBot(e){this.srvSyncSeq++;try{let t=await this.pcFetch(`/api/cb/autotrader`,`POST`,e);if(!t.ok)throw Error(t.data?.detail||`HTTP ${t.status}`);this.srvSupported=!0,this.pcLinkErr=``,this.srvState=t.data,this.srvState?.error&&alert(String(this.srvState.error)),this.srvState?.running&&this.hudMode===`off`?this.setHudMode(`open`):this.renderHud(!0),this.render()}catch(e){o(`24/7 PC Scanner err: ${e.message}`)}}async fetchServerBacktest(){try{let e=await this.pcFetch(`/api/cb/backtest`,`GET`);if(!e.ok)return;if(this.srvBtState=e.data,this.srvBtState?.running?this.srvBtTimer||=window.setInterval(()=>{this.fetchServerBacktest()},1200):this.srvBtTimer&&=(clearInterval(this.srvBtTimer),void 0),!this.modal?.classList.contains(`hidden`)&&this.tab===`backtest`){let e=this.body?.querySelector(`#srv-bt-wrap`);e?(e.innerHTML=this.renderServerBacktestCard(),this.bindServerBacktestCard()):this.render()}}catch{}}async startServerBacktest(){try{let e=p(this.autoBot.cfg),t=Array.isArray(this.srvState?.config?.watchlist)&&this.srvState.config.watchlist.length?this.srvState.config.watchlist:void 0,n=await this.pcFetch(`/api/cb/backtest`,`POST`,{days:this.srvBtDays,timeframe:this.srvBtTf,trader:this.srvBtTrader,traders:v(this.autoBot.cfg.traders),watchlist:t,smartAuto:e.smartAuto,brain:e.brain,direction:e.direction,sizingMode:e.sizingMode,riskUsd:e.riskUsd,marginUsd:e.marginUsd,maxLeverage:e.maxLeverage,minRr:e.minRr,minGrade:e.minGrade,antiChase:e.antiChase,fundingFilter:e.fundingFilter,sessionOnly:e.sessionOnly,skipWeekends:e.skipWeekends,maxTradesPerDay:e.maxTradesPerDay,cooldownMins:e.cooldownMins,pyramidOn:e.pyramidOn!==!1,pyramidMaxAdds:e.pyramidMaxAdds??2,pyramidScalePct:e.pyramidScalePct??65});if(!n.ok)throw Error(n.data?.detail||`HTTP ${n.status}`);this.srvBtState=n.data,this.srvBtTimer||=window.setInterval(()=>{this.fetchServerBacktest()},1200),this.render()}catch(e){o(`Server backtest error: ${e.message}`)}}async fetchServerJournal(){try{let e=await this.pcFetch(`/api/cb/journal`,`GET`);if(!e.ok)return;let t=e.data;this.srvJournalEntries=Array.isArray(t?.entries)?t.entries:[],!this.modal?.classList.contains(`hidden`)&&this.tab===`journal`&&this.render()}catch{}}async fetchDailySummaryDay(e){if(e){this.dailySummaryLoading=!0,this.render();try{let t=await this.pcFetch(`/api/cb/autotrader/daily_summary?day=${encodeURIComponent(e)}`,`GET`);t.ok&&t.data?.summary&&(this.dailySummaryCache[e]=t.data.summary)}catch{}this.dailySummaryLoading=!1,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()}}open(){this.modal.classList.remove(`hidden`),this.render(),this.fetchServerBot(),this.srvSupported&&(this.tab===`backtest`&&this.fetchServerBacktest(),this.tab===`journal`&&this.fetchServerJournal()),clearInterval(this.srvPollTimer),this.srvPollTimer=window.setInterval(()=>{!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.fetchServerBot(),!this.modal?.classList.contains(`hidden`)&&this.tab===`journal`&&this.srvSupported&&this.fetchServerJournal()},8e3),this.tab===`whales`&&!this.whales.length&&!this.whalesLoading&&this.loadWhales()}close(){this.modal.classList.add(`hidden`),clearInterval(this.srvPollTimer),this.srvBtTimer&&=(clearInterval(this.srvBtTimer),void 0)}async loadWhales(){this.whalesLoading=!0,this.whalesErr=``,this.render();try{let e=await fetch(S);if(!e.ok)throw Error(`Leaderboard HTTP ${e.status}`);let t=((await e.json()).leaderboardRows||[]).map(e=>{let t=e.windowPerformances||[],n=t.find(e=>e[0]===`month`)?.[1]??t.find(e=>e[0]===`allTime`)?.[1];return{addr:String(e.ethAddress||``),name:String(e.displayName||``).trim()||`${String(e.ethAddress||``).slice(0,6)}…${String(e.ethAddress||``).slice(-4)}`,monthPnl:Number(n?.pnl||0),acctVal:Number(e.accountValue||0)}}).filter(e=>e.addr&&e.acctVal>=5e4&&e.monthPnl>0).sort((e,t)=>t.monthPnl-e.monthPnl).slice(0,18),n=await Promise.all(t.map(async e=>{try{let t=await fetch(C,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({type:`clearinghouseState`,user:e.addr})});if(!t.ok)return[];let n=(await t.json()).assetPositions||[],r=[];for(let t of n){let n=t.position;if(!n)continue;let i=Number(n.szi||0);if(Math.abs(i)<=0)continue;let a=Number(n.entryPx||0),o=Math.abs(Number(n.positionValue||i*a));o<5e3||r.push({trader:e.name,address:e.addr,monthPnl:e.monthPnl,coin:String(n.coin||``),side:i>=0?`LONG`:`SHORT`,entryPx:a,liqPx:Number(n.liquidationPx||0),leverage:Math.max(1,Math.round(Number(n.leverage?.value||5))),posUsd:o,uPnl:Number(n.unrealizedPnl||0)})}return r}catch{return[]}}));this.whales=n.flat().sort((e,t)=>t.posUsd-e.posUsd).slice(0,30)}catch(e){this.whalesErr=e.message}finally{this.whalesLoading=!1,this.render()}}clearWhaleLines(){for(let{series:e,line:t}of this.whaleLines)try{e.removePriceLine(t)}catch{}this.whaleLines=[]}async plotWhale(t){let n=++this.whalePlotSeq;this.clearWhaleLines();let r=(t,n,r,i)=>{if(!(!Number.isFinite(t)||t<=0))for(let a of this.seriesList){let o=a.createPriceLine({price:t,color:n,lineWidth:i?1:2,lineStyle:i?e.Dashed:e.Solid,axisLabelVisible:!0,title:r});this.whaleLines.push({series:a,line:o})}};r(t.entryPx,t.side===`LONG`?`#2ee59d`:`#ef5350`,`🐋 ${t.trader} ${t.side} ${t.coin} (${t.leverage}x)`,!1),t.liqPx>0&&r(t.liqPx,`#f87171`,`🐋 ${t.trader} LIQ`,!0);let i=0,a=0;try{let e=await fetch(C,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({type:`frontendOpenOrders`,user:t.address})});if(n!==this.whalePlotSeq)return;if(e.ok){let n=await e.json();for(let e of n){if(String(e.coin||``).toUpperCase()!==t.coin.toUpperCase())continue;let n=Number(e.triggerPx||e.limitPx||0);if(!(n>0))continue;let o=String(e.orderType||``).toLowerCase().includes(`stop`)||(t.side===`LONG`?n<t.entryPx:n>t.entryPx);e.reduceOnly&&(o?(a++,r(n,`#fb923c`,`🐋 ${t.trader} SL`,!0)):(i++,r(n,`#34d399`,`🐋 ${t.trader} TP`,!0)))}}}catch{}let s=i||a?` + ${i} TP / ${a} SL`:` (trader has no TP/SL set on exchange)`;o(`🐋 Plotted ${t.trader}'s ${t.coin} ${t.side} @ $${t.entryPx.toLocaleString()}${s}`),!this.modal?.classList.contains(`hidden`)&&this.tab===`whales`&&this.render()}clearGridLines(){for(let{series:e,line:t}of this.gridLines)try{e.removePriceLine(t)}catch{}this.gridLines=[]}drawGridLines(){if(this.clearGridLines(),!this.grid.running||!this.grid.levels.length)return;let t=this.lastPrice;for(let n of this.grid.levels){let r=n<t;for(let t of this.seriesList){let i=t.createPriceLine({price:n,color:r?`rgba(46,229,157,0.45)`:`rgba(239,83,80,0.45)`,lineWidth:1,lineStyle:e.Dotted,axisLabelVisible:!1,title:``});this.gridLines.push({series:t,line:i})}}}gridOrderInFlight=!1;stepGrid(e){let t=this.grid,i=t.lower*(1-t.stopOutPct/100),a=t.upper*(1+t.stopOutPct/100);if(t.stopOutPct>0&&(e<=i||e>=a)){let e=t.liveMode;if(t.running=!1,this.clearGridLines(),e){let e=this.getActiveCbProduct();e&&this.baseCoin(e)===this.baseCoin(this.gridSymbol||this.symbol)&&n(`close`,{productId:e}).then(e=>r(e)).catch(e=>o(`Grid SL close err: ${e.message}`)),this.autoBot.running&&this.autoBot.cfg.liveMode||this.browserLock(!1)}o(`🛑 Grid Bot stopped: price broke outside range ($${i.toFixed(1)} – $${a.toFixed(1)})`),this.render();return}let s=0;for(let n=0;n<t.levels.length;n++)e>=t.levels[n]&&(s=n);if(t.lastIdx<0)t.lastIdx=s,t.lastPrice=e;else if(s!==t.lastIdx){if(this.gridOrderInFlight)return;let n=s<t.lastIdx?`BUY`:`SELL`,r=(t.upper-t.lower)/Math.max(1,t.grids)/e,i=t.budgetUsd/Math.max(1,t.grids)*t.leverage;if(t.liveMode&&this.onLiveGridOrder){let a=this.getActiveCbProduct();if(a&&this.baseCoin(a)!==this.baseCoin(this.gridSymbol||this.symbol)){o(`Grid skipped: Coinbase product (${a}) ≠ chart (${this.gridSymbol||this.symbol})`);return}this.gridOrderInFlight=!0,this.onLiveGridOrder(n,i,t.leverage,a||void 0).then(()=>{t.fills++;let a=i*(r-.0012);this.gridLastSide&&this.gridLastSide!==n&&(t.realizedUsd+=a),this.gridLastSide=n,t.lastIdx=s,t.lastPrice=e,!this.modal?.classList.contains(`hidden`)&&this.tab===`grid`&&this.render()}).catch(e=>o(`Grid order err: ${e.message}`)).finally(()=>{this.gridOrderInFlight=!1});return}t.fills++;let a=i*(r-.0012);this.gridLastSide&&this.gridLastSide!==n&&(t.realizedUsd+=a),this.gridLastSide=n,t.lastIdx=s,t.lastPrice=e,!this.modal?.classList.contains(`hidden`)&&this.tab===`grid`&&this.render()}}runBacktest(e,t,n,r,i){let a=this.candles;if(!a||a.c.length<40)return null;let o=a.c.length,s=new Float64Array(o),c=new Float64Array(o),l=new Float64Array(o).fill(50),u=0,d=0;for(let e=0;e<o;e++){let t=e===0?a.h[e]-a.l[e]:Math.max(a.h[e]-a.l[e],Math.abs(a.h[e]-a.c[e-1]),Math.abs(a.l[e]-a.c[e-1]));if(s[e]=e<10?e===0?t:(s[e-1]*e+t)/(e+1):(s[e-1]*9+t)/10,c[e]=e===0?a.c[0]:a.c[e]*.0392156862745098+c[e-1]*.9607843137254902,e>0){let t=a.c[e]-a.c[e-1],n=t>0?t:0,r=t<0?-t:0;e<=14?(u+=n/14,d+=r/14):(u=(u*13+n)/14,d=(d*13+r)/14),l[e]=d===0?100:100-100/(1+u/d)}}let f=new Int8Array(o);if(e===`ut`){let e=0,t=0;for(let n=10;n<o;n++){t=e;let r=s[n],i=a.c[n],o=a.c[n-1];e=i>t&&o>t?Math.max(t,i-r):i<t&&o<t?Math.min(t,i+r):i>t?i-r:i+r,i>e&&o<=t?f[n]=1:i<e&&o>=t&&(f[n]=-1)}}else if(e===`st`){let e=0,t=0,n=1,r=1;for(let i=10;i<o;i++){let o=(a.h[i]+a.l[i])*.5,l=o+3*s[i],u=o-3*s[i];e=i===10||l<e||a.c[i-1]>e?l:e,t=i===10||u>t||a.c[i-1]<t?u:t,r=n,n===1&&a.c[i]<t?n=-1:n===-1&&a.c[i]>e&&(n=1),n===1&&r===-1&&a.c[i]>c[i]?f[i]=1:n===-1&&r===1&&a.c[i]<c[i]&&(f[i]=-1)}}else if(e===`rsi`)for(let e=15;e<o;e++)l[e-1]<30&&l[e]>=30?f[e]=1:l[e-1]>70&&l[e]<=70&&(f[e]=-1);else if(e===`absorb`)for(let e=2;e<o;e++){let t=(a.bv[e]||0)+(a.sv[e]||0);if(t<=0)continue;let n=(a.bv[e]-a.sv[e])/t*100;n<=-22&&a.c[e]>=a.o[e]?f[e]=1:n>=22&&a.c[e]<=a.o[e]&&(f[e]=-1)}let p=t,m=t,h=0,g=0,_=0,v=0,y=0,b=0,x=0;for(let e=15;e<o;e++){let t=a.c[e],s=a.h[e],c=a.l[e];if(g!==0){let a=g===1?(c-_)/_:(_-s)/_,l=g===1?(s-_)/_:(_-c)/_,u=g===1?(t-_)/_:(_-t)/_,d=r>0&&a<=-r/100,S=i>0&&l>=i/100,C=f[e]===-g;if(d||S||C||e===o-1){let e=d?-r/100:S?i/100:u,t=p*n*(e-.0012);p=Math.max(0,p+t),t>=0?(v++,b+=t):(y++,x+=Math.abs(t)),p>m&&(m=p);let a=m>0?(m-p)/m*100:0;a>h&&(h=a),g=0}}g===0&&f[e]!==0&&p>1&&(g=f[e],_=t)}let S=v+y,C=p-t,w=t>0?C/t*100:0,T=S>0?v/S*100:0,E=x>0?b/x:b>0?99:0;return{bars:o,trades:S,wins:v,losses:y,winRate:T,netUsd:C,netPct:w,maxDd:h,pf:E,finalEq:p}}render(){this.body&&(this.tab===`autobot`?this.renderAutoBot():this.tab===`whales`?this.renderWhales():this.tab===`grid`?this.renderGrid():this.tab===`journal`?this.renderJournal():this.renderBacktest())}renderAutoBot(){this.refreshLiveEval();let e=this.autoBot,t=e.cfg;t.smartAuto===void 0&&(t.smartAuto=!0);let n=p(t),r=this.effectiveDailyPnl(),i=this.lastEval,a=e.cooldownUntilMs>Date.now()?Math.ceil((e.cooldownUntilMs-Date.now())/6e4):0,u=i?.setup?.slPct??Math.max(.5,Math.min(3.2,(i?.atrPct??1)*1.35)),m=b(u/100,n.maxLeverage,i?.atrPct),h=m>1?Math.max(0,(1/m-.005)*100):100,_=this.srvSupported&&this.srvState?.effectiveConfig?this.srvState.effectiveConfig:null,x=this.srvState?.config||{},S=Array.isArray(x.watchlist)&&x.watchlist.length?x.watchlist.length:9,C=Number(this.srvState?.portfolioEquityUsd||0),w=c(t,S,C),T=this.srvSupported&&this.srvState?.fleetAllocation?this.srvState.fleetAllocation:null,E=T&&!!T.autoScaleEquity==!!t.autoScaleEquity&&Number(T.enabledCount)===w.enabledCount?T:w,D=!!t.autoScaleEquity,O=D&&Number(E.equityUsd||C)>=2,A=t.pyramidOn!==!1,M=Math.max(1,Math.min(5,Math.round(Number(t.pyramidMaxAdds)||3))),N=Math.max(20,Math.min(150,Math.round(Number(t.pyramidScalePct)||125))),P=Math.round(N*.75),F=Number(E.marginUsd||(_&&Number(_.marginUsd)>0?Number(_.marginUsd):n.marginUsd)),I=Number(E.maxDailyLossUsd||(_&&Number(_.maxDailyLossUsd)>0?Number(_.maxDailyLossUsd):n.maxDailyLossUsd)),L=Number(E.riskUsd||(_&&Number(_.riskUsd)>0?Number(_.riskUsd):n.riskUsd)),R=_?.minGrade?String(_.minGrade):S>=16&&t.smartAuto?`A+`:n.minGrade,ee=_&&Number(_.minRr)>0?Number(_.minRr):n.minRr,te=Number(E.maxOpenPositions||(_&&Number(_.maxOpenPositions)>0?Number(_.maxOpenPositions):2)),z=Number(E.perTraderMaxSlots||te),B=Number(E.marginPerSlot||F/Math.max(1,te)),ne=Number(E.marginPerBot||F),V=!!this.srvState?.running,H=x.dryRun!==!1,U=this.srvSupported&&!!this.srvState,W=U?!H:t.liveMode,G=U&&V||e.running,K=t.smartAuto?`30m`:String(x.timeframe||`30m`),q=this.candles,J=``;if(q&&q.t.length>=2){let e=Math.round(q.t[q.t.length-1]-q.t[q.t.length-2]);J=e<=65?`1m`:e<=185?`3m`:e<=310?`5m`:e<=910?`15m`:e<=1810?`30m`:e<=3610?`1h`:e<=14410?`4h`:`1d`}let re=U&&J&&J!==K?`<div class="muted" style="font-size:10px;margin:-4px 0 6px;color:#d4af37">Previewing chart timeframe (${J}) — 24/7 Radar trades confirmed ${K} candles.</div>`:``,Y={TREND_BULL:{label:`TREND BULL · Pullback Engine`,tone:`bull`,col:`#34d399`},TREND_BEAR:{label:`TREND BEAR · Breakdown Engine`,tone:`bear`,col:`#f43f5e`},RANGE:{label:t.smartAuto?`RANGE · Standing Down (Smart v5)`:`RANGE · Sweep + Absorption`,tone:`gold`,col:`#e5c158`},TRANSITION:{label:`TRANSITION · Standing Down`,tone:`warn`,col:`#fb923c`},CHOP_SHOCK:{label:`CHOP / SHOCK · Standing Down`,tone:`muted`,col:`#94a3b8`}}[i?.regime??`CHOP_SHOCK`],ie=i?.gates.length?i.gates.map(e=>{let t=e.ok?e.warn?`●`:`✓`:`✕`;return`<span class="lux-chip ${e.ok?e.warn?`warn`:`ok`:`no`}" title="${this.esc(e.detail)}"><i>${t}</i> <b>${e.label}</b> ${this.esc(e.detail)}</span>`}).join(``):`<span class="muted" style="font-size:11px">Scanning live candle structure...</span>`,ae=e.pos?`<div class="cb-trail-live active" style="margin-bottom:10px">🤖 Practice ${e.pos.side} (${e.pos.grade} · ${e.pos.leverage}x) @ $${j(e.pos.entry)} &middot; ${e.pos.activated?`Trail`:`SL`} $${j(e.pos.stop)} &middot; Held ${e.pos.barsHeld} bars</div>`:a>0?`<div class="cb-trail-live armed" style="margin-bottom:10px">⏳ Post-loss cooldown active: ${a} min remaining</div>`:``,oe=e.tradeCount>0?(e.maeSum/e.tradeCount).toFixed(2):`–`,se=e.tradeCount>0?(e.mfeSum/e.tradeCount).toFixed(2):`–`,ce=``;if(this.lastWfResult){let e=this.lastWfResult,t=e.outOfSample.netUsd>=0&&e.outOfSample.trades>0;ce=`
        <div class="lux-card" style="margin-top:10px;border-color:${t?`rgba(52,211,153,0.35)`:`rgba(229,193,88,0.35)`}">
          <div class="lux-card-head">
            <b>Walk-Forward Test (${e.bars} bars · ${e.full.trades} trades)</b>
            <span class="${t?`up`:`down`}">${t?`✓ OOS Positive`:`⚠ OOS Weak`}</span>
          </div>
          <div class="bt-grid" style="font-size:11px">
            <div><span>Full Net PnL</span><b class="${e.full.netUsd>=0?`up`:`down`}">${e.full.netUsd>=0?`+`:``}$${e.full.netUsd.toFixed(2)}</b></div>
            <div><span>Win Rate / PF</span><b>${e.full.winRate.toFixed(0)}% · PF ${e.full.profitFactor.toFixed(2)}</b></div>
            <div><span>70% In-Sample</span><b class="${e.inSample.netUsd>=0?`up`:`down`}">${e.inSample.netUsd>=0?`+`:``}$${e.inSample.netUsd.toFixed(2)} (${e.inSample.trades})</b></div>
            <div><span>30% Unseen OOS</span><b class="${e.outOfSample.netUsd>=0?`up`:`down`}">${e.outOfSample.netUsd>=0?`+`:``}$${e.outOfSample.netUsd.toFixed(2)} (${e.outOfSample.trades})</b></div>
            <div><span>Avg MAE / MFE</span><b>-${e.full.avgMaePct.toFixed(2)}% / +${e.full.avgMfePct.toFixed(2)}%</b></div>
            <div><span>Max DD / Streak</span><b class="down">-${e.full.maxDdPct.toFixed(1)}% · ${e.full.maxLossStreak}L</b></div>
          </div>
          ${this.btMarkersActive?`<button id="ab-clr-mk" type="button" class="btn small" style="margin-top:8px;width:100%">Clear Backtest Chart Markers</button>`:``}
        </div>`}let le=e.log.length?e.log.map(e=>`<div class="ab-log-row">${this.esc(e)}</div>`).join(``):`<div class="muted" style="font-size:11px">Standing by — run a Walk-Forward Test or press Start.</div>`,ue=U?Number(H?this.srvState.shadowPnlUsd||0:this.srvState.botPnlUsd||0):r,de=U?Number(H?this.srvState.shadowWins||0:this.srvState.botWins||0):e.wins,fe=U?Number(H?this.srvState.shadowLosses||0:this.srvState.botLosses||0):e.losses,X=!U||this.srvState?.coinbaseEnabled!==!1&&this.srvState?.config?.coinbaseEnabled!==!1,pe=v(U&&x.traders?x.traders:t.traders);t.traders=pe;let Z=d({traders:pe}),me=U&&this.srvState?.traderStats&&typeof this.srvState.traderStats==`object`?this.srvState.traderStats:{},he=Array.from(new Set(Z.map(e=>y[e].timeframe))),ge=he.length?he.join(`/`):K,_e=g.map(e=>{let t=y[e],n=pe[e].enabled,r=this.previewTrader===e,i=me[e],a=i&&Number(H?i.shadowPnlUsd:i.botPnlUsd)||0,o=i&&Number(H?i.shadowWins:i.botWins)||0,s=i&&Number(H?i.shadowLosses:i.botLosses)||0,c=i&&Number(H?i.openShadow:i.openReal)||0,l=U?`<div class="lux-fleet-stats">
            <span class="${a>=0?`up`:`down`}">${a>=0?`+`:``}$${a.toFixed(2)}</span>
            <span class="muted">${o}W/${s}L${c>0?` · <b style="color:#7dd3fc">${c} open</b>`:``}</span>
          </div>`:``;return`
        <div class="lux-fleet-item${n?` is-on`:``}${r?` is-prev`:``}" data-tid="${e}">
          <div class="lux-fleet-top">
            <button type="button" class="lux-fleet-title ab-trader-prev" data-tid="${e}" title="Inspect ${this.esc(t.name)} gates &amp; test on chart">
              <span class="lux-fleet-ico">${t.icon}</span>
              <span>
                <b>${this.esc(t.name)}</b>
                <small class="lux-fleet-tf">${t.timeframe}${r?` · chart`:``}</small>
              </span>
            </button>
            <label class="lux-switch" title="Turn ${this.esc(t.name)} ${n?`OFF`:`ON`}">
              <input type="checkbox" class="ab-trader-tog" data-tid="${e}"${n?` checked`:``} />
              <span></span>
            </label>
          </div>
          <div class="lux-fleet-desc">${this.esc(t.tagline)}</div>
          ${l}
        </div>`}).join(``),ve=y[this.previewTrader]||y.trend,ye=`
      <div class="lux-card" style="margin-top:10px;border-color:${Z.length?`rgba(212,175,55,0.38)`:`rgba(244,63,94,0.45)`}">
        <div class="lux-card-head">
          <span>Auto-Traders Fleet <small class="muted">(${Z.length} / ${g.length} ON · ${ge})</small></span>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button type="button" class="btn small ab-fleet-preset" data-fp="trendOnly">Trend Only</button>
            <button type="button" class="btn small ab-fleet-preset" data-fp="trendScalp">Trend + Scalp</button>
            <button type="button" class="btn small ab-fleet-preset" data-fp="allOn">All 4 ON</button>
          </div>
        </div>
        <div class="lux-fleet-grid">${_e}</div>
        <div class="muted" style="font-size:10px;margin-top:7px;line-height:1.4">
          ${Z.length===0?`<span style="color:#fda4af"><b>⚠ No auto-traders turned ON.</b> Flip at least one strategy ON above to trade.</span>`:Z.length>=2?`Non-fighting mode active: each of your <b>${Z.length}</b> bots gets up to <b>${z} slots</b> &amp; <b>$${ne.toFixed(2)}</b> reserved margin (<b>$${B.toFixed(2)}/slot</b>), sharing a <b>$${I.toFixed(2)}</b> Max Daily Loss cap.`:`Turn any combination ON or OFF. All active auto-traders share your <b>$${I.toFixed(2)}</b> Max Daily Loss cap &amp; automatically split margin so bots never fight.`}
        </div>
      </div>`;this.body.innerHTML=`
      <div class="lux-status-banner ${G&&X?W?`live-real`:`live-shadow`:``}">
        <span class="lux-dot ${G&&X?`on`:``}"></span>
        <div class="lux-status-copy">
          <b>${X?G?W?`SMART AUTO-PILOT · LIVE COINBASE`:`SMART AUTO-PILOT · SHADOW PAPER`:`SMART AUTO-PILOT · STANDBY`:`COINBASE BROKER · DISABLED`}</b>
          <span>${X?t.smartAuto?`${Z.length} Active Trader${Z.length===1?``:`s`} (${Z.map(e=>y[e].shortName).join(` + `)||`None`}) · Shared Risk & Regime Guards`:`Manual Override Mode Active`:`Coinbase scanner, order execution & Coinbase-only presets are turned OFF`}</span>
        </div>
        ${U?`<span class="lux-vault-pill ${X&&this.srvState.vaultUnlocked?`open`:``}">${X?this.srvState.vaultUnlocked?`🔓 Vault Ready`:`🔒 Vault Locked`:`🔌 CB Off`}</span>`:``}
      </div>

      <div class="lux-kpi-strip">
        <div class="lux-kpi">
          <span>Today PnL</span>
          <b class="${ue>=0?`up`:`down`}">${ue>=0?`+`:``}$${ue.toFixed(2)}</b>
        </div>
        <div class="lux-kpi">
          <span>Today W / L</span>
          <b>${de}W <em class="muted">/</em> ${fe}L</b>
        </div>
        ${(()=>{let e=W?`real`:`shadow`,t=this.srvState?.allTimeStats?.[e],n=this.mergedJournalEntries().filter(t=>t.mode===e),r=t&&Number(t.trades||0)>=n.length?t:k(n),i=Number(r?.trades||0),a=Number(r?.netUsd||0),o=Number(r?.winRate||0),s=Number(r?.profitFactor||0);return`
            <div class="lux-kpi" title="All-Time ${W?`Real`:`Shadow`} Net PnL across ${i} closed trades (PF ${s>=99?`∞`:s.toFixed(2)})">
              <span>All-Time PnL</span>
              <b class="${a>=0?`up`:`down`}">${a>=0?`+`:``}$${a.toFixed(2)}</b>
            </div>
            <div class="lux-kpi" title="All-Time Win Rate & Profit Factor · Click Journal below to inspect every trade">
              <span>Total (${i})</span>
              <b>${i>0?`${o.toFixed(0)}% · PF ${s>=99?`∞`:s.toFixed(2)}`:`${oe}% / ${se}%`}</b>
            </div>`})()}
      </div>

      ${(()=>{let e=U&&H&&Array.isArray(this.srvState?.shadowPositions)?this.srvState.shadowPositions:[],t=U&&!H&&this.srvState?.botTrades&&typeof this.srvState.botTrades==`object`?this.srvState.botTrades:{},n=W?this.getCbPositions():[],r=[],i=new Set;for(let t of e){let e=String(t.trader||`trend`),n=y[e]||y.trend,i=Number(t.unrealizedPnl||0),a=Number(t.notional||0)*Number(t.remFrac||1),o=Math.max(1,Number(t.leverage||1)),s=a/o,c=Number(t.riskUsd||0),l=Number(t.pyramidCount||0)>0?` <span style="color:#7dd3fc">📈+${t.pyramidCount}</span>`:``;r.push(`
            <div style="padding:6px 8px;border-radius:7px;background:rgba(167,139,250,0.08);border:1px solid rgba(167,139,250,0.28);font-size:11px;margin-top:4px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span><b class="${t.side===`LONG`?`up`:`down`}">👻 ${this.baseCoin(t.symbol)} ${t.side}</b> <span class="lux-trader-pill">${n.icon} ${n.shortName}${t.grade?` ${this.esc(String(t.grade))}`:``}</span>${l}</span>
                <span style="display:flex;align-items:center;gap:6px">
                  <b class="${i>=0?`up`:`down`}">${i>=0?`+`:``}$${i.toFixed(2)}</b>
                  <button type="button" class="btn small ab-go-coin" data-pid="${this.esc(t.symbol)}" style="padding:1px 6px;font-size:10px" title="Open ${this.baseCoin(t.symbol)} chart">Chart</button>
                </span>
              </div>
              <div class="muted" style="display:flex;flex-wrap:wrap;gap:8px;font-size:10px;margin-top:3px">
                <span>Size <b style="color:#f8fafc">$${a.toFixed(2)}</b> ($${s.toFixed(2)} mgn · ${o}×)</span>
                <span>Entry <b>$${j(Number(t.entry||0))}</b></span>
                <span>${t.activated?`Trail`:`SL`} <b style="color:#fb923c">$${j(Number(t.stop||t.sl||0))}</b></span>
                ${c>0?`<span>Risk <b class="down">-$${c.toFixed(2)}</b></span>`:``}
              </div>
            </div>`)}for(let e of n){i.add(e.symbol);let n=t[e.symbol]||Object.entries(t).find(([t])=>this.baseCoin(t)===this.baseCoin(e.symbol))?.[1]||null,a=n?y[String(n.trader||`trend`)]||y.trend:null,o=a?`<span class="lux-trader-pill">${a.icon} ${a.shortName}${n?.grade?` ${this.esc(String(n.grade))}`:``}</span>`:`<span class="lux-trader-pill" style="opacity:0.75">👤 Manual</span>`,s=Number(n?.pyramidCount||0)>0?` <span style="color:#7dd3fc">📈+${n.pyramidCount}</span>`:``,c=e.size*(e.mark||e.entry||0),l=Number(e.marginUsd||0)>0?Number(e.marginUsd):c/Math.max(1,Number(e.maxLeverage||n?.leverage||e.leverage||1)),u=l>0?c/l:Math.max(1,Number(e.maxLeverage||e.leverage||1)),d=e.side===`LONG`,f=e.stopPrice?(d?e.stopPrice-e.entry:e.entry-e.stopPrice)*e.size:null;r.push(`
            <div style="padding:6px 8px;border-radius:7px;background:rgba(46,229,157,0.07);border:1px solid rgba(46,229,157,0.28);font-size:11px;margin-top:4px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span><b class="${d?`up`:`down`}">⚡ ${this.baseCoin(e.symbol)} ${e.side}</b> ${o}${s}</span>
                <span style="display:flex;align-items:center;gap:6px">
                  <b class="${e.pnlUsd>=0?`up`:`down`}">${e.pnlUsd>=0?`+`:``}$${e.pnlUsd.toFixed(2)}</b>
                  <button type="button" class="btn small ab-go-coin" data-pid="${this.esc(e.symbol)}" style="padding:1px 6px;font-size:10px" title="Open ${this.baseCoin(e.symbol)} chart">Chart</button>
                </span>
              </div>
              <div class="muted" style="display:flex;flex-wrap:wrap;gap:8px;font-size:10px;margin-top:3px">
                <span>Size <b style="color:#f8fafc">$${c.toFixed(2)}</b> ($${l.toFixed(2)} mgn · ${u<10?u.toFixed(1):Math.round(u)}×)</span>
                <span>Entry <b>$${j(e.entry)}</b></span>
                <span>Mark <b>$${j(e.mark)}</b></span>
                <span>Stop <b style="color:#fb923c">${e.stopPrice?`$${j(e.stopPrice)}${f===null?``:` (${f>=0?`+`:`-`}$${Math.abs(f).toFixed(2)})`}`:`–`}</b></span>
              </div>
            </div>`)}for(let[e,n]of Object.entries(t)){if(i.has(e))continue;let t=y[String(n.trader||`trend`)]||y.trend,a=Number(n.lastPnl||0),o=Number(n.pyramidCount||0)>0?` <span style="color:#7dd3fc">📈+${n.pyramidCount}</span>`:``,s=Number(n.notional||n.sizeUsd||0),c=Math.max(1,Number(n.leverage||1)),l=s>0?s/c:0,u=Number(n.riskUsd||0);r.push(`
            <div style="padding:6px 8px;border-radius:7px;background:rgba(46,229,157,0.07);border:1px solid rgba(46,229,157,0.28);font-size:11px;margin-top:4px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span><b class="${n.side===`LONG`?`up`:`down`}">⚡ ${this.baseCoin(e)} ${n.side}</b> <span class="lux-trader-pill">${t.icon} ${t.shortName}${n.grade?` ${this.esc(String(n.grade))}`:``}</span>${o}</span>
                <span style="display:flex;align-items:center;gap:6px">
                  <b class="${a>=0?`up`:`down`}">${a>=0?`+`:``}$${a.toFixed(2)}</b>
                  <button type="button" class="btn small ab-go-coin" data-pid="${this.esc(e)}" style="padding:1px 6px;font-size:10px" title="Open ${this.baseCoin(e)} chart">Chart</button>
                </span>
              </div>
              <div class="muted" style="display:flex;flex-wrap:wrap;gap:8px;font-size:10px;margin-top:3px">
                ${s>0?`<span>Size <b style="color:#f8fafc">$${s.toFixed(2)}</b> (~$${l.toFixed(2)} mgn · ${c}×)</span>`:``}
                <span>Entry <b>$${j(Number(n.entry||0))}</b></span>
                ${u>0?`<span>Risk <b class="down">-$${u.toFixed(2)}</b></span>`:``}
              </div>
            </div>`)}return`
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin:-2px 0 8px">
            <span class="muted" style="font-size:10.5px">${r.length?`Active Open Positions (${r.length})`:`Open Positions: None (Flat)`}</span>
            <button id="ab-open-journal" type="button" class="btn small" style="font-size:10.5px;border-color:rgba(212,175,55,0.45);color:#f5d76e">📜 All Trades &amp; Total Stats</button>
          </div>
          ${r.length?`<div style="margin:-4px 0 10px">${r.join(``)}</div>`:``}`})()}

      ${ae}

      <!-- Executive 2-Input Smart Auto-Pilot Control Card -->
      <div class="lux-card lux-hero-card">
        <div class="lux-mode-seg" id="ab-mode-seg">
          <button type="button" class="lux-seg-btn${W?``:` active shadow`}" data-real="0"${G?` disabled`:``}>
            <span>👻 Shadow Mode</span>
            <small>Safe live paper test · $0 risk</small>
          </button>
          <button type="button" class="lux-seg-btn${W?` active real`:``}" data-real="1"${G?` disabled`:``}>
            <span>⚡ Live Money</span>
            <small>Real Coinbase Perpetuals</small>
          </button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;margin:8px 0 6px;border-radius:8px;background:${D?`rgba(52,211,153,0.09)`:`rgba(255,255,255,0.03)`};border:1px solid ${D?`rgba(52,211,153,0.34)`:`rgba(255,255,255,0.08)`}">
          <div style="min-width:0">
            <div style="font-size:11px;font-weight:700;color:${D?`#6ee7b7`:`#e2e8f0`}">⚡ Auto-Scale to Portfolio Equity</div>
            <div class="muted" style="font-size:10px;line-height:1.35;margin-top:2px">
              ${O?`Live Portfolio <b>$${C.toFixed(2)}</b> → <b>85% Pool ($${F.toFixed(2)})</b> · <b>15% Daily Cap ($${I.toFixed(2)})</b> · auto-split across ${Z.length} bot${Z.length===1?``:`s`}`:D?`Waiting for Coinbase portfolio balance — unlock 🔒 Trade (using manual $${t.marginUsd} / $${t.maxDailyLossUsd} fallback until unlocked)`:`Auto-adjust Margin (85% equity), Daily Loss (15% equity) &amp; bet sizes as your derivatives portfolio grows`}
            </div>
          </div>
          <label class="lux-switch" title="Auto-scale Margin Budget, Max Daily Loss & bet sizes to live Coinbase Derivatives portfolio">
            <input id="ab-autoscale" type="checkbox"${D?` checked`:``} />
            <span></span>
          </label>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;margin:0 0 8px;border-radius:8px;background:${A?`rgba(56,189,248,0.08)`:`rgba(255,255,255,0.03)`};border:1px solid ${A?`rgba(56,189,248,0.32)`:`rgba(255,255,255,0.08)`}">
          <div style="min-width:0;flex:1">
            <div style="font-size:11px;font-weight:700;color:${A?`#7dd3fc`:`#e2e8f0`}">📈 Auto-Pyramid v3 (Risk-Free Break-Even Scale-In)</div>
            <div class="muted" style="font-size:10px;line-height:1.35;margin-top:2px">
              ${A?`Harmonized per strategy: <b>Trend (+1.6R) &amp; Breakout (+1.5R)</b> scale in <b>+${N}%${M>=2?` → +${P}%`:``}</b> locking stop to Break-Even (0 extra risk) · <b>Scalp (+2.0R)</b> scales +100% · <b>Sweep</b> rides full runner @ 1.6R trail.`:`Off — bots hold initial position size until trailing stop exits. Turn ON to compound proven winners risk-free.`}
            </div>
            ${A?`
              <div style="display:flex;gap:8px;align-items:center;margin-top:5px;font-size:10px">
                <label style="display:flex;align-items:center;gap:4px;color:#cbd5e1">
                  <span>Max Adds</span>
                  <input id="ab-pyr-adds" type="number" min="1" max="5" step="1" value="${M}" style="width:44px;padding:2px 5px;font-size:11px;background:#0a1210;border:1px solid #1e2e29;color:#e6f1ed;border-radius:5px" />
                </label>
                <label style="display:flex;align-items:center;gap:4px;color:#cbd5e1">
                  <span>1st Add %</span>
                  <input id="ab-pyr-scale" type="number" min="20" max="150" step="5" value="${N}" style="width:54px;padding:2px 5px;font-size:11px;background:#0a1210;border:1px solid #1e2e29;color:#e6f1ed;border-radius:5px" />
                </label>
              </div>
            `:``}
          </div>
          <label class="lux-switch" title="Automatically scale into winning Trend, Breakout & Scalp runners with immediate Break-Even stop lock (zero extra risk)">
            <input id="ab-pyramid" type="checkbox"${A?` checked`:``} />
            <span></span>
          </label>
        </div>

        <div class="lux-two-inputs">
          <label class="lux-big-input" style="${O?`opacity:0.86`:``}">
            <span class="lux-lbl">Working Margin Budget${O?` <em style="color:#6ee7b7;font-style:normal;font-size:9px">AUTO 85%</em>`:``}</span>
            <div class="lux-money-wrap">
              <em>$</em>
              <input id="ab-margin-main" type="number" min="2" step="1" value="${O?F.toFixed(2):t.marginUsd}"${O?` disabled`:``} />
            </div>
            <small>${O?`85% of $${C.toFixed(2)} equity (15% liq cushion)`:`Max collateral the bot can deploy`}</small>
          </label>
          <label class="lux-big-input" style="${O?`opacity:0.86`:``}">
            <span class="lux-lbl">Max Daily Loss${O?` <em style="color:#6ee7b7;font-style:normal;font-size:9px">AUTO 15%</em>`:``}</span>
            <div class="lux-money-wrap">
              <em>$</em>
              <input id="ab-loss-main" type="number" min="1" step="1" value="${O?I.toFixed(2):t.maxDailyLossUsd}"${O?` disabled`:``} />
            </div>
            <small>${O?`15% of $${C.toFixed(2)} equity · resets UTC 00:00`:`Hard stop — auto-pauses for the day`}</small>
          </label>
        </div>

        <div class="lux-telemetry">
          <div class="lux-tel-head">
            <span>✦ Smart Brain Auto-Adjustments</span>
            <b style="color:${Y.col}">${Y.label}</b>
          </div>
          <div class="lux-tel-grid">
            <div><span>Smart Leverage</span><b>${m}×</b><small>SL ${u.toFixed(2)}% · Liq ${h.toFixed(1)}%</small></div>
            <div><span>Auto Risk / Trade</span><b>$${L.toFixed(2)}</b><small>${te} slots · $${B.toFixed(2)}/slot${Z.length>=2?` · ${z}/bot`:``}</small></div>
            <div><span>Active Fleet</span><b>${Z.length}/${g.length} ON</b><small>${ge} · ${this.esc(R)} · ${ee}R</small></div>
          </div>
        </div>

        ${(()=>{let e=l({enabledTraders:Z,watchlistCount:S,riskUsd:L,marginUsd:F,marginPerSlot:B,smartLeverage:m,estSlPct:u,autoScaleEquity:O,equityUsd:C});if(e.enabledCount===0)return``;let t=e=>Math.abs(e)>=1e3?`$${Math.round(e).toLocaleString()}`:`$${e.toFixed(2)}`,n=e.perBot.length>=2?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;padding-top:5px;border-top:1px solid rgba(255,255,255,0.06)">${e.perBot.map(e=>{let n=y[e.id];return`<span style="font-size:10px;padding:2px 6px;border-radius:5px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);color:#cbd5e1">${n.icon} ${n.shortName}: <b style="color:#34d399">+${t(e.monthlyUsd)}/mo</b> <span class="muted">(${e.tradesPerMonth.toFixed(0)} tr · PF ${e.pf.toFixed(2)})</span></span>`}).join(``)}</div>`:``;return`
            <div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(46,229,157,0.05);border:1px solid rgba(46,229,157,0.24)">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;font-size:11px">
                <b style="color:#6ee7b7">📊 Expected P&amp;L &amp; Profit Forecast</b>
                <span class="muted" style="font-size:9.5px">${e.tradesPerMonth.toFixed(0)} tr/mo · WR ${e.winRatePct.toFixed(0)}% · PF ${e.profitFactor.toFixed(2)}</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11px">
                <div style="padding:5px 6px;border-radius:6px;background:rgba(244,63,94,0.08);border:1px solid rgba(244,63,94,0.22)">
                  <div class="muted" style="font-size:9.5px">Loss at SL (Avg)</div>
                  <b class="down">-${t(e.avgLossUsd)}</b>
                  <div class="muted" style="font-size:9px">Max -${t(e.maxRiskUsd)}/tr${e.marginCapped?` (slot cap)`:``}</div>
                </div>
                <div style="padding:5px 6px;border-radius:6px;background:rgba(46,229,157,0.08);border:1px solid rgba(46,229,157,0.22)">
                  <div class="muted" style="font-size:9.5px">Win (Avg Winner)</div>
                  <b class="up">+${t(e.avgWinUsd)}</b>
                  <div class="muted" style="font-size:9px">Avg +${t(e.expectancyPerTradeUsd)}/trade</div>
                </div>
                <div style="padding:5px 6px;border-radius:6px;background:rgba(251,191,36,0.07);border:1px solid rgba(251,191,36,0.22)">
                  <div class="muted" style="font-size:9.5px">Est. Max Drawdown</div>
                  <b style="color:#fbbf24">-${t(e.estMaxDdUsd)}</b>
                  <div class="muted" style="font-size:9px">P95 Stress -${t(e.estStressDdUsd)}</div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;font-size:11px">
                <div style="padding:6px 8px;border-radius:6px;background:rgba(0,0,0,0.22);border:1px solid rgba(255,255,255,0.08)">
                  <div class="muted" style="font-size:9.5px">Est. Monthly Profit (30d)</div>
                  <b class="up" style="font-size:12.5px">+${t(e.monthlyConservativeUsd)} – +${t(e.monthlyExpectedUsd)}</b>
                  <div class="muted" style="font-size:9px">~${(e.monthlyPct*.65).toFixed(0)}%–${e.monthlyPct.toFixed(0)}%/mo on $${(O?C:F).toFixed(0)}</div>
                </div>
                <div style="padding:6px 8px;border-radius:6px;background:rgba(0,0,0,0.22);border:1px solid rgba(255,255,255,0.08)">
                  <div class="muted" style="font-size:9.5px">Est. Yearly Profit (12m · Flat Size)</div>
                  <b class="up" style="font-size:12.5px">+${t(e.yearlyConservativeUsd)} – +${t(e.yearlyExpectedUsd)}</b>
                  <div class="muted" style="font-size:9px">${e.yearlyCompoundedUsd===null?`Turn Auto-Scale ON to compound`:`Auto-Scale est: +${t(e.yearlyCompoundedUsd)} (capped)`}</div>
                </div>
              </div>
              ${n}
              <div class="muted" style="font-size:9.5px;margin-top:5px;line-height:1.35">
                Anchored to 180d real-data v7/v4 backtest (${S} coins, fees + slippage + 8h funding). Range = conservative 0.65× live haircut to full backtest pace. Past performance does not guarantee future results.
              </div>
            </div>`})()}

        <div class="lux-cta-row">
          ${U?`
            <button id="srv-toggle" type="button" class="btn ${V?`danger`:`gold`} lux-cta-main"${!X||!V&&Z.length===0?` disabled`:``}>
              ${X?V?`■ Stop 24/7 Smart Scanner`:Z.length===0?`Turn ON at least 1 Auto-Trader Below`:`▶ Start 24/7 Scanner (${Z.length} Bot${Z.length===1?``:`s`} · ${H?`Shadow Safe`:`LIVE COINBASE`})`:`🔌 Coinbase Broker Disabled — Enable Below`}
            </button>
          `:`
            <button id="ab-toggle" type="button" class="btn ${e.running?`danger`:`gold`} lux-cta-main"${!e.running&&Z.length===0?` disabled`:``}>
              ${e.running?`■ Stop Smart Auto-Bot`:`▶ Start Smart Auto-Bot (${t.liveMode?`LIVE COINBASE`:`Shadow Safe`})`}
            </button>
          `}
          <button id="ab-hud-btn" type="button" class="btn${this.hudMode===`off`?``:` active`}" title="Show or hide live chart HUD">HUD</button>
          <button id="ab-test" type="button" class="btn" title="70/30 Walk-Forward backtest on chart candles (${ve.name})">Test</button>
          ${U?`<button id="ab-kill" type="button" class="btn small danger" title="EMERGENCY KILL-SWITCH: Pause scanner & market-close all real + shadow positions">🛑 Flatten All</button>`:``}
          <button id="ab-reset" type="button" class="btn small" title="Reset today's stats & cooldown">&#8635;</button>
        </div>
      </div>

      ${ye}
      ${this.renderDailySummaryCard()}
      ${this.renderServerBotCard()}
      ${this.renderPcLinkCard()}

      <!-- Live Chart Gate Inspection -->
      <div class="lux-card" style="margin-top:10px">
        <div class="lux-card-head">
          <span>Chart Structure Telemetry (${ve.icon} ${this.esc(ve.shortName)} · ${this.baseCoin(this.symbol)}${J?` · ${J}`:``})</span>
          <span class="muted">ADX ${i?i.adx.toFixed(0):`–`} · ATR ${i?i.atrPct.toFixed(2):`–`}%</span>
        </div>
        ${re}
        <div class="lux-chips">${ie}</div>
      </div>

      ${ce}

      <!-- Collapsed Advanced Overrides Drawer -->
      <details id="ab-adv-drawer" class="lux-adv"${this.advOpen?` open`:``}>
        <summary>
          <span>⚙ Advanced Overrides &amp; Manual Controls</span>
          <small>${t.smartAuto?`Auto-Managed (Recommended)`:`Custom Manual Mode`}</small>
        </summary>
        <div class="lux-adv-body">
          <label class="cb-subcheck lux-smart-toggle">
            <input id="ab-smart" type="checkbox"${t.smartAuto?` checked`:``} />
            <span><b>Smart Auto-Pilot Enabled</b> — automatically calculate Leverage, Risk/Trade, Grade &amp; Guards from chart structure</span>
          </label>

          ${t.smartAuto?`
            <div class="lux-auto-summary">
              <b>✦ Quant Engine v6 (30m) Active</b> — automatically managing <b>30m</b> confirmed candles, <b>Kaufman ER ≥ 0.20</b> chop filter, <b>0.95× ATR Anti-Chase</b>, <b>BTC Macro Regime Veto</b>, <b>Dual HTF (1h+4h) + Early 4h Reclaim</b>, <b>Maker-First BBO Entries</b>, <b>+2.0R Trail Activation</b> &amp; <b>Correlation Guard (ρ ≤ 0.72)</b>. Uncheck above to customize manual parameters.
            </div>
          `:``}

          <div class="lux-adv-fields${t.smartAuto?` is-auto`:``}">
            <div class="cb-trail-grid">
              <label class="cb-field">
                <span>Brain / Strategy</span>
                <select id="ab-brain"${t.smartAuto?` disabled`:``}>
                  <option value="quant"${n.brain===`quant`?` selected`:``}>📈 Trend Runner (Quant Regime)</option>
                  <option value="scalp"${n.brain===`scalp`?` selected`:``}>⚡ Fast Scalper (EMA9 + VWAP)</option>
                  <option value="breakout"${n.brain===`breakout`?` selected`:``}>🚀 Squeeze Breakout (BB + Donchian)</option>
                  <option value="range"${n.brain===`range`?` selected`:``}>🔁 Range Reversion (Sweep + VWAP)</option>
                  <option value="confluence"${n.brain===`confluence`?` selected`:``}>Pro Confluence (EMA+ADX+AI)</option>
                  <option value="ut"${n.brain===`ut`?` selected`:``}>UT Bot (Closed Candle)</option>
                  <option value="st"${n.brain===`st`?` selected`:``}>Supertrend (Closed Candle)</option>
                </select>
              </label>
              <label class="cb-field">
                <span>Direction Lock</span>
                <select id="ab-dir"${t.smartAuto?` disabled`:``}>
                  <option value="both"${n.direction===`both`?` selected`:``}>Long + Short</option>
                  <option value="long"${n.direction===`long`?` selected`:``}>Long Only</option>
                  <option value="short"${n.direction===`short`?` selected`:``}>Short Only</option>
                </select>
              </label>
              <label class="cb-field">
                <span>Position Sizing</span>
                <select id="ab-smode"${t.smartAuto?` disabled`:``}>
                  <option value="risk"${n.sizingMode===`risk`?` selected`:``}>Risk $ per Trade</option>
                  <option value="fixed"${n.sizingMode===`fixed`?` selected`:``}>Fixed Margin ($)</option>
                </select>
              </label>
              <label class="cb-field">
                <span id="ab-sz-lbl">${n.sizingMode===`risk`?`Risk / Trade ($)`:`Margin / Trade ($)`}</span>
                <input id="ab-risk" type="number" min="0.5" step="0.5" value="${n.sizingMode===`risk`?n.riskUsd:n.marginUsd}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Max Leverage Ceiling (x)</span>
                <input id="ab-lev" type="number" min="1" max="50" value="${n.maxLeverage}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Min Setup Grade</span>
                <select id="ab-grade"${t.smartAuto?` disabled`:``}>
                  <option value="A+"${n.minGrade===`A+`?` selected`:``}>A+ Only (Proven OOS)</option>
                  <option value="A"${n.minGrade===`A`?` selected`:``}>A &amp; A+</option>
                  <option value="B"${n.minGrade===`B`?` selected`:``}>B / A / A+</option>
                </select>
              </label>
              <label class="cb-field">
                <span>Min R:R Ratio</span>
                <input id="ab-rr" type="number" min="1.1" max="5" step="0.1" value="${n.minRr}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Daily Profit Goal ($, 0=off)</span>
                <input id="ab-proflock" type="number" min="0" step="1" value="${n.dailyProfitLockUsd}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Max Trades / Day</span>
                <input id="ab-maxtr" type="number" min="0" max="50" step="1" value="${n.maxTradesPerDay}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Loss Cooldown (min)</span>
                <input id="ab-cd" type="number" min="0" max="120" step="5" value="${n.cooldownMins}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Max Loss Streak</span>
                <input id="ab-streak" type="number" min="0" max="10" step="1" value="${n.maxConsecLosses}"${t.smartAuto?` disabled`:``} />
              </label>
              ${U?`
                <label class="cb-field"><span>Scan Timeframe</span>
                  <select id="srv-tf"${t.smartAuto?` disabled`:``}>
                    <option value="5m"${K===`5m`?` selected`:``}>5m (Active)</option>
                    <option value="15m"${K===`15m`?` selected`:``}>15m (Fast Trend)</option>
                    <option value="30m"${K===`30m`?` selected`:``}>30m (Smart v5 Default)</option>
                    <option value="1h"${K===`1h`?` selected`:``}>1h (Swing)</option>
                  </select>
                </label>
                <label class="cb-field"><span>Max Open Positions</span>
                  <input id="srv-maxpos" type="number" min="1" max="5" value="${t.smartAuto?2:x.maxOpenPositions||2}"${t.smartAuto?` disabled`:``} />
                </label>
              `:``}
            </div>

            <div class="lux-adv-checks">
              <label class="cb-subcheck"><input id="ab-antichase" type="checkbox"${n.antiChase?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Anti-Chase Filter</span></label>
              <label class="cb-subcheck"><input id="ab-whale" type="checkbox"${n.whaleFilter?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Big Trades Flow</span></label>
              <label class="cb-subcheck"><input id="ab-fund" type="checkbox"${n.fundingFilter?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Funding Guard</span></label>
              <label class="cb-subcheck"><input id="ab-sess" type="checkbox"${n.sessionOnly?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>LDN/NY Only</span></label>
              <label class="cb-subcheck"><input id="ab-wknd" type="checkbox"${n.skipWeekends?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Skip Weekends</span></label>
              ${U?`<label class="cb-subcheck"><input id="srv-corr" type="checkbox"${t.smartAuto||x.correlationGuard!==!1?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Correlation Guard</span></label>`:``}
            </div>
          </div>

          ${U?`
            <div class="lux-browser-bot-row">
              <div>
                <b>Single-Chart Browser Simulator</b>
                <small class="muted">Visualizes Practice entries directly on the open chart tab</small>
              </div>
              <button id="ab-toggle" type="button" class="btn small ${e.running?`danger`:``}">${e.running?`Stop Sim`:`Start Sim`}</button>
            </div>
          `:``}
        </div>
      </details>

      <div class="ab-log" style="margin-top:10px">${le}</div>
    `;let be=this.body.querySelector(`#ab-adv-drawer`);be&&(be.ontoggle=()=>{this.advOpen=be.open});let Q=(e,t,n=0)=>{let r=this.body.querySelector(e);if(!r||r.value.trim()===``)return t;let i=Number(r.value);return Number.isFinite(i)?Math.max(n,i):t},xe=()=>{if(!this.srvSupported||!this.srvState)return;let e=p(t);clearTimeout(this.srvSyncTimer),this.srvSyncTimer=window.setTimeout(()=>{this.pushServerBot({smartAuto:t.smartAuto,autoScaleEquity:!!t.autoScaleEquity,pyramidOn:t.pyramidOn!==!1,pyramidMaxAdds:Math.max(1,Math.min(5,Math.round(Number(t.pyramidMaxAdds)||3))),pyramidScalePct:Math.max(20,Math.min(150,Number(t.pyramidScalePct)||125)),traders:v(t.traders),brain:e.brain,direction:e.direction,sizingMode:e.sizingMode,riskUsd:e.riskUsd,marginUsd:t.marginUsd,maxLeverage:e.maxLeverage,minRr:e.minRr,minGrade:e.minGrade,antiChase:e.antiChase,fundingFilter:e.fundingFilter,sessionOnly:e.sessionOnly,skipWeekends:e.skipWeekends,stagnationBars:e.stagnationBars,maxDailyLossUsd:t.maxDailyLossUsd,dailyProfitLockUsd:e.dailyProfitLockUsd,maxTradesPerDay:e.maxTradesPerDay,cooldownMins:e.cooldownMins,maxConsecLosses:e.maxConsecLosses})},350)},$=()=>{let e=this.body.querySelector(`#ab-smart`);e&&(t.smartAuto=e.checked);let n=this.body.querySelector(`#ab-autoscale`);if(n&&(t.autoScaleEquity=n.checked),t.autoScaleEquity||(t.marginUsd=Q(`#ab-margin-main`,t.marginUsd||25,2),t.maxDailyLossUsd=Q(`#ab-loss-main`,t.maxDailyLossUsd||15,1)),t.smartAuto){let e=p(t);t.riskUsd=e.riskUsd}else{if(t.brain=this.body.querySelector(`#ab-brain`)?.value||t.brain,t.direction=this.body.querySelector(`#ab-dir`)?.value||t.direction,t.sizingMode=this.body.querySelector(`#ab-smode`)?.value||t.sizingMode,t.sizingMode===`risk`)t.riskUsd=Q(`#ab-risk`,t.riskUsd,.5);else{let e=this.body.querySelector(`#ab-risk`);if(document.activeElement===e){t.marginUsd=Q(`#ab-risk`,t.marginUsd,1);let e=this.body.querySelector(`#ab-margin-main`);e&&(e.value=String(t.marginUsd))}else e&&(e.value=String(t.marginUsd))}t.maxLeverage=Math.max(1,Math.min(50,Math.round(Q(`#ab-lev`,t.maxLeverage,1)))),t.minGrade=this.body.querySelector(`#ab-grade`)?.value||t.minGrade,t.minRr=Math.min(5,Q(`#ab-rr`,t.minRr,1.1)),t.antiChase=this.body.querySelector(`#ab-antichase`)?.checked??t.antiChase,t.whaleFilter=this.body.querySelector(`#ab-whale`)?.checked??t.whaleFilter,t.fundingFilter=this.body.querySelector(`#ab-fund`)?.checked??t.fundingFilter,t.sessionOnly=this.body.querySelector(`#ab-sess`)?.checked??t.sessionOnly,t.skipWeekends=this.body.querySelector(`#ab-wknd`)?.checked??t.skipWeekends,t.dailyProfitLockUsd=Q(`#ab-proflock`,t.dailyProfitLockUsd,0),t.maxTradesPerDay=Math.round(Q(`#ab-maxtr`,t.maxTradesPerDay,0)),t.cooldownMins=Q(`#ab-cd`,t.cooldownMins,0),t.maxConsecLosses=Math.round(Q(`#ab-streak`,t.maxConsecLosses,0))}this.lastEvalBarKey=``,this.saveBotState(),xe()};for(let e of this.body.querySelectorAll(`#ab-mode-seg .lux-seg-btn`))e.onclick=()=>{if(G)return;let n=e.dataset.real===`1`;(!n||W||confirm(`Switch Smart Auto-Pilot from Shadow Mode (Safe Paper) to LIVE Coinbase Real Money?`))&&(t.liveMode=!U&&n,this.saveBotState(),U?this.pushServerBot({dryRun:!n,smartAuto:t.smartAuto,marginUsd:t.marginUsd,maxDailyLossUsd:t.maxDailyLossUsd}):this.render())};let Se=this.body.querySelector(`#ab-autoscale`);Se&&(Se.onchange=()=>{t.autoScaleEquity=Se.checked,this.lastEvalBarKey=``,this.saveBotState(),U&&this.pushServerBot({autoScaleEquity:t.autoScaleEquity}),o(t.autoScaleEquity?`⚡ Auto-Scale to Portfolio Equity ON (85% pool · 15% daily cap)`:`Auto-Scale OFF — using manual Margin & Daily Loss`),this.render(),this.hudMode!==`off`&&this.renderHud(!0)});let Ce=this.body.querySelector(`#ab-open-journal`);Ce&&(Ce.onclick=()=>{this.tab=`journal`,this.srvSupported&&this.fetchServerJournal(),this.render()});for(let e of this.body.querySelectorAll(`.ab-go-coin`))e.onclick=()=>{let t=e.dataset.pid;t&&this.onSwitchChart(t)};let we=this.body.querySelector(`#ab-pyramid`);we&&(we.onchange=()=>{t.pyramidOn=we.checked,this.saveBotState(),U&&this.pushServerBot({pyramidOn:t.pyramidOn,pyramidMaxAdds:Math.max(1,Math.min(5,Math.round(Number(t.pyramidMaxAdds)||3))),pyramidScalePct:Math.max(20,Math.min(150,Number(t.pyramidScalePct)||125))}),o(t.pyramidOn?`📈 Auto-Pyramid v3 ON (Risk-Free Break-Even Scale-In)`:`Auto-Pyramid Winners OFF`),this.render()});for(let e of[`#ab-pyr-adds`,`#ab-pyr-scale`]){let n=this.body.querySelector(e);n&&(n.onchange=()=>{t.pyramidMaxAdds=Math.max(1,Math.min(5,Math.round(Q(`#ab-pyr-adds`,Number(t.pyramidMaxAdds)||3,1)))),t.pyramidScalePct=Math.max(20,Math.min(150,Q(`#ab-pyr-scale`,Number(t.pyramidScalePct)||125,20))),this.saveBotState(),U&&this.pushServerBot({pyramidOn:t.pyramidOn!==!1,pyramidMaxAdds:t.pyramidMaxAdds,pyramidScalePct:t.pyramidScalePct}),this.render()})}for(let e of[`#ab-margin-main`,`#ab-loss-main`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{$(),this.render()})}let Te=this.body.querySelector(`#ab-smart`);Te&&(Te.onchange=()=>{$(),this.render()});let Ee=this.body.querySelector(`#ab-smode`);Ee&&(Ee.onchange=()=>{$(),this.render()});for(let e of[`#ab-brain`,`#ab-dir`,`#ab-grade`,`#ab-antichase`,`#ab-whale`,`#ab-fund`,`#ab-sess`,`#ab-wknd`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{$(),this.render()})}for(let e of[`#ab-risk`,`#ab-lev`,`#ab-rr`,`#ab-proflock`,`#ab-maxtr`,`#ab-cd`,`#ab-streak`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{$()})}let De=(e,n)=>{t.traders=v(e),this.lastEvalBarKey=``,this.saveBotState(),this.srvSupported&&this.srvState&&(this.srvState.config&&(this.srvState.config.traders=t.traders),this.srvState.traders=t.traders,this.srvState.enabledTraders=d({traders:t.traders}),this.pushServerBot({traders:t.traders})),n&&o(n),this.render(),this.hudMode!==`off`&&this.renderHud(!0)};for(let e of this.body.querySelectorAll(`.ab-trader-tog`))e.onchange=()=>{let n=e.dataset.tid;if(!(n in y))return;let r=v(t.traders);r[n]={enabled:e.checked},e.checked&&(this.previewTrader=n);let i=y[n];De(r,`${i.icon} ${i.name} turned ${e.checked?`ON`:`OFF`}`)};for(let e of this.body.querySelectorAll(`.ab-trader-prev`))e.onclick=()=>{let t=e.dataset.tid;t in y&&(this.previewTrader=t,this.lastEvalBarKey=``,this.render())};for(let e of this.body.querySelectorAll(`.ab-fleet-preset`))e.onclick=()=>{let t=e.dataset.fp;t===`trendOnly`?(this.previewTrader=`trend`,De({trend:{enabled:!0},scalp:{enabled:!1},breakout:{enabled:!1},range:{enabled:!1}},`Fleet: Trend Runner ON`)):t===`trendScalp`?(this.previewTrader=`scalp`,De({trend:{enabled:!0},scalp:{enabled:!0},breakout:{enabled:!1},range:{enabled:!1}},`Fleet: Trend + Fast Scalper ON`)):t===`allOn`&&De({trend:{enabled:!0},scalp:{enabled:!0},breakout:{enabled:!0},range:{enabled:!0}},`Fleet: All 4 Auto-Traders ON`)};this.body.querySelector(`#ab-test`).onclick=()=>{if($(),!this.candles||this.candles.c.length<60){o(`Need at least 60 candles on chart to run Walk-Forward test.`);return}let e=f(t,this.previewTrader),n=s(this.candles,e,100);this.lastWfResult=n,n&&(this.plotBtMarkers(n),o(`🧪 ${y[this.previewTrader].name}: ${n.full.trades} trades · Net ${n.full.netUsd>=0?`+`:``}$${n.full.netUsd.toFixed(2)} · OOS ${n.outOfSample.netUsd>=0?`+`:``}$${n.outOfSample.netUsd.toFixed(2)}`)),this.render()};let Oe=this.body.querySelector(`#ab-clr-mk`);Oe&&(Oe.onclick=()=>{this.clearBtMarkers(),this.render()}),this.body.querySelector(`#ab-reset`).onclick=()=>{e.dailyPnlUsd=0,e.wins=0,e.losses=0,e.tradesToday=0,e.consecLosses=0,e.cooldownUntilMs=0,e.maeSum=0,e.mfeSum=0,e.tradeCount=0,e.liveStartCollateral=this.getCbCollateral(),this.saveBotState(),o(`Reset today's Auto-Trader stats & cooldown.`),this.render()},this.body.querySelector(`#ab-hud-btn`).onclick=()=>{let e=this.hudMode===`off`?`open`:`off`;this.hudUserHid=e===`off`,this.setHudMode(e),this.render()};let ke=this.body.querySelector(`#ab-toggle`);ke&&(ke.onclick=async()=>{if(e.running){e.running=!1,t.liveMode&&this.browserLock(!1),this.logBot(`Bot stopped by user.`),this.renderHud(!0),this.render();return}$();let n=p(t);if(t.liveMode){let e=`Working Margin $${n.marginUsd} · Auto Risk $${n.riskUsd}/trade · Smart Lev`;if(!this.getAutoPilotOn()){alert(`Turn ON Auto-Pilot in Trade first — the bot never opens real trades without 24/7 stop management.`);return}if(!confirm(`Start Smart Auto-Bot with REAL Coinbase money (${e}, daily stop -$${n.maxDailyLossUsd})?`))return;let t=await this.browserLock(!0);if(!t.ok){alert(t.error||`Another bot is already trading this account with real money.`);return}this.lastLockBeatMs=Date.now()}e.running=!0,e.lastBarTime=0,e.consecLosses=0,this.botSymbol=this.symbol,this.logBot(`Started (${t.liveMode?`REAL`:`Practice`} · Smart Auto · Margin $${n.marginUsd} · Max Loss $${n.maxDailyLossUsd})`),o(`⚡ Smart Auto-Bot started (${t.liveMode?`REAL COINBASE`:`Shadow Practice`})`),this.hudMode===`off`?this.setHudMode(`open`):this.renderHud(!0),this.render()});let Ae=this.body.querySelector(`#ab-kill`);Ae&&(Ae.onclick=()=>{this.triggerFlattenAll()}),this.bindDailySummaryCard(),this.bindServerBotCard($),this.bindPcLinkCard()}renderPcLinkCard(){if(this.isLocalPcHost()){let e=this.remoteInfo,t=!!e?.urls?.some(e=>e.label.includes(`Tailscale`)),n=!!e?.urls?.some(e=>e.label.includes(`Wi-Fi`)),r=e?.urls?.length?e.urls.map((e,t)=>`
            <div class="lux-scan-row">
              <span><b>${this.esc(e.label)}</b> <code style="color:#e5c158">${this.esc(e.url)}</code></span>
              <button type="button" class="btn small pc-copy-url" data-idx="${t}">Copy Only This</button>
            </div>`).join(``):`<div class="muted" style="font-size:11px">Detecting PC network addresses...</div>`;return`
        <details id="pc-pair-drawer" class="lux-adv"${this.pairOpen?` open`:``}>
          <summary>
            <span>📱 Sync With Phone (PC Link)</span>
            <small>${n&&t?`Auto Wi-Fi + Tailscale Ready`:t?`Tailscale Ready`:`Home Wi-Fi Ready`}</small>
          </summary>
          <div class="lux-adv-body" style="padding-top:10px">
            <div class="muted" style="font-size:11px;line-height:1.45;margin-bottom:8px">
              ${n&&t?`Your Pairing Code automatically includes <b>BOTH Home Wi-Fi and Tailscale</b> — your phone uses fast Wi-Fi at home and automatically switches to Tailscale when you leave!`:`Your Pairing Code includes your <b>Home Wi-Fi</b> address. Install free <b>Tailscale</b> on this PC &amp; your phone, then re-copy this code once so your phone auto-switches between Wi-Fi at home and Tailscale outside.`}
            </div>
            ${r}
            <div style="display:flex;gap:6px;margin-top:8px">
              <button id="pc-copy-pair" type="button" class="btn gold small" style="flex:1"${e?``:` disabled`}>📋 Copy ${n&&t?`Auto-Switch `:``}Pairing Code</button>
              <button id="pc-rotate-tok" type="button" class="btn small" title="Invalidate old phones & generate a new secret token">🔄 New Token</button>
            </div>
            ${e&&!e.bindAll?`<div class="cb-msg err" style="margin-top:7px">Restart Start.bat once so your PC accepts phone connections on your network.</div>`:``}
          </div>
        </details>`}if(this.pcLink){let e=this.pcLink.urls[this.pcLink.activeIdx]||this.pcLink.urls[0],t=D(e),n=e.replace(/^https?:\/\//i,``),r=this.srvSupported&&!this.pcLinkErr,i=this.pcLink.urls.map((e,t)=>{let n=D(e),i=t===this.pcLink.activeIdx;return`<span class="lux-chip ${i&&r?`ok`:``}" title="${this.esc(e)}">${i&&r?`● `:``}${n} <small class="muted">${this.esc(e.replace(/^https?:\/\//i,``))}</small></span>`}).join(``),a=this.pcLink.urls.some(e=>D(e)===`Tailscale`),o=this.pcLink.urls.some(e=>D(e)===`Home Wi-Fi`);return`
        <div class="lux-card" style="margin-top:10px;border-color:${r?`rgba(52,211,153,0.42)`:`rgba(244,63,94,0.42)`}">
          <div class="lux-card-head" style="margin-bottom:6px">
            <span>${r?`🟢 Linked via ${t}`:`⚠ PC Link Offline`} <small class="muted" style="font-family:var(--mono)">${this.esc(n)}</small></span>
            <div style="display:flex;gap:5px">
              ${r?``:`<button id="pc-retry" type="button" class="btn small">Retry</button>`}
              <button id="pc-unpair" type="button" class="btn small danger">Disconnect</button>
            </div>
          </div>
          <div class="lux-chips" style="margin-bottom:${!a||!o||this.pcLinkErr?`6px`:`0`}">${i}</div>
          ${!a||!o?`
            <div style="display:flex;gap:5px;margin-top:6px">
              <input id="pc-add-route" type="text" placeholder="${a?`Add Home Wi-Fi URL (e.g. http://192.168.x.y:8765)`:`Add Tailscale URL (e.g. http://100.x.y.z:8765)`}" style="flex:1;min-width:0;padding:5px 8px;font-size:11px;font-family:var(--mono)" autocomplete="off" spellcheck="false" />
              <button id="pc-add-route-btn" type="button" class="btn small">+ Add Route</button>
            </div>`:``}
          ${this.pcLinkErr?`<div class="muted" style="font-size:11px;color:#fda4af;margin-top:4px">${this.esc(this.pcLinkErr)}</div>`:``}
        </div>`}return`
      <div class="lux-card" style="margin-top:10px;border-color:rgba(212,175,55,0.34)">
        <div class="lux-card-head">
          <span>🔗 Sync With Your PC 24/7 Bot</span>
          <small class="muted">Auto Wi-Fi + Tailscale</small>
        </div>
        <div class="muted" style="font-size:11px;line-height:1.45;margin-bottom:8px">
          Want to see &amp; control the 24/7 Smart Scanner running on your PC?
          On your PC open <b>⚡ Auto-Bot → Sync With Phone → Copy Pairing Code</b>, then paste it below:
        </div>
        <div style="display:flex;gap:6px">
          <input id="pc-pair-input" type="text" placeholder="Paste jc1:... pairing code from PC" style="flex:1;min-width:0;padding:7px 9px;font-size:12px;font-family:var(--mono)" autocomplete="off" spellcheck="false" />
          <button id="pc-pair-btn" type="button" class="btn gold small">Connect</button>
        </div>
        <div class="muted" style="font-size:10px;margin-top:6px">
          Automatically uses fast <b>Home Wi-Fi</b> at home and switches to <b>Tailscale</b> when you're outside (APK v16+).
        </div>
      </div>`}bindPcLinkCard(){let e=this.body.querySelector(`#pc-pair-drawer`);e&&(e.ontoggle=()=>{this.pairOpen=e.open,e.open&&!this.remoteInfo&&this.fetchRemoteInfo().then(()=>this.render())});let t=(e,t)=>{let n=JSON.stringify({urls:e,url:e[0],token:t});return`jc1:${btoa(unescape(encodeURIComponent(n))).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}`},n=async(e,t)=>{try{await navigator.clipboard.writeText(e),o(`📋 ${t} copied — paste it on your phone!`)}catch{prompt(`Copy this ${t} and paste it on your phone:`,e)}},r=this.body.querySelector(`#pc-copy-pair`);r&&this.remoteInfo&&(r.onclick=()=>void n(this.remoteInfo.pairCode,`Auto-Switch Pairing Code`));for(let e of this.body.querySelectorAll(`.pc-copy-url`))e.onclick=()=>{let r=Number(e.dataset.idx),i=this.remoteInfo?.urls?.[r];i&&this.remoteInfo&&n(t([i.url],this.remoteInfo.token),`${i.label} Pairing Code`)};let i=this.body.querySelector(`#pc-rotate-tok`);i&&(i.onclick=async()=>{if(confirm(`Generate a new secret PC Link token? Previously paired phones will need the new pairing code.`))try{let e=await fetch(`/api/cb/remote_token/rotate`,{method:`POST`,headers:{"Content-Type":`application/json`},body:`{}`});e.ok&&(this.remoteInfo=await e.json(),o(`🔄 New PC Link token generated!`),this.render())}catch(e){o(`Rotate err: ${e.message}`)}});let a=this.body.querySelector(`#pc-pair-btn`),s=this.body.querySelector(`#pc-pair-input`);a&&s&&(a.onclick=async()=>{let e=s.value.trim();if(e)try{let t={};if(e.startsWith(`jc1:`)){let n=e.slice(4).replace(/-/g,`+`).replace(/_/g,`/`),r=n+`=`.repeat((4-n.length%4)%4);t=JSON.parse(decodeURIComponent(escape(atob(r))))}else if(e.startsWith(`{`))t=JSON.parse(e);else throw Error(`Paste the full jc1:... code copied from your PC`);let n=Array.isArray(t.urls)&&t.urls.length?t.urls:t.url?[t.url]:[];if(!n.length||!t.token)throw Error(`Pairing code is missing URL or token`);if(this.savePcLink({urls:n,activeIdx:0,token:t.token}),o(`🔗 Connecting to your PC 24/7 Bot...`),await this.fetchServerBot(),this.srvSupported){let e=this.pcLink?D(this.pcLink.urls[this.pcLink.activeIdx]):`PC`;o(`🟢 Linked via ${e}!`),this.fetchServerJournal(),this.fetchServerBacktest()}this.render()}catch(e){o(`Pairing error: ${e.message}`)}});let c=this.body.querySelector(`#pc-add-route-btn`),l=this.body.querySelector(`#pc-add-route`);c&&l&&this.pcLink&&(c.onclick=async()=>{let e=l.value.trim();e&&(/^https?:\/\//i.test(e)||(e=`http://${e}`),!/:\d+$/.test(e)&&!e.startsWith(`https://`)&&(e=`${e}:8765`),this.savePcLink({urls:[...this.pcLink.urls,e],activeIdx:this.pcLink.activeIdx,token:this.pcLink.token}),o(`✅ Added ${D(e)} route (${e.replace(/^https?:\/\//i,``)})!`),await this.fetchServerBot(),this.render())});let u=this.body.querySelector(`#pc-retry`);u&&(u.onclick=async()=>{this.pcLinkErr=``,this.lastWifiProbeMs=0,await this.fetchServerBot(),this.render()});let d=this.body.querySelector(`#pc-unpair`);d&&(d.onclick=()=>{this.savePcLink(null),this.srvSupported=!1,this.srvState=null,this.srvJournalEntries=[],o(`Disconnected from PC 24/7 Bot.`),this.render()})}renderDailySummaryCard(){if(!this.srvSupported||!this.srvState)return``;let e=String(this.srvState.dayUtc||``),t=Array.isArray(this.srvState.dailySummaryDays)&&this.srvState.dailySummaryDays.length?this.srvState.dailySummaryDays:e?[e]:[],n=this.dailySummaryDay&&t.includes(this.dailySummaryDay)?this.dailySummaryDay:e,r=!n||n===e,i=r?this.srvState.dailySummary:this.dailySummaryCache[n]||null;if(!i&&!this.dailySummaryLoading)return``;let a=t.map(t=>`<option value="${this.esc(t)}"${t===n?` selected`:``}>${t===e?`Today (${this.esc(t)} · Live)`:this.esc(t)}</option>`).join(``);if(this.dailySummaryLoading||!i)return`
        <details id="ab-daily-summary-drawer" class="lux-adv" style="margin-top:10px"${this.dailySummaryOpen?` open`:``}>
          <summary><span>📋 Daily Auto-Trade Summary</span><small>Loading ${this.esc(n)}…</small></summary>
          <div class="lux-adv-body" style="padding-top:10px"><div class="muted" style="font-size:11px">Loading archived daily summary…</div></div>
        </details>`;let o=i.marketContext||{},s=i.counts||{},c=Array.isArray(i.verdict)?i.verdict:[],l=Array.isArray(i.signalBlockers)?i.signalBlockers:[],u=Array.isArray(i.executionBlockers)?i.executionBlockers:[],d=Array.isArray(i.tradesTaken)?i.tradesTaken:[],f=Array.isArray(i.skippedSetups)?i.skippedSetups:[],p=i.byBot||{},m=String(o.btcDominant||`PENDING`),h=m===`BULL`?`#34d399`:m===`BEAR`?`#f43f5e`:`#94a3b8`,_=o.regimePct||{},v=Number(_.TREND_BULL||0)+Number(_.TREND_BEAR||0),y=Number(_.CHOP_SHOCK||0)+Number(_.TRANSITION||0),b=c.map(e=>`<div style="font-size:11.5px;line-height:1.45;color:rgba(241,245,249,0.92);margin-top:4px">• ${this.esc(e)}</div>`).join(``),x=g.map(e=>{let t=p[e];if(!t)return``;let n=Number(t.pnlUsd||0),r=n>0?`#34d399`:n<0?`#f43f5e`:`#94a3b8`;return`
        <div style="${t.enabled?``:`opacity:0.48;`}padding:6px 8px;border-radius:7px;background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07)">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px">
            <b>${this.esc(t.icon||``)} ${this.esc(t.shortName||e)}</b>
            <span style="color:${r};font-weight:700">${n>=0?`+`:``}$${n.toFixed(2)}</span>
          </div>
          <div class="muted" style="font-size:10px;margin-top:3px">
            <b>${Number(t.tradesTaken||0)}</b> taken · <b>${Number(t.setupsPassed||0)}</b> passed${Number(t.tradesSkipped||0)>0?` · <span style="color:#fb923c">${Number(t.tradesSkipped)} blocked</span>`:``}
          </div>
          <div class="muted" style="font-size:10px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${this.esc(String(t.topBlockerLabel||``))}">
            Top filter: ${this.esc(String(t.topBlockerLabel||`None`))}
          </div>
        </div>`}).join(``),S=d.length?d.slice(0,10).map(e=>{let t=e.side===`LONG`?`#34d399`:`#f43f5e`,n=e.status===`CLOSED`,r=Number(e.pnlUsd||0),i=n?`<b style="color:${r>=0?`#34d399`:`#f43f5e`}">${r>=0?`+`:``}$${r.toFixed(2)}</b> <small class="muted">(${this.esc(String(e.exitReason||`Closed`))})</small>`:`<span style="color:#e5c158;font-weight:700">OPEN</span>`,a=[];return Number(e.pyramidAdds||0)>0&&a.push(`📈 +${e.pyramidAdds} pyr`),e.tp1Skimmed&&a.push(`✂️ TP1 skim`),`
            <div style="padding:6px 8px;border-radius:6px;background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.06);margin-top:5px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px">
                <span>
                  <span class="muted">${this.esc(String(e.timeUtc||``))} UTC</span> ·
                  <b>${this.esc(String(e.traderName||e.trader||``))}</b> ·
                  <b style="color:${t}">${this.esc(String(e.grade||``))} ${this.esc(String(e.side||``))} ${this.esc(String(e.coin||``))}</b>
                  <span class="muted">@ $${Number(e.entry||0).toLocaleString(void 0,{maximumFractionDigits:4})}</span>
                </span>
                <span>${i}</span>
              </div>
              <div class="muted" style="font-size:10.5px;margin-top:2px;line-height:1.35">
                Why: ${this.esc(String(e.reasons||e.regime||`Setup passed`))}${a.length?` · <span style="color:#7dd3fc">${a.join(` · `)}</span>`:``}
              </div>
            </div>`}).join(``):`<div class="muted" style="font-size:11px;padding:6px 2px">No trades executed ${r?`yet today`:`on this day`}.</div>`,C=l.length?Math.max(...l.map(e=>Number(e.count||0)),1):1,w=l.length?l.slice(0,6).map(e=>{let t=Math.max(4,Math.round(Number(e.count||0)/C*100)),n=e.key===`no_trigger`?`rgba(148,163,184,0.45)`:e.key===`btc_macro`||e.key===`htf_mismatch`?`rgba(244,63,94,0.65)`:`rgba(229,193,88,0.65)`;return`
            <div style="margin-top:5px">
              <div style="display:flex;justify-content:space-between;font-size:10.5px">
                <span>${this.esc(String(e.label||e.key))}</span>
                <span class="muted"><b>${Number(e.count||0)}</b> (${Number(e.pct||0)}%)</span>
              </div>
              <div style="height:4px;border-radius:3px;background:rgba(255,255,255,0.06);overflow:hidden;margin-top:2px">
                <div style="width:${t}%;height:100%;background:${n}"></div>
              </div>
            </div>`}).join(``):`<div class="muted" style="font-size:11px;padding:4px 0">No closed-bar rejections recorded yet.</div>`,T=u.length?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px">
          ${u.map(e=>`<span style="padding:2px 7px;border-radius:5px;background:rgba(251,146,60,0.14);border:1px solid rgba(251,146,60,0.35);color:#fdba74;font-size:10.5px"><b>${Number(e.count||0)}×</b> ${this.esc(String(e.label||e.key))}</span>`).join(``)}
         </div>`:``,E=f.length?f.slice(0,8).map(e=>`
          <div style="font-size:10.5px;padding:4px 6px;border-radius:5px;background:rgba(251,146,60,0.06);border:1px solid rgba(251,146,60,0.16);margin-top:4px;line-height:1.35">
            <span class="muted">${this.esc(String(e.timeUtc||``))} UTC</span> ·
            <b>[${this.esc(String(e.traderName||e.trader||``))}] ${this.esc(String(e.grade||``))} ${this.esc(String(e.side||``))} ${this.esc(String(e.coin||``))}</b>
            <span class="muted">(score ${Number(e.score||0)})</span> —
            <span style="color:#fdba74">${this.esc(String(e.detail||e.bucketLabel||`Blocked`))}</span>
          </div>`).join(``):``,D=Number(s.realizedPnlUsd||0),O=`${Number(s.tradesTaken||0)} trade${Number(s.tradesTaken||0)===1?``:`s`} · ${D>=0?`+`:``}$${D.toFixed(2)}`;return`
      <details id="ab-daily-summary-drawer" class="lux-adv" style="margin-top:10px;border-color:rgba(212,175,55,0.38)"${this.dailySummaryOpen?` open`:``}>
        <summary>
          <span>📋 Daily Auto-Trade Summary</span>
          <small style="color:${D>=0?`#34d399`:`#f43f5e`}">${this.esc(O)}</small>
        </summary>
        <div class="lux-adv-body" style="padding-top:10px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <div style="font-size:12px;font-weight:700;color:#f5d76e">${this.esc(String(i.headline||``))}</div>
            ${t.length>1?`<select id="ab-daily-day" style="font-size:11px;padding:3px 7px;border-radius:6px;background:rgba(15,23,42,0.85);color:#e2e8f0;border:1px solid rgba(255,255,255,0.14)">${a}</select>`:`<span class="muted" style="font-size:10.5px">${this.esc(n)} UTC</span>`}
          </div>

          <div style="padding:8px 10px;border-radius:8px;background:rgba(212,175,55,0.07);border:1px solid rgba(212,175,55,0.22)">
            ${b}
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;font-size:10.5px">
            <span style="padding:2px 7px;border-radius:5px;background:${h}20;color:${h};font-weight:700">BTC ${this.esc(m)} (▲${Number(o.btcBullPct||0)}% / ▼${Number(o.btcBearPct||0)}%)</span>
            <span style="padding:2px 7px;border-radius:5px;background:rgba(255,255,255,0.05)" class="muted">Avg ER <b>${Number(o.avgEr||0).toFixed(2)}</b> · ADX <b>${Number(o.avgAdx||0).toFixed(0)}</b></span>
            <span style="padding:2px 7px;border-radius:5px;background:rgba(255,255,255,0.05)" class="muted">Watchlist: <b>${v}%</b> trend · <b>${Number(_.RANGE||0)}%</b> range · <b>${y}%</b> chop</span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px">
            ${x}
          </div>

          <div style="margin-top:10px">
            <div style="font-size:11px;font-weight:700;color:#e2e8f0">✅ Trades Taken (${Number(s.tradesTaken||0)}) — Why Entered</div>
            ${S}
          </div>

          <div style="margin-top:10px">
            <div style="font-size:11px;font-weight:700;color:#e2e8f0">🛡️ Why Other Trades Were Not Taken (${Number(o.barsEvaluated||0)} closed bot-coin bars)</div>
            ${w}
            ${u.length?`<div style="font-size:10.5px;font-weight:700;color:#fdba74;margin-top:8px">Passed Strategy Filters, Blocked by Execution / Portfolio Guards (${Number(s.tradesSkipped||0)})</div>${T}${E}`:``}
          </div>
        </div>
      </details>`}bindDailySummaryCard(){let e=this.body?.querySelector(`#ab-daily-summary-drawer`);e&&(e.ontoggle=()=>{this.dailySummaryOpen=e.open});let t=this.body?.querySelector(`#ab-daily-day`);t&&(t.onchange=()=>{let e=t.value;this.dailySummaryDay=e;let n=String(this.srvState?.dayUtc||``);e&&e!==n&&!this.dailySummaryCache[e]?this.fetchDailySummaryDay(e):this.render()})}renderServerBotCard(){if(!this.srvSupported||!this.srvState)return``;let e=this.srvState.config||{},t=this.srvState.coinbaseEnabled!==!1&&e.coinbaseEnabled!==!1,n=t&&!!this.srvState.running,r=`
      <div class="lux-card" style="margin-top:10px;border-color:${t?`rgba(56,189,248,0.35)`:`rgba(244,63,94,0.4)`}">
        <div class="lux-card-head" style="align-items:center">
          <div>
            <b>Broker: Coinbase Perpetuals</b>
            <span class="lux-bucket-tag" style="margin-left:6px;${t?`color:#34d399;border-color:rgba(52,211,153,0.4)`:`color:#f43f5e;border-color:rgba(244,63,94,0.4)`}">${t?`COINBASE ENABLED`:`COINBASE DISABLED`}</span>
          </div>
          <label class="lux-switch" title="${t?`Disable Coinbase completely (stops scanner, execution, Guard & Coinbase-only presets)`:`Re-enable Coinbase Broker & Coinbase-only presets`}">
            <input type="checkbox" id="srv-cb-enabled"${t?` checked`:``} />
            <span></span>
          </label>
        </div>
        <div class="muted" style="font-size:11px;margin-top:4px;line-height:1.4">
          ${t?`Coinbase-only setup active. Turn this switch <b>OFF</b> anytime to completely disable Coinbase scanning, order execution, Auto-Pilot Guard &amp; Coinbase presets when switching to another broker.`:`<b>Coinbase is completely disabled.</b> Coinbase 24/7 scanning, live order execution, Auto-Pilot Guard, and all Coinbase-only coin presets are turned OFF. Flip ON above to re-enable Coinbase, or plug in a new broker later.`}
        </div>
      </div>`;if(!t)return r;let i=[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`],a=Array.isArray(e.watchlist)&&e.watchlist.length?e.watchlist:i,o=new Set(a),s=Array.isArray(this.srvState.availableProducts)&&this.srvState.availableProducts.length?this.srvState.availableProducts:i.map(e=>({productId:e,coin:this.baseCoin(e),maxLeverage:25,bucket:`CRYPTO`})),c=new Map;for(let e of s)c.set(e.productId,e);for(let e of a)c.has(e)||c.set(e,{productId:e,coin:this.baseCoin(e),maxLeverage:20,bucket:`CRYPTO`});let l=Array.from(c.values()).sort((e,t)=>+!o.has(e.productId)-!o.has(t.productId)||e.coin.localeCompare(t.coin)),u=Array.isArray(this.srvState.scans)?this.srvState.scans:[],d=new Map(u.map(e=>[String(e.symbol),e])),f=this.coinSearch.trim().toUpperCase(),p=l.filter(e=>!(this.coinFilter===`on`&&!o.has(e.productId)||this.coinFilter===`crypto`&&e.bucket!==`CRYPTO`||this.coinFilter===`macro`&&e.bucket===`CRYPTO`||f&&!e.coin.toUpperCase().includes(f)&&!e.productId.toUpperCase().includes(f))),m=e=>e>0?`<span class="up">▲</span>`:e<0?`<span class="down">▼</span>`:`<span class="muted">•</span>`,h=p.length?p.map(e=>{let t=o.has(e.productId),n=d.get(e.productId),r=t?`<span class="muted">Queued for scan</span>`:`<span class="muted">Paused</span>`;if(t&&n){let e=n.regime===`TREND_BULL`?`#34d399`:n.regime===`TREND_BEAR`?`#f43f5e`:n.regime===`RANGE`?`#e5c158`:n.regime===`TRANSITION`?`#fb923c`:`#94a3b8`,t=n.htf?` <span class="muted">1h</span>${m(Number(n.htf[`1h`]))}<span class="muted">4h</span>${m(Number(n.htf[`4h`]))}`:``,i=Number.isFinite(Number(n.er))&&Number(n.er)>0?` <span class="muted">ER</span> <b>${Number(n.er).toFixed(2)}</b>`:``,a=n.grade?` · <b style="color:${n.side===`LONG`?`#34d399`:`#f43f5e`}">${n.grade} ${n.side}</b>`:``,o=!n.grade&&n.reason?` · <span class="muted">${this.esc(n.reason)}</span>`:``;r=`<span style="color:${e}">${String(n.regime||``).replace(`_`,` `)}</span> <span class="muted">ADX ${n.adx}</span>${i}${t}${a}${o}`}let i=e.bucket===`CRYPTO`?``:` <span class="lux-bucket-tag">${this.esc(e.bucket)}</span>`;return`
            <div class="lux-coin-row${t?` is-on`:``}">
              <div class="lux-coin-info">
                <div class="lux-coin-top">
                  <b>${this.esc(e.coin)}</b>
                  <small class="muted">${e.maxLeverage}×${i}</small>
                </div>
                <div class="lux-coin-sub">${r}</div>
              </div>
              <label class="lux-switch" title="Turn ${this.esc(e.coin)} ${t?`OFF`:`ON`}">
                <input type="checkbox" class="srv-coin-tog" data-pid="${this.esc(e.productId)}"${t?` checked`:``} />
                <span></span>
              </label>
            </div>`}).join(``):`<div class="muted" style="font-size:11px;padding:8px;text-align:center">No coins match "${this.esc(this.coinSearch)}".</div>`,g=Array.isArray(this.srvState.log)?this.srvState.log.slice(0,5):[],_=g.length?`<div class="lux-mini-log">${g.map(e=>`<div>${this.esc(e)}</div>`).join(``)}</div>`:``,v=this.srvState.btcMacro||{},y=String(v.label||``),b=y===`BULL`?`#34d399`:y===`BEAR`?`#f43f5e`:`#94a3b8`,x=this.srvState.gateFunnel||{},S=Number(this.srvState.weeklyPnlUsd||0),C=!!this.srvState.weeklyThrottled,w=!!this.srvState.dailyPaused,T=!!this.srvState.nativeAndroid,E=y||Number(x.scanned||0)>0||C||w?`<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0;padding:5px 7px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);font-size:10.5px">
          ${T?`<span style="padding:1px 6px;border-radius:4px;background:rgba(56,189,248,0.16);color:#7dd3fc;font-weight:700">📱 Android 24/7 Native</span>`:``}
          ${y?`<span style="padding:1px 6px;border-radius:4px;background:${b}22;color:${b};font-weight:700">BTC ${this.esc(y)} ${Number(v.ret4h||0)>=0?`+`:``}${Number(v.ret4h||0).toFixed(1)}%</span>`:``}
          ${Number(x.scanned||0)>0?`<span class="muted">Funnel: <b>${x.scanned}</b> scan → <b>${x.trend||0}</b> trend → <b>${x.erOk||0}</b> ER → <b>${x.trigger||0}</b> trig → <b class="up">${x.passed||0}</b> pass</span>`:``}
          <span class="muted">7d: <b class="${S>=0?`up`:`down`}">${S>=0?`+`:``}$${S.toFixed(2)}</b>${C?` <span style="color:#fb923c">(0.5× Throttle)</span>`:``}</span>
          ${w?`<span style="color:#fb923c;font-weight:700">⏸ Auto-resumes UTC 00:00</span>`:``}
        </div>`:``;return`
      ${r}
      <div class="lux-card" style="margin-top:10px;border-color:${n?`rgba(212,175,55,0.45)`:``}">
        <div class="lux-card-head">
          <span>24/7 Coinbase Coin Switchboard <small class="muted">(${T?`Android Native`:`Coinbase Only`} · ${a.length} / ${l.length} ON)</small></span>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button type="button" class="btn small srv-wl-preset" data-preset="aiRecommended" style="border-color:rgba(212,175,55,0.65);color:#f5d76e" title="Coinbase-only preset: Backtested lowest-drawdown 30 Coinbase USDC perpetuals (excludes high-dip & choppy coins)">★ AI Recommended Coin Setup (Coinbase)</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="top12" title="Coinbase only: BTC, ETH, SOL, XRP, LTC, LINK, TAO, QNT, BCH, HYPE, GOLD, SILVER">Top 12</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="metals" title="Coinbase only: Gold, Silver, PAXG, Oil + BTC/ETH">Metals+</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="majors" title="Coinbase only: Top 25 liquid Coinbase perps">Top 25</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="all" title="Coinbase only: Turn ALL available Coinbase perps ON">All ON</button>
          </div>
        </div>
        ${E}
        ${this.srvState.thought?`<div class="lux-thought"><b>🧠 Thought:</b> ${this.esc(String(this.srvState.thought))}</div>`:``}
        <div class="lux-coin-tools">
          <input id="srv-coin-search" type="search" value="${this.esc(this.coinSearch)}" placeholder="Search coin (BTC, SOL, GOLD, TAO...)" autocomplete="off" />
          <div class="lux-coin-tabs">
            <button type="button" class="srv-cfilt${this.coinFilter===`all`?` active`:``}" data-cf="all">All (${l.length})</button>
            <button type="button" class="srv-cfilt${this.coinFilter===`on`?` active`:``}" data-cf="on">ON (${a.length})</button>
            <button type="button" class="srv-cfilt${this.coinFilter===`crypto`?` active`:``}" data-cf="crypto">Crypto</button>
            <button type="button" class="srv-cfilt${this.coinFilter===`macro`?` active`:``}" data-cf="macro">Metals/Macro</button>
          </div>
        </div>
        <div class="lux-coin-list">${h}</div>
        ${_}
      </div>`}bindServerBotCard(e){if(!this.srvSupported||!this.srvState)return;let t=this.srvState.config||{},n=this.body.querySelector(`#srv-cb-enabled`);n&&(n.onchange=()=>{let e=n.checked;this.pushServerBot({coinbaseEnabled:e,broker:e?`coinbase`:`none`,enabled:!1}),o(e?`Coinbase Broker enabled — press Start when ready.`:`Coinbase Broker completely disabled (scanner, execution & Coinbase presets OFF).`)});let r=Array.isArray(t.watchlist)?[...t.watchlist]:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`],i=n=>{e();let i=this.autoBot.cfg,a=p(i),o=i.smartAuto?`30m`:this.body.querySelector(`#srv-tf`)?.value||t.timeframe||`30m`,s=i.smartAuto?r.length>=16?3:2:Math.max(1,Math.min(5,Math.round(Number(this.body.querySelector(`#srv-maxpos`)?.value)||t.maxOpenPositions||2))),c=i.smartAuto?!0:this.body.querySelector(`#srv-corr`)?.checked??!0,l=t.dryRun!==!1;return{enabled:n,smartAuto:i.smartAuto,traders:v(i.traders),dryRun:l,timeframe:o,watchlist:r.length?r:[`BTC_USDC-PERPETUAL`],correlationGuard:c,maxOpenPositions:s,brain:a.brain,direction:a.direction,sizingMode:a.sizingMode,riskUsd:a.riskUsd,marginUsd:a.marginUsd,maxLeverage:a.maxLeverage,minRr:a.minRr,minGrade:a.minGrade,antiChase:a.antiChase,fundingFilter:a.fundingFilter,sessionOnly:a.sessionOnly,skipWeekends:a.skipWeekends,maxDailyLossUsd:a.maxDailyLossUsd,dailyProfitLockUsd:a.dailyProfitLockUsd,maxTradesPerDay:a.maxTradesPerDay,cooldownMins:a.cooldownMins,maxConsecLosses:a.maxConsecLosses}};for(let e of this.body.querySelectorAll(`.srv-coin-tog`))e.onchange=()=>{let t=e.dataset.pid;if(e.checked)r.includes(t)||(r=[...r,t]);else{if(r.length<=1){e.checked=!0;return}r=r.filter(e=>e!==t)}this.pushServerBot(i(!!this.srvState?.running))};let a=this.body.querySelector(`#srv-coin-search`);a&&(a.oninput=()=>{let e=a.selectionStart??a.value.length;this.coinSearch=a.value,this.render();let t=this.body?.querySelector(`#srv-coin-search`);t&&(t.focus(),t.setSelectionRange(e,e))});for(let e of this.body.querySelectorAll(`.srv-cfilt`))e.onclick=()=>{let t=e.dataset.cf;(t===`all`||t===`on`||t===`crypto`||t===`macro`)&&(this.coinFilter=t,this.render())};let s=Array.isArray(this.srvState?.availableProducts)?this.srvState.availableProducts.map(e=>String(e.productId)).filter(Boolean):[],c={aiRecommended:`BTC_USDC-PERPETUAL.ETH_USDC-PERPETUAL.SOL_USDC-PERPETUAL.BCH_USDC-PERPETUAL.XRP_USDC-PERPETUAL.LINK_USDC-PERPETUAL.AVAX_USDC-PERPETUAL.DOGE_USDC-PERPETUAL.BNB_USDC-PERPETUAL.COMP_USDC-PERPETUAL.1000SHIB_USDC-PERPETUAL.DOT_USDC-PERPETUAL.OP_USDC-PERPETUAL.RUNE_USDC-PERPETUAL.ZEC_USDC-PERPETUAL.QNT_USDC-PERPETUAL.ENA_USDC-PERPETUAL.PENDLE_USDC-PERPETUAL.ALGO_USDC-PERPETUAL.UNI_USDC-PERPETUAL.HBAR_USDC-PERPETUAL.CRV_USDC-PERPETUAL.AAVE_USDC-PERPETUAL.RENDER_USDC-PERPETUAL.DASH_USDC-PERPETUAL.ARB_USDC-PERPETUAL.LDO_USDC-PERPETUAL.STRK_USDC-PERPETUAL.WLD_USDC-PERPETUAL.EIGEN_USDC-PERPETUAL`.split(`.`),top12:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`],metals:[`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`,`PAXG_USDC-PERPETUAL`,`WTIOIL_USDC-PERPETUAL`,`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`QQQ_USDC-PERPETUAL`,`SPY_USDC-PERPETUAL`],majors:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`,`PAXG_USDC-PERPETUAL`,`BNB_USDC-PERPETUAL`,`DOGE_USDC-PERPETUAL`,`ADA_USDC-PERPETUAL`,`AVAX_USDC-PERPETUAL`,`SUI_USDC-PERPETUAL`,`AAVE_USDC-PERPETUAL`,`DOT_USDC-PERPETUAL`,`NEAR_USDC-PERPETUAL`,`UNI_USDC-PERPETUAL`,`ARB_USDC-PERPETUAL`,`RENDER_USDC-PERPETUAL`,`ONDO_USDC-PERPETUAL`],all:s.length?s:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`]};for(let e of this.body.querySelectorAll(`.srv-wl-preset`))e.onclick=()=>{let t=c[e.dataset.preset||``];t&&(r=[...t],this.pushServerBot(i(!!this.srvState?.running)))};for(let e of[`#srv-tf`,`#srv-maxpos`,`#srv-corr`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{this.pushServerBot(i(!!this.srvState?.running))})}let l=this.body.querySelector(`#srv-toggle`);l&&(l.onclick=()=>{let e=!!this.srvState?.running,n=t.dryRun!==!1;(e||n||confirm(`Start 24/7 Smart Scanner with REAL Coinbase money (runs even when browser is closed)?`))&&this.pushServerBot(i(!e))})}renderWhales(){let e=this.whaleLines.length?`<button id="wh-clear" class="btn small danger">Clear Lines</button>`:``,t=``;t=this.whalesLoading?`<div class="bw-empty">Scanning top profitable Hyperliquid traders live...</div>`:this.whalesErr?`<div class="cb-msg err">${this.esc(this.whalesErr)}</div>`:this.whales.length?this.whales.map((e,t)=>{let n=e.side===`LONG`?`up`:`down`,r=e.uPnl>=0?`up`:`down`;return`<div class="wh-card">
          <div class="wh-top">
            <div><b>${this.esc(e.trader)}</b> <span class="muted">30d +$${(e.monthPnl/1e3).toFixed(0)}k</span></div>
            <span class="mr-sig ${n}">${e.coin} ${e.side} ${e.leverage}x</span>
          </div>
          <div class="wh-grid">
            <span>Entry <b>$${e.entryPx.toLocaleString(void 0,{maximumFractionDigits:2})}</b></span>
            <span>Size <b>$${(e.posUsd/1e3).toFixed(0)}k</b></span>
            <span>Liq <b>${e.liqPx>0?`$${e.liqPx.toLocaleString(void 0,{maximumFractionDigits:1})}`:`–`}</b></span>
            <span>PnL <b class="${r}">${e.uPnl>=0?`+`:``}$${(e.uPnl/1e3).toFixed(1)}k</b></span>
          </div>
          <div class="wh-acts">
            <button class="btn small wh-plot" data-i="${t}">&#128205; Plot on Chart</button>
            <button class="btn small primary wh-mirror" data-i="${t}">&#9889; Mirror on Coinbase</button>
          </div>
        </div>`}).join(``):`<div class="bw-empty">No open whale positions found right now. Tap Refresh.</div>`,this.body.innerHTML=`
      <div class="bw-bar">
        <span class="muted">Live open positions of top profitable Hyperliquid traders</span>
        <div style="display:flex;gap:6px">
          ${e}
          <button id="wh-ref" class="btn small">&#8635; Refresh</button>
        </div>
      </div>
      <div class="wh-list">${t}</div>
    `,this.body.querySelector(`#wh-ref`).onclick=()=>this.loadWhales();let n=this.body.querySelector(`#wh-clear`);n&&(n.onclick=()=>{this.clearWhaleLines(),this.render()});for(let e of this.body.querySelectorAll(`.wh-plot`))e.onclick=()=>{this.plotWhale(this.whales[Number(e.dataset.i)]),this.render()};for(let e of this.body.querySelectorAll(`.wh-mirror`))e.onclick=()=>{let t=this.whales[Number(e.dataset.i)];this.close(),this.onMirror(t.side===`LONG`?`BUY`:`SELL`,Math.min(50,t.leverage),t.coin)}}renderGrid(){let e=this.grid,t=this.lastPrice||5e4,n=e.lower>0?e.lower:Number((t*.98).toFixed(1)),r=e.upper>0?e.upper:Number((t*1.02).toFixed(1));this.body.innerHTML=`
      <div class="cb-sec-badge">${e.running?`&#128994; Grid Bot RUNNING (${e.liveMode?`LIVE COINBASE`:`Paper Mode`})`:`Grid Trading Bot — Range Profit Harvester`}</div>
      ${e.running?`<div class="cb-bal" style="margin-bottom:8px">
        <span>Fills <b>${e.fills}</b></span>
        <span>Est. Grid Profit <b class="${e.realizedUsd>=0?`up`:`down`}">${e.realizedUsd>=0?`+`:`-`}$${Math.abs(e.realizedUsd).toFixed(2)}</b></span>
      </div>`:``}
      <div class="cb-trail-grid">
        <label class="cb-field"><span>Lower Range ($)</span><input id="gr-lo" type="number" step="any" value="${n}" /></label>
        <label class="cb-field"><span>Upper Range ($)</span><input id="gr-hi" type="number" step="any" value="${r}" /></label>
        <label class="cb-field"><span>Grid Levels</span><input id="gr-n" type="number" min="3" max="40" value="${e.grids}" /></label>
        <label class="cb-field"><span>Total Margin ($)</span><input id="gr-bud" type="number" min="5" step="any" value="${e.budgetUsd}" /></label>
        <label class="cb-field"><span>Leverage (x)</span><input id="gr-lev" type="number" min="1" max="50" value="${e.leverage}" /></label>
        <label class="cb-field"><span>Range-Break SL (%)</span><input id="gr-sl" type="number" min="0" step="0.1" value="${e.stopOutPct}" /></label>
      </div>
      <div class="cb-chips" style="margin-bottom:8px">
        <button id="gr-auto1" class="btn small">Auto &plusmn;1%</button>
        <button id="gr-auto2" class="btn small">Auto &plusmn;2%</button>
        <button id="gr-auto5" class="btn small">Auto &plusmn;5%</button>
      </div>
      <label class="cb-subcheck"><input id="gr-live" type="checkbox"${e.liveMode?` checked`:``} /> <span>Execute LIVE orders on Coinbase (uncheck = safe Paper Mode)</span></label>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button id="gr-toggle" class="btn ${e.running?`danger`:`primary`} cb-full">${e.running?`Stop Grid Bot`:`Start Grid Bot`}</button>
      </div>
      <div class="cb-trail-note" style="margin-top:8px">Best in sideways/ranging markets. Automatically plots all buy/sell grid levels on the chart and stops if price breaks past Range-Break SL.</div>
    `;let i=this.body.querySelector(`#gr-lo`),a=this.body.querySelector(`#gr-hi`),s=e=>{this.lastPrice<=0||(i.value=(this.lastPrice*(1-e)).toFixed(1),a.value=(this.lastPrice*(1+e)).toFixed(1))};this.body.querySelector(`#gr-auto1`).onclick=()=>s(.01),this.body.querySelector(`#gr-auto2`).onclick=()=>s(.02),this.body.querySelector(`#gr-auto5`).onclick=()=>s(.05),this.body.querySelector(`#gr-toggle`).onclick=async()=>{if(e.running){let t=e.liveMode;e.running=!1,this.clearGridLines(),t&&!(this.autoBot.running&&this.autoBot.cfg.liveMode)&&this.browserLock(!1),this.render();return}let t=Number(i.value),n=Number(a.value),r=Math.max(3,Math.min(40,Math.round(Number(this.body.querySelector(`#gr-n`).value)||10))),s=Math.max(1,Number(this.body.querySelector(`#gr-bud`).value)||100),c=Math.max(1,Math.min(50,Math.round(Number(this.body.querySelector(`#gr-lev`).value)||10))),l=Number(this.body.querySelector(`#gr-sl`).value),u=Number.isFinite(l)?Math.max(0,l):1.5,d=this.body.querySelector(`#gr-live`).checked;if(!(n>t)){o(`Upper range must be higher than Lower range`);return}if(d){let e=this.getActiveCbProduct();if(e&&this.baseCoin(e)!==this.baseCoin(this.symbol)){alert(`Selected Coinbase product (${e}) does not match current chart (${this.symbol}). Switch product in 🔒 Trade first.`);return}if(this.autoBot.running&&this.autoBot.cfg.liveMode){alert(`Quant Auto-Trader is already trading REAL money — stop it first before starting a Live Grid Bot.`);return}if(!confirm(`Start LIVE Coinbase Grid Bot ($${s} margin @ ${c}x, ${r} levels)?`))return;let t=await this.browserLock(!0);if(!t.ok){alert(t.error||`Another bot is already trading this account with real money.`);return}this.lastLockBeatMs=Date.now()}let f=[];for(let e=0;e<=r;e++)f.push(t+(n-t)*e/r);this.gridSymbol=this.symbol,this.gridLastSide=``,this.grid={running:!0,liveMode:d,lower:t,upper:n,grids:r,budgetUsd:s,leverage:c,stopOutPct:u,levels:f,lastIdx:-1,fills:0,realizedUsd:0,lastPrice:this.lastPrice},this.drawGridLines(),o(`Grid Bot started (${d?`LIVE`:`Paper`} · ${r} levels)`),this.render()}}renderStatsTable(e,t,n){if(!t)return``;let r=n?n.filter(e=>t[e]):Object.keys(t);if(!r.length)return``;let i=r.map(e=>{let n=t[e],r=Number(n.netUsd||0),i=Number(n.avgR||0),a=r>=0?`up`:`down`,o=i>=0?`up`:`down`,s=Number(n.profitFactor||0),c=s>=99?`∞`:s.toFixed(2);return`<tr style="border-top:1px solid rgba(255,255,255,0.06)">
        <td style="padding:3px 4px"><b>${this.esc(e.replace(`_`,` `))}</b></td>
        <td style="padding:3px 4px;text-align:right">${n.trades}</td>
        <td style="padding:3px 4px;text-align:right">${Number(n.winRate||0).toFixed(0)}%</td>
        <td style="padding:3px 4px;text-align:right" class="${o}">${i>=0?`+`:``}${i.toFixed(2)}R</td>
        <td style="padding:3px 4px;text-align:right">${c}</td>
        <td style="padding:3px 4px;text-align:right" class="${a}"><b>${r>=0?`+`:``}$${r.toFixed(2)}</b></td>
      </tr>`}).join(``);return`<div style="margin-top:8px">
      <div style="font-size:10.5px;font-weight:700;color:#93c5fd;margin-bottom:3px">${this.esc(e)}</div>
      <table style="width:100%;border-collapse:collapse;font-size:10.5px">
        <thead><tr class="muted" style="text-align:right">
          <th style="text-align:left;padding:2px 4px">Group</th>
          <th style="padding:2px 4px">Trades</th>
          <th style="padding:2px 4px">Win%</th>
          <th style="padding:2px 4px">Avg R</th>
          <th style="padding:2px 4px">PF</th>
          <th style="padding:2px 4px">Net $</th>
        </tr></thead>
        <tbody>${i}</tbody>
      </table>
    </div>`}renderServerBacktestCard(){if(!this.srvSupported||this.isNativeAndroidBot())return`<div style="padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px dashed rgba(255,255,255,0.12);font-size:11px;margin-bottom:10px" class="muted">
        &#128421; <b>30–180 Day Multi-Coin Portfolio Backtest</b> (exact live 1h/4h HTF + 8h funding + maker/taker slippage + 4-fold walk-forward + Monte Carlo) is available when running <code>Start.bat</code> on PC or paired via PC Link. Below is the instant chart backtester:
      </div>`;let e=this.srvBtState,t=!!e?.running,n=Math.round(Number(e?.progress||0)*100),r=e?.result,i=Array.isArray(this.srvState?.config?.watchlist)&&this.srvState.config.watchlist.length?this.srvState.config.watchlist.map(e=>this.baseCoin(e)):[`BTC`,`ETH`,`SOL`,`TAO`,`BCH`],a=``;if(t)a=`
        <div style="margin-top:8px">
          <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px">
            <span>${this.esc(String(e?.message||`Running...`))}</span>
            <b>${n}%</b>
          </div>
          <div style="height:6px;border-radius:4px;background:rgba(255,255,255,0.08);overflow:hidden">
            <div style="height:100%;width:${n}%;background:#38bdf8;transition:width .3s"></div>
          </div>
        </div>`;else if(e?.message&&String(e.message).startsWith(`Backtest failed`))a=`<div class="cb-msg err" style="margin-top:8px">${this.esc(String(e.message))}</div>`;else if(r?.summary){let e=r.summary,t=e.recommendation,n=t?`#2ee59d`:`#fb923c`,i=t?`rgba(46,229,157,0.10)`:`rgba(251,146,60,0.10)`,o=e.asConfigured?.full||{},s=e.asConfigured?.inSample||{},c=e.asConfigured?.outOfSample||{},l=e.portfolio?.full||null,u=e.portfolio?.outOfSample||null,d=r.finishedAt?new Date(r.finishedAt*1e3).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`}):``,f=(Array.isArray(e.gradeCheck)?e.gradeCheck:[]).map(e=>{let t=e.inSample||{},n=e.outOfSample||{},r=t.trades>=8&&n.trades>=4&&t.avgR>0&&n.avgR>0;return`<tr style="border-top:1px solid rgba(255,255,255,0.06)">
          <td style="padding:3px 4px"><b>Min ${this.esc(e.minGrade)}</b> ${r?`✅`:`⚠️`}</td>
          <td style="padding:3px 4px;text-align:right" class="${t.avgR>=0?`up`:`down`}">${t.trades} · ${t.avgR>=0?`+`:``}${Number(t.avgR||0).toFixed(2)}R (${t.netUsd>=0?`+`:``}$${Number(t.netUsd||0).toFixed(1)})</td>
          <td style="padding:3px 4px;text-align:right" class="${n.avgR>=0?`up`:`down`}"><b>${n.trades} · ${n.avgR>=0?`+`:``}${Number(n.avgR||0).toFixed(2)}R (${n.netUsd>=0?`+`:``}$${Number(n.netUsd||0).toFixed(1)})</b></td>
        </tr>`}).join(``),p=Array.isArray(e.portfolio?.folds)?e.portfolio.folds:Array.isArray(e.portfolio?.rollingFolds)?e.portfolio.rollingFolds:[],m=e.portfolio?.monteCarlo||e.monteCarlo||null,h=Number(m?.pProfit??m?.pProfitPct??0),g=Number(m?.p95MaxDdUsd??m?.p95DdUsd??0),_=Array.isArray(e.portfolio?.equityCurve)?e.portfolio.equityCurve:Array.isArray(r.equityCurve)?r.equityCurve:[],v=e.bySide||e.portfolio?.bySide||null,y=p.length?`<div style="margin-top:8px">
            <div style="font-size:10.5px;font-weight:700;color:#93c5fd;margin-bottom:3px">4-Fold Chronological Walk-Forward (${p.filter(e=>Number(e.totalR||e.netUsd||0)>0).length}/${p.length} Positive Folds)</div>
            <div style="display:grid;grid-template-columns:repeat(${Math.min(4,p.length)},1fr);gap:4px">
              ${p.map((e,t)=>{let n=Number(e.netUsd||0)>=0?`#34d399`:`#f43f5e`;return`<div style="padding:4px 5px;border-radius:6px;background:${n}14;border:1px solid ${n}44;font-size:10px;text-align:center">
                  <div class="muted">Fold ${t+1} (${e.trades||0})</div>
                  <b style="color:${n}">${Number(e.netUsd||0)>=0?`+`:``}$${Number(e.netUsd||0).toFixed(1)}</b>
                  <div class="muted">${Number(e.totalR||0)>=0?`+`:``}${Number(e.totalR||0).toFixed(1)}R · ${Number(e.winRate||0).toFixed(0)}%</div>
                </div>`}).join(``)}
            </div>
          </div>`:``,b=l||o,x=_.length>=2?this.renderSvgEquity(_,64):``;a=`
        <div style="margin-top:8px;padding:7px 9px;border-radius:7px;background:${i};border:1px solid ${n}55;font-size:11px;line-height:1.4">
          <div style="color:${n};font-weight:700;margin-bottom:3px">${t?`✅ Edge Check Passed`:`⚠ Honest Check — Not Proven Yet`} <span class="muted" style="font-weight:400">(${r.days}d · ${r.timeframe} · ${(r.coins||[]).join(`, `)} · ${d})</span></div>
          <div>${this.esc(String(e.verdict||``))}</div>
          ${t?`<button id="srv-bt-apply" type="button" class="btn small primary" style="margin-top:6px">Apply Recommended Min Grade: ${this.esc(t.minGrade)}</button>`:``}
        </div>

        ${x}

        <div class="bt-grid" style="margin-top:8px">
          <div><span>Full (Min ${this.esc(String(e.minGradeUsed||`A`))})</span><b class="${o.netUsd>=0?`up`:`down`}">${o.netUsd>=0?`+`:``}$${Number(o.netUsd||0).toFixed(2)} (${o.trades||0})</b></div>
          <div><span>Win% / Avg R / PF</span><b>${Number(o.winRate||0).toFixed(0)}% · ${o.avgR>=0?`+`:``}${Number(o.avgR||0).toFixed(2)}R · PF ${Number(o.profitFactor||0).toFixed(2)}</b></div>
          <div><span>70% In-Sample</span><b class="${s.netUsd>=0?`up`:`down`}">${s.netUsd>=0?`+`:``}$${Number(s.netUsd||0).toFixed(2)} (${s.avgR>=0?`+`:``}${Number(s.avgR||0).toFixed(2)}R · ${s.trades||0})</b></div>
          <div><span>30% Unseen OOS</span><b class="${c.netUsd>=0?`up`:`down`}">${c.netUsd>=0?`+`:``}$${Number(c.netUsd||0).toFixed(2)} (${c.avgR>=0?`+`:``}${Number(c.avgR||0).toFixed(2)}R · ${c.trades||0})</b></div>
          <div><span>Sharpe / Sortino</span><b>${Number(b.sharpe||0).toFixed(2)} / ${Number(b.sortino||0).toFixed(2)}</b></div>
          <div><span>Funding / Max DD</span><b>${Number(b.fundingUsd||0)>=0?`+`:``}$${Number(b.fundingUsd||0).toFixed(2)} · <span class="down">-$${Number(b.maxDdUsd||0).toFixed(1)}</span></b></div>
          ${(()=>{let e=Math.max(1,Number(r.days||90)),t=Number(b.netUsd||0),n=Math.max(1,Number(b.trades||0)),i=t/e*30,a=t/e*365,o=t/n;return`
              <div><span>Est. Monthly / Yearly</span><b class="${i>=0?`up`:`down`}">${i>=0?`+`:``}$${i.toFixed(1)}/mo · ${a>=0?`+`:``}$${Math.abs(a)>=1e3?Math.round(a).toLocaleString():a.toFixed(0)}/yr</b></div>
              <div><span>Expectancy / Trade</span><b class="${o>=0?`up`:`down`}">${o>=0?`+`:``}$${o.toFixed(2)} (${Number(b.avgR||0)>=0?`+`:``}${Number(b.avgR||0).toFixed(2)}R)</b></div>`})()}
          ${l?`<div><span>Portfolio Sim (Sync)</span><b class="${l.netUsd>=0?`up`:`down`}">${l.netUsd>=0?`+`:``}$${Number(l.netUsd||0).toFixed(2)} (${l.trades||0} · PF ${Number(l.profitFactor||0).toFixed(2)})</b></div>`:``}
          ${Number(b.pyramidAdds||0)>0||Number(b.skimTrades||0)>0?`<div><span>📈 Pyramid / Skim</span><b style="color:#7dd3fc">${Number(b.pyramidAdds||0)} adds (${Number(b.pyramidTrades||0)} tr) · ${Number(b.skimTrades||0)} skims</b></div>`:``}
          ${m&&Number(m.runs||0)>0?`<div><span>Monte Carlo (${m.runs}×)</span><b class="${h>=80?`up`:`down`}">${h.toFixed(0)}% Profit · P95 DD -$${g.toFixed(0)}</b></div>`:u?`<div><span>Portfolio Unseen OOS</span><b class="${u.netUsd>=0?`up`:`down`}">${u.netUsd>=0?`+`:``}$${Number(u.netUsd||0).toFixed(2)} (PF ${Number(u.profitFactor||0).toFixed(2)})</b></div>`:``}
        </div>

        ${y}

        ${f?`<div style="margin-top:8px">
          <div style="font-size:10.5px;font-weight:700;color:#93c5fd;margin-bottom:3px">Walk-Forward Min-Grade Comparison (Standalone Runs)</div>
          <table style="width:100%;border-collapse:collapse;font-size:10.5px">
            <thead><tr class="muted" style="text-align:right">
              <th style="text-align:left;padding:2px 4px">Setting</th>
              <th style="padding:2px 4px">70% In-Sample</th>
              <th style="padding:2px 4px">30% Unseen OOS</th>
            </tr></thead>
            <tbody>${f}</tbody>
          </table>
        </div>`:``}

        ${this.renderStatsTable(`By Score Band (All Setups B+)`,e.byScoreBand,[`82+ (A+)`,`70-81 (A)`,`60-69 (B)`])}
        ${v?this.renderStatsTable(`By Direction (LONG vs SHORT)`,v,[`LONG`,`SHORT`]):``}
        ${this.renderStatsTable(`By Auto-Trader`,e.byTrader)}
        ${this.renderStatsTable(`By Regime (Min ${e.minGradeUsed||`A`})`,e.byRegime)}
        ${this.renderStatsTable(`By Coin (Min ${e.minGradeUsed||`A`})`,e.byCoin)}
        ${this.renderStatsTable(`By Exit Reason`,e.byExit)}

        ${r.skipped?.length?`<div class="muted" style="font-size:10px;margin-top:6px">Skipped: ${this.esc(r.skipped.join(`; `))}</div>`:``}
        <div class="muted" style="font-size:10px;margin-top:6px;line-height:1.35">${this.esc(String(r.note||``))}</div>
      `}else a=`<div class="muted" style="font-size:11px;margin-top:6px">Tests your exact live rules (1h/4h closed HTF filter, historical Binance funding, real taker orderflow, volatility ceilings, ATR trail + realistic maker/taker fees &amp; slippage) across <b>${this.esc(i.join(`, `))}</b>.</div>`;return`
      <div style="padding:9px 10px;border-radius:9px;background:rgba(56,189,248,0.06);border:1px solid rgba(56,189,248,0.28);margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:11.5px">
          <b>&#128421; 30–90d Server Backtest (Exact Live Rules)</b>
          <span class="muted" style="font-size:10.5px">${this.esc(i.join(`·`))}</span>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
          <select id="srv-bt-trader" class="btn small" style="padding:4px 6px">
            <option value="enabled"${this.srvBtTrader===`enabled`?` selected`:``}>Enabled Fleet</option>
            <option value="trend"${this.srvBtTrader===`trend`?` selected`:``}>📈 Trend Runner v7 (30m)</option>
            <option value="scalp"${this.srvBtTrader===`scalp`?` selected`:``}>⚡ Fast Scalper v4 (15m)</option>
            <option value="breakout"${this.srvBtTrader===`breakout`?` selected`:``}>🚀 Squeeze Breakout v4 (1h)</option>
            <option value="range"${this.srvBtTrader===`range`?` selected`:``}>🔁 Stop-Hunt Sweep v4 (30m)</option>
            <option value="all"${this.srvBtTrader===`all`?` selected`:``}>All 4 Auto-Traders</option>
          </select>
          <select id="srv-bt-days" class="btn small" style="padding:4px 6px">
            <option value="30"${this.srvBtDays===30?` selected`:``}>30 Days</option>
            <option value="60"${this.srvBtDays===60?` selected`:``}>60 Days</option>
            <option value="90"${this.srvBtDays===90?` selected`:``}>90 Days</option>
            <option value="180"${this.srvBtDays===180?` selected`:``}>180 Days (6m OOS)</option>
          </select>
          <select id="srv-bt-tf" class="btn small" style="padding:4px 6px">
            <option value="5m"${this.srvBtTf===`5m`?` selected`:``}>5m</option>
            <option value="15m"${this.srvBtTf===`15m`?` selected`:``}>15m</option>
            <option value="30m"${this.srvBtTf===`30m`?` selected`:``}>30m (Quant v7)</option>
            <option value="1h"${this.srvBtTf===`1h`?` selected`:``}>1h</option>
          </select>
          <button id="srv-bt-run" type="button" class="btn primary small" style="flex:1"${t?` disabled`:``}>${t?`Running Backtest...`:`Run Multi-Coin Proof Test`}</button>
        </div>
        ${a}
      </div>`}bindServerBacktestCard(){let e=this.body?.querySelector(`#srv-bt-trader`);e&&(e.onchange=()=>{let t=e.value;if((t===`enabled`||t===`all`||t===`trend`||t===`scalp`||t===`breakout`||t===`range`)&&(this.srvBtTrader=t,t in y)){this.srvBtTf=y[t].timeframe;let e=this.body?.querySelector(`#srv-bt-tf`);e&&(e.value=this.srvBtTf)}});let t=this.body?.querySelector(`#srv-bt-days`);t&&(t.onchange=()=>{this.srvBtDays=Number(t.value)||60});let n=this.body?.querySelector(`#srv-bt-tf`);n&&(n.onchange=()=>{let e=n.value;this.srvBtTf=e===`5m`||e===`15m`||e===`30m`||e===`1h`?e:`30m`});let r=this.body?.querySelector(`#srv-bt-run`);r&&(r.onclick=()=>{this.startServerBacktest()});let i=this.body?.querySelector(`#srv-bt-apply`);i&&(i.onclick=()=>{let e=this.srvBtState?.result?.summary?.recommendation?.minGrade;(e===`A+`||e===`A`||e===`B`)&&(this.autoBot.cfg.minGrade=e,e!==`A`&&(this.autoBot.cfg.smartAuto=!1),this.lastEvalBarKey=``,this.saveBotState(),this.srvSupported&&this.pushServerBot({minGrade:e,smartAuto:this.autoBot.cfg.smartAuto}),o(`Applied Min Grade ${e}${e===`A`?` (Quant v6 default)`:` (Manual Grade override enabled)`} to Auto-Trader!`))})}renderBacktest(){this.body.innerHTML=`
      <div id="srv-bt-wrap">${this.renderServerBacktestCard()}</div>
      <div class="cb-sec-badge">Instant Chart Backtester (${this.symbol} &middot; loaded bars &middot; 0.06% fees/side)</div>
      <label class="cb-field">
        <span>Strategy</span>
        <select id="bt-strat">
          <option value="quant">📈 Trend Runner v7 — Quant Regime (70/30 Walk-Forward)</option>
          <option value="scalp">⚡ Fast Scalper v4 — 15m ADX 25-46 EMA20/VWAP Pullback + NR4 (70/30)</option>
          <option value="breakout">🚀 Squeeze Breakout v4 — 1h Dual Squeeze Retest + Donchian-16 (70/30)</option>
          <option value="range">🔁 Stop-Hunt Sweep v4 — 30m Sweep Reclaim + Absorption Bonus (70/30)</option>
          <option value="ut">UT Bot Signals (Key 1, ATR 10)</option>
          <option value="st">Supertrend (10,3) + EMA 50 Filter</option>
          <option value="rsi">RSI Mean Reversion (&lt;30 / &gt;70)</option>
          <option value="absorb">Orderflow Delta Absorption</option>
        </select>
      </label>
      <div class="cb-trail-grid">
        <label class="cb-field"><span>Start Capital ($)</span><input id="bt-cap" type="number" value="100" min="10" /></label>
        <label class="cb-field"><span>Leverage (x)</span><input id="bt-lev" type="number" value="10" min="1" max="50" /></label>
        <label class="cb-field"><span>Stop Loss (%)</span><input id="bt-sl" type="number" value="1.2" min="0" step="0.1" /></label>
        <label class="cb-field"><span>Take Profit (%)</span><input id="bt-tp" type="number" value="2.4" min="0" step="0.1" /></label>
      </div>
      <div style="display:flex;gap:6px;margin-top:6px">
        <button id="bt-run" class="btn primary" style="flex:1">Run Backtest on Current Chart</button>
        ${this.btMarkersActive?`<button id="bt-clr" class="btn small">Clear Markers</button>`:``}
      </div>
      <div id="bt-out" class="bt-out"></div>
    `,this.bindServerBacktestCard();let e=this.body.querySelector(`#bt-clr`);e&&(e.onclick=()=>{this.clearBtMarkers(),this.render()});let t=()=>{let e=this.body.querySelector(`#bt-strat`).value,t=Math.max(10,Number(this.body.querySelector(`#bt-cap`).value)||100),n=Math.max(1,Math.min(50,Number(this.body.querySelector(`#bt-lev`).value)||10)),r=Math.max(0,Number(this.body.querySelector(`#bt-sl`).value)||0),i=Math.max(0,Number(this.body.querySelector(`#bt-tp`).value)||0),a=this.body.querySelector(`#bt-out`);if(e===`quant`||e===`scalp`||e===`breakout`||e===`range`){if(!this.candles||this.candles.c.length<60){a.innerHTML=`<div class="bw-empty">Need at least 60 candles loaded to run Walk-Forward backtest.</div>`;return}let r=e===`quant`?`trend`:e,i={...f(this.autoBot.cfg,r),maxLeverage:n},o=s(this.candles,i,t);if(!o){a.innerHTML=`<div class="bw-empty">Not enough candles loaded yet.</div>`;return}this.plotBtMarkers(o);let c=o.full.netUsd>=0?`up`:`down`,l=o.full.netUsd/t*100;a.innerHTML=`
          <div class="bt-grid">
            <div><span>Net PnL</span><b class="${c}">${o.full.netUsd>=0?`+`:``}$${o.full.netUsd.toFixed(2)} (${l>=0?`+`:``}${l.toFixed(1)}%)</b></div>
            <div><span>Win Rate / PF</span><b>${o.full.winRate.toFixed(1)}% (${o.full.wins}W/${o.full.losses}L) · PF ${o.full.profitFactor.toFixed(2)}</b></div>
            <div><span>70% In-Sample</span><b class="${o.inSample.netUsd>=0?`up`:`down`}">${o.inSample.netUsd>=0?`+`:``}$${o.inSample.netUsd.toFixed(2)} (${o.inSample.trades})</b></div>
            <div><span>30% Unseen OOS</span><b class="${o.outOfSample.netUsd>=0?`up`:`down`}">${o.outOfSample.netUsd>=0?`+`:``}$${o.outOfSample.netUsd.toFixed(2)} (${o.outOfSample.trades})</b></div>
            <div><span>Avg MAE / MFE</span><b>-${o.full.avgMaePct.toFixed(2)}% / +${o.full.avgMfePct.toFixed(2)}%</b></div>
            <div><span>Max DD / Streak</span><b class="down">-${o.full.maxDdPct.toFixed(1)}% · ${o.full.maxLossStreak}L</b></div>
          </div>
          <div class="muted" style="font-size:10.5px;margin-top:6px">Plotted ${o.trades.length} trade entry/exit markers on your chart.</div>`;return}let o=this.runBacktest(e,t,n,r,i);a.innerHTML=o?`
        <div class="bt-grid">
          <div><span>Net PnL</span><b class="${o.netUsd>=0?`up`:`down`}">${o.netUsd>=0?`+`:``}$${o.netUsd.toFixed(2)} (${o.netPct>=0?`+`:``}${o.netPct.toFixed(1)}%)</b></div>
          <div><span>Win Rate</span><b>${o.winRate.toFixed(1)}% (${o.wins}W / ${o.losses}L)</b></div>
          <div><span>Profit Factor</span><b>${o.pf.toFixed(2)}</b></div>
          <div><span>Max Drawdown</span><b class="down">-${o.maxDd.toFixed(1)}%</b></div>
          <div><span>Final Equity</span><b>$${o.finalEq.toFixed(2)}</b></div>
          <div><span>Bars Tested</span><b>${o.bars}</b></div>
        </div>`:`<div class="bw-empty">Not enough candles loaded yet (need 40+ bars).</div>`};this.body.querySelector(`#bt-run`).onclick=t,t()}mergedJournalEntries(){let e=new Map;for(let t of this.srvJournalEntries)e.set(t.id,t);for(let t of this.localJournal)e.set(t.id,t);return Array.from(e.values()).sort((e,t)=>t.ts-e.ts)}renderJournal(){let e=this.mergedJournalEntries(),t=this.journalFilter===`all`?e:e.filter(e=>e.mode===this.journalFilter),n=this.journalBotFilter===`all`?t:t.filter(e=>String(e.trader||`trend`)===this.journalBotFilter),r=k(n),i=e=>{let t={},r=Array.from(new Set(n.map(t=>String(t[e]||(e===`trader`?`trend`:`UNKNOWN`))))).sort();for(let i of r)t[i]=k(n.filter(t=>String(t[e]||(e===`trader`?`trend`:`UNKNOWN`))===i));return t},a=[],o=0;for(let e of[...n].sort((e,t)=>(Number(e.ts)||0)-(Number(t.ts)||0)))o+=Number(e.pnlUsd)||0,a.push({eq:o});let s=a.length>=2?this.renderSvgEquity(a.slice(-150),58):``,c=[{id:`all`,label:`All (${e.length})`},{id:`real`,label:`⚡ Real (${e.filter(e=>e.mode===`real`).length})`},{id:`shadow`,label:`👻 Shadow (${e.filter(e=>e.mode===`shadow`).length})`},{id:`practice`,label:`🧪 Practice (${e.filter(e=>e.mode===`practice`).length})`}].map(e=>`<button type="button" class="btn small jn-flt${this.journalFilter===e.id?` primary`:``}" data-m="${e.id}">${e.label}</button>`).join(``),l=[{id:`all`,label:`All Bots (${t.length})`},...g.map(e=>({id:e,label:`${y[e].icon} ${y[e].shortName} (${t.filter(t=>String(t.trader||`trend`)===e).length})`}))].map(e=>`<button type="button" class="btn small jn-bflt${this.journalBotFilter===e.id?` primary`:``}" data-b="${e.id}">${e.label}</button>`).join(``),u=e=>e===`real`?`<span style="color:#2ee59d">⚡</span>`:e===`shadow`?`<span style="color:#7dd3fc">👻</span>`:`<span style="color:#fbbf24">🧪</span>`,d=this.journalShowAll?n:n.slice(0,100),f=d.map(e=>{let t=new Date((Number(e.ts)||0)*1e3),n=`${String(t.getMonth()+1).padStart(2,`0`)}/${String(t.getDate()).padStart(2,`0`)} ${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`,r=Number(e.pnlUsd)||0,i=Number(e.rMultiple)||0,a=Number(e.riskUsd)||0,o=Number(e.maePct)||0,s=Number(e.mfePct)||0,c=Number(e.pyramidAdds||0),l=!!e.tp1Skimmed,d=String(e.regime||`UNKNOWN`),f=r>=0?`up`:`down`,p=e.side===`LONG`?`up`:`down`,m=String(e.trader||`trend`),h=y[m]||y.trend,g=`[${h.name}] ${e.tag||d} · Entry $${j(Number(e.entry)||0)} → Exit $${j(Number(e.exit)||0)} · Risk $${a.toFixed(2)} · MAE -${o.toFixed(2)}% / MFE +${s.toFixed(2)}%${c>0?` · ${c} Pyramid Add(s)`:``}${l?` · TP1 Skimmed`:``}`,_=`${c>0?` <span style="color:#7dd3fc" title="${c} pyramid add(s)">+${c}p</span>`:``}${l?` <span style="color:#e5c158" title="TP1 Skimmed">✂</span>`:``}`;return`<tr style="border-top:1px solid rgba(255,255,255,0.06)" title="${this.esc(g)}">
        <td style="padding:3px 3px" class="muted">${n}</td>
        <td style="padding:3px 3px">${u(String(e.mode||``))} <b class="${p}">${this.esc(String(e.coin||this.baseCoin(String(e.symbol||``))))} ${e.side===`LONG`?`L`:`S`}</b></td>
        <td style="padding:3px 3px"><span title="${this.esc(h.name)}">${h.icon}</span> <b>${this.esc(String(e.grade||`?`))}</b> <span class="muted">${this.esc(h.shortName)}</span>${_}</td>
        <td style="padding:3px 3px" class="muted">${this.esc(String(e.exitReason||`Closed`))}</td>
        <td style="padding:3px 3px;text-align:right" class="${f}">${i>=0?`+`:``}${i.toFixed(2)}R</td>
        <td style="padding:3px 3px;text-align:right" class="${f}"><b>${r>=0?`+`:``}$${r.toFixed(2)}</b></td>
      </tr>`}).join(``),p=r.netUsd>=0?`up`:`down`,m=r.avgR>=0?`up`:`down`,h=r.profitFactor>=99?`∞`:r.profitFactor.toFixed(2),_=new Map;for(let e of n){let t=String(e.coin||this.baseCoin(String(e.symbol||`UNKNOWN`))).toUpperCase(),n=_.get(t)||[];n.push(e),_.set(t,n)}let v=Array.from(_.entries()).map(([e,t])=>({coin:e,stats:k(t),mae:t.reduce((e,t)=>e+(Number(t.maePct)||0),0)/Math.max(1,t.length),mfe:t.reduce((e,t)=>e+(Number(t.mfePct)||0),0)/Math.max(1,t.length)})).sort((e,t)=>t.stats.netUsd-e.stats.netUsd),b=v.filter(e=>e.stats.netUsd>0).length,x=v.filter(e=>e.stats.netUsd<0).length,S=v.length?v[0]:null,C=v.length?v[v.length-1]:null,w=Math.max(1,...v.map(e=>Math.abs(e.stats.netUsd))),T=n.filter(e=>e.side===`LONG`),E=n.filter(e=>e.side===`SHORT`),D=k(T),O=k(E),M=n.length?n.reduce((e,t)=>e+(Number(t.maePct)||0),0)/n.length:0,N=n.length?n.reduce((e,t)=>e+(Number(t.mfePct)||0),0)/n.length:0,P=v.map(({coin:e,stats:t,mae:n,mfe:r})=>{let i=t.netUsd>=0?`up`:`down`,a=Math.max(6,Math.round(Math.abs(t.netUsd)/w*100)),o=t.netUsd>=0?`#34d399`:`#f43f5e`,s=t.netUsd>0?`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(52,211,153,0.14);color:#6ee7b7;margin-left:4px">PROFIT</span>`:t.netUsd<0?`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(244,63,94,0.14);color:#fda4af;margin-left:4px">LOSS</span>`:`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(255,255,255,0.06);color:#94a3b8;margin-left:4px">FLAT</span>`;return`<tr>
        <td>
          <div><b>${this.esc(e)}</b>${s}</div>
          <div class="jn-coin-bar"><i style="width:${a}%;background:${o}"></i></div>
        </td>
        <td>${t.trades}</td>
        <td><span class="up">${t.wins}W</span>/<span class="down">${t.losses}L</span></td>
        <td>${t.winRate.toFixed(0)}%</td>
        <td class="${t.avgR>=0?`up`:`down`}">${t.avgR>=0?`+`:``}${t.avgR.toFixed(2)}R</td>
        <td class="muted" style="font-size:10px">-${n.toFixed(1)}% / +${r.toFixed(1)}%</td>
        <td style="text-align:right" class="${i}"><b>${t.netUsd>=0?`+`:``}$${t.netUsd.toFixed(2)}</b></td>
      </tr>`}).join(``);this.body.innerHTML=`
      <div class="bw-bar" style="flex-wrap:wrap;gap:6px;margin-bottom:6px">
        <div style="display:flex;gap:4px;flex-wrap:wrap">${c}</div>
        <div style="display:flex;gap:4px">
          ${this.srvSupported?`<button id="jn-ref" type="button" class="btn small">&#8635;</button>`:``}
          ${n.length?`<button id="jn-csv" type="button" class="btn small">CSV</button>`:``}
          ${n.length?`<button id="jn-clr" type="button" class="btn small danger">Clear</button>`:``}
        </div>
      </div>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px">${l}</div>

      ${n.length?`
        <div class="jn-hero-grid">
          <div class="jn-kpi gold-kpi">
            <span>Net PnL (${r.trades} trades)</span>
            <b class="${p}">${r.netUsd>=0?`+`:``}$${r.netUsd.toFixed(2)}</b>
            <small>${r.wins}W / ${r.losses}L · PF ${h}</small>
          </div>
          <div class="jn-kpi">
            <span>Win Rate &amp; Avg R</span>
            <b class="${m}">${r.winRate.toFixed(1)}% · ${r.avgR>=0?`+`:``}${r.avgR.toFixed(2)}R</b>
            <small>Exp ${r.expectancyUsd>=0?`+`:``}$${r.expectancyUsd.toFixed(2)} / trade</small>
          </div>
          <div class="jn-kpi">
            <span>Max DD &amp; Streak</span>
            <b class="down">-$${r.maxDdUsd.toFixed(2)}</b>
            <small>Streak ${r.maxLossStreak}L · MAE -${M.toFixed(2)}% / MFE +${N.toFixed(2)}%</small>
          </div>
          <div class="jn-kpi">
            <span>Best Coin &#127942;</span>
            <b class="${S&&S.stats.netUsd>=0?`up`:`down`}">${S?`${this.esc(S.coin)} ${S.stats.netUsd>=0?`+`:``}$${S.stats.netUsd.toFixed(2)}`:`–`}</b>
            <small>${S?`${S.stats.wins}W/${S.stats.losses}L (${S.stats.winRate.toFixed(0)}%)`:`–`}</small>
          </div>
          <div class="jn-kpi">
            <span>Worst Coin &#9888;</span>
            <b class="${C&&C.stats.netUsd>=0?`up`:`down`}">${C?`${this.esc(C.coin)} ${C.stats.netUsd>=0?`+`:``}$${C.stats.netUsd.toFixed(2)}`:`–`}</b>
            <small>${C?`${C.stats.wins}W/${C.stats.losses}L (${C.stats.winRate.toFixed(0)}%)`:`–`}</small>
          </div>
          <div class="jn-kpi">
            <span>Coins in Profit</span>
            <b><span class="up">${b}</span> <span class="muted">/</span> <span class="down">${x}</span></b>
            <small>${v.length} unique coins traded</small>
          </div>
        </div>

        ${s}

        <div class="jn-split-strip">
          <div class="jn-side-card">
            <div><b class="up">&#9650; LONGS (${D.trades})</b> <span class="muted">${D.wins}W/${D.losses}L (${D.winRate.toFixed(0)}%)</span></div>
            <b class="${D.netUsd>=0?`up`:`down`}">${D.netUsd>=0?`+`:``}$${D.netUsd.toFixed(2)}</b>
          </div>
          <div class="jn-side-card">
            <div><b class="down">&#9660; SHORTS (${O.trades})</b> <span class="muted">${O.wins}W/${O.losses}L (${O.winRate.toFixed(0)}%)</span></div>
            <b class="${O.netUsd>=0?`up`:`down`}">${O.netUsd>=0?`+`:``}$${O.netUsd.toFixed(2)}</b>
          </div>
        </div>

        <div class="lux-card" style="margin-bottom:9px">
          <div class="lux-card-head">
            <b>Per-Coin Auto-Trade Performance</b>
            <span class="muted" style="font-size:10.5px"><span class="up">${b} Profit</span> · <span class="down">${x} Loss</span></span>
          </div>
          <div style="overflow-x:auto">
            <table class="jn-coin-tbl">
              <thead><tr>
                <th>Coin</th>
                <th>Trades</th>
                <th>W/L</th>
                <th>Win%</th>
                <th>Avg R</th>
                <th>MAE / MFE</th>
                <th style="text-align:right">Net PnL</th>
              </tr></thead>
              <tbody>${P}</tbody>
            </table>
          </div>
        </div>

        ${this.renderStatsTable(`Performance By Auto-Trader`,i(`trader`))}
        ${this.renderStatsTable(`Performance By Exit Reason`,i(`exitReason`))}
        ${this.renderStatsTable(`Performance By Grade`,i(`grade`),[`A+`,`A`,`B`,`SKIP`])}
        ${this.renderStatsTable(`Performance By Regime`,i(`regime`))}

        <div style="margin-top:10px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <span style="font-size:10.5px;font-weight:700;color:var(--gold)">All Closed Auto-Trades (showing ${d.length} of ${n.length} · hover for Entry/Exit &amp; MAE/MFE)</span>
            ${n.length>100?`<button id="jn-showall" type="button" class="btn small" style="font-size:10px">${this.journalShowAll?`Show Latest 100`:`Show All (${n.length})`}</button>`:``}
          </div>
          <div style="max-height:280px;overflow-y:auto;border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:3px 5px">
            <table style="width:100%;border-collapse:collapse;font-size:10.5px">
              <thead><tr class="muted" style="text-align:left">
                <th style="padding:2px 3px">Time</th>
                <th style="padding:2px 3px">Trade</th>
                <th style="padding:2px 3px">Setup</th>
                <th style="padding:2px 3px">Exit</th>
                <th style="padding:2px 3px;text-align:right">R</th>
                <th style="padding:2px 3px;text-align:right">PnL</th>
              </tr></thead>
              <tbody>${f}</tbody>
            </table>
          </div>
        </div>
      `:`
        <div class="bw-empty" style="padding:20px 12px">
          No closed ${this.journalFilter===`all`?``:`${this.journalFilter} `}bot trades recorded yet.<br/>
          <span class="muted" style="font-size:11px">Every closed Shadow, Practice, and Real Auto-Trader trade is automatically logged here with Per-Coin PnL, Long vs Short stats, Grade, Regime, R-Multiple, and Expectancy.</span>
        </div>
      `}
    `;for(let e of this.body.querySelectorAll(`.jn-flt`))e.onclick=()=>{this.journalFilter=e.dataset.m,this.render()};for(let e of this.body.querySelectorAll(`.jn-bflt`))e.onclick=()=>{this.journalBotFilter=e.dataset.b,this.render()};let F=this.body.querySelector(`#jn-showall`);F&&(F.onclick=()=>{this.journalShowAll=!this.journalShowAll,this.render()});let I=this.body.querySelector(`#jn-ref`);I&&(I.onclick=()=>{this.fetchServerJournal()});let L=this.body.querySelector(`#jn-csv`);L&&(L.onclick=()=>{let e=n.map(e=>[new Date(e.ts*1e3).toISOString(),e.mode,e.coin,e.side,e.grade,e.score,e.regime,`"${String(e.tag||``).replace(/"/g,`""`)}"`,e.entry,e.exit,e.exitReason,e.riskUsd,e.pnlUsd,e.rMultiple,e.maePct,e.mfePct].join(`,`)),t=new Blob([[`time,mode,coin,side,grade,score,regime,tag,entry,exit,exitReason,riskUsd,pnlUsd,rMultiple,maePct,mfePct`,...e].join(`
`)],{type:`text/csv;charset=utf-8`}),r=URL.createObjectURL(t),i=document.createElement(`a`);i.href=r,i.download=`jonnys-chart-journal-${A()}.csv`,i.click(),window.setTimeout(()=>URL.revokeObjectURL(r),5e3)});let R=this.body.querySelector(`#jn-clr`);R&&(R.onclick=async()=>{let e=this.journalFilter===`all`?`ALL`:this.journalFilter.toUpperCase();if(confirm(`Clear ${e} Trade Journal entries? This cannot be undone.`)){if(this.localJournal=this.journalFilter===`all`?[]:this.localJournal.filter(e=>e.mode!==this.journalFilter),this.saveLocalJournal(),this.srvSupported)try{let e=await this.pcFetch(`/api/cb/journal/clear`,`POST`,{mode:this.journalFilter===`all`?``:this.journalFilter});if(e.ok){let t=e.data;this.srvJournalEntries=Array.isArray(t?.entries)?t.entries:[]}}catch{}this.render()}})}};export{M as BotsWhalesModal};