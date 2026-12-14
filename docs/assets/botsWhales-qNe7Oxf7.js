import{c as e,u as t}from"./vendor-charts-CwqijZ85.js";import{d as n,f as r,l as i,m as a,p as o,t as s}from"./index-D9_doybv.js";import{_ as c,a as l,c as u,d,f,g as p,h as m,l as h,m as g,n as _,o as v,p as y,r as b,s as x,t as S,v as C}from"./autoTraderEngine-C-AwPSKA.js";var w=`https://stats-data.hyperliquid.xyz/Mainnet/leaderboard`,T=`https://api.hyperliquid.xyz/info`,E=`jc.autobot.v2`,D=`jc.botJournal.v1`,O=`jc.pcLink.v1`;function k(e){try{let t=new URL(e).hostname.toLowerCase();if(t.endsWith(`.ts.net`))return`Tailscale`;let n=t.split(`.`);if(n.length===4){let e=Number(n[0]),t=Number(n[1]);if(e===100&&t>=64&&t<=127)return`Tailscale`;if(e===192&&t===168||e===10||e===172&&t>=16&&t<=31)return`Home Wi-Fi`}}catch{}return`Remote`}function A(e){let t=Array.from(new Set(e.map(e=>e.trim().replace(/\/+$/,``)).filter(Boolean))),n=e=>k(e)===`Home Wi-Fi`?0:k(e)===`Tailscale`?1:2;return t.sort((e,t)=>n(e)-n(t))}function j(e){if(!e.length)return{trades:0,wins:0,losses:0,winRate:0,netUsd:0,totalR:0,avgR:0,expectancyUsd:0,profitFactor:0,maxDdUsd:0,maxLossStreak:0};let t=0,n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=[...e].sort((e,t)=>e.ts-t.ts);for(let e of u){let u=Number(e.pnlUsd)||0,d=Number(e.rMultiple)||0;i+=d,u>0?(t++,n+=u,c=0):u<0&&(r+=-u,c++,c>l&&(l=c)),a+=u,a>o&&(o=a),o-a>s&&(s=o-a)}let d=e.length,f=n-r;return{trades:d,wins:t,losses:d-t,winRate:t/d*100,netUsd:f,totalR:i,avgR:i/d,expectancyUsd:f/d,profitFactor:r>0?n/r:n>0?99:0,maxDdUsd:s,maxLossStreak:l}}function M(){return new Date().toISOString().slice(0,10)}function N(e){if(!Number.isFinite(e)||e<=0)return`–`;let t=e>=1e3?1:e>=10?2:e>=.5?3:e>=.01?4:5;return e.toFixed(t)}var P=class{btn=document.getElementById(`bw-btn`);modal=document.getElementById(`bw-modal`);body=document.getElementById(`bw-body`);hud=document.getElementById(`bot-hud`);hudMode=this.loadHudMode();hudUserHid=!1;srvSyncTimer;advOpen=!1;pairOpen=!1;pcLink=this.loadPcLink();pcLinkErr=``;lastWifiProbeMs=0;remoteInfo=null;lastHudRenderMs=0;hudBgTimer;tab=`autobot`;srvBtState=null;srvBtDays=90;srvBtTf=`4h`;srvBtTrader=`enabled`;srvPreflight=null;srvPreflightLoading=!1;previewTrader=`trend`;coinFilter=`all`;coinSearch=``;hudCoinsMode=`active`;hudWide=(()=>{try{return localStorage.getItem(`jc.botHud.wide`)===`1`}catch{return!1}})();hudDensity=(()=>{try{let e=localStorage.getItem(`jc.botHud.density`);return e===`compact`||e===`full`||e===`auto`?e:`auto`}catch{return`auto`}})();hudPosFilter=`all`;hudCoinsOpen=(()=>{try{let e=localStorage.getItem(`jc.botHud.coinsOpen`);return e===`1`||e!==`0`&&null}catch{return null}})();hudExpandedPos=new Set;lastPcConnState=null;srvBtTimer;srvJournalEntries=[];localJournal=this.loadLocalJournal();journalFilter=`all`;journalBotFilter=`all`;journalShowAll=!1;whales=[];whalesLoading=!1;whalesErr=``;seriesList=[];whaleLines=[];gridLines=[];botLines=[];btMarkerPlugins=[];btMarkerBySeries=new Map;btMarkersActive=!1;lastWfResult=null;lastEval=null;lastExecEval=null;lastEvalBarKey=``;lastBotLineKey=``;srvState=null;srvSupported=!1;srvPollFailCount=0;srvPollTimer;dailySummaryOpen=!0;dailySummaryDay=``;dailySummaryCache={};dailySummaryLoading=!1;candles=null;symbol=`BTCUSDT`;lastPrice=0;onMirror=()=>{};onLiveGridOrder=null;getAiSignal=()=>({score:0,confPct:50,summary:``});hasOpenCbPosition=()=>!1;getActiveCbProduct=()=>``;getCbCollateral=()=>null;getAutoPilotOn=()=>!0;getCbPosition=()=>null;getCbPositions=()=>[];onSwitchChart=()=>{};getLiveFunding=()=>null;getLiveBubbles=()=>null;isPcConnected(){return this.isLocalPcHost()?!0:this.srvSupported&&!!this.srvState&&!this.pcLinkErr}getAuthoritativeDayStats(){return!this.srvSupported||!this.srvState?null:this.srvState?.config?.dryRun===!1?{wins:Number(this.srvState.botWins||0),losses:Number(this.srvState.botLosses||0),realizedUsd:Number(this.srvState.botPnlUsd||0),isShadow:!1}:{wins:Number(this.srvState.shadowWins||0),losses:Number(this.srvState.shadowLosses||0),realizedUsd:Number(this.srvState.shadowPnlUsd||0),isShadow:!0}}emitPcLinkChangeIfNeeded(){let e=this.isPcConnected();this.lastPcConnState!==e&&(this.lastPcConnState=e,window.dispatchEvent(new Event(`jc:pc-link-state`)))}whalePlotSeq=0;gridSymbol=``;botSymbol=``;gridLastSide=``;esc(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}baseCoin(e){let t=e.replace(/^CB:/,``).toUpperCase();return t.startsWith(`BIP-`)||t.startsWith(`BIT-`)?`BTC`:t.startsWith(`ETP-`)||t.startsWith(`ET-`)?`ETH`:t.startsWith(`SLP-`)?`SOL`:t.replace(/(_USDC-PERPETUAL|-PERP-INTX|-PERPETUAL|-USD|-EUR|-USDC|-CDE|USDT)$/,``).split(/[-_]/)[0]}loadPcLink(){try{let e=localStorage.getItem(O);if(!e)return null;let t=JSON.parse(e),n=typeof t?.token==`string`?t.token.trim():``;if(!n)return null;let r=A(Array.isArray(t?.urls)?t.urls.filter(e=>typeof e==`string`):typeof t?.url==`string`&&t.url.trim()?[t.url]:[]);return r.length?{urls:r,activeIdx:Math.max(0,Math.min(r.length-1,Number(t?.activeIdx)||0)),token:n}:null}catch{}return null}savePcLink(e){if(e){let t=A(e.urls),n=e.urls[e.activeIdx]||t[0],r=Math.max(0,t.indexOf(n));this.pcLink=t.length?{urls:t,activeIdx:r,token:e.token}:null}else this.pcLink=null;this.pcLinkErr=``;try{this.pcLink?localStorage.setItem(O,JSON.stringify(this.pcLink)):localStorage.removeItem(O)}catch{}}isLocalPcHost(){if(a||location.port===`18765`)return!1;let e=location.hostname;return e===`localhost`||e===`127.0.0.1`||e===`[::1]`}async fetchSinglePcUrl(e,t,r,i,a){let o=`${e}${r}`;if(typeof window.JCAndroid?.cbCall==`function`){let e=await n(`pc_fetch`,{url:o,method:i,token:t,body:i===`POST`?JSON.stringify(a??{}):``}),r={};try{r=e.body?JSON.parse(e.body):{}}catch{r={}}return{ok:e.status>=200&&e.status<300,status:e.status,data:r}}let s=typeof AbortController<`u`?new AbortController:null,c=s?window.setTimeout(()=>s.abort(),3500):void 0;try{let e=await fetch(o,{method:i,signal:s?.signal,headers:{"X-JC-Token":t,...i===`POST`?{"Content-Type":`application/json`}:{}},body:i===`POST`?JSON.stringify(a??{}):void 0}),n=await e.json().catch(()=>({}));return{ok:e.ok,status:e.status,data:n}}finally{c!==void 0&&clearTimeout(c)}}isNativeAndroidBot(){return!this.isLocalPcHost()&&!this.pcLink&&o()}async triggerFlattenAll(){if(window.confirm(`EMERGENCY KILL-SWITCH:

Pause 24/7 Auto-Trader immediately and MARKET-CLOSE all open Real + Shadow positions?`))try{let e=await this.pcFetch(`/api/cb/autotrader/flatten_all`,`POST`,{});if(e.ok&&e.data){this.srvState=e.data;let t=e.data.flattenResult||{},n=Array.isArray(t.real)?t.real.length:0,r=Number(t.shadowClosed||0);s(`🛑 KILL-SWITCH: Closed ${n} real + ${r} shadow positions`),this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.render()}else s(`Kill-switch failed: ${e.data?.error||`HTTP ${e.status}`}`)}catch(e){s(`Kill-switch error: ${e.message}`)}}renderSvgEquity(e,t=62){if(!Array.isArray(e)||e.length<2)return``;let n=e.map(e=>Number(e.eq)||0),r=Math.min(0,...n),i=Math.max(0,...n),a=Math.max(1e-6,i-r),o=t-8,s=e=>e/Math.max(1,n.length-1)*320,c=e=>4+(i-e)/a*o,l=n.map((e,t)=>`${s(t).toFixed(1)},${c(e).toFixed(1)}`).join(` `),u=c(0).toFixed(1),d=n[n.length-1],f=d>=0?`#2ee59d`:`#f43f5e`,p=d>=0?`rgba(46,229,157,0.16)`:`rgba(244,63,94,0.16)`,m=`0,${u} ${l} 320,${u}`;return`<div style="margin:6px 0;padding:4px 6px;border-radius:7px;background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.06)">
      <div style="display:flex;justify-content:space-between;font-size:9.5px;margin-bottom:2px" class="muted">
        <span>Equity Curve (${n.length} trades)</span>
        <b class="${d>=0?`up`:`down`}">${d>=0?`+`:``}$${d.toFixed(2)}</b>
      </div>
      <svg viewBox="0 0 320 ${t}" width="100%" height="${t}" preserveAspectRatio="none" style="display:block">
        <line x1="0" y1="${u}" x2="320" y2="${u}" stroke="rgba(255,255,255,0.14)" stroke-dasharray="3,3" stroke-width="1" />
        <polygon points="${m}" fill="${p}" />
        <polyline points="${l}" fill="none" stroke="${f}" stroke-width="1.8" stroke-linejoin="round" />
      </svg>
    </div>`}async pcFetch(e,t=`GET`,r){if(this.isLocalPcHost()){let n=await fetch(e,{method:t,headers:t===`POST`?{"Content-Type":`application/json`}:void 0,body:t===`POST`?JSON.stringify(r??{}):void 0}),i=await n.json().catch(()=>({}));return{ok:n.ok,status:n.status,data:i}}if(this.isNativeAndroidBot()){try{if(e===`/api/cb/autotrader`&&t===`GET`)return{ok:!0,status:200,data:await n(`at_get`)};if(e===`/api/cb/autotrader`&&t===`POST`)return{ok:!0,status:200,data:await n(`at_set`,r??{})};if(e===`/api/cb/autotrader/close_shadow`)return{ok:!0,status:200,data:await n(`at_close_shadow`,r??{})};if(e===`/api/cb/autotrader/flatten_all`)return{ok:!0,status:200,data:await n(`at_flatten_all`,{})};if(e===`/api/cb/autotrader/browser_lock`)return{ok:!0,status:200,data:await n(`at_browser_lock`,r??{})};if(e===`/api/cb/journal`||e.startsWith(`/api/cb/journal?`))return{ok:!0,status:200,data:await n(`at_journal`,{})};if(e===`/api/cb/journal/clear`)return{ok:!0,status:200,data:await n(`at_journal_clear`,r??{})};if(e.startsWith(`/api/cb/realized_pnl`)){let t=new URLSearchParams(e.split(`?`)[1]||``);return{ok:!0,status:200,data:await n(`realized_pnl`,{productId:t.get(`product_id`)||``,since:Number(t.get(`since`)||0)})}}}catch(e){return{ok:!1,status:500,data:{error:e.message}}}return{ok:!1,status:404,data:{}}}let i=this.pcLink;if(!i||!i.urls.length)return{ok:!1,status:404,data:{}};let a=i.urls.findIndex(e=>k(e)===`Home Wi-Fi`);t===`GET`&&a>=0&&i.activeIdx!==a&&Date.now()-this.lastWifiProbeMs>=6e4&&(this.lastWifiProbeMs=Date.now(),this.fetchSinglePcUrl(i.urls[a],i.token,`/api/health`,`GET`).then(e=>{if(e.ok&&this.pcLink&&this.pcLink.urls[a]===i.urls[a]){this.pcLink.activeIdx=a;try{localStorage.setItem(O,JSON.stringify(this.pcLink))}catch{}}}).catch(()=>{}));let o=[i.activeIdx,...i.urls.map((e,t)=>t).filter(e=>e!==i.activeIdx)],s=null;for(let n of o){let a=i.urls[n];if(a)try{let o=await this.fetchSinglePcUrl(a,i.token,e,t,r);if(n!==i.activeIdx){i.activeIdx=n;try{localStorage.setItem(O,JSON.stringify(i))}catch{}}return o}catch(e){s=e}}throw s??Error(`All PC routes unreachable`)}async fetchRemoteInfo(){if(this.isLocalPcHost())try{let e=await fetch(`/api/cb/remote_info`);e.ok&&(this.remoteInfo=await e.json())}catch{}}autoBot=this.loadBotState();loadLocalJournal(){try{let e=localStorage.getItem(D);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.slice(-300):[]}catch{return[]}}saveLocalJournal(){try{localStorage.setItem(D,JSON.stringify(this.localJournal.slice(-300)))}catch{}}recordLocalJournal(e){let t=e.ts??Date.now()/1e3,n=Number(e.riskUsd)||0,r=Number(e.pnlUsd)||0,i=n>0?r/n:0;this.localJournal.push({...e,id:`loc-${Math.round(t*1e3)}-${this.localJournal.length}`,ts:t,riskUsd:Number(n.toFixed(2)),pnlUsd:Number(r.toFixed(2)),rMultiple:Number(i.toFixed(3))}),this.localJournal.length>300&&(this.localJournal=this.localJournal.slice(-300)),this.saveLocalJournal()}loadHudMode(){try{let e=localStorage.getItem(`jc.botHud.v1`);if(e===`open`&&i())return`min`;if(e===`open`||e===`min`||e===`off`)return e}catch{}return`off`}setHudMode(e){this.hudMode=e;try{localStorage.setItem(`jc.botHud.v1`,e)}catch{}e===`open`&&window.dispatchEvent(new CustomEvent(`jc:hud-expand`,{detail:{id:`bot`}})),this.renderHud(!0),window.dispatchEvent(new Event(`jc:hud-state`))}renderHud(e=!1){if(!this.hud)return;let t=Date.now();if(!e&&t-this.lastHudRenderMs<1e3)return;this.lastHudRenderMs=t;let n=this.autoBot,r=n.cfg,i=this.srvSupported&&!!this.srvState,a=!!this.srvState?.running,o=this.srvState?.config?.dryRun!==!1,c=i&&o&&Array.isArray(this.srvState?.shadowPositions)?this.srvState.shadowPositions:[],l=n.running||a;if(this.hudMode===`off`){this.hud.classList.add(`hidden`);return}this.hud.classList.remove(`hidden`),this.hud.classList.toggle(`minimized`,this.hudMode===`min`),this.hud.classList.toggle(`is-wide`,this.hudMode===`open`&&this.hudWide);let u=this.getCbPositions(),d=u.length?u:this.getCbPosition()?[this.getCbPosition()]:[],p=r.liveMode?null:n.pos,m=this.lastPrice,h=p?p.symbol===this.symbol&&m>0?m:p.markPrice||p.entry:0,g=i?o:!r.liveMode,_=i?Number(o?this.srvState?.shadowPnlUsd||0:this.srvState?.botPnlUsd||0):this.effectiveDailyPnl(),v=c.reduce((e,t)=>e+Number(t.unrealizedPnl||0),0),y=d.reduce((e,t)=>e+Number(t.pnlUsd||0),0),x=g?_+v:_+y,S=i?Number(o?this.srvState?.shadowWins||0:this.srvState?.botWins||0):n.wins,C=i?Number(o?this.srvState?.shadowLosses||0:this.srvState?.botLosses||0):n.losses,w=i&&this.srvState?.config?Number(this.srvState.config.riskUsd||r.riskUsd):r.riskUsd,T=x>=0?`up`:`down`,E=_>=0?`up`:`down`,D=e=>`${e>=0?`+`:`-`}$${Math.abs(e).toFixed(2)}`;if(this.hudMode===`min`){let e=` · <span class="muted">Open: None</span>`;if(c.length){let t=c[0],n=Number(t.unrealizedPnl||0);e=` · <b class="${n>=0?`up`:`down`}">${c.length} Shadow (${this.baseCoin(t.symbol)} ${t.side} ${D(n)})</b>`}else if(p&&h>0){let t=(p.side===`LONG`?h-p.entry:p.entry-h)*(p.notional*p.remFrac/Math.max(1e-9,p.entry))+p.realizedPartUsd;e=` · <b class="${t>=0?`up`:`down`}">1 Open (${this.baseCoin(p.symbol)} ${p.side} ${D(t)})</b>`}else if(d.length){let t=d.reduce((e,t)=>e+t.pnlUsd,0),n=d[0];e=` · <b class="${t>=0?`up`:`down`}">${d.length} Open (${this.baseCoin(n.symbol)} ${n.side}${d.length>1?`+${d.length-1}`:``} ${D(t)})</b>`}this.hud.innerHTML=`<div class="bh-title"><span class="bh-dot${l?` on`:``}"></span>⚡ Bot ${l?`LIVE`:`IDLE`} · <b class="${T}">${D(x)}</b>${e} <span class="muted" style="margin-left:4px">&#9652;</span></div>`,this.hud.onclick=()=>this.setHudMode(`open`);return}this.hud.onclick=null,this.refreshLiveEval();let O=this.lastEval,k=a?o?`24/7 SHADOW PAPER`:`24/7 REAL`:i?o?`SHADOW · PAUSED`:`REAL · PAUSED`:n.running?r.liveMode?`REAL COINBASE`:`PRACTICE`:`STANDBY`,A=n.cooldownUntilMs>t?Math.ceil((n.cooldownUntilMs-t)/6e4):0,j=!i&&r.maxTradesPerDay>0&&n.tradesToday>=r.maxTradesPerDay,M=i&&this.srvState?.thought?String(this.srvState.thought):j?`Daily trade cap reached (${n.tradesToday}/${r.maxTradesPerDay} trades today) — resting until UTC midnight.`:A>0?`Post-loss cooldown (${A}m left) — protecting against chop.`:O?.setup?`Found ${O.setup.grade} ${O.setup.side} (${O.setup.strategyTag}) · R:R ${O.setup.rr.toFixed(1)}:1 · Waiting for candle close.`:O?`${O.regime.replace(`_`,` `)} (ADX ${O.adx.toFixed(0)}): ${O.regimeReason}. ${O.gates.filter(e=>!e.ok).map(e=>`${e.label}: ${e.detail}`).join(` · `)||`Waiting for clean trigger.`}`:`Scanning live candles...`,P=this.hud.querySelector(`.bh-scroll`)?.scrollTop??0,ee=this.hud.querySelector(`.bh-pos-list`)?.scrollTop??0,F=this.hud.querySelector(`.bh-coins`)?.scrollTop??0,I=[],L=this.srvState?.botTrades&&typeof this.srvState.botTrades==`object`?this.srvState.botTrades:{},R=this.srvState?.orbTrades&&typeof this.srvState.orbTrades==`object`?this.srvState.orbTrades:{},te=(e,t)=>{if(e[t])return e[t];let n=this.baseCoin(t);for(let[t,r]of Object.entries(e))if(this.baseCoin(t)===n)return r;return null},z=e=>te(L,e),B=e=>te(R,e),V=new Set;for(let e of d){V.add(e.symbol);let t=e.side===`LONG`,n=z(e.symbol),r=n?null:B(e.symbol),i=Number(e.stopPrice||r?.sl||0),a=i>0?(t?i-e.entry:e.entry-i)*e.size:null,o=n?String(n.trader||`trend`):null,s=o?b[o]||b.trend:null,c=e.size*(e.mark||e.entry||0),l=Number(e.marginUsd||0)>0?Number(e.marginUsd):c/Math.max(1,Number(e.maxLeverage||n?.leverage||r?.leverage||e.leverage||1)),u=l>0?c/l:Math.max(1,Number(e.leverage||1)),d=e.entry>0&&e.mark>0?t?(e.mark-e.entry)/e.entry*100:(e.entry-e.mark)/e.entry*100:null;I.push({key:`live:${e.symbol}`,kind:`live`,symbol:e.symbol,coin:this.baseCoin(e.symbol),side:t?`LONG`:`SHORT`,grade:n?.grade?String(n.grade):r?.sessionLabel?String(r.sessionLabel):``,botIcon:s?s.icon:r?`◎`:`👤`,botName:s?s.shortName:r?`Auto-ORB`:`Manual`,botTip:s?`Opened by ${s.name}${n?.tag?` (${n.tag})`:``}`:r?`Opened by Auto-ORB (${r.sessionLabel||`ORB`} ${r.trigger||`ORB_CLOSE`})`:`Manual or external Coinbase position`,pyrCount:Number(n?.pyramidCount||0),pnlUsd:Number(e.pnlUsd||0),movePct:d,notionalUsd:c,marginUsd:l,levStr:u<10?u.toFixed(1):String(Math.round(u)),entry:Number(e.entry||0),mark:Number(e.mark||e.entry||0),stop:i,stopUsd:a,stopLabel:r?`ORB Stop`:`24/7 Stop`,stopIsTrail:a!==null&&a>=0,liqPrice:Number(e.liqPrice||0)})}let H=i&&!o&&this.srvState?.botTrades&&typeof this.srvState.botTrades==`object`?Object.entries(this.srvState.botTrades):[];for(let[e,t]of H){if(V.has(e))continue;let n=t.side===`LONG`,r=String(t.trader||`trend`),i=b[r]||b.trend,a=Number(t.notional||t.sizeUsd||0),o=Math.max(1,Number(t.leverage||1)),s=a>0?a/o:0,c=Number(t.entry||0),l=Number(t.lastPrice||c||0),u=c>0&&l>0?n?(l-c)/c*100:(c-l)/c*100:null;I.push({key:`live247:${e}`,kind:`live`,symbol:e,coin:this.baseCoin(e),side:n?`LONG`:`SHORT`,grade:String(t.grade||``),botIcon:i.icon,botName:i.shortName,botTip:`Opened by ${i.name}`,pyrCount:Number(t.pyramidCount||0),pnlUsd:Number(t.lastPnl||0),movePct:u,notionalUsd:a,marginUsd:s,levStr:String(Math.round(o)),entry:c,mark:l,stop:Number(t.sl||0),stopUsd:null,stopLabel:`SL`,stopIsTrail:!1,liqPrice:null})}for(let e of c){let t=e.side===`LONG`,n=Number(e.stop||e.sl||0),r=Number(e.entry||0),i=Number(e.notional||0)*Number(e.remFrac||1),a=Math.max(1,Number(e.leverage||1)),o=i/a,s=r>0&&n>0?(t?n-r:r-n)*(i/r):null,c=String(e.trader||`trend`),l=b[c]||b.trend;I.push({key:`shadow:${e.symbol}`,kind:`shadow`,symbol:String(e.symbol),coin:this.baseCoin(e.symbol),side:t?`LONG`:`SHORT`,grade:String(e.grade||``),botIcon:l.icon,botName:l.shortName,botTip:`Shadow paper trade by ${l.name}${e.tag?` (${e.tag})`:``}`,pyrCount:Number(e.pyramidCount||0),pnlUsd:Number(e.unrealizedPnl||0),movePct:Number(e.movePct||0),notionalUsd:i,marginUsd:o,levStr:String(Math.round(a)),entry:r,mark:Number(e.markPrice||r),stop:n,stopUsd:s,stopLabel:e.activated?`Trail`:`SL`,stopIsTrail:!!e.activated,liqPrice:null,closeKind:`shadow`})}if(p&&h>0){let e=p.side===`LONG`,t=p.notional*p.remFrac/Math.max(1e-9,p.entry),n=(e?h-p.entry:p.entry-h)*t+p.realizedPartUsd,r=e?(h-p.entry)/p.entry*100:(p.entry-h)/p.entry*100,i=(e?p.stop-p.entry:p.entry-p.stop)*t,a=p.notional*p.remFrac,o=Math.max(1,Number(p.leverage||1));I.push({key:`prac:${p.symbol}`,kind:`practice`,symbol:p.symbol,coin:this.baseCoin(p.symbol),side:e?`LONG`:`SHORT`,grade:p.grade,botIcon:`🤖`,botName:`Practice`,botTip:`Browser Practice trade`,pyrCount:0,pnlUsd:n,movePct:r,notionalUsd:a,marginUsd:a/o,levStr:String(Math.round(o)),entry:p.entry,mark:h,stop:p.stop,stopUsd:i,stopLabel:p.activated?`Trail`:`SL`,stopIsTrail:!!p.activated,liqPrice:p.liqPrice>0?p.liqPrice:null,closeKind:`practice`,offChart:!!(p.symbol&&p.symbol!==this.symbol)})}let U=I.length,W=I.filter(e=>e.kind===`live`).length,G=I.filter(e=>e.kind!==`live`).length;this.hudPosFilter===`live`&&W===0&&(this.hudPosFilter=`all`),this.hudPosFilter===`shadow`&&G===0&&(this.hudPosFilter=`all`);let K=this.hudPosFilter===`live`?I.filter(e=>e.kind===`live`):this.hudPosFilter===`shadow`?I.filter(e=>e.kind!==`live`):I,ne=K.reduce((e,t)=>e+t.pnlUsd,0),q=this.hudDensity===`compact`||this.hudDensity===`auto`&&K.length>=3,re=e=>{let t=e.side===`LONG`,n=!q||this.hudExpandedPos.has(e.key),r=this.baseCoin(this.symbol)===e.coin,i=e.kind===`live`?`<span class="bh-kind-pill live" title="Real Coinbase position">LIVE</span>`:e.kind===`shadow`?`<span class="bh-kind-pill shadow" title="24/7 Shadow paper trade">SIM</span>`:`<span class="bh-kind-pill prac" title="Browser practice trade">PRAC</span>`,a=`${e.pnlUsd>=0?`+`:`-`}$${Math.abs(e.pnlUsd).toFixed(2)}`,o=e.movePct===null?``:`${e.movePct>=0?`+`:``}${e.movePct.toFixed(2)}%`,s=e.pyrCount>0?`<span class="bh-pyr-tag">+${e.pyrCount}</span>`:``,c=``;if(e.entry>0&&e.stop>0){let n=Math.abs(e.entry-e.stop),r=t?e.mark-e.entry:e.entry-e.mark,i=n>0?Math.max(-1,Math.min(2,r/n)):0,a=i>=0,o=a?Math.min(50,i/2*50):Math.min(50,Math.abs(i)*50),s=a?50:Math.max(0,50-o);c=`
          <div class="bh-rbar" title="Position vs Stop (-1R) &amp; Entry (0R): ${i>=0?`+`:``}${i.toFixed(2)}R">
            <span class="bh-rbar-zero"></span>
            <span class="bh-rbar-fill ${a?`up`:`down`}" style="left:${s.toFixed(1)}%;width:${Math.max(2,o).toFixed(1)}%"></span>
          </div>`}let l=e.stop>0?`$${N(e.stop)}${e.stopUsd===null?``:` <small>(${e.stopUsd>=0?`+`:`-`}$${Math.abs(e.stopUsd).toFixed(2)})</small>`}`:`–`,u=e.liqPrice===null?``:`<span>Liq <b style="color:${e.liqPrice>0?`#ff5252`:`#34d399`}">${e.liqPrice>0?`$${N(e.liqPrice)}`:`Safe`}</b></span>`,d=e.closeKind===`shadow`?`<button type="button" class="bh-act-btn danger bh-close-sh" data-sym="${this.esc(e.symbol)}" title="Close shadow trade">✕</button>`:e.closeKind===`practice`?`<button type="button" id="bh-close-prac" class="bh-act-btn danger" title="Close practice trade">✕</button>`:``;return`
        <div class="bh-pos bh-pos-${e.kind}${n?` is-expanded`:` is-compact`}${r?` is-active-chart`:``}" data-pos-key="${this.esc(e.key)}">
          <div class="bh-pos-row" data-toggle-key="${this.esc(e.key)}" title="${q?`Click row to expand/collapse trade details`:``}">
            <div class="bh-pos-left">
              ${i}
              <b class="bh-coin-sym">${this.esc(e.coin)}</b>
              <span class="bh-side-pill ${t?`long`:`short`}">${t?`LONG`:`SHORT`}</span>
              <span class="bh-strat-tag" title="${this.esc(e.botTip)}">${e.botIcon} ${this.esc(e.botName)}${e.grade?` <b>${this.esc(e.grade)}</b>`:``}</span>
              ${s}
            </div>
            <div class="bh-pos-right">
              <span class="bh-pnl-wrap">
                <b class="bh-pnl ${e.pnlUsd>=0?`up`:`down`}">${a}</b>
                ${o?`<small class="bh-pnl-pct ${e.pnlUsd>=0?`up`:`down`}">${o}</small>`:``}
              </span>
              <button type="button" class="bh-act-btn bh-go-coin${r?` is-on`:``}" data-pid="${this.esc(e.symbol)}" title="Switch chart to ${this.esc(e.coin)}">Chart</button>
              ${d}
              ${q?`<span class="bh-chev">${n?`▴`:`▾`}</span>`:``}
            </div>
          </div>
          ${n?`
            <div class="bh-pos-details">
              <div class="bh-pos-meta">
                ${e.notionalUsd>0?`<span>Size <b>$${e.notionalUsd.toFixed(2)}</b> <small class="muted">($${e.marginUsd.toFixed(2)} · ${e.levStr}×)</small></span>`:``}
                <span>Entry <b>$${N(e.entry)}</b> → <b>$${N(e.mark)}</b></span>
                <span>${e.stopLabel} <b style="color:${e.stopIsTrail?`#fb923c`:`#ef4444`}">${l}</b></span>
                ${u}
              </div>
              ${c}
            </div>`:``}
        </div>`},ie=``;if(!U)ie=`<div class="bh-empty-pos"><span class="muted">Open Trades</span><b>None (Flat)</b></div>`;else{let e=W>0&&G>0?`<div class="bh-pos-filters">
            <button type="button" class="bh-fbtn${this.hudPosFilter===`all`?` active`:``}" data-pfilt="all">All ${U}</button>
            <button type="button" class="bh-fbtn live${this.hudPosFilter===`live`?` active`:``}" data-pfilt="live">Live ${W}</button>
            <button type="button" class="bh-fbtn shadow${this.hudPosFilter===`shadow`?` active`:``}" data-pfilt="shadow">Sim ${G}</button>
          </div>`:``;ie=`
        <div class="bh-pos-section">
          <div class="bh-pos-hdr">
            <div class="bh-pos-hdr-l">
              <span class="bh-pos-hdr-title">OPEN TRADES <b>(${K.length})</b></span>
              <span class="bh-net-pill ${ne>=0?`up`:`down`}">${ne>=0?`+`:`-`}$${Math.abs(ne).toFixed(2)}</span>
            </div>
            <div class="bh-pos-hdr-r">
              ${e}
              <button type="button" id="bh-density-tog" class="bh-mini-tog" title="Switch between compact 1-line rows and full trade cards">${q?`Full`:`Compact`}</button>
            </div>
          </div>
          <div class="bh-pos-list">${K.map(re).join(``)}</div>
        </div>`}let ae=!this.srvSupported||this.srvState?.coinbaseEnabled!==!1&&this.srvState?.config?.coinbaseEnabled!==!1,oe=ae&&Array.isArray(this.srvState?.scans)?this.srvState.scans:[],se=new Map(oe.map(e=>[String(e.symbol),e])),ce=ae&&Array.isArray(this.srvState?.config?.watchlist)?this.srvState.config.watchlist:[],le=ae&&Array.isArray(this.srvState?.availableProducts)?this.srvState.availableProducts:[],ue=new Set([...c.map(e=>this.baseCoin(e.symbol)),...d.map(e=>this.baseCoin(e.symbol)),...H.map(([e])=>this.baseCoin(e)),...p?[this.baseCoin(p.symbol)]:[]]),de=new Set(ce),J=ce.length?ce:oe.map(e=>String(e.symbol)),Y=le.length?Array.from(new Set([...le.map(e=>e.productId),...J])):J,X=this.hudCoinsMode===`all`?Y:J,Z=this.hudCoinsOpen===null?U<4:this.hudCoinsOpen,fe=X.length?`<div class="bh-coins-wrap${Z?``:` is-collapsed`}">
          <div class="bh-coins-head">
            <button id="bh-coins-tog" type="button" class="bh-coins-tog-btn" title="Expand or collapse trading coins watchlist">
              <span>${this.hudCoinsMode===`all`?`All Coins (${de.size}/${Y.length} ON)`:`Trading Coins (${J.length})`}</span>
              ${!Z&&ue.size>0?`<span class="bh-coins-open-tag">${ue.size} open</span>`:``}
              <span class="bh-chev">${Z?`▴`:`▾`}</span>
            </button>
            ${Z&&Y.length>J.length?`<button id="bh-coins-mode" type="button" class="btn small" style="padding:0 5px;font-size:9.5px">${this.hudCoinsMode===`all`?`Traded (${J.length})`:`All (${Y.length})`}</button>`:``}
          </div>
          ${Z?`<div class="bh-coins">${X.map(e=>{let t=se.get(e),n=de.size===0||de.has(e),r=this.baseCoin(e),i=ue.has(r),a=n?t?.regime===`TREND_BULL`?`🟢`:t?.regime===`TREND_BEAR`?`🔴`:t?.regime===`RANGE`?`🟡`:t?.regime===`TRANSITION`?`🟠`:`⚪`:`○`,o=n&&t?.grade?` <b class="${t.side===`LONG`?`up`:`down`}">${t.grade}</b>`:``,s=`${t&&n?`${e}: ${t.regime} · ADX ${t.adx} · ${t.reason}`:`${e} (${n?`ON`:`OFF`})`} — Click to turn ${n?`OFF`:`ON`}`;return`<button type="button" class="bh-coin bh-tog-coin${n?``:` is-off`}${i?` is-open`:``}" data-pid="${this.esc(e)}" title="${this.esc(s)}">${a} ${this.esc(r)}${o}</button>`}).join(``)}</div>`:``}
        </div>`:``,pe=i&&this.srvState?.log?.[0]||n.log[0]||`Waiting for next closed-candle A/A+ setup...`,me=this.srvSupported&&Array.isArray(this.srvState?.enabledTraders)?this.srvState.enabledTraders.filter(e=>e in b):f(this.autoBot.cfg),he=me.length?`<div class="bh-fleet-bar">${me.map(e=>{let t=b[e];return`<span class="lux-trader-pill">${t.icon} ${t.shortName} <small class="muted">${t.timeframe}</small></span>`}).join(``)}</div>`:``;this.hud.innerHTML=`
      <div class="bh-head">
        <span class="bh-title"><span class="bh-dot${l?` on`:``}"></span>⚡ Auto-Trader <small class="muted">(${k})</small></span>
        <span class="bh-head-btns">
          <button id="bh-wide" class="btn small${this.hudWide?` active`:``}" style="padding:1px 6px" title="${this.hudWide?`Normal width (410px)`:`Expand width (540px) for easier reading`}">${this.hudWide?`⤡`:`⤢`}</button>
          ${this.srvSupported?`<button id="bh-kill" class="btn small danger" style="padding:1px 6px" title="EMERGENCY KILL-SWITCH: Pause scanner & flatten ALL open positions">🛑</button>`:``}
          <button id="bh-cfg" class="btn small" style="padding:1px 6px" title="Open Auto-Trader Settings">&#9881;&#xFE0E;</button>
          <button id="bh-min" class="btn small" style="padding:1px 6px" title="Minimize to pill">&minus;</button>
          <button id="bh-hide" class="btn small" style="padding:1px 6px" title="Hide HUD">&#10005;</button>
        </span>
      </div>
      <div class="bh-scroll">
        ${he}
        <div class="bh-stats">
          <span>${g?`Shadow`:`Today`} <b class="${T}">${D(x)}</b></span>
          <span>Closed <b class="${E}">${D(_)}</b></span>
          <span>${g?`Sim W/L`:`W/L`} <b>${S}/${C}</b></span>
          ${(()=>{let e=this.srvState?.allTimeStats?.[g?`shadow`:`real`];if(e&&Number(e.trades||0)>0){let t=Number(e.netUsd||0);return`<span>Total <b class="${t>=0?`up`:`down`}">${D(t)}</b> <small class="muted">(${e.trades})</small></span>`}return`<span>Risk <b>${r.sizingMode===`risk`?`$${w}`:`$${r.marginUsd}m`}</b></span>`})()}
        </div>
        ${ie}
        <div class="bh-thought" title="${this.esc(M)}">
          <b style="color:#7dd3fc">🧠 Thought:</b> ${this.esc(M)}
        </div>
        ${fe}
        <div class="bh-log" title="${this.esc(pe)}">${this.esc(pe)}</div>
      </div>
    `;let ge=this.hud.querySelector(`.bh-scroll`);ge&&P>0&&(ge.scrollTop=P);let _e=this.hud.querySelector(`.bh-pos-list`);_e&&ee>0&&(_e.scrollTop=ee);let Q=this.hud.querySelector(`.bh-coins`);Q&&F>0&&(Q.scrollTop=F);let ve=this.hud.querySelector(`#bh-wide`);ve&&(ve.onclick=()=>{this.hudWide=!this.hudWide;try{localStorage.setItem(`jc.botHud.wide`,this.hudWide?`1`:`0`)}catch{}this.renderHud(!0)});let $=this.hud.querySelector(`#bh-density-tog`);$&&($.onclick=()=>{let e=q?`full`:`compact`;this.hudDensity=e;try{localStorage.setItem(`jc.botHud.density`,e)}catch{}this.renderHud(!0)});for(let e of this.hud.querySelectorAll(`.bh-fbtn`))e.onclick=()=>{let t=e.dataset.pfilt;t&&(this.hudPosFilter=t,this.renderHud(!0))};for(let e of this.hud.querySelectorAll(`.bh-pos-row`))e.onclick=()=>{if(!q)return;let t=e.dataset.toggleKey;t&&(this.hudExpandedPos.has(t)?this.hudExpandedPos.delete(t):this.hudExpandedPos.add(t),this.renderHud(!0))};let ye=this.hud.querySelector(`#bh-coins-tog`);ye&&(ye.onclick=()=>{let e=!Z;this.hudCoinsOpen=e;try{localStorage.setItem(`jc.botHud.coinsOpen`,e?`1`:`0`)}catch{}this.renderHud(!0)});let be=this.hud.querySelector(`#bh-kill`);be&&(be.onclick=()=>{this.triggerFlattenAll()}),this.hud.querySelector(`#bh-cfg`).onclick=()=>{this.tab=`autobot`,this.open()},this.hud.querySelector(`#bh-min`).onclick=()=>{this.hudUserHid=!1,this.setHudMode(`min`)},this.hud.querySelector(`#bh-hide`).onclick=()=>{this.hudUserHid=!0,this.setHudMode(`off`)};let xe=this.hud.querySelector(`#bh-coins-mode`);xe&&(xe.onclick=e=>{e.stopPropagation(),this.hudCoinsMode=this.hudCoinsMode===`active`?`all`:`active`,this.renderHud(!0)});for(let e of this.hud.querySelectorAll(`.bh-go-coin`))e.onclick=t=>{t.stopPropagation();let n=e.dataset.pid;n&&this.onSwitchChart(n)};for(let e of this.hud.querySelectorAll(`.bh-tog-coin`))e.onclick=()=>{let t=e.dataset.pid;if(!t||!this.srvSupported||!this.srvState?.config)return;let n=Array.isArray(this.srvState.config.watchlist)?[...this.srvState.config.watchlist]:[],r=n.includes(t),i;if(r){if(n.length<=1){s(`Keep at least 1 active coin in the watchlist`);return}i=n.filter(e=>e!==t)}else i=[...n,t];this.srvState.config.watchlist=i,this.renderHud(!0),s(`${this.baseCoin(t)} ${r?`OFF`:`ON`} (${i.length} active)`),this.pushServerBot({watchlist:i})};for(let e of this.hud.querySelectorAll(`.bh-close-sh`))e.onclick=async t=>{t.stopPropagation();let n=e.dataset.sym;try{let e=await this.pcFetch(`/api/cb/autotrader/close_shadow`,`POST`,{symbol:n});if(e.ok){this.srvState=e.data,this.renderHud(!0);let t=document.activeElement,n=!(!t||!this.body?.contains(t)||t.tagName!==`INPUT`&&t.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!n&&this.render()}}catch{}};let Se=this.hud.querySelector(`#bh-close-prac`);Se&&p&&h>0&&(Se.onclick=e=>{if(e.stopPropagation(),n.pos!==p)return;let t=p.side===`LONG`?(h-p.entry)/p.entry:(p.entry-h)/p.entry,r=p.realizedPartUsd+p.notional*p.remFrac*(t-.0012);n.dailyPnlUsd+=r,n.tradeCount++,r>=0?(n.wins++,n.consecLosses=0):(n.losses++,n.consecLosses++),this.logBot(`Manual close ${this.baseCoin(p.symbol)} ${p.side} @ $${N(h)} → ${r>=0?`+`:``}$${r.toFixed(2)}`),this.recordLocalJournal({openedAt:p.entryBarTime||Date.now()/1e3,mode:`practice`,symbol:p.symbol||this.botSymbol||this.symbol,coin:this.baseCoin(p.symbol||this.botSymbol||this.symbol),side:p.side,grade:p.grade,score:p.score??0,regime:p.regime,tag:p.strategyTag,entry:p.entry,exit:h,exitReason:`Manual`,riskUsd:p.riskUsd??Math.max(.5,n.cfg.riskUsd),pnlUsd:r,maePct:p.maePct,mfePct:p.mfePct}),n.pos=null,this.clearBotLines(),this.saveBotState(),this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()})}loadBotState(){let e=M(),t={running:!1,cfg:{...S},dayUtc:e,lastBarTime:0,dailyPnlUsd:0,liveStartCollateral:null,wins:0,losses:0,tradesToday:0,consecLosses:0,cooldownUntilMs:0,maeSum:0,mfeSum:0,tradeCount:0,pos:null,liveTrade:null,log:[]};try{let n=localStorage.getItem(E);if(!n)return t;let r=JSON.parse(n),i=r.dayUtc===e;return{...t,cfg:{...S,...r.cfg||{}},dayUtc:e,dailyPnlUsd:i&&Number(r.dailyPnlUsd)||0,liveStartCollateral:i&&Number.isFinite(Number(r.liveStartCollateral))?Number(r.liveStartCollateral):null,wins:i&&Number(r.wins)||0,losses:i&&Number(r.losses)||0,tradesToday:i&&Number(r.tradesToday)||0,consecLosses:i&&Number(r.consecLosses)||0,cooldownUntilMs:i&&Number(r.cooldownUntilMs)||0,maeSum:i&&Number(r.maeSum)||0,mfeSum:i&&Number(r.mfeSum)||0,tradeCount:i&&Number(r.tradeCount)||0,pos:r.pos&&typeof r.pos.entry==`number`&&r.pos.entry>0?r.pos:null,liveTrade:r.liveTrade&&typeof r.liveTrade.symbol==`string`?r.liveTrade:null,log:Array.isArray(r.log)?r.log.slice(0,20):[]}}catch{return t}}saveBotState(){try{let e=this.autoBot;localStorage.setItem(E,JSON.stringify({cfg:e.cfg,dayUtc:e.dayUtc,dailyPnlUsd:e.dailyPnlUsd,liveStartCollateral:e.liveStartCollateral,wins:e.wins,losses:e.losses,tradesToday:e.tradesToday,consecLosses:e.consecLosses,cooldownUntilMs:e.cooldownUntilMs,maeSum:e.maeSum,mfeSum:e.mfeSum,tradeCount:e.tradeCount,pos:e.pos,liveTrade:e.liveTrade,log:e.log.slice(0,20)}))}catch{}}grid={running:!1,liveMode:!1,lower:0,upper:0,grids:10,budgetUsd:100,leverage:10,stopOutPct:1.5,levels:[],lastIdx:-1,fills:0,netGrids:0,realizedUsd:0,lastPrice:0};attachTo(e){this.seriesList.push(e)}setContext(e,t){let n=e!==this.symbol;if(this.symbol=e,this.candles=t,t&&t.c.length&&(this.lastPrice=t.c[t.c.length-1]),n){this.whaleLines.length&&this.clearWhaleLines(),this.btMarkersActive&&this.clearBtMarkers(),this.lastWfResult=null,this.lastEval=null,this.lastExecEval=null,this.lastEvalBarKey=``,this.grid.running?this.gridSymbol===e?this.drawGridLines():this.gridLines.length&&this.clearGridLines():(this.grid.lower=0,this.grid.upper=0,this.gridLines.length&&this.clearGridLines());let t=this.autoBot.pos;t&&t.symbol!==e?this.clearBotLines():t&&t.symbol===e&&this.lastPrice>0&&this.syncBotLines(this.lastPrice)}}onLiveTick(e){!Number.isFinite(e)||e<=0||(this.lastPrice=e,this.grid.running&&this.grid.levels.length&&(!this.gridSymbol||this.gridSymbol===this.symbol)&&this.stepGrid(e),this.autoBot.running&&(!this.botSymbol||this.botSymbol===this.symbol)&&this.stepAutoBot(e),this.hudMode!==`off`&&this.renderHud(!1))}logBot(e){let t=new Date().toTimeString().slice(0,5);this.autoBot.log.unshift(`${t} · ${e}`),this.autoBot.log.length>20&&this.autoBot.log.pop(),this.saveBotState()}clearBotLines(){for(let{series:e,line:t}of this.botLines)try{e.removePriceLine(t)}catch{}this.botLines=[],this.lastBotLineKey=``}syncBotLines(t){let n=this.autoBot.pos;if(!n||this.autoBot.cfg.liveMode||n.symbol&&n.symbol!==this.symbol){this.botLines.length&&this.clearBotLines();return}let r=n.side===`LONG`,i=n.notional*n.remFrac/Math.max(1e-9,n.entry),a=e=>{let t=(r?e-n.entry:n.entry-e)*i;return`${t>=0?`+`:`-`}$${Math.abs(t).toFixed(2)}`},o=(r?t-n.entry:n.entry-t)*i+n.realizedPartUsd,s=`${n.side}|${N(n.entry)}|${N(n.stop)}|${n.tp1Done}|${Math.round(o*10)}`;if(s===this.lastBotLineKey)return;this.lastBotLineKey=s,this.clearBotLines();let c=(t,n,r,i)=>{if(!(!Number.isFinite(t)||t<=0))for(let a of this.seriesList){let o=a.createPriceLine({price:t,color:n,lineWidth:i?1:2,lineStyle:i?e.Dashed:e.Solid,axisLabelVisible:!0,title:r});this.botLines.push({series:a,line:o})}};c(n.entry,r?`#38bdf8`:`#f472b6`,`🤖 BOT ${n.side} ${n.grade} (${o>=0?`+`:``}$${o.toFixed(2)})`,!1),c(n.stop,n.activated?`#fb923c`:`#ef4444`,`🤖 BOT ${n.activated?`TRAIL`:`SL`} (${a(n.stop)})`,!0),n.tp1Done||c(n.tp1,`#34d399`,`🤖 BOT TP1 35% (${a(n.tp1)})`,!0),n.regime===`RANGE`&&c(n.tp2,`#10b981`,`🤖 BOT TP2 (${a(n.tp2)})`,!0),n.liqPrice>0&&c(n.liqPrice,`#ff1744`,`🤖 BOT LIQ`,!0)}clearBtMarkers(){for(let e of this.btMarkerPlugins)try{e.setMarkers([])}catch{}this.btMarkersActive=!1}plotBtMarkers(e){if(this.clearBtMarkers(),!e.trades.length)return;let n=[];for(let t of e.trades)n.push({time:t.entryTime,position:t.side===`LONG`?`belowBar`:`aboveBar`,color:t.side===`LONG`?`#2ee59d`:`#ef5350`,shape:t.side===`LONG`?`arrowUp`:`arrowDown`,text:`${t.side===`LONG`?`B`:`S`} ${t.grade}`}),n.push({time:t.exitTime,position:t.side===`LONG`?`aboveBar`:`belowBar`,color:t.pnlUsd>=0?`#38bdf8`:`#fb923c`,shape:`circle`,text:`${t.pnlUsd>=0?`+`:``}$${t.pnlUsd.toFixed(1)}`});n.sort((e,t)=>Number(e.time)-Number(t.time));let r=this.seriesList.find(e=>{try{return e.options().visible!==!1}catch{return!0}})??this.seriesList[0];if(!r)return;let i=this.btMarkerBySeries.get(r);i?i.setMarkers(n):(i=t(r,n),this.btMarkerBySeries.set(r,i),this.btMarkerPlugins.push(i)),this.btMarkersActive=!0}refreshLiveEval(){let e=this.candles;if(!e||e.c.length<36)return;let t=e.c.length-2,n=t>0?e.t[t]-e.t[t-1]:0,r=this.autoBot.cfg,i=g(r.traders),a=f({traders:i}),o=`${this.symbol}|${n}|${e.t[t]}|${this.previewTrader}|${a.join(`,`)}|${r.smartAuto}|${r.brain}|${r.direction}|${r.minGrade}|${r.minRr}|${r.maxLeverage}|${r.antiChase}|${r.whaleFilter}|${r.fundingFilter}|${r.sessionOnly}|${r.skipWeekends}`;if(o===this.lastEvalBarKey&&this.lastEval)return;this.lastEvalBarKey=o;let s=m(e),l={aiScore:this.getAiSignal().score,fundingRatePct:this.getLiveFunding(),bubbles:this.getLiveBubbles()},u=c(r,this.previewTrader),p=d(e,s,t,u,l);if(this.lastEval=p,a.length===0){this.lastExecEval=null;return}let h=null;for(let n of a){let i=n===this.previewTrader?p:d(e,s,t,c(r,n),l);i.setup&&(!h?.setup||i.setup.score>h.setup.score)&&(h=i)}this.lastExecEval=h}effectiveDailyPnl(){let e=this.autoBot;return e.cfg.liveMode&&e.liveTrade?e.dailyPnlUsd+e.liveTrade.lastPnl:e.dailyPnlUsd}lastLockBeatMs=0;async browserLock(e){try{let t=await this.pcFetch(`/api/cb/autotrader/browser_lock`,`POST`,{active:e});return t.status===404?{ok:!0}:t.ok?t.data:{ok:!1,error:`Single-Bot Lock check failed (HTTP ${t.status})`}}catch{return this.srvSupported?{ok:!1,error:`Could not reach PC server for Single-Bot Lock check.`}:{ok:!0}}}async sendGuardPlan(e,t){try{await n(`guard/plan`,{symbol:e,...t})}catch{}}trackLiveTrade(){let e=this.autoBot,t=e.liveTrade;if(!t)return;let n=this.getActiveCbProduct();if(n&&n!==t.symbol)return;let r=this.getCbPosition(),i=Date.now();if(r&&r.symbol===t.symbol&&r.side===t.side){if(t.lastPnl=r.pnlUsd,r.mark>0){t.lastPrice=r.mark;let e=t.entry||r.entry;if(e>0){let n=t.side===`LONG`?(r.mark-e)/e*100:(e-r.mark)/e*100;n<0?t.maePct=Math.max(t.maePct||0,-n):t.mfePct=Math.max(t.mfePct||0,n)}}t.lastSeenAt=i;return}if(i-t.lastSeenAt<15e3||i-t.openedAt<2e4)return;let a={...t};e.liveTrade=null,this.saveBotState();let o=t=>{e.dailyPnlUsd+=t,e.tradeCount++,t>0?(e.wins++,e.consecLosses=0):t<0&&(e.losses++,e.consecLosses++,e.cfg.cooldownMins>0&&(e.cooldownUntilMs=Date.now()+e.cfg.cooldownMins*6e4)),this.logBot(`REAL ${a.side} ${this.baseCoin(a.symbol)} (${a.grade}) closed → ${t>=0?`+`:``}$${t.toFixed(2)} (loss streak ${e.consecLosses})`),this.recordLocalJournal({openedAt:a.openedAt/1e3,mode:`real`,symbol:a.symbol,coin:this.baseCoin(a.symbol),side:a.side,grade:a.grade,score:a.score??0,regime:a.regime??`UNKNOWN`,tag:a.tag??``,entry:a.entry??0,exit:a.lastPrice??a.entry??0,exitReason:`Closed`,riskUsd:a.riskUsd??e.cfg.riskUsd,pnlUsd:t,maePct:a.maePct??0,mfePct:a.mfePct??0}),this.saveBotState(),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()},s=Math.max(0,a.openedAt/1e3-15);this.pcFetch(`/api/cb/realized_pnl?product_id=${encodeURIComponent(a.symbol)}&since=${s.toFixed(0)}`,`GET`).then(e=>{let t=e?.ok&&typeof e.data?.pnlUsd==`number`&&Number.isFinite(e.data.pnlUsd)?e.data.pnlUsd:null;o(t===null?a.lastPnl:t)}).catch(()=>o(a.lastPnl))}stepAutoBot(e){let t=this.autoBot,n=t.cfg,r=this.candles;if(!r||r.c.length<36)return;let i=M();if(t.dayUtc!==i&&(t.dayUtc=i,t.dailyPnlUsd=0,t.wins=0,t.losses=0,t.tradesToday=0,t.consecLosses=0,t.liveStartCollateral=this.getCbCollateral(),this.saveBotState()),n.liveMode){this.trackLiveTrade();let e=Date.now();e-this.lastLockBeatMs>3e4&&(this.lastLockBeatMs=e,this.browserLock(!0).then(e=>{!e.ok&&this.autoBot.running&&this.autoBot.cfg.liveMode&&(this.autoBot.running=!1,this.logBot(`🛑 Single-Bot Lock lost (${e.error||`24/7 Scanner active`}) — Browser Bot paused.`),s(`🛑 Browser Auto-Trader paused: Single-Bot Lock lost.`),this.renderHud(!0))}))}let a=this.effectiveDailyPnl(),o=n.liveMode?!!t.liveTrade||this.hasOpenCbPosition():!!t.pos;if(n.maxDailyLossUsd>0&&a<=-n.maxDailyLossUsd&&o&&!t.pos)return;if(n.maxDailyLossUsd>0&&a<=-n.maxDailyLossUsd&&!o){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🛑 Daily Loss Limit (-$${Math.abs(a).toFixed(2)}) hit — Bot paused for today.`),s(`🛑 Auto-Trader hit Daily Safety Limit and paused.`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}if(n.dailyProfitLockUsd>0&&!o&&a>=n.dailyProfitLockUsd){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🏆 Daily Profit Goal (+$${a.toFixed(2)}) reached after trade closed — No more new entries today!`),s(`🏆 Auto-Trader hit Daily Profit Goal (+$${a.toFixed(2)})!`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}if(n.maxConsecLosses>0&&!o&&t.consecLosses>=n.maxConsecLosses){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🛑 ${t.consecLosses} losses in a row — Auto-paused to avoid chop bleed.`),s(`🛑 Auto-Trader paused after losing streak.`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}let l=r.t[r.t.length-1];if(!n.liveMode&&t.pos){t.pos.symbol&&t.pos.symbol!==this.symbol||this.managePracticePosition(e,l);return}if(l===t.lastBarTime)return;if(t.lastBarTime=l,this.refreshLiveEval(),n.maxTradesPerDay>0&&t.tradesToday>=n.maxTradesPerDay||Date.now()<t.cooldownUntilMs){let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}let u=f({traders:g(n.traders)});if(u.length===0){let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}let d=this.lastExecEval;if(!d?.setup||!u.includes(d.setup.trader)){let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}let m=d.setup,_=c(n,m.trader);{let t=m.side===`LONG`,n=t?e-m.sl:m.sl-e,r=t?m.tp2-e:e-m.tp2,i=t?m.tp1-e:e-m.tp1,a=n>0?r/n:0,o=_.minFeeTp1Pct??.42;if(n<=0||a<_.minRr||i/e*100<o){this.logBot(`Skipped [${b[m.trader].shortName}] ${m.grade} ${m.side}: price moved since close (live R:R ${a.toFixed(2)} < ${_.minRr})`);let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}}let y=v(_,m.grade,e,m.sl,this.effectiveDailyPnl(),t.consecLosses,m.atrPct),x=m.side===`LONG`?`BUY`:`SELL`;if(n.liveMode){if(!this.onLiveGridOrder){this.logBot(`Coinbase order bridge not ready`);return}if(t.liveTrade||this.hasOpenCbPosition())return;if(!this.getAutoPilotOn()){this.logBot(`Skipped ${m.grade} ${m.side}: 24/7 Auto-Pilot is OFF — real trades are never opened without stop management.`);return}let i=this.getActiveCbProduct();if(i&&this.baseCoin(i)!==this.baseCoin(this.symbol)){this.logBot(`Skipped ${m.side}: chart (${this.symbol}) ≠ Coinbase product (${i})`);return}let a=Date.now();t.liveTrade={symbol:i,side:m.side,grade:m.grade,score:m.score,regime:m.regime,tag:m.strategyTag,entry:e,lastPrice:e,riskUsd:y.expectedRiskUsd,maePct:0,mfePct:0,openedAt:a,lastPnl:0,lastSeenAt:a},this.saveBotState(),this.logBot(`🔥 ${m.grade} ${m.side} (${m.strategyTag}) · Risk $${y.expectedRiskUsd.toFixed(2)} · $${y.notionalUsd.toFixed(0)} (${y.leverage}x) → Coinbase`),s(`⚡ Quant Bot ${m.grade} ${m.side} ($${y.notionalUsd.toFixed(0)} @ ${y.leverage}x)`);let o=this.onLiveGridOrder,c=p(n),l=r.t.length>=2?Math.max(60,Math.round(r.t[r.t.length-1]-r.t[r.t.length-2])):1800;this.sendGuardPlan(i,{side:m.side,sl:m.sl,tp1:m.tp1,tp2:m.tp2,regime:m.regime,grade:m.grade,tp1SkimPct:c.tp1SkimPct??0,actR:2,tfSec:l,riskUsd:y.expectedRiskUsd,source:`browser-bot`}).then(()=>o(x,y.notionalUsd,y.leverage)).then(()=>{t.tradesToday++,this.saveBotState(),this.logBot(`LIVE ${m.side} filled! Auto-Pilot follows the bot's SL + exchange backup stop.`);let e=document.activeElement,n=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!n&&this.render()}).catch(e=>{t.liveTrade=null,this.sendGuardPlan(i,{clear:!0}),this.saveBotState(),this.logBot(`Order error: ${e.message}`);let n=document.activeElement,r=!(!n||!this.body?.contains(n)||n.tagName!==`INPUT`&&n.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render()})}else{let n=h(e,m.side===`LONG`,y.leverage);t.tradesToday++,t.pos={symbol:this.symbol,markPrice:e,atrPct:d.atrPct||.5,side:m.side,grade:m.grade,score:m.score,riskUsd:y.expectedRiskUsd,regime:m.regime,strategyTag:m.strategyTag,entry:e,entryBarTime:l,barsHeld:0,lastBarTime:l,sl:m.sl,stop:m.sl,tp1:m.tp1,tp2:m.tp2,liqPrice:n,notional:y.notionalUsd,leverage:y.leverage,remFrac:1,realizedPartUsd:0,extreme:e,activated:!1,beHit:!1,tp1Done:!1,maePct:0,mfePct:0},this.syncBotLines(e),this.saveBotState(),this.logBot(`🔥 ${m.grade} ${m.side} (${m.strategyTag}) @ $${N(e)} · Risk $${y.expectedRiskUsd.toFixed(2)} (${y.leverage}x) · SL $${N(m.sl)} · R:R ${m.rr.toFixed(1)}`),s(`⚡ Practice Bot ${m.grade} ${m.side} @ $${N(e)}`);let r=document.activeElement,i=!(!r||!this.body?.contains(r)||r.tagName!==`INPUT`&&r.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!i&&this.render()}}managePracticePosition(e,t){let n=this.autoBot,r=n.cfg,i=n.pos;if(!i||!Number.isFinite(e)||e<=0)return;let a=i.side===`LONG`;i.markPrice=e,t&&t!==i.lastBarTime&&(i.lastBarTime=t,i.barsHeld++);let o=a?(e-i.entry)/i.entry*100:(i.entry-e)/i.entry*100;o<0&&-o>i.maePct&&(i.maePct=-o),o>i.mfePct&&(i.mfePct=o),a&&e>i.extreme&&(i.extreme=e),!a&&e<i.extreme&&(i.extreme=e);let s=(i.symbol===this.symbol?this.lastEval?.atrPct:i.atrPct)||i.atrPct||.5;i.atrPct=s;let c=p(r),l=Math.max(0,Math.min(.8,(c.tp1SkimPct??0)/100));if(l>0&&!i.tp1Done&&(a?e>=i.tp1:e<=i.tp1)){let e=a?(i.tp1-i.entry)/i.entry:(i.entry-i.tp1)/i.entry,t=i.notional*l*(e-.0007999999999999999);i.realizedPartUsd+=t,i.remFrac-=l,i.tp1Done=!0,this.logBot(`Skimmed ${Math.round(l*100)}% at TP1 on ${this.baseCoin(i.symbol)} @ $${N(i.tp1)} (+$${t.toFixed(2)})`)}let u=a?(i.extreme-i.entry)/i.entry*100:(i.entry-i.extreme)/i.entry*100,d=a?i.entry*1.0014:i.entry*.9986,f=Math.abs(i.entry-i.sl)/Math.max(1e-9,i.entry)*100,m=f>0?Math.max(.75,f*2):Math.max(.55,s*1);if(!i.activated&&u>=m&&(a?e>d:e<d)&&(i.activated=!0,i.beHit=!0,i.stop=a?Math.max(i.stop,d):Math.min(i.stop,d)),i.activated){let e=u>=Math.max(2,s*3.5)?Math.max(.3,s*.6):u>=Math.max(1.2,s*2)?Math.max(.4,s*.9):Math.max(.55,s*1.3),t=a?i.extreme*(1-e/100):i.extreme*(1+e/100),n=a?Math.max(t,d):Math.min(t,d);a&&n>i.stop&&(i.stop=n),!a&&n<i.stop&&(i.stop=n)}i.symbol===this.symbol&&this.syncBotLines(e);let h=a?e<=i.stop:e>=i.stop,g=i.regime===`RANGE`&&(a?e>=i.tp2:e<=i.tp2);if(h||g){let t=a?(e-i.entry)/i.entry:(i.entry-e)/i.entry,o=i.realizedPartUsd+i.notional*i.remFrac*(t-.0012),s=g?`TP2`:i.activated?`Trail`:`SL`;n.dailyPnlUsd+=o,n.maeSum+=i.maePct,n.mfeSum+=i.mfePct,n.tradeCount++,o>=0?(n.wins++,n.consecLosses=0):(n.losses++,n.consecLosses++,r.cooldownMins>0&&(n.cooldownUntilMs=Date.now()+r.cooldownMins*6e4)),this.logBot(`${s} closed ${this.baseCoin(i.symbol)} ${i.side} (${i.grade}) @ $${N(e)} → ${o>=0?`+`:``}$${o.toFixed(2)} (MAE ${i.maePct.toFixed(2)}% / MFE ${i.mfePct.toFixed(2)}%)`),this.recordLocalJournal({openedAt:i.entryBarTime||Date.now()/1e3,mode:`practice`,symbol:i.symbol||this.botSymbol||this.symbol,coin:this.baseCoin(i.symbol||this.botSymbol||this.symbol),side:i.side,grade:i.grade,score:i.score??0,regime:i.regime,tag:i.strategyTag,entry:i.entry,exit:e,exitReason:s,riskUsd:i.riskUsd??Math.max(.5,r.riskUsd),pnlUsd:o,maePct:i.maePct,mfePct:i.mfePct}),n.pos=null,this.clearBotLines(),this.saveBotState(),this.hudMode!==`off`&&this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()}}async pollBackgroundPracticePos(){let e=this.autoBot.pos;if(!e||this.autoBot.cfg.liveMode||!e.symbol||e.symbol===this.symbol)return;let t=this.baseCoin(e.symbol),r={GOLD:`XAUUSDT`,SILVER:`XAGUSDT`,PAXG:`PAXGUSDT`}[t]??`${t}USDT`;try{let t=0,i=await fetch(`https://fapi.binance.com/fapi/v1/ticker/price?symbol=${encodeURIComponent(r)}`);if(i.ok){let e=await i.json();t=Number(e?.price)||0}if(!(t>0)&&e.symbol.startsWith(`CB:`)){let r=await n(`account`,{productId:e.symbol.slice(3)}).catch(()=>null);t=Number(r?.price)||0}Number.isFinite(t)&&t>0&&(this.managePracticePosition(t),this.hudMode!==`off`&&this.renderHud(!0))}catch{}}init(){if(this.btn&&this.modal&&this.body){this.btn.onclick=()=>this.open(),document.getElementById(`bw-close`).onclick=()=>this.close(),this.modal.addEventListener(`click`,e=>{e.target===this.modal&&this.close()}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.modal&&!this.modal.classList.contains(`hidden`)&&this.close()});for(let e of this.modal.querySelectorAll(`.bw-tab`))e.onclick=()=>{this.tab=e.dataset.tab;for(let t of this.modal.querySelectorAll(`.bw-tab`))t.classList.toggle(`active`,t===e);this.render(),this.tab===`whales`&&!this.whales.length&&!this.whalesLoading&&this.loadWhales(),this.tab===`backtest`&&this.srvSupported&&this.fetchServerBacktest(),this.tab===`journal`&&this.srvSupported&&this.fetchServerJournal()};this.fetchServerBot(),this.renderHud(!0),window.addEventListener(`jc:hud-min-all`,()=>{this.hudMode===`open`&&this.setHudMode(`min`)}),window.addEventListener(`jc:hud-expand`,e=>{e?.detail?.id!==`bot`&&i()&&this.hudMode===`open`&&this.setHudMode(`min`)}),clearInterval(this.hudBgTimer),this.hudBgTimer=window.setInterval(()=>{!document.hidden&&(this.hudMode!==`off`||this.srvState?.running)&&(this.fetchServerBot(),this.renderHud(!0)),this.autoBot.pos&&this.autoBot.pos.symbol!==this.symbol&&this.pollBackgroundPracticePos(),(this.autoBot.running&&this.autoBot.cfg.liveMode||this.grid.running&&this.grid.liveMode)&&Date.now()-this.lastLockBeatMs>3e4&&(this.lastLockBeatMs=Date.now(),this.browserLock(!0).then(e=>{e.ok||(this.autoBot.running&&this.autoBot.cfg.liveMode&&(this.autoBot.running=!1,this.logBot(`🛑 Single-Bot Lock lost (${e.error||`24/7 Scanner active`}) — paused.`)),this.grid.running&&this.grid.liveMode&&(this.grid.running=!1,this.clearGridLines()),s(`🛑 Browser Real Bot paused: Single-Bot Lock lost.`),this.renderHud(!0))}))},5e3)}}srvSyncSeq=0;async fetchServerBot(){if(!this.isLocalPcHost()&&!this.pcLink&&!o()){this.srvSupported=!1,this.srvState=null;return}let e=this.srvSyncSeq;try{let t=await this.pcFetch(`/api/cb/autotrader`,`GET`);if(e!==this.srvSyncSeq)return;if(!t.ok){this.srvPollFailCount++,(!this.srvState||this.srvPollFailCount>=3)&&(this.srvSupported=!1),!this.isLocalPcHost()&&this.pcLink&&(this.pcLinkErr=t.status===403?`Invalid pairing token — re-pair from PC`:`PC server error (HTTP ${t.status})`,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()),this.emitPcLinkChangeIfNeeded();return}this.srvPollFailCount=0,this.srvSupported=!0,this.pcLinkErr=``,this.srvState=t.data,this.emitPcLinkChangeIfNeeded();let n=this.srvState?.config;n&&(n.traders&&typeof n.traders==`object`&&(this.autoBot.cfg.traders=g(n.traders)),typeof n.autoScaleEquity==`boolean`&&(this.autoBot.cfg.autoScaleEquity=n.autoScaleEquity),typeof n.pyramidOn==`boolean`&&(this.autoBot.cfg.pyramidOn=n.pyramidOn),Number(n.pyramidMaxAdds)>0&&(this.autoBot.cfg.pyramidMaxAdds=Math.max(1,Math.min(5,Math.round(Number(n.pyramidMaxAdds))))),Number(n.pyramidScalePct)>0&&(this.autoBot.cfg.pyramidScalePct=Math.max(20,Math.min(100,Number(n.pyramidScalePct)))),this.isLocalPcHost()||(typeof n.smartAuto==`boolean`&&(this.autoBot.cfg.smartAuto=n.smartAuto),Number(n.marginUsd)>0&&(this.autoBot.cfg.marginUsd=Number(n.marginUsd)),Number(n.maxDailyLossUsd)>0&&(this.autoBot.cfg.maxDailyLossUsd=Number(n.maxDailyLossUsd)),typeof n.riskProfile==`string`&&(this.autoBot.cfg.riskProfile=y(n.riskProfile).profile),typeof n.regimeScaling==`boolean`&&(this.autoBot.cfg.regimeScaling=n.regimeScaling)),this.saveBotState()),this.isLocalPcHost()&&!this.remoteInfo&&this.fetchRemoteInfo();let r=document.activeElement,a=!(!r||!this.body?.contains(r)||r.tagName!==`INPUT`&&r.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!a&&this.render(),this.srvState?.running&&this.hudMode===`off`&&!this.hudUserHid?this.setHudMode(i()?`min`:`open`):this.hudMode!==`off`&&this.renderHud(!0)}catch(e){this.srvPollFailCount++,(!this.srvState||this.srvPollFailCount>=3)&&(this.srvSupported=!1),!this.isLocalPcHost()&&this.pcLink&&(this.pcLinkErr=`Cannot reach PC (${e.message||`offline`}) — make sure Start.bat & Wi-Fi/Tailscale are on`,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()),this.emitPcLinkChangeIfNeeded()}}async pushServerBot(e){this.srvSyncSeq++;try{let t=await this.pcFetch(`/api/cb/autotrader`,`POST`,e);if(!t.ok)throw Error(t.data?.detail||`HTTP ${t.status}`);this.srvSupported=!0,this.pcLinkErr=``,this.srvState=t.data,this.srvState?.error&&alert(String(this.srvState.error)),this.srvState?.running&&this.hudMode===`off`?this.setHudMode(`open`):this.renderHud(!0),this.render()}catch(e){s(`24/7 PC Scanner err: ${e.message}`)}}async fetchPreflight(){this.srvPreflightLoading=!0,this.render();try{let e=await this.pcFetch(`/api/cb/autotrader/preflight`,`GET`);if(!e.ok)throw Error(e.data?.detail||`HTTP ${e.status}`);this.srvPreflight=e.data}catch(e){this.srvPreflight={readyForLive:!1,blockers:[`Preflight unreachable: ${e.message}`],warnings:[]}}finally{this.srvPreflightLoading=!1,this.render()}}async resetDdLock(){if(confirm(`Reset the Peak-Equity Total Drawdown Kill-Switch and anchor peak equity to current balance?`))try{let e=await this.pcFetch(`/api/cb/autotrader/reset_dd_lock`,`POST`,{});if(!e.ok)throw Error(e.data?.detail||`HTTP ${e.status}`);this.srvState=e.data,s(`Total Drawdown Lock reset & peak equity re-anchored.`),this.render()}catch(e){s(`Reset DD Lock err: ${e.message}`)}}async fetchServerBacktest(){try{let e=await this.pcFetch(`/api/cb/backtest`,`GET`);if(!e.ok)return;if(this.srvBtState=e.data,this.srvBtState?.running&&!this.modal?.classList.contains(`hidden`)?this.srvBtTimer||=window.setInterval(()=>{this.fetchServerBacktest()},1200):this.srvBtTimer&&=(clearInterval(this.srvBtTimer),void 0),!this.modal?.classList.contains(`hidden`)&&this.tab===`backtest`){let e=this.body?.querySelector(`#srv-bt-wrap`);e?(e.innerHTML=this.renderServerBacktestCard(),this.bindServerBacktestCard()):this.render()}}catch{}}async startServerBacktest(){try{let e=p(this.autoBot.cfg),t=Array.isArray(this.srvState?.config?.watchlist)&&this.srvState.config.watchlist.length?this.srvState.config.watchlist:void 0,n=await this.pcFetch(`/api/cb/backtest`,`POST`,{days:this.srvBtDays,timeframe:this.srvBtTf,trader:this.srvBtTrader,traders:g(this.autoBot.cfg.traders),watchlist:t,smartAuto:e.smartAuto,brain:e.brain,direction:e.direction,sizingMode:e.sizingMode,riskUsd:e.riskUsd,marginUsd:e.marginUsd,riskProfile:y(this.autoBot.cfg.riskProfile).profile,regimeScaling:this.autoBot.cfg.regimeScaling!==!1,maxLeverage:e.maxLeverage,minRr:e.minRr,minGrade:e.minGrade,antiChase:e.antiChase,fundingFilter:e.fundingFilter,sessionOnly:!1,skipWeekends:!1,maxTradesPerDay:e.maxTradesPerDay,cooldownMins:e.cooldownMins});if(!n.ok)throw Error(n.data?.detail||`HTTP ${n.status}`);this.srvBtState=n.data,this.srvBtTimer||=window.setInterval(()=>{this.fetchServerBacktest()},1200),this.render()}catch(e){s(`Server backtest error: ${e.message}`)}}async fetchServerJournal(){try{let e=await this.pcFetch(`/api/cb/journal`,`GET`);if(!e.ok)return;let t=e.data;this.srvJournalEntries=Array.isArray(t?.entries)?t.entries:[],!this.modal?.classList.contains(`hidden`)&&this.tab===`journal`&&this.render()}catch{}}async fetchDailySummaryDay(e){if(e){this.dailySummaryLoading=!0,this.render();try{let t=await this.pcFetch(`/api/cb/autotrader/daily_summary?day=${encodeURIComponent(e)}`,`GET`);t.ok&&t.data?.summary&&(this.dailySummaryCache[e]=t.data.summary)}catch{}this.dailySummaryLoading=!1,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()}}open(){this.modal.classList.remove(`hidden`),this.render(),this.fetchServerBot(),this.srvSupported&&(this.tab===`backtest`&&this.fetchServerBacktest(),this.tab===`journal`&&this.fetchServerJournal()),clearInterval(this.srvPollTimer),this.srvPollTimer=window.setInterval(()=>{!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.fetchServerBot(),!this.modal?.classList.contains(`hidden`)&&this.tab===`journal`&&this.srvSupported&&this.fetchServerJournal()},8e3),this.tab===`whales`&&!this.whales.length&&!this.whalesLoading&&this.loadWhales()}close(){this.modal.classList.add(`hidden`),clearInterval(this.srvPollTimer),this.srvBtTimer&&=(clearInterval(this.srvBtTimer),void 0)}async loadWhales(){this.whalesLoading=!0,this.whalesErr=``,this.render();try{let e=await fetch(w);if(!e.ok)throw Error(`Leaderboard HTTP ${e.status}`);let t=((await e.json()).leaderboardRows||[]).map(e=>{let t=e.windowPerformances||[],n=t.find(e=>e[0]===`month`)?.[1]??t.find(e=>e[0]===`allTime`)?.[1];return{addr:String(e.ethAddress||``),name:String(e.displayName||``).trim()||`${String(e.ethAddress||``).slice(0,6)}…${String(e.ethAddress||``).slice(-4)}`,monthPnl:Number(n?.pnl||0),acctVal:Number(e.accountValue||0)}}).filter(e=>e.addr&&e.acctVal>=5e4&&e.monthPnl>0).sort((e,t)=>t.monthPnl-e.monthPnl).slice(0,18),n=await Promise.all(t.map(async e=>{try{let t=await fetch(T,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({type:`clearinghouseState`,user:e.addr})});if(!t.ok)return[];let n=(await t.json()).assetPositions||[],r=[];for(let t of n){let n=t.position;if(!n)continue;let i=Number(n.szi||0);if(Math.abs(i)<=0)continue;let a=Number(n.entryPx||0),o=Math.abs(Number(n.positionValue||i*a));o<5e3||r.push({trader:e.name,address:e.addr,monthPnl:e.monthPnl,coin:String(n.coin||``),side:i>=0?`LONG`:`SHORT`,entryPx:a,liqPx:Number(n.liquidationPx||0),leverage:Math.max(1,Math.round(Number(n.leverage?.value||5))),posUsd:o,uPnl:Number(n.unrealizedPnl||0)})}return r}catch{return[]}}));this.whales=n.flat().sort((e,t)=>t.posUsd-e.posUsd).slice(0,30)}catch(e){this.whalesErr=e.message}finally{this.whalesLoading=!1,this.render()}}clearWhaleLines(){for(let{series:e,line:t}of this.whaleLines)try{e.removePriceLine(t)}catch{}this.whaleLines=[]}async plotWhale(t){let n=++this.whalePlotSeq,r=this.baseCoin(this.symbol);if(t.coin.toUpperCase()!==r){s(`Switch chart to ${t.coin} first (currently viewing ${r}) to plot ${t.trader}'s levels.`);return}this.clearWhaleLines();let i=(t,n,r,i)=>{if(!(!Number.isFinite(t)||t<=0))for(let a of this.seriesList){let o=a.createPriceLine({price:t,color:n,lineWidth:i?1:2,lineStyle:i?e.Dashed:e.Solid,axisLabelVisible:!0,title:r});this.whaleLines.push({series:a,line:o})}};i(t.entryPx,t.side===`LONG`?`#2ee59d`:`#ef5350`,`🐋 ${t.trader} ${t.side} ${t.coin} (${t.leverage}x)`,!1),t.liqPx>0&&i(t.liqPx,`#f87171`,`🐋 ${t.trader} LIQ`,!0);let a=0,o=0;try{let e=await fetch(T,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({type:`frontendOpenOrders`,user:t.address})});if(n!==this.whalePlotSeq||t.coin.toUpperCase()!==this.baseCoin(this.symbol))return;if(e.ok){let n=await e.json();for(let e of n){if(String(e.coin||``).toUpperCase()!==t.coin.toUpperCase())continue;let n=Number(e.triggerPx)||Number(e.limitPx)||0;if(!(n>0))continue;let r=String(e.orderType||``).toLowerCase().includes(`stop`)||(t.side===`LONG`?n<t.entryPx:n>t.entryPx);e.reduceOnly&&(r?(o++,i(n,`#fb923c`,`🐋 ${t.trader} SL`,!0)):(a++,i(n,`#34d399`,`🐋 ${t.trader} TP`,!0)))}}}catch{}let c=a||o?` + ${a} TP / ${o} SL`:` (trader has no TP/SL set on exchange)`;s(`🐋 Plotted ${t.trader}'s ${t.coin} ${t.side} @ $${t.entryPx.toLocaleString()}${c}`),!this.modal?.classList.contains(`hidden`)&&this.tab===`whales`&&this.render()}clearGridLines(){for(let{series:e,line:t}of this.gridLines)try{e.removePriceLine(t)}catch{}this.gridLines=[]}drawGridLines(){if(this.clearGridLines(),!this.grid.running||!this.grid.levels.length)return;let t=this.lastPrice;for(let n of this.grid.levels){let r=n<t;for(let t of this.seriesList){let i=t.createPriceLine({price:n,color:r?`rgba(46,229,157,0.45)`:`rgba(239,83,80,0.45)`,lineWidth:1,lineStyle:e.Dotted,axisLabelVisible:!1,title:``});this.gridLines.push({series:t,line:i})}}}gridOrderInFlight=!1;gridToken=0;stepGrid(e){let t=this.grid,i=t.lower*(1-t.stopOutPct/100),a=t.upper*(1+t.stopOutPct/100);if(t.stopOutPct>0&&(e<=i||e>=a)){let e=t.liveMode;if(t.running=!1,this.gridToken++,this.gridOrderInFlight=!1,this.clearGridLines(),e){let e=this.getActiveCbProduct();e&&this.baseCoin(e)===this.baseCoin(this.gridSymbol||this.symbol)&&n(`close`,{productId:e}).then(e=>r(e)).catch(e=>s(`Grid SL close err: ${e.message}`)),this.autoBot.running&&this.autoBot.cfg.liveMode||this.browserLock(!1)}s(`🛑 Grid Bot stopped: price broke outside range ($${i.toFixed(1)} – $${a.toFixed(1)})`),this.render();return}let o=0;for(let n=0;n<t.levels.length;n++)e>=t.levels[n]&&(o=n);if(t.lastIdx<0)t.lastIdx=o,t.lastPrice=e;else if(o!==t.lastIdx){if(this.gridOrderInFlight)return;let n=o<t.lastIdx?`BUY`:`SELL`,r=(t.upper-t.lower)/Math.max(1,t.grids)/e,i=t.budgetUsd/Math.max(1,t.grids)*t.leverage,a=()=>{t.fills++;let a=i*(r-.0012);(n===`BUY`&&t.netGrids<0||n===`SELL`&&t.netGrids>0)&&(t.realizedUsd+=a),t.netGrids+=n===`BUY`?1:-1,this.gridLastSide=n,t.lastIdx=o,t.lastPrice=e,!this.modal?.classList.contains(`hidden`)&&this.tab===`grid`&&this.render()};if(t.liveMode){if(!this.onLiveGridOrder){s(`Grid skipped: Coinbase order bridge not ready`);return}let e=this.getActiveCbProduct();if(e&&this.baseCoin(e)!==this.baseCoin(this.gridSymbol||this.symbol)){s(`Grid skipped: Coinbase product (${e}) ≠ chart (${this.gridSymbol||this.symbol})`);return}let r=this.gridToken;this.gridOrderInFlight=!0,this.onLiveGridOrder(n,i,t.leverage,e||void 0).then(()=>{this.grid===t&&t.running&&this.gridToken===r&&a()}).catch(e=>{this.gridToken===r&&s(`Grid order err: ${e.message}`)}).finally(()=>{this.gridToken===r&&(this.gridOrderInFlight=!1)});return}a()}}runBacktest(e,t,n,r,i){let a=this.candles;if(!a||a.c.length<40)return null;let o=a.c.length,s=new Float64Array(o),c=new Float64Array(o),l=new Float64Array(o).fill(50),u=0,d=0;for(let e=0;e<o;e++){let t=e===0?a.h[e]-a.l[e]:Math.max(a.h[e]-a.l[e],Math.abs(a.h[e]-a.c[e-1]),Math.abs(a.l[e]-a.c[e-1]));if(s[e]=e<10?e===0?t:(s[e-1]*e+t)/(e+1):(s[e-1]*9+t)/10,c[e]=e===0?a.c[0]:a.c[e]*.0392156862745098+c[e-1]*.9607843137254902,e>0){let t=a.c[e]-a.c[e-1],n=t>0?t:0,r=t<0?-t:0;e<=14?(u+=n/14,d+=r/14):(u=(u*13+n)/14,d=(d*13+r)/14),l[e]=d===0?100:100-100/(1+u/d)}}let f=new Int8Array(o);if(e===`ut`){let e=0,t=0;for(let n=10;n<o;n++){t=e;let r=s[n],i=a.c[n],o=a.c[n-1];e=i>t&&o>t?Math.max(t,i-r):i<t&&o<t?Math.min(t,i+r):i>t?i-r:i+r,i>e&&o<=t?f[n]=1:i<e&&o>=t&&(f[n]=-1)}}else if(e===`st`){let e=0,t=0,n=1,r=1;for(let i=10;i<o;i++){let o=(a.h[i]+a.l[i])*.5,l=o+3*s[i],u=o-3*s[i];e=i===10||l<e||a.c[i-1]>e?l:e,t=i===10||u>t||a.c[i-1]<t?u:t,r=n,n===1&&a.c[i]<t?n=-1:n===-1&&a.c[i]>e&&(n=1),n===1&&r===-1&&a.c[i]>c[i]?f[i]=1:n===-1&&r===1&&a.c[i]<c[i]&&(f[i]=-1)}}else if(e===`rsi`)for(let e=15;e<o;e++)l[e-1]<30&&l[e]>=30?f[e]=1:l[e-1]>70&&l[e]<=70&&(f[e]=-1);else if(e===`absorb`)for(let e=2;e<o;e++){let t=(a.bv[e]||0)+(a.sv[e]||0);if(t<=0)continue;let n=(a.bv[e]-a.sv[e])/t*100;n<=-22&&a.c[e]>=a.o[e]?f[e]=1:n>=22&&a.c[e]<=a.o[e]&&(f[e]=-1)}let p=t,m=t,h=0,g=0,_=0,v=0,y=0,b=0,x=0;for(let e=15;e<o;e++){let t=a.c[e],s=a.h[e],c=a.l[e];if(g!==0){let a=g===1?(c-_)/_:(_-s)/_,l=g===1?(s-_)/_:(_-c)/_,u=g===1?(t-_)/_:(_-t)/_,d=r>0&&a<=-r/100,S=i>0&&l>=i/100,C=f[e]===-g;if(d||S||C||e===o-1){let e=d?-r/100:S?i/100:u,t=p*n*(e-.0012);p=Math.max(0,p+t),t>=0?(v++,b+=t):(y++,x+=Math.abs(t)),p>m&&(m=p);let a=m>0?(m-p)/m*100:0;a>h&&(h=a),g=0}}g===0&&f[e]!==0&&p>1&&(g=f[e],_=t)}let S=v+y,C=p-t,w=t>0?C/t*100:0,T=S>0?v/S*100:0,E=x>0?b/x:b>0?99:0;return{bars:o,trades:S,wins:v,losses:y,winRate:T,netUsd:C,netPct:w,maxDd:h,pf:E,finalEq:p}}render(){this.body&&(this.tab===`autobot`?this.renderAutoBot():this.tab===`whales`?this.renderWhales():this.tab===`grid`?this.renderGrid():this.tab===`journal`?this.renderJournal():this.renderBacktest())}renderAutoBot(){this.refreshLiveEval();let e=this.autoBot,t=e.cfg;t.smartAuto===void 0&&(t.smartAuto=!0);let n=p(t),r=this.effectiveDailyPnl(),i=this.lastEval,a=e.cooldownUntilMs>Date.now()?Math.ceil((e.cooldownUntilMs-Date.now())/6e4):0,o=i?.setup?.slPct??Math.max(.5,Math.min(3.2,(i?.atrPct??1)*1.35)),d=x(o/100,n.maxLeverage,i?.atrPct),m=d>1?Math.max(0,(1/d-.005)*100):100,h=this.srvSupported&&this.srvState?.effectiveConfig?this.srvState.effectiveConfig:null,v=this.srvState?.config||{},S=Array.isArray(v.watchlist)&&v.watchlist.length?v.watchlist.length:9,w=Number(this.srvState?.portfolioEquityUsd||0),T=l(t,S,w),E=this.srvSupported&&this.srvState?.fleetAllocation?this.srvState.fleetAllocation:null,D=E&&!!E.autoScaleEquity==!!t.autoScaleEquity&&Number(E.enabledCount)===T.enabledCount?E:T,O=!!t.autoScaleEquity,k=O&&Number(D.equityUsd||w)>=2,A=Number(D.marginUsd||(h&&Number(h.marginUsd)>0?Number(h.marginUsd):n.marginUsd)),M=Number(D.maxDailyLossUsd||(h&&Number(h.maxDailyLossUsd)>0?Number(h.maxDailyLossUsd):n.maxDailyLossUsd)),P=Number(D.riskUsd||(h&&Number(h.riskUsd)>0?Number(h.riskUsd):n.riskUsd)),ee=h?.minGrade?String(h.minGrade):S>=16&&t.smartAuto?`A+`:n.minGrade,F=h&&Number(h.minRr)>0?Number(h.minRr):n.minRr,I=Number(D.maxOpenPositions||(h&&Number(h.maxOpenPositions)>0?Number(h.maxOpenPositions):2)),L=Number(D.perTraderMaxSlots||I),R=Number(D.marginPerSlot||A/Math.max(1,I)),te=Number(D.marginPerBot||A),z=!!this.srvState?.running,B=v.dryRun!==!1,V=this.srvSupported&&!!this.srvState,H=V?!B:t.liveMode,U=V&&z||e.running,W=t.smartAuto?`30m`:String(v.timeframe||`30m`),G=this.candles,K=``;if(G&&G.t.length>=2){let e=Math.round(G.t[G.t.length-1]-G.t[G.t.length-2]);K=e<=65?`1m`:e<=185?`3m`:e<=310?`5m`:e<=910?`15m`:e<=1810?`30m`:e<=3610?`1h`:e<=14410?`4h`:`1d`}let ne=V&&K&&K!==W?`<div class="muted" style="font-size:10px;margin:-4px 0 6px;color:#d4af37">Previewing chart timeframe (${K}) — 24/7 Radar trades confirmed ${W} candles.</div>`:``,q={TREND_BULL:{label:`TREND BULL · Pullback Engine`,tone:`bull`,col:`#34d399`},TREND_BEAR:{label:`TREND BEAR · Breakdown Engine`,tone:`bear`,col:`#f43f5e`},RANGE:{label:t.smartAuto?`RANGE · Standing Down (Smart v5)`:`RANGE · Sweep + Absorption`,tone:`gold`,col:`#e5c158`},TRANSITION:{label:`TRANSITION · Standing Down`,tone:`warn`,col:`#fb923c`},CHOP_SHOCK:{label:`CHOP / SHOCK · Standing Down`,tone:`muted`,col:`#94a3b8`}}[i?.regime??`CHOP_SHOCK`],re=i?.gates.length?i.gates.map(e=>{let t=e.ok?e.warn?`●`:`✓`:`✕`;return`<span class="lux-chip ${e.ok?e.warn?`warn`:`ok`:`no`}" title="${this.esc(e.detail)}"><i>${t}</i> <b>${e.label}</b> ${this.esc(e.detail)}</span>`}).join(``):`<span class="muted" style="font-size:11px">Scanning live candle structure...</span>`,ie=e.pos?`<div class="cb-trail-live active" style="margin-bottom:10px">🤖 Practice ${e.pos.side} (${e.pos.grade} · ${e.pos.leverage}x) @ $${N(e.pos.entry)} &middot; ${e.pos.activated?`Trail`:`SL`} $${N(e.pos.stop)} &middot; Held ${e.pos.barsHeld} bars</div>`:a>0?`<div class="cb-trail-live armed" style="margin-bottom:10px">⏳ Post-loss cooldown active: ${a} min remaining</div>`:``,ae=e.tradeCount>0?(e.maeSum/e.tradeCount).toFixed(2):`–`,oe=e.tradeCount>0?(e.mfeSum/e.tradeCount).toFixed(2):`–`,se=``;if(this.lastWfResult){let e=this.lastWfResult,t=e.outOfSample.netUsd>=0&&e.outOfSample.trades>0;se=`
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
        </div>`}let ce=e.log.length?e.log.map(e=>`<div class="ab-log-row">${this.esc(e)}</div>`).join(``):`<div class="muted" style="font-size:11px">Standing by — run a Walk-Forward Test or press Start.</div>`,le=V?Number(B?this.srvState.shadowPnlUsd||0:this.srvState.botPnlUsd||0):r,ue=V?Number(B?this.srvState.shadowWins||0:this.srvState.botWins||0):e.wins,de=V?Number(B?this.srvState.shadowLosses||0:this.srvState.botLosses||0):e.losses,J=!V||this.srvState?.coinbaseEnabled!==!1&&this.srvState?.config?.coinbaseEnabled!==!1,Y=g(V&&v.traders?v.traders:t.traders);t.traders=Y;let X=f({traders:Y}),Z=V&&this.srvState?.traderStats&&typeof this.srvState.traderStats==`object`?this.srvState.traderStats:{},fe=Array.from(new Set(X.map(e=>b[e].timeframe))),pe=fe.length?fe.join(`/`):W,me=_.map(e=>{let t=b[e],n=Y[e].enabled,r=this.previewTrader===e,i=Z[e],a=i&&Number(B?i.shadowPnlUsd:i.botPnlUsd)||0,o=i&&Number(B?i.shadowWins:i.botWins)||0,s=i&&Number(B?i.shadowLosses:i.botLosses)||0,c=i&&Number(B?i.openShadow:i.openReal)||0,l=V?`<div class="lux-fleet-stats">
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
        </div>`}).join(``),he=b[this.previewTrader]||b.trend,ge=`
      <div class="lux-card" style="margin-top:10px;border-color:${X.length?`rgba(212,175,55,0.38)`:`rgba(244,63,94,0.45)`}">
        <div class="lux-card-head">
          <span>Auto-Traders Fleet <small class="muted">(${X.length} / ${_.length} ON · ${pe})</small></span>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button type="button" class="btn small ab-fleet-preset" data-fp="trendOnly">CTA 4h Only</button>
            <button type="button" class="btn small ab-fleet-preset" data-fp="top5">★ Top 5 Proven</button>
            <button type="button" class="btn small ab-fleet-preset" data-fp="allOn">All 6 ON</button>
          </div>
        </div>
        <div class="lux-fleet-grid">${me}</div>
        <div class="muted" style="font-size:10px;margin-top:7px;line-height:1.4">
          ${X.length===0?`<span style="color:#fda4af"><b>⚠ No auto-traders turned ON.</b> Flip at least one strategy ON above to trade.</span>`:X.length>=2?`Non-fighting mode active: each of your <b>${X.length}</b> bots gets up to <b>${L} slots</b> &amp; <b>$${te.toFixed(2)}</b> reserved margin (<b>$${R.toFixed(2)}/slot</b>), sharing a <b>$${M.toFixed(2)}</b> Max Daily Loss cap.`:`Turn any combination ON or OFF. All active auto-traders share your <b>$${M.toFixed(2)}</b> Max Daily Loss cap &amp; automatically split margin so bots never fight.`}
        </div>
      </div>`;this.body.innerHTML=`
      <div class="lux-status-banner ${U&&J?H?`live-real`:`live-shadow`:``}">
        <span class="lux-dot ${U&&J?`on`:``}"></span>
        <div class="lux-status-copy">
          <b>${J?U?H?`SMART AUTO-PILOT · LIVE COINBASE`:`SMART AUTO-PILOT · SHADOW PAPER`:`SMART AUTO-PILOT · STANDBY`:`COINBASE BROKER · DISABLED`}</b>
          <span>${J?t.smartAuto?`${X.length} Active Trader${X.length===1?``:`s`} (${X.map(e=>b[e].shortName).join(` + `)||`None`}) · Shared Risk & Regime Guards`:`Manual Override Mode Active`:`Coinbase scanner, order execution & Coinbase-only presets are turned OFF`}</span>
        </div>
        ${V?`<span class="lux-vault-pill ${J&&this.srvState.vaultUnlocked?`open`:``}">${J?this.srvState.vaultUnlocked?`🔓 Vault Ready`:`🔒 Vault Locked`:`🔌 CB Off`}</span>`:``}
      </div>

      <div class="lux-kpi-strip">
        <div class="lux-kpi">
          <span>Today PnL</span>
          <b class="${le>=0?`up`:`down`}">${le>=0?`+`:``}$${le.toFixed(2)}</b>
        </div>
        <div class="lux-kpi">
          <span>Today W / L</span>
          <b>${ue}W <em class="muted">/</em> ${de}L</b>
        </div>
        ${(()=>{let e=H?`real`:`shadow`,t=this.srvState?.allTimeStats?.[e],n=this.mergedJournalEntries().filter(t=>t.mode===e),r=t&&Number(t.trades||0)>=n.length?t:j(n),i=Number(r?.trades||0),a=Number(r?.netUsd||0),o=Number(r?.winRate||0),s=Number(r?.profitFactor||0);return`
            <div class="lux-kpi" title="All-Time ${H?`Real`:`Shadow`} Net PnL across ${i} closed trades (PF ${s>=99?`∞`:s.toFixed(2)})">
              <span>All-Time PnL</span>
              <b class="${a>=0?`up`:`down`}">${a>=0?`+`:``}$${a.toFixed(2)}</b>
            </div>
            <div class="lux-kpi" title="All-Time Win Rate & Profit Factor · Click Journal below to inspect every trade">
              <span>Total (${i})</span>
              <b>${i>0?`${o.toFixed(0)}% · PF ${s>=99?`∞`:s.toFixed(2)}`:`${ae}% / ${oe}%`}</b>
            </div>`})()}
      </div>

      ${(()=>{let e=V&&B&&Array.isArray(this.srvState?.shadowPositions)?this.srvState.shadowPositions:[],t=V&&!B&&this.srvState?.botTrades&&typeof this.srvState.botTrades==`object`?this.srvState.botTrades:{},n=V&&this.srvState?.orbTrades&&typeof this.srvState.orbTrades==`object`?this.srvState.orbTrades:{},r=H?this.getCbPositions():[],i=[],a=new Set;for(let t of e){let e=String(t.trader||`trend`),n=b[e]||b.trend,r=Number(t.unrealizedPnl||0),a=Number(t.notional||0)*Number(t.remFrac||1),o=Math.max(1,Number(t.leverage||1)),s=a/o,c=Number(t.riskUsd||0),l=Number(t.pyramidCount||0)>0?` <span style="color:#7dd3fc">📈+${t.pyramidCount}</span>`:``;i.push(`
            <div style="padding:6px 8px;border-radius:7px;background:rgba(167,139,250,0.08);border:1px solid rgba(167,139,250,0.28);font-size:11px;margin-top:4px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span><b class="${t.side===`LONG`?`up`:`down`}">👻 ${this.baseCoin(t.symbol)} ${t.side}</b> <span class="lux-trader-pill">${n.icon} ${n.shortName}${t.grade?` ${this.esc(String(t.grade))}`:``}</span>${l}</span>
                <span style="display:flex;align-items:center;gap:6px">
                  <b class="${r>=0?`up`:`down`}">${r>=0?`+`:``}$${r.toFixed(2)}</b>
                  <button type="button" class="btn small ab-go-coin" data-pid="${this.esc(t.symbol)}" style="padding:1px 6px;font-size:10px" title="Open ${this.baseCoin(t.symbol)} chart">Chart</button>
                </span>
              </div>
              <div class="muted" style="display:flex;flex-wrap:wrap;gap:8px;font-size:10px;margin-top:3px">
                <span>Size <b style="color:#f8fafc">$${a.toFixed(2)}</b> ($${s.toFixed(2)} mgn · ${o}×)</span>
                <span>Entry <b>$${N(Number(t.entry||0))}</b></span>
                <span>${t.activated?`Trail`:`SL`} <b style="color:#fb923c">$${N(Number(t.stop||t.sl||0))}</b></span>
                ${c>0?`<span>Risk <b class="down">-$${c.toFixed(2)}</b></span>`:``}
              </div>
            </div>`)}for(let e of r){a.add(e.symbol);let r=t[e.symbol]||Object.entries(t).find(([t])=>this.baseCoin(t)===this.baseCoin(e.symbol))?.[1]||null,o=r?null:n[e.symbol]||Object.entries(n).find(([t])=>this.baseCoin(t)===this.baseCoin(e.symbol))?.[1]||null,s=r?b[String(r.trader||`trend`)]||b.trend:null,c=s?`<span class="lux-trader-pill">${s.icon} ${s.shortName}${r?.grade?` ${this.esc(String(r.grade))}`:``}</span>`:o?`<span class="lux-trader-pill" style="border-color:rgba(56,189,248,0.45);color:#7dd3fc">◎ Auto-ORB${o.sessionLabel?` ${this.esc(String(o.sessionLabel))}`:``}</span>`:`<span class="lux-trader-pill" style="opacity:0.75">👤 Manual</span>`,l=Number(r?.pyramidCount||0)>0?` <span style="color:#7dd3fc">📈+${r.pyramidCount}</span>`:``,u=e.size*(e.mark||e.entry||0),d=Number(e.marginUsd||0)>0?Number(e.marginUsd):u/Math.max(1,Number(e.maxLeverage||r?.leverage||e.leverage||1)),f=d>0?u/d:Math.max(1,Number(e.maxLeverage||e.leverage||1)),p=e.side===`LONG`,m=e.stopPrice?(p?e.stopPrice-e.entry:e.entry-e.stopPrice)*e.size:null;i.push(`
            <div style="padding:6px 8px;border-radius:7px;background:rgba(46,229,157,0.07);border:1px solid rgba(46,229,157,0.28);font-size:11px;margin-top:4px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span><b class="${p?`up`:`down`}">⚡ ${this.baseCoin(e.symbol)} ${e.side}</b> ${c}${l}</span>
                <span style="display:flex;align-items:center;gap:6px">
                  <b class="${e.pnlUsd>=0?`up`:`down`}">${e.pnlUsd>=0?`+`:``}$${e.pnlUsd.toFixed(2)}</b>
                  <button type="button" class="btn small ab-go-coin" data-pid="${this.esc(e.symbol)}" style="padding:1px 6px;font-size:10px" title="Open ${this.baseCoin(e.symbol)} chart">Chart</button>
                </span>
              </div>
              <div class="muted" style="display:flex;flex-wrap:wrap;gap:8px;font-size:10px;margin-top:3px">
                <span>Size <b style="color:#f8fafc">$${u.toFixed(2)}</b> ($${d.toFixed(2)} mgn · ${f<10?f.toFixed(1):Math.round(f)}×)</span>
                <span>Entry <b>$${N(e.entry)}</b></span>
                <span>Mark <b>$${N(e.mark)}</b></span>
                <span>Stop <b style="color:#fb923c">${e.stopPrice?`$${N(e.stopPrice)}${m===null?``:` (${m>=0?`+`:`-`}$${Math.abs(m).toFixed(2)})`}`:`–`}</b></span>
              </div>
            </div>`)}for(let[e,n]of Object.entries(t)){if(a.has(e))continue;let t=b[String(n.trader||`trend`)]||b.trend,r=Number(n.lastPnl||0),o=Number(n.pyramidCount||0)>0?` <span style="color:#7dd3fc">📈+${n.pyramidCount}</span>`:``,s=Number(n.notional||n.sizeUsd||0),c=Math.max(1,Number(n.leverage||1)),l=s>0?s/c:0,u=Number(n.riskUsd||0);i.push(`
            <div style="padding:6px 8px;border-radius:7px;background:rgba(46,229,157,0.07);border:1px solid rgba(46,229,157,0.28);font-size:11px;margin-top:4px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span><b class="${n.side===`LONG`?`up`:`down`}">⚡ ${this.baseCoin(e)} ${n.side}</b> <span class="lux-trader-pill">${t.icon} ${t.shortName}${n.grade?` ${this.esc(String(n.grade))}`:``}</span>${o}</span>
                <span style="display:flex;align-items:center;gap:6px">
                  <b class="${r>=0?`up`:`down`}">${r>=0?`+`:``}$${r.toFixed(2)}</b>
                  <button type="button" class="btn small ab-go-coin" data-pid="${this.esc(e)}" style="padding:1px 6px;font-size:10px" title="Open ${this.baseCoin(e)} chart">Chart</button>
                </span>
              </div>
              <div class="muted" style="display:flex;flex-wrap:wrap;gap:8px;font-size:10px;margin-top:3px">
                ${s>0?`<span>Size <b style="color:#f8fafc">$${s.toFixed(2)}</b> (~$${l.toFixed(2)} mgn · ${c}×)</span>`:``}
                <span>Entry <b>$${N(Number(n.entry||0))}</b></span>
                ${u>0?`<span>Risk <b class="down">-$${u.toFixed(2)}</b></span>`:``}
              </div>
            </div>`)}return`
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin:-2px 0 8px">
            <span class="muted" style="font-size:10.5px">${i.length?`Active Open Positions (${i.length})`:`Open Positions: None (Flat)`}</span>
            <button id="ab-open-journal" type="button" class="btn small" style="font-size:10.5px;border-color:rgba(212,175,55,0.45);color:#f5d76e">📜 All Trades &amp; Total Stats</button>
          </div>
          ${i.length?`<div class="ab-open-scroll">${i.join(``)}</div>`:``}`})()}

      ${ie}

      <!-- Executive 2-Input Smart Auto-Pilot Control Card -->
      <div class="lux-card lux-hero-card">
        <div class="lux-mode-seg" id="ab-mode-seg">
          <button type="button" class="lux-seg-btn${H?``:` active shadow`}" data-real="0"${U?` disabled`:``}>
            <span>👻 Shadow Mode</span>
            <small>Safe live paper test · $0 risk</small>
          </button>
          <button type="button" class="lux-seg-btn${H?` active real`:``}" data-real="1"${U?` disabled`:``}>
            <span>⚡ Live Money</span>
            <small>Real Coinbase Perpetuals</small>
          </button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;margin:8px 0 6px;border-radius:8px;background:${O?`rgba(52,211,153,0.09)`:`rgba(255,255,255,0.03)`};border:1px solid ${O?`rgba(52,211,153,0.34)`:`rgba(255,255,255,0.08)`}">
          <div style="min-width:0">
            <div style="font-size:11px;font-weight:700;color:${O?`#6ee7b7`:`#e2e8f0`}">⚡ Auto-Scale to Portfolio Equity</div>
            <div class="muted" style="font-size:10px;line-height:1.35;margin-top:2px">
              ${k?`Live Portfolio <b>$${w.toFixed(2)}</b> → <b>85% Pool ($${A.toFixed(2)})</b> · <b>15% Daily Cap ($${M.toFixed(2)})</b> · auto-split across ${X.length} bot${X.length===1?``:`s`}`:O?`Waiting for Coinbase portfolio balance — unlock 🔒 Trade (using manual $${t.marginUsd} / $${t.maxDailyLossUsd} fallback until unlocked)`:`Auto-adjust Margin (85% equity), Daily Loss (15% equity) &amp; bet sizes as your derivatives portfolio grows`}
            </div>
          </div>
          <label class="lux-switch" title="Auto-scale Margin Budget, Max Daily Loss & bet sizes to live Coinbase Derivatives portfolio">
            <input id="ab-autoscale" type="checkbox"${O?` checked`:``} />
            <span></span>
          </label>
        </div>

        ${(()=>{let e=y(this.srvState?.config?.riskProfile??t.riskProfile),n=(this.srvState?.config?.regimeScaling??t.regimeScaling)!==!1;return`
            <div style="padding:7px 9px;margin:0 0 6px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.09)">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px">
                <span style="font-size:11px;font-weight:700;color:#f5d76e">⚡ Quant v10 Risk Dial &amp; Regime Scaling</span>
                <label style="display:flex;align-items:center;gap:5px;font-size:10px;color:${n?`#7dd3fc`:`#94a3b8`};cursor:pointer" title="Automatically scales risk from 0.70× in choppy markets to 1.50× in clean directional trends using Market Median 4h ER14">
                  <input id="ab-regime-scale" type="checkbox"${n?` checked`:``} />
                  <span>ER14 Regime (0.7–1.5×)</span>
                </label>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px">
                ${[{id:`conservative`,label:`🛡️ Conservative 1.0×`,sub:`~9%/mo comp · ~28% DD`,col:`#34d399`},{id:`growth`,label:`🚀 Growth 1.5×`,sub:`~13%/mo comp · ~37% DD`,col:`#38bdf8`},{id:`aggressive`,label:`🔥 Aggressive 2.0×`,sub:`~17%/mo comp · ~45% DD`,col:`#fb923c`}].map(t=>{let n=e.profile===t.id;return`<button type="button" class="ab-rprof-btn" data-rp="${t.id}" style="padding:5px 4px;border-radius:6px;cursor:pointer;text-align:center;border:1px solid ${n?t.col:`rgba(255,255,255,0.10)`};background:${n?`${t.col}1f`:`rgba(0,0,0,0.22)`};color:${n?t.col:`#cbd5e1`};font-size:10px;line-height:1.25">
                    <div style="font-weight:700">${t.label}</div>
                    <div style="font-size:9px;opacity:0.82;margin-top:1px">${t.sub}</div>
                  </button>`}).join(``)}
              </div>
            </div>`})()}

        <div style="padding:6px 9px;margin:0 0 8px;border-radius:8px;background:rgba(56,189,248,0.06);border:1px solid rgba(56,189,248,0.24);font-size:10.5px;line-height:1.35">
          <b style="color:#7dd3fc">📈 Quant v11 Selective Pyramiding:</b> Automatically active <b>ONLY on Breakout</b> (+65% → +45% @ +2.0R / +3.0R with instant Break-Even lock &amp; fail-closed margin guard) · Strictly <b>OFF</b> on Trend, Sweep &amp; Scalp where backtests proved pyramiding hurts.
        </div>

        <div class="lux-two-inputs">
          <label class="lux-big-input" style="${k?`opacity:0.86`:``}">
            <span class="lux-lbl">Working Margin Budget${k?` <em style="color:#6ee7b7;font-style:normal;font-size:9px">AUTO 85%</em>`:``}</span>
            <div class="lux-money-wrap">
              <em>$</em>
              <input id="ab-margin-main" type="number" min="2" step="1" value="${k?A.toFixed(2):t.marginUsd}"${k?` disabled`:``} />
            </div>
            <small>${k?`85% of $${w.toFixed(2)} equity (15% liq cushion)`:`Max collateral the bot can deploy`}</small>
          </label>
          <label class="lux-big-input" style="${k?`opacity:0.86`:``}">
            <span class="lux-lbl">Max Daily Loss${k?` <em style="color:#6ee7b7;font-style:normal;font-size:9px">AUTO 10%</em>`:``}</span>
            <div class="lux-money-wrap">
              <em>$</em>
              <input id="ab-loss-main" type="number" min="1" step="1" value="${k?M.toFixed(2):t.maxDailyLossUsd}"${k?` disabled`:``} />
            </div>
            <small>${k?`10% of $${w.toFixed(2)} equity · resets UTC 00:00`:`Hard stop — auto-pauses for the day`}</small>
          </label>
        </div>

        <div class="lux-telemetry">
          <div class="lux-tel-head">
            <span>✦ Smart Brain Auto-Adjustments</span>
            <b style="color:${q.col}">${q.label}</b>
          </div>
          <div class="lux-tel-grid">
            <div><span>Smart Leverage</span><b>${d}×</b><small>SL ${o.toFixed(2)}% · Liq ${m.toFixed(1)}%</small></div>
            <div><span>Auto Risk / Trade</span><b>$${P.toFixed(2)}</b><small>${I} slots · $${R.toFixed(2)}/slot${X.length>=2?` · ${L}/bot`:``}</small></div>
            <div><span>Active Fleet</span><b>${X.length}/${_.length} ON</b><small>${pe} · ${this.esc(ee)} · ${F}R</small></div>
          </div>
        </div>

        ${(()=>{let e=u({enabledTraders:X,watchlistCount:S,riskUsd:P,marginUsd:A,marginPerSlot:R,smartLeverage:d,estSlPct:o,autoScaleEquity:k,equityUsd:w});if(e.enabledCount===0)return``;let t=e=>Math.abs(e)>=1e3?`$${Math.round(e).toLocaleString()}`:`$${e.toFixed(2)}`,n=e.perBot.length>=2?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;padding-top:5px;border-top:1px solid rgba(255,255,255,0.06)">${e.perBot.map(e=>{let n=b[e.id],r=e.monthlyUsd>0?`#34d399`:`#94a3b8`;return`<span style="font-size:10px;padding:2px 6px;border-radius:5px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);color:#cbd5e1">${n.icon} ${n.shortName}: <b style="color:${r}">+${t(e.monthlyUsd)}/mo</b> <span class="muted">(${e.tradesPerMonth.toFixed(0)} tr · PF ${e.pf.toFixed(2)})</span></span>`}).join(``)}</div>`:``;return`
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
                  <div class="muted" style="font-size:9px">~${(e.monthlyPct*.65).toFixed(0)}%–${e.monthlyPct.toFixed(0)}%/mo on $${(k?w:A).toFixed(0)}</div>
                </div>
                <div style="padding:6px 8px;border-radius:6px;background:rgba(0,0,0,0.22);border:1px solid rgba(255,255,255,0.08)">
                  <div class="muted" style="font-size:9.5px">Est. Yearly Profit (12m · Flat Size)</div>
                  <b class="up" style="font-size:12.5px">+${t(e.yearlyConservativeUsd)} – +${t(e.yearlyExpectedUsd)}</b>
                  <div class="muted" style="font-size:9px">${e.yearlyCompoundedUsd===null?`Turn Auto-Scale ON to compound`:`Auto-Scale est: +${t(e.yearlyCompoundedUsd)} (capped)`}</div>
                </div>
              </div>
              ${n}
              <div class="muted" style="font-size:9.5px;margin-top:5px;line-height:1.35">
                Anchored to multi-year Quant Engine v12 backtests (${S} Coinbase perps, ${S>=100?X.length>=5?`18`:`16`:`12`} slots, fees + slippage + 8h funding). Range = conservative 0.65× live haircut to full backtest pace. Past performance does not guarantee future results.
              </div>
            </div>`})()}

        <div class="lux-cta-row">
          ${V?`
            <button id="srv-toggle" type="button" class="btn ${z?`danger`:`gold`} lux-cta-main"${!J||!z&&X.length===0?` disabled`:``}>
              ${J?z?`■ Stop 24/7 Smart Scanner`:X.length===0?`Turn ON at least 1 Auto-Trader Below`:`▶ Start 24/7 Scanner (${X.length} Bot${X.length===1?``:`s`} · ${B?`Shadow Safe`:`LIVE COINBASE`})`:`🔌 Coinbase Broker Disabled — Enable Below`}
            </button>
          `:`
            <button id="ab-toggle" type="button" class="btn ${e.running?`danger`:`gold`} lux-cta-main"${!e.running&&X.length===0?` disabled`:``}>
              ${e.running?`■ Stop Smart Auto-Bot`:`▶ Start Smart Auto-Bot (${t.liveMode?`LIVE COINBASE`:`Shadow Safe`})`}
            </button>
          `}
          <button id="ab-hud-btn" type="button" class="btn${this.hudMode===`off`?``:` active`}" title="Show or hide live chart HUD">HUD</button>
          <button id="ab-test" type="button" class="btn" title="70/30 Walk-Forward backtest on chart candles (${he.name})">Test</button>
          ${V?`<button id="ab-kill" type="button" class="btn small danger" title="EMERGENCY KILL-SWITCH: Pause scanner & market-close all real + shadow positions">🛑 Flatten All</button>`:``}
          <button id="ab-reset" type="button" class="btn small" title="Reset today's stats & cooldown">&#8635;</button>
        </div>
      </div>

      ${ge}
      ${this.renderDailySummaryCard()}
      ${this.renderServerBotCard()}
      ${this.renderPcLinkCard()}

      <!-- Live Chart Gate Inspection -->
      <div class="lux-card" style="margin-top:10px">
        <div class="lux-card-head">
          <span>Chart Structure Telemetry (${he.icon} ${this.esc(he.shortName)} · ${this.baseCoin(this.symbol)}${K?` · ${K}`:``})</span>
          <span class="muted">ADX ${i?i.adx.toFixed(0):`–`} · ATR ${i?i.atrPct.toFixed(2):`–`}%</span>
        </div>
        ${ne}
        <div class="lux-chips">${re}</div>
      </div>

      ${se}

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
              <b>✦ Quant Engine v13 Active</b> — running 6 non-overlapping proven bots: <b>4h Apex CTA (Donchian-20 + BTC 4h)</b>, <b>4h Dip CTA (EMA20 Dip)</b>, <b>1h Squeeze Expansion (+BE Pyramid)</b>, <b>1h Structure Pullback (Non-Squeeze Absorption)</b>, <b>30m Stop-Hunt Sweep</b> &amp; <b>15m Fast Scalper (Absorption + CVD)</b> with <b>18-Slot Fleet Allocation</b>, <b>ER14 Regime Scaling</b> &amp; <b>Maker-First BBO Entries</b>.
            </div>
          `:``}

          <div class="lux-adv-fields${t.smartAuto?` is-auto`:``}">
            <div class="cb-trail-grid">
              <label class="cb-field">
                <span>Brain / Strategy</span>
                <select id="ab-brain"${t.smartAuto?` disabled`:``}>
                  <option value="cta4h"${n.brain===`cta4h`||n.brain===`quant`?` selected`:``}>📈 Apex CTA Trend (4h Donchian)</option>
                  <option value="dipcta4h"${n.brain===`dipcta4h`?` selected`:``}>🎯 CTA Dip Continuation (4h EMA20)</option>
                  <option value="breakout"${n.brain===`breakout`?` selected`:``}>🚀 Squeeze Expansion (1h + Pyramid)</option>
                  <option value="retest1h"${n.brain===`retest1h`?` selected`:``}>🧱 Structure Pullback (1h Non-Squeeze)</option>
                  <option value="range"${n.brain===`range`?` selected`:``}>🔁 Stop-Hunt Sweep (30m)</option>
                  <option value="scalp"${n.brain===`scalp`?` selected`:``}>⚡ Fast Scalper (15m Absorption/CVD)</option>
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
                <span id="ab-sz-lbl">Risk / Trade ($)</span>
                <input id="ab-risk" type="number" min="0.5" step="0.5" value="${n.riskUsd}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Max Leverage Ceiling (x)</span>
                <input id="ab-lev" type="number" min="1" max="50" value="${n.maxLeverage}"${t.smartAuto?` disabled`:``} />
              </label>
              <label class="cb-field">
                <span>Min Setup Grade</span>
                <select id="ab-grade"${t.smartAuto?` disabled`:``}>
                  <option value="A+"${n.minGrade===`A+`?` selected`:``}>A+ Only (Highest Selectivity)</option>
                  <option value="A"${n.minGrade===`A+`?``:` selected`}>A &amp; A+ (Proven OOS)</option>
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
              ${V?`
                <label class="cb-field"><span>Scan Timeframe</span>
                  <select id="srv-tf"${t.smartAuto?` disabled`:``}>
                    <option value="5m"${W===`5m`?` selected`:``}>5m (Active)</option>
                    <option value="15m"${W===`15m`?` selected`:``}>15m (Fast Trend)</option>
                    <option value="30m"${W===`30m`?` selected`:``}>30m (Smart v5 Default)</option>
                    <option value="1h"${W===`1h`?` selected`:``}>1h (Swing)</option>
                  </select>
                </label>
                <label class="cb-field"><span>Max Open Positions</span>
                  <input id="srv-maxpos" type="number" min="1" max="12" value="${t.smartAuto?I:v.maxOpenPositions||2}"${t.smartAuto?` disabled`:``} />
                </label>
              `:``}
            </div>

            <div class="lux-adv-checks">
              <label class="cb-subcheck"><input id="ab-antichase" type="checkbox"${n.antiChase?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Anti-Chase Filter</span></label>
              <label class="cb-subcheck"><input id="ab-whale" type="checkbox"${n.whaleFilter?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Big Trades Flow</span></label>
              <label class="cb-subcheck"><input id="ab-fund" type="checkbox"${n.fundingFilter?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Funding Guard</span></label>
              ${V?`<label class="cb-subcheck"><input id="srv-corr" type="checkbox"${t.smartAuto||v.correlationGuard!==!1?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Correlation Guard</span></label>`:``}
            </div>
          </div>

          ${V?`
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

      <div class="ab-log" style="margin-top:10px">${ce}</div>
    `;let _e=this.body.querySelector(`#ab-adv-drawer`);_e&&(_e.ontoggle=()=>{this.advOpen=_e.open});let Q=(e,t,n=0)=>{let r=this.body.querySelector(e);if(!r||r.value.trim()===``)return t;let i=Number(r.value);return Number.isFinite(i)?Math.max(n,i):t},ve=()=>{if(!this.srvSupported||!this.srvState)return;let e=p(t);clearTimeout(this.srvSyncTimer),this.srvSyncTimer=window.setTimeout(()=>{this.pushServerBot({smartAuto:t.smartAuto,autoScaleEquity:!!t.autoScaleEquity,riskProfile:y(t.riskProfile).profile,regimeScaling:t.regimeScaling!==!1,traders:g(t.traders),brain:e.brain,direction:e.direction,sizingMode:`risk`,riskUsd:e.riskUsd,marginUsd:t.marginUsd,maxLeverage:e.maxLeverage,minRr:e.minRr,minGrade:e.minGrade,antiChase:e.antiChase,fundingFilter:e.fundingFilter,sessionOnly:!1,skipWeekends:!1,stagnationBars:e.stagnationBars,maxDailyLossUsd:t.maxDailyLossUsd,dailyProfitLockUsd:e.dailyProfitLockUsd,maxTradesPerDay:e.maxTradesPerDay,cooldownMins:e.cooldownMins,maxConsecLosses:e.maxConsecLosses})},350)},$=()=>{let e=this.body.querySelector(`#ab-smart`);e&&(t.smartAuto=e.checked);let n=this.body.querySelector(`#ab-autoscale`);if(n&&(t.autoScaleEquity=n.checked),t.autoScaleEquity||(t.marginUsd=Q(`#ab-margin-main`,t.marginUsd||25,2),t.maxDailyLossUsd=Q(`#ab-loss-main`,t.maxDailyLossUsd||15,1)),!t.smartAuto)t.brain=this.body.querySelector(`#ab-brain`)?.value||t.brain,t.direction=this.body.querySelector(`#ab-dir`)?.value||t.direction,t.sizingMode=`risk`,t.riskUsd=Q(`#ab-risk`,t.riskUsd,.5),t.maxLeverage=Math.max(1,Math.min(50,Math.round(Q(`#ab-lev`,t.maxLeverage,1)))),t.minGrade=this.body.querySelector(`#ab-grade`)?.value||`A`,t.minRr=Math.min(5,Q(`#ab-rr`,t.minRr,1.1)),t.antiChase=this.body.querySelector(`#ab-antichase`)?.checked??t.antiChase,t.whaleFilter=this.body.querySelector(`#ab-whale`)?.checked??t.whaleFilter,t.fundingFilter=this.body.querySelector(`#ab-fund`)?.checked??t.fundingFilter,t.sessionOnly=!1,t.skipWeekends=!1,t.dailyProfitLockUsd=Q(`#ab-proflock`,t.dailyProfitLockUsd,0),t.maxTradesPerDay=Math.round(Q(`#ab-maxtr`,t.maxTradesPerDay,0)),t.cooldownMins=Q(`#ab-cd`,t.cooldownMins,0),t.maxConsecLosses=Math.round(Q(`#ab-streak`,t.maxConsecLosses,0));else{let e=p(t);t.riskUsd=e.riskUsd}this.lastEvalBarKey=``,this.saveBotState(),ve()};for(let e of this.body.querySelectorAll(`#ab-mode-seg .lux-seg-btn`))e.onclick=()=>{if(U)return;let n=e.dataset.real===`1`;(!n||H||confirm(`Switch Smart Auto-Pilot from Shadow Mode (Safe Paper) to LIVE Coinbase Real Money?`))&&(t.liveMode=!V&&n,this.saveBotState(),V?this.pushServerBot({dryRun:!n,smartAuto:t.smartAuto,marginUsd:t.marginUsd,maxDailyLossUsd:t.maxDailyLossUsd}):this.render())};let ye=this.body.querySelector(`#ab-autoscale`);ye&&(ye.onchange=()=>{t.autoScaleEquity=ye.checked,this.lastEvalBarKey=``,this.saveBotState(),V&&this.pushServerBot({autoScaleEquity:t.autoScaleEquity}),s(t.autoScaleEquity?`⚡ Auto-Scale to Portfolio Equity ON (85% pool · 10% daily cap)`:`Auto-Scale OFF — using manual Margin & Daily Loss`),this.render(),this.hudMode!==`off`&&this.renderHud(!0)});let be=this.body.querySelector(`#ab-open-journal`);be&&(be.onclick=()=>{this.tab=`journal`,this.srvSupported&&this.fetchServerJournal(),this.render()});for(let e of this.body.querySelectorAll(`.ab-go-coin`))e.onclick=()=>{let t=e.dataset.pid;t&&this.onSwitchChart(t)};for(let e of[`#ab-margin-main`,`#ab-loss-main`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{$(),this.render()})}let xe=this.body.querySelector(`#ab-smart`);xe&&(xe.onchange=()=>{$(),this.render()});for(let e of[`#ab-brain`,`#ab-dir`,`#ab-grade`,`#ab-antichase`,`#ab-whale`,`#ab-fund`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{$(),this.render()})}for(let e of[`#ab-risk`,`#ab-lev`,`#ab-rr`,`#ab-proflock`,`#ab-maxtr`,`#ab-cd`,`#ab-streak`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{$()})}let Se=(e,n)=>{t.traders=g(e),this.lastEvalBarKey=``,this.saveBotState(),this.srvSupported&&this.srvState&&(this.srvState.config&&(this.srvState.config.traders=t.traders),this.srvState.traders=t.traders,this.srvState.enabledTraders=f({traders:t.traders}),this.pushServerBot({traders:t.traders})),n&&s(n),this.render(),this.hudMode!==`off`&&this.renderHud(!0)};for(let e of this.body.querySelectorAll(`.ab-trader-tog`))e.onchange=()=>{let n=e.dataset.tid;if(!(n in b))return;let r=g(t.traders);r[n]={enabled:e.checked},e.checked&&(this.previewTrader=n);let i=b[n];Se(r,`${i.icon} ${i.name} turned ${e.checked?`ON`:`OFF`}`)};for(let e of this.body.querySelectorAll(`.ab-trader-prev`))e.onclick=()=>{let t=e.dataset.tid;t in b&&(this.previewTrader=t,this.lastEvalBarKey=``,this.render())};for(let e of this.body.querySelectorAll(`.ab-rprof-btn`))e.onclick=()=>{let n=y(e.dataset.rp).profile;t.riskProfile=n,this.saveBotState(),V&&(this.srvState?.config&&(this.srvState.config.riskProfile=n),this.pushServerBot({riskProfile:n})),s(`Risk Profile set to ${n.toUpperCase()} (${y(n).mult.toFixed(1)}×)`),this.render()};let Ce=this.body.querySelector(`#ab-regime-scale`);Ce&&(Ce.onchange=()=>{t.regimeScaling=Ce.checked,this.saveBotState(),V&&(this.srvState?.config&&(this.srvState.config.regimeScaling=t.regimeScaling),this.pushServerBot({regimeScaling:t.regimeScaling})),s(t.regimeScaling?`ER14 Regime Scaling ON (0.70× chop → 1.50× clean trend)`:`ER14 Regime Scaling OFF (flat 1.0×)`),this.render()});for(let e of this.body.querySelectorAll(`.ab-fleet-preset`))e.onclick=()=>{let t=e.dataset.fp;t===`trendOnly`?(this.previewTrader=`trend`,Se({trend:{enabled:!0},dipcta:{enabled:!1},breakout:{enabled:!1},retest:{enabled:!1},range:{enabled:!1},scalp:{enabled:!1}},`Fleet: Apex CTA 4h ON`)):t===`top5`||t===`top3`?(this.previewTrader=`dipcta`,Se({trend:{enabled:!0},dipcta:{enabled:!0},breakout:{enabled:!0},retest:{enabled:!0},range:{enabled:!0},scalp:{enabled:!1}},`Fleet: Top 5 Proven Bots ON (CTA + Dip CTA + Breakout + Retest + Sweep)`)):t===`allOn`&&Se({trend:{enabled:!0},dipcta:{enabled:!0},breakout:{enabled:!0},retest:{enabled:!0},range:{enabled:!0},scalp:{enabled:!0}},`Fleet: All 6 Quant v13 Auto-Traders ON`)};this.body.querySelector(`#ab-test`).onclick=()=>{if($(),!this.candles||this.candles.c.length<60){s(`Need at least 60 candles on chart to run Walk-Forward test.`);return}let e=c(t,this.previewTrader),n=C(this.candles,e,100);this.lastWfResult=n,n&&(this.plotBtMarkers(n),s(`🧪 ${b[this.previewTrader].name}: ${n.full.trades} trades · Net ${n.full.netUsd>=0?`+`:``}$${n.full.netUsd.toFixed(2)} · OOS ${n.outOfSample.netUsd>=0?`+`:``}$${n.outOfSample.netUsd.toFixed(2)}`)),this.render()};let we=this.body.querySelector(`#ab-clr-mk`);we&&(we.onclick=()=>{this.clearBtMarkers(),this.render()}),this.body.querySelector(`#ab-reset`).onclick=async()=>{if(e.dailyPnlUsd=0,e.wins=0,e.losses=0,e.tradesToday=0,e.consecLosses=0,e.cooldownUntilMs=0,e.maeSum=0,e.mfeSum=0,e.tradeCount=0,e.liveStartCollateral=this.getCbCollateral(),this.saveBotState(),V)try{let e=await this.pcFetch(`/api/cb/autotrader/reset_pnl`,`POST`,{});e.ok&&e.data?this.srvState=e.data:e.ok||s(`Server reset PnL err: ${e.data?.detail||e.data?.error||`HTTP ${e.status}`}`)}catch(e){s(`Server reset PnL err: ${e.message}`)}s(`Reset today's Auto-Trader stats & cooldown.`),this.hudMode!==`off`&&this.renderHud(!0),this.render()},this.body.querySelector(`#ab-hud-btn`).onclick=()=>{let e=this.hudMode===`off`?`open`:`off`;this.hudUserHid=e===`off`,this.setHudMode(e),this.render()};let Te=this.body.querySelector(`#ab-toggle`);Te&&(Te.onclick=async()=>{if(e.running){e.running=!1,t.liveMode&&this.browserLock(!1),this.logBot(`Bot stopped by user.`),this.renderHud(!0),this.render();return}$();let n=p(t);if(t.liveMode){let e=`Working Margin $${n.marginUsd} · Auto Risk $${n.riskUsd}/trade · Smart Lev`;if(!this.getAutoPilotOn()){alert(`Turn ON Auto-Pilot in Trade first — the bot never opens real trades without 24/7 stop management.`);return}if(!confirm(`Start Smart Auto-Bot with REAL Coinbase money (${e}, daily stop -$${n.maxDailyLossUsd})?`))return;let t=await this.browserLock(!0);if(!t.ok){alert(t.error||`Another bot is already trading this account with real money.`);return}this.lastLockBeatMs=Date.now()}e.running=!0,e.lastBarTime=0,e.consecLosses=0,this.botSymbol=this.symbol,this.logBot(`Started (${t.liveMode?`REAL`:`Practice`} · Smart Auto · Margin $${n.marginUsd} · Max Loss $${n.maxDailyLossUsd})`),s(`⚡ Smart Auto-Bot started (${t.liveMode?`REAL COINBASE`:`Shadow Practice`})`),this.hudMode===`off`?this.setHudMode(`open`):this.renderHud(!0),this.render()});let Ee=this.body.querySelector(`#ab-kill`);Ee&&(Ee.onclick=()=>{this.triggerFlattenAll()}),this.bindDailySummaryCard(),this.bindServerBotCard($),this.bindPcLinkCard()}renderPcLinkCard(){if(this.isLocalPcHost()){let e=this.remoteInfo,t=!!e?.urls?.some(e=>e.label.includes(`Tailscale`)),n=!!e?.urls?.some(e=>e.label.includes(`Wi-Fi`)),r=e?.urls?.length?e.urls.map((e,t)=>`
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
        </details>`}if(this.pcLink){let e=this.pcLink.urls[this.pcLink.activeIdx]||this.pcLink.urls[0],t=k(e),n=e.replace(/^https?:\/\//i,``),r=this.srvSupported&&!this.pcLinkErr,i=this.pcLink.urls.map((e,t)=>{let n=k(e),i=t===this.pcLink.activeIdx;return`<span class="lux-chip ${i&&r?`ok`:``}" title="${this.esc(e)}">${i&&r?`● `:``}${n} <small class="muted">${this.esc(e.replace(/^https?:\/\//i,``))}</small></span>`}).join(``),a=this.pcLink.urls.some(e=>k(e)===`Tailscale`),o=this.pcLink.urls.some(e=>k(e)===`Home Wi-Fi`);return`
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
      </div>`}bindPcLinkCard(){let e=this.body.querySelector(`#pc-pair-drawer`);e&&(e.ontoggle=()=>{this.pairOpen=e.open,e.open&&!this.remoteInfo&&this.fetchRemoteInfo().then(()=>this.render())});let t=(e,t)=>{let n=JSON.stringify({urls:e,url:e[0],token:t});return`jc1:${btoa(unescape(encodeURIComponent(n))).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}`},n=async(e,t)=>{try{await navigator.clipboard.writeText(e),s(`📋 ${t} copied — paste it on your phone!`)}catch{prompt(`Copy this ${t} and paste it on your phone:`,e)}},r=this.body.querySelector(`#pc-copy-pair`);r&&this.remoteInfo&&(r.onclick=()=>void n(this.remoteInfo.pairCode,`Auto-Switch Pairing Code`));for(let e of this.body.querySelectorAll(`.pc-copy-url`))e.onclick=()=>{let r=Number(e.dataset.idx),i=this.remoteInfo?.urls?.[r];i&&this.remoteInfo&&n(t([i.url],this.remoteInfo.token),`${i.label} Pairing Code`)};let i=this.body.querySelector(`#pc-rotate-tok`);i&&(i.onclick=async()=>{if(confirm(`Generate a new secret PC Link token? Previously paired phones will need the new pairing code.`))try{let e=await fetch(`/api/cb/remote_token/rotate`,{method:`POST`,headers:{"Content-Type":`application/json`},body:`{}`});e.ok&&(this.remoteInfo=await e.json(),s(`🔄 New PC Link token generated!`),this.render())}catch(e){s(`Rotate err: ${e.message}`)}});let a=this.body.querySelector(`#pc-pair-btn`),o=this.body.querySelector(`#pc-pair-input`);a&&o&&(a.onclick=async()=>{let e=o.value.trim();if(e)try{let t={};if(e.startsWith(`jc1:`)){let n=e.slice(4).replace(/-/g,`+`).replace(/_/g,`/`),r=n+`=`.repeat((4-n.length%4)%4);t=JSON.parse(decodeURIComponent(escape(atob(r))))}else if(e.startsWith(`{`))t=JSON.parse(e);else throw Error(`Paste the full jc1:... code copied from your PC`);let n=Array.isArray(t.urls)&&t.urls.length?t.urls:t.url?[t.url]:[];if(!n.length||!t.token)throw Error(`Pairing code is missing URL or token`);if(this.savePcLink({urls:n,activeIdx:0,token:t.token}),s(`🔗 Connecting to your PC 24/7 Bot...`),await this.fetchServerBot(),this.srvSupported){let e=this.pcLink?k(this.pcLink.urls[this.pcLink.activeIdx]):`PC`;s(`🟢 Linked via ${e}!`),this.fetchServerJournal(),this.fetchServerBacktest()}this.render()}catch(e){s(`Pairing error: ${e.message}`)}});let c=this.body.querySelector(`#pc-add-route-btn`),l=this.body.querySelector(`#pc-add-route`);c&&l&&this.pcLink&&(c.onclick=async()=>{let e=l.value.trim();e&&(/^https?:\/\//i.test(e)||(e=`http://${e}`),!/:\d+$/.test(e)&&!e.startsWith(`https://`)&&(e=`${e}:8765`),this.savePcLink({urls:[...this.pcLink.urls,e],activeIdx:this.pcLink.activeIdx,token:this.pcLink.token}),s(`✅ Added ${k(e)} route (${e.replace(/^https?:\/\//i,``)})!`),await this.fetchServerBot(),this.render())});let u=this.body.querySelector(`#pc-retry`);u&&(u.onclick=async()=>{this.pcLinkErr=``,this.lastWifiProbeMs=0,await this.fetchServerBot(),this.render()});let d=this.body.querySelector(`#pc-unpair`);d&&(d.onclick=()=>{this.savePcLink(null),this.srvSupported=!1,this.srvState=null,this.srvJournalEntries=[],s(`Disconnected from PC 24/7 Bot.`),this.render()})}renderDailySummaryCard(){if(!this.srvSupported||!this.srvState)return``;let e=String(this.srvState.dayUtc||``),t=Array.isArray(this.srvState.dailySummaryDays)&&this.srvState.dailySummaryDays.length?this.srvState.dailySummaryDays:e?[e]:[],n=this.dailySummaryDay&&t.includes(this.dailySummaryDay)?this.dailySummaryDay:e,r=!n||n===e,i=r?this.srvState.dailySummary:this.dailySummaryCache[n]||null;if(!i&&!this.dailySummaryLoading)return``;let a=t.map(t=>`<option value="${this.esc(t)}"${t===n?` selected`:``}>${t===e?`Today (${this.esc(t)} · Live)`:this.esc(t)}</option>`).join(``);if(this.dailySummaryLoading||!i)return`
        <details id="ab-daily-summary-drawer" class="lux-adv" style="margin-top:10px"${this.dailySummaryOpen?` open`:``}>
          <summary><span>📋 Daily Auto-Trade Summary</span><small>Loading ${this.esc(n)}…</small></summary>
          <div class="lux-adv-body" style="padding-top:10px"><div class="muted" style="font-size:11px">Loading archived daily summary…</div></div>
        </details>`;let o=i.marketContext||{},s=i.counts||{},c=Array.isArray(i.verdict)?i.verdict:[],l=Array.isArray(i.signalBlockers)?i.signalBlockers:[],u=Array.isArray(i.executionBlockers)?i.executionBlockers:[],d=Array.isArray(i.tradesTaken)?i.tradesTaken:[],f=Array.isArray(i.skippedSetups)?i.skippedSetups:[],p=i.byBot||{},m=String(o.btcDominant||`PENDING`),h=m===`BULL`?`#34d399`:m===`BEAR`?`#f43f5e`:`#94a3b8`,g=o.regimePct||{},v=Number(g.TREND_BULL||0)+Number(g.TREND_BEAR||0),y=Number(g.CHOP_SHOCK||0)+Number(g.TRANSITION||0),b=c.map(e=>`<div style="font-size:11.5px;line-height:1.45;color:rgba(241,245,249,0.92);margin-top:4px">• ${this.esc(e)}</div>`).join(``),x=_.map(e=>{let t=p[e];if(!t)return``;let n=Number(t.pnlUsd||0),r=n>0?`#34d399`:n<0?`#f43f5e`:`#94a3b8`;return`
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
            <span style="padding:2px 7px;border-radius:5px;background:rgba(255,255,255,0.05)" class="muted">Watchlist: <b>${v}%</b> trend · <b>${Number(g.RANGE||0)}%</b> range · <b>${y}%</b> chop</span>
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
            </div>`}).join(``):`<div class="muted" style="font-size:11px;padding:8px;text-align:center">No coins match "${this.esc(this.coinSearch)}".</div>`,g=Array.isArray(this.srvState.log)?this.srvState.log.slice(0,5):[],_=g.length?`<div class="lux-mini-log">${g.map(e=>`<div>${this.esc(e)}</div>`).join(``)}</div>`:``,v=this.srvState.btcMacro||{},y=String(v.label||``),b=y===`BULL`?`#34d399`:y===`BEAR`?`#f43f5e`:`#94a3b8`,x=this.srvState.gateFunnel||{},S=Number(this.srvState.weeklyPnlUsd||0),C=!!this.srvState.weeklyThrottled,w=Number(this.srvState.equityDdPct||0),T=Number(this.srvState.equityDdMult??1),E=Number(this.srvState.marketMedEr4||0),D=Number(this.srvState.regimeRiskMult??1),O=!!this.srvState.totalDdPaused,k=String(this.srvState.totalDdPauseReason||`Peak-Equity Total Drawdown Kill-Switch active`),A=!!this.srvState.dailyPaused,j=!!this.srvState.nativeAndroid,M=O?`<div style="margin:6px 0;padding:7px 9px;border-radius:7px;background:rgba(244,63,94,0.14);border:1px solid rgba(244,63,94,0.5);font-size:11px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="color:#fda4af"><b>🛑 TOTAL DD LOCK:</b> ${this.esc(k)}</span>
          <button type="button" id="srv-reset-dd" class="btn small danger">Reset DD Lock</button>
        </div>`:``,N=this.srvPreflight,P=N?`<div style="margin:6px 0;padding:6px 8px;border-radius:7px;background:${N.readyForLive?`rgba(46,229,157,0.09)`:`rgba(251,146,60,0.10)`};border:1px solid ${N.readyForLive?`rgba(46,229,157,0.4)`:`rgba(251,146,60,0.45)`};font-size:10.5px;line-height:1.4">
          <div style="font-weight:700;color:${N.readyForLive?`#2ee59d`:`#fb923c`}">${N.readyForLive?`✅ Live Preflight Ready`:`⚠ Live Preflight Blockers`} ${N.equityUsd?`<span class="muted" style="font-weight:400">(Equity $${Number(N.equityUsd).toFixed(2)})</span>`:``}</div>
          ${Array.isArray(N.blockers)&&N.blockers.length?`<div style="color:#fda4af;margin-top:2px">${N.blockers.map(e=>`• ${this.esc(e)}`).join(`<br/>`)}</div>`:``}
          ${Array.isArray(N.warnings)&&N.warnings.length?`<div class="muted" style="margin-top:2px">${N.warnings.map(e=>`• ${this.esc(e)}`).join(`<br/>`)}</div>`:``}
        </div>`:``,ee=y||Number(x.scanned||0)>0||C||A||w>0||!j?`<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:6px 0;padding:5px 7px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);font-size:10.5px">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            ${j?`<span style="padding:1px 6px;border-radius:4px;background:rgba(56,189,248,0.16);color:#7dd3fc;font-weight:700">📱 Android 24/7 Native</span>`:``}
            ${y?`<span style="padding:1px 6px;border-radius:4px;background:${b}22;color:${b};font-weight:700">BTC ${this.esc(y)} ${Number(v.ret4h||0)>=0?`+`:``}${Number(v.ret4h||0).toFixed(1)}%</span>`:``}
            ${Number(x.scanned||0)>0?`<span class="muted">Funnel: <b>${x.scanned}</b> scan → <b>${x.trend||0}</b> trend → <b>${x.erOk||0}</b> ER → <b>${x.trigger||0}</b> trig → <b class="up">${x.passed||0}</b> pass</span>`:``}
            <span class="muted">7d: <b class="${S>=0?`up`:`down`}">${S>=0?`+`:``}$${S.toFixed(2)}</b>${C?` <span style="color:#fb923c">(0.5×)</span>`:``}</span>
            ${E>0?`<span class="muted" title="Watchlist Median 4h Efficiency Ratio (Quant v10 causal regime scaler)">ER14: <b style="color:${D>=1.15?`#34d399`:D<=.85?`#fb923c`:`#cbd5e1`}">${E.toFixed(2)} (${D.toFixed(2)}×)</b></span>`:``}
            ${w>0?`<span class="muted">Peak DD: <b style="color:${T<.99?`#fb923c`:`#94a3b8`}">-${w.toFixed(1)}%</b>${T<.99?` <span style="color:#fb923c">(${T.toFixed(2)}× size)</span>`:``}</span>`:``}
            ${A?`<span style="color:#fb923c;font-weight:700">⏸ Auto-resumes UTC 00:00</span>`:``}
          </div>
          ${j?``:`<button type="button" id="srv-preflight-btn" class="btn small" style="padding:1px 7px;font-size:10px" ${this.srvPreflightLoading?`disabled`:``}>${this.srvPreflightLoading?`Checking...`:`🩺 Live Preflight`}</button>`}
        </div>`:``;return`
      ${r}
      <div class="lux-card" style="margin-top:10px;border-color:${n?`rgba(212,175,55,0.45)`:``}">
        <div class="lux-card-head">
          <span>24/7 Coinbase Coin Switchboard <small class="muted">(${j?`Android Native`:`Quant Engine v11`} · ${a.length} / ${l.length} ON)</small></span>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button type="button" class="btn small srv-wl-preset" data-preset="multi114" style="border-color:rgba(212,175,55,0.65);color:#f5d76e" title="Backtested 114 Multi-Asset Universe: 80 Crypto/Metals + 34 Ultra-Liquid Uncorrelated DRB Equities, Metals & Oil (<=12bp spread)">★ 114 Multi-Asset (Crypto + Macro)</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="aiRecommended" title="Core 32 liquid Coinbase USDC crypto perpetuals">Core 32</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="metals" title="Gold, Silver, Oil, Semiconductors & AI Macro Equities">Macro/Metals</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="all" title="Turn ALL available Coinbase perps ON">All ON</button>
          </div>
        </div>
        ${M}
        ${ee}
        ${P}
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
      </div>`}bindServerBotCard(e){if(!this.srvSupported||!this.srvState)return;let t=this.srvState.config||{},n=this.body.querySelector(`#srv-preflight-btn`);n&&(n.onclick=()=>{this.fetchPreflight()});let r=this.body.querySelector(`#srv-reset-dd`);r&&(r.onclick=()=>{this.resetDdLock()});let i=this.body.querySelector(`#srv-cb-enabled`);i&&(i.onchange=()=>{let e=i.checked;this.pushServerBot({coinbaseEnabled:e,broker:e?`coinbase`:`none`,enabled:!1}),s(e?`Coinbase Broker enabled — press Start when ready.`:`Coinbase Broker completely disabled (scanner, execution & Coinbase presets OFF).`)});let a=Array.isArray(t.watchlist)?[...t.watchlist]:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`],o=n=>{e();let r=this.autoBot.cfg,i=p(r,0,a.length),o=l(r,a.length,0),s=r.smartAuto?`30m`:this.body.querySelector(`#srv-tf`)?.value||t.timeframe||`30m`,c=r.smartAuto?o.maxOpenPositions:Math.max(1,Math.min(18,Math.round(Number(this.body.querySelector(`#srv-maxpos`)?.value)||t.maxOpenPositions||2))),u=r.smartAuto?!0:this.body.querySelector(`#srv-corr`)?.checked??!0,d=t.dryRun!==!1;return{enabled:n,smartAuto:r.smartAuto,autoScaleEquity:!!r.autoScaleEquity,traders:g(r.traders),dryRun:d,timeframe:s,watchlist:a.length?a:[`BTC_USDC-PERPETUAL`],correlationGuard:u,maxOpenPositions:c,brain:i.brain,direction:i.direction,sizingMode:i.sizingMode,riskUsd:i.riskUsd,marginUsd:i.marginUsd,riskProfile:y(r.riskProfile).profile,regimeScaling:r.regimeScaling!==!1,maxLeverage:i.maxLeverage,minRr:i.minRr,minGrade:i.minGrade,antiChase:i.antiChase,fundingFilter:i.fundingFilter,sessionOnly:i.sessionOnly,skipWeekends:i.skipWeekends,maxDailyLossUsd:i.maxDailyLossUsd,dailyProfitLockUsd:i.dailyProfitLockUsd,maxTradesPerDay:i.maxTradesPerDay,cooldownMins:i.cooldownMins,maxConsecLosses:i.maxConsecLosses}};for(let e of this.body.querySelectorAll(`.srv-coin-tog`))e.onchange=()=>{let t=e.dataset.pid;if(e.checked)a.includes(t)||(a=[...a,t]);else{if(a.length<=1){e.checked=!0;return}a=a.filter(e=>e!==t)}this.pushServerBot(o(!!this.srvState?.running))};let c=this.body.querySelector(`#srv-coin-search`);c&&(c.oninput=()=>{let e=c.selectionStart??c.value.length;this.coinSearch=c.value,this.render();let t=this.body?.querySelector(`#srv-coin-search`);t&&(t.focus(),t.setSelectionRange(e,e))});for(let e of this.body.querySelectorAll(`.srv-cfilt`))e.onclick=()=>{let t=e.dataset.cf;(t===`all`||t===`on`||t===`crypto`||t===`macro`)&&(this.coinFilter=t,this.render())};let u=Array.isArray(this.srvState?.availableProducts)?this.srvState.availableProducts.map(e=>String(e.productId)).filter(Boolean):[],d=`BTC_USDC-PERPETUAL.ETH_USDC-PERPETUAL.SOL_USDC-PERPETUAL.BCH_USDC-PERPETUAL.XRP_USDC-PERPETUAL.LINK_USDC-PERPETUAL.AVAX_USDC-PERPETUAL.DOGE_USDC-PERPETUAL.BNB_USDC-PERPETUAL.ADA_USDC-PERPETUAL.HYPE_USDC-PERPETUAL.SILVER_USDC-PERPETUAL.1000SHIB_USDC-PERPETUAL.DOT_USDC-PERPETUAL.RUNE_USDC-PERPETUAL.ZEC_USDC-PERPETUAL.QNT_USDC-PERPETUAL.ENA_USDC-PERPETUAL.PENDLE_USDC-PERPETUAL.UNI_USDC-PERPETUAL.HBAR_USDC-PERPETUAL.CRV_USDC-PERPETUAL.AAVE_USDC-PERPETUAL.RENDER_USDC-PERPETUAL.DASH_USDC-PERPETUAL.ARB_USDC-PERPETUAL.LDO_USDC-PERPETUAL.EIGEN_USDC-PERPETUAL.NEAR_USDC-PERPETUAL.1000PEPE_USDC-PERPETUAL.STRK_USDC-PERPETUAL.PAXG_USDC-PERPETUAL.SUI_USDC-PERPETUAL.WLD_USDC-PERPETUAL.TAO_USDC-PERPETUAL.FET_USDC-PERPETUAL.ALGO_USDC-PERPETUAL.TRUMP_USDC-PERPETUAL.LTC_USDC-PERPETUAL.VVV_USDC-PERPETUAL.LIT_USDC-PERPETUAL.FIL_USDC-PERPETUAL.PUMP_USDC-PERPETUAL.XPL_USDC-PERPETUAL.INJ_USDC-PERPETUAL.XLM_USDC-PERPETUAL.TRX_USDC-PERPETUAL.ONDO_USDC-PERPETUAL.ZRO_USDC-PERPETUAL.JTO_USDC-PERPETUAL.WLFI_USDC-PERPETUAL.ASTER_USDC-PERPETUAL.APT_USDC-PERPETUAL.PENGU_USDC-PERPETUAL.OP_USDC-PERPETUAL.TIA_USDC-PERPETUAL.CHIP_USDC-PERPETUAL.FARTCOIN_USDC-PERPETUAL.ICP_USDC-PERPETUAL.ETC_USDC-PERPETUAL.AERO_USDC-PERPETUAL.SEI_USDC-PERPETUAL.ETHFI_USDC-PERPETUAL.WIF_USDC-PERPETUAL.JUP_USDC-PERPETUAL.MON_USDC-PERPETUAL.MORPHO_USDC-PERPETUAL.1000BONK_USDC-PERPETUAL.GRAM_USDC-PERPETUAL.GRASS_USDC-PERPETUAL.VIRTUAL_USDC-PERPETUAL.NIGHT_USDC-PERPETUAL.ATOM_USDC-PERPETUAL.POL_USDC-PERPETUAL.PYTH_USDC-PERPETUAL.BOME_USDC-PERPETUAL.BERA_USDC-PERPETUAL.PNUT_USDC-PERPETUAL.COMP_USDC-PERPETUAL.W_USDC-PERPETUAL.GOLD_USDC-PERPETUAL.WTIOIL_USDC-PERPETUAL.BRENTOIL_USDC-PERPETUAL.SOXS_USDC-PERPETUAL.SOXL_USDC-PERPETUAL.QQQ_USDC-PERPETUAL.NVDA_USDC-PERPETUAL.KORU_USDC-PERPETUAL.META_USDC-PERPETUAL.SNXX_USDC-PERPETUAL.MU_USDC-PERPETUAL.TSLA_USDC-PERPETUAL.LITE_USDC-PERPETUAL.HOOD_USDC-PERPETUAL.SPCX_USDC-PERPETUAL.DELL_USDC-PERPETUAL.AMD_USDC-PERPETUAL.MSTR_USDC-PERPETUAL.TSM_USDC-PERPETUAL.COIN50_USDC-PERPETUAL.AVGO_USDC-PERPETUAL.SKHY_USDC-PERPETUAL.NBIS_USDC-PERPETUAL.GOOGL_USDC-PERPETUAL.MRVL_USDC-PERPETUAL.ARM_USDC-PERPETUAL.CRWV_USDC-PERPETUAL.EWY_USDC-PERPETUAL.SNDK_USDC-PERPETUAL.INTC_USDC-PERPETUAL.CBRS_USDC-PERPETUAL.CRCL_USDC-PERPETUAL.DRAM_USDC-PERPETUAL.BE_USDC-PERPETUAL`.split(`.`),f={multi114:d,aiRecommended:d.slice(0,32),metals:d.slice(80).concat([`SILVER_USDC-PERPETUAL`,`PAXG_USDC-PERPETUAL`]),all:u.length?u:d};for(let e of this.body.querySelectorAll(`.srv-wl-preset`))e.onclick=()=>{let t=f[e.dataset.preset||``];t&&(a=[...t],this.pushServerBot(o(!!this.srvState?.running)))};for(let e of[`#srv-tf`,`#srv-maxpos`,`#srv-corr`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{this.pushServerBot(o(!!this.srvState?.running))})}let m=this.body.querySelector(`#srv-toggle`);m&&(m.onclick=()=>{let e=!!this.srvState?.running,n=t.dryRun!==!1;(e||n||confirm(`Start 24/7 Smart Scanner with REAL Coinbase money (runs even when browser is closed)?`))&&this.pushServerBot(o(!e))})}renderWhales(){let e=this.whaleLines.length?`<button id="wh-clear" class="btn small danger">Clear Lines</button>`:``,t=``;t=this.whalesLoading?`<div class="bw-empty">Scanning top profitable Hyperliquid traders live...</div>`:this.whalesErr?`<div class="cb-msg err">${this.esc(this.whalesErr)}</div>`:this.whales.length?this.whales.map((e,t)=>{let n=e.side===`LONG`?`up`:`down`,r=e.uPnl>=0?`up`:`down`;return`<div class="wh-card">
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
    `;let i=this.body.querySelector(`#gr-lo`),a=this.body.querySelector(`#gr-hi`),o=e=>{this.lastPrice<=0||(i.value=(this.lastPrice*(1-e)).toFixed(1),a.value=(this.lastPrice*(1+e)).toFixed(1))};this.body.querySelector(`#gr-auto1`).onclick=()=>o(.01),this.body.querySelector(`#gr-auto2`).onclick=()=>o(.02),this.body.querySelector(`#gr-auto5`).onclick=()=>o(.05),this.body.querySelector(`#gr-toggle`).onclick=async()=>{if(e.running){let t=e.liveMode;e.running=!1,this.gridToken++,this.gridOrderInFlight=!1,this.clearGridLines(),t&&!(this.autoBot.running&&this.autoBot.cfg.liveMode)&&this.browserLock(!1),this.render();return}let t=Number(i.value),n=Number(a.value),r=Math.max(3,Math.min(40,Math.round(Number(this.body.querySelector(`#gr-n`).value)||10))),o=Math.max(1,Number(this.body.querySelector(`#gr-bud`).value)||100),c=Math.max(1,Math.min(50,Math.round(Number(this.body.querySelector(`#gr-lev`).value)||10))),l=Number(this.body.querySelector(`#gr-sl`).value),u=Number.isFinite(l)?Math.max(0,l):1.5,d=this.body.querySelector(`#gr-live`).checked;if(!(n>t)){s(`Upper range must be higher than Lower range`);return}if(d){let e=this.getActiveCbProduct();if(e&&this.baseCoin(e)!==this.baseCoin(this.symbol)){alert(`Selected Coinbase product (${e}) does not match current chart (${this.symbol}). Switch product in 🔒 Trade first.`);return}if(this.autoBot.running&&this.autoBot.cfg.liveMode){alert(`Quant Auto-Trader is already trading REAL money — stop it first before starting a Live Grid Bot.`);return}if(!confirm(`Start LIVE Coinbase Grid Bot ($${o} margin @ ${c}x, ${r} levels)?`))return;let t=await this.browserLock(!0);if(!t.ok){alert(t.error||`Another bot is already trading this account with real money.`);return}this.lastLockBeatMs=Date.now()}let f=[];for(let e=0;e<=r;e++)f.push(t+(n-t)*e/r);this.gridToken++,this.gridOrderInFlight=!1,this.gridSymbol=this.symbol,this.gridLastSide=``,this.grid={running:!0,liveMode:d,lower:t,upper:n,grids:r,budgetUsd:o,leverage:c,stopOutPct:u,levels:f,lastIdx:-1,fills:0,netGrids:0,realizedUsd:0,lastPrice:this.lastPrice},this.drawGridLines(),s(`Grid Bot started (${d?`LIVE`:`Paper`} · ${r} levels)`),this.render()}}renderStatsTable(e,t,n){if(!t)return``;let r=n?n.filter(e=>t[e]):Object.keys(t);if(!r.length)return``;let i=r.map(e=>{let n=t[e],r=Number(n.netUsd||0),i=Number(n.avgR||0),a=r>=0?`up`:`down`,o=i>=0?`up`:`down`,s=Number(n.profitFactor||0),c=s>=99?`∞`:s.toFixed(2);return`<tr style="border-top:1px solid rgba(255,255,255,0.06)">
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
        </tr>`}).join(``),p=Array.isArray(e.portfolio?.folds)?e.portfolio.folds:Array.isArray(e.portfolio?.rollingFolds)?e.portfolio.rollingFolds:[],m=e.portfolio?.monteCarlo||e.monteCarlo||null,h=Number(m?.pProfit??m?.pProfitPct??0),g=Number(m?.p95MaxDdUsd??m?.p95DdUsd??0),_=m?.method===`block_bootstrap_5d`?`5d Block Bootstrap (${m.runs}×)`:`Monte Carlo (${m?.runs||0}×)`,v=Array.isArray(e.portfolio?.costStress)?e.portfolio.costStress:[],y=Array.isArray(e.portfolio?.equityCurve)?e.portfolio.equityCurve:Array.isArray(r.equityCurve)?r.equityCurve:[],b=e.bySide||e.portfolio?.bySide||null,x=v.length?`<div style="margin-top:8px">
            <div style="font-size:10.5px;font-weight:700;color:#93c5fd;margin-bottom:3px">Cost &amp; Slippage Stress Matrix (Real-World Friction Audit)</div>
            <table style="width:100%;border-collapse:collapse;font-size:10.5px">
              <thead><tr class="muted" style="text-align:right">
                <th style="text-align:left;padding:2px 4px">Friction Tier</th>
                <th style="padding:2px 4px">Net</th>
                <th style="padding:2px 4px">PF</th>
                <th style="padding:2px 4px">Max DD</th>
                <th style="padding:2px 4px">Edge</th>
              </tr></thead>
              <tbody>${v.map(e=>{let t=Number(e.netUsd||0)>=0;return`<tr style="border-top:1px solid rgba(255,255,255,0.06)">
                  <td style="padding:3px 4px">${this.esc(String(e.label||``))}</td>
                  <td style="padding:3px 4px;text-align:right" class="${t?`up`:`down`}"><b>${t?`+`:``}$${Number(e.netUsd||0).toFixed(1)}</b></td>
                  <td style="padding:3px 4px;text-align:right">${Number(e.profitFactor||0).toFixed(2)}</td>
                  <td style="padding:3px 4px;text-align:right" class="down">-$${Number(e.maxDdUsd||0).toFixed(1)}</td>
                  <td style="padding:3px 4px;text-align:right" class="${Number(e.avgEdgeBps||0)>=0?`up`:`down`}">${Number(e.avgEdgeBps||0)>=0?`+`:``}${Number(e.avgEdgeBps||0).toFixed(0)} bp</td>
                </tr>`}).join(``)}</tbody>
            </table>
          </div>`:``,S=p.length?`<div style="margin-top:8px">
            <div style="font-size:10.5px;font-weight:700;color:#93c5fd;margin-bottom:3px">4-Fold Chronological Walk-Forward (${p.filter(e=>Number(e.totalR||e.netUsd||0)>0).length}/${p.length} Positive Folds)</div>
            <div style="display:grid;grid-template-columns:repeat(${Math.min(4,p.length)},1fr);gap:4px">
              ${p.map((e,t)=>{let n=Number(e.netUsd||0)>=0?`#34d399`:`#f43f5e`;return`<div style="padding:4px 5px;border-radius:6px;background:${n}14;border:1px solid ${n}44;font-size:10px;text-align:center">
                  <div class="muted">Fold ${t+1} (${e.trades||0})</div>
                  <b style="color:${n}">${Number(e.netUsd||0)>=0?`+`:``}$${Number(e.netUsd||0).toFixed(1)}</b>
                  <div class="muted">${Number(e.totalR||0)>=0?`+`:``}${Number(e.totalR||0).toFixed(1)}R · ${Number(e.winRate||0).toFixed(0)}%</div>
                </div>`}).join(``)}
            </div>
          </div>`:``,C=l||o,w=y.length>=2?this.renderSvgEquity(y,64):``;a=`
        <div style="margin-top:8px;padding:7px 9px;border-radius:7px;background:${i};border:1px solid ${n}55;font-size:11px;line-height:1.4">
          <div style="color:${n};font-weight:700;margin-bottom:3px">${t?`✅ Edge Check Passed`:`⚠ Honest Check — Not Proven Yet`} <span class="muted" style="font-weight:400">(${r.days}d · ${r.timeframe} · ${(r.coins||[]).join(`, `)} · ${d})</span></div>
          <div>${this.esc(String(e.verdict||``))}</div>
          ${t?`<button id="srv-bt-apply" type="button" class="btn small primary" style="margin-top:6px">Apply Recommended Min Grade: ${this.esc(t.minGrade)}</button>`:``}
        </div>

        ${w}

        <div class="bt-grid" style="margin-top:8px">
          <div><span>Full (Min ${this.esc(String(e.minGradeUsed||`A`))})</span><b class="${o.netUsd>=0?`up`:`down`}">${o.netUsd>=0?`+`:``}$${Number(o.netUsd||0).toFixed(2)} (${o.trades||0})</b></div>
          <div><span>Win% / Avg R / PF</span><b>${Number(o.winRate||0).toFixed(0)}% · ${o.avgR>=0?`+`:``}${Number(o.avgR||0).toFixed(2)}R · PF ${Number(o.profitFactor||0).toFixed(2)}</b></div>
          <div><span>70% In-Sample</span><b class="${s.netUsd>=0?`up`:`down`}">${s.netUsd>=0?`+`:``}$${Number(s.netUsd||0).toFixed(2)} (${s.avgR>=0?`+`:``}${Number(s.avgR||0).toFixed(2)}R · ${s.trades||0})</b></div>
          <div><span>30% Unseen OOS</span><b class="${c.netUsd>=0?`up`:`down`}">${c.netUsd>=0?`+`:``}$${Number(c.netUsd||0).toFixed(2)} (${c.avgR>=0?`+`:``}${Number(c.avgR||0).toFixed(2)}R · ${c.trades||0})</b></div>
          <div><span>Sharpe / Sortino</span><b>${Number(C.sharpe||0).toFixed(2)} / ${Number(C.sortino||0).toFixed(2)}</b></div>
          <div><span>Funding / Max DD</span><b>${Number(C.fundingUsd||0)>=0?`+`:``}$${Number(C.fundingUsd||0).toFixed(2)} · <span class="down">-$${Number(C.maxDdUsd||0).toFixed(1)}</span></b></div>
          ${(()=>{let e=Math.max(1,Number(r.days||90)),t=Number(C.netUsd||0),n=Math.max(1,Number(C.trades||0)),i=t/e*30,a=t/e*365,o=t/n;return`
              <div><span>Est. Monthly / Yearly</span><b class="${i>=0?`up`:`down`}">${i>=0?`+`:``}$${i.toFixed(1)}/mo · ${a>=0?`+`:``}$${Math.abs(a)>=1e3?Math.round(a).toLocaleString():a.toFixed(0)}/yr</b></div>
              <div><span>Expectancy / Trade</span><b class="${o>=0?`up`:`down`}">${o>=0?`+`:``}$${o.toFixed(2)} (${Number(C.avgR||0)>=0?`+`:``}${Number(C.avgR||0).toFixed(2)}R)</b></div>`})()}
          ${l?`<div><span>Portfolio Sim (Sync)</span><b class="${l.netUsd>=0?`up`:`down`}">${l.netUsd>=0?`+`:``}$${Number(l.netUsd||0).toFixed(2)} (${l.trades||0} · PF ${Number(l.profitFactor||0).toFixed(2)}${l.avgEdgeBps==null?``:` · ${Number(l.avgEdgeBps)>=0?`+`:``}${Number(l.avgEdgeBps).toFixed(0)}bp`})</b></div>`:``}
          ${e.portfolio?.compounded&&Number(e.portfolio.compounded.endEq||0)>0?`<div><span>Compounded (Auto-Scale)</span><b class="${Number(e.portfolio.compounded.retPct||0)>=0?`up`:`down`}">$${Number(e.portfolio.compounded.initEq||100).toFixed(0)} → $${Number(e.portfolio.compounded.endEq).toFixed(1)} (${Number(e.portfolio.compounded.moPct||0)>=0?`+`:``}${Number(e.portfolio.compounded.moPct||0).toFixed(1)}%/mo · DD -${Number(e.portfolio.compounded.maxDdPct||0).toFixed(1)}%)</b></div>`:``}
          ${Number(C.pyramidAdds||0)>0||Number(C.skimTrades||0)>0?`<div><span>📈 Pyramid / Skim</span><b style="color:#7dd3fc">${Number(C.pyramidAdds||0)} adds (${Number(C.pyramidTrades||0)} tr) · ${Number(C.skimTrades||0)} skims</b></div>`:``}
          ${m&&Number(m.runs||0)>0?`<div><span>${this.esc(_)}</span><b class="${h>=80?`up`:`down`}">${h.toFixed(0)}% Profit · P95 DD -$${g.toFixed(0)}</b></div>`:u?`<div><span>Portfolio Unseen OOS</span><b class="${u.netUsd>=0?`up`:`down`}">${u.netUsd>=0?`+`:``}$${Number(u.netUsd||0).toFixed(2)} (PF ${Number(u.profitFactor||0).toFixed(2)})</b></div>`:``}
        </div>

        ${S}
        ${x}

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
        ${b?this.renderStatsTable(`By Direction (LONG vs SHORT)`,b,[`LONG`,`SHORT`]):``}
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
            <option value="trend"${this.srvBtTrader===`trend`?` selected`:``}>📈 Apex CTA Trend v13 (4h)</option>
            <option value="dipcta"${this.srvBtTrader===`dipcta`?` selected`:``}>🎯 CTA Dip Continuation v13 (4h)</option>
            <option value="breakout"${this.srvBtTrader===`breakout`?` selected`:``}>🚀 Squeeze Expansion v13 (1h + Pyramid)</option>
            <option value="retest"${this.srvBtTrader===`retest`?` selected`:``}>🧱 Structure Pullback v13 (1h Non-Squeeze)</option>
            <option value="range"${this.srvBtTrader===`range`?` selected`:``}>🔁 Stop-Hunt Sweep v13 (30m)</option>
            <option value="scalp"${this.srvBtTrader===`scalp`?` selected`:``}>⚡ Fast Scalper v13 (15m)</option>
            <option value="all"${this.srvBtTrader===`all`?` selected`:``}>All 6 Auto-Traders (v13 Fleet)</option>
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
            <option value="30m"${this.srvBtTf===`30m`?` selected`:``}>30m</option>
            <option value="1h"${this.srvBtTf===`1h`?` selected`:``}>1h</option>
            <option value="4h"${this.srvBtTf===`4h`?` selected`:``}>4h (Apex CTA v9)</option>
          </select>
          <button id="srv-bt-run" type="button" class="btn primary small" style="flex:1"${t?` disabled`:``}>${t?`Running Backtest...`:`Run Multi-Coin Proof Test`}</button>
        </div>
        ${a}
      </div>`}bindServerBacktestCard(){let e=this.body?.querySelector(`#srv-bt-trader`);e&&(e.onchange=()=>{let t=e.value;if((t===`enabled`||t===`all`||t in b)&&(this.srvBtTrader=t,t in b)){this.srvBtTf=b[t].timeframe;let e=this.body?.querySelector(`#srv-bt-tf`);e&&(e.value=this.srvBtTf)}});let t=this.body?.querySelector(`#srv-bt-days`);t&&(t.onchange=()=>{this.srvBtDays=Number(t.value)||60});let n=this.body?.querySelector(`#srv-bt-tf`);n&&(n.onchange=()=>{let e=n.value;this.srvBtTf=e===`5m`||e===`15m`||e===`30m`||e===`1h`||e===`4h`?e:`4h`});let r=this.body?.querySelector(`#srv-bt-run`);r&&(r.onclick=()=>{this.startServerBacktest()});let i=this.body?.querySelector(`#srv-bt-apply`);i&&(i.onclick=()=>{let e=this.srvBtState?.result?.summary?.recommendation?.minGrade;(e===`A+`||e===`A`||e===`B`)&&(this.autoBot.cfg.minGrade=e,e!==`A`&&(this.autoBot.cfg.smartAuto=!1),this.lastEvalBarKey=``,this.saveBotState(),this.srvSupported&&this.pushServerBot({minGrade:e,smartAuto:this.autoBot.cfg.smartAuto}),s(`Applied Min Grade ${e}${e===`A`?` (Quant v6 default)`:` (Manual Grade override enabled)`} to Auto-Trader!`))})}renderBacktest(){this.body.innerHTML=`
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
    `,this.bindServerBacktestCard();let e=this.body.querySelector(`#bt-clr`);e&&(e.onclick=()=>{this.clearBtMarkers(),this.render()});let t=()=>{let e=this.body.querySelector(`#bt-strat`).value,t=Math.max(10,Number(this.body.querySelector(`#bt-cap`).value)||100),n=Math.max(1,Math.min(50,Number(this.body.querySelector(`#bt-lev`).value)||10)),r=Math.max(0,Number(this.body.querySelector(`#bt-sl`).value)||0),i=Math.max(0,Number(this.body.querySelector(`#bt-tp`).value)||0),a=this.body.querySelector(`#bt-out`);if(e===`quant`||e===`scalp`||e===`breakout`||e===`range`){if(!this.candles||this.candles.c.length<60){a.innerHTML=`<div class="bw-empty">Need at least 60 candles loaded to run Walk-Forward backtest.</div>`;return}let r=e===`quant`?`trend`:e,i={...c(this.autoBot.cfg,r),maxLeverage:n},o=C(this.candles,i,t);if(!o){a.innerHTML=`<div class="bw-empty">Not enough candles loaded yet.</div>`;return}this.plotBtMarkers(o);let s=o.full.netUsd>=0?`up`:`down`,l=o.full.netUsd/t*100;a.innerHTML=`
          <div class="bt-grid">
            <div><span>Net PnL</span><b class="${s}">${o.full.netUsd>=0?`+`:``}$${o.full.netUsd.toFixed(2)} (${l>=0?`+`:``}${l.toFixed(1)}%)</b></div>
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
        </div>`:`<div class="bw-empty">Not enough candles loaded yet (need 40+ bars).</div>`};this.body.querySelector(`#bt-run`).onclick=t,t()}mergedJournalEntries(){let e=Number(this.srvState?.pnlStartTs||0),t=new Map;for(let n of this.srvJournalEntries)e>0&&Number(n.ts||0)<e||t.set(n.id,n);for(let n of this.localJournal)e>0&&Number(n.ts||0)<e||t.set(n.id,n);return Array.from(t.values()).sort((e,t)=>t.ts-e.ts)}renderJournal(){let e=this.mergedJournalEntries(),t=this.journalFilter===`all`?e:e.filter(e=>e.mode===this.journalFilter),n=this.journalBotFilter===`all`?t:t.filter(e=>String(e.trader||`trend`)===this.journalBotFilter),r=j(n),i=e=>{let t={},r=Array.from(new Set(n.map(t=>String(t[e]||(e===`trader`?`trend`:`UNKNOWN`))))).sort();for(let i of r)t[i]=j(n.filter(t=>String(t[e]||(e===`trader`?`trend`:`UNKNOWN`))===i));return t},a=[],o=0;for(let e of[...n].sort((e,t)=>(Number(e.ts)||0)-(Number(t.ts)||0)))o+=Number(e.pnlUsd)||0,a.push({eq:o});let s=a.length>=2?this.renderSvgEquity(a.slice(-150),58):``,c=[{id:`all`,label:`All (${e.length})`},{id:`real`,label:`⚡ Real (${e.filter(e=>e.mode===`real`).length})`},{id:`shadow`,label:`👻 Shadow (${e.filter(e=>e.mode===`shadow`).length})`},{id:`practice`,label:`🧪 Practice (${e.filter(e=>e.mode===`practice`).length})`}].map(e=>`<button type="button" class="btn small jn-flt${this.journalFilter===e.id?` primary`:``}" data-m="${e.id}">${e.label}</button>`).join(``),l=[{id:`all`,label:`All Bots (${t.length})`},..._.map(e=>({id:e,label:`${b[e].icon} ${b[e].shortName} (${t.filter(t=>String(t.trader||`trend`)===e).length})`}))].map(e=>`<button type="button" class="btn small jn-bflt${this.journalBotFilter===e.id?` primary`:``}" data-b="${e.id}">${e.label}</button>`).join(``),u=e=>e===`real`?`<span style="color:#2ee59d">⚡</span>`:e===`shadow`?`<span style="color:#7dd3fc">👻</span>`:`<span style="color:#fbbf24">🧪</span>`,d=this.journalShowAll?n:n.slice(0,100),f=d.map(e=>{let t=new Date((Number(e.ts)||0)*1e3),n=`${String(t.getMonth()+1).padStart(2,`0`)}/${String(t.getDate()).padStart(2,`0`)} ${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`,r=Number(e.pnlUsd)||0,i=Number(e.rMultiple)||0,a=Number(e.riskUsd)||0,o=Number(e.maePct)||0,s=Number(e.mfePct)||0,c=Number(e.pyramidAdds||0),l=!!e.tp1Skimmed,d=String(e.fillMode||``).toLowerCase(),f=e.slippageBps!=null&&Number.isFinite(Number(e.slippageBps))?Number(e.slippageBps):null,p=String(e.regime||`UNKNOWN`),m=r>=0?`up`:`down`,h=e.side===`LONG`?`up`:`down`,g=String(e.trader||`trend`),_=b[g]||b.trend,v=`[${_.name}] ${e.tag||p} · Entry $${N(Number(e.entry)||0)} → Exit $${N(Number(e.exit)||0)} · Risk $${a.toFixed(2)} · MAE -${o.toFixed(2)}% / MFE +${s.toFixed(2)}%${d?` · Fill: ${d}`:``}${f===null?``:` · Slip: ${f>=0?`+`:``}${f.toFixed(1)} bps`}${c>0?` · ${c} Pyramid Add(s)`:``}${l?` · TP1 Skimmed`:``}`,y=`${d.includes(`maker`)?` <span style="color:#34d399;font-size:9px" title="Maker fill (${this.esc(d)})">M</span>`:d?` <span style="color:#fb923c;font-size:9px" title="Taker/Market fill (${this.esc(d)})">T</span>`:``}${c>0?` <span style="color:#7dd3fc" title="${c} pyramid add(s)">+${c}p</span>`:``}${l?` <span style="color:#e5c158" title="TP1 Skimmed">✂</span>`:``}`;return`<tr style="border-top:1px solid rgba(255,255,255,0.06)" title="${this.esc(v)}">
        <td style="padding:3px 3px" class="muted">${n}</td>
        <td style="padding:3px 3px">${u(String(e.mode||``))} <b class="${h}">${this.esc(String(e.coin||this.baseCoin(String(e.symbol||``))))} ${e.side===`LONG`?`L`:`S`}</b></td>
        <td style="padding:3px 3px"><span title="${this.esc(_.name)}">${_.icon}</span> <b>${this.esc(String(e.grade||`?`))}</b> <span class="muted">${this.esc(_.shortName)}</span>${y}</td>
        <td style="padding:3px 3px" class="muted">${this.esc(String(e.exitReason||`Closed`))}</td>
        <td style="padding:3px 3px;text-align:right" class="${m}">${i>=0?`+`:``}${i.toFixed(2)}R</td>
        <td style="padding:3px 3px;text-align:right" class="${m}"><b>${r>=0?`+`:``}$${r.toFixed(2)}</b></td>
      </tr>`}).join(``),p=r.netUsd>=0?`up`:`down`,m=r.avgR>=0?`up`:`down`,h=r.profitFactor>=99?`∞`:r.profitFactor.toFixed(2),g=new Map;for(let e of n){let t=String(e.coin||this.baseCoin(String(e.symbol||`UNKNOWN`))).toUpperCase(),n=g.get(t)||[];n.push(e),g.set(t,n)}let v=Array.from(g.entries()).map(([e,t])=>({coin:e,stats:j(t),mae:t.reduce((e,t)=>e+(Number(t.maePct)||0),0)/Math.max(1,t.length),mfe:t.reduce((e,t)=>e+(Number(t.mfePct)||0),0)/Math.max(1,t.length)})).sort((e,t)=>t.stats.netUsd-e.stats.netUsd),y=v.filter(e=>e.stats.netUsd>0).length,x=v.filter(e=>e.stats.netUsd<0).length,S=v.length?v[0]:null,C=v.length?v[v.length-1]:null,w=Math.max(1,...v.map(e=>Math.abs(e.stats.netUsd))),T=n.filter(e=>e.side===`LONG`),E=n.filter(e=>e.side===`SHORT`),D=j(T),O=j(E),k=n.length?n.reduce((e,t)=>e+(Number(t.maePct)||0),0)/n.length:0,A=n.length?n.reduce((e,t)=>e+(Number(t.mfePct)||0),0)/n.length:0,P=n.filter(e=>!!e.fillMode),ee=P.filter(e=>String(e.fillMode||``).toLowerCase().includes(`maker`)).length,F=P.length?ee/P.length*100:null,I=n.map(e=>e.slippageBps).filter(e=>e!=null&&Number.isFinite(Number(e))).map(Number).sort((e,t)=>e-t),L=I.length?I.reduce((e,t)=>e+t,0)/I.length:null,R=I.length?I[I.length>>1]:null,te=n.map(e=>e.er14).filter(e=>e!=null&&Number.isFinite(Number(e))&&Number(e)>0).map(Number),z=te.length?te.reduce((e,t)=>e+t,0)/te.length:null,B=P.length>0||I.length>0||z!==null?`<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:6px 0 8px;padding:6px 9px;border-radius:7px;background:rgba(56,189,248,0.06);border:1px solid rgba(56,189,248,0.22);font-size:10.5px">
          <b style="color:#7dd3fc">⚡ Execution Quality</b>
          ${F===null?``:`<span>Maker Fills: <b class="${F>=60?`up`:``}">${F.toFixed(0)}%</b> <small class="muted">(${ee}/${P.length})</small></span>`}
          ${L===null?``:`<span>Avg Slip: <b class="${L<=3?`up`:L>=8?`down`:``}">${L>=0?`+`:``}${L.toFixed(1)} bps</b>${R===null?``:` <small class="muted">(med ${R>=0?`+`:``}${R.toFixed(1)})</small>`}</span>`}
          ${z===null?``:`<span>Avg Entry ER14: <b>${z.toFixed(2)}</b></span>`}
        </div>`:``,V=v.map(({coin:e,stats:t,mae:n,mfe:r})=>{let i=t.netUsd>=0?`up`:`down`,a=Math.max(6,Math.round(Math.abs(t.netUsd)/w*100)),o=t.netUsd>=0?`#34d399`:`#f43f5e`,s=t.netUsd>0?`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(52,211,153,0.14);color:#6ee7b7;margin-left:4px">PROFIT</span>`:t.netUsd<0?`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(244,63,94,0.14);color:#fda4af;margin-left:4px">LOSS</span>`:`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(255,255,255,0.06);color:#94a3b8;margin-left:4px">FLAT</span>`;return`<tr>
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
          ${this.srvSupported?`<button id="jn-from-today" type="button" class="btn small" title="Start Auto-Bot PnL & Journal cleanly from today 00:00 local time (prunes older trades)">From 00:00</button>`:``}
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
            <small>Streak ${r.maxLossStreak}L · MAE -${k.toFixed(2)}% / MFE +${A.toFixed(2)}%</small>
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
            <b><span class="up">${y}</span> <span class="muted">/</span> <span class="down">${x}</span></b>
            <small>${v.length} unique coins traded</small>
          </div>
        </div>

        ${s}
        ${B}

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
            <span class="muted" style="font-size:10.5px"><span class="up">${y} Profit</span> · <span class="down">${x} Loss</span></span>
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
              <tbody>${V}</tbody>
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
    `;for(let e of this.body.querySelectorAll(`.jn-flt`))e.onclick=()=>{this.journalFilter=e.dataset.m,this.render()};for(let e of this.body.querySelectorAll(`.jn-bflt`))e.onclick=()=>{this.journalBotFilter=e.dataset.b,this.render()};let H=this.body.querySelector(`#jn-showall`);H&&(H.onclick=()=>{this.journalShowAll=!this.journalShowAll,this.render()});let U=this.body.querySelector(`#jn-ref`);U&&(U.onclick=()=>{this.fetchServerJournal()});let W=this.body.querySelector(`#jn-from-today`);W&&(W.onclick=async()=>{let e=new Date;e.setHours(0,0,0,0);let t=Math.floor(e.getTime()/1e3);if(confirm(`Start Auto-Bot PnL & Journal from today 00:00 (${e.toLocaleDateString()})? Trades closed before midnight will be pruned.`)){if(this.localJournal=this.localJournal.filter(e=>Number(e.ts||0)>=t),this.saveLocalJournal(),this.srvSupported)try{let e=await this.pcFetch(`/api/cb/autotrader/reset_pnl`,`POST`,{startTs:t});e.ok&&e.data&&(this.srvState=e.data),await this.fetchServerJournal()}catch{}this.renderHud(!0),this.render()}});let G=this.body.querySelector(`#jn-csv`);G&&(G.onclick=()=>{let e=n.map(e=>[new Date(e.ts*1e3).toISOString(),e.mode,e.coin,e.side,e.grade,e.score,e.regime,`"${String(e.tag||``).replace(/"/g,`""`)}"`,e.entry,e.exit,e.exitReason,e.riskUsd,e.pnlUsd,e.rMultiple,e.maePct,e.mfePct].join(`,`)),t=new Blob([[`time,mode,coin,side,grade,score,regime,tag,entry,exit,exitReason,riskUsd,pnlUsd,rMultiple,maePct,mfePct`,...e].join(`
`)],{type:`text/csv;charset=utf-8`}),r=URL.createObjectURL(t),i=document.createElement(`a`);i.href=r,i.download=`jonnys-chart-journal-${M()}.csv`,i.click(),window.setTimeout(()=>URL.revokeObjectURL(r),5e3)});let K=this.body.querySelector(`#jn-clr`);K&&(K.onclick=async()=>{let e=this.journalFilter===`all`?`ALL`:this.journalFilter.toUpperCase();if(confirm(`Clear ${e} Trade Journal entries? This cannot be undone.`)){if(this.localJournal=this.journalFilter===`all`?[]:this.localJournal.filter(e=>e.mode!==this.journalFilter),this.saveLocalJournal(),this.srvSupported)try{let e=await this.pcFetch(`/api/cb/journal/clear`,`POST`,{mode:this.journalFilter===`all`?``:this.journalFilter});if(e.ok){let t=e.data;this.srvJournalEntries=Array.isArray(t?.entries)?t.entries:[]}}catch{}this.render()}})}};export{P as BotsWhalesModal};