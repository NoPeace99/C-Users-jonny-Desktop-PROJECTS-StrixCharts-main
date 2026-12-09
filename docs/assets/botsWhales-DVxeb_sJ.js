import{c as e,u as t}from"./vendor-charts-CwqijZ85.js";import{d as n,f as r,l as i,t as a}from"./index-DFK6YKHA.js";var o={smartAuto:!0,brain:`quant`,direction:`both`,sizingMode:`risk`,riskUsd:4.29,marginUsd:25,maxLeverage:20,minRr:1.9,minGrade:`A+`,antiChase:!0,whaleFilter:!0,fundingFilter:!0,sessionOnly:!1,skipWeekends:!0,allowRange:!1,tp1SkimPct:0,stagnationBars:0,maxDailyLossUsd:15,dailyProfitLockUsd:0,maxTradesPerDay:5,cooldownMins:20,maxConsecLosses:3,liveMode:!1};function s(e){if(!e.smartAuto)return e;let t=Math.max(2,Number(e.marginUsd)||25),n=Math.max(1,Number(e.maxDailyLossUsd)||15),r=Math.round(Math.max(.5,Math.min(n/3.5,t*.4))*100)/100;return{...e,brain:`quant`,direction:`both`,sizingMode:`risk`,riskUsd:r,marginUsd:t,maxLeverage:20,minRr:1.9,minGrade:`A+`,antiChase:!0,whaleFilter:!0,fundingFilter:!0,sessionOnly:!1,skipWeekends:!0,allowRange:!1,tp1SkimPct:0,stagnationBars:0,maxDailyLossUsd:n,dailyProfitLockUsd:0,maxTradesPerDay:5,cooldownMins:20,maxConsecLosses:3}}function c(e){return e<=300?.35:e<=900?.55:e<=1800?.7:.9}function l(e,t=25,n){let r=Math.max(1,Math.min(50,Math.round(t||25)));n!==void 0&&Number.isFinite(n)&&n>0&&(r=Math.min(r,n<=.6?20:n<=1.1?15:10));let i=Math.floor(.65/Math.max(.005,e+.005));return Math.max(1,Math.min(r,i))}function u(e,t,n){let r=Math.max(1,Number(t)||15),i=Math.max(0,-(Number(e)||0))/r,a=Math.max(0,Math.round(Number(n)||0));return Math.max(.35,Math.min(1,(1-.5*i)*.8**a))}function d(e){let t=e.c.length,n=new Float64Array(t),r=new Float64Array(t),i=new Float64Array(t),a=new Float64Array(t),o=new Float64Array(t),s=new Float64Array(t),c=new Float64Array(t),l=new Float64Array(t),u=new Float64Array(t),d=new Float64Array(t).fill(50),f=new Float64Array(t),p=new Float64Array(t),m=new Float64Array(t),h=new Float64Array(t),g=new Int8Array(t),_=new Int8Array(t).fill(1),v=new Int8Array(t),y=new Float64Array(t),b=new Float64Array(t);if(t===0)return{n:t,ema20:n,ema50:r,ema200:i,atr14:a,atr10:o,atrMedian:s,adx14:c,plusDi:l,minusDi:u,rsi14:d,vwap:f,vwapSd:p,volSma20:m,volMed20:h,utSignal:g,stDir:_,stFlip:v,swingLo:y,swingHi:b};let x=2/51,S=0,C=0,w=0,T=0,E=0,D=0,O=t>=2&&e.t[1]>e.t[0]?e.t[1]-e.t[0]:900,k=Math.max(12,Math.min(288,Math.round(86400/Math.max(60,O)))),A=new Float64Array(t),j=new Float64Array(t),M=new Float64Array(t),N=0,P=0,F=0,I=0,L=0,R=0,z=0,B=0,V=1;for(let O=0;O<t;O++){e.o[O];let t=e.h[O],H=e.l[O],U=e.c[O],W=Math.max(0,e.v[O]||(e.bv[O]||0)+(e.sv[O]||0));n[O]=O===0?U:U*.09523809523809523+n[O-1]*.9047619047619048,r[O]=O===0?U:U*x+r[O-1]*.9607843137254902,i[O]=O===0?U:U*.009950248756218905+i[O-1]*.9900497512437811;let G=O===0?t-H:Math.max(t-H,Math.abs(t-e.c[O-1]),Math.abs(H-e.c[O-1]));if(o[O]=O<10?O===0?G:(o[O-1]*O+G)/(O+1):(o[O-1]*9+G)/10,a[O]=O<14?O===0?G:(a[O-1]*O+G)/(O+1):(a[O-1]*13+G)/14,s[O]=O===0?a[O]:a[O]*x+s[O-1]*.9607843137254902,O>0){let n=t-e.h[O-1],r=e.l[O-1]-H,i=n>r&&n>0?n:0,a=r>n&&r>0?r:0;if(O<=14?(w+=G,T+=i,E+=a):(w=w-w/14+G,T=T-T/14+i,E=E-E/14+a),O>=14&&w>0){let e=T/w*100,t=E/w*100;l[O]=e,u[O]=t;let n=e+t>0?Math.abs(e-t)/(e+t)*100:0;D=O<28?(D*(O-14)+n)/(O-13):(D*13+n)/14,c[O]=D}}if(O>0){let t=U-e.c[O-1],n=t>0?t:0,r=t<0?-t:0;O<=14?(S+=n/14,C+=r/14):(S=(S*13+n)/14,C=(C*13+r)/14),d[O]=S===0&&C===0?50:C===0?100:100-100/(1+S/C)}let K=(t+H+U)/3,q=Math.max(W,1e-9);if(A[O]=q,j[O]=K*q,M[O]=K*K*q,N+=q,P+=j[O],F+=M[O],O>=k){let e=O-k;if(N-=A[e],P-=j[e],F-=M[e],O%500==0){N=0,P=0,F=0;for(let e=O-k+1;e<=O;e++)N+=A[e],P+=j[e],F+=M[e]}}let J=Math.max(N,1e-9),Y=P/J;f[O]=Y,p[O]=Math.sqrt(Math.max(0,F/J-Y*Y)),I+=W,O>=20&&(I-=Math.max(0,e.v[O-20]||(e.bv[O-20]||0)+(e.sv[O-20]||0))),m[O]=I/Math.min(20,O+1);let X=[];for(let t=Math.max(0,O-19);t<=O;t++)X.push(Math.max(0,e.v[t]||(e.bv[t]||0)+(e.sv[t]||0)));X.sort((e,t)=>e-t);let Z=X.length>>1;if(h[O]=X.length%2?X[Z]:(X[Z-1]+X[Z])*.5,O>=10){R=L;let t=o[O]*1.2,n=e.c[O-1];L=U>R&&n>R?Math.max(R,U-t):U<R&&n<R?Math.min(R,U+t):U>R?U-t:U+t,U>L&&n<=R?g[O]=1:U<L&&n>=R&&(g[O]=-1)}if(O>=10){let n=(t+H)*.5,r=n+3*o[O],i=n-3*o[O];z=O===10||r<z||e.c[O-1]>z?r:z,B=O===10||i>B||e.c[O-1]<B?i:B;let a=V;V===1&&U<B?V=-1:V===-1&&U>z&&(V=1),_[O]=V,V!==a&&(v[O]=V)}let Q=H,$=t,ee=Math.max(0,O-12);for(let t=ee;t<O;t++)e.l[t]<Q&&(Q=e.l[t]),e.h[t]>$&&($=e.h[t]);y[O]=Q,b[O]=$}return{n:t,ema20:n,ema50:r,ema200:i,atr14:a,atr10:o,atrMedian:s,adx14:c,plusDi:l,minusDi:u,rsi14:d,vwap:f,vwapSd:p,volSma20:m,volMed20:h,utSignal:g,stDir:_,stFlip:v,swingLo:y,swingHi:b}}function f(e,t,n){if(e<=0||n<=1)return 0;let r=.005;return t?Math.max(0,e*(1-1/n+r)):e*(1+1/n-r)}function p(e,t,n){let r=e.c[n],i=t.adx14[n],a=t.atr14[n],o=r>0?a/r*100:.5,s=t.atrMedian[n]>0?a/t.atrMedian[n]:1,c=Math.max(0,e.v[n]||(e.bv[n]||0)+(e.sv[n]||0)),l=t.volSma20[n]>0?c/t.volSma20[n]:1,u=t.volMed20[n]>0?c/t.volMed20[n]:l,d=0,f=0;for(let t=Math.max(0,n-2);t<=n;t++){let n=Math.max(1e-9,e.h[t]-e.l[t]),r=Math.abs(e.c[t]-e.o[t]);d+=1-r/n,f++}let p=f>0?d/f:0;if(s>2.6)return{regime:`CHOP_SHOCK`,reason:`Volatility shock (${s.toFixed(1)}× normal ATR) — standing down`,adx:i,atrPct:o,volRatio:l};if(u<.22&&n>25)return{regime:`CHOP_SHOCK`,reason:`Dead volume (${Math.round(u*100)}% of median) — skipping illiquid chop`,adx:i,atrPct:o,volRatio:l};if(p>.78&&i<18)return{regime:`CHOP_SHOCK`,reason:`Heavy two-way wick chop (${Math.round(p*100)}% wicks) — standing down`,adx:i,atrPct:o,volRatio:l};let m=r>t.ema50[n]&&t.ema20[n]>=t.ema50[n]&&t.plusDi[n]>t.minusDi[n],h=r<t.ema50[n]&&t.ema20[n]<=t.ema50[n]&&t.minusDi[n]>t.plusDi[n];return i>=20&&m?{regime:`TREND_BULL`,reason:`Uptrend (ADX ${i.toFixed(0)}, EMA20 > EMA50, +DI > -DI)`,adx:i,atrPct:o,volRatio:l}:i>=20&&h?{regime:`TREND_BEAR`,reason:`Downtrend (ADX ${i.toFixed(0)}, EMA20 < EMA50, -DI > +DI)`,adx:i,atrPct:o,volRatio:l}:i>=20?{regime:`TRANSITION`,reason:`Strong move but trend unclear (ADX ${i.toFixed(0)}, EMAs/DI disagree) — standing down`,adx:i,atrPct:o,volRatio:l}:{regime:`RANGE`,reason:`Ranging / Mean-Reverting (ADX ${i.toFixed(0)})`,adx:i,atrPct:o,volRatio:l}}function m(e,t,n){if(!e||!e.t.length)return{bias:0,count:0,buyVol:0,sellVol:0};let r=0,i=0,a=0;for(let o=e.t.length-1;o>=0;o--){let s=e.t[o];if(!(s>n)){if(s<t)break;a++,e.sell[o]?i+=e.q[o]:r+=e.q[o]}}let o=r+i;return{bias:o>0?(r-i)/o:0,count:a,buyVol:r,sellVol:i}}function h(e,t){let n=e.bv[t]||0,r=e.sv[t]||0,i=n+r;return i>0?(n-r)/i*100:0}function g(e,t,n,r,i){let a=s(r),o=[];if(n<35||n>=e.c.length)return{regime:`CHOP_SHOCK`,regimeReason:`Need at least 35 candles`,adx:0,atrPct:.5,volRatio:1,gates:o,setup:null};let u=e.c[n],d=e.o[n],g=e.h[n],_=e.l[n],v=Math.max(u*.001,t.atr14[n]),y=p(e,t,n),b=n>0&&e.t[n]>e.t[n-1]?e.t[n]-e.t[n-1]:1800,x=a.smartAuto?c(b):0;if(x>0&&y.atrPct<x)return o.push({label:`Vol-Gate`,ok:!1,detail:`ATR ${y.atrPct.toFixed(2)}% < ${x.toFixed(2)}% compression`}),{regime:`CHOP_SHOCK`,regimeReason:`Low-vol compression (ATR ${y.atrPct.toFixed(2)}% < ${x.toFixed(2)}%) — skipping fee chop`,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null};if(o.push({label:`Regime`,ok:y.regime!==`CHOP_SHOCK`&&y.regime!==`TRANSITION`&&(y.regime!==`RANGE`||a.allowRange!==!1),warn:y.regime===`RANGE`,detail:y.regime===`RANGE`&&a.allowRange===!1?`RANGE (Smart v3 stand-down)`:y.regime.replace(`_`,` `)}),a.skipWeekends){let t=new Date((e.t[n]||0)*1e3),r=t.getUTCDay(),i=t.getUTCHours(),a=r===6||r===5&&i>=22||r===0&&i<22;if(o.push({label:`Weekend`,ok:!a,detail:a?`Weekend thin liquidity`:`Weekday OK`}),a)return{regime:y.regime,regimeReason:`Weekend low-liquidity stand-down`,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null}}let S=new Date((e.t[n]||0)*1e3).getUTCHours(),C=S>=7&&S<21;if(a.sessionOnly&&(o.push({label:`Session`,ok:C,detail:C?`${S}:00 UTC (LDN/NY)`:`${S}:00 UTC (Off-hours)`}),!C))return{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null};if(y.regime===`CHOP_SHOCK`||y.regime===`TRANSITION`||y.regime===`RANGE`&&a.allowRange===!1){let e=y.regime===`RANGE`&&a.allowRange===!1?`Range stand-down (Smart v3 trends only)`:y.reason;return{regime:y.regime,regimeReason:e,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null}}let w=h(e,n),T=h(e,n-1),E=w<=-16&&u>d&&u-_>(g-_)*.55,D=w>=16&&u<d&&g-u>(g-_)*.55,O=(e.bv[n]||0)-(e.sv[n]||0)+((e.bv[n-1]||0)-(e.sv[n-1]||0))+((e.bv[n-2]||0)-(e.sv[n-2]||0)),k=null,A=``,j=45,M=[];if(a.brain===`quant`){if(y.regime===`TREND_BULL`){let r=(u-t.ema20[n])/v,i=_<=t.ema20[n]+v*.55||_<=t.vwap[n]+v*.55,a=u>d&&(t.utSignal[n]===1||u>e.h[n-1]||w>8&&t.rsi14[n]>45&&t.rsi14[n]<68),o=t.utSignal[n]===1&&r<1.5;(i&&a||o)&&(k=`LONG`,A=o?`Trend UT Resume`:`Trend EMA/VWAP Pullback`,j=50,M.push(A),u>t.ema200[n]&&(j+=5,M.push(`Above EMA200`)),t.stDir[n]===1&&(j+=4,M.push(`Supertrend Bull`)))}else if(y.regime===`TREND_BEAR`){let r=(t.ema20[n]-u)/v,i=g>=t.ema20[n]-v*.55||g>=t.vwap[n]-v*.55,a=u<d&&(t.utSignal[n]===-1||u<e.l[n-1]||w<-8&&t.rsi14[n]<55&&t.rsi14[n]>32),o=t.utSignal[n]===-1&&r<1.5;(i&&a||o)&&(k=`SHORT`,A=o?`Trend UT Breakdown`:`Trend EMA/VWAP Reject`,j=50,M.push(A),u<t.ema200[n]&&(j+=5,M.push(`Below EMA200`)),t.stDir[n]===-1&&(j+=4,M.push(`Supertrend Bear`)))}else if(y.regime===`RANGE`){let e=t.vwap[n]-Math.max(v*1.4,t.vwapSd[n]*1.6),r=t.vwap[n]+Math.max(v*1.4,t.vwapSd[n]*1.6),i=_<t.swingLo[n-1]&&u>t.swingLo[n-1],a=g>t.swingHi[n-1]&&u<t.swingHi[n-1],o=i||_<=e&&u>d,s=a||g>=r&&u<d;o&&(E||w>6||t.rsi14[n]<36)?(k=`LONG`,A=i?`Liquidity Sweep Long`:`VWAP Band Reversion Long`,j=48,M.push(A),E&&(j+=12,M.push(`Buyer Absorption`))):s&&(D||w<-6||t.rsi14[n]>64)&&(k=`SHORT`,A=a?`Liquidity Sweep Short`:`VWAP Band Reversion Short`,j=48,M.push(A),D&&(j+=12,M.push(`Seller Absorption`)))}}else if(a.brain===`confluence`){let e=i?.aiScore,r=t.utSignal[n]===1||t.stFlip[n]===1||E||e!==void 0&&e>=42&&u>d,a=t.utSignal[n]===-1||t.stFlip[n]===-1||D||e!==void 0&&e<=-42&&u<d;r&&u>t.ema50[n]&&t.adx14[n]>=16?(k=`LONG`,A=`Pro Confluence Long`,j=50,M.push(`EMA50+ADX Bull Confluence`)):a&&u<t.ema50[n]&&t.adx14[n]>=16&&(k=`SHORT`,A=`Pro Confluence Short`,j=50,M.push(`EMA50+ADX Bear Confluence`))}else a.brain===`ut`?t.utSignal[n]===1?(k=`LONG`,A=`UT Bot Confirmed Long`,j=50,M.push(`UT Bot Close Buy`)):t.utSignal[n]===-1&&(k=`SHORT`,A=`UT Bot Confirmed Short`,j=50,M.push(`UT Bot Close Sell`)):a.brain===`st`&&(t.stFlip[n]===1?(k=`LONG`,A=`Supertrend Confirmed Long`,j=50,M.push(`Supertrend Bull Flip`)):t.stFlip[n]===-1&&(k=`SHORT`,A=`Supertrend Confirmed Short`,j=50,M.push(`Supertrend Bear Flip`)));if(o.push({label:`Trigger`,ok:k!==null,detail:k?`${k} (${A})`:`Waiting for closed-bar setup`}),!k)return{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null};let N=k===`LONG`,P=a.direction===`both`||a.direction===`long`&&N||a.direction===`short`&&!N;if(o.push({label:`Direction`,ok:P,detail:P?`${k} allowed`:`Locked ${a.direction.toUpperCase()}-only`}),!P)return{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null};let F=N?(u-t.ema20[n])/v:(t.ema20[n]-u)/v,I=a.antiChase&&y.regime!==`RANGE`&&F>1.85;if(o.push({label:`Anti-Chase`,ok:!I,detail:I?`Extended ${F.toFixed(1)}× ATR past EMA20`:`${F.toFixed(1)}× ATR (clean)`}),I)return{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null};let L=j,R=N?w>4&&O>=0||E:w<-4&&O<=0||D,z=N?w<-14&&!E||w<-6&&O<0:w>14&&!D||w>6&&O>0;if(R?(L+=10,M.push(`Orderflow ${w>=0?`+`:``}${w.toFixed(0)}%`)):z&&(L-=16),o.push({label:`Orderflow`,ok:!z,warn:!R&&!z,detail:`Delta ${w>=0?`+`:``}${w.toFixed(0)}%`}),i?.aiScore!==void 0){let e=N?i.aiScore:-i.aiScore;e>=35?(L+=12,M.push(`MTF AI ${i.aiScore>=0?`+`:``}${i.aiScore}`)):e>=15?L+=5:e<=-30&&(L-=18),o.push({label:`MTF AI`,ok:e>-25,warn:e<15,detail:`Score ${i.aiScore>=0?`+`:``}${i.aiScore}`})}else{let e=n>0&&t.ema20[n]>t.ema20[n-1],r=n>0&&t.ema20[n]<t.ema20[n-1],i=(u>t.ema50[n]&&t.ema50[n]>t.ema200[n]||u>t.ema20[n]&&t.ema20[n]>t.ema50[n]&&e)&&t.stDir[n]===1,a=(u<t.ema50[n]&&t.ema50[n]<t.ema200[n]||u<t.ema20[n]&&t.ema20[n]<t.ema50[n]&&r)&&t.stDir[n]===-1;N&&i||!N&&a?(L+=10,M.push(`Macro Trend Aligned`)):(N&&a||!N&&i)&&(L-=6)}if(a.whaleFilter&&i?.bubbles&&i.bubbles.t.length>0){let t=(e.t[n]||0)*1e3,r=n>0?Math.max(6e4,(e.t[n]-e.t[n-1])*1e3):6e4,a=m(i.bubbles,t-r*10,t+r),s=N?a.bias:-a.bias,c=a.count>=2&&s<=-.55;if(a.count>=2&&s>=.35&&(L+=8,M.push(`Whales Aligned`)),o.push({label:`Whales`,ok:!c,warn:a.count===0,detail:a.count===0?`No recent prints`:c?`Heavy opposing whale prints!`:`${Math.round(a.bias*100)}% net buy (${a.count})`}),c)return{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null}}if(a.fundingFilter&&i?.fundingRatePct!==null&&i?.fundingRatePct!==void 0&&Number.isFinite(i.fundingRatePct)){let e=i.fundingRatePct,t=N?e>=.05:e<=-.05;if((N?e<=-.015:e>=.025)&&(L+=7,M.push(`Funding Squeeze Fuel`)),o.push({label:`Funding`,ok:!t,detail:t?`Overcrowded (${e>=0?`+`:``}${e.toFixed(4)}%)`:`${e>=0?`+`:``}${e.toFixed(4)}% OK`}),t)return{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null}}y.volRatio>=1.2&&(L+=5,M.push(`Vol ${y.volRatio.toFixed(1)}×`)),(N?w>T:w<T)&&(L+=3);let B=N?t.swingLo[n]-v*.35:t.swingHi[n]+v*.35,V=Math.abs(u-B)/u*100;V=Math.max(.5,Math.min(3.2,Math.max(V,y.atrPct*1.2)));let H=f(u,N,l(V/100,a.maxLeverage,y.atrPct));if(H>0){let e=Math.abs(u-H)/u*100*.72;e>0&&V>e&&(V=e)}let U=N?u*(1-V/100):u*(1+V/100),W=Math.abs(u-U),G=N?u+W*1.6:u-W*1.6,K=N?u+W*3.2:u-W*3.2;y.regime===`RANGE`&&(N?t.vwap[n]-u:u-t.vwap[n])>W*1.1&&(G=t.vwap[n],K=N?Math.max(u+W*2.2,t.vwap[n]+t.vwapSd[n]):Math.min(u-W*2.2,t.vwap[n]-t.vwapSd[n]));let q=Math.abs(K-u)/Math.max(1e-9,W),J=Math.abs(G-u)/u*100,Y=J>=.42,X=q>=a.minRr;if(o.push({label:`R:R & Fees`,ok:X&&Y,detail:Y?`${q.toFixed(1)}:1 (SL ${V.toFixed(2)}%)`:`TP1 ${J.toFixed(2)}% too small for fees`}),!X||!Y)return{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null};L=Math.max(0,Math.min(100,Math.round(L)));let Z=L>=82?`A+`:L>=70?`A`:L>=60?`B`:`SKIP`,Q=e=>e===`A+`?3:e===`A`?2:+(e===`B`),$=Q(Z)>=Q(a.minGrade);return o.push({label:`Grade`,ok:$,detail:`${Z} (${L}/100, min ${a.minGrade})`}),$?{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:{barIndex:n,barTime:e.t[n],side:k,regime:y.regime,strategyTag:A,grade:Z,score:L,entry:u,sl:U,tp1:G,tp2:K,liqPrice:H,rr:q,slPct:V,atrPct:y.atrPct,reasons:M}}:{regime:y.regime,regimeReason:y.reason,adx:y.adx,atrPct:y.atrPct,volRatio:y.volRatio,gates:o,setup:null}}var _=.0016;function v(e,t,n,r,i=0,a=0,o,c=1){let d=s(e),f=Math.max(.0018,Math.abs(n-r)/Math.max(1e-9,n)),p=f+_,m=t===`A+`?1:t===`A`?.78:.55,h=l(f,d.maxLeverage,o),g=u(i,d.maxDailyLossUsd,a),v=Math.max(1,d.marginUsd*Math.max(.25,Math.min(1,c)));if(d.sizingMode===`fixed`&&!d.smartAuto){let e=Math.max(.5,v*m*g),t=e*h;return{notionalUsd:t,marginUsd:e,leverage:h,expectedRiskUsd:t*p}}let y=Math.max(.5,d.riskUsd*m*g)/p,b=Math.max(1,v*h),x=Math.min(y,b);return{notionalUsd:x,marginUsd:x/h,leverage:h,expectedRiskUsd:x*p}}function y(e,t){let n=t,r=t,i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let t of e){n=Math.max(0,n+t.pnlUsd),n>r&&(r=n);let e=r>0?(r-n)/r*100:0;e>i&&(i=e),t.pnlUsd>=0?(a++,s+=t.pnlUsd,d=0):(o++,c+=Math.abs(t.pnlUsd),d++,d>f&&(f=d)),l+=t.maePct,u+=t.mfePct}let p=e.length,m=s-c;return{trades:p,wins:a,losses:o,winRate:p>0?a/p*100:0,netUsd:m,profitFactor:c>0?s/c:s>0?99:0,expectancyUsd:p>0?m/p:0,maxDdPct:i,avgMaePct:p>0?l/p:0,avgMfePct:p>0?u/p:0,maxLossStreak:f}}function b(e,t,n=100){if(!e||e.c.length<60)return null;let r=s(t),i=d(e),a=e.c.length,o=Math.floor(a*.7),c=[],l=null,u=0,f=-1,p=0,m=0,h=0,_=n,b=Math.max(0,Math.round(r.maxTradesPerDay||0)),x=a>2?Math.max(1,e.t[a-1]-e.t[a-2]):60,S=Math.round(r.cooldownMins*60/x),C=(t,n)=>{let o=e.h[t],s=e.l[t],l=e.c[t],d=l>0?i.atr14[t]/l*100:.5,f=n.side===`LONG`,p=f?(s-n.entry)/n.entry*100:(n.entry-o)/n.entry*100,g=f?(o-n.entry)/n.entry*100:(n.entry-s)/n.entry*100;p<0&&-p>n.maePct&&(n.maePct=-p),g>n.mfePct&&(n.mfePct=g);let v=(r,i)=>{let a=f?(r-n.entry)/n.entry:(n.entry-r)/n.entry,o=n.realizedPartUsd+n.notional*n.remFrac*(a-.0012);return _+=o,m+=o,o<0?(h++,u=t+S):o>0&&(h=0),c.push({entryTime:n.entryTime,exitTime:e.t[t],side:n.side,grade:n.grade,regime:n.regime,entry:n.entry,exit:r,pnlUsd:o,maePct:n.maePct,mfePct:n.mfePct,exitReason:i}),null};if(f?s<=n.stop:o>=n.stop)return v(n.stop,n.activated?`TRAIL`:`SL`);let y=Math.max(0,Math.min(.8,(r.tp1SkimPct??0)/100));if(y>0&&!n.tp1Done&&(f?o>=n.tp1:s<=n.tp1)){let e=f?(n.tp1-n.entry)/n.entry:(n.entry-n.tp1)/n.entry;n.realizedPartUsd+=n.notional*y*(e-.0007999999999999999),n.remFrac-=y,n.tp1Done=!0}let b=n.regime===`RANGE`&&(f?o>=n.tp2:s<=n.tp2);if(b||t===a-1)return v(b?n.tp2:l,b?`TP2`:`END`);f&&o>n.extreme&&(n.extreme=o),!f&&s<n.extreme&&(n.extreme=s);let x=f?(n.extreme-n.entry)/n.entry*100:(n.entry-n.extreme)/n.entry*100,C=f?n.entry*1.0014:n.entry*.9986,w=Math.max(.55,d*1);if(!n.activated&&x>=w&&(f?l>C:l<C)&&(n.activated=!0,n.beHit=!0,n.stop=f?Math.max(n.stop,C):Math.min(n.stop,C)),n.activated){let e=x>=Math.max(2,d*3.5)?Math.max(.3,d*.6):x>=Math.max(1.2,d*2)?Math.max(.4,d*.9):Math.max(.55,d*1.3),t=f?n.extreme*(1-e/100):n.extreme*(1+e/100),r=f?Math.max(t,C):Math.min(t,C);f&&r>n.stop&&(n.stop=r),!f&&r<n.stop&&(n.stop=r)}return n};for(let t=36;t<a;t++){if(l){l=C(t,l);continue}if(_<=0||t<u)continue;let n=Math.floor((e.t[t]||0)/86400);if(n!==f&&(f=n,p=0,m=0),b>0&&p>=b)continue;let a=g(e,i,t-1,r);if(!a.setup)continue;let o=a.setup,s=e.o[t]||o.entry,c=o.side===`LONG`,d=c?s-o.sl:o.sl-s,y=c?o.tp2-s:s-o.tp2,x=c?o.tp1-s:s-o.tp1;if(d<=0||y/d<r.minRr||x/s*100<.42)continue;let S=v(r,o.grade,s,o.sl,m,h,o.atrPct);p++,l={side:o.side,grade:o.grade,regime:o.regime,entry:s,entryBar:t,entryTime:e.t[t],sl:o.sl,stop:o.sl,tp1:o.tp1,tp2:o.tp2,notional:S.notionalUsd,remFrac:1,realizedPartUsd:0,extreme:s,activated:!1,beHit:!1,tp1Done:!1,maePct:0,mfePct:0},l=C(t,l)}let w=e.t[o]||0,T=c.filter(e=>e.entryTime<w),E=c.filter(e=>e.entryTime>=w),D=y(c,n);return{bars:a,full:D,inSample:y(T,n),outOfSample:y(E,n),trades:c,equityStart:n,equityEnd:Math.max(0,n+D.netUsd)}}var x=`https://stats-data.hyperliquid.xyz/Mainnet/leaderboard`,S=`https://api.hyperliquid.xyz/info`,C=`jc.autobot.v2`,w=`jc.botJournal.v1`,T=`jc.pcLink.v1`;function E(e){try{let t=new URL(e).hostname.toLowerCase();if(t.endsWith(`.ts.net`))return`Tailscale`;let n=t.split(`.`);if(n.length===4){let e=Number(n[0]),t=Number(n[1]);if(e===100&&t>=64&&t<=127)return`Tailscale`;if(e===192&&t===168||e===10||e===172&&t>=16&&t<=31)return`Home Wi-Fi`}}catch{}return`Remote`}function D(e){let t=Array.from(new Set(e.map(e=>e.trim().replace(/\/+$/,``)).filter(Boolean))),n=e=>E(e)===`Home Wi-Fi`?0:E(e)===`Tailscale`?1:2;return t.sort((e,t)=>n(e)-n(t))}function O(e){if(!e.length)return{trades:0,wins:0,losses:0,winRate:0,netUsd:0,totalR:0,avgR:0,expectancyUsd:0,profitFactor:0,maxDdUsd:0,maxLossStreak:0};let t=0,n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=[...e].sort((e,t)=>e.ts-t.ts);for(let e of u){let u=Number(e.pnlUsd)||0,d=Number(e.rMultiple)||0;i+=d,u>0?(t++,n+=u,c=0):u<0&&(r+=-u,c++,c>l&&(l=c)),a+=u,a>o&&(o=a),o-a>s&&(s=o-a)}let d=e.length,f=n-r;return{trades:d,wins:t,losses:d-t,winRate:t/d*100,netUsd:f,totalR:i,avgR:i/d,expectancyUsd:f/d,profitFactor:r>0?n/r:n>0?99:0,maxDdUsd:s,maxLossStreak:l}}function k(){return new Date().toISOString().slice(0,10)}function A(e){if(!Number.isFinite(e)||e<=0)return`–`;let t=e>=1e3?1:e>=10?2:e>=.5?3:e>=.01?4:5;return e.toFixed(t)}var j=class{btn=document.getElementById(`bw-btn`);modal=document.getElementById(`bw-modal`);body=document.getElementById(`bw-body`);hud=document.getElementById(`bot-hud`);hudMode=this.loadHudMode();hudUserHid=!1;srvSyncTimer;advOpen=!1;pairOpen=!1;pcLink=this.loadPcLink();pcLinkErr=``;lastWifiProbeMs=0;remoteInfo=null;lastHudRenderMs=0;hudBgTimer;tab=`autobot`;srvBtState=null;srvBtDays=60;srvBtTf=`30m`;coinFilter=`all`;coinSearch=``;hudCoinsMode=`active`;lastPcConnState=null;srvBtTimer;srvJournalEntries=[];localJournal=this.loadLocalJournal();journalFilter=`all`;whales=[];whalesLoading=!1;whalesErr=``;seriesList=[];whaleLines=[];gridLines=[];botLines=[];btMarkerPlugins=[];btMarkersActive=!1;lastWfResult=null;lastEval=null;lastEvalBarKey=``;lastBotLineKey=``;srvState=null;srvSupported=!1;srvPollTimer;candles=null;symbol=`BTCUSDT`;lastPrice=0;onMirror=()=>{};onLiveGridOrder=null;getAiSignal=()=>({score:0,confPct:50,summary:``});hasOpenCbPosition=()=>!1;getActiveCbProduct=()=>``;getCbCollateral=()=>null;getAutoPilotOn=()=>!0;getCbPosition=()=>null;getCbPositions=()=>[];onSwitchChart=()=>{};getLiveFunding=()=>null;getLiveBubbles=()=>null;isPcConnected(){return this.isLocalPcHost()?!0:this.srvSupported&&!!this.srvState&&!this.pcLinkErr}getAuthoritativeDayStats(){return!this.srvSupported||!this.srvState?null:this.srvState?.config?.dryRun===!1?{wins:Number(this.srvState.botWins||0),losses:Number(this.srvState.botLosses||0),realizedUsd:Number(this.srvState.botPnlUsd||0),isShadow:!1}:{wins:Number(this.srvState.shadowWins||0),losses:Number(this.srvState.shadowLosses||0),realizedUsd:Number(this.srvState.shadowPnlUsd||0),isShadow:!0}}emitPcLinkChangeIfNeeded(){let e=this.isPcConnected();this.lastPcConnState!==e&&(this.lastPcConnState=e,window.dispatchEvent(new Event(`jc:pc-link-state`)))}whalePlotSeq=0;gridSymbol=``;botSymbol=``;gridLastSide=``;esc(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}baseCoin(e){let t=e.replace(/^CB:/,``).toUpperCase();return t.startsWith(`BIP-`)||t.startsWith(`BIT-`)?`BTC`:t.startsWith(`ETP-`)||t.startsWith(`ET-`)?`ETH`:t.startsWith(`SLP-`)?`SOL`:t.replace(/(_USDC-PERPETUAL|-PERP-INTX|-PERPETUAL|-USD|-EUR|-USDC|-CDE|USDT)$/,``).split(/[-_]/)[0]}loadPcLink(){try{let e=localStorage.getItem(T);if(!e)return null;let t=JSON.parse(e),n=typeof t?.token==`string`?t.token.trim():``;if(!n)return null;let r=D(Array.isArray(t?.urls)?t.urls.filter(e=>typeof e==`string`):typeof t?.url==`string`&&t.url.trim()?[t.url]:[]);return r.length?{urls:r,activeIdx:Math.max(0,Math.min(r.length-1,Number(t?.activeIdx)||0)),token:n}:null}catch{}return null}savePcLink(e){if(e){let t=D(e.urls),n=e.urls[e.activeIdx]||t[0],r=Math.max(0,t.indexOf(n));this.pcLink=t.length?{urls:t,activeIdx:r,token:e.token}:null}else this.pcLink=null;this.pcLinkErr=``;try{this.pcLink?localStorage.setItem(T,JSON.stringify(this.pcLink)):localStorage.removeItem(T)}catch{}}isLocalPcHost(){let e=location.hostname;return e===`localhost`||e===`127.0.0.1`||e===`[::1]`}async fetchSinglePcUrl(e,t,r,i,a){let o=`${e}${r}`;if(typeof window.JCAndroid?.cbCall==`function`){let e=await n(`pc_fetch`,{url:o,method:i,token:t,body:i===`POST`?JSON.stringify(a??{}):``}),r={};try{r=e.body?JSON.parse(e.body):{}}catch{r={}}return{ok:e.status>=200&&e.status<300,status:e.status,data:r}}let s=typeof AbortController<`u`?new AbortController:null,c=s?window.setTimeout(()=>s.abort(),3500):void 0;try{let e=await fetch(o,{method:i,signal:s?.signal,headers:{"X-JC-Token":t,...i===`POST`?{"Content-Type":`application/json`}:{}},body:i===`POST`?JSON.stringify(a??{}):void 0}),n=await e.json().catch(()=>({}));return{ok:e.ok,status:e.status,data:n}}finally{c!==void 0&&clearTimeout(c)}}async pcFetch(e,t=`GET`,n){if(this.isLocalPcHost()){let r=await fetch(e,{method:t,headers:t===`POST`?{"Content-Type":`application/json`}:void 0,body:t===`POST`?JSON.stringify(n??{}):void 0}),i=await r.json().catch(()=>({}));return{ok:r.ok,status:r.status,data:i}}let r=this.pcLink;if(!r||!r.urls.length)return{ok:!1,status:404,data:{}};let i=r.urls.findIndex(e=>E(e)===`Home Wi-Fi`);t===`GET`&&i>=0&&r.activeIdx!==i&&Date.now()-this.lastWifiProbeMs>=6e4&&(this.lastWifiProbeMs=Date.now(),this.fetchSinglePcUrl(r.urls[i],r.token,`/api/health`,`GET`).then(e=>{if(e.ok&&this.pcLink&&this.pcLink.urls[i]===r.urls[i]){this.pcLink.activeIdx=i;try{localStorage.setItem(T,JSON.stringify(this.pcLink))}catch{}}}).catch(()=>{}));let a=[r.activeIdx,...r.urls.map((e,t)=>t).filter(e=>e!==r.activeIdx)],o=null;for(let i of a){let a=r.urls[i];if(a)try{let o=await this.fetchSinglePcUrl(a,r.token,e,t,n);if(i!==r.activeIdx){r.activeIdx=i;try{localStorage.setItem(T,JSON.stringify(r))}catch{}}return o}catch(e){o=e}}throw o??Error(`All PC routes unreachable`)}async fetchRemoteInfo(){if(this.isLocalPcHost())try{let e=await fetch(`/api/cb/remote_info`);e.ok&&(this.remoteInfo=await e.json())}catch{}}autoBot=this.loadBotState();loadLocalJournal(){try{let e=localStorage.getItem(w);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.slice(-300):[]}catch{return[]}}saveLocalJournal(){try{localStorage.setItem(w,JSON.stringify(this.localJournal.slice(-300)))}catch{}}recordLocalJournal(e){let t=e.ts??Date.now()/1e3,n=Number(e.riskUsd)||0,r=Number(e.pnlUsd)||0,i=n>0?r/n:0;this.localJournal.push({...e,id:`loc-${Math.round(t*1e3)}-${this.localJournal.length}`,ts:t,riskUsd:Number(n.toFixed(2)),pnlUsd:Number(r.toFixed(2)),rMultiple:Number(i.toFixed(3))}),this.localJournal.length>300&&(this.localJournal=this.localJournal.slice(-300)),this.saveLocalJournal()}loadHudMode(){try{let e=localStorage.getItem(`jc.botHud.v1`);if(e===`open`&&i())return`min`;if(e===`open`||e===`min`||e===`off`)return e}catch{}return`off`}setHudMode(e){this.hudMode=e;try{localStorage.setItem(`jc.botHud.v1`,e)}catch{}e===`open`&&window.dispatchEvent(new CustomEvent(`jc:hud-expand`,{detail:{id:`bot`}})),this.renderHud(!0),window.dispatchEvent(new Event(`jc:hud-state`))}renderHud(e=!1){if(!this.hud)return;let t=Date.now();if(!e&&t-this.lastHudRenderMs<1e3)return;this.lastHudRenderMs=t;let n=this.autoBot,r=n.cfg,i=!!this.srvState?.running,a=this.srvState?.config?.dryRun!==!1,o=i&&a&&Array.isArray(this.srvState?.shadowPositions)?this.srvState.shadowPositions:[],s=n.running||i;if(this.hudMode===`off`){this.hud.classList.add(`hidden`);return}this.hud.classList.remove(`hidden`),this.hud.classList.toggle(`minimized`,this.hudMode===`min`);let c=this.getCbPositions(),l=c.length?c:this.getCbPosition()?[this.getCbPosition()]:[],u=r.liveMode?null:n.pos,d=this.lastPrice,f=u?u.symbol===this.symbol&&d>0?d:u.markPrice||u.entry:0,p=i?a:!r.liveMode,m=i?Number(a?this.srvState?.shadowPnlUsd||0:this.srvState?.botPnlUsd||0):this.effectiveDailyPnl(),h=o.reduce((e,t)=>e+Number(t.unrealizedPnl||0),0),g=l.reduce((e,t)=>e+Number(t.pnlUsd||0),0),_=p?m+h:m+g,v=i?Number(a?this.srvState?.shadowWins||0:this.srvState?.botWins||0):n.wins,y=i?Number(a?this.srvState?.shadowLosses||0:this.srvState?.botLosses||0):n.losses,b=i&&this.srvState?.config?Number(this.srvState.config.riskUsd||r.riskUsd):r.riskUsd,x=_>=0?`up`:`down`,S=m>=0?`up`:`down`;if(this.hudMode===`min`){let e=` · <span class="muted">Open: None</span>`;if(o.length){let t=o[0],n=Number(t.unrealizedPnl||0);e=` · <b class="${n>=0?`up`:`down`}">${o.length} Shadow (${this.baseCoin(t.symbol)} ${t.side} ${n>=0?`+`:``}$${n.toFixed(2)})</b>`}else if(u&&f>0){let t=(u.side===`LONG`?f-u.entry:u.entry-f)*(u.notional*u.remFrac/Math.max(1e-9,u.entry))+u.realizedPartUsd;e=` · <b class="${t>=0?`up`:`down`}">1 Open (${this.baseCoin(u.symbol)} ${u.side} ${t>=0?`+`:``}$${t.toFixed(2)})</b>`}else if(l.length){let t=l.reduce((e,t)=>e+t.pnlUsd,0),n=l[0];e=` · <b class="${t>=0?`up`:`down`}">${l.length} Open (${this.baseCoin(n.symbol)} ${n.side}${l.length>1?`+${l.length-1}`:``} ${t>=0?`+`:``}$${t.toFixed(2)})</b>`}this.hud.innerHTML=`<div class="bh-title"><span class="bh-dot${s?` on`:``}"></span>⚡ Bot ${s?`LIVE`:`IDLE`} · <b class="${x}">${_>=0?`+`:``}$${_.toFixed(2)}</b>${e} <span class="muted" style="margin-left:4px">&#9652;</span></div>`,this.hud.onclick=()=>this.setHudMode(`open`);return}this.hud.onclick=null,this.refreshLiveEval();let C=this.lastEval,w=i?a?`24/7 SHADOW PAPER`:`24/7 REAL`:n.running?r.liveMode?`REAL COINBASE`:`PRACTICE`:`STANDBY`,T=n.cooldownUntilMs>t?Math.ceil((n.cooldownUntilMs-t)/6e4):0,E=!i&&r.maxTradesPerDay>0&&n.tradesToday>=r.maxTradesPerDay,D=i&&this.srvState?.thought?String(this.srvState.thought):E?`Daily trade cap reached (${n.tradesToday}/${r.maxTradesPerDay} trades today) — resting until UTC midnight.`:T>0?`Post-loss cooldown (${T}m left) — protecting against chop.`:C?.setup?`Found ${C.setup.grade} ${C.setup.side} (${C.setup.strategyTag}) · R:R ${C.setup.rr.toFixed(1)}:1 · Waiting for candle close.`:C?`${C.regime.replace(`_`,` `)} (ADX ${C.adx.toFixed(0)}): ${C.regimeReason}. ${C.gates.filter(e=>!e.ok).map(e=>`${e.label}: ${e.detail}`).join(` · `)||`Waiting for clean trigger.`}`:`Scanning live candles...`,O=``,k=0;if(o.length&&(k+=o.length,O+=o.map(e=>{let t=e.side===`LONG`,n=Number(e.unrealizedPnl||0),r=Number(e.movePct||0),i=Number(e.stop||e.sl||0),a=Number(e.entry||0),o=a>0?(t?i-a:a-i)*(Number(e.notional||0)*Number(e.remFrac||1)/a):0;return`
        <div class="bh-pos" style="border-color:rgba(167,139,250,0.4);background:rgba(167,139,250,0.08)">
          <div class="bh-pos-top">
            <span class="${t?`up`:`down`}"><b>👻 ${this.baseCoin(e.symbol)} ${e.side} ${e.grade}</b> (${e.leverage}x · $${Number(e.notional).toFixed(0)})</span>
            <span style="display:flex;align-items:center;gap:6px">
              <b class="${n>=0?`up`:`down`}">${n>=0?`+`:``}$${n.toFixed(2)} (${r>=0?`+`:``}${r.toFixed(2)}%)</b>
              <button class="btn small danger bh-close-sh" data-sym="${this.esc(e.symbol)}" style="padding:1px 5px;font-size:10px">Close</button>
            </span>
          </div>
          <div class="bh-pos-grid">
            <span>Entry <b>$${A(a)}</b></span>
            <span>${e.activated?`Trail`:`SL`} <b style="color:${e.activated?`#fb923c`:`#ef4444`}">$${A(i)} (${o>=0?`+`:`-`}$${Math.abs(o).toFixed(2)})</b></span>
            <span>Mark <b>$${A(Number(e.markPrice||a))}</b></span>
            <span>Liq <b style="color:#ff5252">${Number(e.liqPrice)>0?`$${A(Number(e.liqPrice))}`:`–`}</b></span>
          </div>
        </div>`}).join(``)),u&&f>0){k++;let e=u.side===`LONG`,t=u.notional*u.remFrac/Math.max(1e-9,u.entry),n=(e?f-u.entry:u.entry-f)*t+u.realizedPartUsd,r=e?(f-u.entry)/u.entry*100:(u.entry-f)/u.entry*100,i=(e?u.stop-u.entry:u.entry-u.stop)*t,a=u.symbol&&u.symbol!==this.symbol;O+=`
        <div class="bh-pos">
          <div class="bh-pos-top">
            <span class="${e?`up`:`down`}"><b>🤖 ${this.baseCoin(u.symbol)} ${u.side} ${u.grade}</b> (${u.leverage}x · $${u.notional.toFixed(0)})${a?` <small class="muted">· bg</small>`:``}</span>
            <span style="display:flex;align-items:center;gap:6px">
              <b class="${n>=0?`up`:`down`}">${n>=0?`+`:``}$${n.toFixed(2)} (${r>=0?`+`:``}${r.toFixed(2)}%)</b>
              <button id="bh-close-prac" class="btn small danger" style="padding:1px 5px;font-size:10px">Close</button>
            </span>
          </div>
          <div class="bh-pos-grid">
            <span>Entry <b>$${A(u.entry)}</b></span>
            <span>${u.activated?`Trail`:`SL`} <b style="color:${u.activated?`#fb923c`:`#ef4444`}">$${A(u.stop)} (${i>=0?`+`:`-`}$${Math.abs(i).toFixed(2)})</b></span>
            <span>Mark <b>$${A(f)}</b></span>
            <span>Liq <b style="color:#ff5252">${u.liqPrice>0?`$${A(u.liqPrice)}`:`–`}</b></span>
          </div>
        </div>`}let j=new Set;for(let e of l){k++,j.add(e.symbol);let t=e.side===`LONG`,n=e.stopPrice?(t?e.stopPrice-e.entry:e.entry-e.stopPrice)*e.size:null;O+=`
        <div class="bh-pos" style="border-color:rgba(46,229,157,0.35);background:rgba(46,229,157,0.07)">
          <div class="bh-pos-top">
            <span class="${t?`up`:`down`}"><b>⚡ LIVE ${this.baseCoin(e.symbol)} ${e.side}</b> (${e.leverage}x)</span>
            <span style="display:flex;align-items:center;gap:5px">
              <b class="${e.pnlUsd>=0?`up`:`down`}">${e.pnlUsd>=0?`+`:``}$${e.pnlUsd.toFixed(2)}</b>
              <button class="btn small bh-go-coin" data-pid="${this.esc(e.symbol)}" style="padding:1px 5px;font-size:10px" title="Switch chart to ${this.baseCoin(e.symbol)}">Chart</button>
            </span>
          </div>
          <div class="bh-pos-grid">
            <span>Entry <b>$${A(e.entry)}</b></span>
            <span>24/7 Stop <b style="color:#fb923c">${e.stopPrice?`$${A(e.stopPrice)}${n===null?``:` (${n>=0?`+`:`-`}$${Math.abs(n).toFixed(2)})`}`:`–`}</b></span>
            <span>Mark <b>$${A(e.mark)}</b></span>
            <span>Liq <b style="color:#ff5252">${e.liqPrice>0?`$${A(e.liqPrice)}`:`–`}</b></span>
          </div>
        </div>`}let M=i&&!a&&this.srvState?.botTrades&&typeof this.srvState.botTrades==`object`?Object.entries(this.srvState.botTrades):[];for(let[e,t]of M){if(j.has(e))continue;k++;let n=t.side===`LONG`,r=Number(t.lastPnl||0);O+=`
        <div class="bh-pos" style="border-color:rgba(46,229,157,0.35);background:rgba(46,229,157,0.07)">
          <div class="bh-pos-top">
            <span class="${n?`up`:`down`}"><b>⚡ 24/7 ${this.baseCoin(e)} ${t.side} ${this.esc(String(t.grade||``))}</b></span>
            <b class="${r>=0?`up`:`down`}">${r>=0?`+`:``}$${r.toFixed(2)}</b>
          </div>
          <div class="bh-pos-grid">
            <span>Entry <b>$${A(Number(t.entry||0))}</b></span>
            <span>Mark <b>$${A(Number(t.lastPrice||t.entry||0))}</b></span>
          </div>
        </div>`}O=O?`<div style="font-size:10px;text-transform:uppercase;letter-spacing:.4px;color:#7dd3fc;margin-bottom:3px;font-weight:700">Open Trades: ${k} Active</div>${O}`:`<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px dashed rgba(255,255,255,0.12);margin-bottom:6px;font-size:11px">
        <span class="muted">Open Trades</span>
        <b>None (Flat)</b>
      </div>`;let N=Array.isArray(this.srvState?.scans)?this.srvState.scans:[],P=new Map(N.map(e=>[String(e.symbol),e])),F=Array.isArray(this.srvState?.config?.watchlist)?this.srvState.config.watchlist:[],I=Array.isArray(this.srvState?.availableProducts)?this.srvState.availableProducts:[],L=new Set([...o.map(e=>this.baseCoin(e.symbol)),...l.map(e=>this.baseCoin(e.symbol)),...M.map(([e])=>this.baseCoin(e)),...u?[this.baseCoin(u.symbol)]:[]]),R=new Set(F),z=F.length?F:N.map(e=>String(e.symbol)),B=I.length?Array.from(new Set([...z,...I.map(e=>e.productId)])):z,V=this.hudCoinsMode===`all`?B:z,H=V.length?`<div class="bh-coins-wrap">
          <div class="bh-coins-head">
            <span>${this.hudCoinsMode===`all`?`All Coins (${B.length})`:`Trading Coins (${z.length})`}</span>
            ${B.length>z.length?`<button id="bh-coins-mode" type="button" class="btn small" style="padding:0 5px;font-size:9.5px">${this.hudCoinsMode===`all`?`Traded (${z.length})`:`All (${B.length})`}</button>`:``}
          </div>
          <div class="bh-coins">${V.map(e=>{let t=P.get(e),n=R.size===0||R.has(e),r=this.baseCoin(e),i=L.has(r),a=n?t?.regime===`TREND_BULL`?`🟢`:t?.regime===`TREND_BEAR`?`🔴`:t?.regime===`RANGE`?`🟡`:t?.regime===`TRANSITION`?`🟠`:`⚪`:`○`,o=t?.grade?` <b class="${t.side===`LONG`?`up`:`down`}">${t.grade}</b>`:``,s=t?`${e}: ${t.regime} · ADX ${t.adx} · ${t.reason}`:`${e} (${n?`ON`:`OFF`})`;return`<button type="button" class="bh-coin bh-go-coin${n?``:` is-off`}${i?` is-open`:``}" data-pid="${this.esc(e)}" title="${this.esc(s)}">${a} ${this.esc(r)}${o}</button>`}).join(``)}</div>
        </div>`:``,U=i&&this.srvState?.log?.[0]||n.log[0]||`Waiting for next closed-candle A/A+ setup...`;this.hud.innerHTML=`
      <div class="bh-head">
        <span class="bh-title"><span class="bh-dot${s?` on`:``}"></span>⚡ Auto-Trader <small class="muted">(${w})</small></span>
        <span style="display:flex;gap:4px">
          <button id="bh-cfg" class="btn small" style="padding:1px 6px" title="Open Auto-Trader Settings">&#9881;&#xFE0E;</button>
          <button id="bh-min" class="btn small" style="padding:1px 6px" title="Minimize to pill">&minus;</button>
          <button id="bh-hide" class="btn small" style="padding:1px 6px" title="Hide HUD">&#10005;</button>
        </span>
      </div>
      <div class="bh-stats">
        <span>${p?`Shadow`:`Today`} <b class="${x}">${_>=0?`+`:``}$${_.toFixed(2)}</b></span>
        <span>Closed <b class="${S}">${m>=0?`+`:``}$${m.toFixed(2)}</b></span>
        <span>${p?`Sim W/L`:`W/L`} <b>${v}/${y}</b></span>
        <span>Risk <b>${r.sizingMode===`risk`?`$${b}`:`$${r.marginUsd}m`}</b></span>
      </div>
      ${O}
      <div style="padding:5px 7px;border-radius:6px;background:rgba(255,255,255,0.035);border-left:2px solid #38bdf8;font-size:10.6px;margin-bottom:5px;line-height:1.38;color:#d6ebe4">
        <b style="color:#7dd3fc">🧠 Thought:</b> ${this.esc(D)}
      </div>
      ${H}
      <div class="bh-log" title="${this.esc(U)}">${this.esc(U)}</div>
    `,this.hud.querySelector(`#bh-cfg`).onclick=()=>{this.tab=`autobot`,this.open()},this.hud.querySelector(`#bh-min`).onclick=()=>{this.hudUserHid=!1,this.setHudMode(`min`)},this.hud.querySelector(`#bh-hide`).onclick=()=>{this.hudUserHid=!0,this.setHudMode(`off`)};let W=this.hud.querySelector(`#bh-coins-mode`);W&&(W.onclick=()=>{this.hudCoinsMode=this.hudCoinsMode===`active`?`all`:`active`,this.renderHud(!0)});for(let e of this.hud.querySelectorAll(`.bh-go-coin`))e.onclick=()=>{let t=e.dataset.pid;t&&this.onSwitchChart(t)};for(let e of this.hud.querySelectorAll(`.bh-close-sh`))e.onclick=async()=>{let t=e.dataset.sym;try{let e=await this.pcFetch(`/api/cb/autotrader/close_shadow`,`POST`,{symbol:t});if(e.ok){this.srvState=e.data,this.renderHud(!0);let t=document.activeElement,n=!(!t||!this.body?.contains(t)||t.tagName!==`INPUT`&&t.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!n&&this.render()}}catch{}};let G=this.hud.querySelector(`#bh-close-prac`);G&&u&&f>0&&(G.onclick=()=>{if(n.pos!==u)return;let e=u.side===`LONG`?(f-u.entry)/u.entry:(u.entry-f)/u.entry,t=u.realizedPartUsd+u.notional*u.remFrac*(e-.0012);n.dailyPnlUsd+=t,n.tradeCount++,t>=0?(n.wins++,n.consecLosses=0):(n.losses++,n.consecLosses++),this.logBot(`Manual close ${this.baseCoin(u.symbol)} ${u.side} @ $${A(f)} → ${t>=0?`+`:``}$${t.toFixed(2)}`),this.recordLocalJournal({openedAt:u.entryBarTime||Date.now()/1e3,mode:`practice`,symbol:u.symbol||this.botSymbol||this.symbol,coin:this.baseCoin(u.symbol||this.botSymbol||this.symbol),side:u.side,grade:u.grade,score:u.score??0,regime:u.regime,tag:u.strategyTag,entry:u.entry,exit:f,exitReason:`Manual`,riskUsd:u.riskUsd??Math.max(.5,n.cfg.riskUsd),pnlUsd:t,maePct:u.maePct,mfePct:u.mfePct}),n.pos=null,this.clearBotLines(),this.saveBotState(),this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()})}loadBotState(){let e=k(),t={running:!1,cfg:{...o},dayUtc:e,lastBarTime:0,dailyPnlUsd:0,liveStartCollateral:null,wins:0,losses:0,tradesToday:0,consecLosses:0,cooldownUntilMs:0,maeSum:0,mfeSum:0,tradeCount:0,pos:null,liveTrade:null,log:[]};try{let n=localStorage.getItem(C);if(!n)return t;let r=JSON.parse(n),i=r.dayUtc===e;return{...t,cfg:{...o,...r.cfg||{}},dayUtc:e,dailyPnlUsd:i&&Number(r.dailyPnlUsd)||0,liveStartCollateral:i&&Number.isFinite(Number(r.liveStartCollateral))?Number(r.liveStartCollateral):null,wins:i&&Number(r.wins)||0,losses:i&&Number(r.losses)||0,tradesToday:i&&Number(r.tradesToday)||0,consecLosses:i&&Number(r.consecLosses)||0,cooldownUntilMs:i&&Number(r.cooldownUntilMs)||0,maeSum:i&&Number(r.maeSum)||0,mfeSum:i&&Number(r.mfeSum)||0,tradeCount:i&&Number(r.tradeCount)||0,pos:r.pos&&typeof r.pos.entry==`number`&&r.pos.entry>0?r.pos:null,liveTrade:r.liveTrade&&typeof r.liveTrade.symbol==`string`?r.liveTrade:null,log:Array.isArray(r.log)?r.log.slice(0,20):[]}}catch{return t}}saveBotState(){try{let e=this.autoBot;localStorage.setItem(C,JSON.stringify({cfg:e.cfg,dayUtc:e.dayUtc,dailyPnlUsd:e.dailyPnlUsd,liveStartCollateral:e.liveStartCollateral,wins:e.wins,losses:e.losses,tradesToday:e.tradesToday,consecLosses:e.consecLosses,cooldownUntilMs:e.cooldownUntilMs,maeSum:e.maeSum,mfeSum:e.mfeSum,tradeCount:e.tradeCount,pos:e.pos,liveTrade:e.liveTrade,log:e.log.slice(0,20)}))}catch{}}grid={running:!1,liveMode:!1,lower:0,upper:0,grids:10,budgetUsd:100,leverage:10,stopOutPct:1.5,levels:[],lastIdx:-1,fills:0,realizedUsd:0,lastPrice:0};attachTo(e){this.seriesList.push(e)}setContext(e,t){let n=e!==this.symbol;if(this.symbol=e,this.candles=t,t&&t.c.length&&(this.lastPrice=t.c[t.c.length-1]),n){this.whaleLines.length&&this.clearWhaleLines(),this.gridLines.length&&this.gridSymbol!==e&&this.clearGridLines();let t=this.autoBot.pos;t&&t.symbol!==e?this.clearBotLines():t&&t.symbol===e&&this.lastPrice>0&&this.syncBotLines(this.lastPrice)}}onLiveTick(e){!Number.isFinite(e)||e<=0||(this.lastPrice=e,this.grid.running&&this.grid.levels.length&&(!this.gridSymbol||this.gridSymbol===this.symbol)&&this.stepGrid(e),this.autoBot.running&&(!this.botSymbol||this.botSymbol===this.symbol)&&this.stepAutoBot(e),this.hudMode!==`off`&&this.renderHud(!1))}logBot(e){let t=new Date().toTimeString().slice(0,5);this.autoBot.log.unshift(`${t} · ${e}`),this.autoBot.log.length>20&&this.autoBot.log.pop(),this.saveBotState()}clearBotLines(){for(let{series:e,line:t}of this.botLines)try{e.removePriceLine(t)}catch{}this.botLines=[],this.lastBotLineKey=``}syncBotLines(t){let n=this.autoBot.pos;if(!n||this.autoBot.cfg.liveMode||n.symbol&&n.symbol!==this.symbol){this.botLines.length&&this.clearBotLines();return}let r=n.side===`LONG`,i=n.notional*n.remFrac/Math.max(1e-9,n.entry),a=e=>{let t=(r?e-n.entry:n.entry-e)*i;return`${t>=0?`+`:`-`}$${Math.abs(t).toFixed(2)}`},o=(r?t-n.entry:n.entry-t)*i+n.realizedPartUsd,s=`${n.side}|${A(n.entry)}|${A(n.stop)}|${n.tp1Done}|${Math.round(o*10)}`;if(s===this.lastBotLineKey)return;this.lastBotLineKey=s,this.clearBotLines();let c=(t,n,r,i)=>{if(!(!Number.isFinite(t)||t<=0))for(let a of this.seriesList){let o=a.createPriceLine({price:t,color:n,lineWidth:i?1:2,lineStyle:i?e.Dashed:e.Solid,axisLabelVisible:!0,title:r});this.botLines.push({series:a,line:o})}};c(n.entry,r?`#38bdf8`:`#f472b6`,`🤖 BOT ${n.side} ${n.grade} (${o>=0?`+`:``}$${o.toFixed(2)})`,!1),c(n.stop,n.activated?`#fb923c`:`#ef4444`,`🤖 BOT ${n.activated?`TRAIL`:`SL`} (${a(n.stop)})`,!0),n.tp1Done||c(n.tp1,`#34d399`,`🤖 BOT TP1 35% (${a(n.tp1)})`,!0),n.regime===`RANGE`&&c(n.tp2,`#10b981`,`🤖 BOT TP2 (${a(n.tp2)})`,!0),n.liqPrice>0&&c(n.liqPrice,`#ff1744`,`🤖 BOT LIQ`,!0)}clearBtMarkers(){for(let e of this.btMarkerPlugins)try{e.setMarkers([])}catch{}this.btMarkersActive=!1}plotBtMarkers(e){if(this.clearBtMarkers(),!e.trades.length)return;let n=[];for(let t of e.trades)n.push({time:t.entryTime,position:t.side===`LONG`?`belowBar`:`aboveBar`,color:t.side===`LONG`?`#2ee59d`:`#ef5350`,shape:t.side===`LONG`?`arrowUp`:`arrowDown`,text:`${t.side===`LONG`?`B`:`S`} ${t.grade}`}),n.push({time:t.exitTime,position:t.side===`LONG`?`aboveBar`:`belowBar`,color:t.pnlUsd>=0?`#38bdf8`:`#fb923c`,shape:`circle`,text:`${t.pnlUsd>=0?`+`:``}$${t.pnlUsd.toFixed(1)}`});n.sort((e,t)=>Number(e.time)-Number(t.time));let r=this.seriesList[0];r&&(this.btMarkerPlugins.length?this.btMarkerPlugins[0].setMarkers(n):this.btMarkerPlugins.push(t(r,n)),this.btMarkersActive=!0)}refreshLiveEval(){let e=this.candles;if(!e||e.c.length<36)return;let t=e.c.length-2,n=t>0?e.t[t]-e.t[t-1]:0,r=this.autoBot.cfg,i=`${this.symbol}|${n}|${e.t[t]}|${r.brain}|${r.direction}|${r.minGrade}|${r.minRr}|${r.maxLeverage}|${r.antiChase}|${r.whaleFilter}|${r.fundingFilter}|${r.sessionOnly}|${r.skipWeekends}`;if(i===this.lastEvalBarKey&&this.lastEval)return;this.lastEvalBarKey=i;let a=d(e),o=this.getAiSignal();this.lastEval=g(e,a,t,this.autoBot.cfg,{aiScore:o.score,fundingRatePct:this.getLiveFunding(),bubbles:this.getLiveBubbles()})}effectiveDailyPnl(){let e=this.autoBot;return e.cfg.liveMode&&e.liveTrade?e.dailyPnlUsd+e.liveTrade.lastPnl:e.dailyPnlUsd}lastLockBeatMs=0;async browserLock(e){try{let t=await this.pcFetch(`/api/cb/autotrader/browser_lock`,`POST`,{active:e});return t.status===404?{ok:!0}:t.ok?t.data:{ok:!1,error:`Single-Bot Lock check failed (HTTP ${t.status})`}}catch{return this.srvSupported?{ok:!1,error:`Could not reach PC server for Single-Bot Lock check.`}:{ok:!0}}}async sendGuardPlan(e,t){try{await n(`guard/plan`,{symbol:e,...t})}catch{}}trackLiveTrade(){let e=this.autoBot,t=e.liveTrade;if(!t)return;let n=this.getActiveCbProduct();if(n&&n!==t.symbol)return;let r=this.getCbPosition(),i=Date.now();if(r&&r.symbol===t.symbol&&r.side===t.side){if(t.lastPnl=r.pnlUsd,r.mark>0){t.lastPrice=r.mark;let e=t.entry||r.entry;if(e>0){let n=t.side===`LONG`?(r.mark-e)/e*100:(e-r.mark)/e*100;n<0?t.maePct=Math.max(t.maePct||0,-n):t.mfePct=Math.max(t.mfePct||0,n)}}t.lastSeenAt=i;return}if(i-t.lastSeenAt<15e3||i-t.openedAt<2e4)return;let a={...t};e.liveTrade=null,this.saveBotState();let o=t=>{e.dailyPnlUsd+=t,e.tradeCount++,t>0?(e.wins++,e.consecLosses=0):t<0&&(e.losses++,e.consecLosses++,e.cfg.cooldownMins>0&&(e.cooldownUntilMs=Date.now()+e.cfg.cooldownMins*6e4)),this.logBot(`REAL ${a.side} ${this.baseCoin(a.symbol)} (${a.grade}) closed → ${t>=0?`+`:``}$${t.toFixed(2)} (loss streak ${e.consecLosses})`),this.recordLocalJournal({openedAt:a.openedAt/1e3,mode:`real`,symbol:a.symbol,coin:this.baseCoin(a.symbol),side:a.side,grade:a.grade,score:a.score??0,regime:a.regime??`UNKNOWN`,tag:a.tag??``,entry:a.entry??0,exit:a.lastPrice??a.entry??0,exitReason:`Closed`,riskUsd:a.riskUsd??e.cfg.riskUsd,pnlUsd:t,maePct:a.maePct??0,mfePct:a.mfePct??0}),this.saveBotState(),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()},s=Math.max(0,a.openedAt/1e3-15);this.pcFetch(`/api/cb/realized_pnl?product_id=${encodeURIComponent(a.symbol)}&since=${s.toFixed(0)}`,`GET`).then(e=>{let t=e?.ok&&typeof e.data?.pnlUsd==`number`&&Number.isFinite(e.data.pnlUsd)?e.data.pnlUsd:null;o(t===null?a.lastPnl:t)}).catch(()=>o(a.lastPnl))}stepAutoBot(e){let t=this.autoBot,n=t.cfg,r=this.candles;if(!r||r.c.length<36)return;let i=k();if(t.dayUtc!==i&&(t.dayUtc=i,t.dailyPnlUsd=0,t.wins=0,t.losses=0,t.tradesToday=0,t.consecLosses=0,t.liveStartCollateral=this.getCbCollateral(),this.saveBotState()),n.liveMode){this.trackLiveTrade();let e=Date.now();e-this.lastLockBeatMs>3e4&&(this.lastLockBeatMs=e,this.browserLock(!0).then(e=>{!e.ok&&this.autoBot.running&&this.autoBot.cfg.liveMode&&(this.autoBot.running=!1,this.logBot(`🛑 Single-Bot Lock lost (${e.error||`24/7 Scanner active`}) — Browser Bot paused.`),a(`🛑 Browser Auto-Trader paused: Single-Bot Lock lost.`),this.renderHud(!0))}))}let o=this.effectiveDailyPnl(),s=n.liveMode?!!t.liveTrade||this.hasOpenCbPosition():!!t.pos;if(n.maxDailyLossUsd>0&&o<=-n.maxDailyLossUsd&&s&&!t.pos)return;if(n.maxDailyLossUsd>0&&o<=-n.maxDailyLossUsd&&!s){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🛑 Daily Loss Limit (-$${Math.abs(o).toFixed(2)}) hit — Bot paused for today.`),a(`🛑 Auto-Trader hit Daily Safety Limit and paused.`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}if(n.dailyProfitLockUsd>0&&!s&&o>=n.dailyProfitLockUsd){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🏆 Daily Profit Goal (+$${o.toFixed(2)}) reached after trade closed — No more new entries today!`),a(`🏆 Auto-Trader hit Daily Profit Goal (+$${o.toFixed(2)})!`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}if(n.maxConsecLosses>0&&!s&&t.consecLosses>=n.maxConsecLosses){t.running=!1,n.liveMode&&this.browserLock(!1),this.clearBotLines(),this.logBot(`🛑 ${t.consecLosses} losses in a row — Auto-paused to avoid chop bleed.`),a(`🛑 Auto-Trader paused after losing streak.`);let e=document.activeElement,r=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!r&&this.render();return}let c=r.t[r.t.length-1];if(!n.liveMode&&t.pos){t.pos.symbol&&t.pos.symbol!==this.symbol||this.managePracticePosition(e,c);return}if(c===t.lastBarTime)return;if(t.lastBarTime=c,this.refreshLiveEval(),n.maxTradesPerDay>0&&t.tradesToday>=n.maxTradesPerDay||Date.now()<t.cooldownUntilMs){let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}let l=this.lastEval;if(!l?.setup){let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}let u=l.setup;{let t=u.side===`LONG`,r=t?e-u.sl:u.sl-e,i=t?u.tp2-e:e-u.tp2,a=t?u.tp1-e:e-u.tp1,o=r>0?i/r:0;if(r<=0||o<n.minRr||a/e*100<.42){this.logBot(`Skipped ${u.grade} ${u.side}: price moved since close (live R:R ${o.toFixed(2)} < ${n.minRr})`);let e=document.activeElement,t=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!t&&this.render();return}}let d=v(n,u.grade,e,u.sl,this.effectiveDailyPnl(),t.consecLosses,u.atrPct),p=u.side===`LONG`?`BUY`:`SELL`;if(n.liveMode&&this.onLiveGridOrder){if(t.liveTrade||this.hasOpenCbPosition())return;if(!this.getAutoPilotOn()){this.logBot(`Skipped ${u.grade} ${u.side}: 24/7 Auto-Pilot is OFF — real trades are never opened without stop management.`);return}let n=this.getActiveCbProduct();if(n&&this.baseCoin(n)!==this.baseCoin(this.symbol)){this.logBot(`Skipped ${u.side}: chart (${this.symbol}) ≠ Coinbase product (${n})`);return}let r=Date.now();t.liveTrade={symbol:n,side:u.side,grade:u.grade,score:u.score,regime:u.regime,tag:u.strategyTag,entry:e,lastPrice:e,riskUsd:d.expectedRiskUsd,maePct:0,mfePct:0,openedAt:r,lastPnl:0,lastSeenAt:r},this.saveBotState(),this.logBot(`🔥 ${u.grade} ${u.side} (${u.strategyTag}) · Risk $${d.expectedRiskUsd.toFixed(2)} · $${d.notionalUsd.toFixed(0)} (${d.leverage}x) → Coinbase`),a(`⚡ Quant Bot ${u.grade} ${u.side} ($${d.notionalUsd.toFixed(0)} @ ${d.leverage}x)`);let i=this.onLiveGridOrder;this.sendGuardPlan(n,{side:u.side,sl:u.sl,tp1:u.tp1,tp2:u.tp2,regime:u.regime,grade:u.grade,riskUsd:d.expectedRiskUsd,source:`browser-bot`}).then(()=>i(p,d.notionalUsd,d.leverage)).then(()=>{t.tradesToday++,this.saveBotState(),this.logBot(`LIVE ${u.side} filled! Auto-Pilot follows the bot's SL + exchange backup stop.`);let e=document.activeElement,n=!(!e||!this.body?.contains(e)||e.tagName!==`INPUT`&&e.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!n&&this.render()}).catch(e=>{t.liveTrade=null,this.sendGuardPlan(n,{clear:!0}),this.saveBotState(),this.logBot(`Order error: ${e.message}`);let r=document.activeElement,i=!(!r||!this.body?.contains(r)||r.tagName!==`INPUT`&&r.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!i&&this.render()})}else{let n=f(e,u.side===`LONG`,d.leverage);t.tradesToday++,t.pos={symbol:this.symbol,markPrice:e,atrPct:l.atrPct||.5,side:u.side,grade:u.grade,score:u.score,riskUsd:d.expectedRiskUsd,regime:u.regime,strategyTag:u.strategyTag,entry:e,entryBarTime:c,barsHeld:0,lastBarTime:c,sl:u.sl,stop:u.sl,tp1:u.tp1,tp2:u.tp2,liqPrice:n,notional:d.notionalUsd,leverage:d.leverage,remFrac:1,realizedPartUsd:0,extreme:e,activated:!1,beHit:!1,tp1Done:!1,maePct:0,mfePct:0},this.syncBotLines(e),this.saveBotState(),this.logBot(`🔥 ${u.grade} ${u.side} (${u.strategyTag}) @ $${A(e)} · Risk $${d.expectedRiskUsd.toFixed(2)} (${d.leverage}x) · SL $${A(u.sl)} · R:R ${u.rr.toFixed(1)}`),a(`⚡ Practice Bot ${u.grade} ${u.side} @ $${A(e)}`);let r=document.activeElement,i=!(!r||!this.body?.contains(r)||r.tagName!==`INPUT`&&r.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!i&&this.render()}}managePracticePosition(e,t){let n=this.autoBot,r=n.cfg,i=n.pos;if(!i||!Number.isFinite(e)||e<=0)return;let a=i.side===`LONG`;i.markPrice=e,t&&t!==i.lastBarTime&&(i.lastBarTime=t,i.barsHeld++);let o=a?(e-i.entry)/i.entry*100:(i.entry-e)/i.entry*100;o<0&&-o>i.maePct&&(i.maePct=-o),o>i.mfePct&&(i.mfePct=o),a&&e>i.extreme&&(i.extreme=e),!a&&e<i.extreme&&(i.extreme=e);let s=(i.symbol===this.symbol?this.lastEval?.atrPct:i.atrPct)||i.atrPct||.5;i.atrPct=s;let c=6e-4;if(!i.tp1Done&&(a?e>=i.tp1:e<=i.tp1)){let e=.35,t=a?(i.tp1-i.entry)/i.entry:(i.entry-i.tp1)/i.entry,n=i.notional*e*(t-c*2);i.realizedPartUsd+=n,i.remFrac-=e,i.tp1Done=!0,this.logBot(`Skimmed 35% at TP1 on ${this.baseCoin(i.symbol)} @ $${A(i.tp1)} (+$${n.toFixed(2)})`)}let l=a?(i.extreme-i.entry)/i.entry*100:(i.entry-i.extreme)/i.entry*100,u=a?i.entry*1.0014:i.entry*.9986,d=Math.max(.55,s*1);if(!i.activated&&l>=d&&(a?e>u:e<u)&&(i.activated=!0,i.beHit=!0,i.stop=a?Math.max(i.stop,u):Math.min(i.stop,u)),i.activated){let e=l>=Math.max(2,s*3.5)?Math.max(.3,s*.6):l>=Math.max(1.2,s*2)?Math.max(.4,s*.9):Math.max(.55,s*1.3),t=a?i.extreme*(1-e/100):i.extreme*(1+e/100),n=a?Math.max(t,u):Math.min(t,u);a&&n>i.stop&&(i.stop=n),!a&&n<i.stop&&(i.stop=n)}i.symbol===this.symbol&&this.syncBotLines(e);let f=a?e<=i.stop:e>=i.stop,p=i.regime===`RANGE`&&(a?e>=i.tp2:e<=i.tp2);if(f||p){let t=a?(e-i.entry)/i.entry:(i.entry-e)/i.entry,o=i.realizedPartUsd+i.notional*i.remFrac*(t-c*2),s=p?`TP2`:i.activated?`Trail`:`SL`;n.dailyPnlUsd+=o,n.maeSum+=i.maePct,n.mfeSum+=i.mfePct,n.tradeCount++,o>=0?(n.wins++,n.consecLosses=0):(n.losses++,n.consecLosses++,r.cooldownMins>0&&(n.cooldownUntilMs=Date.now()+r.cooldownMins*6e4)),this.logBot(`${s} closed ${this.baseCoin(i.symbol)} ${i.side} (${i.grade}) @ $${A(e)} → ${o>=0?`+`:``}$${o.toFixed(2)} (MAE ${i.maePct.toFixed(2)}% / MFE ${i.mfePct.toFixed(2)}%)`),this.recordLocalJournal({openedAt:i.entryBarTime||Date.now()/1e3,mode:`practice`,symbol:i.symbol||this.botSymbol||this.symbol,coin:this.baseCoin(i.symbol||this.botSymbol||this.symbol),side:i.side,grade:i.grade,score:i.score??0,regime:i.regime,tag:i.strategyTag,entry:i.entry,exit:e,exitReason:s,riskUsd:i.riskUsd??Math.max(.5,r.riskUsd),pnlUsd:o,maePct:i.maePct,mfePct:i.mfePct}),n.pos=null,this.clearBotLines(),this.saveBotState(),this.hudMode!==`off`&&this.renderHud(!0),this.modal?.classList.contains(`hidden`)||this.tab!==`autobot`&&this.tab!==`journal`||this.render()}}async pollBackgroundPracticePos(){let e=this.autoBot.pos;if(!e||this.autoBot.cfg.liveMode||!e.symbol||e.symbol===this.symbol)return;let t=this.baseCoin(e.symbol),r={GOLD:`XAUUSDT`,SILVER:`XAGUSDT`,PAXG:`PAXGUSDT`}[t]??`${t}USDT`;try{let t=0,i=await fetch(`https://fapi.binance.com/fapi/v1/ticker/price?symbol=${encodeURIComponent(r)}`);if(i.ok){let e=await i.json();t=Number(e?.price)||0}if(!(t>0)&&e.symbol.startsWith(`CB:`)){let r=await n(`account`,{productId:e.symbol.slice(3)}).catch(()=>null);t=Number(r?.price)||0}Number.isFinite(t)&&t>0&&(this.managePracticePosition(t),this.hudMode!==`off`&&this.renderHud(!0))}catch{}}init(){if(this.btn&&this.modal&&this.body){this.btn.onclick=()=>this.open(),document.getElementById(`bw-close`).onclick=()=>this.close(),this.modal.addEventListener(`click`,e=>{e.target===this.modal&&this.close()}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.modal&&!this.modal.classList.contains(`hidden`)&&this.close()});for(let e of this.modal.querySelectorAll(`.bw-tab`))e.onclick=()=>{this.tab=e.dataset.tab;for(let t of this.modal.querySelectorAll(`.bw-tab`))t.classList.toggle(`active`,t===e);this.render(),this.tab===`whales`&&!this.whales.length&&!this.whalesLoading&&this.loadWhales(),this.tab===`backtest`&&this.srvSupported&&this.fetchServerBacktest(),this.tab===`journal`&&this.srvSupported&&this.fetchServerJournal()};this.fetchServerBot(),this.renderHud(!0),window.addEventListener(`jc:hud-min-all`,()=>{this.hudMode===`open`&&this.setHudMode(`min`)}),window.addEventListener(`jc:hud-expand`,e=>{e?.detail?.id!==`bot`&&i()&&this.hudMode===`open`&&this.setHudMode(`min`)}),clearInterval(this.hudBgTimer),this.hudBgTimer=window.setInterval(()=>{!document.hidden&&(this.hudMode!==`off`||this.srvState?.running)&&(this.fetchServerBot(),this.renderHud(!0)),this.autoBot.pos&&this.autoBot.pos.symbol!==this.symbol&&this.pollBackgroundPracticePos(),(this.autoBot.running&&this.autoBot.cfg.liveMode||this.grid.running&&this.grid.liveMode)&&Date.now()-this.lastLockBeatMs>3e4&&(this.lastLockBeatMs=Date.now(),this.browserLock(!0).then(e=>{e.ok||(this.autoBot.running&&this.autoBot.cfg.liveMode&&(this.autoBot.running=!1,this.logBot(`🛑 Single-Bot Lock lost (${e.error||`24/7 Scanner active`}) — paused.`)),this.grid.running&&this.grid.liveMode&&(this.grid.running=!1,this.clearGridLines()),a(`🛑 Browser Real Bot paused: Single-Bot Lock lost.`),this.renderHud(!0))}))},5e3)}}srvSyncSeq=0;async fetchServerBot(){if(!this.isLocalPcHost()&&!this.pcLink){this.srvSupported=!1,this.srvState=null;return}let e=this.srvSyncSeq;try{let t=await this.pcFetch(`/api/cb/autotrader`,`GET`);if(e!==this.srvSyncSeq)return;if(!t.ok){this.srvSupported=!1,!this.isLocalPcHost()&&this.pcLink&&(this.pcLinkErr=t.status===403?`Invalid pairing token — re-pair from PC`:`PC server error (HTTP ${t.status})`,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()),this.emitPcLinkChangeIfNeeded();return}this.srvSupported=!0,this.pcLinkErr=``,this.srvState=t.data,this.emitPcLinkChangeIfNeeded();let n=this.srvState?.config;n&&!this.isLocalPcHost()&&(typeof n.smartAuto==`boolean`&&(this.autoBot.cfg.smartAuto=n.smartAuto),Number(n.marginUsd)>0&&(this.autoBot.cfg.marginUsd=Number(n.marginUsd)),Number(n.maxDailyLossUsd)>0&&(this.autoBot.cfg.maxDailyLossUsd=Number(n.maxDailyLossUsd)),this.saveBotState()),this.isLocalPcHost()&&!this.remoteInfo&&this.fetchRemoteInfo();let r=document.activeElement,a=!(!r||!this.body?.contains(r)||r.tagName!==`INPUT`&&r.tagName!==`SELECT`);!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&!a&&this.render(),this.srvState?.running&&this.hudMode===`off`&&!this.hudUserHid?this.setHudMode(i()?`min`:`open`):this.hudMode!==`off`&&this.renderHud(!0)}catch(e){this.srvSupported=!1,!this.isLocalPcHost()&&this.pcLink&&(this.pcLinkErr=`Cannot reach PC (${e.message||`offline`}) — make sure Start.bat & Wi-Fi/Tailscale are on`,!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.render()),this.emitPcLinkChangeIfNeeded()}}async pushServerBot(e){this.srvSyncSeq++;try{let t=await this.pcFetch(`/api/cb/autotrader`,`POST`,e);if(!t.ok)throw Error(t.data?.detail||`HTTP ${t.status}`);this.srvSupported=!0,this.pcLinkErr=``,this.srvState=t.data,this.srvState?.error&&alert(String(this.srvState.error)),this.srvState?.running&&this.hudMode===`off`?this.setHudMode(`open`):this.renderHud(!0),this.render()}catch(e){a(`24/7 PC Scanner err: ${e.message}`)}}async fetchServerBacktest(){try{let e=await this.pcFetch(`/api/cb/backtest`,`GET`);if(!e.ok)return;if(this.srvBtState=e.data,this.srvBtState?.running?this.srvBtTimer||=window.setInterval(()=>{this.fetchServerBacktest()},1200):this.srvBtTimer&&=(clearInterval(this.srvBtTimer),void 0),!this.modal?.classList.contains(`hidden`)&&this.tab===`backtest`){let e=this.body?.querySelector(`#srv-bt-wrap`);e?(e.innerHTML=this.renderServerBacktestCard(),this.bindServerBacktestCard()):this.render()}}catch{}}async startServerBacktest(){try{let e=s(this.autoBot.cfg),t=Array.isArray(this.srvState?.config?.watchlist)&&this.srvState.config.watchlist.length?this.srvState.config.watchlist:void 0,n=await this.pcFetch(`/api/cb/backtest`,`POST`,{days:this.srvBtDays,timeframe:this.srvBtTf,watchlist:t,smartAuto:e.smartAuto,brain:e.brain,direction:e.direction,sizingMode:e.sizingMode,riskUsd:e.riskUsd,marginUsd:e.marginUsd,maxLeverage:e.maxLeverage,minRr:e.minRr,minGrade:e.minGrade,antiChase:e.antiChase,fundingFilter:e.fundingFilter,sessionOnly:e.sessionOnly,skipWeekends:e.skipWeekends,maxTradesPerDay:e.maxTradesPerDay,cooldownMins:e.cooldownMins});if(!n.ok)throw Error(n.data?.detail||`HTTP ${n.status}`);this.srvBtState=n.data,this.srvBtTimer||=window.setInterval(()=>{this.fetchServerBacktest()},1200),this.render()}catch(e){a(`Server backtest error: ${e.message}`)}}async fetchServerJournal(){try{let e=await this.pcFetch(`/api/cb/journal`,`GET`);if(!e.ok)return;let t=e.data;this.srvJournalEntries=Array.isArray(t?.entries)?t.entries:[],!this.modal?.classList.contains(`hidden`)&&this.tab===`journal`&&this.render()}catch{}}open(){this.modal.classList.remove(`hidden`),this.render(),this.fetchServerBot(),this.srvSupported&&(this.tab===`backtest`&&this.fetchServerBacktest(),this.tab===`journal`&&this.fetchServerJournal()),clearInterval(this.srvPollTimer),this.srvPollTimer=window.setInterval(()=>{!this.modal?.classList.contains(`hidden`)&&this.tab===`autobot`&&this.fetchServerBot(),!this.modal?.classList.contains(`hidden`)&&this.tab===`journal`&&this.srvSupported&&this.fetchServerJournal()},8e3),this.tab===`whales`&&!this.whales.length&&!this.whalesLoading&&this.loadWhales()}close(){this.modal.classList.add(`hidden`),clearInterval(this.srvPollTimer),this.srvBtTimer&&=(clearInterval(this.srvBtTimer),void 0)}async loadWhales(){this.whalesLoading=!0,this.whalesErr=``,this.render();try{let e=await fetch(x);if(!e.ok)throw Error(`Leaderboard HTTP ${e.status}`);let t=((await e.json()).leaderboardRows||[]).map(e=>{let t=e.windowPerformances||[],n=t.find(e=>e[0]===`month`)?.[1]??t.find(e=>e[0]===`allTime`)?.[1];return{addr:String(e.ethAddress||``),name:String(e.displayName||``).trim()||`${String(e.ethAddress||``).slice(0,6)}…${String(e.ethAddress||``).slice(-4)}`,monthPnl:Number(n?.pnl||0),acctVal:Number(e.accountValue||0)}}).filter(e=>e.addr&&e.acctVal>=5e4&&e.monthPnl>0).sort((e,t)=>t.monthPnl-e.monthPnl).slice(0,18),n=await Promise.all(t.map(async e=>{try{let t=await fetch(S,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({type:`clearinghouseState`,user:e.addr})});if(!t.ok)return[];let n=(await t.json()).assetPositions||[],r=[];for(let t of n){let n=t.position;if(!n)continue;let i=Number(n.szi||0);if(Math.abs(i)<=0)continue;let a=Number(n.entryPx||0),o=Math.abs(Number(n.positionValue||i*a));o<5e3||r.push({trader:e.name,address:e.addr,monthPnl:e.monthPnl,coin:String(n.coin||``),side:i>=0?`LONG`:`SHORT`,entryPx:a,liqPx:Number(n.liquidationPx||0),leverage:Math.max(1,Math.round(Number(n.leverage?.value||5))),posUsd:o,uPnl:Number(n.unrealizedPnl||0)})}return r}catch{return[]}}));this.whales=n.flat().sort((e,t)=>t.posUsd-e.posUsd).slice(0,30)}catch(e){this.whalesErr=e.message}finally{this.whalesLoading=!1,this.render()}}clearWhaleLines(){for(let{series:e,line:t}of this.whaleLines)try{e.removePriceLine(t)}catch{}this.whaleLines=[]}async plotWhale(t){let n=++this.whalePlotSeq;this.clearWhaleLines();let r=(t,n,r,i)=>{if(!(!Number.isFinite(t)||t<=0))for(let a of this.seriesList){let o=a.createPriceLine({price:t,color:n,lineWidth:i?1:2,lineStyle:i?e.Dashed:e.Solid,axisLabelVisible:!0,title:r});this.whaleLines.push({series:a,line:o})}};r(t.entryPx,t.side===`LONG`?`#2ee59d`:`#ef5350`,`🐋 ${t.trader} ${t.side} ${t.coin} (${t.leverage}x)`,!1),t.liqPx>0&&r(t.liqPx,`#f87171`,`🐋 ${t.trader} LIQ`,!0);let i=0,o=0;try{let e=await fetch(S,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({type:`frontendOpenOrders`,user:t.address})});if(n!==this.whalePlotSeq)return;if(e.ok){let n=await e.json();for(let e of n){if(String(e.coin||``).toUpperCase()!==t.coin.toUpperCase())continue;let n=Number(e.triggerPx||e.limitPx||0);if(!(n>0))continue;let a=String(e.orderType||``).toLowerCase().includes(`stop`)||(t.side===`LONG`?n<t.entryPx:n>t.entryPx);e.reduceOnly&&(a?(o++,r(n,`#fb923c`,`🐋 ${t.trader} SL`,!0)):(i++,r(n,`#34d399`,`🐋 ${t.trader} TP`,!0)))}}}catch{}let s=i||o?` + ${i} TP / ${o} SL`:` (trader has no TP/SL set on exchange)`;a(`🐋 Plotted ${t.trader}'s ${t.coin} ${t.side} @ $${t.entryPx.toLocaleString()}${s}`),!this.modal?.classList.contains(`hidden`)&&this.tab===`whales`&&this.render()}clearGridLines(){for(let{series:e,line:t}of this.gridLines)try{e.removePriceLine(t)}catch{}this.gridLines=[]}drawGridLines(){if(this.clearGridLines(),!this.grid.running||!this.grid.levels.length)return;let t=this.lastPrice;for(let n of this.grid.levels){let r=n<t;for(let t of this.seriesList){let i=t.createPriceLine({price:n,color:r?`rgba(46,229,157,0.45)`:`rgba(239,83,80,0.45)`,lineWidth:1,lineStyle:e.Dotted,axisLabelVisible:!1,title:``});this.gridLines.push({series:t,line:i})}}}gridOrderInFlight=!1;stepGrid(e){let t=this.grid,i=t.lower*(1-t.stopOutPct/100),o=t.upper*(1+t.stopOutPct/100);if(t.stopOutPct>0&&(e<=i||e>=o)){let e=t.liveMode;if(t.running=!1,this.clearGridLines(),e){let e=this.getActiveCbProduct();e&&this.baseCoin(e)===this.baseCoin(this.gridSymbol||this.symbol)&&n(`close`,{productId:e}).then(e=>r(e)).catch(e=>a(`Grid SL close err: ${e.message}`)),this.autoBot.running&&this.autoBot.cfg.liveMode||this.browserLock(!1)}a(`🛑 Grid Bot stopped: price broke outside range ($${i.toFixed(1)} – $${o.toFixed(1)})`),this.render();return}let s=0;for(let n=0;n<t.levels.length;n++)e>=t.levels[n]&&(s=n);if(t.lastIdx<0)t.lastIdx=s,t.lastPrice=e;else if(s!==t.lastIdx){if(this.gridOrderInFlight)return;let n=s<t.lastIdx?`BUY`:`SELL`,r=(t.upper-t.lower)/Math.max(1,t.grids)/e,i=t.budgetUsd/Math.max(1,t.grids)*t.leverage;if(t.liveMode&&this.onLiveGridOrder){let o=this.getActiveCbProduct();if(o&&this.baseCoin(o)!==this.baseCoin(this.gridSymbol||this.symbol)){a(`Grid skipped: Coinbase product (${o}) ≠ chart (${this.gridSymbol||this.symbol})`);return}this.gridOrderInFlight=!0,this.onLiveGridOrder(n,i,t.leverage,o||void 0).then(()=>{t.fills++;let a=i*(r-.0012);this.gridLastSide&&this.gridLastSide!==n&&(t.realizedUsd+=a),this.gridLastSide=n,t.lastIdx=s,t.lastPrice=e,!this.modal?.classList.contains(`hidden`)&&this.tab===`grid`&&this.render()}).catch(e=>a(`Grid order err: ${e.message}`)).finally(()=>{this.gridOrderInFlight=!1});return}t.fills++;let o=i*(r-.0012);this.gridLastSide&&this.gridLastSide!==n&&(t.realizedUsd+=o),this.gridLastSide=n,t.lastIdx=s,t.lastPrice=e,!this.modal?.classList.contains(`hidden`)&&this.tab===`grid`&&this.render()}}runBacktest(e,t,n,r,i){let a=this.candles;if(!a||a.c.length<40)return null;let o=a.c.length,s=new Float64Array(o),c=new Float64Array(o),l=new Float64Array(o).fill(50),u=0,d=0;for(let e=0;e<o;e++){let t=e===0?a.h[e]-a.l[e]:Math.max(a.h[e]-a.l[e],Math.abs(a.h[e]-a.c[e-1]),Math.abs(a.l[e]-a.c[e-1]));if(s[e]=e<10?e===0?t:(s[e-1]*e+t)/(e+1):(s[e-1]*9+t)/10,c[e]=e===0?a.c[0]:a.c[e]*.0392156862745098+c[e-1]*.9607843137254902,e>0){let t=a.c[e]-a.c[e-1],n=t>0?t:0,r=t<0?-t:0;e<=14?(u+=n/14,d+=r/14):(u=(u*13+n)/14,d=(d*13+r)/14),l[e]=d===0?100:100-100/(1+u/d)}}let f=new Int8Array(o);if(e===`ut`){let e=0,t=0;for(let n=10;n<o;n++){t=e;let r=s[n],i=a.c[n],o=a.c[n-1];e=i>t&&o>t?Math.max(t,i-r):i<t&&o<t?Math.min(t,i+r):i>t?i-r:i+r,i>e&&o<=t?f[n]=1:i<e&&o>=t&&(f[n]=-1)}}else if(e===`st`){let e=0,t=0,n=1,r=1;for(let i=10;i<o;i++){let o=(a.h[i]+a.l[i])*.5,l=o+3*s[i],u=o-3*s[i];e=i===10||l<e||a.c[i-1]>e?l:e,t=i===10||u>t||a.c[i-1]<t?u:t,r=n,n===1&&a.c[i]<t?n=-1:n===-1&&a.c[i]>e&&(n=1),n===1&&r===-1&&a.c[i]>c[i]?f[i]=1:n===-1&&r===1&&a.c[i]<c[i]&&(f[i]=-1)}}else if(e===`rsi`)for(let e=15;e<o;e++)l[e-1]<30&&l[e]>=30?f[e]=1:l[e-1]>70&&l[e]<=70&&(f[e]=-1);else if(e===`absorb`)for(let e=2;e<o;e++){let t=(a.bv[e]||0)+(a.sv[e]||0);if(t<=0)continue;let n=(a.bv[e]-a.sv[e])/t*100;n<=-22&&a.c[e]>=a.o[e]?f[e]=1:n>=22&&a.c[e]<=a.o[e]&&(f[e]=-1)}let p=t,m=t,h=0,g=0,_=0,v=0,y=0,b=0,x=0;for(let e=15;e<o;e++){let t=a.c[e],s=a.h[e],c=a.l[e];if(g!==0){let a=g===1?(c-_)/_:(_-s)/_,l=g===1?(s-_)/_:(_-c)/_,u=g===1?(t-_)/_:(_-t)/_,d=r>0&&a<=-r/100,S=i>0&&l>=i/100,C=f[e]===-g;if(d||S||C||e===o-1){let e=d?-r/100:S?i/100:u,t=p*n*(e-.0012);p=Math.max(0,p+t),t>=0?(v++,b+=t):(y++,x+=Math.abs(t)),p>m&&(m=p);let a=m>0?(m-p)/m*100:0;a>h&&(h=a),g=0}}g===0&&f[e]!==0&&p>1&&(g=f[e],_=t)}let S=v+y,C=p-t,w=t>0?C/t*100:0,T=S>0?v/S*100:0,E=x>0?b/x:b>0?99:0;return{bars:o,trades:S,wins:v,losses:y,winRate:T,netUsd:C,netPct:w,maxDd:h,pf:E,finalEq:p}}render(){this.body&&(this.tab===`autobot`?this.renderAutoBot():this.tab===`whales`?this.renderWhales():this.tab===`grid`?this.renderGrid():this.tab===`journal`?this.renderJournal():this.renderBacktest())}renderAutoBot(){this.refreshLiveEval();let e=this.autoBot,t=e.cfg;t.smartAuto===void 0&&(t.smartAuto=!0);let n=s(t),r=this.effectiveDailyPnl(),i=this.lastEval,o=e.cooldownUntilMs>Date.now()?Math.ceil((e.cooldownUntilMs-Date.now())/6e4):0,c=i?.setup?.slPct??Math.max(.5,Math.min(3.2,(i?.atrPct??1)*1.35)),u=l(c/100,n.maxLeverage,i?.atrPct),d=u>1?Math.max(0,(1/u-.005)*100):100,f=this.srvState?.config||{},p=!!this.srvState?.running,m=f.dryRun!==!1,h=this.srvSupported&&!!this.srvState,g=h?!m:t.liveMode,_=h&&p||e.running,v=t.smartAuto?`30m`:String(f.timeframe||`30m`),y=this.candles,x=``;if(y&&y.t.length>=2){let e=Math.round(y.t[y.t.length-1]-y.t[y.t.length-2]);x=e<=65?`1m`:e<=185?`3m`:e<=310?`5m`:e<=910?`15m`:e<=1810?`30m`:e<=3610?`1h`:e<=14410?`4h`:`1d`}let S=h&&x&&x!==v?`<div class="muted" style="font-size:10px;margin:-4px 0 6px;color:#d4af37">Previewing chart timeframe (${x}) — 24/7 Radar trades confirmed ${v} candles.</div>`:``,C={TREND_BULL:{label:`TREND BULL · Pullback Engine`,tone:`bull`,col:`#34d399`},TREND_BEAR:{label:`TREND BEAR · Breakdown Engine`,tone:`bear`,col:`#f43f5e`},RANGE:{label:t.smartAuto?`RANGE · Standing Down (Smart v3)`:`RANGE · Sweep + Absorption`,tone:`gold`,col:`#e5c158`},TRANSITION:{label:`TRANSITION · Standing Down`,tone:`warn`,col:`#fb923c`},CHOP_SHOCK:{label:`CHOP / SHOCK · Standing Down`,tone:`muted`,col:`#94a3b8`}}[i?.regime??`CHOP_SHOCK`],w=i?.gates.length?i.gates.map(e=>{let t=e.ok?e.warn?`●`:`✓`:`✕`;return`<span class="lux-chip ${e.ok?e.warn?`warn`:`ok`:`no`}" title="${this.esc(e.detail)}"><i>${t}</i> <b>${e.label}</b> ${this.esc(e.detail)}</span>`}).join(``):`<span class="muted" style="font-size:11px">Scanning live candle structure...</span>`,T=e.pos?`<div class="cb-trail-live active" style="margin-bottom:10px">🤖 Practice ${e.pos.side} (${e.pos.grade} · ${e.pos.leverage}x) @ $${A(e.pos.entry)} &middot; ${e.pos.activated?`Trail`:`SL`} $${A(e.pos.stop)} &middot; Held ${e.pos.barsHeld} bars</div>`:o>0?`<div class="cb-trail-live armed" style="margin-bottom:10px">⏳ Post-loss cooldown active: ${o} min remaining</div>`:``,E=e.tradeCount>0?(e.maeSum/e.tradeCount).toFixed(2):`–`,D=e.tradeCount>0?(e.mfeSum/e.tradeCount).toFixed(2):`–`,O=``;if(this.lastWfResult){let e=this.lastWfResult,t=e.outOfSample.netUsd>=0&&e.outOfSample.trades>0;O=`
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
        </div>`}let k=e.log.length?e.log.map(e=>`<div class="ab-log-row">${this.esc(e)}</div>`).join(``):`<div class="muted" style="font-size:11px">Standing by — run a Walk-Forward Test or press Start.</div>`,j=h?Number(m?this.srvState.shadowPnlUsd||0:this.srvState.botPnlUsd||0):r,M=h?Number(m?this.srvState.shadowWins||0:this.srvState.botWins||0):e.wins,N=h?Number(m?this.srvState.shadowLosses||0:this.srvState.botLosses||0):e.losses;this.body.innerHTML=`
      <div class="lux-status-banner ${_?g?`live-real`:`live-shadow`:``}">
        <span class="lux-dot ${_?`on`:``}"></span>
        <div class="lux-status-copy">
          <b>${_?g?`SMART AUTO-PILOT · LIVE COINBASE`:`SMART AUTO-PILOT · SHADOW PAPER`:`SMART AUTO-PILOT · STANDBY`}</b>
          <span>${t.smartAuto?`Dynamic Leverage · Chart Structure SL · Auto Risk & Regime Guards`:`Manual Override Mode Active`}</span>
        </div>
        ${h?`<span class="lux-vault-pill ${this.srvState.vaultUnlocked?`open`:``}">${this.srvState.vaultUnlocked?`🔓 Vault Ready`:`🔒 Vault Locked`}</span>`:``}
      </div>

      <div class="lux-kpi-strip">
        <div class="lux-kpi">
          <span>Today PnL</span>
          <b class="${j>=0?`up`:`down`}">${j>=0?`+`:``}$${j.toFixed(2)}</b>
        </div>
        <div class="lux-kpi">
          <span>Win / Loss</span>
          <b>${M}W <em class="muted">/</em> ${N}L</b>
        </div>
        <div class="lux-kpi" title="Average Max Adverse / Favorable Excursion">
          <span>Avg MAE / MFE</span>
          <b>${E}% <em class="muted">/</em> ${D}%</b>
        </div>
      </div>

      ${T}

      <!-- Executive 2-Input Smart Auto-Pilot Control Card -->
      <div class="lux-card lux-hero-card">
        <div class="lux-mode-seg" id="ab-mode-seg">
          <button type="button" class="lux-seg-btn${g?``:` active shadow`}" data-real="0"${_?` disabled`:``}>
            <span>👻 Shadow Mode</span>
            <small>Safe live paper test · $0 risk</small>
          </button>
          <button type="button" class="lux-seg-btn${g?` active real`:``}" data-real="1"${_?` disabled`:``}>
            <span>⚡ Live Money</span>
            <small>Real Coinbase Perpetuals</small>
          </button>
        </div>

        <div class="lux-two-inputs">
          <label class="lux-big-input">
            <span class="lux-lbl">Working Margin Budget</span>
            <div class="lux-money-wrap">
              <em>$</em>
              <input id="ab-margin-main" type="number" min="2" step="1" value="${t.marginUsd}" />
            </div>
            <small>Max collateral the bot can deploy</small>
          </label>
          <label class="lux-big-input">
            <span class="lux-lbl">Max Daily Loss</span>
            <div class="lux-money-wrap">
              <em>$</em>
              <input id="ab-loss-main" type="number" min="1" step="1" value="${t.maxDailyLossUsd}" />
            </div>
            <small>Hard stop — auto-pauses for the day</small>
          </label>
        </div>

        <div class="lux-telemetry">
          <div class="lux-tel-head">
            <span>✦ Smart Brain Auto-Adjustments</span>
            <b style="color:${C.col}">${C.label}</b>
          </div>
          <div class="lux-tel-grid">
            <div><span>Smart Leverage</span><b>${u}×</b><small>SL ${c.toFixed(2)}% · Liq ${d.toFixed(1)}%</small></div>
            <div><span>Auto Risk / Trade</span><b>$${n.riskUsd.toFixed(2)}</b><small>A+ 100% · A 78% scaled</small></div>
            <div><span>Quality &amp; Guards</span><b>${n.minGrade} · ${n.minRr}R</b><small>${v} · Dual HTF · Vol-Gate · Runner</small></div>
          </div>
        </div>

        <div class="lux-cta-row">
          ${h?`
            <button id="srv-toggle" type="button" class="btn ${p?`danger`:`gold`} lux-cta-main">
              ${p?`■ Stop 24/7 Smart Scanner`:`▶ Start 24/7 Smart Scanner (${m?`Shadow Safe`:`LIVE COINBASE`})`}
            </button>
          `:`
            <button id="ab-toggle" type="button" class="btn ${e.running?`danger`:`gold`} lux-cta-main">
              ${e.running?`■ Stop Smart Auto-Bot`:`▶ Start Smart Auto-Bot (${t.liveMode?`LIVE COINBASE`:`Shadow Safe`})`}
            </button>
          `}
          <button id="ab-hud-btn" type="button" class="btn${this.hudMode===`off`?``:` active`}" title="Show or hide live chart HUD">HUD</button>
          <button id="ab-test" type="button" class="btn" title="70/30 Walk-Forward backtest on chart candles">Test</button>
          <button id="ab-reset" type="button" class="btn small" title="Reset today's stats & cooldown">&#8635;</button>
        </div>
      </div>

      ${this.renderServerBotCard()}
      ${this.renderPcLinkCard()}

      <!-- Live Chart Gate Inspection -->
      <div class="lux-card" style="margin-top:10px">
        <div class="lux-card-head">
          <span>Chart Structure Telemetry (${this.baseCoin(this.symbol)}${x?` · ${x}`:``})</span>
          <span class="muted">ADX ${i?i.adx.toFixed(0):`–`} · ATR ${i?i.atrPct.toFixed(2):`–`}%</span>
        </div>
        ${S}
        <div class="lux-chips">${w}</div>
      </div>

      ${O}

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
              <b>✦ Smart Brain v3 Active</b> — automatically managing <b>30m</b> confirmed candles, vol-tiered leverage (<b>20×/15×/10×</b>), <b>Dual HTF (1h+4h)</b>, <b>Vol-Gate</b>, <b>Correlation Guard</b>, and <b>Pure Runner Trail</b>. Uncheck above to customize manual parameters.
            </div>
          `:``}

          <div class="lux-adv-fields${t.smartAuto?` is-auto`:``}">
            <div class="cb-trail-grid">
              <label class="cb-field">
                <span>Brain / Strategy</span>
                <select id="ab-brain"${t.smartAuto?` disabled`:``}>
                  <option value="quant"${n.brain===`quant`?` selected`:``}>Quant Regime Auto</option>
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
              ${h?`
                <label class="cb-field"><span>Scan Timeframe</span>
                  <select id="srv-tf"${t.smartAuto?` disabled`:``}>
                    <option value="5m"${v===`5m`?` selected`:``}>5m (Active)</option>
                    <option value="15m"${v===`15m`?` selected`:``}>15m (Fast Trend)</option>
                    <option value="30m"${v===`30m`?` selected`:``}>30m (Smart v3 Default)</option>
                    <option value="1h"${v===`1h`?` selected`:``}>1h (Swing)</option>
                  </select>
                </label>
                <label class="cb-field"><span>Max Open Positions</span>
                  <input id="srv-maxpos" type="number" min="1" max="5" value="${t.smartAuto?2:f.maxOpenPositions||2}"${t.smartAuto?` disabled`:``} />
                </label>
              `:``}
            </div>

            <div class="lux-adv-checks">
              <label class="cb-subcheck"><input id="ab-antichase" type="checkbox"${n.antiChase?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Anti-Chase Filter</span></label>
              <label class="cb-subcheck"><input id="ab-whale" type="checkbox"${n.whaleFilter?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Big Trades Flow</span></label>
              <label class="cb-subcheck"><input id="ab-fund" type="checkbox"${n.fundingFilter?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Funding Guard</span></label>
              <label class="cb-subcheck"><input id="ab-sess" type="checkbox"${n.sessionOnly?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>LDN/NY Only</span></label>
              <label class="cb-subcheck"><input id="ab-wknd" type="checkbox"${n.skipWeekends?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Skip Weekends</span></label>
              ${h?`<label class="cb-subcheck"><input id="srv-corr" type="checkbox"${t.smartAuto||f.correlationGuard!==!1?` checked`:``}${t.smartAuto?` disabled`:``} /> <span>Correlation Guard</span></label>`:``}
            </div>
          </div>

          ${h?`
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

      <div class="ab-log" style="margin-top:10px">${k}</div>
    `;let P=this.body.querySelector(`#ab-adv-drawer`);P&&(P.ontoggle=()=>{this.advOpen=P.open});let F=(e,t,n=0)=>{let r=this.body.querySelector(e);if(!r||r.value.trim()===``)return t;let i=Number(r.value);return Number.isFinite(i)?Math.max(n,i):t},I=()=>{if(!this.srvSupported||!this.srvState)return;let e=s(t);clearTimeout(this.srvSyncTimer),this.srvSyncTimer=window.setTimeout(()=>{this.pushServerBot({smartAuto:t.smartAuto,brain:e.brain,direction:e.direction,sizingMode:e.sizingMode,riskUsd:e.riskUsd,marginUsd:e.marginUsd,maxLeverage:e.maxLeverage,minRr:e.minRr,minGrade:e.minGrade,antiChase:e.antiChase,fundingFilter:e.fundingFilter,sessionOnly:e.sessionOnly,skipWeekends:e.skipWeekends,stagnationBars:e.stagnationBars,maxDailyLossUsd:e.maxDailyLossUsd,dailyProfitLockUsd:e.dailyProfitLockUsd,maxTradesPerDay:e.maxTradesPerDay,cooldownMins:e.cooldownMins,maxConsecLosses:e.maxConsecLosses})},350)},L=()=>{let e=this.body.querySelector(`#ab-smart`);if(e&&(t.smartAuto=e.checked),t.marginUsd=F(`#ab-margin-main`,t.marginUsd||25,2),t.maxDailyLossUsd=F(`#ab-loss-main`,t.maxDailyLossUsd||15,1),t.smartAuto){let e=s(t);t.riskUsd=e.riskUsd}else{if(t.brain=this.body.querySelector(`#ab-brain`)?.value||t.brain,t.direction=this.body.querySelector(`#ab-dir`)?.value||t.direction,t.sizingMode=this.body.querySelector(`#ab-smode`)?.value||t.sizingMode,t.sizingMode===`risk`)t.riskUsd=F(`#ab-risk`,t.riskUsd,.5);else{let e=this.body.querySelector(`#ab-risk`);if(document.activeElement===e){t.marginUsd=F(`#ab-risk`,t.marginUsd,1);let e=this.body.querySelector(`#ab-margin-main`);e&&(e.value=String(t.marginUsd))}else e&&(e.value=String(t.marginUsd))}t.maxLeverage=Math.max(1,Math.min(50,Math.round(F(`#ab-lev`,t.maxLeverage,1)))),t.minGrade=this.body.querySelector(`#ab-grade`)?.value||t.minGrade,t.minRr=Math.min(5,F(`#ab-rr`,t.minRr,1.1)),t.antiChase=this.body.querySelector(`#ab-antichase`)?.checked??t.antiChase,t.whaleFilter=this.body.querySelector(`#ab-whale`)?.checked??t.whaleFilter,t.fundingFilter=this.body.querySelector(`#ab-fund`)?.checked??t.fundingFilter,t.sessionOnly=this.body.querySelector(`#ab-sess`)?.checked??t.sessionOnly,t.skipWeekends=this.body.querySelector(`#ab-wknd`)?.checked??t.skipWeekends,t.dailyProfitLockUsd=F(`#ab-proflock`,t.dailyProfitLockUsd,0),t.maxTradesPerDay=Math.round(F(`#ab-maxtr`,t.maxTradesPerDay,0)),t.cooldownMins=F(`#ab-cd`,t.cooldownMins,0),t.maxConsecLosses=Math.round(F(`#ab-streak`,t.maxConsecLosses,0))}this.lastEvalBarKey=``,this.saveBotState(),I()};for(let e of this.body.querySelectorAll(`#ab-mode-seg .lux-seg-btn`))e.onclick=()=>{if(_)return;let n=e.dataset.real===`1`;(!n||g||confirm(`Switch Smart Auto-Pilot from Shadow Mode (Safe Paper) to LIVE Coinbase Real Money?`))&&(t.liveMode=!h&&n,this.saveBotState(),h?this.pushServerBot({dryRun:!n,smartAuto:t.smartAuto,marginUsd:t.marginUsd,maxDailyLossUsd:t.maxDailyLossUsd}):this.render())};for(let e of[`#ab-margin-main`,`#ab-loss-main`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{L(),this.render()})}let R=this.body.querySelector(`#ab-smart`);R&&(R.onchange=()=>{L(),this.render()});let z=this.body.querySelector(`#ab-smode`);z&&(z.onchange=()=>{L(),this.render()});for(let e of[`#ab-brain`,`#ab-dir`,`#ab-grade`,`#ab-antichase`,`#ab-whale`,`#ab-fund`,`#ab-sess`,`#ab-wknd`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{L(),this.render()})}for(let e of[`#ab-risk`,`#ab-lev`,`#ab-rr`,`#ab-proflock`,`#ab-maxtr`,`#ab-cd`,`#ab-streak`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{L()})}this.body.querySelector(`#ab-test`).onclick=()=>{if(L(),!this.candles||this.candles.c.length<60){a(`Need at least 60 candles on chart to run Walk-Forward test.`);return}let e=b(this.candles,t,100);this.lastWfResult=e,e&&(this.plotBtMarkers(e),a(`🧪 Tested ${e.full.trades} trades · Net ${e.full.netUsd>=0?`+`:``}$${e.full.netUsd.toFixed(2)} · OOS ${e.outOfSample.netUsd>=0?`+`:``}$${e.outOfSample.netUsd.toFixed(2)}`)),this.render()};let B=this.body.querySelector(`#ab-clr-mk`);B&&(B.onclick=()=>{this.clearBtMarkers(),this.render()}),this.body.querySelector(`#ab-reset`).onclick=()=>{e.dailyPnlUsd=0,e.wins=0,e.losses=0,e.tradesToday=0,e.consecLosses=0,e.cooldownUntilMs=0,e.maeSum=0,e.mfeSum=0,e.tradeCount=0,e.liveStartCollateral=this.getCbCollateral(),this.saveBotState(),a(`Reset today's Auto-Trader stats & cooldown.`),this.render()},this.body.querySelector(`#ab-hud-btn`).onclick=()=>{let e=this.hudMode===`off`?`open`:`off`;this.hudUserHid=e===`off`,this.setHudMode(e),this.render()};let V=this.body.querySelector(`#ab-toggle`);V&&(V.onclick=async()=>{if(e.running){e.running=!1,t.liveMode&&this.browserLock(!1),this.logBot(`Bot stopped by user.`),this.renderHud(!0),this.render();return}L();let n=s(t);if(t.liveMode){let e=`Working Margin $${n.marginUsd} · Auto Risk $${n.riskUsd}/trade · Smart Lev`;if(!this.getAutoPilotOn()){alert(`Turn ON Auto-Pilot in Trade first — the bot never opens real trades without 24/7 stop management.`);return}if(!confirm(`Start Smart Auto-Bot with REAL Coinbase money (${e}, daily stop -$${n.maxDailyLossUsd})?`))return;let t=await this.browserLock(!0);if(!t.ok){alert(t.error||`Another bot is already trading this account with real money.`);return}this.lastLockBeatMs=Date.now()}e.running=!0,e.lastBarTime=0,e.consecLosses=0,this.botSymbol=this.symbol,this.logBot(`Started (${t.liveMode?`REAL`:`Practice`} · Smart Auto · Margin $${n.marginUsd} · Max Loss $${n.maxDailyLossUsd})`),a(`⚡ Smart Auto-Bot started (${t.liveMode?`REAL COINBASE`:`Shadow Practice`})`),this.hudMode===`off`?this.setHudMode(`open`):this.renderHud(!0),this.render()}),this.bindServerBotCard(L),this.bindPcLinkCard()}renderPcLinkCard(){if(this.isLocalPcHost()){let e=this.remoteInfo,t=!!e?.urls?.some(e=>e.label.includes(`Tailscale`)),n=!!e?.urls?.some(e=>e.label.includes(`Wi-Fi`)),r=e?.urls?.length?e.urls.map((e,t)=>`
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
        </details>`}if(this.pcLink){let e=this.pcLink.urls[this.pcLink.activeIdx]||this.pcLink.urls[0],t=E(e),n=e.replace(/^https?:\/\//i,``),r=this.srvSupported&&!this.pcLinkErr,i=this.pcLink.urls.map((e,t)=>{let n=E(e),i=t===this.pcLink.activeIdx;return`<span class="lux-chip ${i&&r?`ok`:``}" title="${this.esc(e)}">${i&&r?`● `:``}${n} <small class="muted">${this.esc(e.replace(/^https?:\/\//i,``))}</small></span>`}).join(``),a=this.pcLink.urls.some(e=>E(e)===`Tailscale`),o=this.pcLink.urls.some(e=>E(e)===`Home Wi-Fi`);return`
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
      </div>`}bindPcLinkCard(){let e=this.body.querySelector(`#pc-pair-drawer`);e&&(e.ontoggle=()=>{this.pairOpen=e.open,e.open&&!this.remoteInfo&&this.fetchRemoteInfo().then(()=>this.render())});let t=(e,t)=>{let n=JSON.stringify({urls:e,url:e[0],token:t});return`jc1:${btoa(unescape(encodeURIComponent(n))).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}`},n=async(e,t)=>{try{await navigator.clipboard.writeText(e),a(`📋 ${t} copied — paste it on your phone!`)}catch{prompt(`Copy this ${t} and paste it on your phone:`,e)}},r=this.body.querySelector(`#pc-copy-pair`);r&&this.remoteInfo&&(r.onclick=()=>void n(this.remoteInfo.pairCode,`Auto-Switch Pairing Code`));for(let e of this.body.querySelectorAll(`.pc-copy-url`))e.onclick=()=>{let r=Number(e.dataset.idx),i=this.remoteInfo?.urls?.[r];i&&this.remoteInfo&&n(t([i.url],this.remoteInfo.token),`${i.label} Pairing Code`)};let i=this.body.querySelector(`#pc-rotate-tok`);i&&(i.onclick=async()=>{if(confirm(`Generate a new secret PC Link token? Previously paired phones will need the new pairing code.`))try{let e=await fetch(`/api/cb/remote_token/rotate`,{method:`POST`,headers:{"Content-Type":`application/json`},body:`{}`});e.ok&&(this.remoteInfo=await e.json(),a(`🔄 New PC Link token generated!`),this.render())}catch(e){a(`Rotate err: ${e.message}`)}});let o=this.body.querySelector(`#pc-pair-btn`),s=this.body.querySelector(`#pc-pair-input`);o&&s&&(o.onclick=async()=>{let e=s.value.trim();if(e)try{let t={};if(e.startsWith(`jc1:`)){let n=e.slice(4).replace(/-/g,`+`).replace(/_/g,`/`),r=n+`=`.repeat((4-n.length%4)%4);t=JSON.parse(decodeURIComponent(escape(atob(r))))}else if(e.startsWith(`{`))t=JSON.parse(e);else throw Error(`Paste the full jc1:... code copied from your PC`);let n=Array.isArray(t.urls)&&t.urls.length?t.urls:t.url?[t.url]:[];if(!n.length||!t.token)throw Error(`Pairing code is missing URL or token`);if(this.savePcLink({urls:n,activeIdx:0,token:t.token}),a(`🔗 Connecting to your PC 24/7 Bot...`),await this.fetchServerBot(),this.srvSupported){let e=this.pcLink?E(this.pcLink.urls[this.pcLink.activeIdx]):`PC`;a(`🟢 Linked via ${e}!`),this.fetchServerJournal(),this.fetchServerBacktest()}this.render()}catch(e){a(`Pairing error: ${e.message}`)}});let c=this.body.querySelector(`#pc-add-route-btn`),l=this.body.querySelector(`#pc-add-route`);c&&l&&this.pcLink&&(c.onclick=async()=>{let e=l.value.trim();e&&(/^https?:\/\//i.test(e)||(e=`http://${e}`),!/:\d+$/.test(e)&&!e.startsWith(`https://`)&&(e=`${e}:8765`),this.savePcLink({urls:[...this.pcLink.urls,e],activeIdx:this.pcLink.activeIdx,token:this.pcLink.token}),a(`✅ Added ${E(e)} route (${e.replace(/^https?:\/\//i,``)})!`),await this.fetchServerBot(),this.render())});let u=this.body.querySelector(`#pc-retry`);u&&(u.onclick=async()=>{this.pcLinkErr=``,this.lastWifiProbeMs=0,await this.fetchServerBot(),this.render()});let d=this.body.querySelector(`#pc-unpair`);d&&(d.onclick=()=>{this.savePcLink(null),this.srvSupported=!1,this.srvState=null,this.srvJournalEntries=[],a(`Disconnected from PC 24/7 Bot.`),this.render()})}renderServerBotCard(){if(!this.srvSupported||!this.srvState)return``;let e=this.srvState.config||{},t=!!this.srvState.running,n=[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`],r=Array.isArray(e.watchlist)&&e.watchlist.length?e.watchlist:n,i=new Set(r),a=Array.isArray(this.srvState.availableProducts)&&this.srvState.availableProducts.length?this.srvState.availableProducts:n.map(e=>({productId:e,coin:this.baseCoin(e),maxLeverage:25,bucket:`CRYPTO`})),o=new Map;for(let e of a)o.set(e.productId,e);for(let e of r)o.has(e)||o.set(e,{productId:e,coin:this.baseCoin(e),maxLeverage:20,bucket:`CRYPTO`});let s=Array.from(o.values()).sort((e,t)=>+!i.has(e.productId)-!i.has(t.productId)||e.coin.localeCompare(t.coin)),c=Array.isArray(this.srvState.scans)?this.srvState.scans:[],l=new Map(c.map(e=>[String(e.symbol),e])),u=this.coinSearch.trim().toUpperCase(),d=s.filter(e=>!(this.coinFilter===`on`&&!i.has(e.productId)||this.coinFilter===`crypto`&&e.bucket!==`CRYPTO`||this.coinFilter===`macro`&&e.bucket===`CRYPTO`||u&&!e.coin.toUpperCase().includes(u)&&!e.productId.toUpperCase().includes(u))),f=e=>e>0?`<span class="up">▲</span>`:e<0?`<span class="down">▼</span>`:`<span class="muted">•</span>`,p=d.length?d.map(e=>{let t=i.has(e.productId),n=l.get(e.productId),r=t?`<span class="muted">Queued for scan</span>`:`<span class="muted">Paused</span>`;if(t&&n){let e=n.regime===`TREND_BULL`?`#34d399`:n.regime===`TREND_BEAR`?`#f43f5e`:n.regime===`RANGE`?`#e5c158`:n.regime===`TRANSITION`?`#fb923c`:`#94a3b8`,t=n.htf?` <span class="muted">1h</span>${f(Number(n.htf[`1h`]))}<span class="muted">4h</span>${f(Number(n.htf[`4h`]))}`:``,i=n.grade?` · <b style="color:${n.side===`LONG`?`#34d399`:`#f43f5e`}">${n.grade} ${n.side}</b>`:``,a=!n.grade&&n.reason?` · <span class="muted">${this.esc(n.reason)}</span>`:``;r=`<span style="color:${e}">${String(n.regime||``).replace(`_`,` `)}</span> <span class="muted">ADX ${n.adx}</span>${t}${i}${a}`}let a=e.bucket===`CRYPTO`?``:` <span class="lux-bucket-tag">${this.esc(e.bucket)}</span>`;return`
            <div class="lux-coin-row${t?` is-on`:``}">
              <div class="lux-coin-info">
                <div class="lux-coin-top">
                  <b>${this.esc(e.coin)}</b>
                  <small class="muted">${e.maxLeverage}×${a}</small>
                </div>
                <div class="lux-coin-sub">${r}</div>
              </div>
              <label class="lux-switch" title="Turn ${this.esc(e.coin)} ${t?`OFF`:`ON`}">
                <input type="checkbox" class="srv-coin-tog" data-pid="${this.esc(e.productId)}"${t?` checked`:``} />
                <span></span>
              </label>
            </div>`}).join(``):`<div class="muted" style="font-size:11px;padding:8px;text-align:center">No coins match "${this.esc(this.coinSearch)}".</div>`,m=Array.isArray(this.srvState.log)?this.srvState.log.slice(0,5):[],h=m.length?`<div class="lux-mini-log">${m.map(e=>`<div>${this.esc(e)}</div>`).join(``)}</div>`:``;return`
      <div class="lux-card" style="margin-top:10px;border-color:${t?`rgba(212,175,55,0.45)`:``}">
        <div class="lux-card-head">
          <span>24/7 Coin Switchboard (${r.length} / ${s.length} ON)</span>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button type="button" class="btn small srv-wl-preset" data-preset="top12" title="BTC, ETH, SOL, XRP, LTC, LINK, TAO, QNT, BCH, HYPE, GOLD, SILVER">Top 12</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="metals" title="Gold, Silver, PAXG, Oil + BTC/ETH">Metals+</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="majors" title="Top 25 liquid Coinbase perps">Top 25</button>
            <button type="button" class="btn small srv-wl-preset" data-preset="all" title="Turn ALL available Coinbase perps ON">All ON</button>
          </div>
        </div>
        ${this.srvState.thought?`<div class="lux-thought"><b>🧠 Thought:</b> ${this.esc(String(this.srvState.thought))}</div>`:``}
        <div class="lux-coin-tools">
          <input id="srv-coin-search" type="search" value="${this.esc(this.coinSearch)}" placeholder="Search coin (BTC, SOL, GOLD, TAO...)" autocomplete="off" />
          <div class="lux-coin-tabs">
            <button type="button" class="srv-cfilt${this.coinFilter===`all`?` active`:``}" data-cf="all">All (${s.length})</button>
            <button type="button" class="srv-cfilt${this.coinFilter===`on`?` active`:``}" data-cf="on">ON (${r.length})</button>
            <button type="button" class="srv-cfilt${this.coinFilter===`crypto`?` active`:``}" data-cf="crypto">Crypto</button>
            <button type="button" class="srv-cfilt${this.coinFilter===`macro`?` active`:``}" data-cf="macro">Metals/Macro</button>
          </div>
        </div>
        <div class="lux-coin-list">${p}</div>
        ${h}
      </div>`}bindServerBotCard(e){if(!this.srvSupported||!this.srvState)return;let t=this.srvState.config||{},n=Array.isArray(t.watchlist)?[...t.watchlist]:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`],r=r=>{e();let i=this.autoBot.cfg,a=s(i),o=i.smartAuto?`30m`:this.body.querySelector(`#srv-tf`)?.value||t.timeframe||`30m`,c=i.smartAuto?2:Math.max(1,Math.min(5,Math.round(Number(this.body.querySelector(`#srv-maxpos`)?.value)||t.maxOpenPositions||2))),l=i.smartAuto?!0:this.body.querySelector(`#srv-corr`)?.checked??!0,u=t.dryRun!==!1;return{enabled:r,smartAuto:i.smartAuto,dryRun:u,timeframe:o,watchlist:n.length?n:[`BTC_USDC-PERPETUAL`],correlationGuard:l,maxOpenPositions:c,brain:a.brain,direction:a.direction,sizingMode:a.sizingMode,riskUsd:a.riskUsd,marginUsd:a.marginUsd,maxLeverage:a.maxLeverage,minRr:a.minRr,minGrade:a.minGrade,antiChase:a.antiChase,fundingFilter:a.fundingFilter,sessionOnly:a.sessionOnly,skipWeekends:a.skipWeekends,maxDailyLossUsd:a.maxDailyLossUsd,dailyProfitLockUsd:a.dailyProfitLockUsd,maxTradesPerDay:a.maxTradesPerDay,cooldownMins:a.cooldownMins,maxConsecLosses:a.maxConsecLosses}};for(let e of this.body.querySelectorAll(`.srv-coin-tog`))e.onchange=()=>{let t=e.dataset.pid;if(e.checked)n.includes(t)||(n=[...n,t]);else{if(n.length<=1){e.checked=!0;return}n=n.filter(e=>e!==t)}this.pushServerBot(r(!!this.srvState?.running))};let i=this.body.querySelector(`#srv-coin-search`);i&&(i.oninput=()=>{let e=i.selectionStart??i.value.length;this.coinSearch=i.value,this.render();let t=this.body?.querySelector(`#srv-coin-search`);t&&(t.focus(),t.setSelectionRange(e,e))});for(let e of this.body.querySelectorAll(`.srv-cfilt`))e.onclick=()=>{let t=e.dataset.cf;(t===`all`||t===`on`||t===`crypto`||t===`macro`)&&(this.coinFilter=t,this.render())};let a=Array.isArray(this.srvState?.availableProducts)?this.srvState.availableProducts.map(e=>String(e.productId)).filter(Boolean):[],o={top12:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`],metals:[`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`,`PAXG_USDC-PERPETUAL`,`WTIOIL_USDC-PERPETUAL`,`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`QQQ_USDC-PERPETUAL`,`SPY_USDC-PERPETUAL`],majors:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`,`PAXG_USDC-PERPETUAL`,`BNB_USDC-PERPETUAL`,`DOGE_USDC-PERPETUAL`,`ADA_USDC-PERPETUAL`,`AVAX_USDC-PERPETUAL`,`SUI_USDC-PERPETUAL`,`AAVE_USDC-PERPETUAL`,`DOT_USDC-PERPETUAL`,`NEAR_USDC-PERPETUAL`,`UNI_USDC-PERPETUAL`,`ARB_USDC-PERPETUAL`,`RENDER_USDC-PERPETUAL`,`ONDO_USDC-PERPETUAL`],all:a.length?a:[`BTC_USDC-PERPETUAL`,`ETH_USDC-PERPETUAL`,`SOL_USDC-PERPETUAL`,`XRP_USDC-PERPETUAL`,`LTC_USDC-PERPETUAL`,`LINK_USDC-PERPETUAL`,`TAO_USDC-PERPETUAL`,`QNT_USDC-PERPETUAL`,`BCH_USDC-PERPETUAL`,`HYPE_USDC-PERPETUAL`,`GOLD_USDC-PERPETUAL`,`SILVER_USDC-PERPETUAL`]};for(let e of this.body.querySelectorAll(`.srv-wl-preset`))e.onclick=()=>{let t=o[e.dataset.preset||``];t&&(n=[...t],this.pushServerBot(r(!!this.srvState?.running)))};for(let e of[`#srv-tf`,`#srv-maxpos`,`#srv-corr`]){let t=this.body.querySelector(e);t&&(t.onchange=()=>{this.pushServerBot(r(!!this.srvState?.running))})}let c=this.body.querySelector(`#srv-toggle`);c&&(c.onclick=()=>{let e=!!this.srvState?.running,n=t.dryRun!==!1;(e||n||confirm(`Start 24/7 Smart Scanner with REAL Coinbase money (runs even when browser is closed)?`))&&this.pushServerBot(r(!e))})}renderWhales(){let e=this.whaleLines.length?`<button id="wh-clear" class="btn small danger">Clear Lines</button>`:``,t=``;t=this.whalesLoading?`<div class="bw-empty">Scanning top profitable Hyperliquid traders live...</div>`:this.whalesErr?`<div class="cb-msg err">${this.esc(this.whalesErr)}</div>`:this.whales.length?this.whales.map((e,t)=>{let n=e.side===`LONG`?`up`:`down`,r=e.uPnl>=0?`up`:`down`;return`<div class="wh-card">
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
    `;let i=this.body.querySelector(`#gr-lo`),o=this.body.querySelector(`#gr-hi`),s=e=>{this.lastPrice<=0||(i.value=(this.lastPrice*(1-e)).toFixed(1),o.value=(this.lastPrice*(1+e)).toFixed(1))};this.body.querySelector(`#gr-auto1`).onclick=()=>s(.01),this.body.querySelector(`#gr-auto2`).onclick=()=>s(.02),this.body.querySelector(`#gr-auto5`).onclick=()=>s(.05),this.body.querySelector(`#gr-toggle`).onclick=async()=>{if(e.running){let t=e.liveMode;e.running=!1,this.clearGridLines(),t&&!(this.autoBot.running&&this.autoBot.cfg.liveMode)&&this.browserLock(!1),this.render();return}let t=Number(i.value),n=Number(o.value),r=Math.max(3,Math.min(40,Math.round(Number(this.body.querySelector(`#gr-n`).value)||10))),s=Math.max(1,Number(this.body.querySelector(`#gr-bud`).value)||100),c=Math.max(1,Math.min(50,Math.round(Number(this.body.querySelector(`#gr-lev`).value)||10))),l=Number(this.body.querySelector(`#gr-sl`).value),u=Number.isFinite(l)?Math.max(0,l):1.5,d=this.body.querySelector(`#gr-live`).checked;if(!(n>t)){a(`Upper range must be higher than Lower range`);return}if(d){let e=this.getActiveCbProduct();if(e&&this.baseCoin(e)!==this.baseCoin(this.symbol)){alert(`Selected Coinbase product (${e}) does not match current chart (${this.symbol}). Switch product in 🔒 Trade first.`);return}if(this.autoBot.running&&this.autoBot.cfg.liveMode){alert(`Quant Auto-Trader is already trading REAL money — stop it first before starting a Live Grid Bot.`);return}if(!confirm(`Start LIVE Coinbase Grid Bot ($${s} margin @ ${c}x, ${r} levels)?`))return;let t=await this.browserLock(!0);if(!t.ok){alert(t.error||`Another bot is already trading this account with real money.`);return}this.lastLockBeatMs=Date.now()}let f=[];for(let e=0;e<=r;e++)f.push(t+(n-t)*e/r);this.gridSymbol=this.symbol,this.gridLastSide=``,this.grid={running:!0,liveMode:d,lower:t,upper:n,grids:r,budgetUsd:s,leverage:c,stopOutPct:u,levels:f,lastIdx:-1,fills:0,realizedUsd:0,lastPrice:this.lastPrice},this.drawGridLines(),a(`Grid Bot started (${d?`LIVE`:`Paper`} · ${r} levels)`),this.render()}}renderStatsTable(e,t,n){if(!t)return``;let r=n?n.filter(e=>t[e]):Object.keys(t);if(!r.length)return``;let i=r.map(e=>{let n=t[e],r=Number(n.netUsd||0),i=Number(n.avgR||0),a=r>=0?`up`:`down`,o=i>=0?`up`:`down`,s=Number(n.profitFactor||0),c=s>=99?`∞`:s.toFixed(2);return`<tr style="border-top:1px solid rgba(255,255,255,0.06)">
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
    </div>`}renderServerBacktestCard(){if(!this.srvSupported)return`<div style="padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px dashed rgba(255,255,255,0.12);font-size:11px;margin-bottom:10px" class="muted">
        &#128421; <b>30–90 Day Multi-Coin Server Backtest</b> (exact live 1h/4h HTF + funding + taker orderflow) is available when running <code>Start.bat</code> on PC. Below is the instant chart backtester:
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
        </tr>`}).join(``);a=`
        <div style="margin-top:8px;padding:7px 9px;border-radius:7px;background:${i};border:1px solid ${n}55;font-size:11px;line-height:1.4">
          <div style="color:${n};font-weight:700;margin-bottom:3px">${t?`✅ Edge Check Passed`:`⚠ Honest Check — Not Proven Yet`} <span class="muted" style="font-weight:400">(${r.days}d · ${r.timeframe} · ${(r.coins||[]).join(`, `)} · ${d})</span></div>
          <div>${this.esc(String(e.verdict||``))}</div>
          ${t?`<button id="srv-bt-apply" type="button" class="btn small primary" style="margin-top:6px">Apply Recommended Min Grade: ${this.esc(t.minGrade)}</button>`:``}
        </div>

        <div class="bt-grid" style="margin-top:8px">
          <div><span>Full (Min ${this.esc(String(e.minGradeUsed||`A`))})</span><b class="${o.netUsd>=0?`up`:`down`}">${o.netUsd>=0?`+`:``}$${Number(o.netUsd||0).toFixed(2)} (${o.trades||0})</b></div>
          <div><span>Win% / Avg R / PF</span><b>${Number(o.winRate||0).toFixed(0)}% · ${o.avgR>=0?`+`:``}${Number(o.avgR||0).toFixed(2)}R · PF ${Number(o.profitFactor||0).toFixed(2)}</b></div>
          <div><span>70% In-Sample</span><b class="${s.netUsd>=0?`up`:`down`}">${s.netUsd>=0?`+`:``}$${Number(s.netUsd||0).toFixed(2)} (${s.avgR>=0?`+`:``}${Number(s.avgR||0).toFixed(2)}R · ${s.trades||0})</b></div>
          <div><span>30% Unseen OOS</span><b class="${c.netUsd>=0?`up`:`down`}">${c.netUsd>=0?`+`:``}$${Number(c.netUsd||0).toFixed(2)} (${c.avgR>=0?`+`:``}${Number(c.avgR||0).toFixed(2)}R · ${c.trades||0})</b></div>
          <div><span>Max Drawdown</span><b class="down">-$${Number(o.maxDdUsd||0).toFixed(2)}</b></div>
          <div><span>Max Loss Streak</span><b class="down">${o.maxLossStreak||0} losses</b></div>
          ${l?`<div><span>Portfolio Sim (2-Slot)</span><b class="${l.netUsd>=0?`up`:`down`}">${l.netUsd>=0?`+`:``}$${Number(l.netUsd||0).toFixed(2)} (${l.trades||0} · PF ${Number(l.profitFactor||0).toFixed(2)})</b></div>`:``}
          ${u?`<div><span>Portfolio Unseen OOS</span><b class="${u.netUsd>=0?`up`:`down`}">${u.netUsd>=0?`+`:``}$${Number(u.netUsd||0).toFixed(2)} (PF ${Number(u.profitFactor||0).toFixed(2)} · DD -$${Number(l?.maxDdUsd||0).toFixed(1)})</b></div>`:``}
        </div>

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
        ${this.renderStatsTable(`By Regime (Min ${e.minGradeUsed||`A`})`,e.byRegime)}
        ${this.renderStatsTable(`By Coin (Min ${e.minGradeUsed||`A`})`,e.byCoin)}
        ${this.renderStatsTable(`By Exit Reason`,e.byExit)}

        ${r.skipped?.length?`<div class="muted" style="font-size:10px;margin-top:6px">Skipped: ${this.esc(r.skipped.join(`; `))}</div>`:``}
        <div class="muted" style="font-size:10px;margin-top:6px;line-height:1.35">${this.esc(String(r.note||``))}</div>
      `}else a=`<div class="muted" style="font-size:11px;margin-top:6px">Tests your exact live rules (1h/4h closed HTF filter, historical Binance funding, real taker orderflow, TRANSITION stand-down, TP1 35% skim + ATR trail + 0.06% fees/side) across <b>${this.esc(i.join(`, `))}</b>.</div>`;return`
      <div style="padding:9px 10px;border-radius:9px;background:rgba(56,189,248,0.06);border:1px solid rgba(56,189,248,0.28);margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:11.5px">
          <b>&#128421; 30–90d Server Backtest (Exact Live Rules)</b>
          <span class="muted" style="font-size:10.5px">${this.esc(i.join(`·`))}</span>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
          <select id="srv-bt-days" class="btn small" style="padding:4px 6px">
            <option value="30"${this.srvBtDays===30?` selected`:``}>30 Days</option>
            <option value="60"${this.srvBtDays===60?` selected`:``}>60 Days</option>
            <option value="90"${this.srvBtDays===90?` selected`:``}>90 Days</option>
          </select>
          <select id="srv-bt-tf" class="btn small" style="padding:4px 6px">
            <option value="5m"${this.srvBtTf===`5m`?` selected`:``}>5m</option>
            <option value="15m"${this.srvBtTf===`15m`?` selected`:``}>15m</option>
            <option value="30m"${this.srvBtTf===`30m`?` selected`:``}>30m (Smart v3)</option>
            <option value="1h"${this.srvBtTf===`1h`?` selected`:``}>1h</option>
          </select>
          <button id="srv-bt-run" type="button" class="btn primary small" style="flex:1"${t?` disabled`:``}>${t?`Running Backtest...`:`Run Multi-Coin Proof Test`}</button>
        </div>
        ${a}
      </div>`}bindServerBacktestCard(){let e=this.body?.querySelector(`#srv-bt-days`);e&&(e.onchange=()=>{this.srvBtDays=Number(e.value)||60});let t=this.body?.querySelector(`#srv-bt-tf`);t&&(t.onchange=()=>{let e=t.value;this.srvBtTf=e===`5m`||e===`15m`||e===`30m`||e===`1h`?e:`30m`});let n=this.body?.querySelector(`#srv-bt-run`);n&&(n.onclick=()=>{this.startServerBacktest()});let r=this.body?.querySelector(`#srv-bt-apply`);r&&(r.onclick=()=>{let e=this.srvBtState?.result?.summary?.recommendation?.minGrade;(e===`A+`||e===`A`||e===`B`)&&(this.autoBot.cfg.minGrade=e,e!==`A+`&&(this.autoBot.cfg.smartAuto=!1),this.lastEvalBarKey=``,this.saveBotState(),this.srvSupported&&this.pushServerBot({minGrade:e,smartAuto:this.autoBot.cfg.smartAuto}),a(`Applied Min Grade ${e}${e===`A+`?``:` (Manual Grade override enabled)`} to Auto-Trader!`))})}renderBacktest(){this.body.innerHTML=`
      <div id="srv-bt-wrap">${this.renderServerBacktestCard()}</div>
      <div class="cb-sec-badge">Instant Chart Backtester (${this.symbol} &middot; loaded bars &middot; 0.06% fees/side)</div>
      <label class="cb-field">
        <span>Strategy</span>
        <select id="bt-strat">
          <option value="quant">🔥 Quant Regime Auto (70/30 Walk-Forward + MAE/MFE)</option>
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
    `,this.bindServerBacktestCard();let e=this.body.querySelector(`#bt-clr`);e&&(e.onclick=()=>{this.clearBtMarkers(),this.render()});let t=()=>{let e=this.body.querySelector(`#bt-strat`).value,t=Math.max(10,Number(this.body.querySelector(`#bt-cap`).value)||100),n=Math.max(1,Math.min(50,Number(this.body.querySelector(`#bt-lev`).value)||10)),r=Math.max(0,Number(this.body.querySelector(`#bt-sl`).value)||0),i=Math.max(0,Number(this.body.querySelector(`#bt-tp`).value)||0),a=this.body.querySelector(`#bt-out`);if(e===`quant`){if(!this.candles||this.candles.c.length<60){a.innerHTML=`<div class="bw-empty">Need at least 60 candles loaded to run Walk-Forward backtest.</div>`;return}let e=b(this.candles,{...this.autoBot.cfg,maxLeverage:n},t);if(!e){a.innerHTML=`<div class="bw-empty">Not enough candles loaded yet.</div>`;return}this.plotBtMarkers(e);let r=e.full.netUsd>=0?`up`:`down`,i=e.full.netUsd/t*100;a.innerHTML=`
          <div class="bt-grid">
            <div><span>Net PnL</span><b class="${r}">${e.full.netUsd>=0?`+`:``}$${e.full.netUsd.toFixed(2)} (${i>=0?`+`:``}${i.toFixed(1)}%)</b></div>
            <div><span>Win Rate / PF</span><b>${e.full.winRate.toFixed(1)}% (${e.full.wins}W/${e.full.losses}L) · PF ${e.full.profitFactor.toFixed(2)}</b></div>
            <div><span>70% In-Sample</span><b class="${e.inSample.netUsd>=0?`up`:`down`}">${e.inSample.netUsd>=0?`+`:``}$${e.inSample.netUsd.toFixed(2)} (${e.inSample.trades})</b></div>
            <div><span>30% Unseen OOS</span><b class="${e.outOfSample.netUsd>=0?`up`:`down`}">${e.outOfSample.netUsd>=0?`+`:``}$${e.outOfSample.netUsd.toFixed(2)} (${e.outOfSample.trades})</b></div>
            <div><span>Avg MAE / MFE</span><b>-${e.full.avgMaePct.toFixed(2)}% / +${e.full.avgMfePct.toFixed(2)}%</b></div>
            <div><span>Max DD / Streak</span><b class="down">-${e.full.maxDdPct.toFixed(1)}% · ${e.full.maxLossStreak}L</b></div>
          </div>
          <div class="muted" style="font-size:10.5px;margin-top:6px">Plotted ${e.trades.length} trade entry/exit markers on your chart.</div>`;return}let o=this.runBacktest(e,t,n,r,i);a.innerHTML=o?`
        <div class="bt-grid">
          <div><span>Net PnL</span><b class="${o.netUsd>=0?`up`:`down`}">${o.netUsd>=0?`+`:``}$${o.netUsd.toFixed(2)} (${o.netPct>=0?`+`:``}${o.netPct.toFixed(1)}%)</b></div>
          <div><span>Win Rate</span><b>${o.winRate.toFixed(1)}% (${o.wins}W / ${o.losses}L)</b></div>
          <div><span>Profit Factor</span><b>${o.pf.toFixed(2)}</b></div>
          <div><span>Max Drawdown</span><b class="down">-${o.maxDd.toFixed(1)}%</b></div>
          <div><span>Final Equity</span><b>$${o.finalEq.toFixed(2)}</b></div>
          <div><span>Bars Tested</span><b>${o.bars}</b></div>
        </div>`:`<div class="bw-empty">Not enough candles loaded yet (need 40+ bars).</div>`};this.body.querySelector(`#bt-run`).onclick=t,t()}mergedJournalEntries(){let e=new Map;for(let t of this.srvJournalEntries)e.set(t.id,t);for(let t of this.localJournal)e.set(t.id,t);return Array.from(e.values()).sort((e,t)=>t.ts-e.ts)}renderJournal(){let e=this.mergedJournalEntries(),t=this.journalFilter===`all`?e:e.filter(e=>e.mode===this.journalFilter),n=O(t),r=e=>{let n={},r=Array.from(new Set(t.map(t=>String(t[e]||`UNKNOWN`)))).sort();for(let i of r)n[i]=O(t.filter(t=>String(t[e]||`UNKNOWN`)===i));return n},i=[{id:`all`,label:`All (${e.length})`},{id:`real`,label:`⚡ Real (${e.filter(e=>e.mode===`real`).length})`},{id:`shadow`,label:`👻 Shadow (${e.filter(e=>e.mode===`shadow`).length})`},{id:`practice`,label:`🧪 Practice (${e.filter(e=>e.mode===`practice`).length})`}].map(e=>`<button type="button" class="btn small jn-flt${this.journalFilter===e.id?` primary`:``}" data-m="${e.id}">${e.label}</button>`).join(``),a=e=>e===`real`?`<span style="color:#2ee59d">⚡</span>`:e===`shadow`?`<span style="color:#7dd3fc">👻</span>`:`<span style="color:#fbbf24">🧪</span>`,o=t.slice(0,60).map(e=>{let t=new Date((Number(e.ts)||0)*1e3),n=`${String(t.getMonth()+1).padStart(2,`0`)}/${String(t.getDate()).padStart(2,`0`)} ${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`,r=Number(e.pnlUsd)||0,i=Number(e.rMultiple)||0,o=Number(e.riskUsd)||0,s=Number(e.maePct)||0,c=Number(e.mfePct)||0,l=String(e.regime||`UNKNOWN`),u=r>=0?`up`:`down`,d=e.side===`LONG`?`up`:`down`,f=`${e.tag||l} · Entry $${A(Number(e.entry)||0)} → Exit $${A(Number(e.exit)||0)} · Risk $${o.toFixed(2)} · MAE -${s.toFixed(2)}% / MFE +${c.toFixed(2)}%`;return`<tr style="border-top:1px solid rgba(255,255,255,0.06)" title="${this.esc(f)}">
        <td style="padding:3px 3px" class="muted">${n}</td>
        <td style="padding:3px 3px">${a(String(e.mode||``))} <b class="${d}">${this.esc(String(e.coin||this.baseCoin(String(e.symbol||``))))} ${e.side===`LONG`?`L`:`S`}</b></td>
        <td style="padding:3px 3px"><b>${this.esc(String(e.grade||`?`))}</b> <span class="muted">${this.esc(l.replace(`TREND_`,``))}</span></td>
        <td style="padding:3px 3px" class="muted">${this.esc(String(e.exitReason||`Closed`))}</td>
        <td style="padding:3px 3px;text-align:right" class="${u}">${i>=0?`+`:``}${i.toFixed(2)}R</td>
        <td style="padding:3px 3px;text-align:right" class="${u}"><b>${r>=0?`+`:``}$${r.toFixed(2)}</b></td>
      </tr>`}).join(``),s=n.netUsd>=0?`up`:`down`,c=n.avgR>=0?`up`:`down`,l=n.profitFactor>=99?`∞`:n.profitFactor.toFixed(2),u=new Map;for(let e of t){let t=String(e.coin||this.baseCoin(String(e.symbol||`UNKNOWN`))).toUpperCase(),n=u.get(t)||[];n.push(e),u.set(t,n)}let d=Array.from(u.entries()).map(([e,t])=>({coin:e,stats:O(t),mae:t.reduce((e,t)=>e+(Number(t.maePct)||0),0)/Math.max(1,t.length),mfe:t.reduce((e,t)=>e+(Number(t.mfePct)||0),0)/Math.max(1,t.length)})).sort((e,t)=>t.stats.netUsd-e.stats.netUsd),f=d.filter(e=>e.stats.netUsd>0).length,p=d.filter(e=>e.stats.netUsd<0).length,m=d.length?d[0]:null,h=d.length?d[d.length-1]:null,g=Math.max(1,...d.map(e=>Math.abs(e.stats.netUsd))),_=t.filter(e=>e.side===`LONG`),v=t.filter(e=>e.side===`SHORT`),y=O(_),b=O(v),x=t.length?t.reduce((e,t)=>e+(Number(t.maePct)||0),0)/t.length:0,S=t.length?t.reduce((e,t)=>e+(Number(t.mfePct)||0),0)/t.length:0,C=d.map(({coin:e,stats:t,mae:n,mfe:r})=>{let i=t.netUsd>=0?`up`:`down`,a=Math.max(6,Math.round(Math.abs(t.netUsd)/g*100)),o=t.netUsd>=0?`#34d399`:`#f43f5e`,s=t.netUsd>0?`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(52,211,153,0.14);color:#6ee7b7;margin-left:4px">PROFIT</span>`:t.netUsd<0?`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(244,63,94,0.14);color:#fda4af;margin-left:4px">LOSS</span>`:`<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:rgba(255,255,255,0.06);color:#94a3b8;margin-left:4px">FLAT</span>`;return`<tr>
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
      <div class="bw-bar" style="flex-wrap:wrap;gap:6px;margin-bottom:8px">
        <div style="display:flex;gap:4px;flex-wrap:wrap">${i}</div>
        <div style="display:flex;gap:4px">
          ${this.srvSupported?`<button id="jn-ref" type="button" class="btn small">&#8635;</button>`:``}
          ${t.length?`<button id="jn-csv" type="button" class="btn small">CSV</button>`:``}
          ${t.length?`<button id="jn-clr" type="button" class="btn small danger">Clear</button>`:``}
        </div>
      </div>

      ${t.length?`
        <div class="jn-hero-grid">
          <div class="jn-kpi gold-kpi">
            <span>Net PnL (${n.trades} trades)</span>
            <b class="${s}">${n.netUsd>=0?`+`:``}$${n.netUsd.toFixed(2)}</b>
            <small>${n.wins}W / ${n.losses}L · PF ${l}</small>
          </div>
          <div class="jn-kpi">
            <span>Win Rate &amp; Avg R</span>
            <b class="${c}">${n.winRate.toFixed(1)}% · ${n.avgR>=0?`+`:``}${n.avgR.toFixed(2)}R</b>
            <small>Exp ${n.expectancyUsd>=0?`+`:``}$${n.expectancyUsd.toFixed(2)} / trade</small>
          </div>
          <div class="jn-kpi">
            <span>Max DD &amp; Streak</span>
            <b class="down">-$${n.maxDdUsd.toFixed(2)}</b>
            <small>Streak ${n.maxLossStreak}L · MAE -${x.toFixed(2)}% / MFE +${S.toFixed(2)}%</small>
          </div>
          <div class="jn-kpi">
            <span>Best Coin &#127942;</span>
            <b class="${m&&m.stats.netUsd>=0?`up`:`down`}">${m?`${this.esc(m.coin)} ${m.stats.netUsd>=0?`+`:``}$${m.stats.netUsd.toFixed(2)}`:`–`}</b>
            <small>${m?`${m.stats.wins}W/${m.stats.losses}L (${m.stats.winRate.toFixed(0)}%)`:`–`}</small>
          </div>
          <div class="jn-kpi">
            <span>Worst Coin &#9888;</span>
            <b class="${h&&h.stats.netUsd>=0?`up`:`down`}">${h?`${this.esc(h.coin)} ${h.stats.netUsd>=0?`+`:``}$${h.stats.netUsd.toFixed(2)}`:`–`}</b>
            <small>${h?`${h.stats.wins}W/${h.stats.losses}L (${h.stats.winRate.toFixed(0)}%)`:`–`}</small>
          </div>
          <div class="jn-kpi">
            <span>Coins in Profit</span>
            <b><span class="up">${f}</span> <span class="muted">/</span> <span class="down">${p}</span></b>
            <small>${d.length} unique coins traded</small>
          </div>
        </div>

        <div class="jn-split-strip">
          <div class="jn-side-card">
            <div><b class="up">&#9650; LONGS (${y.trades})</b> <span class="muted">${y.wins}W/${y.losses}L (${y.winRate.toFixed(0)}%)</span></div>
            <b class="${y.netUsd>=0?`up`:`down`}">${y.netUsd>=0?`+`:``}$${y.netUsd.toFixed(2)}</b>
          </div>
          <div class="jn-side-card">
            <div><b class="down">&#9660; SHORTS (${b.trades})</b> <span class="muted">${b.wins}W/${b.losses}L (${b.winRate.toFixed(0)}%)</span></div>
            <b class="${b.netUsd>=0?`up`:`down`}">${b.netUsd>=0?`+`:``}$${b.netUsd.toFixed(2)}</b>
          </div>
        </div>

        <div class="lux-card" style="margin-bottom:9px">
          <div class="lux-card-head">
            <b>Per-Coin Auto-Trade Performance</b>
            <span class="muted" style="font-size:10.5px"><span class="up">${f} Profit</span> · <span class="down">${p} Loss</span></span>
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
              <tbody>${C}</tbody>
            </table>
          </div>
        </div>

        ${this.renderStatsTable(`Performance By Grade`,r(`grade`),[`A+`,`A`,`B`,`SKIP`])}
        ${this.renderStatsTable(`Performance By Regime`,r(`regime`))}

        <div style="margin-top:10px">
          <div style="font-size:10.5px;font-weight:700;color:var(--gold);margin-bottom:4px">Recent Closed Auto-Trades (hover for Entry/Exit &amp; MAE/MFE)</div>
          <div style="max-height:220px;overflow-y:auto;border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:3px 5px">
            <table style="width:100%;border-collapse:collapse;font-size:10.5px">
              <thead><tr class="muted" style="text-align:left">
                <th style="padding:2px 3px">Time</th>
                <th style="padding:2px 3px">Trade</th>
                <th style="padding:2px 3px">Setup</th>
                <th style="padding:2px 3px">Exit</th>
                <th style="padding:2px 3px;text-align:right">R</th>
                <th style="padding:2px 3px;text-align:right">PnL</th>
              </tr></thead>
              <tbody>${o}</tbody>
            </table>
          </div>
        </div>
      `:`
        <div class="bw-empty" style="padding:20px 12px">
          No closed ${this.journalFilter===`all`?``:`${this.journalFilter} `}bot trades recorded yet.<br/>
          <span class="muted" style="font-size:11px">Every closed Shadow, Practice, and Real Auto-Trader trade is automatically logged here with Per-Coin PnL, Long vs Short stats, Grade, Regime, R-Multiple, and Expectancy.</span>
        </div>
      `}
    `;for(let e of this.body.querySelectorAll(`.jn-flt`))e.onclick=()=>{this.journalFilter=e.dataset.m,this.render()};let w=this.body.querySelector(`#jn-ref`);w&&(w.onclick=()=>{this.fetchServerJournal()});let T=this.body.querySelector(`#jn-csv`);T&&(T.onclick=()=>{let e=t.map(e=>[new Date(e.ts*1e3).toISOString(),e.mode,e.coin,e.side,e.grade,e.score,e.regime,`"${String(e.tag||``).replace(/"/g,`""`)}"`,e.entry,e.exit,e.exitReason,e.riskUsd,e.pnlUsd,e.rMultiple,e.maePct,e.mfePct].join(`,`)),n=new Blob([[`time,mode,coin,side,grade,score,regime,tag,entry,exit,exitReason,riskUsd,pnlUsd,rMultiple,maePct,mfePct`,...e].join(`
`)],{type:`text/csv;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`jonnys-chart-journal-${k()}.csv`,i.click(),window.setTimeout(()=>URL.revokeObjectURL(r),5e3)});let E=this.body.querySelector(`#jn-clr`);E&&(E.onclick=async()=>{let e=this.journalFilter===`all`?`ALL`:this.journalFilter.toUpperCase();if(confirm(`Clear ${e} Trade Journal entries? This cannot be undone.`)){if(this.localJournal=this.journalFilter===`all`?[]:this.localJournal.filter(e=>e.mode!==this.journalFilter),this.saveLocalJournal(),this.srvSupported)try{let e=await this.pcFetch(`/api/cb/journal/clear`,`POST`,{mode:this.journalFilter===`all`?``:this.journalFilter});if(e.ok){let t=e.data;this.srvJournalEntries=Array.isArray(t?.entries)?t.entries:[]}}catch{}this.render()}})}};export{j as BotsWhalesModal};