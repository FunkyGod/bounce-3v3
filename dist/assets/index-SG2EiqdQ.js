(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();class Vu{constructor(){this.keys=new Set,this.events=[],this.joy={x:0,y:0,active:!1,id:null},this.touchSprint=!1,this.isTouch=!1,this.enabled=!0,this.onAnyKey=null,this.onPause=null,this._resetVisuals=null,this._onKeyDown=t=>{const e=t.code;this._isGameKey(e)&&t.preventDefault(),this.onAnyKey&&this.onAnyKey(),!t.repeat&&(this.keys.add(e),this.enabled&&(e==="Space"||e==="KeyJ"?this.events.push({type:"shootDown",t:t.timeStamp}):e==="KeyK"||e==="KeyE"?this.events.push({type:"passDown",t:t.timeStamp}):e==="KeyF"?this.events.push({type:"switchDown",t:t.timeStamp}):e==="ShiftLeft"||e==="ShiftRight"?this.events.push({type:"sprintDown",t:t.timeStamp}):(e==="Escape"||e==="KeyP")&&(this.onPause?this.onPause():this.events.push({type:"pause"}))))},this._onKeyUp=t=>{const e=t.code;if(this.keys.delete(e),!!this.enabled)if(e==="Space"||e==="KeyJ"){const n=e==="Space"?"KeyJ":"Space";this.keys.has(n)||this.events.push({type:"shootUp",t:t.timeStamp})}else(e==="ShiftLeft"||e==="ShiftRight")&&this.events.push({type:"sprintUp",t:t.timeStamp})},window.addEventListener("keydown",this._onKeyDown,{passive:!1}),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",()=>{this.clearTransient()})}_isGameKey(t){return["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","KeyJ","KeyK","KeyE","KeyF","ShiftLeft","ShiftRight"].includes(t)}attachTouch({joystick:t,knob:e,shootBtn:n,passBtn:i,sprintBtn:s,isTouchDevice:o=!1}){this.isTouch=!!o;const a=()=>Math.min(t.clientWidth*.34,46);let l=null;const c=(x,M)=>{e.style.transform=`translate(${x}px, ${M}px)`},h=x=>{if(this.joy.id!==x.pointerId)return;const M=a();let y=x.clientX-l.cx,L=x.clientY-l.cy;const E=Math.hypot(y,L);E>M&&(y=y/E*M,L=L/E*M),c(y,L),this.joy.x=y/M,this.joy.y=-L/M},u=x=>{this.joy.id===x.pointerId&&(this.joy.id=null,this.joy.active=!1,this.joy.x=0,this.joy.y=0,c(0,0))};t.addEventListener("pointerdown",x=>{x.preventDefault(),this.onAnyKey&&this.onAnyKey();const M=t.getBoundingClientRect();l={cx:M.left+M.width/2,cy:M.top+M.height/2},this.joy.id=x.pointerId,this.joy.active=!0;try{t.setPointerCapture(x.pointerId)}catch{}h(x)}),t.addEventListener("pointermove",h),t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),t.addEventListener("lostpointercapture",u);const f=[],d=(x,M,y)=>{let L=!1;f.push(()=>{L=!1,x.classList.remove("pressed")}),x.addEventListener("pointerdown",A=>{A.preventDefault(),this.onAnyKey&&this.onAnyKey(),L=!0,x.classList.add("pressed");try{x.setPointerCapture(A.pointerId)}catch{}M&&this.enabled&&this.events.push({type:M,t:A.timeStamp})});const E=A=>{var R;L&&(L=!1,x.classList.remove("pressed"),y&&this.enabled&&this.events.push({type:y,t:A.timeStamp}),(R=A.preventDefault)==null||R.call(A))};x.addEventListener("pointerup",E),x.addEventListener("pointercancel",E),x.addEventListener("lostpointercapture",E)};d(n,"shootDown","shootUp"),d(i,"passDown",null);let m=!1;const _=x=>{x.preventDefault(),this.onAnyKey&&this.onAnyKey(),m||(m=!0,g())},g=()=>{this.touchSprint=!0,s.classList.add("pressed")},p=x=>{var M;m&&(m=!1,this.touchSprint=!1,s.classList.remove("pressed"),(M=x.preventDefault)==null||M.call(x))};f.push(()=>{m=!1,s.classList.remove("pressed")}),this._resetVisuals=()=>{c(0,0);for(const x of f)x()},s.addEventListener("pointerdown",_),s.addEventListener("pointerup",p),s.addEventListener("pointercancel",p),s.addEventListener("lostpointercapture",p)}consumeEvents(){const t=this.events;return this.events=[],t}clearEvents(){this.events=[],this.joy.x=0,this.joy.y=0}clearTransient(){this.events=[],this.keys.clear(),this.joy.active=!1,this.joy.id=null,this.joy.x=0,this.joy.y=0,this.touchSprint=!1,this._resetVisuals&&this._resetVisuals()}getMove(){let t=0,e=0;this.joy.active&&(t=this.joy.x,e=this.joy.y),(!this.joy.active||Math.hypot(t,e)<.12)&&((this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1));const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}isSprinting(){return this.touchSprint||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}}class Gu{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.crowdGain=null,this.crowdFilter=null,this.noiseBuf=null,this.hype=0,this.musicGain=null,this._musicTimer=null,this._musicActive=!1,this._musicMuted=!1,this._step=0,this._bar=0,this._nextNoteTime=0,this._bpm=90,this._energy=.1,this._resumeHype=.3,this._pausedByHype=!1,this._musicStats={steps:0,nodes:0,bars:0}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx&&this.ctx.state==="running"&&this._applyMusicLevel()}init(){if(this.ctx){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);let s=0;for(let o=0;o<e;o++){const a=Math.random()*2-1;s=(s+.035*a)/1.035,i[o]=a*.45+s*3.2}this.noiseBuf=n,this.startCrowd(),this.hype<=.02&&(this.hype=.1),this._initMusic()}catch(t){console.warn("音频初始化失败",t)}}setMuted(t){this.muted=!!t,this._musicMuted=this.muted,this.master&&(this.master.gain.value=this.muted?0:.85),this.ctx&&this.musicGain&&(this.muted?(this._musicActive=!1,this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime),this.musicGain.gain.setTargetAtTime(0,this.ctx.currentTime,.04)):this._applyMusicLevel())}startCrowd(){if(!this.ctx||this.crowdGain)return;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=720,e.Q.value=.4;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=120;const i=this.ctx.createGain();i.gain.value=.07,t.connect(e).connect(n).connect(i).connect(this.master),t.start(),this.crowdGain=i,this.crowdFilter=e}setHype(t){const e=Math.max(0,Number.isFinite(t)?t:0);if(this.hype=e,e>.02?(this._resumeHype=e,this._pausedByHype=!1):this._pausedByHype=!0,this.ctx&&this.crowdGain){const n=this.ctx.currentTime,i=.055+Math.min(e,1)*.14;this.crowdGain.gain.setTargetAtTime(i,n,.25),this.crowdFilter.frequency.setTargetAtTime(650+e*900,n,.3)}this._applyMusicLevel()}_levelFor(t){return t<=.02?0:t<=.18?.11:t<=.55?.14:.16}_targetBpmFor(t){return t<=.18?90:t<=.55?104:t<=.8?118:128}_energyFor(t){return t<=.02?0:t<=.18?.12:t<=.55?.45:t<=.8?.72:.95}wake(){if(!this._musicMuted&&this.hype<=.02){if(this.hype=this._resumeHype>.02?this._resumeHype:.3,this._pausedByHype=!1,this.ctx&&this.crowdGain){const t=this.ctx.currentTime;this.crowdGain.gain.setTargetAtTime(.055+Math.min(this.hype,1)*.14,t,.25),this.crowdFilter.frequency.setTargetAtTime(650+this.hype*900,t,.3)}this._applyMusicLevel()}}_initMusic(){!this.ctx||this.musicGain||(this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this._musicTimer=setInterval(()=>this._musicTick(),25),this._nextNoteTime=0,this._step=0,this._bar=0,this._bpm=this._targetBpmFor(this.hype),this._energy=this._energyFor(this.hype),this._musicActive=!1,this._musicMuted=this.muted,this._applyMusicLevel(!0))}_applyMusicLevel(t=!1){if(!this.ctx||!this.musicGain)return;const e=this.ctx.currentTime,n=this._musicMuted?0:this._levelFor(this.hype),i=this.musicGain.gain;if(n<=.001){(this._musicActive||t)&&(this._musicActive=!1,i.cancelScheduledValues(e),i.setTargetAtTime(0,e,.16));return}const s=this._musicActive;this._musicActive=!0,i.cancelScheduledValues(e),i.setTargetAtTime(n,e,.2),(!s||t)&&(this._nextNoteTime=e+.06,this._step=0,this._bar=0,this._bpm=this._targetBpmFor(this.hype),this._energy=this._energyFor(this.hype))}_musicTick(){const t=this.ctx;if(!t||t.state!=="running"||!this.musicGain||!this._musicActive||this._musicMuted)return;const e=t.currentTime,n=.2;(this._nextNoteTime<e-.25||this._nextNoteTime===0)&&(this._nextNoteTime=e+.05,this._step=0);const i=this._energyFor(this.hype);this._energy+=(i-this._energy)*.1;let s=0;for(;this._nextNoteTime<e+n&&s++<8;)if(this._scheduleStep(this._step,this._nextNoteTime),this._nextNoteTime+=60/this._bpm/4,this._step===15){this._step=0,this._bar++,this._musicStats.bars++;const a=this._targetBpmFor(this.hype)-this._bpm;Math.abs(a)>.5&&(this._bpm+=Math.sign(a)*Math.min(Math.abs(a),14))}else this._step++}_scheduleStep(t,e){const n=this._energy,i=this._bar%4;this._musicStats.steps++;const s=this.musicGain;t===0&&this._mKick(e,.95,s),t===6&&this._mKick(e,.78,s),n>.4&&t===10&&this._mKick(e,.62,s),n>.75&&t===14&&this._mKick(e,.55,s),(t===4||t===12)&&this._mSnare(e,.5+.1*n,n>.7?.32:0,s),n>.6&&t===15&&this._mSnare(e,.16,0,s),t%2===0?this._mHat(e,!1,.15+.07*n,s):n>.35&&this._mHat(e,!1,.06+.06*n,s),n>.65&&(t===7||t===15)&&this._mHat(e,!0,.15,s);const a=[55,87.31,65.41,49][i];if({0:1,3:1,6:1,8:1,11:1,14:1}[t]){const h=(t===6||t===14)&&n>.4;this._mBass(e,h?a*2:a,.2,.3+.08*n,s)}const c=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]];if(n>.28&&(t===2||t===10)){const h=c[i];for(let u=0;u<h.length;u++)this._mPluck(e,h[u],.24,.05+.025*n,s,"triangle")}if(n>.6&&(t===5||t===13)){const h=c[i];this._mPluck(e,h[1],.16,.045,s,"triangle"),this._mPluck(e,h[2],.16,.045,s,"triangle")}if(n>.8&&(t===1||t===9)){const h=[659.25,523.25,587.33,783.99];this._mPluck(e,h[i],.14,.05,s,"square")}}_mKick(t,e,n){const i=this.ctx,s=i.createOscillator(),o=i.createGain();s.type="sine",s.frequency.setValueAtTime(150,t),s.frequency.exponentialRampToValueAtTime(45,t+.12),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(e,t+.005),o.gain.exponentialRampToValueAtTime(1e-4,t+.22),s.connect(o).connect(n),s.start(t),s.stop(t+.25),this._musicStats.nodes+=2}_mSnare(t,e,n,i){const s=this.ctx,o=s.createBufferSource();o.buffer=this.noiseBuf;const a=s.createBiquadFilter();a.type="bandpass",a.frequency.value=1800,a.Q.value=.9;const l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(Math.max(e,.001),t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+.13),o.connect(a).connect(l).connect(i),o.start(t,0),o.stop(t+.15);const c=s.createOscillator(),h=s.createGain();if(c.type="triangle",c.frequency.setValueAtTime(195,t),c.frequency.exponentialRampToValueAtTime(120,t+.08),h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(e*.5,t+.004),h.gain.exponentialRampToValueAtTime(1e-4,t+.1),c.connect(h).connect(i),c.start(t),c.stop(t+.12),this._musicStats.nodes+=5,n>.01)for(let u=0;u<3;u++){const f=t+u*.012,d=s.createBufferSource();d.buffer=this.noiseBuf;const m=s.createBiquadFilter();m.type="bandpass",m.frequency.value=1100,m.Q.value=1.4;const _=s.createGain();_.gain.setValueAtTime(1e-4,f),_.gain.exponentialRampToValueAtTime(n,f+.003),_.gain.exponentialRampToValueAtTime(1e-4,f+.07),d.connect(m).connect(_).connect(i),d.start(f,.1),d.stop(f+.09),this._musicStats.nodes+=4}}_mHat(t,e,n,i){const s=this.ctx,o=s.createBufferSource();o.buffer=this.noiseBuf;const a=s.createBiquadFilter();a.type="highpass",a.frequency.value=7200;const l=s.createGain(),c=e?.16:.035;l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(Math.max(n,.001),t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+c),o.connect(a).connect(l).connect(i),o.start(t,.3),o.stop(t+c+.02),this._musicStats.nodes+=4}_mBass(t,e,n,i,s){const o=this.ctx,a=o.createOscillator(),l=o.createBiquadFilter(),c=o.createGain();a.type="sawtooth",a.frequency.setValueAtTime(e,t),l.type="lowpass",l.Q.value=1.6,l.frequency.setValueAtTime(620,t),l.frequency.exponentialRampToValueAtTime(220,t+n),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(Math.max(i,.001),t+.012),c.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(l).connect(c).connect(s),a.start(t),a.stop(t+n+.03),this._musicStats.nodes+=4}_mPluck(t,e,n,i,s,o="triangle"){const a=this.ctx,l=a.createOscillator(),c=a.createBiquadFilter(),h=a.createGain();l.type=o,l.frequency.setValueAtTime(e,t),c.type="lowpass",c.frequency.value=2400,h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(Math.max(i,.001),t+.008),h.gain.exponentialRampToValueAtTime(1e-4,t+n),l.connect(c).connect(h).connect(s),l.start(t),l.stop(t+n+.03),this._musicStats.nodes+=4}getMusicDebug(){return{ctxState:this.ctx?this.ctx.state:"none",active:this._musicActive,muted:this._musicMuted,hype:this.hype,bpm:Math.round(this._bpm*10)/10,energy:Math.round(this._energy*100)/100,step:this._step,bar:this._bar,gain:this.musicGain?Math.round(this.musicGain.gain.value*1e3)/1e3:0,master:this.master?this.master.gain.value:0,...this._musicStats}}_tone({type:t="sine",freq:e=440,freqEnd:n=null,dur:i=.15,gain:s=.3,delay:o=0,curve:a="exp"}){if(!this.ctx)return;const l=this.ctx.currentTime+o,c=this.ctx.createOscillator();c.type=t,c.frequency.setValueAtTime(e,l),n&&(a==="exp"?c.frequency.exponentialRampToValueAtTime(Math.max(n,1),l+i):c.frequency.linearRampToValueAtTime(n,l+i));const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.master),c.start(l),c.stop(l+i+.03)}_noise({dur:t=.2,gain:e=.25,type:n="bandpass",freq:i=1e3,freqEnd:s=null,q:o=1,delay:a=0}){if(!this.ctx)return;const l=this.ctx.currentTime+a,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=n,h.Q.value=o,h.frequency.setValueAtTime(i,l),s&&h.frequency.exponentialRampToValueAtTime(Math.max(s,20),l+t);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(Math.max(e,2e-4),l+.012),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(u).connect(this.master),c.start(l),c.stop(l+t+.03)}bounce(t=.6){this.wake();const e=Math.min(Math.max(t,.15),1);this._tone({type:"sine",freq:120,freqEnd:52,dur:.11,gain:.36*e}),this._noise({dur:.045,gain:.14*e,type:"lowpass",freq:900,q:.5})}rim(t=.7){this.wake();const e=Math.min(Math.max(t,.2),1);this._tone({type:"triangle",freq:520,freqEnd:430,dur:.16,gain:.2*e}),this._tone({type:"square",freq:1040,freqEnd:900,dur:.09,gain:.05*e}),this._noise({dur:.08,gain:.16*e,type:"bandpass",freq:2800,q:2})}backboard(t=.7){this.wake(),this._tone({type:"triangle",freq:190,freqEnd:90,dur:.14,gain:.32*t}),this._noise({dur:.06,gain:.14*t,type:"bandpass",freq:600,q:1})}swish(){this.wake(),this._noise({dur:.32,gain:.32,type:"bandpass",freq:2600,freqEnd:700,q:.9}),this._noise({dur:.18,gain:.12,type:"highpass",freq:3500,q:.5,delay:.02}),this.roar(.55),this.chime()}chime(){this._tone({type:"sine",freq:880,dur:.22,gain:.1}),this._tone({type:"sine",freq:1318,dur:.28,gain:.09,delay:.07})}roar(t=.8){this.wake(),this._noise({dur:1.3,gain:.3*t,type:"bandpass",freq:750,freqEnd:480,q:.35}),this._noise({dur:.8,gain:.16*t,type:"highpass",freq:1800,q:.4,delay:.05})}whistle(){this.wake(),this._tone({type:"sine",freq:2350,freqEnd:2500,dur:.14,gain:.16}),this._tone({type:"sine",freq:2320,freqEnd:2450,dur:.32,gain:.16,delay:.17}),this._noise({dur:.1,gain:.04,type:"highpass",freq:3e3,q:.5})}buzzer(){this.wake(),this._tone({type:"sawtooth",freq:175,dur:1,gain:.22,curve:"linear"}),this._tone({type:"square",freq:178,dur:1,gain:.1,curve:"linear"})}steal(){this.wake(),this._noise({dur:.12,gain:.22,type:"highpass",freq:1600,q:.6}),this._tone({type:"square",freq:240,freqEnd:120,dur:.12,gain:.08})}dunk(){this.wake(),this._tone({type:"sine",freq:95,freqEnd:42,dur:.3,gain:.55}),this._tone({type:"triangle",freq:400,freqEnd:300,dur:.2,gain:.16}),this._noise({dur:.22,gain:.28,type:"bandpass",freq:2200,freqEnd:500,q:.8}),this.roar(1)}catchBall(){this.wake(),this._tone({type:"sine",freq:150,freqEnd:80,dur:.07,gain:.22}),this._noise({dur:.03,gain:.08,type:"lowpass",freq:1200,q:.5})}chargeTick(){this.wake(),this._tone({type:"triangle",freq:660,dur:.05,gain:.06})}release(t=.6){this.wake(),this._noise({dur:.1,gain:.13*t,type:"bandpass",freq:1500,freqEnd:2600,q:1})}uiClick(){this._tone({type:"triangle",freq:660,freqEnd:880,dur:.08,gain:.14})}buzzerShort(){this._tone({type:"square",freq:210,dur:.35,gain:.16,curve:"linear"})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ya="170",Wu=0,Ll=1,Xu=2,Ch=1,qu=2,Pn=3,Nn=0,Ge=1,Re=2,Jn=0,pi=1,Os=2,Il=3,Dl=4,Yu=5,fi=100,Ku=101,ju=102,$u=103,Zu=104,Ju=200,Qu=201,tf=202,ef=203,ta=204,ea=205,nf=206,sf=207,rf=208,of=209,af=210,lf=211,cf=212,hf=213,uf=214,na=0,ia=1,sa=2,Ki=3,ra=4,oa=5,aa=6,la=7,Ka=0,ff=1,df=2,Qn=0,pf=1,mf=2,gf=3,Ph=4,_f=5,xf=6,vf=7,Ul="attached",yf="detached",Lh=300,ji=301,$i=302,ca=303,ha=304,Vr=306,Zi=1e3,$n=1001,Fr=1002,Pe=1003,Ih=1004,Es=1005,Ye=1006,Cr=1007,In=1008,On=1009,Dh=1010,Uh=1011,Fs=1012,ja=1013,mi=1014,un=1015,Ws=1016,$a=1017,Za=1018,Ji=1020,Nh=35902,Oh=1021,Fh=1022,en=1023,Bh=1024,kh=1025,Xi=1026,Qi=1027,Gr=1028,Ja=1029,zh=1030,Qa=1031,tl=1033,Pr=33776,Lr=33777,Ir=33778,Dr=33779,ua=35840,fa=35841,da=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37808,va=37809,ya=37810,Ma=37811,Sa=37812,ba=37813,Ta=37814,wa=37815,Ea=37816,Aa=37817,Ra=37818,Ca=37819,Pa=37820,La=37821,Ur=36492,Ia=36494,Da=36495,Hh=36283,Ua=36284,Na=36285,Oa=36286,Bs=2300,ks=2301,$r=2302,Nl=2400,Ol=2401,Fl=2402,Mf=2500,Sf=0,Vh=1,Fa=2,bf=3200,Tf=3201,Wr=0,wf=1,jn="",Me="srgb",He="srgb-linear",Xr="linear",ie="srgb",xi=7680,Bl=519,Ef=512,Af=513,Rf=514,Gh=515,Cf=516,Pf=517,Lf=518,If=519,Br=35044,Ba=35048,kl="300 es",Dn=2e3,kr=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const Ps=Math.PI/180,ts=180/Math.PI;function dn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[r&255]+Ie[r>>8&255]+Ie[r>>16&255]+Ie[r>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function be(r,t,e){return Math.max(t,Math.min(e,r))}function el(r,t){return(r%t+t)%t}function Df(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Uf(r,t,e){return r!==t?(e-r)/(t-r):0}function Ls(r,t,e){return(1-e)*r+e*t}function Nf(r,t,e,n){return Ls(r,t,1-Math.exp(-e*n))}function Of(r,t=1){return t-Math.abs(el(r,t*2)-t)}function Ff(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Bf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function kf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function zf(r,t){return r+Math.random()*(t-r)}function Hf(r){return r*(.5-Math.random())}function Vf(r){r!==void 0&&(zl=r);let t=zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gf(r){return r*Ps}function Wf(r){return r*ts}function Xf(r){return(r&r-1)===0&&r!==0}function qf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Yf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Kf(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const ka={DEG2RAD:Ps,RAD2DEG:ts,generateUUID:dn,clamp:be,euclideanModulo:el,mapLinear:Df,inverseLerp:Uf,lerp:Ls,damp:Nf,pingpong:Of,smoothstep:Ff,smootherstep:Bf,randInt:kf,randFloat:zf,randFloatSpread:Hf,seededRandom:Vf,degToRad:Gf,radToDeg:Wf,isPowerOfTwo:Xf,ceilPowerOfTwo:qf,floorPowerOfTwo:Yf,setQuaternionFromProperEuler:Kf,normalize:ee,denormalize:hn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,s,o,a,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],x=i[1],M=i[4],y=i[7],L=i[2],E=i[5],A=i[8];return s[0]=o*_+a*x+l*L,s[3]=o*g+a*M+l*E,s[6]=o*p+a*y+l*A,s[1]=c*_+h*x+u*L,s[4]=c*g+h*M+u*E,s[7]=c*p+h*y+u*A,s[2]=f*_+d*x+m*L,s[5]=f*g+d*M+m*E,s[8]=f*p+d*y+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zr.makeScale(t,e)),this}rotate(t){return this.premultiply(Zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zr=new Ft;function Wh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function jf(){const r=zs("canvas");return r.style.display="block",r}const Hl={};function As(r){r in Hl||(Hl[r]=!0,console.warn(r))}function $f(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Zf(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jf(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wt={enabled:!0,workingColorSpace:He,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(r.r=Un(r.r),r.g=Un(r.g),r.b=Un(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jn?Xr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Un(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Vl=[.64,.33,.3,.6,.15,.06],Gl=[.2126,.7152,.0722],Wl=[.3127,.329],Xl=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[He]:{primaries:Vl,whitePoint:Wl,transfer:Xr,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Gl,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:Vl,whitePoint:Wl,transfer:ie,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Gl,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});let vi;class Qf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=zs("canvas")),vi.width=t.width,vi.height=t.height;const n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Un(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class Xh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Jr(i[o].image)):s.push(Jr(i[o]))}else s=Jr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Jr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Qf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ed=0;class Te extends os{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=$n,i=$n,s=Ye,o=In,a=en,l=On,c=Te.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=dn(),this.name="",this.source=new Xh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Lh;Te.DEFAULT_ANISOTROPY=1;class jt{constructor(t=0,e=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(d+1)/2,L=(p+1)/2,E=(h+f)/4,A=(u+_)/4,R=(m+g)/4;return M>y&&M>L?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=A/n):y>L?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=R/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=A/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nd extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Te(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Xh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qh extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],m=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const L=Math.sqrt(M),E=Math.atan2(L,p*x);g=Math.sin(g*E)/L,a=Math.sin(a*E)/L}const y=a*x;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+_*y,g===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qr.copy(this).projectOnVector(t),this.sub(Qr)}reflect(t){return this.sub(Qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new C,Yl=new xn;class pn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(s,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Zs.subVectors(this.max,ds),yi.subVectors(t.a,ds),Mi.subVectors(t.b,ds),Si.subVectors(t.c,ds),Hn.subVectors(Mi,yi),Vn.subVectors(Si,Mi),ni.subVectors(yi,Si);let e=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ni.z,ni.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ni.z,0,-ni.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ni.y,ni.x,0];return!to(e,yi,Mi,Si,Zs)||(e=[1,0,0,0,1,0,0,0,1],!to(e,yi,Mi,Si,Zs))?!1:(Js.crossVectors(Hn,Vn),e=[Js.x,Js.y,Js.z],to(e,yi,Mi,Si,Zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Tn=[new C,new C,new C,new C,new C,new C,new C,new C],rn=new C,$s=new pn,yi=new C,Mi=new C,Si=new C,Hn=new C,Vn=new C,ni=new C,ds=new C,Zs=new C,Js=new C,ii=new C;function to(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ii.fromArray(r,s);const a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=t.dot(ii),c=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const sd=new pn,ps=new C,eo=new C;class vn{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(eo)),this.expandByPoint(ps.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new C,no=new C,Qs=new C,Gn=new C,io=new C,tr=new C,so=new C;class qr{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){no.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(no);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=Gn.dot(this.direction),l=-Gn.dot(Qs),c=Gn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(no).addScaledVector(Qs,f),d}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),i=wn.dot(wn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,i,s){io.subVectors(e,t),tr.subVectors(n,t),so.crossVectors(io,tr);let o=this.direction.dot(so),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);const l=a*this.direction.dot(tr.crossVectors(Gn,tr));if(l<0)return null;const c=a*this.direction.dot(io.cross(Gn));if(c<0||l+c>o)return null;const h=-a*Gn.dot(so);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,m,_,g){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,_,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/bi.setFromMatrixColumn(t,0).length(),s=1/bi.setFromMatrixColumn(t,1).length(),o=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,od)}lookAt(t,e,n){const i=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Wn.crossVectors(n,Xe),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Wn.crossVectors(n,Xe)),Wn.normalize(),er.crossVectors(Xe,Wn),i[0]=Wn.x,i[4]=er.x,i[8]=Xe.x,i[1]=Wn.y,i[5]=er.y,i[9]=Xe.y,i[2]=Wn.z,i[6]=er.z,i[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],M=n[7],y=n[11],L=n[15],E=i[0],A=i[4],R=i[8],b=i[12],S=i[1],P=i[5],N=i[9],B=i[13],I=i[2],H=i[6],z=i[10],J=i[14],W=i[3],it=i[7],rt=i[11],_t=i[15];return s[0]=o*E+a*S+l*I+c*W,s[4]=o*A+a*P+l*H+c*it,s[8]=o*R+a*N+l*z+c*rt,s[12]=o*b+a*B+l*J+c*_t,s[1]=h*E+u*S+f*I+d*W,s[5]=h*A+u*P+f*H+d*it,s[9]=h*R+u*N+f*z+d*rt,s[13]=h*b+u*B+f*J+d*_t,s[2]=m*E+_*S+g*I+p*W,s[6]=m*A+_*P+g*H+p*it,s[10]=m*R+_*N+g*z+p*rt,s[14]=m*b+_*B+g*J+p*_t,s[3]=x*E+M*S+y*I+L*W,s[7]=x*A+M*P+y*H+L*it,s[11]=x*R+M*N+y*z+L*rt,s[15]=x*b+M*B+y*J+L*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=u*g*c-_*f*c+_*l*d-a*g*d-u*l*p+a*f*p,M=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,y=h*_*c-m*u*c+m*a*d-o*_*d-h*a*p+o*u*p,L=m*u*l-h*_*l-m*a*f+o*_*f+h*a*g-o*u*g,E=e*x+n*M+i*y+s*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=x*A,t[1]=(_*f*s-u*g*s-_*i*d+n*g*d+u*i*p-n*f*p)*A,t[2]=(a*g*s-_*l*s+_*i*c-n*g*c-a*i*p+n*l*p)*A,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*A,t[4]=M*A,t[5]=(h*g*s-m*f*s+m*i*d-e*g*d-h*i*p+e*f*p)*A,t[6]=(m*l*s-o*g*s-m*i*c+e*g*c+o*i*p-e*l*p)*A,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*A,t[8]=y*A,t[9]=(m*u*s-h*_*s-m*n*d+e*_*d+h*n*p-e*u*p)*A,t[10]=(o*_*s-m*a*s+m*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=L*A,t[13]=(h*_*i-m*u*i+m*n*f-e*_*f-h*n*g+e*u*g)*A,t[14]=(m*a*i-o*_*i-m*n*l+e*_*l+o*n*g-e*a*g)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,_=o*h,g=o*u,p=a*u,x=l*c,M=l*h,y=l*u,L=n.x,E=n.y,A=n.z;return i[0]=(1-(_+p))*L,i[1]=(d+y)*L,i[2]=(m-M)*L,i[3]=0,i[4]=(d-y)*E,i[5]=(1-(f+p))*E,i[6]=(g+x)*E,i[7]=0,i[8]=(m+M)*A,i[9]=(g-x)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=bi.set(i[0],i[1],i[2]).length();const o=bi.set(i[4],i[5],i[6]).length(),a=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const c=1/s,h=1/o,u=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Dn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(a===Dn)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===kr)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Dn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let m,_;if(a===Dn)m=(o+s)*u,_=-2*u;else if(a===kr)m=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new C,on=new It,rd=new C(0,0,0),od=new C(1,1,1),Wn=new C,er=new C,Xe=new C,Kl=new It,jl=new xn;class je{constructor(t=0,e=0,n=0,i=je.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jl.setFromEuler(this),this.setFromQuaternion(jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}je.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const $l=new C,Ti=new xn,En=new It,nr=new C,ms=new C,ld=new C,cd=new xn,Zl=new C(1,0,0),Jl=new C(0,1,0),Ql=new C(0,0,1),tc={type:"added"},hd={type:"removed"},wi={type:"childadded",child:null},ro={type:"childremoved",child:null};class de extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new C,e=new je,n=new xn,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new Ft}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis(Jl,t)}rotateZ(t){return this.rotateOnAxis(Ql,t)}translateOnAxis(t,e){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis(Jl,t)}translateZ(t){return this.translateOnAxis(Ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ms,nr,this.up):En.lookAt(nr,ms,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Ti.setFromRotationMatrix(En),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tc),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tc),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}de.DEFAULT_UP=new C(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new C,An=new C,oo=new C,Rn=new C,Ei=new C,Ai=new C,ec=new C,ao=new C,lo=new C,co=new C,ho=new jt,uo=new jt,fo=new jt;class tn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),an.subVectors(t,e),i.cross(an);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){an.subVectors(i,e),An.subVectors(n,e),oo.subVectors(t,e);const o=an.dot(an),a=an.dot(An),l=an.dot(oo),c=An.dot(An),h=An.dot(oo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ho,s.x),o.addScaledVector(uo,s.y),o.addScaledVector(fo,s.z),o}static isFrontFacing(t,e,n,i){return an.subVectors(n,e),An.subVectors(t,e),an.cross(An).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),An.subVectors(this.a,this.b),an.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ei.subVectors(i,n),Ai.subVectors(s,n),ao.subVectors(t,n);const l=Ei.dot(ao),c=Ai.dot(ao);if(l<=0&&c<=0)return e.copy(n);lo.subVectors(t,i);const h=Ei.dot(lo),u=Ai.dot(lo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ei,o);co.subVectors(t,s);const d=Ei.dot(co),m=Ai.dot(co);if(m>=0&&d<=m)return e.copy(s);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ai,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ec.subVectors(s,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(ec,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Ei,o).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function po(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=el(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=po(o,s,t+1/3),this.g=po(o,s,t),this.b=po(o,s,t-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Wt.fromWorkingColorSpace(De.copy(this),t),Math.round(be(De.r*255,0,255))*65536+Math.round(be(De.g*255,0,255))*256+Math.round(be(De.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(De.copy(this),e);const n=De.r,i=De.g,s=De.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Me){Wt.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,i=De.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(ir);const n=Ls(Xn.h,ir.h,e),i=Ls(Xn.s,ir.s,e),s=Ls(Xn.l,ir.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new bt;bt.NAMES=Kh;let ud=0;class Ke extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=dn(),this.name="",this.blending=pi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fe extends Ke{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new C,sr=new ut;class ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Br,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Br&&(t.usage=this.usage),t}}class jh extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $h extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let fd=0;const Ze=new It,mo=new de,Ri=new C,qe=new pn,gs=new pn,Ae=new C;class _e extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wh(t)?$h:jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return mo.lookAt(t),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(qe.min,gs.min),qe.expandByPoint(Ae),Ae.addVectors(qe.max,gs.max),qe.expandByPoint(Ae)):(qe.expandByPoint(gs.min),qe.expandByPoint(gs.max))}qe.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ae.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ae.fromBufferAttribute(a,c),l&&(Ri.fromBufferAttribute(t,c),Ae.add(Ri)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new C,l[R]=new C;const c=new C,h=new C,u=new C,f=new ut,d=new ut,m=new ut,_=new C,g=new C;function p(R,b,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[R].add(_),a[b].add(_),a[S].add(_),l[R].add(g),l[b].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,b=x.length;R<b;++R){const S=x[R],P=S.start,N=S.count;for(let B=P,I=P+N;B<I;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new C,y=new C,L=new C,E=new C;function A(R){L.fromBufferAttribute(i,R),E.copy(L);const b=a[R];M.copy(b),M.sub(L.multiplyScalar(L.dot(b))).normalize(),y.crossVectors(E,b);const P=y.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,b=x.length;R<b;++R){const S=x[R],P=S.start,N=S.count;for(let B=P,I=P+N;B<I;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new C,s=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nc=new It,si=new qr,rr=new vn,ic=new C,or=new C,ar=new C,lr=new C,go=new C,cr=new C,sc=new C,hr=new C;class Rt extends de{constructor(t=new _e,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){cr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(go.fromBufferAttribute(u,t),o?cr.addScaledVector(go,h):cr.addScaledVector(go.sub(e),h))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),si.copy(t.ray).recast(t.near),!(rr.containsPoint(si.origin)===!1&&(si.intersectSphere(rr,ic)===null||si.origin.distanceToSquared(ic)>(t.far-t.near)**2))&&(nc.copy(s).invert(),si.copy(t.ray).applyMatrix4(nc),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,L=M;y<L;y+=3){const E=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);i=ur(this,p,t,n,c,h,u,E,A,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);i=ur(this,o,t,n,c,h,u,x,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,L=M;y<L;y+=3){const E=y,A=y+1,R=y+2;i=ur(this,p,t,n,c,h,u,E,A,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,y=g+2;i=ur(this,o,t,n,c,h,u,x,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function dd(r,t,e,n,i,s,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Nn,a),l===null)return null;hr.copy(a),hr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:r}}function ur(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,or),r.getVertexPosition(l,ar),r.getVertexPosition(c,lr);const h=dd(r,t,e,n,or,ar,lr,sc);if(h){const u=new C;tn.getBarycoord(sc,or,ar,lr,u),i&&(h.uv=tn.getInterpolatedAttribute(i,a,l,c,u,new ut)),s&&(h.uv1=tn.getInterpolatedAttribute(s,a,l,c,u,new ut)),o&&(h.normal=tn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new C,materialIndex:0};tn.getNormal(or,ar,lr,f.normal),h.face=f,h.barycoord=u}return h}class ce extends _e{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function m(_,g,p,x,M,y,L,E,A,R,b){const S=y/A,P=L/R,N=y/2,B=L/2,I=E/2,H=A+1,z=R+1;let J=0,W=0;const it=new C;for(let rt=0;rt<z;rt++){const _t=rt*P-B;for(let $=0;$<H;$++){const st=$*S-N;it[_]=st*x,it[g]=_t*M,it[p]=I,c.push(it.x,it.y,it.z),it[_]=0,it[g]=0,it[p]=E>0?1:-1,h.push(it.x,it.y,it.z),u.push($/A),u.push(1-rt/R),J+=1}}for(let rt=0;rt<R;rt++)for(let _t=0;_t<A;_t++){const $=f+_t+H*rt,st=f+_t+H*(rt+1),q=f+(_t+1)+H*(rt+1),et=f+(_t+1)+H*rt;l.push($,st,et),l.push(st,q,et),W+=6}a.addGroup(d,W,b),d+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(r){const t={};for(let e=0;e<r.length;e++){const n=es(r[e]);for(const i in n)t[i]=n[i]}return t}function pd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Zh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}const md={clone:es,merge:ke};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends Ke{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jh extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new C,rc=new ut,oc=new ut;class ze extends Jh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,rc,oc),e.subVectors(oc,rc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Pi=1;class xd extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ze(Ci,Pi,t,e);i.layers=this.layers,this.add(i);const s=new ze(Ci,Pi,t,e);s.layers=this.layers,this.add(s);const o=new ze(Ci,Pi,t,e);o.layers=this.layers,this.add(o);const a=new ze(Ci,Pi,t,e);a.layers=this.layers,this.add(a);const l=new ze(Ci,Pi,t,e);l.layers=this.layers,this.add(l);const c=new ze(Ci,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Qh extends Te{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ji,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vd extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ce(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Jn});s.uniforms.tEquirect.value=e;const o=new Rt(i,s),a=e.minFilter;return e.minFilter===In&&(e.minFilter=Ye),new xd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const _o=new C,yd=new C,Md=new Ft;class hi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_o.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Md.getNormalMatrix(t),i=this.coplanarPoint(_o).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new vn,fr=new C;class nl{constructor(t=new hi,e=new hi,n=new hi,i=new hi,s=new hi,o=new hi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],_=i[10],g=i[11],p=i[12],x=i[13],M=i[14],y=i[15];if(n[0].setComponents(l-s,f-c,g-d,y-p).normalize(),n[1].setComponents(l+s,f+c,g+d,y+p).normalize(),n[2].setComponents(l+o,f+h,g+m,y+x).normalize(),n[3].setComponents(l-o,f-h,g-m,y-x).normalize(),n[4].setComponents(l-a,f-u,g-_,y-M).normalize(),e===Dn)n[5].setComponents(l+a,f+u,g+_,y+M).normalize();else if(e===kr)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Sd(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Oe extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const x=p*f-o;for(let M=0;M<c;M++){const y=M*u-s;m.push(y,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const M=x+c*p,y=x+c*(p+1),L=x+1+c*(p+1),E=x+1+c*p;d.push(M,y,E),d.push(y,L,E)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Od=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,mp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ip=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,am=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_m=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ym=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,t0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:bd,alphahash_pars_fragment:Td,alphamap_fragment:wd,alphamap_pars_fragment:Ed,alphatest_fragment:Ad,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Pd,batching_pars_vertex:Ld,batching_vertex:Id,begin_vertex:Dd,beginnormal_vertex:Ud,bsdfs:Nd,iridescence_fragment:Od,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Hd,color_fragment:Vd,color_pars_fragment:Gd,color_pars_vertex:Wd,color_vertex:Xd,common:qd,cube_uv_reflection_fragment:Yd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:jd,displacementmap_vertex:$d,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:Qd,colorspace_pars_fragment:tp,envmap_fragment:ep,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:op,fog_pars_vertex:ap,fog_fragment:lp,fog_pars_fragment:cp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:fp,lights_lambert_pars_fragment:dp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:_p,lights_phong_fragment:xp,lights_phong_pars_fragment:vp,lights_physical_fragment:yp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:bp,lights_fragment_end:Tp,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Pp,map_particle_fragment:Lp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Up,morphinstance_vertex:Np,morphcolor_vertex:Op,morphnormal_vertex:Fp,morphtarget_pars_vertex:Bp,morphtarget_vertex:kp,normal_fragment_begin:zp,normal_fragment_maps:Hp,normal_pars_fragment:Vp,normal_pars_vertex:Gp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:$p,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Qp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:xm,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:Tm,backgroundCube_frag:wm,cube_vert:Em,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Im,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Nm,meshbasic_vert:Om,meshbasic_frag:Fm,meshlambert_vert:Bm,meshlambert_frag:km,meshmatcap_vert:zm,meshmatcap_frag:Hm,meshnormal_vert:Vm,meshnormal_frag:Gm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:$m,points_frag:Zm,shadow_vert:Jm,shadow_frag:Qm,sprite_vert:t0,sprite_frag:e0},ht={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},_n={basic:{uniforms:ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:ke([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:ke([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:ke([ht.points,ht.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:ke([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:ke([ht.common,ht.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:ke([ht.sprite,ht.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:ke([ht.common,ht.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:ke([ht.lights,ht.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};_n.physical={uniforms:ke([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const dr={r:0,b:0,g:0},oi=new je,n0=new It;function i0(r,t,e,n,i,s,o){const a=new bt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const y=m(x);y===null?p(a,l):y&&y.isColor&&(p(y,1),M=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,M){const y=m(M);y&&(y.isCubeTexture||y.mapping===Vr)?(h===void 0&&(h=new Rt(new ce(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:es(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),oi.copy(M.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(oi)),h.material.toneMapped=Wt.getTransfer(y.colorSpace)!==ie,(u!==y||f!==y.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Rt(new Oe(2,2),new ti({name:"BackgroundMaterial",uniforms:es(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(dr,Zh(r)),n.buffers.color.setClear(dr.r,dr.g,dr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g}}function s0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(S,P,N,B,I){let H=!1;const z=u(B,N,P);s!==z&&(s=z,c(s.object)),H=d(S,B,N,I),H&&m(S,B,N,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(S,P,N,B),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,P,N){const B=N.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let H=I[P.id];H===void 0&&(H={},I[P.id]=H);let z=H[B];return z===void 0&&(z=f(l()),H[B]=z),z}function f(S){const P=[],N=[],B=[];for(let I=0;I<e;I++)P[I]=0,N[I]=0,B[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,P,N,B){const I=s.attributes,H=P.attributes;let z=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){const rt=I[W];let _t=H[W];if(_t===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),rt===void 0||rt.attribute!==_t||_t&&rt.data!==_t.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function m(S,P,N,B){const I={},H=P.attributes;let z=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){let rt=H[W];rt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));const _t={};_t.attribute=rt,rt&&rt.data&&(_t.data=rt.data),I[W]=_t,z++}s.attributes=I,s.attributesNum=z,s.index=B}function _(){const S=s.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){const N=s.newAttributes,B=s.enabledAttributes,I=s.attributeDivisors;N[S]=1,B[S]===0&&(r.enableVertexAttribArray(S),B[S]=1),I[S]!==P&&(r.vertexAttribDivisor(S,P),I[S]=P)}function x(){const S=s.newAttributes,P=s.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==S[N]&&(r.disableVertexAttribArray(N),P[N]=0)}function M(S,P,N,B,I,H,z){z===!0?r.vertexAttribIPointer(S,P,N,I,H):r.vertexAttribPointer(S,P,N,B,I,H)}function y(S,P,N,B){_();const I=B.attributes,H=N.getAttributes(),z=P.defaultAttributeValues;for(const J in H){const W=H[J];if(W.location>=0){let it=I[J];if(it===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){const rt=it.normalized,_t=it.itemSize,$=t.get(it);if($===void 0)continue;const st=$.buffer,q=$.type,et=$.bytesPerElement,lt=q===r.INT||q===r.UNSIGNED_INT||it.gpuType===ja;if(it.isInterleavedBufferAttribute){const tt=it.data,dt=tt.stride,St=it.offset;if(tt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt,tt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)g(W.location+Pt);r.bindBuffer(r.ARRAY_BUFFER,st);for(let Pt=0;Pt<W.locationSize;Pt++)M(W.location+Pt,_t/W.locationSize,q,rt,dt*et,(St+_t/W.locationSize*Pt)*et,lt)}else{if(it.isInstancedBufferAttribute){for(let tt=0;tt<W.locationSize;tt++)p(W.location+tt,it.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let tt=0;tt<W.locationSize;tt++)g(W.location+tt);r.bindBuffer(r.ARRAY_BUFFER,st);for(let tt=0;tt<W.locationSize;tt++)M(W.location+tt,_t/W.locationSize,q,rt,_t*et,_t/W.locationSize*tt*et,lt)}}else if(z!==void 0){const rt=z[J];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(W.location,rt);break;case 3:r.vertexAttrib3fv(W.location,rt);break;case 4:r.vertexAttrib4fv(W.location,rt);break;default:r.vertexAttrib1fv(W.location,rt)}}}}x()}function L(){R();for(const S in n){const P=n[S];for(const N in P){const B=P[N];for(const I in B)h(B[I].object),delete B[I];delete P[N]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const N in P){const B=P[N];for(const I in B)h(B[I].object),delete B[I];delete P[N]}delete n[S.id]}function A(S){for(const P in n){const N=n[P];if(N[S.id]===void 0)continue;const B=N[S.id];for(const I in B)h(B[I].object),delete B[I];delete N[S.id]}}function R(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function r0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function o0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==en&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==On&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!R)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:L,maxSamples:E}}function a0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new hi,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const x=s?0:n,M=x*4;let y=p.clippingState||null;l.value=y,y=h(m,f,M,d);for(let L=0;L!==M;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function l0(r){let t=new WeakMap;function e(o,a){return a===ca?o.mapping=ji:a===ha&&(o.mapping=$i),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ca||a===ha)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vd(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class il extends Jh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vi=4,ac=[.125,.215,.35,.446,.526,.582],di=20,xo=new il,lc=new bt;let vo=null,yo=0,Mo=0,So=!1;const ui=(1+Math.sqrt(5))/2,Li=1/ui,cc=[new C(-ui,Li,0),new C(ui,Li,0),new C(-Li,0,ui),new C(Li,0,ui),new C(0,ui,-Li),new C(0,ui,Li),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){vo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vo,yo,Mo),this._renderer.xr.enabled=So,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:Ws,format:en,colorSpace:He,depthBuffer:!1},i=uc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(s)),this._blurMaterial=h0(s,t,e)}return i}_compileMaterial(t){const e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,xo)}_sceneToCubeUV(t,e,n,i){const a=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lc),h.toneMapping=Qn,h.autoClear=!1;const d=new fe({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new Rt(new ce,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(lc),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;pr(i,x*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ji||t.mapping===$i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=cc[(i-s-1)%cc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Rt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*di-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):di;g>di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${di}`);const p=[];let x=0;for(let A=0;A<di;++A){const R=A/_,b=Math.exp(-R*R/2);p.push(b),A===0?x+=b:A<g&&(x+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const y=this._sizeLods[i],L=3*y*(i>M-Vi?i-M+Vi:0),E=4*(this._cubeSize-y);pr(e,L,E,3*y,2*y),l.setRenderTarget(e),l.render(u,xo)}}function c0(r){const t=[],e=[],n=[];let i=r;const s=r-Vi+1+ac.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Vi?l=ac[o-r+Vi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),M=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){const A=E%3*2/3-1,R=E>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(b,_*m*E),M.set(f,g*m*E);const S=[E,E,E,E,E,E];y.set(S,p*m*E)}const L=new _e;L.setAttribute("position",new ve(x,_)),L.setAttribute("uv",new ve(M,g)),L.setAttribute("faceIndex",new ve(y,p)),t.push(L),i>Vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uc(r,t,e){const n=new gi(r,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function h0(r,t,e){const n=new Float32Array(di),i=new C(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function fc(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function dc(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function u0(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ca||l===ha,h=l===ji||l===$i;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new hc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new hc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function f0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function d0(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,y=x.length;M<y;M+=3){const L=x[M+0],E=x[M+1],A=x[M+2];f.push(L,E,E,A,A,L)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,y=x.length/3-1;M<y;M+=3){const L=M+0,E=M+1,A=M+2;f.push(L,E,E,A,A,L)}}else return;const g=new(Wh(f)?$h:jh)(f,1);g.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function p0(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function g0(r,t,e){const n=new WeakMap,i=new jt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const E=new Float32Array(y*L*4*u),A=new qh(E,y,L,u);A.type=un,A.needsUpdate=!0;const R=M*4;for(let S=0;S<u;S++){const P=g[S],N=p[S],B=x[S],I=y*L*4*S;for(let H=0;H<P.count;H++){const z=H*R;d===!0&&(i.fromBufferAttribute(P,H),E[I+z+0]=i.x,E[I+z+1]=i.y,E[I+z+2]=i.z,E[I+z+3]=0),m===!0&&(i.fromBufferAttribute(N,H),E[I+z+4]=i.x,E[I+z+5]=i.y,E[I+z+6]=i.z,E[I+z+7]=0),_===!0&&(i.fromBufferAttribute(B,H),E[I+z+8]=i.x,E[I+z+9]=i.y,E[I+z+10]=i.z,E[I+z+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new ut(y,L)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function _0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class eu extends Te{constructor(t,e,n,i,s,o,a,l,c,h=Xi){if(h!==Xi&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=mi),n===void 0&&h===Qi&&(n=Ji),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pe,this.minFilter=l!==void 0?l:Pe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nu=new Te,pc=new eu(1,1),iu=new qh,su=new id,ru=new Qh,mc=[],gc=[],_c=new Float32Array(16),xc=new Float32Array(9),vc=new Float32Array(4);function as(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=mc[i];if(s===void 0&&(s=new Float32Array(i),mc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function we(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ee(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Yr(r,t){let e=gc[t];e===void 0&&(e=new Int32Array(t),gc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function x0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function v0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2fv(this.addr,t),Ee(e,t)}}function y0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;r.uniform3fv(this.addr,t),Ee(e,t)}}function M0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4fv(this.addr,t),Ee(e,t)}}function S0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;vc.set(n),r.uniformMatrix2fv(this.addr,!1,vc),Ee(e,n)}}function b0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;xc.set(n),r.uniformMatrix3fv(this.addr,!1,xc),Ee(e,n)}}function T0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;_c.set(n),r.uniformMatrix4fv(this.addr,!1,_c),Ee(e,n)}}function w0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function E0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2iv(this.addr,t),Ee(e,t)}}function A0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3iv(this.addr,t),Ee(e,t)}}function R0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4iv(this.addr,t),Ee(e,t)}}function C0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function P0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2uiv(this.addr,t),Ee(e,t)}}function L0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3uiv(this.addr,t),Ee(e,t)}}function I0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4uiv(this.addr,t),Ee(e,t)}}function D0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(pc.compareFunction=Gh,s=pc):s=nu,e.setTexture2D(t||s,i)}function U0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||su,i)}function N0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ru,i)}function O0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||iu,i)}function F0(r){switch(r){case 5126:return x0;case 35664:return v0;case 35665:return y0;case 35666:return M0;case 35674:return S0;case 35675:return b0;case 35676:return T0;case 5124:case 35670:return w0;case 35667:case 35671:return E0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return L0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return O0}}function B0(r,t){r.uniform1fv(this.addr,t)}function k0(r,t){const e=as(t,this.size,2);r.uniform2fv(this.addr,e)}function z0(r,t){const e=as(t,this.size,3);r.uniform3fv(this.addr,e)}function H0(r,t){const e=as(t,this.size,4);r.uniform4fv(this.addr,e)}function V0(r,t){const e=as(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function G0(r,t){const e=as(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function W0(r,t){const e=as(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function X0(r,t){r.uniform1iv(this.addr,t)}function q0(r,t){r.uniform2iv(this.addr,t)}function Y0(r,t){r.uniform3iv(this.addr,t)}function K0(r,t){r.uniform4iv(this.addr,t)}function j0(r,t){r.uniform1uiv(this.addr,t)}function $0(r,t){r.uniform2uiv(this.addr,t)}function Z0(r,t){r.uniform3uiv(this.addr,t)}function J0(r,t){r.uniform4uiv(this.addr,t)}function Q0(r,t,e){const n=this.cache,i=t.length,s=Yr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||nu,s[o])}function tg(r,t,e){const n=this.cache,i=t.length,s=Yr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||su,s[o])}function eg(r,t,e){const n=this.cache,i=t.length,s=Yr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ru,s[o])}function ng(r,t,e){const n=this.cache,i=t.length,s=Yr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||iu,s[o])}function ig(r){switch(r){case 5126:return B0;case 35664:return k0;case 35665:return z0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return j0;case 36294:return $0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}class sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function yc(r,t){r.seq.push(t),r.map[t.id]=t}function ag(r,t,e){const n=r.name,i=n.length;for(bo.lastIndex=0;;){const s=bo.exec(n),o=bo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){yc(e,c===void 0?new sg(a,r,t):new rg(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new og(a),yc(e,u)),e=u}}}class Nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);ag(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Mc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const lg=37297;let cg=0;function hg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Sc=new Ft;function ug(r){Wt._getMatrix(Sc,Wt.workingColorSpace,r);const t=`mat3( ${Sc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(r)){case Xr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function bc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+hg(r.getShaderSource(t),o)}else return i}function fg(r,t){const e=ug(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dg(r,t){let e;switch(t){case pf:e="Linear";break;case mf:e="Reinhard";break;case gf:e="Cineon";break;case Ph:e="ACESFilmic";break;case xf:e="AgX";break;case vf:e="Neutral";break;case _f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new C;function pg(){Wt.getLuminanceCoefficients(mr);const r=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function gg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Rs(r){return r!==""}function Tc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(r){return r.replace(xg,yg)}const vg=new Map;function yg(r,t){let e=kt[t];if(e===void 0){const n=vg.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return za(e)}const Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(r){return r.replace(Mg,Sg)}function Sg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ac(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function bg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ji:case $i:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case $i:t="ENVMAP_MODE_REFRACTION";break}return t}function Eg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ka:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function Ag(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rg(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=bg(e),c=Tg(e),h=wg(e),u=Eg(e),f=Ag(e),d=mg(e),m=gg(s),_=i.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(g=[Ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[Ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),o=za(o),o=Tc(o,e),o=wc(o,e),a=za(a),a=Tc(a,e),a=wc(a,e),o=Ec(o),a=Ec(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+o,y=x+p+a,L=Mc(i,i.VERTEX_SHADER,M),E=Mc(i,i.FRAGMENT_SHADER,y);i.attachShader(_,L),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(L).trim(),I=i.getShaderInfoLog(E).trim();let H=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,L,E);else{const J=bc(i,L,"vertex"),W=bc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+J+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||I==="")&&(z=!1);z&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:I,prefix:p}})}i.deleteShader(L),i.deleteShader(E),R=new Nr(i,_),b=_g(i,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,lg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=E,this}let Cg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lg(t),e.set(t,n)),n}}class Lg{constructor(t){this.id=Cg++,this.code=t,this.usedTimes=0}}function Ig(r,t,e,n,i,s,o){const a=new Yh,l=new Pg,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,P,N,B){const I=N.fog,H=B.geometry,z=b.isMeshStandardMaterial?N.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),W=J&&J.mapping===Vr?J.image.height:null,it=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_t=rt!==void 0?rt.length:0;let $=0;H.morphAttributes.position!==void 0&&($=1),H.morphAttributes.normal!==void 0&&($=2),H.morphAttributes.color!==void 0&&($=3);let st,q,et,lt;if(it){const Qt=_n[it];st=Qt.vertexShader,q=Qt.fragmentShader}else st=b.vertexShader,q=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),lt=l.getFragmentShaderID(b);const tt=r.getRenderTarget(),dt=r.state.buffers.depth.getReversed(),St=B.isInstancedMesh===!0,Pt=B.isBatchedMesh===!0,qt=!!b.map,zt=!!b.matcap,re=!!J,O=!!b.aoMap,Fe=!!b.lightMap,Ht=!!b.bumpMap,Vt=!!b.normalMap,Ct=!!b.displacementMap,oe=!!b.emissiveMap,j=!!b.metalnessMap,w=!!b.roughnessMap,v=b.anisotropy>0,D=b.clearcoat>0,V=b.dispersion>0,Q=b.iridescence>0,Z=b.sheen>0,vt=b.transmission>0,ct=v&&!!b.anisotropyMap,xt=D&&!!b.clearcoatMap,Yt=D&&!!b.clearcoatNormalMap,ot=D&&!!b.clearcoatRoughnessMap,yt=Q&&!!b.iridescenceMap,Lt=Q&&!!b.iridescenceThicknessMap,Dt=Z&&!!b.sheenColorMap,Mt=Z&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,Bt=!!b.specularColorMap,he=!!b.specularIntensityMap,U=vt&&!!b.transmissionMap,ft=vt&&!!b.thicknessMap,K=!!b.gradientMap,nt=!!b.alphaMap,gt=b.alphaTest>0,pt=!!b.alphaHash,Nt=!!b.extensions;let xe=Qn;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(xe=r.toneMapping);const Le={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:q,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&B._colorsTexture!==null,instancing:St,instancingColor:St&&B.instanceColor!==null,instancingMorph:St&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?r.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:He,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:zt,envMap:re,envMapMode:re&&J.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:Fe,bumpMap:Ht,normalMap:Vt,displacementMap:f&&Ct,emissiveMap:oe,normalMapObjectSpace:Vt&&b.normalMapType===wf,normalMapTangentSpace:Vt&&b.normalMapType===Wr,metalnessMap:j,roughnessMap:w,anisotropy:v,anisotropyMap:ct,clearcoat:D,clearcoatMap:xt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ot,dispersion:V,iridescence:Q,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:Z,sheenColorMap:Dt,sheenRoughnessMap:Mt,specularMap:Xt,specularColorMap:Bt,specularIntensityMap:he,transmission:vt,transmissionMap:U,thicknessMap:ft,gradientMap:K,opaque:b.transparent===!1&&b.blending===pi&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:gt,alphaHash:pt,combine:b.combine,mapUv:qt&&_(b.map.channel),aoMapUv:O&&_(b.aoMap.channel),lightMapUv:Fe&&_(b.lightMap.channel),bumpMapUv:Ht&&_(b.bumpMap.channel),normalMapUv:Vt&&_(b.normalMap.channel),displacementMapUv:Ct&&_(b.displacementMap.channel),emissiveMapUv:oe&&_(b.emissiveMap.channel),metalnessMapUv:j&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:ct&&_(b.anisotropyMap.channel),clearcoatMapUv:xt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&_(b.sheenRoughnessMap.channel),specularMapUv:Xt&&_(b.specularMap.channel),specularColorMapUv:Bt&&_(b.specularColorMap.channel),specularIntensityMapUv:he&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:ft&&_(b.thicknessMap.channel),alphaMapUv:nt&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Vt||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(qt||nt),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:xe,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===ie,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(b.emissiveMap.colorSpace)===ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Re,flipSided:b.side===Ge,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Nt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&b.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(x(S,b),M(S,b),S.push(r.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const S=m[b.type];let P;if(S){const N=_n[S];P=md.clone(N.uniforms)}else P=b.uniforms;return P}function L(b,S){let P;for(let N=0,B=h.length;N<B;N++){const I=h[N];if(I.cacheKey===S){P=I,++P.usedTimes;break}}return P===void 0&&(P=new Rg(r,S,b,s),h.push(P)),P}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function Dg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Ug(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Rc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Cc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,_,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ug),n.length>1&&n.sort(f||Rc),i.length>1&&i.sort(f||Rc)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Ng(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Cc,r.set(n,[o])):i>=s.length?(o=new Cc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Og(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new bt};break;case"SpotLight":e={position:new C,direction:new C,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new C,halfWidth:new C,halfHeight:new C};break}return r[t.id]=e,e}}}function Fg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Bg=0;function kg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function zg(r){const t=new Og,e=Fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,s=new It,o=new It;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,M=0,y=0,L=0,E=0,A=0;c.sort(kg);for(let b=0,S=c.length;b<S;b++){const P=c[b],N=P.color,B=P.intensity,I=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],B);A++}else if(P.isDirectionalLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=P.shadow.matrix,x++}n.directional[d]=z,d++}else if(P.isSpotLight){const z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(N).multiplyScalar(B),z.distance=I,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[_]=z;const J=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,J.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=J.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=H,y++}_++}else if(P.isRectAreaLight){const z=t.get(P);z.color.copy(N).multiplyScalar(B),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=z,g++}else if(P.isPointLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const J=P.shadow,W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=z,m++}else if(P.isHemisphereLight){const z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(B),z.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=z,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==L||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=L,R.numLightProbes=A,n.version=Bg++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(M.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Pc(r){const t=new zg(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Hg(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Pc(r),t.set(i,[a])):s>=o.length?(a=new Pc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Vg extends Ke{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gg extends Ke{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qg(r,t,e){let n=new nl;const i=new ut,s=new ut,o=new jt,a=new Vg({depthPacking:Tf}),l=new Gg,c={},h=e.maxTextureSize,u={[Nn]:Ge,[Ge]:Nn,[Re]:Re},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Rt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(E,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=r.getRenderTarget(),S=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Jn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==Pn&&this.type===Pn,I=p===Pn&&this.type!==Pn;for(let H=0,z=E.length;H<z;H++){const J=E[H],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const it=W.getFrameExtents();if(i.multiply(it),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/it.x),i.x=s.x*it.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/it.y),i.y=s.y*it.y,W.mapSize.y=s.y)),W.map===null||B===!0||I===!0){const _t=this.type!==Pn?{minFilter:Pe,magFilter:Pe}:{};W.map!==null&&W.map.dispose(),W.map=new gi(i.x,i.y,_t),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const rt=W.getViewportCount();for(let _t=0;_t<rt;_t++){const $=W.getViewport(_t);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(o),W.updateMatrices(J,_t),n=W.getFrustum(),y(A,R,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Pn&&x(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,S,P)};function x(E,A){const R=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gi(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,R,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,R,d,_,null)}function M(E,A,R,b){let S=null;const P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=S.uuid,B=A.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let H=I[B];H===void 0&&(H=S.clone(),I[B]=H,A.addEventListener("dispose",L)),S=H}if(S.visible=A.visible,S.wireframe=A.wireframe,b===Pn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=r.properties.get(S);N.light=R}return S}function y(E,A,R,b,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Pn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const B=t.update(E),I=E.material;if(Array.isArray(I)){const H=B.groups;for(let z=0,J=H.length;z<J;z++){const W=H[z],it=I[W.materialIndex];if(it&&it.visible){const rt=M(E,it,b,S);E.onBeforeShadow(r,E,A,R,B,rt,W),r.renderBufferDirect(R,null,B,rt,E,W),E.onAfterShadow(r,E,A,R,B,rt,W)}}}else if(I.visible){const H=M(E,I,b,S);E.onBeforeShadow(r,E,A,R,B,H,null),r.renderBufferDirect(R,null,B,H,E,null),E.onAfterShadow(r,E,A,R,B,H,null)}}const N=E.children;for(let B=0,I=N.length;B<I;B++)y(N[B],A,R,b,S)}function L(E){E.target.removeEventListener("dispose",L);for(const R in c){const b=c[R],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Yg={[na]:ia,[sa]:aa,[ra]:la,[Ki]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:Ki};function Kg(r,t){function e(){let U=!1;const ft=new jt;let K=null;const nt=new jt(0,0,0,0);return{setMask:function(gt){K!==gt&&!U&&(r.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){U=gt},setClear:function(gt,pt,Nt,xe,Le){Le===!0&&(gt*=xe,pt*=xe,Nt*=xe),ft.set(gt,pt,Nt,xe),nt.equals(ft)===!1&&(r.clearColor(gt,pt,Nt,xe),nt.copy(ft))},reset:function(){U=!1,K=null,nt.set(-1,0,0,0)}}}function n(){let U=!1,ft=!1,K=null,nt=null,gt=null;return{setReversed:function(pt){if(ft!==pt){const Nt=t.get("EXT_clip_control");ft?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const xe=gt;gt=null,this.setClear(xe)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?tt(r.DEPTH_TEST):dt(r.DEPTH_TEST)},setMask:function(pt){K!==pt&&!U&&(r.depthMask(pt),K=pt)},setFunc:function(pt){if(ft&&(pt=Yg[pt]),nt!==pt){switch(pt){case na:r.depthFunc(r.NEVER);break;case ia:r.depthFunc(r.ALWAYS);break;case sa:r.depthFunc(r.LESS);break;case Ki:r.depthFunc(r.LEQUAL);break;case ra:r.depthFunc(r.EQUAL);break;case oa:r.depthFunc(r.GEQUAL);break;case aa:r.depthFunc(r.GREATER);break;case la:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}nt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){gt!==pt&&(ft&&(pt=1-pt),r.clearDepth(pt),gt=pt)},reset:function(){U=!1,K=null,nt=null,gt=null,ft=!1}}}function i(){let U=!1,ft=null,K=null,nt=null,gt=null,pt=null,Nt=null,xe=null,Le=null;return{setTest:function(Qt){U||(Qt?tt(r.STENCIL_TEST):dt(r.STENCIL_TEST))},setMask:function(Qt){ft!==Qt&&!U&&(r.stencilMask(Qt),ft=Qt)},setFunc:function(Qt,nn,Sn){(K!==Qt||nt!==nn||gt!==Sn)&&(r.stencilFunc(Qt,nn,Sn),K=Qt,nt=nn,gt=Sn)},setOp:function(Qt,nn,Sn){(pt!==Qt||Nt!==nn||xe!==Sn)&&(r.stencilOp(Qt,nn,Sn),pt=Qt,Nt=nn,xe=Sn)},setLocked:function(Qt){U=Qt},setClear:function(Qt){Le!==Qt&&(r.clearStencil(Qt),Le=Qt)},reset:function(){U=!1,ft=null,K=null,nt=null,gt=null,pt=null,Nt=null,xe=null,Le=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,y=null,L=null,E=null,A=new bt(0,0,0),R=0,b=!1,S=null,P=null,N=null,B=null,I=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,J=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=J>=2);let it=null,rt={};const _t=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),st=new jt().fromArray(_t),q=new jt().fromArray($);function et(U,ft,K,nt){const gt=new Uint8Array(4),pt=r.createTexture();r.bindTexture(U,pt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Nt=0;Nt<K;Nt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ft,0,r.RGBA,1,1,nt,0,r.RGBA,r.UNSIGNED_BYTE,gt):r.texImage2D(ft+Nt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,gt);return pt}const lt={};lt[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),lt[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),lt[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(r.DEPTH_TEST),o.setFunc(Ki),Ht(!1),Vt(Ll),tt(r.CULL_FACE),O(Jn);function tt(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function dt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function St(U,ft){return u[U]!==ft?(r.bindFramebuffer(U,ft),u[U]=ft,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ft),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ft),!0):!1}function Pt(U,ft){let K=d,nt=!1;if(U){K=f.get(ft),K===void 0&&(K=[],f.set(ft,K));const gt=U.textures;if(K.length!==gt.length||K[0]!==r.COLOR_ATTACHMENT0){for(let pt=0,Nt=gt.length;pt<Nt;pt++)K[pt]=r.COLOR_ATTACHMENT0+pt;K.length=gt.length,nt=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,nt=!0);nt&&r.drawBuffers(K)}function qt(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const zt={[fi]:r.FUNC_ADD,[Ku]:r.FUNC_SUBTRACT,[ju]:r.FUNC_REVERSE_SUBTRACT};zt[$u]=r.MIN,zt[Zu]=r.MAX;const re={[Ju]:r.ZERO,[Qu]:r.ONE,[tf]:r.SRC_COLOR,[ta]:r.SRC_ALPHA,[af]:r.SRC_ALPHA_SATURATE,[rf]:r.DST_COLOR,[nf]:r.DST_ALPHA,[ef]:r.ONE_MINUS_SRC_COLOR,[ea]:r.ONE_MINUS_SRC_ALPHA,[of]:r.ONE_MINUS_DST_COLOR,[sf]:r.ONE_MINUS_DST_ALPHA,[lf]:r.CONSTANT_COLOR,[cf]:r.ONE_MINUS_CONSTANT_COLOR,[hf]:r.CONSTANT_ALPHA,[uf]:r.ONE_MINUS_CONSTANT_ALPHA};function O(U,ft,K,nt,gt,pt,Nt,xe,Le,Qt){if(U===Jn){_===!0&&(dt(r.BLEND),_=!1);return}if(_===!1&&(tt(r.BLEND),_=!0),U!==Yu){if(U!==g||Qt!==b){if((p!==fi||y!==fi)&&(r.blendEquation(r.FUNC_ADD),p=fi,y=fi),Qt)switch(U){case pi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Os:r.blendFunc(r.ONE,r.ONE);break;case Il:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case pi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Os:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Il:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,M=null,L=null,E=null,A.set(0,0,0),R=0,g=U,b=Qt}return}gt=gt||ft,pt=pt||K,Nt=Nt||nt,(ft!==p||gt!==y)&&(r.blendEquationSeparate(zt[ft],zt[gt]),p=ft,y=gt),(K!==x||nt!==M||pt!==L||Nt!==E)&&(r.blendFuncSeparate(re[K],re[nt],re[pt],re[Nt]),x=K,M=nt,L=pt,E=Nt),(xe.equals(A)===!1||Le!==R)&&(r.blendColor(xe.r,xe.g,xe.b,Le),A.copy(xe),R=Le),g=U,b=!1}function Fe(U,ft){U.side===Re?dt(r.CULL_FACE):tt(r.CULL_FACE);let K=U.side===Ge;ft&&(K=!K),Ht(K),U.blending===pi&&U.transparent===!1?O(Jn):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const nt=U.stencilWrite;a.setTest(nt),nt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(r.SAMPLE_ALPHA_TO_COVERAGE):dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(U){S!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),S=U)}function Vt(U){U!==Wu?(tt(r.CULL_FACE),U!==P&&(U===Ll?r.cullFace(r.BACK):U===Xu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):dt(r.CULL_FACE),P=U}function Ct(U){U!==N&&(z&&r.lineWidth(U),N=U)}function oe(U,ft,K){U?(tt(r.POLYGON_OFFSET_FILL),(B!==ft||I!==K)&&(r.polygonOffset(ft,K),B=ft,I=K)):dt(r.POLYGON_OFFSET_FILL)}function j(U){U?tt(r.SCISSOR_TEST):dt(r.SCISSOR_TEST)}function w(U){U===void 0&&(U=r.TEXTURE0+H-1),it!==U&&(r.activeTexture(U),it=U)}function v(U,ft,K){K===void 0&&(it===null?K=r.TEXTURE0+H-1:K=it);let nt=rt[K];nt===void 0&&(nt={type:void 0,texture:void 0},rt[K]=nt),(nt.type!==U||nt.texture!==ft)&&(it!==K&&(r.activeTexture(K),it=K),r.bindTexture(U,ft||lt[U]),nt.type=U,nt.texture=ft)}function D(){const U=rt[it];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function V(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){st.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),st.copy(U))}function Mt(U){q.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function Xt(U,ft){let K=c.get(ft);K===void 0&&(K=new WeakMap,c.set(ft,K));let nt=K.get(U);nt===void 0&&(nt=r.getUniformBlockIndex(ft,U.name),K.set(U,nt))}function Bt(U,ft){const nt=c.get(ft).get(U);l.get(ft)!==nt&&(r.uniformBlockBinding(ft,nt,U.__bindingPointIndex),l.set(ft,nt))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},it=null,rt={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,y=null,L=null,E=null,A=new bt(0,0,0),R=0,b=!1,S=null,P=null,N=null,B=null,I=null,st.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:dt,bindFramebuffer:St,drawBuffers:Pt,useProgram:qt,setBlending:O,setMaterial:Fe,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Ct,setPolygonOffset:oe,setScissorTest:j,activeTexture:w,bindTexture:v,unbindTexture:D,compressedTexImage2D:V,compressedTexImage3D:Q,texImage2D:yt,texImage3D:Lt,updateUBOMapping:Xt,uniformBlockBinding:Bt,texStorage2D:Yt,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:vt,compressedTexSubImage2D:ct,compressedTexSubImage3D:xt,scissor:Dt,viewport:Mt,reset:he}}function Lc(r,t,e,n){const i=jg(n);switch(e){case Oh:return r*t;case Bh:return r*t;case kh:return r*t*2;case Gr:return r*t/i.components*i.byteLength;case Ja:return r*t/i.components*i.byteLength;case zh:return r*t*2/i.components*i.byteLength;case Qa:return r*t*2/i.components*i.byteLength;case Fh:return r*t*3/i.components*i.byteLength;case en:return r*t*4/i.components*i.byteLength;case tl:return r*t*4/i.components*i.byteLength;case Pr:case Lr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Dr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fa:case pa:return Math.max(r,16)*Math.max(t,8)/4;case ua:case da:return Math.max(r,8)*Math.max(t,8)/2;case ma:case ga:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _a:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case wa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case La:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ur:case Ia:case Da:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Hh:case Ua:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Na:case Oa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(r){switch(r){case On:case Dh:return{byteLength:1,components:1};case Fs:case Uh:case Ws:return{byteLength:2,components:1};case $a:case Za:return{byteLength:2,components:4};case mi:case ja:case un:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function $g(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return d?new OffscreenCanvas(w,v):zs("canvas")}function _(w,v,D){let V=1;const Q=j(w);if((Q.width>D||Q.height>D)&&(V=D/Math.max(Q.width,Q.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(V*Q.width),vt=Math.floor(V*Q.height);u===void 0&&(u=m(Z,vt));const ct=v?m(Z,vt):u;return ct.width=Z,ct.height=vt,ct.getContext("2d").drawImage(w,0,0,Z,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+vt+")."),ct}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){r.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(w,v,D,V,Q=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=v;if(v===r.RED&&(D===r.FLOAT&&(Z=r.R32F),D===r.HALF_FLOAT&&(Z=r.R16F),D===r.UNSIGNED_BYTE&&(Z=r.R8)),v===r.RED_INTEGER&&(D===r.UNSIGNED_BYTE&&(Z=r.R8UI),D===r.UNSIGNED_SHORT&&(Z=r.R16UI),D===r.UNSIGNED_INT&&(Z=r.R32UI),D===r.BYTE&&(Z=r.R8I),D===r.SHORT&&(Z=r.R16I),D===r.INT&&(Z=r.R32I)),v===r.RG&&(D===r.FLOAT&&(Z=r.RG32F),D===r.HALF_FLOAT&&(Z=r.RG16F),D===r.UNSIGNED_BYTE&&(Z=r.RG8)),v===r.RG_INTEGER&&(D===r.UNSIGNED_BYTE&&(Z=r.RG8UI),D===r.UNSIGNED_SHORT&&(Z=r.RG16UI),D===r.UNSIGNED_INT&&(Z=r.RG32UI),D===r.BYTE&&(Z=r.RG8I),D===r.SHORT&&(Z=r.RG16I),D===r.INT&&(Z=r.RG32I)),v===r.RGB_INTEGER&&(D===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),D===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),D===r.UNSIGNED_INT&&(Z=r.RGB32UI),D===r.BYTE&&(Z=r.RGB8I),D===r.SHORT&&(Z=r.RGB16I),D===r.INT&&(Z=r.RGB32I)),v===r.RGBA_INTEGER&&(D===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),D===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),D===r.UNSIGNED_INT&&(Z=r.RGBA32UI),D===r.BYTE&&(Z=r.RGBA8I),D===r.SHORT&&(Z=r.RGBA16I),D===r.INT&&(Z=r.RGBA32I)),v===r.RGB&&D===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),v===r.RGBA){const vt=Q?Xr:Wt.getTransfer(V);D===r.FLOAT&&(Z=r.RGBA32F),D===r.HALF_FLOAT&&(Z=r.RGBA16F),D===r.UNSIGNED_BYTE&&(Z=vt===ie?r.SRGB8_ALPHA8:r.RGBA8),D===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),D===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(w,v){let D;return w?v===null||v===mi||v===Ji?D=r.DEPTH24_STENCIL8:v===un?D=r.DEPTH32F_STENCIL8:v===Fs&&(D=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===Ji?D=r.DEPTH_COMPONENT24:v===un?D=r.DEPTH_COMPONENT32F:v===Fs&&(D=r.DEPTH_COMPONENT16),D}function L(w,v){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Pe&&w.minFilter!==Ye?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function E(w){const v=w.target;v.removeEventListener("dispose",E),R(v),v.isVideoTexture&&h.delete(v)}function A(w){const v=w.target;v.removeEventListener("dispose",A),S(v)}function R(w){const v=n.get(w);if(v.__webglInit===void 0)return;const D=w.source,V=f.get(D);if(V){const Q=V[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(w),Object.keys(V).length===0&&f.delete(D)}n.remove(w)}function b(w){const v=n.get(w);r.deleteTexture(v.__webglTexture);const D=w.source,V=f.get(D);delete V[v.__cacheKey],o.memory.textures--}function S(w){const v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(v.__webglFramebuffer[V]))for(let Q=0;Q<v.__webglFramebuffer[V].length;Q++)r.deleteFramebuffer(v.__webglFramebuffer[V][Q]);else r.deleteFramebuffer(v.__webglFramebuffer[V]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[V])}else{if(Array.isArray(v.__webglFramebuffer))for(let V=0;V<v.__webglFramebuffer.length;V++)r.deleteFramebuffer(v.__webglFramebuffer[V]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let V=0;V<v.__webglColorRenderbuffer.length;V++)v.__webglColorRenderbuffer[V]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[V]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const D=w.textures;for(let V=0,Q=D.length;V<Q;V++){const Z=n.get(D[V]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(D[V])}n.remove(w)}let P=0;function N(){P=0}function B(){const w=P;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w}function I(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function H(w,v){const D=n.get(w);if(w.isVideoTexture&&Ct(w),w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){const V=w.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(D,w,v);return}}e.bindTexture(r.TEXTURE_2D,D.__webglTexture,r.TEXTURE0+v)}function z(w,v){const D=n.get(w);if(w.version>0&&D.__version!==w.version){q(D,w,v);return}e.bindTexture(r.TEXTURE_2D_ARRAY,D.__webglTexture,r.TEXTURE0+v)}function J(w,v){const D=n.get(w);if(w.version>0&&D.__version!==w.version){q(D,w,v);return}e.bindTexture(r.TEXTURE_3D,D.__webglTexture,r.TEXTURE0+v)}function W(w,v){const D=n.get(w);if(w.version>0&&D.__version!==w.version){et(D,w,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+v)}const it={[Zi]:r.REPEAT,[$n]:r.CLAMP_TO_EDGE,[Fr]:r.MIRRORED_REPEAT},rt={[Pe]:r.NEAREST,[Ih]:r.NEAREST_MIPMAP_NEAREST,[Es]:r.NEAREST_MIPMAP_LINEAR,[Ye]:r.LINEAR,[Cr]:r.LINEAR_MIPMAP_NEAREST,[In]:r.LINEAR_MIPMAP_LINEAR},_t={[Ef]:r.NEVER,[If]:r.ALWAYS,[Af]:r.LESS,[Gh]:r.LEQUAL,[Rf]:r.EQUAL,[Lf]:r.GEQUAL,[Cf]:r.GREATER,[Pf]:r.NOTEQUAL};function $(w,v){if(v.type===un&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ye||v.magFilter===Cr||v.magFilter===Es||v.magFilter===In||v.minFilter===Ye||v.minFilter===Cr||v.minFilter===Es||v.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,it[v.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,it[v.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,it[v.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,rt[v.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,rt[v.minFilter]),v.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,_t[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pe||v.minFilter!==Es&&v.minFilter!==In||v.type===un&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const D=t.get("EXT_texture_filter_anisotropic");r.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function st(w,v){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",E));const V=v.source;let Q=f.get(V);Q===void 0&&(Q={},f.set(V,Q));const Z=I(v);if(Z!==w.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Q[Z].usedTimes++;const vt=Q[w.__cacheKey];vt!==void 0&&(Q[w.__cacheKey].usedTimes--,vt.usedTimes===0&&b(v)),w.__cacheKey=Z,w.__webglTexture=Q[Z].texture}return D}function q(w,v,D){let V=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=r.TEXTURE_3D);const Q=st(w,v),Z=v.source;e.bindTexture(V,w.__webglTexture,r.TEXTURE0+D);const vt=n.get(Z);if(Z.version!==vt.__version||Q===!0){e.activeTexture(r.TEXTURE0+D);const ct=Wt.getPrimaries(Wt.workingColorSpace),xt=v.colorSpace===jn?null:Wt.getPrimaries(v.colorSpace),Yt=v.colorSpace===jn||ct===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ot=_(v.image,!1,i.maxTextureSize);ot=oe(v,ot);const yt=s.convert(v.format,v.colorSpace),Lt=s.convert(v.type);let Dt=M(v.internalFormat,yt,Lt,v.colorSpace,v.isVideoTexture);$(V,v);let Mt;const Xt=v.mipmaps,Bt=v.isVideoTexture!==!0,he=vt.__version===void 0||Q===!0,U=Z.dataReady,ft=L(v,ot);if(v.isDepthTexture)Dt=y(v.format===Qi,v.type),he&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Dt,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,Dt,ot.width,ot.height,0,yt,Lt,null));else if(v.isDataTexture)if(Xt.length>0){Bt&&he&&e.texStorage2D(r.TEXTURE_2D,ft,Dt,Xt[0].width,Xt[0].height);for(let K=0,nt=Xt.length;K<nt;K++)Mt=Xt[K],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Mt.width,Mt.height,yt,Lt,Mt.data):e.texImage2D(r.TEXTURE_2D,K,Dt,Mt.width,Mt.height,0,yt,Lt,Mt.data);v.generateMipmaps=!1}else Bt?(he&&e.texStorage2D(r.TEXTURE_2D,ft,Dt,ot.width,ot.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Lt,ot.data)):e.texImage2D(r.TEXTURE_2D,0,Dt,ot.width,ot.height,0,yt,Lt,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Bt&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Dt,Xt[0].width,Xt[0].height,ot.depth);for(let K=0,nt=Xt.length;K<nt;K++)if(Mt=Xt[K],v.format!==en)if(yt!==null)if(Bt){if(U)if(v.layerUpdates.size>0){const gt=Lc(Mt.width,Mt.height,v.format,v.type);for(const pt of v.layerUpdates){const Nt=Mt.data.subarray(pt*gt/Mt.data.BYTES_PER_ELEMENT,(pt+1)*gt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,pt,Mt.width,Mt.height,1,yt,Nt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,ot.depth,yt,Mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Dt,Mt.width,Mt.height,ot.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,ot.depth,yt,Lt,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Dt,Mt.width,Mt.height,ot.depth,0,yt,Lt,Mt.data)}else{Bt&&he&&e.texStorage2D(r.TEXTURE_2D,ft,Dt,Xt[0].width,Xt[0].height);for(let K=0,nt=Xt.length;K<nt;K++)Mt=Xt[K],v.format!==en?yt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Mt.width,Mt.height,yt,Lt,Mt.data):e.texImage2D(r.TEXTURE_2D,K,Dt,Mt.width,Mt.height,0,yt,Lt,Mt.data)}else if(v.isDataArrayTexture)if(Bt){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Dt,ot.width,ot.height,ot.depth),U)if(v.layerUpdates.size>0){const K=Lc(ot.width,ot.height,v.format,v.type);for(const nt of v.layerUpdates){const gt=ot.data.subarray(nt*K/ot.data.BYTES_PER_ELEMENT,(nt+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,yt,Lt,gt)}v.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(v.isData3DTexture)Bt?(he&&e.texStorage3D(r.TEXTURE_3D,ft,Dt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)):e.texImage3D(r.TEXTURE_3D,0,Dt,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(v.isFramebufferTexture){if(he)if(Bt)e.texStorage2D(r.TEXTURE_2D,ft,Dt,ot.width,ot.height);else{let K=ot.width,nt=ot.height;for(let gt=0;gt<ft;gt++)e.texImage2D(r.TEXTURE_2D,gt,Dt,K,nt,0,yt,Lt,null),K>>=1,nt>>=1}}else if(Xt.length>0){if(Bt&&he){const K=j(Xt[0]);e.texStorage2D(r.TEXTURE_2D,ft,Dt,K.width,K.height)}for(let K=0,nt=Xt.length;K<nt;K++)Mt=Xt[K],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,yt,Lt,Mt):e.texImage2D(r.TEXTURE_2D,K,Dt,yt,Lt,Mt);v.generateMipmaps=!1}else if(Bt){if(he){const K=j(ot);e.texStorage2D(r.TEXTURE_2D,ft,Dt,K.width,K.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Lt,ot)}else e.texImage2D(r.TEXTURE_2D,0,Dt,yt,Lt,ot);g(v)&&p(V),vt.__version=Z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function et(w,v,D){if(v.image.length!==6)return;const V=st(w,v),Q=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+D);const Z=n.get(Q);if(Q.version!==Z.__version||V===!0){e.activeTexture(r.TEXTURE0+D);const vt=Wt.getPrimaries(Wt.workingColorSpace),ct=v.colorSpace===jn?null:Wt.getPrimaries(v.colorSpace),xt=v.colorSpace===jn||vt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Yt=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,yt=[];for(let nt=0;nt<6;nt++)!Yt&&!ot?yt[nt]=_(v.image[nt],!0,i.maxCubemapSize):yt[nt]=ot?v.image[nt].image:v.image[nt],yt[nt]=oe(v,yt[nt]);const Lt=yt[0],Dt=s.convert(v.format,v.colorSpace),Mt=s.convert(v.type),Xt=M(v.internalFormat,Dt,Mt,v.colorSpace),Bt=v.isVideoTexture!==!0,he=Z.__version===void 0||V===!0,U=Q.dataReady;let ft=L(v,Lt);$(r.TEXTURE_CUBE_MAP,v);let K;if(Yt){Bt&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Xt,Lt.width,Lt.height);for(let nt=0;nt<6;nt++){K=yt[nt].mipmaps;for(let gt=0;gt<K.length;gt++){const pt=K[gt];v.format!==en?Dt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Dt,pt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Xt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Dt,Mt,pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Xt,pt.width,pt.height,0,Dt,Mt,pt.data)}}}else{if(K=v.mipmaps,Bt&&he){K.length>0&&ft++;const nt=j(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Xt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,yt[nt].width,yt[nt].height,Dt,Mt,yt[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,yt[nt].width,yt[nt].height,0,Dt,Mt,yt[nt].data);for(let gt=0;gt<K.length;gt++){const Nt=K[gt].image[nt].image;Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Nt.width,Nt.height,Dt,Mt,Nt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Xt,Nt.width,Nt.height,0,Dt,Mt,Nt.data)}}else{Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Dt,Mt,yt[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,Dt,Mt,yt[nt]);for(let gt=0;gt<K.length;gt++){const pt=K[gt];Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Dt,Mt,pt.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Xt,Dt,Mt,pt.image[nt])}}}g(v)&&p(r.TEXTURE_CUBE_MAP),Z.__version=Q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function lt(w,v,D,V,Q,Z){const vt=s.convert(D.format,D.colorSpace),ct=s.convert(D.type),xt=M(D.internalFormat,vt,ct,D.colorSpace),Yt=n.get(v),ot=n.get(D);if(ot.__renderTarget=v,!Yt.__hasExternalTextures){const yt=Math.max(1,v.width>>Z),Lt=Math.max(1,v.height>>Z);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,xt,yt,Lt,v.depth,0,vt,ct,null):e.texImage2D(Q,Z,xt,yt,Lt,0,vt,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,w),Vt(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,V,Q,ot.__webglTexture,0,Ht(v)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,V,Q,ot.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(w,v,D){if(r.bindRenderbuffer(r.RENDERBUFFER,w),v.depthBuffer){const V=v.depthTexture,Q=V&&V.isDepthTexture?V.type:null,Z=y(v.stencilBuffer,Q),vt=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=Ht(v);Vt(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,Z,v.width,v.height):D?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,Z,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,Z,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,vt,r.RENDERBUFFER,w)}else{const V=v.textures;for(let Q=0;Q<V.length;Q++){const Z=V[Q],vt=s.convert(Z.format,Z.colorSpace),ct=s.convert(Z.type),xt=M(Z.internalFormat,vt,ct,Z.colorSpace),Yt=Ht(v);D&&Vt(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,xt,v.width,v.height):Vt(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,xt,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,xt,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function dt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(v.depthTexture);V.__renderTarget=v,(!V.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);const Q=V.__webglTexture,Z=Ht(v);if(v.depthTexture.format===Xi)Vt(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Qi)Vt(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function St(w){const v=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const V=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",Q)};V.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=V}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");dt(v.__webglFramebuffer,w)}else if(D){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=r.createRenderbuffer(),tt(v.__webglDepthbuffer[V],w,!1);else{const Q=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[V];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),tt(v.__webglDepthbuffer,w,!1);else{const V=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,V,r.RENDERBUFFER,Q)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pt(w,v,D){const V=n.get(w);v!==void 0&&lt(V.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),D!==void 0&&St(w)}function qt(w){const v=w.texture,D=n.get(w),V=n.get(v);w.addEventListener("dispose",A);const Q=w.textures,Z=w.isWebGLCubeRenderTarget===!0,vt=Q.length>1;if(vt||(V.__webglTexture===void 0&&(V.__webglTexture=r.createTexture()),V.__version=v.version,o.memory.textures++),Z){D.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[ct]=[];for(let xt=0;xt<v.mipmaps.length;xt++)D.__webglFramebuffer[ct][xt]=r.createFramebuffer()}else D.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)D.__webglFramebuffer[ct]=r.createFramebuffer()}else D.__webglFramebuffer=r.createFramebuffer();if(vt)for(let ct=0,xt=Q.length;ct<xt;ct++){const Yt=n.get(Q[ct]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(w.samples>0&&Vt(w)===!1){D.__webglMultisampledFramebuffer=r.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const xt=Q[ct];D.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,D.__webglColorRenderbuffer[ct]);const Yt=s.convert(xt.format,xt.colorSpace),ot=s.convert(xt.type),yt=M(xt.internalFormat,Yt,ot,xt.colorSpace,w.isXRRenderTarget===!0),Lt=Ht(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,yt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,D.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=r.createRenderbuffer(),tt(D.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture),$(r.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)lt(D.__webglFramebuffer[ct][xt],w,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else lt(D.__webglFramebuffer[ct],w,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(v)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ct=0,xt=Q.length;ct<xt;ct++){const Yt=Q[ct],ot=n.get(Yt);e.bindTexture(r.TEXTURE_2D,ot.__webglTexture),$(r.TEXTURE_2D,Yt),lt(D.__webglFramebuffer,w,Yt,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),g(Yt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ct=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,V.__webglTexture),$(ct,v),v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)lt(D.__webglFramebuffer[xt],w,v,r.COLOR_ATTACHMENT0,ct,xt);else lt(D.__webglFramebuffer,w,v,r.COLOR_ATTACHMENT0,ct,0);g(v)&&p(ct),e.unbindTexture()}w.depthBuffer&&St(w)}function zt(w){const v=w.textures;for(let D=0,V=v.length;D<V;D++){const Q=v[D];if(g(Q)){const Z=x(w),vt=n.get(Q).__webglTexture;e.bindTexture(Z,vt),p(Z),e.unbindTexture()}}}const re=[],O=[];function Fe(w){if(w.samples>0){if(Vt(w)===!1){const v=w.textures,D=w.width,V=w.height;let Q=r.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=n.get(w),ct=v.length>1;if(ct)for(let xt=0;xt<v.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<v.length;xt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);const Yt=n.get(v[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,D,V,0,0,D,V,Q,r.NEAREST),l===!0&&(re.length=0,O.length=0,re.push(r.COLOR_ATTACHMENT0+xt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(re.push(Z),O.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let xt=0;xt<v.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);const Yt=n.get(v[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const v=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function Ht(w){return Math.min(i.maxSamples,w.samples)}function Vt(w){const v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(w){const v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function oe(w,v){const D=w.colorSpace,V=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==He&&D!==jn&&(Wt.getTransfer(D)===ie?(V!==en||Q!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),v}function j(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Pt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Vt}function Zg(r,t){function e(n,i=jn){let s;const o=Wt.getTransfer(i);if(n===On)return r.UNSIGNED_BYTE;if(n===$a)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return r.BYTE;if(n===Uh)return r.SHORT;if(n===Fs)return r.UNSIGNED_SHORT;if(n===ja)return r.INT;if(n===mi)return r.UNSIGNED_INT;if(n===un)return r.FLOAT;if(n===Ws)return r.HALF_FLOAT;if(n===Oh)return r.ALPHA;if(n===Fh)return r.RGB;if(n===en)return r.RGBA;if(n===Bh)return r.LUMINANCE;if(n===kh)return r.LUMINANCE_ALPHA;if(n===Xi)return r.DEPTH_COMPONENT;if(n===Qi)return r.DEPTH_STENCIL;if(n===Gr)return r.RED;if(n===Ja)return r.RED_INTEGER;if(n===zh)return r.RG;if(n===Qa)return r.RG_INTEGER;if(n===tl)return r.RGBA_INTEGER;if(n===Pr||n===Lr||n===Ir||n===Dr)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===fa||n===da||n===pa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ma||n===ga)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_a)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ta||n===wa||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===La)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ur||n===Ia||n===Da)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ur)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Ua||n===Na||n===Oa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ur)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Jg extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class se extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qg={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class n_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Te,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ti({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i_ extends os{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const _=new n_,g=e.getContextAttributes();let p=null,x=null;const M=[],y=[],L=new ut;let E=null;const A=new ze;A.viewport=new jt;const R=new ze;R.viewport=new jt;const b=[A,R],S=new Jg;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=M[q];return et===void 0&&(et=new To,M[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=M[q];return et===void 0&&(et=new To,M[q]=et),et.getGripSpace()},this.getHand=function(q){let et=M[q];return et===void 0&&(et=new To,M[q]=et),et.getHandSpace()};function B(q){const et=y.indexOf(q.inputSource);if(et===-1)return;const lt=M[et];lt!==void 0&&(lt.update(q.inputSource,q.frame,c||o),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",H);for(let q=0;q<M.length;q++){const et=y[q];et!==null&&(y[q]=null,M[q].disconnect(et))}P=null,N=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",I),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new gi(d.framebufferWidth,d.framebufferHeight,{format:en,type:On,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,lt=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Qi:Xi,lt=g.stencil?Ji:mi);const dt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new gi(f.textureWidth,f.textureHeight,{format:en,type:On,depthTexture:new eu(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(q){for(let et=0;et<q.removed.length;et++){const lt=q.removed[et],tt=y.indexOf(lt);tt>=0&&(y[tt]=null,M[tt].disconnect(lt))}for(let et=0;et<q.added.length;et++){const lt=q.added[et];let tt=y.indexOf(lt);if(tt===-1){for(let St=0;St<M.length;St++)if(St>=y.length){y.push(lt),tt=St;break}else if(y[St]===null){y[St]=lt,tt=St;break}if(tt===-1)break}const dt=M[tt];dt&&dt.connect(lt)}}const z=new C,J=new C;function W(q,et,lt){z.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(lt.matrixWorld);const tt=z.distanceTo(J),dt=et.projectionMatrix.elements,St=lt.projectionMatrix.elements,Pt=dt[14]/(dt[10]-1),qt=dt[14]/(dt[10]+1),zt=(dt[9]+1)/dt[5],re=(dt[9]-1)/dt[5],O=(dt[8]-1)/dt[0],Fe=(St[8]+1)/St[0],Ht=Pt*O,Vt=Pt*Fe,Ct=tt/(-O+Fe),oe=Ct*-O;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(oe),q.translateZ(Ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),dt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const j=Pt+Ct,w=qt+Ct,v=Ht-oe,D=Vt+(tt-oe),V=zt*qt/w*j,Q=re*qt/w*j;q.projectionMatrix.makePerspective(v,D,V,Q,j,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let et=q.near,lt=q.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(lt=_.depthFar)),S.near=R.near=A.near=et,S.far=R.far=A.far=lt,(P!==S.near||N!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,N=S.far),A.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,S.layers.mask=A.layers.mask|R.layers.mask;const tt=q.parent,dt=S.cameras;it(S,tt);for(let St=0;St<dt.length;St++)it(dt[St],tt);dt.length===2?W(S,A,R):S.projectionMatrix.copy(A.projectionMatrix),rt(q,S,tt)};function rt(q,et,lt){lt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ts*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let _t=null;function $(q,et){if(h=et.getViewerPose(c||o),m=et,h!==null){const lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let tt=!1;lt.length!==S.cameras.length&&(S.cameras.length=0,tt=!0);for(let St=0;St<lt.length;St++){const Pt=lt[St];let qt=null;if(d!==null)qt=d.getViewport(Pt);else{const re=u.getViewSubImage(f,Pt);qt=re.viewport,St===0&&(t.setRenderTargetTextures(x,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(x))}let zt=b[St];zt===void 0&&(zt=new ze,zt.layers.enable(St),zt.viewport=new jt,b[St]=zt),zt.matrix.fromArray(Pt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Pt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(qt.x,qt.y,qt.width,qt.height),St===0&&(S.matrix.copy(zt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),tt===!0&&S.cameras.push(zt)}const dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const St=u.getDepthInformation(lt[0]);St&&St.isValid&&St.texture&&_.init(t,St,i.renderState)}}for(let lt=0;lt<M.length;lt++){const tt=y[lt],dt=M[lt];tt!==null&&dt!==void 0&&dt.update(tt,et,c||o)}_t&&_t(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}const st=new tu;st.setAnimationLoop($),this.setAnimationLoop=function(q){_t=q},this.dispose=function(){}}}const ai=new je,s_=new It;function r_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ge&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ge&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,ai.copy(y),ai.x*=-1,ai.y*=-1,ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),g.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(ai)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const y=M.program;n.uniformBlockBinding(x,y)}function c(x,M){let y=i[x.id];y===void 0&&(m(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",g));const L=M.program;n.updateUBOMapping(x,L);const E=t.render.frame;s[x.id]!==E&&(f(x),s[x.id]=E)}function h(x){const M=u();x.__bindingPointIndex=M;const y=r.createBuffer(),L=x.__size,E=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,L,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=i[x.id],y=x.uniforms,L=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,A=y.length;E<A;E++){const R=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,S=R.length;b<S;b++){const P=R[b];if(d(P,E,b,L)===!0){const N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let H=0;H<B.length;H++){const z=B[H],J=_(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,N+I,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(x,M,y,L){const E=x.value,A=M+"_"+y;if(L[A]===void 0)return typeof E=="number"||typeof E=="boolean"?L[A]=E:L[A]=E.clone(),!0;{const R=L[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return L[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(x){const M=x.uniforms;let y=0;const L=16;for(let A=0,R=M.length;A<R;A++){const b=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,P=b.length;S<P;S++){const N=b[S],B=Array.isArray(N.value)?N.value:[N.value];for(let I=0,H=B.length;I<H;I++){const z=B[I],J=_(z),W=y%L,it=W%J.boundary,rt=W+it;y+=it,rt!==0&&L-rt<J.storage&&(y+=L-rt),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=J.storage}}}const E=y%L;return E>0&&(y+=L-E),x.__size=y,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class a_{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=Qn,this.toneMappingExposure=1;const y=this;let L=!1,E=0,A=0,R=null,b=-1,S=null;const P=new jt,N=new jt;let B=null;const I=new bt(0);let H=0,z=e.width,J=e.height,W=1,it=null,rt=null;const _t=new jt(0,0,z,J),$=new jt(0,0,z,J);let st=!1;const q=new nl;let et=!1,lt=!1;const tt=new It,dt=new It,St=new C,Pt=new jt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function re(){return R===null?W:1}let O=n;function Fe(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ya}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),O===null){const F="webgl2";if(O=Fe(F,T),O===null)throw Fe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ht,Vt,Ct,oe,j,w,v,D,V,Q,Z,vt,ct,xt,Yt,ot,yt,Lt,Dt,Mt,Xt,Bt,he,U;function ft(){Ht=new f0(O),Ht.init(),Bt=new Zg(O,Ht),Vt=new o0(O,Ht,t,Bt),Ct=new Kg(O,Ht),Vt.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),oe=new m0(O),j=new Dg,w=new $g(O,Ht,Ct,j,Vt,Bt,oe),v=new l0(y),D=new u0(y),V=new Sd(O),he=new s0(O,V),Q=new d0(O,V,oe,he),Z=new _0(O,Q,V,oe),Dt=new g0(O,Vt,w),ot=new a0(j),vt=new Ig(y,v,D,Ht,Vt,he,ot),ct=new r_(y,j),xt=new Ng,Yt=new Hg(Ht),Lt=new i0(y,v,D,Ct,Z,d,l),yt=new qg(y,Z,Vt),U=new o_(O,oe,Vt,Ct),Mt=new r0(O,Ht,oe),Xt=new p0(O,Ht,oe),oe.programs=vt.programs,y.capabilities=Vt,y.extensions=Ht,y.properties=j,y.renderLists=xt,y.shadowMap=yt,y.state=Ct,y.info=oe}ft();const K=new i_(y,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(z,J,!1))},this.getSize=function(T){return T.set(z,J)},this.setSize=function(T,F,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,J=F,e.width=Math.floor(T*W),e.height=Math.floor(F*W),G===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(z*W,J*W).floor()},this.setDrawingBufferSize=function(T,F,G){z=T,J=F,W=G,e.width=Math.floor(T*G),e.height=Math.floor(F*G),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,F,G,X){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,F,G,X),Ct.viewport(P.copy(_t).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy($)},this.setScissor=function(T,F,G,X){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,F,G,X),Ct.scissor(N.copy($).multiplyScalar(W).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(T){Ct.setScissorTest(st=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){rt=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(T=!0,F=!0,G=!0){let X=0;if(T){let k=!1;if(R!==null){const at=R.texture.format;k=at===tl||at===Qa||at===Ja}if(k){const at=R.texture.type,mt=at===On||at===mi||at===Fs||at===Ji||at===$a||at===Za,Tt=Lt.getClearColor(),wt=Lt.getClearAlpha(),Ut=Tt.r,Ot=Tt.g,Et=Tt.b;mt?(m[0]=Ut,m[1]=Ot,m[2]=Et,m[3]=wt,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=Ut,_[1]=Ot,_[2]=Et,_[3]=wt,O.clearBufferiv(O.COLOR,0,_))}else X|=O.COLOR_BUFFER_BIT}F&&(X|=O.DEPTH_BUFFER_BIT),G&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),Yt.dispose(),j.dispose(),v.dispose(),D.dispose(),Z.dispose(),he.dispose(),U.dispose(),vt.dispose(),K.dispose(),K.removeEventListener("sessionstart",bl),K.removeEventListener("sessionend",Tl),ei.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const T=oe.autoReset,F=yt.enabled,G=yt.autoUpdate,X=yt.needsUpdate,k=yt.type;ft(),oe.autoReset=T,yt.enabled=F,yt.autoUpdate=G,yt.needsUpdate=X,yt.type=k}function pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){const F=T.target;F.removeEventListener("dispose",Nt),xe(F)}function xe(T){Le(T),j.remove(T)}function Le(T){const F=j.get(T).programs;F!==void 0&&(F.forEach(function(G){vt.releaseProgram(G)}),T.isShaderMaterial&&vt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,G,X,k,at){F===null&&(F=qt);const mt=k.isMesh&&k.matrixWorld.determinant()<0,Tt=ku(T,F,G,X,k);Ct.setMaterial(X,mt);let wt=G.index,Ut=1;if(X.wireframe===!0){if(wt=Q.getWireframeAttribute(G),wt===void 0)return;Ut=2}const Ot=G.drawRange,Et=G.attributes.position;let Kt=Ot.start*Ut,ue=(Ot.start+Ot.count)*Ut;at!==null&&(Kt=Math.max(Kt,at.start*Ut),ue=Math.min(ue,(at.start+at.count)*Ut)),wt!==null?(Kt=Math.max(Kt,0),ue=Math.min(ue,wt.count)):Et!=null&&(Kt=Math.max(Kt,0),ue=Math.min(ue,Et.count));const pe=ue-Kt;if(pe<0||pe===1/0)return;he.setup(k,X,Tt,G,wt);let Ve,Zt=Mt;if(wt!==null&&(Ve=V.get(wt),Zt=Xt,Zt.setIndex(Ve)),k.isMesh)X.wireframe===!0?(Ct.setLineWidth(X.wireframeLinewidth*re()),Zt.setMode(O.LINES)):Zt.setMode(O.TRIANGLES);else if(k.isLine){let At=X.linewidth;At===void 0&&(At=1),Ct.setLineWidth(At*re()),k.isLineSegments?Zt.setMode(O.LINES):k.isLineLoop?Zt.setMode(O.LINE_LOOP):Zt.setMode(O.LINE_STRIP)}else k.isPoints?Zt.setMode(O.POINTS):k.isSprite&&Zt.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Zt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Zt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const At=k._multiDrawStarts,bn=k._multiDrawCounts,Jt=k._multiDrawCount,sn=wt?V.get(wt).bytesPerElement:1,_i=j.get(X).currentProgram.getUniforms();for(let We=0;We<Jt;We++)_i.setValue(O,"_gl_DrawID",We),Zt.render(At[We]/sn,bn[We])}else if(k.isInstancedMesh)Zt.renderInstances(Kt,pe,k.count);else if(G.isInstancedBufferGeometry){const At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,bn=Math.min(G.instanceCount,At);Zt.renderInstances(Kt,pe,bn)}else Zt.render(Kt,pe)};function Qt(T,F,G){T.transparent===!0&&T.side===Re&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,js(T,F,G),T.side=Nn,T.needsUpdate=!0,js(T,F,G),T.side=Re):js(T,F,G)}this.compile=function(T,F,G=null){G===null&&(G=T),p=Yt.get(G),p.init(F),M.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const at=k.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){const Tt=at[mt];Qt(Tt,G,k),X.add(Tt)}else Qt(at,G,k),X.add(at)}),M.pop(),p=null,X},this.compileAsync=function(T,F,G=null){const X=this.compile(T,F,G);return new Promise(k=>{function at(){if(X.forEach(function(mt){j.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){k(T);return}setTimeout(at,10)}Ht.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let nn=null;function Sn(T){nn&&nn(T)}function bl(){ei.stop()}function Tl(){ei.start()}const ei=new tu;ei.setAnimationLoop(Sn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(T){nn=T,K.setAnimationLoop(T),T===null?ei.stop():ei.start()},K.addEventListener("sessionstart",bl),K.addEventListener("sessionend",Tl),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,F,R),p=Yt.get(T,M.length),p.init(F),M.push(p),dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(dt),lt=this.localClippingEnabled,et=ot.init(this.clippingPlanes,lt),g=xt.get(T,x.length),g.init(),x.push(g),K.enabled===!0&&K.isPresenting===!0){const at=y.xr.getDepthSensingMesh();at!==null&&jr(at,F,-1/0,y.sortObjects)}jr(T,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(it,rt),zt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,zt&&Lt.addToRenderList(g,T),this.info.render.frame++,et===!0&&ot.beginShadows();const G=p.state.shadowsArray;yt.render(G,T,F),et===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const at=F.cameras;if(k.length>0)for(let mt=0,Tt=at.length;mt<Tt;mt++){const wt=at[mt];El(X,k,T,wt)}zt&&Lt.render(T);for(let mt=0,Tt=at.length;mt<Tt;mt++){const wt=at[mt];wl(g,T,wt,wt.viewport)}}else k.length>0&&El(X,k,T,F),zt&&Lt.render(T),wl(g,T,F);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,F),he.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function jr(T,F,G,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){X&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(dt);const mt=Z.update(T),Tt=T.material;Tt.visible&&g.push(T,mt,Tt,G,Pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const mt=Z.update(T),Tt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Pt.copy(mt.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(dt)),Array.isArray(Tt)){const wt=mt.groups;for(let Ut=0,Ot=wt.length;Ut<Ot;Ut++){const Et=wt[Ut],Kt=Tt[Et.materialIndex];Kt&&Kt.visible&&g.push(T,mt,Kt,G,Pt.z,Et)}}else Tt.visible&&g.push(T,mt,Tt,G,Pt.z,null)}}const at=T.children;for(let mt=0,Tt=at.length;mt<Tt;mt++)jr(at[mt],F,G,X)}function wl(T,F,G,X){const k=T.opaque,at=T.transmissive,mt=T.transparent;p.setupLightsView(G),et===!0&&ot.setGlobalState(y.clippingPlanes,G),X&&Ct.viewport(P.copy(X)),k.length>0&&Ks(k,F,G),at.length>0&&Ks(at,F,G),mt.length>0&&Ks(mt,F,G),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function El(T,F,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new gi(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Ws:On,minFilter:In,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const at=p.state.transmissionRenderTarget[X.id],mt=X.viewport||P;at.setSize(mt.z,mt.w);const Tt=y.getRenderTarget();y.setRenderTarget(at),y.getClearColor(I),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),zt&&Lt.render(G);const wt=y.toneMapping;y.toneMapping=Qn;const Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),et===!0&&ot.setGlobalState(y.clippingPlanes,X),Ks(T,G,X),w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Et=0,Kt=F.length;Et<Kt;Et++){const ue=F[Et],pe=ue.object,Ve=ue.geometry,Zt=ue.material,At=ue.group;if(Zt.side===Re&&pe.layers.test(X.layers)){const bn=Zt.side;Zt.side=Ge,Zt.needsUpdate=!0,Al(pe,G,X,Ve,Zt,At),Zt.side=bn,Zt.needsUpdate=!0,Ot=!0}}Ot===!0&&(w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at))}y.setRenderTarget(Tt),y.setClearColor(I,H),Ut!==void 0&&(X.viewport=Ut),y.toneMapping=wt}function Ks(T,F,G){const X=F.isScene===!0?F.overrideMaterial:null;for(let k=0,at=T.length;k<at;k++){const mt=T[k],Tt=mt.object,wt=mt.geometry,Ut=X===null?mt.material:X,Ot=mt.group;Tt.layers.test(G.layers)&&Al(Tt,F,G,wt,Ut,Ot)}}function Al(T,F,G,X,k,at){T.onBeforeRender(y,F,G,X,k,at),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(y,F,G,X,T,at),k.transparent===!0&&k.side===Re&&k.forceSinglePass===!1?(k.side=Ge,k.needsUpdate=!0,y.renderBufferDirect(G,F,X,k,T,at),k.side=Nn,k.needsUpdate=!0,y.renderBufferDirect(G,F,X,k,T,at),k.side=Re):y.renderBufferDirect(G,F,X,k,T,at),T.onAfterRender(y,F,G,X,k,at)}function js(T,F,G){F.isScene!==!0&&(F=qt);const X=j.get(T),k=p.state.lights,at=p.state.shadowsArray,mt=k.state.version,Tt=vt.getParameters(T,k.state,at,F,G),wt=vt.getProgramCacheKey(Tt);let Ut=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?D:v).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Nt),Ut=new Map,X.programs=Ut);let Ot=Ut.get(wt);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===mt)return Cl(T,Tt),Ot}else Tt.uniforms=vt.getUniforms(T),T.onBeforeCompile(Tt,y),Ot=vt.acquireProgram(Tt,wt),Ut.set(wt,Ot),X.uniforms=Tt.uniforms;const Et=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=ot.uniform),Cl(T,Tt),X.needsLights=Hu(T),X.lightsStateVersion=mt,X.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.lightProbe.value=k.state.probe,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.directionalShadowMap.value=k.state.directionalShadowMap,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotShadowMap.value=k.state.spotShadowMap,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMap.value=k.state.pointShadowMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function Rl(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Cl(T,F){const G=j.get(T);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function ku(T,F,G,X,k){F.isScene!==!0&&(F=qt),w.resetTextureUnits();const at=F.fog,mt=X.isMeshStandardMaterial?F.environment:null,Tt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:He,wt=(X.isMeshStandardMaterial?D:v).get(X.envMap||mt),Ut=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ot=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Et=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color;let pe=Qn;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pe=y.toneMapping);const Ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Zt=Ve!==void 0?Ve.length:0,At=j.get(X),bn=p.state.lights;if(et===!0&&(lt===!0||T!==S)){const $e=T===S&&X.id===b;ot.setState(X,T,$e)}let Jt=!1;X.version===At.__version?(At.needsLights&&At.lightsStateVersion!==bn.state.version||At.outputColorSpace!==Tt||k.isBatchedMesh&&At.batching===!1||!k.isBatchedMesh&&At.batching===!0||k.isBatchedMesh&&At.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&At.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&At.instancing===!1||!k.isInstancedMesh&&At.instancing===!0||k.isSkinnedMesh&&At.skinning===!1||!k.isSkinnedMesh&&At.skinning===!0||k.isInstancedMesh&&At.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&At.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&At.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&At.instancingMorph===!1&&k.morphTexture!==null||At.envMap!==wt||X.fog===!0&&At.fog!==at||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==ot.numPlanes||At.numIntersection!==ot.numIntersection)||At.vertexAlphas!==Ut||At.vertexTangents!==Ot||At.morphTargets!==Et||At.morphNormals!==Kt||At.morphColors!==ue||At.toneMapping!==pe||At.morphTargetsCount!==Zt)&&(Jt=!0):(Jt=!0,At.__version=X.version);let sn=At.currentProgram;Jt===!0&&(sn=js(X,F,k));let _i=!1,We=!1,us=!1;const me=sn.getUniforms(),gn=At.uniforms;if(Ct.useProgram(sn.program)&&(_i=!0,We=!0,us=!0),X.id!==b&&(b=X.id,We=!0),_i||S!==T){Ct.buffers.depth.getReversed()?(tt.copy(T.projectionMatrix),Zf(tt),Jf(tt),me.setValue(O,"projectionMatrix",tt)):me.setValue(O,"projectionMatrix",T.projectionMatrix),me.setValue(O,"viewMatrix",T.matrixWorldInverse);const kn=me.map.cameraPosition;kn!==void 0&&kn.setValue(O,St.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,We=!0,us=!0)}if(k.isSkinnedMesh){me.setOptional(O,k,"bindMatrix"),me.setOptional(O,k,"bindMatrixInverse");const $e=k.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),me.setValue(O,"boneTexture",$e.boneTexture,w))}k.isBatchedMesh&&(me.setOptional(O,k,"batchingTexture"),me.setValue(O,"batchingTexture",k._matricesTexture,w),me.setOptional(O,k,"batchingIdTexture"),me.setValue(O,"batchingIdTexture",k._indirectTexture,w),me.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&me.setValue(O,"batchingColorTexture",k._colorsTexture,w));const fs=G.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&Dt.update(k,G,sn),(We||At.receiveShadow!==k.receiveShadow)&&(At.receiveShadow=k.receiveShadow,me.setValue(O,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(gn.envMap.value=wt,gn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),We&&(me.setValue(O,"toneMappingExposure",y.toneMappingExposure),At.needsLights&&zu(gn,us),at&&X.fog===!0&&ct.refreshFogUniforms(gn,at),ct.refreshMaterialUniforms(gn,X,W,J,p.state.transmissionRenderTarget[T.id]),Nr.upload(O,Rl(At),gn,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nr.upload(O,Rl(At),gn,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(O,"center",k.center),me.setValue(O,"modelViewMatrix",k.modelViewMatrix),me.setValue(O,"normalMatrix",k.normalMatrix),me.setValue(O,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const $e=X.uniformsGroups;for(let kn=0,zn=$e.length;kn<zn;kn++){const Pl=$e[kn];U.update(Pl,sn),U.bind(Pl,sn)}}return sn}function zu(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Hu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,G){j.get(T.texture).__webglTexture=F,j.get(T.depthTexture).__webglTexture=G;const X=j.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const G=j.get(T);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,G=0){R=T,E=F,A=G;let X=!0,k=null,at=!1,mt=!1;if(T){const wt=j.get(T);if(wt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(wt.__hasExternalTextures)w.rebindTextures(T,j.get(T.texture).__webglTexture,j.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Et=T.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&j.has(Et)&&(T.width!==Et.image.width||T.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}const Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const Ot=j.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?k=Ot[F][G]:k=Ot[F],at=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?k=j.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?k=Ot[G]:k=Ot,P.copy(T.viewport),N.copy(T.scissor),B=T.scissorTest}else P.copy(_t).multiplyScalar(W).floor(),N.copy($).multiplyScalar(W).floor(),B=st;if(Ct.bindFramebuffer(O.FRAMEBUFFER,k)&&X&&Ct.drawBuffers(T,k),Ct.viewport(P),Ct.scissor(N),Ct.setScissorTest(B),at){const wt=j.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,G)}else if(mt){const wt=j.get(T.texture),Ut=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,G||0,Ut)}b=-1},this.readRenderTargetPixels=function(T,F,G,X,k,at,mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){Ct.bindFramebuffer(O.FRAMEBUFFER,Tt);try{const wt=T.texture,Ut=wt.format,Ot=wt.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&G>=0&&G<=T.height-k&&O.readPixels(F,G,X,k,Bt.convert(Ut),Bt.convert(Ot),at)}finally{const wt=R!==null?j.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(O.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,F,G,X,k,at,mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){const wt=T.texture,Ut=wt.format,Ot=wt.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-X&&G>=0&&G<=T.height-k){Ct.bindFramebuffer(O.FRAMEBUFFER,Tt);const Et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Et),O.bufferData(O.PIXEL_PACK_BUFFER,at.byteLength,O.STREAM_READ),O.readPixels(F,G,X,k,Bt.convert(Ut),Bt.convert(Ot),0);const Kt=R!==null?j.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(O.FRAMEBUFFER,Kt);const ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await $f(O,ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,at),O.deleteBuffer(Et),O.deleteSync(ue),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,G=0){T.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-G),k=Math.floor(T.image.width*X),at=Math.floor(T.image.height*X),mt=F!==null?F.x:0,Tt=F!==null?F.y:0;w.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,mt,Tt,k,at),Ct.unbindTexture()},this.copyTextureToTexture=function(T,F,G=null,X=null,k=0){T.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],F=arguments[2],k=arguments[3]||0,G=null);let at,mt,Tt,wt,Ut,Ot,Et,Kt,ue;const pe=T.isCompressedTexture?T.mipmaps[k]:T.image;G!==null?(at=G.max.x-G.min.x,mt=G.max.y-G.min.y,Tt=G.isBox3?G.max.z-G.min.z:1,wt=G.min.x,Ut=G.min.y,Ot=G.isBox3?G.min.z:0):(at=pe.width,mt=pe.height,Tt=pe.depth||1,wt=0,Ut=0,Ot=0),X!==null?(Et=X.x,Kt=X.y,ue=X.z):(Et=0,Kt=0,ue=0);const Ve=Bt.convert(F.format),Zt=Bt.convert(F.type);let At;F.isData3DTexture?(w.setTexture3D(F,0),At=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),At=O.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),At=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const bn=O.getParameter(O.UNPACK_ROW_LENGTH),Jt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),sn=O.getParameter(O.UNPACK_SKIP_PIXELS),_i=O.getParameter(O.UNPACK_SKIP_ROWS),We=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,wt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ot);const us=T.isDataArrayTexture||T.isData3DTexture,me=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const gn=j.get(T),fs=j.get(F),$e=j.get(gn.__renderTarget),kn=j.get(fs.__renderTarget);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,$e.__webglFramebuffer),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let zn=0;zn<Tt;zn++)us&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,j.get(T).__webglTexture,k,Ot+zn),T.isDepthTexture?(me&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,j.get(F).__webglTexture,k,ue+zn),O.blitFramebuffer(wt,Ut,at,mt,Et,Kt,at,mt,O.DEPTH_BUFFER_BIT,O.NEAREST)):me?O.copyTexSubImage3D(At,k,Et,Kt,ue+zn,wt,Ut,at,mt):O.copyTexSubImage2D(At,k,Et,Kt,ue+zn,wt,Ut,at,mt);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else me?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(At,k,Et,Kt,ue,at,mt,Tt,Ve,Zt,pe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(At,k,Et,Kt,ue,at,mt,Tt,Ve,pe.data):O.texSubImage3D(At,k,Et,Kt,ue,at,mt,Tt,Ve,Zt,pe):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,k,Et,Kt,at,mt,Ve,Zt,pe.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,k,Et,Kt,pe.width,pe.height,Ve,pe.data):O.texSubImage2D(O.TEXTURE_2D,k,Et,Kt,at,mt,Ve,Zt,pe);O.pixelStorei(O.UNPACK_ROW_LENGTH,bn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Jt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,sn),O.pixelStorei(O.UNPACK_SKIP_ROWS,_i),O.pixelStorei(O.UNPACK_SKIP_IMAGES,We),k===0&&F.generateMipmaps&&O.generateMipmap(At),Ct.unbindTexture()},this.copyTextureToTexture3D=function(T,F,G=null,X=null,k=0){return T.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,T=arguments[2],F=arguments[3],k=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,G,X,k)},this.initRenderTarget=function(T){j.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),Ct.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,Ct.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}class rl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new rl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class l_ extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ou{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Br,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new C;class Hs{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ol extends Ke{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ii;const _s=new C,Di=new C,Ui=new C,Ni=new ut,xs=new ut,au=new It,gr=new C,vs=new C,_r=new C,Ic=new ut,wo=new ut,Dc=new ut;class lu extends de{constructor(t=new ol){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ou(e,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new Hs(n,3,0,!1)),Ii.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=Ii,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ui.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Ui.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;xr(gr.set(-.5,-.5,0),Ui,o,Di,i,s),xr(vs.set(.5,-.5,0),Ui,o,Di,i,s),xr(_r.set(.5,.5,0),Ui,o,Di,i,s),Ic.set(0,0),wo.set(1,0),Dc.set(1,1);let a=t.ray.intersectTriangle(gr,vs,_r,!1,_s);if(a===null&&(xr(vs.set(-.5,.5,0),Ui,o,Di,i,s),wo.set(0,1),a=t.ray.intersectTriangle(gr,_r,vs,!1,_s),a===null))return;const l=t.ray.origin.distanceTo(_s);l<t.near||l>t.far||e.push({distance:l,point:_s.clone(),uv:tn.getInterpolation(_s,gr,vs,_r,Ic,wo,Dc,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xr(r,t,e,n,i,s){Ni.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(xs.x=s*Ni.x-i*Ni.y,xs.y=i*Ni.x+s*Ni.y):xs.copy(Ni),r.copy(t),r.x+=xs.x,r.y+=xs.y,r.applyMatrix4(au)}const Uc=new C,Nc=new jt,Oc=new jt,c_=new C,Fc=new It,vr=new C,Eo=new vn,Bc=new It,Ao=new qr;class h_ extends Rt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vr),this.boundingBox.expandByPoint(vr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vr),this.boundingSphere.expandByPoint(vr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),t.ray.intersectsSphere(Eo)!==!1&&(Bc.copy(i).invert(),Ao.copy(t.ray).applyMatrix4(Bc),!(this.boundingBox!==null&&Ao.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ao)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Nc.fromBufferAttribute(i.attributes.skinIndex,t),Oc.fromBufferAttribute(i.attributes.skinWeight,t),Uc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Oc.getComponent(s);if(o!==0){const a=Nc.getComponent(s);Fc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(c_.copy(Uc).applyMatrix4(Fc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class cu extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}}class al extends Te{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Pe,h=Pe,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kc=new It,u_=new It;class ll{constructor(t=[],e=[]){this.uuid=dn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:u_;kc.multiplyMatrices(a,e[s]),kc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ll(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new al(e,t,t,en,un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new cu),this.bones.push(o),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ha extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Oi=new It,zc=new It,yr=[],Hc=new pn,f_=new It,ys=new Rt,Ms=new vn;class Or extends Rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,f_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Hc.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Hc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Ms.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oi),zc.multiplyMatrices(n,Oi),ys.matrixWorld=zc,ys.raycast(t,yr);for(let o=0,a=yr.length;o<a;o++){const l=yr[o];l.instanceId=s,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(i*this.count),i,this.count,Gr,un));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class hu extends Ke{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zr=new C,Hr=new C,Vc=new It,Ss=new qr,Mr=new vn,Ro=new C,Gc=new C;class cl extends de{constructor(t=new _e,e=new hu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)zr.fromBufferAttribute(e,i-1),Hr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zr.distanceTo(Hr);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=s,t.ray.intersectsSphere(Mr)===!1)return;Vc.copy(i).invert(),Ss.copy(t.ray).applyMatrix4(Vc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=h.getX(_),x=h.getX(_+1),M=Sr(this,t,Ss,l,p,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(d),p=Sr(this,t,Ss,l,_,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=Sr(this,t,Ss,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Sr(this,t,Ss,l,m-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Sr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(zr.fromBufferAttribute(o,i),Hr.fromBufferAttribute(o,s),e.distanceSqToSegment(zr,Hr,Ro,Gc)>n)return;Ro.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Ro);if(!(l<t.near||l>t.far))return{distance:l,point:Gc.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Wc=new C,Xc=new C;class d_ extends cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Wc.fromBufferAttribute(e,i),Xc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wc.distanceTo(Xc);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class p_ extends cl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class uu extends Ke{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const qc=new It,Va=new qr,br=new vn,Tr=new C;class m_ extends de{constructor(t=new _e,e=new uu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=s,t.ray.intersectsSphere(br)===!1)return;qc.copy(i).invert(),Va.copy(t.ray).applyMatrix4(qc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);Tr.fromBufferAttribute(u,g),Yc(Tr,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Tr.fromBufferAttribute(u,m),Yc(Tr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Yc(r,t,e,n,i,s,o){const a=Va.distanceSqToPoint(r);if(a<e){const l=new C;Va.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class hl extends Te{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ut:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,i=[],s=[],o=[],a=new C,l=new It;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new C)}s[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(be(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(be(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ul extends yn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class g_ extends ul{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const wr=new C,Co=new fl,Po=new fl,Lo=new fl;class __ extends yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(wr.subVectors(i[0],i[1]).add(i[0]),c=wr);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(wr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=wr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Co.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),Po.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),Lo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Po.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Co.calc(l),Po.calc(l),Lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Kc(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function x_(r,t){const e=1-r;return e*e*t}function v_(r,t){return 2*(1-r)*r*t}function y_(r,t){return r*r*t}function Is(r,t,e,n){return x_(r,t)+v_(r,e)+y_(r,n)}function M_(r,t){const e=1-r;return e*e*e*t}function S_(r,t){const e=1-r;return 3*e*e*r*t}function b_(r,t){return 3*(1-r)*r*r*t}function T_(r,t){return r*r*r*t}function Ds(r,t,e,n,i){return M_(r,t)+S_(r,e)+b_(r,n)+T_(r,i)}class fu extends yn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,i.x,s.x,o.x,a.x),Ds(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class w_ extends yn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,i.x,s.x,o.x,a.x),Ds(t,i.y,s.y,o.y,a.y),Ds(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class du extends yn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class E_ extends yn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends yn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Is(t,i.x,s.x,o.x),Is(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A_ extends yn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Is(t,i.x,s.x,o.x),Is(t,i.y,s.y,o.y),Is(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Kc(a,l.x,c.x,h.x,u.x),Kc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var jc=Object.freeze({__proto__:null,ArcCurve:g_,CatmullRomCurve3:__,CubicBezierCurve:fu,CubicBezierCurve3:w_,EllipseCurve:ul,LineCurve:du,LineCurve3:E_,QuadraticBezierCurve:pu,QuadraticBezierCurve3:A_,SplineCurve:mu});class R_ extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new jc[i.type]().fromJSON(i))}return this}}class C_ extends R_{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new du(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new pu(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new fu(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new mu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new ul(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class dl extends _e{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=be(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,f=new ut,d=new C,m=new C,_=new C;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){const M=n+x*h*i,y=Math.sin(M),L=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*L,o.push(u.x,u.y,u.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);const A=l[3*E+0]*y,R=l[3*E+1],b=l[3*E+0]*L;c.push(A,R,b)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const y=M+x*t.length,L=y,E=y+t.length,A=y+t.length+1,R=y+1;s.push(L,E,R),s.push(A,R,E)}this.setIndex(s),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.points,t.segments,t.phiStart,t.phiLength)}}class Us extends dl{constructor(t=1,e=1,n=4,i=8){const s=new C_;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Us(t.radius,t.length,t.capSegments,t.radialSegments)}}class pl extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new C,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xs extends _e{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function x(){const y=new C,L=new C;let E=0;const A=(e-t)/n;for(let R=0;R<=s;R++){const b=[],S=R/s,P=S*(e-t)+t;for(let N=0;N<=i;N++){const B=N/i,I=B*l+a,H=Math.sin(I),z=Math.cos(I);L.x=P*H,L.y=-S*n+g,L.z=P*z,u.push(L.x,L.y,L.z),y.set(H,A,z).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-S),b.push(m++)}_.push(b)}for(let R=0;R<i;R++)for(let b=0;b<s;b++){const S=_[b][R],P=_[b+1][R],N=_[b+1][R+1],B=_[b][R+1];(t>0||b!==0)&&(h.push(S,P,B),E+=3),(e>0||b!==s-1)&&(h.push(P,N,B),E+=3)}c.addGroup(p,E,0),p+=E}function M(y){const L=m,E=new ut,A=new C;let R=0;const b=y===!0?t:e,S=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;const P=m;for(let N=0;N<=i;N++){const I=N/i*l+a,H=Math.cos(I),z=Math.sin(I);A.x=b*z,A.y=g*S,A.z=b*H,u.push(A.x,A.y,A.z),f.push(0,S,0),E.x=H*.5+.5,E.y=z*.5*S+.5,d.push(E.x,E.y),m++}for(let N=0;N<i;N++){const B=L+N,I=P+N;y===!0?h.push(I,I+1,B):h.push(I+1,I,B),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vs extends _e{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new C,m=new ut;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const x=p+g,M=x,y=x+n+1,L=x+n+2,E=x+1;a.push(M,y,E),a.push(y,L,E)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ce extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,f=new C,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const E=L/e;u.x=-t*Math.cos(i+E*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+E*s)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(E+y,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],y=h[p][x],L=h[p+1][x],E=h[p+1][x+1];(p!==0||o>0)&&d.push(M,y,E),(p!==n-1||l<Math.PI)&&d.push(y,L,E)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fn extends _e{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const _=m/i*s,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const _=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Se extends Ke{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mn extends Se{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gu extends Ke{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Io extends Ke{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Er(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function P_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function L_(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function $c(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function _u(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class qs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class I_ extends qs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ol:s=t,a=2*e-n;break;case Fl:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:o=t,l=2*n-e;break;case Fl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let L=0;L!==a;++L)s[L]=p*o[h+L]+x*o[c+L]+M*o[l+L]+y*o[u+L];return s}}class D_ extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class U_ extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Mn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new U_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new D_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new I_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case ks:e=this.InterpolantFactoryMethodLinear;break;case $r:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return $r}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&P_(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$r,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ks;class ls extends Mn{constructor(t,e,n){super(t,e,n)}}ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Bs;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;class xu extends Mn{}xu.prototype.ValueTypeName="color";class ns extends Mn{}ns.prototype.ValueTypeName="number";class N_ extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(s,0,o,c-a,o,c,l);return s}}class is extends Mn{InterpolantFactoryMethodLinear(t){return new N_(this.times,this.values,this.getValueSize(),t)}}is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;class cs extends Mn{constructor(t,e,n){super(t,e,n)}}cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Bs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;class ss extends Mn{}ss.prototype.ValueTypeName="vector";class O_{constructor(t="",e=-1,n=[],i=Mf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=dn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(B_(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=L_(l);l=$c(l,1,h),c=$c(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ns(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,_){if(d.length!==0){const g=[],p=[];_u(d,g,p,m),g.length!==0&&_.push(new u(f,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){const M=f[m];g.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new ns(".morphTargetInfluence["+_+"]",g,p))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(ss,d+".position",f,"pos",i),n(is,d+".quaternion",f,"rot",i),n(ss,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function F_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return ss;case"color":return xu;case"quaternion":return is;case"bool":case"boolean":return ls;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function B_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=F_(r.type);if(r.times===void 0){const e=[],n=[];_u(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Zn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class k_{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const z_=new k_;class hs{constructor(t){this.manager=t!==void 0?t:z_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}hs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cn={};class H_ extends Error{constructor(t,e){super(t),this.response=e}}class vu extends hs{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Zn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Cn[t]!==void 0){Cn[t].push({onLoad:e,onProgress:n,onError:i});return}Cn[t]=[],Cn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Cn[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{_+=y.byteLength;const L=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let E=0,A=h.length;E<A;E++){const R=h[E];R.onProgress&&R.onProgress(L)}p.enqueue(y),x()}},M=>{p.error(M)})}}});return new Response(g)}else throw new H_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Zn.add(t,c);const h=Cn[t];delete Cn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Cn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Cn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class V_ extends hs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Zn.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=zs("img");function l(){h(),Zn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class G_ extends hs{constructor(t){super(t)}load(t,e,n,i){const s=new Te,o=new V_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Kr extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class W_ extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new It,Zc=new C,Jc=new C;class ml{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zc),Jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jc),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class X_ extends ml{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ts*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class q_ extends Kr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new X_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Qc=new It,bs=new C,Uo=new C;class Y_ extends ml{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),Uo.copy(n.position),Uo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Uo),n.updateMatrixWorld(),i.makeTranslation(-bs.x,-bs.y,-bs.z),Qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc)}}class yu extends Kr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Y_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class K_ extends ml{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ga extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new K_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ns{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class j_ extends hs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Zn.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Zn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Zn.add(t,l),s.manager.itemStart(t)}}const gl="\\[\\]\\.:\\/",$_=new RegExp("["+gl+"]","g"),_l="[^"+gl+"]",Z_="[^"+gl.replace("\\.","")+"]",J_=/((?:WC+[\/:])*)/.source.replace("WC",_l),Q_=/(WCOD+)?/.source.replace("WCOD",Z_),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),nx=new RegExp("^"+J_+Q_+tx+ex+"$"),ix=["material","materials","bones","map"];class sx{constructor(t,e,n){const i=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ne{constructor(t,e,n){this.path=e,this.parsedPath=n||ne.parseTrackName(e),this.node=ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ne.Composite(t,e,n):new ne(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($_,"")}static parseTrackName(t){const e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);ix.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ne.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ne.Composite=sx;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ya);const Y={halfX:14,halfZ:7.5,floorHalfX:16.8,floorHalfZ:10.3,rimX:12.65,rimY:3.05,rimRadius:.33,rimTube:.035,backboardX:13.22,backboardHalfW:.92,backboardBottom:2.9,backboardTop:4,threeRadius:6.75,threeCornerZ:6.6,keyLength:5.8,keyHalfW:2.45,freeThrowR:1.8,centerCircleR:1.9,quarterSeconds:40,overtimeSeconds:20,shotClock:14,quarters:4,deadBallSeconds:.9,breakSeconds:1.5,playerMaxX:12.2,playerMaxZ:7};Y.threeCornerX=Math.sqrt(Y.threeRadius*Y.threeRadius-Y.threeCornerZ*Y.threeCornerZ);const Je={BOS:{id:"BOS",abbr:"PNE",city:"NORTHBAY",name:"PINES",attack:1,color:1018447,colorDark:678966,jersey:1015625,shorts:748092,trim:16777215,accent:3800970,trail:5111706,scoreBg:"#b21f2d",scoreBg2:"#6d0f18"},HOU:{id:"HOU",abbr:"FOX",city:"REDCLIFF",name:"FOXES",attack:-1,color:13775410,colorDark:9182236,jersey:13185072,shorts:10362912,trim:16765773,accent:16762173,trail:16742972,scoreBg:"#1f6fd0",scoreBg2:"#0b3a86"}},rx={BOS:[{number:11,skin:8014379,hair:1314830,hairStyle:"afro",height:1,accessory:null},{number:4,skin:14197626,hair:3875862,hairStyle:"short",height:.97,accessory:null},{number:9,skin:11037508,hair:1709074,hairStyle:"short",height:1.03,accessory:"headband"}],HOU:[{number:21,skin:14725258,hair:6964004,hairStyle:"short",height:.98,accessory:null},{number:3,skin:6240802,hair:986122,hairStyle:"bald",height:1.03,accessory:"headband"},{number:17,skin:12024398,hair:1183501,hairStyle:"afro",height:1,accessory:null}]},No={easy:{label:"简单",aiSpeed:4.35,aiShot:-.13,aiSteal:.09,aiReact:1.15,userBonus:.07,aiDunk:.72,shootProb:.4,aiCharge:"wild"},normal:{label:"普通",aiSpeed:4.9,aiShot:0,aiSteal:.16,aiReact:.8,userBonus:0,aiDunk:.86,shootProb:.52,aiCharge:"neutral"},hard:{label:"困难",aiSpeed:5.35,aiShot:.06,aiSteal:.24,aiReact:.58,userBonus:-.03,aiDunk:.93,shootProb:.64,aiCharge:"green"}},ae={chargeTime:.62,sweetMin:.55,sweetMax:.9,humanChargeTarget:1.07,sweetBonus:.16,fullPenalty:.16,hotWindowPad:.035,hotAIShot:.05,hotCap:.9,dunkBase:.55,dunkDefense:.3,dunkMin:.25,dunkMax:.75,dunkPowerThreshold:.32,closeBonus:2,stealPlayer:.52,stealAICoefBos:.45},rs={gravity:20,ballRadius:.13,runSpeed:5.25,sprintSpeed:7.35,sweetMin:.55,sweetMax:.9};function Fn(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function Bn(r,{srgb:t=!0,aniso:e=8}={}){const n=new hl(r);return t&&(n.colorSpace=Me),n.anisotropy=e,n.needsUpdate=!0,n}function th(r=2048){const t=Y.floorHalfX,e=Y.floorHalfZ,n=r,i=Math.round(n*(2*e)/(2*t)),[s,o]=Fn(n,i),a=n/(2*t),l=i/(2*e),c=I=>(I+t)*a,h=I=>(I+e)*l,u=a,f=o.createLinearGradient(0,0,0,i);f.addColorStop(0,"#0b4f34"),f.addColorStop(.5,"#0f5f3f"),f.addColorStop(1,"#0c5739"),o.fillStyle=f,o.fillRect(0,0,n,i);for(let I=0;I<120;I++)o.fillStyle=`rgba(${I%2?"255,255,255":"0,0,0"},${.012+Math.random()*.016})`,o.fillRect(0,Math.random()*i,n,2+Math.random()*5);const d=c(-14),m=c(Y.halfX),_=h(-7.5),g=h(Y.halfZ);o.save(),o.beginPath(),o.rect(d,_,m-d,g-_),o.clip();const p=o.createLinearGradient(0,_,0,g);p.addColorStop(0,"#b57c48"),p.addColorStop(.5,"#c08a55"),p.addColorStop(1,"#b27844"),o.fillStyle=p,o.fillRect(d,_,m-d,g-_);const x=.22*u,M=["#cf9a64","#b9834e","#c6905a","#ad7643","#d4a06b","#bb8652"];let y=0;for(let I=_;I<g;I+=x,y++){o.fillStyle=M[(y*3+y%2)%M.length],o.fillRect(d,I,m-d,x+1),y%7===3&&(o.fillStyle="rgba(122,75,38,0.10)",o.fillRect(d,I,m-d,x+1)),o.strokeStyle="rgba(88,44,16,0.16)",o.lineWidth=1;for(let z=0;z<3;z++){const J=I+Math.random()*x;o.beginPath(),o.moveTo(d,J),o.bezierCurveTo(d+(m-d)*.3,J+(Math.random()-.5)*3,d+(m-d)*.7,J+(Math.random()-.5)*3,m,J+(Math.random()-.5)*2),o.stroke()}let H=d-Math.random()*2.2*u-y%2*1*u;for(;H<m;){const z=(1.6+Math.random()*1.2)*u;o.fillStyle=`rgba(${Math.random()>.5?"255,230,200":"122,75,38"},${.04+Math.random()*.06})`,o.fillRect(H,I+1,z,x-1),o.strokeStyle="rgba(122,75,38,0.55)",o.lineWidth=1.6,o.beginPath(),o.moveTo(H,I),o.lineTo(H,I+x),o.stroke(),H+=z}o.strokeStyle="rgba(122,75,38,0.50)",o.lineWidth=1.7,o.beginPath(),o.moveTo(d,I),o.lineTo(m,I),o.stroke()}const L=o.createRadialGradient(c(0),h(0),10,c(0),h(0),14*u);L.addColorStop(0,"rgba(255,236,205,0.07)"),L.addColorStop(.6,"rgba(255,236,205,0.02)"),L.addColorStop(1,"rgba(255,236,205,0)"),o.fillStyle=L,o.fillRect(d,_,m-d,g-_);const E="#1e7a4a",A=[1,-1];for(const I of A){const H=I>0?14-Y.keyLength:-14,z=I>0?14:-14+Y.keyLength;o.fillStyle=E,o.fillRect(c(H),h(-2.45),c(z)-c(H),h(Y.keyHalfW)-h(-2.45)),o.fillStyle="rgba(255,255,255,0.04)";for(let J=0;J<12;J++)o.fillRect(c(H),h(-2.45)+J*14,c(z)-c(H),4)}o.fillStyle="#17673e",o.beginPath(),o.arc(c(0),h(0),Y.centerCircleR*u,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(255,255,255,0.92)",o.lineCap="butt",o.lineJoin="round";const R=.065*u;o.lineWidth=R,o.strokeRect(c(-14),h(-7.5),2*Y.halfX*u,2*Y.halfZ*u),o.beginPath(),o.moveTo(c(0),h(-7.5)),o.lineTo(c(0),h(Y.halfZ)),o.stroke(),o.lineWidth=.09*u,o.beginPath(),o.arc(c(0),h(0),Y.centerCircleR*u,0,Math.PI*2),o.stroke();for(const I of A){const H=I*Y.rimX,z=I*Y.halfX;o.lineWidth=R;const J=I*(Y.halfX-Y.keyLength);o.beginPath(),o.moveTo(c(J),h(-2.45)),o.lineTo(c(J),h(Y.keyHalfW)),o.moveTo(c(J),h(-2.45)),o.lineTo(c(z),h(-2.45)),o.moveTo(c(J),h(Y.keyHalfW)),o.lineTo(c(z),h(Y.keyHalfW)),o.stroke();const W=Y.freeThrowR*u;o.beginPath(),I>0?o.arc(c(J),h(0),W,Math.PI/2,Math.PI*3/2):o.arc(c(J),h(0),W,-Math.PI/2,Math.PI/2),o.stroke(),o.save(),o.setLineDash([14,12]),o.beginPath(),I>0?o.arc(c(J),h(0),W,-Math.PI/2,Math.PI/2):o.arc(c(J),h(0),W,Math.PI/2,Math.PI*3/2),o.stroke(),o.restore();const it=I*(Y.rimX-Y.threeCornerX);if(o.beginPath(),o.moveTo(c(z),h(Y.threeCornerZ)),o.lineTo(c(it),h(Y.threeCornerZ)),I>0){const rt=Math.atan2(Y.threeCornerZ,it-H),_t=Math.atan2(-6.6,it-H);o.arc(c(H),h(0),Y.threeRadius*u,rt,_t,!0)}else{const rt=Math.atan2(Y.threeCornerZ,it-H),_t=Math.atan2(-6.6,it-H);o.arc(c(H),h(0),Y.threeRadius*u,rt,_t,!1)}o.lineTo(c(z),h(-6.6)),o.stroke(),o.beginPath(),o.arc(c(H),h(0),1.25*u,I>0?Math.PI/2:-Math.PI/2,I>0?Math.PI*3/2:Math.PI/2),o.stroke();for(let rt=0;rt<4;rt++){const _t=I*(Y.halfX-1.2-rt*1.05);for(const $ of[-1,1])o.beginPath(),o.moveTo(c(_t),h($*Y.keyHalfW)),o.lineTo(c(_t),h($*(Y.keyHalfW+.32))),o.stroke()}o.beginPath(),o.moveTo(c(it),h(Y.threeCornerZ)),o.lineTo(c(it),h(Y.halfZ)),o.moveTo(c(it),h(-6.6)),o.lineTo(c(it),h(-7.5)),o.stroke(),o.fillStyle="rgba(255,255,255,0.85)",o.fillRect(c(I*Y.rimX)-3,h(0)-3,6,6)}o.save(),o.translate(c(0),h(0)),o.rotate(-.3);const b=[{o:-4.6*u,w:2.6*u,a:.15},{o:.4*u,w:3.4*u,a:.11},{o:4.2*u,w:2.2*u,a:.13}];for(const I of b){const H=o.createLinearGradient(0,I.o-I.w/2,0,I.o+I.w/2);H.addColorStop(0,"rgba(255,255,255,0)"),H.addColorStop(.5,`rgba(255,246,226,${I.a})`),H.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=H,o.fillRect(-34*u,I.o-I.w/2,68*u,I.w)}o.restore(),o.restore(),o.save();const S=c(0),P=h(0);o.fillStyle="#0c5236",o.beginPath(),o.arc(S,P,2.42*u,0,Math.PI*2),o.fill(),o.strokeStyle="#f4f6f1",o.lineWidth=.1*u,o.beginPath(),o.arc(S,P,2.42*u,0,Math.PI*2),o.stroke(),o.lineWidth=.045*u,o.beginPath(),o.arc(S,P,2.18*u,0,Math.PI*2),o.stroke(),o.fillStyle="#f4f6f1";const N=[[[0,-1.32],[-.52,-.38],[.52,-.38]],[[0,-.82],[-.78,.12],[.78,.12]],[[0,-.28],[-1.02,.68],[1.02,.68]]];for(const I of N)o.beginPath(),o.moveTo(S+I[0][0]*u,P+I[0][1]*u),o.lineTo(S+I[1][0]*u,P+I[1][1]*u),o.lineTo(S+I[2][0]*u,P+I[2][1]*u),o.closePath(),o.fill();Mu(o,S-.16*u,P+.66*u,.32*u,.52*u,.05*u),o.fill(),ox(o,"NORTHBAY PINES",S,P,1.86*u,-Math.PI/2,.3,{font:`900 ${.4*u}px "Arial Black", "PingFang SC", sans-serif`,fill:"#f4f6f1",stretch:1.15}),o.restore(),o.save(),o.textAlign="center",o.textBaseline="middle";for(const I of[-1,1])o.save(),o.translate(c(I*8.1),h((Y.halfZ+e)/2+.02)),o.font=`900 ${.72*u}px "Arial Black", "Helvetica Neue", sans-serif`,o.fillStyle="rgba(244,246,241,0.88)",o.fillText("NORTHBAY PINES",0,0),o.restore();for(const I of[-1,1])o.save(),o.translate(c(I*(Y.halfX+(t-Y.halfX)/2)),h(0)),o.rotate(-Math.PI/2),o.font=`900 ${.7*u}px "Arial Black", "Helvetica Neue", sans-serif`,o.fillStyle="rgba(244,246,241,0.84)",o.fillText("BOUNCE ARENA",0,0),o.restore();for(const I of[-1,1])for(const H of[-1,1])o.save(),o.translate(c(I*15.55),h(H*Y.halfZ-H*.8)),o.font=`italic 900 ${.46*u}px "Arial Black", sans-serif`,o.fillStyle="rgba(244,246,241,0.5)",o.fillText("BOUNCE",0,0),o.restore();o.restore();const B=o.createRadialGradient(n/2,i/2,i*.35,n/2,i/2,n*.72);return B.addColorStop(0,"rgba(0,0,0,0)"),B.addColorStop(1,"rgba(0,0,0,0.16)"),o.fillStyle=B,o.fillRect(0,0,n,i),Bn(s,{aniso:16})}function ox(r,t,e,n,i,s,o,{font:a,fill:l,stretch:c=1}){r.save(),r.font=a,r.fillStyle=l,r.textAlign="center",r.textBaseline="middle";const u=[...t].map(_=>r.measureText(_).width*c).map(_=>_/i),f=t.length>1?o/t.length:0,d=u.reduce((_,g)=>_+g,0)+f*(t.length-1);let m=s-d/2;for(let _=0;_<t.length;_++){const g=u[_],p=m+g/2;r.save(),r.translate(e+Math.cos(p)*i,n+Math.sin(p)*i),r.rotate(p+Math.PI/2),r.scale(c,1),r.fillText(t[_],0,0),r.restore(),m+=g+f}r.restore()}const ln=1024,Ue=208;function eh(r="BOUNCE",t="red"){const[e,n]=Fn(ln,Ue),i=t==="blue",s=i?"#2b6cd4":"#c8342c",o=i?"#3d84ee":"#db3d36",a=i?"#1c4da4":"#9a2024",l=n.createLinearGradient(0,0,0,Ue);l.addColorStop(0,o),l.addColorStop(.5,s),l.addColorStop(1,a),n.fillStyle=l,n.fillRect(0,0,ln,Ue),n.fillStyle="rgba(0,0,0,0.13)";for(let m=0;m<ln;m+=8)n.fillRect(m,0,2,Ue);for(let m=0;m<Ue;m+=8)n.fillRect(0,m,ln,2);n.fillStyle="rgba(255,255,255,0.28)",n.fillRect(0,0,ln,8),n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(0,Ue-12,ln,12),n.textAlign="center",n.textBaseline="middle",n.font='italic 900 116px "Arial Black", "Helvetica Neue", sans-serif',n.lineJoin="round",n.strokeStyle=i?"#0e2a66":"#5c0f13",n.lineWidth=14;const c=Ue/2+2;n.strokeText(r,ln/2,c),n.fillStyle="#ffffff",n.fillText(r,ln/2,c);const h=n.measureText(r).width,u=58,f=ln/2-h/2-u-28,d=ln/2+h/2+u+28;return f>52&&(n.fillStyle="#ff9a2e",n.beginPath(),n.arc(f,Ue/2,28,0,Math.PI*2),n.fill(),n.strokeStyle="#7a3a08",n.lineWidth=4,n.beginPath(),n.arc(f,Ue/2,28,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(f-24,Ue/2),n.lineTo(f+24,Ue/2),n.moveTo(f,Ue/2-28),n.lineTo(f,Ue/2+28),n.stroke(),n.beginPath(),n.arc(f-34,Ue/2,34,-.78,.78),n.stroke(),n.beginPath(),n.arc(f+34,Ue/2,34,Math.PI-.78,Math.PI+.78),n.stroke()),d+44<ln&&(n.fillStyle="rgba(255,255,255,0.95)",n.font='italic 900 50px "Arial Black", "Helvetica Neue", sans-serif',n.fillText("3V3",d,Ue/2+2)),Bn(e,{aniso:8})}function ax(r="BOUNCE · 3V3"){const[n,i]=Fn(768,106);i.fillStyle="#0d2a55",i.fillRect(0,0,768,106),i.fillStyle="#f2701c",i.fillRect(0,0,768,7),i.fillRect(0,99,768,7),i.fillStyle="rgba(255,255,255,0.10)",i.fillRect(0,7,768,18),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#f4f7fb";let s=62;do i.font=`italic 900 ${s}px "Arial Black", "Helvetica Neue", sans-serif`,s-=2;while(i.measureText(r).width>704&&s>24);return i.fillText(r,768/2,106/2+2),Bn(n)}function lx(){const[r,t]=Fn(512,320);return t.clearRect(0,0,512,320),t.strokeStyle="rgba(255,255,255,0.98)",t.lineWidth=16,t.strokeRect(10,10,492,300),t.lineWidth=12,t.strokeRect(512/2-82,168,164,128),t.strokeStyle="rgba(255,255,255,0.5)",t.lineWidth=5,t.strokeRect(30,30,452,260),Bn(r,{aniso:8})}function cx(){const[r,t]=Fn(256,256);t.clearRect(0,0,256,256),t.strokeStyle="rgba(255,255,255,0.95)",t.lineWidth=4.5;const e=42;for(let n=-6;n<13;n++)t.beginPath(),t.moveTo(n*e,0),t.lineTo(n*e+256,256),t.stroke(),t.beginPath(),t.moveTo(n*e,0),t.lineTo(n*e-256,256),t.stroke();return t.lineWidth=9,t.beginPath(),t.moveTo(0,4),t.lineTo(256,4),t.stroke(),Bn(r,{aniso:4})}function hx(r,t="#ffffff",e="#062b17"){const[n,i]=Fn(256,256);return i.clearRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.font='italic 900 132px "Arial Black", "Helvetica Neue", sans-serif',i.lineJoin="round",i.strokeStyle=e,i.lineWidth=16,i.strokeText(String(r),128,138),i.fillStyle=t,i.fillText(String(r),128,138),Bn(n)}function Mu(r,t,e,n,i,s){const o=Math.min(Math.abs(s),n/2,i/2);r.beginPath(),r.moveTo(t+o,e),r.lineTo(t+n-o,e),r.arcTo(t+n,e,t+n,e+o,o),r.lineTo(t+n,e+i-o),r.arcTo(t+n,e+i,t+n-o,e+i,o),r.lineTo(t+o,e+i),r.arcTo(t,e+i,t,e+i-o,o),r.lineTo(t,e+o),r.arcTo(t,e,t+o,e,o),r.closePath()}function ux(){const[r,t]=Fn(256,160);return t.clearRect(0,0,256,160),Mu(t,28,10,200,104,22),t.fillStyle="#2f8cff",t.fill(),t.lineWidth=8,t.strokeStyle="#ffffff",t.stroke(),t.beginPath(),t.moveTo(112,112),t.lineTo(144,112),t.lineTo(128,148),t.closePath(),t.fillStyle="#2f8cff",t.fill(),t.lineWidth=6,t.strokeStyle="#ffffff",t.stroke(),t.font='italic 900 74px "Arial Black", "Helvetica Neue", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffffff",t.fillText("P1",128,66),Bn(r)}function Su(){const[r,t]=Fn(128,128),e=t.createRadialGradient(64,64,4,64,64,62);return e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.55,"rgba(0,0,0,0.35)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Bn(r,{srgb:!1,aniso:2})}function fx(r="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){const[e,n]=Fn(128,128),i=n.createRadialGradient(64,64,2,64,64,62);return i.addColorStop(0,r),i.addColorStop(.4,r.replace(/[\d.]+\)$/,"0.55)")),i.addColorStop(1,t),n.fillStyle=i,n.fillRect(0,0,128,128),Bn(e,{srgb:!1,aniso:2})}function dx(r){return r==="HOU"?`<svg viewBox="0 0 48 52" aria-hidden="true">
      <path d="M24 2 L45 8 V26 C45 38 34 46 24 50 C14 46 3 38 3 26 V8 Z" fill="#c9202b" stroke="#ffffff" stroke-width="3"/>
      <path d="M24 8 L39 12.5 V26 C39 34.5 31.5 40.5 24 44 C16.5 40.5 9 34.5 9 26 V12.5 Z" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.65"/>
      <g fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linejoin="miter" stroke-linecap="square">
        <path d="M13 15 L19 24 L24 19 L29 24 L35 15 L34 31 L24 41 L14 31 Z"/>
        <path d="M19 24 L24 29 L29 24"/>
        <path d="M24 29 L24 41"/>
        <path d="M16 33 L24 37 L32 33" stroke="#ffd34d" stroke-width="1.8"/>
      </g>
      <path d="M18 27 L21 28 L18.5 29.5 Z" fill="#ffd34d"/>
      <path d="M30 27 L27 28 L29.5 29.5 Z" fill="#ffd34d"/>
    </svg>`:`<svg viewBox="0 0 52 52" aria-hidden="true">
    <circle cx="26" cy="26" r="24" fill="#0c7a45" stroke="#ffffff" stroke-width="3.5"/>
    <circle cx="26" cy="26" r="18.5" fill="none" stroke="#ffd34d" stroke-width="2"/>
    <path d="M26 10 L33 21 L29.5 21 L35.5 30 L31 30 L37 39 L15 39 L21 30 L16.5 30 L22.5 21 L19 21 Z" fill="#ffffff"/>
    <rect x="23.5" y="38" width="5" height="6" rx="1" fill="#ffffff"/>
  </svg>`}const Kn=Object.create(null),xl=typeof __XHS__<"u"&&__XHS__;function vl(){return typeof window<"u"&&window.xhs&&window.xhs.miniTool||null}function bu(){return xl||!!vl()}function yl(){return typeof window<"u"&&window.__bounceHostStorage||null}function Tu(r,t=null){const e=yl();if(e){const n=e.getItem(r);return n??t}if(xl||bu())return Object.prototype.hasOwnProperty.call(Kn,r)?Kn[r]:t;try{const n=window.localStorage.getItem(r);return n===null?t:n}catch{return Object.prototype.hasOwnProperty.call(Kn,r)?Kn[r]:t}}function wu(r,t){const e=String(t);Kn[r]=e;const n=yl();if(n)try{return n.setItem(r,e),!0}catch{return!1}if(xl||bu()){const i=vl();if(!i||typeof i.setStorage!="function")return!1;try{const s=i.setStorage({key:r,data:e});return s&&typeof s.catch=="function"&&s.catch(()=>{}),!0}catch{return!1}}try{return window.localStorage.setItem(r,e),!0}catch{return!1}}function px(r){if(yl())return Promise.resolve();const t=vl();if(!t||typeof t.getStorage!="function")return Promise.resolve();const e=r.map(i=>Promise.resolve().then(()=>t.getStorage({key:i})).then(s=>{s&&typeof s.data=="string"&&(Kn[i]=s.data)}).catch(()=>{})),n=new Promise(i=>setTimeout(i,800));return Promise.race([Promise.all(e),n])}const nh="bounce-quality",Oo={high:{key:"high",label:"高",crowd:9999,headSeg:[8,6],hairSeg:[8,6],floorW:2048,dpr:2,aa:!0,lights:4,fog:[30,80],vignette:!0},med:{key:"med",label:"中",crowd:360,headSeg:[8,5],hairSeg:[8,5],floorW:1024,dpr:1.5,aa:!0,lights:3,fog:[28,72],vignette:!0},low:{key:"low",label:"低",crowd:240,headSeg:[6,4],hairSeg:[6,4],floorW:1024,dpr:1,aa:!1,lights:2,fog:[26,64],vignette:!1}},Fo=["auto","high","med","low"];class mx{constructor(){this.mode="auto",this.tierKey="med",this.tier=Oo.med,this.fps=null,this.game=null,this._subs=[],this._probing=!1,this._autoTier=null}init(t){this.game=t;let e=null;try{e=Tu(nh,null)}catch{}this.mode=Fo.includes(e)?e:"auto";let n=null;try{n=new URLSearchParams(window.location.search).get("q")}catch{}return this._urlOverride=Fo.includes(n)?n:null,this._urlOverride?(this._apply(this._urlOverride==="auto"?"med":this._urlOverride),this._urlOverride==="auto"&&this._startProbe()):this.mode==="auto"?(this._apply("med"),this._startProbe()):this._apply(this.mode),this}setMode(t){if(Fo.includes(t)){this.mode=t,this._urlOverride=null;try{wu(nh,t)}catch{}t==="auto"?(this._autoTier=null,this._probing=!1,this._apply("med"),this._startProbe()):(this._probing=!1,this._autoTier=null,this._apply(t))}}subscribe(t){return this._subs.push(t),()=>{const e=this._subs.indexOf(t);e>=0&&this._subs.splice(e,1)}}snapshot(){return{mode:this.mode,tierKey:this.tierKey,tier:this.tier,fps:this.fps}}_emit(){for(const t of this._subs)try{t(this.mode,this.tierKey,this.tier)}catch{}}_startProbe(){if(this._probing)return;this._probing=!0;let t=0,e=0,n=!1;const i=performance.now();let s=i;const o=()=>{this._probing=!1;const l=e>0?t*1e3/e:0;this.fps=Math.round(l*10)/10,this._autoTier=l<=30?"low":l<=50?"med":"high",this.mode==="auto"&&this._apply(this._autoTier)},a=l=>{if(!this._probing||this.mode!=="auto"){this._probing=!1;return}const c=l-s;if(s=l,document.hidden){t=0,e=0,n=!1,s=l,requestAnimationFrame(a);return}if(n?c>0&&(t++,e+=Math.min(c,1e3)):n=!0,t>=30||e>=1400&&t>=3||l-i>2500&&t>=1){o();return}requestAnimationFrame(a)};requestAnimationFrame(a)}_apply(t){const e=Oo[t]||Oo.med;this.tierKey=e.key,this.tier=e;const n=document.body;n&&(n.classList.remove("q-high","q-med","q-low"),n.classList.add("q-"+e.key));const i=this.game;if(i){const s=i.renderer;if(s){s.shadowMap&&(s.shadowMap.enabled=!1);let o=Math.min(window.devicePixelRatio||1,e.dpr);typeof window<"u"&&window.xhs&&(o=Math.min(o,1.5)),s.setPixelRatio(o)}try{i.arena&&typeof i.arena.setQuality=="function"&&i.arena.setQuality(e)}catch(o){console.warn("[quality] arena.setQuality failed",o)}}this._emit()}}const Gi=new mx,ih={auto:"按设备性能自动选择，推荐",high:"最清晰，适合新设备与桌面",med:"清晰与流畅兼顾",low:"优先流畅，弱机与串流推荐"},gx={auto:"自动",high:"高",med:"中",low:"低"};class _x{constructor(){const t=e=>document.getElementById(e);this.el={hud:t("hud"),scoreHou:t("score-hou"),scoreBos:t("score-bos"),clock:t("clock"),quarter:t("quarter"),shotclock:t("shotclock"),blkHou:t("blk-hou"),blkBos:t("blk-bos"),banner:t("banner"),bannerMain:t("banner-main"),bannerSub:t("banner-sub"),toast:t("toast"),hint:t("hint"),hintTitle:t("hint-title"),hintSub:t("hint-sub"),fxLayer:t("fx-layer"),topbar:t("topbar"),btnSound:t("btn-sound"),btnPause:t("btn-pause"),touchUI:t("touch-ui"),joystick:t("joystick"),knob:t("knob"),btnShoot:t("btn-shoot"),shootLabel:t("shoot-label"),btnPass:t("btn-pass"),passLabel:t("pass-label"),tipPass:t("tip-pass"),tipShoot:t("tip-shoot"),btnSprint:t("btn-sprint"),overlayTitle:t("overlay-title"),overlayPause:t("overlay-pause"),overlayBreak:t("overlay-break"),overlayOver:t("overlay-over"),pauseScore:t("pause-score"),breakTitle:t("break-title"),breakScore:t("break-score"),breakSub:t("break-sub"),resultKicker:t("result-kicker"),resultTitle:t("result-title"),resBos:t("res-bos"),resHou:t("res-hou"),resultMvp:t("result-mvp"),recordText:t("record-text")},document.querySelectorAll(".shield").forEach(e=>{e.innerHTML=dx(e.dataset.team)}),this.meter=document.createElement("div"),this.meter.className="meter",this.meter.innerHTML='<div class="zone"></div><div class="fill"></div><div class="head"></div><div class="label">蓄力</div>',this.el.fxLayer.appendChild(this.meter),this.meterFill=this.meter.querySelector(".fill"),this.meterHead=this.meter.querySelector(".head"),this.meterLabel=this.meter.querySelector(".label"),this.selectedDiff="normal",this.isTouch=!1,this._last={},this._bannerOutT=null,this._bannerHideT=null,this._toastT=null,this._popupCount=0,this._qualityBtns=[],this._qualityDescs=[],this._meterCache={visible:!1,x:null,y:null,pct:null,good:null},this._shootMode="shoot",this._qualityWired=!1}bind(t,e,n){const i=this.el,s=document.getElementById("diff-seg");s.querySelectorAll("button").forEach(l=>{l.addEventListener("click",()=>{e.init(),e.uiClick(),this.selectedDiff=l.dataset.diff,s.querySelectorAll("button").forEach(c=>c.classList.toggle("active",c===l))})}),document.getElementById("btn-start").addEventListener("click",()=>{e.init(),e.uiClick(),t.startGame(this.selectedDiff)}),document.getElementById("btn-resume").addEventListener("click",()=>{e.uiClick(),t.togglePause(),t.paused||e.wake()}),document.getElementById("btn-restart").addEventListener("click",()=>{e.uiClick(),t.restart()}),document.getElementById("btn-quit").addEventListener("click",()=>{e.uiClick(),t.quitToTitle()}),document.getElementById("btn-again").addEventListener("click",()=>{e.uiClick(),t.restart()}),document.getElementById("btn-back-title").addEventListener("click",()=>{e.uiClick(),t.quitToTitle()}),i.btnSound.addEventListener("click",()=>{e.init();const l=!e.muted;e.setMuted(l),e.uiClick(),this.setSoundIcon(l)}),i.btnPause.addEventListener("click",()=>{e.uiClick(),t.togglePause(),t.paused||e.wake()});const o=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),a=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);this.isTouch=o||!a&&("ontouchstart"in window||(navigator.maxTouchPoints||0)>0),document.body.classList.toggle("touch",this.isTouch),n.attachTouch({joystick:i.joystick,knob:i.knob,shootBtn:i.btnShoot,passBtn:i.btnPass,sprintBtn:i.btnSprint,isTouchDevice:this.isTouch}),this._bindQuality(e)}_bindQuality(t){if(!this._qualityWired){this._qualityWired=!0,this._qualityBtns=Array.from(document.querySelectorAll("[data-quality-seg] button")),this._qualityDescs=Array.from(document.querySelectorAll("[data-quality-desc]"));for(const e of this._qualityBtns)e.addEventListener("click",()=>{t.init(),t.uiClick();const n=e.dataset.q;Gi.setMode(n),this.toast("画质："+(gx[n]||"自动"),1400)});Gi.subscribe(e=>this.refreshQualityUI(e)),this.refreshQualityUI(Gi.mode)}}refreshQualityUI(t=Gi.mode){for(const n of this._qualityBtns)n.classList.toggle("active",n.dataset.q===t);const e=ih[t]||ih.auto;for(const n of this._qualityDescs)n.textContent!==e&&(n.textContent=e)}setTouchVisible(t){this.el.touchUI.classList.toggle("hidden",!t)}setPauseButtonVisible(t){this.el.btnPause.classList.toggle("hidden",!t)}setSoundIcon(t){this.el.btnSound.textContent=t?"🔇":"🔊"}showScreen(t){const e={title:this.el.overlayTitle,pause:this.el.overlayPause,break:this.el.overlayBreak,over:this.el.overlayOver};for(const n of Object.keys(e))e[n].classList.toggle("hidden",n!==t)}showHud(t){this.el.hud.classList.toggle("hidden",!t)}updateHud({bos:t,hou:e,clock:n,quarterLabel:i,shotClock:s,possTeam:o,clockLow:a=!1,shotLow:l=!1}){const c=this._last;c.bos!==t&&(this.el.scoreBos.textContent=t,c.bos=t),c.hou!==e&&(this.el.scoreHou.textContent=e,c.hou=e);const h=n<=0?"0.0":Math.min(n,99.9).toFixed(1);c.clock!==h&&(this.el.clock.textContent=h,c.clock=h),c.clockLow!==a&&(this.el.clock.classList.toggle("low",a),c.clockLow=a),c.quarter!==i&&(this.el.quarter.textContent=i,c.quarter=i);const u=Math.max(0,Math.ceil(s)),f=`00:${String(u).padStart(2,"0")}`;c.shot!==f&&(this.el.shotclock.textContent=f,c.shot=f),c.shotLow!==l&&(this.el.shotclock.classList.toggle("low",l),c.shotLow=l),c.poss!==o&&(this.el.blkBos.classList.toggle("has-ball",o==="BOS"),this.el.blkHou.classList.toggle("has-ball",o==="HOU"),c.poss=o)}bumpTeam(t){const e=t==="BOS"?this.el.blkBos:this.el.blkHou;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),setTimeout(()=>e.classList.remove("bump"),500)}banner(t,e="",n=""){const i=this.el.banner;clearTimeout(this._bannerOutT),clearTimeout(this._bannerHideT),i.className=n||"",this.el.bannerMain.textContent=t,this.el.bannerSub.textContent=e,i.classList.remove("hidden","out"),i.style.animation="none",i.offsetWidth,i.style.animation="",this._bannerOutT=setTimeout(()=>{i.classList.add("out")},1150),this._bannerHideT=setTimeout(()=>{i.classList.add("hidden")},1480)}toast(t,e=1400){const n=this.el.toast;clearTimeout(this._toastT),n.textContent=t,n.classList.remove("hidden"),this._toastT=setTimeout(()=>n.classList.add("hidden"),e)}hideTransient(){clearTimeout(this._bannerOutT),clearTimeout(this._bannerHideT),clearTimeout(this._toastT),this.el.banner.classList.add("hidden"),this.el.toast.classList.add("hidden"),this.hideHint(),this.updateMeter({visible:!1})}showHint(t,e=""){const n=this.el.hint;n&&(this.el.hintTitle.textContent!==t&&(this.el.hintTitle.textContent=t),this.el.hintSub.textContent!==e&&(this.el.hintSub.textContent=e),n.classList.remove("hidden"))}hideHint(){var t;(t=this.el.hint)==null||t.classList.add("hidden")}popup(t,e,n,i=""){if(this._popupCount>14)return;const s=document.createElement("div");s.className="popup "+i,s.textContent=t,s.style.left=Math.max(6,Math.min(94,e))+"%",s.style.top=Math.max(8,Math.min(92,n))+"%",this.el.fxLayer.appendChild(s),this._popupCount++;const o=()=>{s.parentNode&&s.parentNode.removeChild(s),this._popupCount=Math.max(0,this._popupCount-1)};s.addEventListener("animationend",o),setTimeout(o,1200)}updateMeter({visible:t,value:e=0,xPct:n=50,yPct:i=50,sweetMin:s,sweetMax:o}){const a=this.meter,l=this._meterCache;if(!t){l.visible!==!1&&(l.visible=!1,a.style.display="none");return}l.visible!==!0&&(l.visible=!0,a.style.display="block");const c=Number.isFinite(s)?s:rs.sweetMin,h=Number.isFinite(o)?o:rs.sweetMax,u=Math.round(Math.max(0,Math.min(100,c/1.06*100))*10)/10,f=Math.round(Math.max(0,Math.min(100-u,(h-c)/1.06*100))*10)/10;(l.zb!==u||l.zh!==f)&&(l.zb=u,l.zh=f,a.style.setProperty("--zb",String(u)),a.style.setProperty("--zh",String(f)));const d=Math.round(n*10)/10,m=Math.round(i*10)/10;(l.x!==d||l.y!==m)&&(l.x=d,l.y=m,a.style.left=d+"%",a.style.top=m+"%");const _=Math.max(0,Math.min(e,1.06)),g=Math.round(Math.min(100,_/1.06*100)*2)/2;l.pct!==g&&(l.pct=g,a.style.setProperty("--p",String(g)));const p=e>=c&&e<=h;l.good!==p&&(l.good=p,this.meterFill.classList.toggle("good",p),this.meterLabel.textContent=p?"绿区！松手":"蓄力…",this.meterLabel.style.color=p?"#7dffae":"#ffffff")}showPause(t,e=""){t?(this.el.pauseScore.textContent=e,this.showScreen("pause")):this.showScreen(null)}showBreak(t,e,n="下一节即将开始…"){this.el.breakTitle.textContent=t,this.el.breakScore.textContent=e,this.el.breakSub.textContent=n,this.showScreen("break")}showGameOver({title:t,kicker:e="FINAL",scores:n,stats:i,userWin:s,tie:o=!1,mvp:a=null}){this.el.resultKicker.textContent=e,this.el.resultTitle.textContent=t,this.el.resultTitle.classList.toggle("lose",!s&&!o),this.el.resBos.textContent=n.BOS,this.el.resHou.textContent=n.HOU;const l=this.el.resultMvp;l&&(a&&(a.team==="BOS"||a.team==="HOU")&&Number.isFinite(Number(a.points))?(l.textContent=`本场 MVP：${a.team} ${a.number??""} 号 · ${Number(a.points)} 分`.replace(/\s+号/," 号"),l.classList.remove("hidden","bos","hou"),l.classList.add(a.team==="BOS"?"bos":"hou")):l.classList.add("hidden"));const c=u=>`${i[u].fgm}/${i[u].fga}`,h=u=>`${i[u].tpm}/${i[u].tpa}`;document.getElementById("st-bos-fg").textContent=c("BOS"),document.getElementById("st-bos-3p").textContent=h("BOS"),document.getElementById("st-bos-stl").textContent=i.BOS.stl,document.getElementById("st-bos-blk").textContent=i.BOS.blk,document.getElementById("st-hou-fg").textContent=c("HOU"),document.getElementById("st-hou-3p").textContent=h("HOU"),document.getElementById("st-hou-stl").textContent=i.HOU.stl,document.getElementById("st-hou-blk").textContent=i.HOU.blk,this.showScreen("over")}updateRecord(t){this.el.recordText.textContent=`战绩 ${t.wins} 胜 ${t.losses} 负`}setShootMode(t){const e=t==="steal"?"steal":"shoot";if(this._shootMode===e)return;this._shootMode=e;const n=this.el.btnShoot;n.dataset.mode=e;const i=e==="steal"?"抢断":"投篮";this.el.shootLabel.textContent=i,n.setAttribute("aria-label",i),n.setAttribute("title",e==="steal"?"抢断（空格 / J）":"投篮（空格 / J）"),this.el.tipShoot&&(this.el.tipShoot.textContent="空格 / J");const s=e==="steal"?"切人":"传球";this.el.passLabel?this.el.passLabel.textContent=s:this.el.btnPass.textContent=s,this.el.btnPass.setAttribute("aria-label",s),this.el.btnPass.setAttribute("title",e==="steal"?"切人（F / E / K）":"传球（E / K）"),this.el.tipPass&&(this.el.tipPass.textContent=e==="steal"?"E / K / F":"E / K"),this.el.btnPass.classList.remove("dim")}}function Ys(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new _e;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=sh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const m=sh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function sh(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new ve(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function rh(r,t){if(t===Sf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Fa||t===Vh){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Fa)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class xx extends hs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bx(e)}),this.register(function(e){return new Tx(e)}),this.register(function(e){return new Dx(e)}),this.register(function(e){return new Ux(e)}),this.register(function(e){return new Nx(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new Ax(e)}),this.register(function(e){return new Rx(e)}),this.register(function(e){return new Cx(e)}),this.register(function(e){return new Sx(e)}),this.register(function(e){return new Px(e)}),this.register(function(e){return new wx(e)}),this.register(function(e){return new Ix(e)}),this.register(function(e){return new Lx(e)}),this.register(function(e){return new yx(e)}),this.register(function(e){return new Ox(e)}),this.register(function(e){return new Fx(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Ns.extractUrlBase(t);o=Ns.resolveURL(c,this.path)}else o=Ns.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new vu(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Eu){try{o[Gt.KHR_BINARY_GLTF]=new Bx(t)}catch(u){i&&i(u);return}s=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Zx(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Gt.KHR_MATERIALS_UNLIT:o[u]=new Mx;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new kx(s,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[u]=new zx;break;case Gt.KHR_MESH_QUANTIZATION:o[u]=new Hx;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function vx(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yx{constructor(t){this.parser=t,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new bt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],He);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ga(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yu(h),c.distance=u;break;case"spot":c=new q_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ln(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class Mx{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return fe}extendParams(t,e,n){const i=[];t.color=new bt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],He),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Me))}return Promise.all(i)}}class Sx{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class bx{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ut(a,a)}return Promise.all(s)}}class Tx{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class wx{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Ex{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new bt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],He)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Me)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Ax{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Rx{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new bt().setRGB(a[0],a[1],a[2],He),Promise.all(s)}}class Cx{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Px{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new bt().setRGB(a[0],a[1],a[2],He),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Me)),Promise.all(s)}}class Lx{constructor(t){this.parser=t,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Ix{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Dx{constructor(t){this.parser=t,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class Ux{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Nx{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Ox{constructor(t){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Fx{constructor(t){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Qe.TRIANGLES&&c.mode!==Qe.TRIANGLE_STRIP&&c.mode!==Qe.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const _=new It,g=new C,p=new xn,x=new C(1,1,1),M=new Or(m.geometry,m.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,_.compose(g,p,x));for(const y in l)if(y==="_COLOR_0"){const L=l[y];M.instanceColor=new Ha(L.array,L.itemSize,L.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);de.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Eu="glTF",Ts=12,oh={JSON:1313821514,BIN:5130562};class Bx{constructor(t){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Ts),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Eu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ts,s=new DataView(t,Ts);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===oh.JSON){const c=new Uint8Array(t,Ts+o,a);this.content=n.decode(c)}else if(l===oh.BIN){const c=Ts+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class kx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Wa[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Wa[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Yi[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const _=d.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(d)},a,c,He,f)})})}}class zx{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Hx{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class Au extends qs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*c,_=m-c,g=-2*d+3*f,p=d-f,x=1-g,M=p-f+u;for(let y=0;y!==a;y++){const L=o[_+y+a],E=o[_+y+l]*h,A=o[m+y+a],R=o[m+y]*h;s[y]=x*L+M*E+g*A+p*R}return s}}const Vx=new xn;class Gx extends Au{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Vx.fromArray(s).normalize().toArray(s),s}}const Qe={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Yi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ah={9728:Pe,9729:Ye,9984:Ih,9985:Cr,9986:Es,9987:In},lh={33071:$n,33648:Fr,10497:Zi},Bo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wx={CUBICSPLINE:void 0,LINEAR:ks,STEP:Bs},ko={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Se({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),r.DefaultMaterial}function li(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ln(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function qx(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Yx(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Kx(r){let t;const e=r.extensions&&r.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+zo(e.attributes):t=r.indices+":"+zo(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+zo(r.targets[n]);return t}function zo(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Xa(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const $x=new It;class Zx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new G_(this.options.manager):this.textureLoader=new j_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return li(s,a,i),Ln(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Ns.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Bo[i.type],a=Yi[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ve(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Bo[i.type],c=Yi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(d&&d!==u){const p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=e.cache.get(x);M||(_=new c(a,p*d,i.count*d/h),M=new ou(_,d/h),e.cache.add(x,M)),g=new Hs(M,l,f%d/h,m)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),g=new ve(_,l,m);if(i.sparse!==void 0){const p=Bo.SCALAR,x=Yi[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,L=new x(o[1],M,i.sparse.count*p),E=new c(o[2],y,i.sparse.count*l);a!==null&&(g=new ve(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,R=L.length;A<R;A++){const b=L[A];if(g.setX(b,E[A*l]),l>=2&&g.setY(b,E[A*l+1]),l>=3&&g.setZ(b,E[A*l+2]),l>=4&&g.setW(b,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=ah[f.magFilter]||Ye,h.minFilter=ah[f.minFilter]||In,h.wrapS=lh[f.wrapS]||Zi,h.wrapT=lh[f.wrapT]||Zi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pe&&h.minFilter!==Ye,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(_){const g=new Te(_);g.needsUpdate=!0,f(g)}),e.load(Ns.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ln(u,o),u.userData.mimeType=o.mimeType||jx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new uu,Ke.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new hu,Ke.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Se}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[Gt.KHR_MATERIALS_UNLIT]){const u=i[Gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new bt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],He),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Me)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Re);const h=s.alphaMode||ko.OPAQUE;if(h===ko.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ko.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==fe&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ut(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==fe&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==fe){const u=s.emissiveFactor;a.emissive=new bt().setRGB(u[0],u[1],u[2],He)}return s.emissiveTexture!==void 0&&o!==fe&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Me)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Ln(u,s),e.associations.set(u,{materials:t}),s.extensions&&li(i,u,s),u})}createUniqueName(t){const e=ne.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return ch(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Kx(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=ch(new _e,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Xx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const _=h[d],g=o[d];let p;const x=c[d];if(g.mode===Qe.TRIANGLES||g.mode===Qe.TRIANGLE_STRIP||g.mode===Qe.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new h_(_,x):new Rt(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Qe.TRIANGLE_STRIP?p.geometry=rh(p.geometry,Vh):g.mode===Qe.TRIANGLE_FAN&&(p.geometry=rh(p.geometry,Fa));else if(g.mode===Qe.LINES)p=new d_(_,x);else if(g.mode===Qe.LINE_STRIP)p=new cl(_,x);else if(g.mode===Qe.LINE_LOOP)p=new p_(_,x);else if(g.mode===Qe.POINTS)p=new m_(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Yx(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Ln(p,s),g.extensions&&li(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&li(i,u[0],s),u[0];const f=new se;s.extensions&&li(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ze(ka.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new il(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ln(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new It;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ll(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],_=d.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let x=0,M=f.length;x<M;x++){const y=f[x],L=d[x],E=m[x],A=_[x],R=g[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,L,E,A,R);if(b)for(let S=0;S<b.length;S++)p.push(b[S])}return new O_(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$x)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new cu:c.length>1?h=new se:c.length===1?h=c[0]:h=new de,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Ln(h,s),s.extensions&&li(n,h,s),s.matrix!==void 0){const u=new It;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new se;n.name&&(s.name=i.createUniqueName(n.name)),Ln(s,n),n.extensions&&li(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Ke||f instanceof Te)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];Yn[s.path]===Yn.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Yn[s.path]){case Yn.weights:c=ns;break;case Yn.rotation:c=is;break;case Yn.position:case Yn.scale:c=ss;break;default:switch(n.itemSize){case 1:c=ns;break;case 2:case 3:default:c=ss;break}break}const h=i.interpolation!==void 0?Wx[i.interpolation]:ks,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+Yn[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Xa(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof is?Gx:Au;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Jx(r,t,e){const n=t.attributes,i=new pn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=Xa(Yi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new C,l=new C;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const _=Xa(Yi[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new vn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function ch(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Wa[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Wt.workingColorSpace!==He&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),Ln(r,t),Jx(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?qx(r,t.targets,e):r})}const hh=["models/player_base.glb","models/player_parts.glb","models/arena/arena_props.glb","models/arena/referee.glb"];function Qx(r){if(typeof window>"u"||!window.__BOUNCE_MODELS)return null;const t=window.__BOUNCE_MODELS,e=String(r||"").split("?")[0].split("#")[0];for(let n=0;n<hh.length;n++){const i=hh[n];if(e===i||e.endsWith("/"+i)||e.endsWith(i)){const s=t[i];if(typeof s=="string"&&s)return s}}return null}function tv(r){const t=r.indexOf(",")>=0?r.slice(r.indexOf(",")+1):r,e=atob(t),n=e.length,i=new Uint8Array(n);for(let s=0;s<n;s++)i[s]=e.charCodeAt(s);return i.buffer}function Ml(r){const t=new xx,e=Qx(r);return e?t.parseAsync(tv(e),""):t.loadAsync(r)}const ev={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Ru=typeof import.meta<"u"&&ev&&"/"||"/",Cu=`${Ru}models/player_base.glb`,Sl=`${Ru}models/player_parts.glb`,Gs={Head:[0,1,0],Collar:[0,1,0],Torso:[0,.62,0],Shorts:[0,.62,0],ArmL:[-.345,.93,0],ArmR:[.345,.93,0],LegL:[-.145,.62,0],LegR:[.145,.62,0],FootL:[-.145,.19,-.04],FootR:[.145,.19,-.04],Ball:[0,0,0]},uh={Head:"Head",Hair:"Head",Neck:"Head",Collar:"Collar",Torso:"Torso",Shorts:"Shorts",StripeL:"Shorts",StripeR:"Shorts",ArmL:"ArmR",ArmR:"ArmL",LegL:"LegR",LegR:"LegL",ShoeL:"FootR",SoleL:"FootR",ShoeR:"FootL",SoleR:"FootL",Ball:"Ball"},nv={ArmL:"ArmR",ArmR:"ArmL",LegL:"LegR",LegR:"LegL",ShoeL:"ShoeR",ShoeR:"ShoeL",SoleL:"SoleR",SoleR:"SoleL"},fh={M_Skin:"skin",M_Hair:"hair",M_Jersey:"jersey",M_Shorts:"shorts",M_Trim:"trim",M_Shoe:"shoe",M_Sole:"sole",M_Ball:"ball",M_Accent:"gold",M_White:"white",M_FaceWhite:"white",M_Eye:"eye",M_Blush:"blush"};let Ho=null;function iv(){if(!Ho){const r=new Uint8Array([104,184,255]),t=new al(r,r.length,1,Gr);t.minFilter=Pe,t.magFilter=Pe,t.generateMipmaps=!1,t.needsUpdate=!0,Ho=t}return Ho}let Vo=null;function Pu(){return Vo||(Vo=new gu({vertexColors:!0,gradientMap:iv()})),Vo}function dh({roster:r={},team:t={},index:e=0,colors:n={}}={}){return{skin:n.skin??r.skin??14197626,hair:n.hair??r.hair??1709074,jersey:n.jersey??t.jersey??1015625,shorts:n.shorts??t.shorts??748092,trim:n.trim??t.trim??16777215,shoe:n.shoe??(e===0?16777215:15921906),sole:n.sole??(e===0?t.color??2060246:2237996),ball:n.ball??15301154,accent:n.accent??t.accent??3800970,gold:n.gold??16106818,white:16777215,eye:1708560,blush:n.blush??16748431}}const Cs=new bt,sv=r=>[r[0],r[1],r[2]];function cn(r,t){const e=r.clone();return(t[0]!==0||t[1]!==0||t[2]!==0)&&e.translate(-t[0],-t[1],-t[2]),e.computeBoundingBox(),e.computeBoundingSphere(),e}function rv(r=[0,0,0],t=[0,0,0],e=[1,1,1]){const n=new It;return n.compose(new C(r[0],r[1],r[2]),new xn().setFromEuler(new je(t[0],t[1],t[2])),new C(e[0],e[1],e[2])),n}function ph(r){const t=r.clone(),e=t.attributes.position,n=t.attributes.normal;for(let s=0;s<e.count;s++)e.setX(s,-e.getX(s));if(e.needsUpdate=!0,n){for(let s=0;s<n.count;s++)n.setX(s,-n.getX(s));n.needsUpdate=!0}const i=(s,o)=>{const a=o*3;for(let l=0;l<s.length;l+=a)for(let c=0;c<o;c++){const h=l+o+c,u=l+o*2+c,f=s[h];s[h]=s[u],s[u]=f}};return t.index?(i(t.index.array,1),t.index.needsUpdate=!0):(i(e.array,3),e.needsUpdate=!0,n&&(i(n.array,3),n.needsUpdate=!0)),t.computeBoundingBox(),t.computeBoundingSphere(),t}function ov(r,t,e){const n=r.attributes.position,i=r.attributes.normal,s=r.index?r.index.array:null,o=(s?s.length:n.count)/3,a=[],l=[];let c=0;for(let u=0;u<o;u++){const f=s?s[u*3]:u*3,d=s?s[u*3+1]:u*3+1,m=s?s[u*3+2]:u*3+2,_=(n.getX(f)+n.getX(d)+n.getX(m))/3,g=(n.getY(f)+n.getY(d)+n.getY(m))/3,p=(n.getZ(f)+n.getZ(d)+n.getZ(m))/3;if(g<t&&p>e&&Math.abs(_)<.26){c++;continue}for(const x of[f,d,m])a.push(n.getX(x),n.getY(x),n.getZ(x)),i&&l.push(i.getX(x),i.getY(x),i.getZ(x))}if(c===0)return r;const h=new _e;return h.setAttribute("position",new $t(a,3)),i&&h.setAttribute("normal",new $t(l,3)),i||h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h}function mh(r,t=!0){const e=r.attributes.position,n=r.attributes.normal,i=r.index?r.index.array:null,s=(i?i.length:e.count)/3,o=[],a=[];for(let c=0;c<s;c++){const h=i?i[c*3]:c*3,u=i?i[c*3+1]:c*3+1,f=i?i[c*3+2]:c*3+2,d=(e.getX(h)+e.getX(u)+e.getX(f))/3;if(!(t?d>=0:d<0))for(const m of[h,u,f])o.push(e.getX(m),e.getY(m),e.getZ(m)),n&&a.push(n.getX(m),n.getY(m),n.getZ(m))}if(o.length===0)return null;const l=new _e;return l.setAttribute("position",new $t(o,3)),n&&l.setAttribute("normal",new $t(a,3)),n||l.computeVertexNormals(),l.computeBoundingBox(),l.computeBoundingSphere(),l}function Lu(r,t=1.45,e=100){if(!r||t<=0)return r;const n=r.attributes.position,i=r.index?r.index.array:null,s=(i?i.length:n.count)/3;if(s<=e)return r;let o=0;const a=new C,l=new C,c=new C,h=new C,u=new C,f=new C;for(let A=0;A<s;A++){const R=i?i[A*3]:A*3,b=i?i[A*3+1]:A*3+1,S=i?i[A*3+2]:A*3+2;a.fromBufferAttribute(n,R),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,S),h.subVectors(l,a),u.subVectors(c,a),o+=f.crossVectors(h,u).length()*.5}if(o<=0)return r;const m=Math.sqrt(4*o/s/Math.sqrt(3))*t;if(m<=1e-6)return r;const _=new Map,g=new Int32Array(n.count),p=A=>Math.floor(A/m);for(let A=0;A<n.count;A++){const R=n.getX(A),b=n.getY(A),S=n.getZ(A),P=`${p(R)},${p(b)},${p(S)}`;let N=_.get(P);N||(N={sx:0,sy:0,sz:0,n:0,id:_.size},_.set(P,N)),N.sx+=R,N.sy+=b,N.sz+=S,N.n++,g[A]=N.id}if(_.size>=n.count*.98)return r;const x=_.size,M=new Float32Array(x*3);for(const A of _.values())M[A.id*3]=A.sx/A.n,M[A.id*3+1]=A.sy/A.n,M[A.id*3+2]=A.sz/A.n;const y=[],L=new Set;for(let A=0;A<s;A++){const R=i?i[A*3]:A*3,b=i?i[A*3+1]:A*3+1,S=i?i[A*3+2]:A*3+2,P=g[R],N=g[b],B=g[S];if(P===N||N===B||P===B)continue;const I=Math.min(P,N,B),H=Math.max(P,N,B),z=P+N+B-I-H,J=I*1000003+z*1009+H;L.has(J)||(L.add(J),y.push(P,N,B))}if(y.length<12)return r;const E=new _e;return E.setAttribute("position",new ve(M,3)),E.setIndex(y),E.computeVertexNormals(),E.computeBoundingBox(),E.computeBoundingSphere(),E}const av=new It().makeRotationY(Math.PI);function Iu(r,t=1.45){r.scene.updateMatrixWorld(!0);const e=new Map,n=new Map;let i=0,s=0;return r.scene.traverse(o=>{if(!o.isMesh)return;s++;const l=(o.name||`Mesh_${e.size}`).replace(/\s+/g,"_").replace(/_\d+$/,"");let c=o.geometry.clone();c.applyMatrix4(o.matrixWorld),c.applyMatrix4(av);for(const f of Object.keys(c.attributes))["position","normal"].includes(f)||c.deleteAttribute(f);if(c.attributes.normal||c.computeVertexNormals(),e.has(l)){console.warn("[models] 节点重名，仅保留第一份：",l);return}c=Lu(c,typeof t=="number"?t:1.45,100);const u=c.index?c.index.count:c.attributes.position.count;i+=u/3,c.computeBoundingBox(),e.set(l,{geometry:c,materialName:o.material&&o.material.name||"M_Skin"}),n.set(l,c.boundingBox.clone())}),{raw:e,bounds:n,tris:Math.round(i),meshes:s}}function lv(r,t=Gs){const e=a=>r.get(a)||null,n=a=>[(a.min.x+a.max.x)/2,(a.min.y+a.max.y)/2,(a.min.z+a.max.z)/2],i={};for(const a of Object.keys(Gs))i[a]=sv(t[a]);const s=e("Head");if(s){const a=n(s),l=[a[0],s.min.y+.03,a[2]];i.Head=l,i.Collar=l.slice()}const o=e("Torso");if(o){const a=n(o),l=[a[0],o.min.y,a[2]];i.Torso=l,i.Shorts=l.slice()}for(const[a,l]of[["L","R"],["R","L"]]){const c=e(`Arm${a}`);if(c){const f=n(c);i[`Arm${l}`]=[f[0],c.max.y-.03,f[2]]}const h=e(`Leg${a}`);if(h){const f=n(h);i[`Leg${l}`]=[f[0],h.max.y-.005,f[2]]}const u=e(`Shoe${a}`);if(u){const f=n(u);i[`Foot${l}`]=[f[0],u.max.y-.025,f[2]]}}return i.Ball=[0,0,0],i}const gh=new Map,Go=new Map,qa=new Map,Wo=new Map;function cv(r=Sl){return qa.get(r)||null}function hv(r=Cu,t={}){if(Go.has(r))return Go.get(r);const e=t.decimate??1.45,n=Ml(r).then(i=>{const s=uv(i,r,e);return gh.set(r,s),s}).catch(i=>(console.warn("[models] base GLB 加载失败，回退程序化角色：",r,i&&i.message?i.message:i),gh.set(r,null),null));return Go.set(r,n),n}function uv(r,t,e){const{raw:n,bounds:i,tris:s,meshes:o}=Iu(r,e),a=lv(i),l=d=>uh[d]?uh[d]:d.startsWith("Hair")||d.startsWith("Acc_")||d.startsWith("Face")?"Head":null,c=new Map,h=new Map,u=new pn;for(const[d,m]of n){d!=="Ball"&&u.union(m.geometry.boundingBox);const _=nv[d]||d;h.set(_,m.materialName);const g=l(d),p=g&&a[g]?a[g]:[0,0,0];c.set(_,cn(m.geometry,p))}const f=["Hair","Hair_afro"].find(d=>c.has(d))||null;return{url:t,geoms:c,matNames:h,bounds:i,pivots:a,names:[...c.keys()],baseHairName:f,height:+(u.max.y-u.min.y).toFixed(4),footY:+u.min.y.toFixed(4),min:u.min.clone(),max:u.max.clone(),tris:s,meshCount:o,decimate:e,has:d=>c.has(d)}}function fv(r=Sl,t={}){if(Wo.has(r))return Wo.get(r);const e=t.decimate??1.45,n=Ml(r).then(i=>{const{raw:s,tris:o}=Iu(i,e);let a=0;for(const[c,h]of s){if(!c.startsWith("Face"))continue;h.geometry.index?h.geometry.index.count/3:h.geometry.attributes.position.count/3;const u=Lu(h.geometry,e>0?2.8:0,0);h.geometry.dispose(),h.geometry=u,a+=(u.index?u.index.count:u.attributes.position.count)/3}const l={url:r,raw:s,names:[...s.keys()],tris:o,faceTris:Math.round(a),has:c=>s.has(c)};return qa.set(r,l),l}).catch(i=>(console.warn("[models] parts GLB 未加载（发型/配饰使用回退）：",r,i&&i.message?i.message:i),qa.set(r,null),null));return Wo.set(r,n),n}function dv(r,t){const e=new Map,n=new Map,i=[];if(!r||!r.raw)return{hairs:e,acc:n,face:i};const s=t.pivots||Gs,o=s.Torso[1],a=s.Head[1];for(const[l,c]of r.raw){const h=c.geometry,u=c.materialName;h.computeBoundingBox();const f=h.boundingBox,d=(f.min.x+f.max.x)/2,m=f.max.x-f.min.x;if(l.startsWith("Face")){i.push({geometry:cn(h,s.Head),matName:u});continue}if(l.startsWith("Hair")){const S=l.slice(4).replace(/^_/,"")||"afro",P=S==="slick"?ov(h,s.Head[1]+.155,.16):h;e.set(S,{geometry:cn(P,s.Head),matName:u});continue}if(!l.startsWith("Acc_")){const b=l.toLowerCase();l.startsWith("Torso")?n.set(b,{matName:u,parts:{torso:cn(h,s.Torso)}}):l.startsWith("Shorts")&&n.set(b,{matName:u,parts:{shorts:cn(h,s.Shorts)}});continue}const _=l.slice(4).toLowerCase(),g={parts:{}},p=()=>{g.parts.head=cn(h,s.Head)},x=()=>{g.parts.torso=cn(h,s.Torso)},M=b=>{g.parts[b?"armR":"armL"]=cn(h,b?s.ArmR:s.ArmL)},y=()=>{if(m>.3){const P=mh(h,!0),N=mh(h,!1);if(P&&N){g.parts.legL=cn(P,s.LegL),g.parts.legR=cn(N,s.LegR);return}}const b=d<=0,S=cn(h,b?s.LegL:s.LegR);g.parts.legL=b?S:ph(S),g.parts.legR=b?ph(S):S},L=["headband","head","band","goggles","glasses","hairpin","clip","cap","hat"],E=["arm","arms","wrist","wristband","sleeve","armband","elbow"],A=["knee","knees","shin","sock","socks","leg","legs","legging","leggings","shinpad"],R=["torso","chest","shoulder","shoulders","jersey"];g.matName=u,L.includes(_)?p():_.startsWith("wristband")?M(_.endsWith("_r")?!0:_.endsWith("_l")?!1:d>=0):E.includes(_)?M(d>=0):A.includes(_)?y():R.includes(_)?x():f.max.y>a+.15?p():f.max.y>=o&&Math.abs(d)>.24?M(d>=0):f.max.y<=o+.15&&f.min.y<o-.1?y():x(),n.set(_,g)}return{hairs:e,acc:n,face:i}}function pv(r,t){if(!t)return{hairs:new Map,acc:new Map,face:[]};let e=r._resolvedParts;e||(e=new Map,r._resolvedParts=e);let n=e.get(t);return n||(n=dv(t,r),e.set(t,n)),n}function mv(r){const t=[];for(const n of r){if(!n||!n.geom)continue;const i=n.geom.index?n.geom.toNonIndexed():n.geom.clone();i.attributes.normal||i.computeVertexNormals();for(const l of Object.keys(i.attributes))["position","normal"].includes(l)||i.deleteAttribute(l);n.matrix?i.applyMatrix4(n.matrix):n.offset&&i.translate(n.offset[0],n.offset[1],n.offset[2]);const s=Cs.set(n.color??16777215),o=i.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=s.r,a[l*3+1]=s.g,a[l*3+2]=s.b;i.setAttribute("color",new ve(a,3)),t.push(i)}if(!t.length)return null;if(t.length===1)return t[0];const e=Ys(t,!1);for(const n of t)n.dispose();return e||(console.warn("[models] 合批失败，退回第一件"),t[0]||null)}const gv=.55;function _h(r,t,e={}){const n=r.pivots||Gs,i=r.bounds&&r.bounds.get("Head"),s=i?(i.min.x+i.max.x)/2:0,o=i?(i.min.y+i.max.y)/2:1.32,a=i?(i.min.z+i.max.z)/2:0,l=i?(i.max.x-i.min.x)/2:.36,c=i?(i.max.y-i.min.y)/2:.353,h=i?(i.max.z-i.min.z)/2:.349,u=(P,N)=>{const B=(P-s)/l,I=(N-o)/c;return a+h*Math.sqrt(Math.max(.06,1-B*B-I*I))},f=(P,N,B)=>[P-n.Head[0],N-n.Head[1],B-n.Head[2]],d=l/.36,m=.118*d,_=o+.022*d,g=o+.072*d,p=o-.068*d,x=o-.098*d,M=t.white??16777215,y=t.eye??1708560,L=t.hair??1709074,E=3809304;Cs.set(t.skin??14197626).lerp(new bt(t.blush??16748431),gv);const A=Cs.getHex(),R=[],b=(P,N,B,I=[0,0,0],H=[1,1,1])=>{R.push({geom:P,color:N,matrix:rv(B,I,H)})},S=(P,N)=>new Ce(1,P,N);for(const P of[-1,1]){const N=P*m,B=u(N,_)+.004;b(S(8,6),M,f(N,_,B),[0,P*-.12,0],[.056*d,.066*d,.03*d]);const I=N-P*.008*d,H=u(I,_-.004*d)+.03;b(S(6,5),y,f(I,_-.004*d,H),[0,0,0],[.031*d,.04*d,.02*d]),b(new Ce(1,5,4),M,f(I-.012*d,_+.016*d,H+.016),[0,0,0],[.012*d,.012*d,.008*d]),b(S(5,4),M,f(I+.011*d,_-.014*d,H+.014),[0,0,0],[.006*d,.006*d,.005*d]),b(new ce(.082*d,.02*d,.02*d),L,f(N,g,u(N,g)+.004),[0,P*-.18,P*.16]),b(S(6,4),A,f(P*.205*d,p,u(P*.205*d,p)+.002),[0,P*-.42,0],[.052*d,.032*d,.012*d])}return b(new fn(.052*d,.011*d,4,10,Math.PI),E,f(0,x,u(0,x)+.005),[.12,0,Math.PI],[1,.85,.7]),Cs.set(t.skin??14197626).multiplyScalar(.88),b(S(5,4),Cs.getHex(),f(0,o-.022*d,u(0,o-.022*d)+.006),[0,0,0],[.018*d,.014*d,.012*d]),R}const _v={Head:"skin",Neck:"skin",Hair:"hair",Torso:"jersey",Collar:"trim",Shorts:"shorts",StripeL:"trim",StripeR:"trim",ArmL:"skin",ArmR:"skin",LegL:"skin",LegR:"skin",ShoeL:"shoe",ShoeR:"shoe",SoleL:"sole",SoleR:"sole",Ball:"ball"};function xv(r,t={}){if(!r||!r.geoms)return null;const e=t.roster||{},n=t.team||{},i=t.index||0,s=r.geoms,o=r.matNames,a=r.pivots||Gs,l=t.parts!==void 0?t.parts:cv(),c=pv(r,l);let h=dh({roster:e,team:n,index:i});const u=t.scale??1,f=Pu(),d=$=>{const st=_v[$];if(st)return h[st];const q=o.get($),et=q&&fh[q];return h[et||"accent"]??16777215},m=($,st="trim")=>{const q=$&&fh[$];return h[q||st]??h[st]??16777215},_=$=>{const st=s.get($);return st?{geom:st,color:d($)}:null},g=($,st)=>[$[0]-st[0],$[1]-st[1],$[2]-st[2]],p=new se;p.name="PlayerRoot";const x=new se;x.name="Body",p.add(x);const M=($,st,q)=>{const et=new se;return et.name=$,st&&et.position.set(st[0],st[1],st[2]),q.add(et),et},y=M("Shorts",a.Torso,x),L=M("Torso",a.Torso,x),E=M("Head",g(a.Head,a.Torso),L),A=M("ArmL",g(a.ArmL,a.Torso),L),R=M("ArmR",g(a.ArmR,a.Torso),L),b=M("LegL",a.LegL,x),S=M("LegR",a.LegR,x),P=M("FootL",g(a.FootL,a.LegL),b),N=M("FootR",g(a.FootR,a.LegR),S);A.userData.side=-1,R.userData.side=1,b.userData.side=-1,S.userData.side=1;const B={shorts:y,torso:L,head:E,armL:A,armR:R,legL:b,legR:S},I={};for(const $ of Object.keys(B)){const st=new Rt(new _e,f);st.name=`Mesh_${$}`,st.frustumCulled=!0,B[$].add(st),I[$]=st}let H=null;t.numberTexture&&(H=vv(t.numberTexture),L.add(H));const z={assets:r,partsAssets:l||null,root:p,body:x,torso:L,head:E,armL:A,armR:R,legL:b,legR:S,footL:P,footR:N,shorts:y,collar:null,hair:null,materials:{},joints:{body:x,torso:L,head:E,armL:A,armR:R,legL:b,legR:S,footL:P,footR:N,shorts:y},parts:{torso:L,head:E,armL:A,armR:R,legL:b,legR:S,footL:P,footR:N,shorts:y},baseScale:u,totalHeight:r.height,merged:!0,numberMesh:H};z.hairStyle="afro",z.accessory=null,z._accActive=new Set,z.faceMode=t.face||"auto";const J=()=>["afro",...c.hairs.keys()].filter(($,st,q)=>q.indexOf($)===st);z.getAvailableHairs=J;const W=$=>{const st=$||"afro";if(st==="bald"||st==="none")return null;if(st==="afro"){const lt=s.get(r.baseHairName||"Hair");if(lt)return{geom:lt,color:h.hair};const tt=c.hairs.get("afro");return tt?{geom:tt.geometry,color:h.hair}:null}const q=c.hairs.get(st);if(q)return{geom:q.geometry,color:h.hair};const et=s.get(`Hair_${st}`);return et?{geom:et,color:h.hair}:!1},it=$=>{const st=[];for(const q of z._accActive){const et=c.acc.get(q);et&&et.parts&&et.parts[$]&&st.push({geom:et.parts[$],color:m(et.matName,"trim")})}return st},rt=$=>{const st=[];if($==="shorts"){for(const lt of["Shorts","StripeL","StripeR"]){const tt=_(lt);tt&&st.push(tt)}st.push(...it("shorts"))}else if($==="torso"){const lt=_("Torso");lt&&st.push(lt);const tt=_("Collar");tt&&st.push({geom:tt.geom,color:tt.color,offset:g(a.Collar,a.Torso)}),st.push(...it("torso"))}else if($==="head"){for(const dt of["Head","Neck"]){const St=_(dt);St&&st.push(St)}const lt=W(z.hairStyle);lt&&st.push({geom:lt.geom,color:h.hair});let tt=[];z.faceMode==="none"?tt=[]:z.faceMode==="procedural"?tt=_h(r,h,t):z.faceMode==="parts"?tt=c.face.map(dt=>({geom:dt.geometry,color:m(dt.matName,"accent")})):tt=c.face.length?c.face.map(dt=>({geom:dt.geometry,color:m(dt.matName,"accent")})):_h(r,h,t),st.push(...tt),st.push(...it("head"))}else if($==="armL"||$==="armR"){const lt=_($==="armL"?"ArmL":"ArmR");lt&&st.push(lt),st.push(...it($))}else if($==="legL"||$==="legR"){const lt=$==="legL"?"LegL":"LegR",tt=$==="legL"?"ShoeL":"ShoeR",dt=$==="legL"?"SoleL":"SoleR",St=$==="legL"?a.FootL:a.FootR,Pt=$==="legL"?a.LegL:a.LegR,qt=_(lt);qt&&st.push(qt);const zt=_(tt),re=_(dt),O=g(St,Pt);zt&&st.push({geom:zt.geom,color:zt.color,offset:O}),re&&st.push({geom:re.geom,color:re.color,offset:O}),st.push(...it($))}const q=I[$],et=mv(st);q.geometry&&q.geometry.dispose(),q.geometry=et||new _e,q.visible=!!et},_t=()=>{for(const $ of Object.keys(B))rt($)};return z.setHair=$=>{const st=W($);return st===!1?(z.hairStyle="afro",rt("head"),!1):(z.hairStyle=st?$==="bald"||$==="none"?"bald":$||"afro":"bald",rt("head"),!0)},z.setAccessory=$=>{const st=$==null?[]:Array.isArray($)?$.filter(Boolean):[$],q=new Set;let et=!0;for(const St of st){const Pt=String(St).toLowerCase();c.acc.has(Pt)?q.add(Pt):et=!1}const lt=z._accActive;z._accActive=q;const tt=new Set;for(const St of[...lt,...q]){const Pt=c.acc.get(St);if(Pt)for(const qt of Object.keys(Pt.parts))tt.add(qt)}for(const St of tt)rt(St);const dt=[...q];return z.accessory=dt.length?Array.isArray($)?dt:dt[0]:null,et},z.setFace=($="auto")=>{z.faceMode=$,rt("head")},z.setHair(e.hairStyle||"afro"),e.accessory&&z.setAccessory(e.accessory),rt("shorts"),rt("torso"),rt("armL"),rt("armR"),rt("legL"),rt("legR"),x.scale.setScalar(u*(e.height??1)),z.setAppearance=({roster:$=e,team:st=n,index:q=i}={})=>{if(h=dh({roster:$,team:st,index:q}),z.hairStyle=$.hairStyle||"afro",z._accActive=new Set,$.accessory){const et=Array.isArray($.accessory)?$.accessory:[$.accessory];for(const lt of et)c.acc.has(String(lt).toLowerCase())&&z._accActive.add(String(lt).toLowerCase());z.accessory=$.accessory}else z.accessory=null;_t(),x.scale.setScalar(u*($.height??1))},z}function vv(r){const t=(a,l,c,h)=>{const u=new Oe(a,l,6,1),f=u.attributes.position;for(let d=0;d<f.count;d++){const m=f.getX(d),_=f.getY(d),g=.221*Math.sqrt(Math.max(.15,1-m/.315*(m/.315))),p=(h?1:-1)*(g+.008);f.setXYZ(d,h?m:-m,_+c,p)}return f.needsUpdate=!0,u.computeBoundingSphere(),u},e=t(.27,.27,.15,!0),n=t(.33,.33,.16,!1),i=Ys([e,n],!1);e.dispose(),n.dispose();const s=new fe({map:r,transparent:!0,toneMapped:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Re}),o=new Rt(i,s);return o.name="Number",o.userData.noGhost=!0,o.renderOrder=1,o}async function yv(r={}){const t=r.url||Cu,e=r.partsUrl||Sl,n=r.decimate,[i,s]=await Promise.all([hv(t,{decimate:n}),r.parts!==void 0?Promise.resolve(r.parts):fv(e,{decimate:n})]);return i?xv(i,{...r,parts:s}):null}function xh(r){r&&(r.root&&r.root.parent&&r.root.parent.remove(r.root),r.root.traverse(t=>{t.isMesh&&(t.geometry&&t.geometry.dispose(),t.material&&t.material!==Pu()&&(t.material.map&&t.material.userData&&t.material.userData.ownsMap&&t.material.map.dispose(),t.material.dispose()))}))}const Mv=.9,vh={BOS:{0:{hairStyle:"afro",accessory:["hairpin","torso_shoulder","shorts_belt"]},1:{hairStyle:"pony",accessory:["wristband_r","sock"]},2:{hairStyle:"short",accessory:["headband","wristband_l"]}},HOU:{0:{hairStyle:"slick",accessory:["goggles","legging"]},1:{hairStyle:"bald",accessory:["headband","sock"]},2:{hairStyle:"braids",accessory:["knee","torso_shoulder","shorts_belt"]}}};function yh(r){r&&r.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()})}let Xo=null,qo=null,Yo=null,Ko=null;function Sv(){return Yo||(Yo=new gu({vertexColors:!0})),Yo}function bv(){return Ko||(Ko=new fe({vertexColors:!0})),Ko}const jo=1708560;function Tv(r,t,e){let n=(t-r+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),r+n*e}function Du(r=[0,0,0],t=[0,0,0],e=[1,1,1]){const n=new It;return n.compose(new C(r[0],r[1],r[2]),new xn().setFromEuler(new je(t[0],t[1],t[2])),new C(e[0],e[1],e[2])),n}function ge(r,t,e,n,i){return{geo:r,color:t,matrix:Du(e,n,i)}}function wv(r){const t=[];for(const n of r){let i=n.geo;if(i.index){const l=i.toNonIndexed();i.dispose(),i=l}i.applyMatrix4(n.matrix);const s=new bt(n.color),o=i.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=s.r,a[l*3+1]=s.g,a[l*3+2]=s.b;i.setAttribute("color",new ve(a,3));for(const l of Object.keys(i.attributes))l!=="position"&&l!=="normal"&&l!=="color"&&i.deleteAttribute(l);t.push(i)}if(!t.length)return null;if(t.length===1)return t[0];const e=Ys(t,!1);for(const n of t)n.dispose();return e||(console.warn("[character] mergeGeometries failed"),null)}function Ev(r){const t=r.map(({w:n,h:i,pos:s,rot:o})=>{const a=new Oe(n,i);return a.applyMatrix4(Du(s,o)),a}),e=Ys(t,!1);for(const n of t)n.dispose();return e}function Av(r,t,e,n){const i=r.skin,s=r.hair,o=e.jersey,a=e.shorts,l=e.trim,c=n===0?16777215:15921906,h=n===0?e.color:2237996,u=[ge(new Xs(.235,.265,.24,14),a,[0,.47,0],[0,0,0],[1,1,.82]),ge(new ce(.035,.2,.2),l,[-.252,.47,0]),ge(new ce(.035,.2,.2),l,[.252,.47,0]),ge(new Us(.225,.2,6,14),o,[0,.77,0],[0,0,0],[1,1,.72]),ge(new fn(.115,.03,6,16),l,[0,.985,0],[Math.PI/2,0,0])],f=[ge(new Ce(.29,18,14),i,[0,0,0],[0,0,0],[1,.97,1]),ge(new Ce(.06,8,6),i,[-.28,-.01,0]),ge(new Ce(.06,8,6),i,[.28,-.01,0]),ge(new ce(.075,.018,.02),s,[-.1,.092,.252],[0,0,.12]),ge(new ce(.075,.018,.02),s,[.1,.092,.252],[0,0,-.12])],d=r.hairStyle;d==="afro"?f.push(ge(new Ce(.325,16,12),s,[0,.085,-.035],[0,0,0],[1.04,.92,1.02])):d==="short"?f.push(ge(new Ce(.302,16,10,0,Math.PI*2,0,Math.PI*.56),s,[0,.025,-.01],[-.3,0,0])):d==="bald"&&f.push(ge(new Ce(.298,16,8,0,Math.PI*2,Math.PI*.42,Math.PI*.16),s,[0,0,0],[.4,0,0])),r.accessory==="headband"&&f.push(ge(new fn(.282,.038,8,22),16777215,[0,.075,0],[Math.PI/2-.08,0,0],[1,1,.92]));const m=[ge(new Ce(.036,8,8),jo,[-.098,.015,.262],[0,0,0],[.85,1.15,.6]),ge(new Ce(.036,8,8),jo,[.098,.015,.262],[0,0,0],[.85,1.15,.6]),ge(new fn(.05,.012,6,12,Math.PI),jo,[0,-.085,.262],[.15,0,Math.PI])],_=()=>[ge(new Us(.072,.24,5,10),i,[0,-.17,0]),ge(new Ce(.082,10,8),i,[0,-.36,0]),ge(new fn(.075,.024,6,12),l,[0,-.29,0],[Math.PI/2,0,0])],g=_(),p=_(),x=()=>[ge(new Us(.088,.2,5,10),i,[0,-.17,0]),ge(new ce(.19,.13,.31),c,[0,-.355,.05]),ge(new Ce(.095,10,8),c,[0,-.355,.19],[0,0,0],[1,.68,1]),ge(new ce(.2,.045,.36),h,[0,-.415,.07])],M=x(),y=x();return{body:u,head:f,eyes:m,armL:g,armR:p,legL:M,legR:y,number:[{w:.28,h:.28,pos:[0,.76,.176],rot:[0,0,0]},{w:.34,h:.34,pos:[0,.77,-.176],rot:[0,Math.PI,0]}],meshesMode:!1}}function ci(r,t,e){if(!t||!t.length)return;const n=wv(t);if(!n)return;const i=new Rt(n,e);r.add(i)}class Rv{constructor({teamId:t,teamConf:e,roster:n,index:i,isUser:s=!1,scene:o}){this.teamId=t,this.team=e,this.number=n.number,this.index=i,this.isUser=s,this.heightScale=n.height||1,this.pos=new C(0,0,0),this.vel=new C,this.facing=0,this.facingTarget=0,this.stamina=100,this.phase=Math.random()*Math.PI*2,this.state="idle",this.actionT=0,this.actionDur=1,this.jumpY=0,this.hasBall=!1,this.charging=!1,this.charge=0,this.dribblePhase=0,this.dribbleAmp=1,this.root=new se,this.root.position.copy(this.pos),this.body=new se,this.root.add(this.body),Xo||(Xo=Su()),this.shadow=new Rt(new Oe(1.05,.78),new fe({map:Xo,transparent:!0,depthWrite:!1,toneMapped:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.022,this.shadow.renderOrder=2,this.root.add(this.shadow);const a=Av(n,t,e,i),l=Sv();ci(this.body,a.body,l);const c=hx(n.number,"#ffffff",t==="BOS"?"#063a22":"#4a0c0c"),h=new fe({map:c,transparent:!0,toneMapped:!1,depthWrite:!1}),u=Ev(a.number);if(u){const f=new Rt(u,h);this.body.add(f)}this._numMat=h,this._numTex=c,this._disposed=!1,this._formaRig=null,this._formaFailed=!1,this.useForma=!1,this._p1BaseY=2.12,this.head=new se,this.head.position.y=1.185,this.body.add(this.head),ci(this.head,a.head,l),ci(this.head,a.eyes,bv()),this.armL=new se,this.armL.position.set(-.285,.915,0),ci(this.armL,a.armL,l),this.armL.userData.side=-1,this.armR=new se,this.armR.position.set(.285,.915,0),ci(this.armR,a.armR,l),this.armR.userData.side=1,this.body.add(this.armL,this.armR),this.legL=new se,this.legL.position.set(-.13,.42,0),ci(this.legL,a.legL,l),this.legL.userData.side=-1,this.legR=new se,this.legR.position.set(.13,.42,0),ci(this.legR,a.legR,l),this.legR.userData.side=1,this.body.add(this.legL,this.legR),this.body.scale.setScalar(this.heightScale),this.bodyBaseY=0,qo||(qo=ux()),this.p1=new lu(new ol({map:qo,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.p1.scale.set(.95,.59,1),this.p1.position.set(0,2.12,0),this.p1.renderOrder=20,this.p1.visible=!1,this.root.add(this.p1),this.ring=this.buildRing(),this.ring.visible=!1,o.add(this.root),o.add(this.ring),this._loadForma(n)}async _loadForma(t){try{const e=vh[this.teamId]&&vh[this.teamId][this.index],n={hairStyle:t.hairStyle||"afro",accessory:t.accessory||null},i={...t,...n,...e||{}},s=await yv({roster:i,team:this.team,index:this.index,isUser:this.isUser,scale:Mv,numberTexture:this._numTex});if(!s){this._formaFailed=!0;return}if(this._disposed){xh(s);return}this._applyForma(s)}catch(e){this._formaFailed=!0,console.warn("[character] Forma 模型接入失败，保留程序化角色：",e&&e.message?e.message:e)}}_applyForma(t){this.root.remove(this.body),yh(this.body),this._numMat&&(this._numMat.dispose(),this._numMat=null),this._formaRig=t,this.useForma=!0,this.formaRig=t,this.root.add(t.body),this.body=t.body,this.torso=t.torso,this.head=t.head,this.armL=t.armL,this.armR=t.armR,this.legL=t.legL,this.legR=t.legR,this.footL=t.footL,this.footR=t.footR,this._p1BaseY=.555+1.76*t.body.scale.y,this.p1&&(this.p1.position.y=this._p1BaseY)}buildRing(){const t=new se,e=new Rt(new pl(.52,32),new fe({color:3116287,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,e.renderOrder=4,t.add(e);const n=new Rt(new Vs(.54,.68,36),new fe({color:3116287,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1,side:Re}));n.rotation.x=-Math.PI/2,n.position.y=.032,n.renderOrder=5,t.add(n);const i=new Rt(new Vs(.44,.49,32),new fe({color:9421055,transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1,side:Re}));return i.rotation.x=-Math.PI/2,i.position.y=.033,i.renderOrder=5,t.add(i),t.userData.outer=n,t}setControlled(t){this.p1.visible=t,this.ring.visible=t}playAction(t,e){this.state=t,this.actionT=e,this.actionDur=e}faceDir(t,e){Math.abs(t)+Math.abs(e)>1e-4&&(this.facingTarget=Math.atan2(t,e))}teleport(t,e){this.pos.set(t,0,e),this.vel.set(0,0,0)}get forwardVec(){return new C(Math.sin(this.facing),0,Math.cos(this.facing))}get rightVec(){return new C(Math.cos(this.facing),0,-Math.sin(this.facing))}update(t){let e=1;this.state!=="idle"&&(this.actionT-=t,e=1-Math.max(this.actionT,0)/this.actionDur,this.actionT<=0&&(this.state="idle")),this.facing=Tv(this.facing,this.facingTarget,1-Math.exp(-t*14));const n=Math.hypot(this.vel.x,this.vel.z),i=Math.min(n/4.6,1);this.phase+=t*(3.2+n*2.25),this.hasBall&&n<1.5&&!this.charging&&(this.phase+=t*4);const s=performance.now()/1e3;let o=0,a=0,l=0,c=0,h=0,u=0,f=0,d=-.16,m=.16,_=0,g=0,p=0,x=0;const M=Math.sin(this.phase),y=Math.sin(this.phase*2);if(this.charging){const R=Math.min(this.charge,1);o=-.055-R*.07,a=-.06-R*.06,c=.38+R*.2,h=-.12-R*.1,u=-1.1-R*.35,f=-1.1-R*.35,d=-.32,m=.32,p=-.05}else if(this.state==="shoot"){const R=Math.sin(Math.min(e/.55,1)*Math.PI*.5),b=e>.45?(e-.45)/.55:0;c=.16-R*.1+b*.18,h=-.2+R*.1+b*.1,u=-2.45+b*.35,f=-2.85+b*.9,d=-.22,m=.2,g=0,a=-.04+b*.05,p=-.12+b*.08}else if(this.state==="dunk"){const R=Math.sin(Math.min(e/.55,1)*Math.PI*.5),b=e>.55?1:0;a=.1-b*.12,c=.55*R-.25*b,h=-.5*R+.35*b,f=-3+b*.9,m=.18,u=-.5,d=-.7,p=-.1}else if(this.state==="steal"){const R=Math.sin(Math.min(e/.6,1)*Math.PI);a=.42*R,o=-.08*R,f=-1.55*R-.2,m=.05,u=.5*R,d=-.4,c=.5*R,h=-.35*R}else if(this.state==="stumble"){const R=Math.sin(Math.min(e/.7,1)*Math.PI);a=-.35*R,l=Math.sin(e*14)*.14*R,d=-.9*R,m=.9*R,c=-.4*R,h=.4*R}else if(this.state==="celebrate"){const R=Math.sin(e*Math.PI);u=-2.7+Math.sin(s*12)*.2,f=-2.7+Math.sin(s*12+1.2)*.2,d=-.35,m=.35,c=Math.sin(s*10)*.25*R,h=-c,o=Math.abs(Math.sin(s*8))*.06*R}else if(this.state==="receive"){const R=Math.sin(Math.min(e/.5,1)*Math.PI);u=-1*R,f=-1*R,d=-.25,m=.25}else if(i>.08){const R=i;c=M*.95*R,h=-M*.95*R,o=Math.abs(y)*.035*R,a=.16*R,this.hasBall?(f=-.45+Math.sin(this.dribblePhase)*.65*this.dribbleAmp,m=.42,u=-M*.55*R-.25,d=-.55,o+=Math.abs(Math.sin(this.dribblePhase))*.02):(u=-M*.8*R,f=M*.8*R,d=-.28,m=.28),p=-a*.5}else{if(o=Math.sin(s*2.2+this.index)*.012,u=Math.sin(s*2.2+this.index)*.05,f=-Math.sin(s*2.2+this.index)*.05,this.hasBall){const R=Math.sin(this.dribblePhase);f=-.45+R*.65*this.dribbleAmp,m=.42,u=-.4,d=-.6,o+=Math.abs(R)*.015}c=0,h=0}this.legL.rotation.x=c,this.legR.rotation.x=h,this.armL.rotation.x=u,this.armR.rotation.x=f,this.armL.rotation.z=d,this.armR.rotation.z=m,this.armL.rotation.y=_,this.armR.rotation.y=g,this.body.rotation.x=a,this.body.rotation.z=l,this.head.rotation.x=p,this.head.rotation.y=x,this.body.position.y=this.bodyBaseY+this.jumpY+o;const L=Math.max(this.jumpY,0),E=Math.max(.45,1-L*.38);this.shadow.scale.set(E,E,1),this.shadow.material.opacity=Math.max(.35,1-L*.5),this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.facing,this.ring.position.set(this.pos.x,0,this.pos.z);const A=1+Math.sin(s*5.5)*.045;this.ring.scale.setScalar(A),this.p1.position.y=this._p1BaseY+Math.sin(s*3.4)*.05}dispose(t){this._disposed=!0,t.remove(this.root),t.remove(this.ring),this._formaRig?xh(this._formaRig):yh(this.body),this._numMat&&(this._numMat.dispose(),this._numMat=null)}}class Cv{constructor(t){this.radius=rs.ballRadius,this.pos=new C(0,1,0),this.vel=new C,this.state="loose",this.holder=null,this.flight=null,this.lastShotMeta=null,this.scoredOn=0,this.outOfBounds=!1,this.onEvent=null,this.group=new se;const e=new Se({color:15301154,roughness:.62,metalness:.05,emissive:3806720,emissiveIntensity:.35}),n=new Rt(new Ce(this.radius,20,16),e);this.group.add(n);const i=new fe({color:2364424}),s=this.radius+.0025,o=new Rt(new fn(s,.0065,6,26),i);o.rotation.x=Math.PI/2;const a=new Rt(new fn(s,.0065,6,26),i);a.rotation.y=Math.PI/2;const l=new Rt(new fn(s,.006,6,26),i);l.rotation.x=Math.PI/2,l.rotation.y=.6,l.scale.set(.7,1,.7),this.group.add(o,a,l),this.spin=new C(0,0,0),t.add(this.group),this.shadow=new Rt(new Oe(.8,.8),new fe({map:Su(),transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.024,this.shadow.renderOrder=3,t.add(this.shadow)}emit(t,e={}){this.onEvent&&this.onEvent(t,e)}get altitude(){return this.pos.y}attach(t){this.holder&&this.holder!==t&&(this.holder.hasBall=!1),this.state="held",this.holder=t,this.flight=null,this.scoredOn=0,this.outOfBounds=!1,t.hasBall=!0}detach(){this.holder&&(this.holder.hasBall=!1),this.holder=null}launchShot(t,e,n,i,s){this.detach(),this.state="shot",this.lastShotMeta=s,this.flight={type:"shot",from:t.clone(),to:e.clone(),T:Math.max(n,.25),t:0,arc:i,meta:s},this.pos.copy(t),this.vel.set(0,0,0),this.spin.set(-9,2,0),this.scoredOn=0,this.outOfBounds=!1,this.emit("shotLaunch",s)}launchPass(t,e,n,i,s){this.detach(),this.state="pass",this.flight={type:"pass",from:t.clone(),to:e.clone(),T:Math.max(n,.16),t:0,arc:i,receiver:s},this.pos.copy(t),this.spin.set(-6,1,0),this.scoredOn=0,this.outOfBounds=!1,this.emit("passLaunch",{receiver:s})}dropLoose(t=new C){this.detach(),this.state="loose",this.flight=null,this.vel.copy(t),this.emit("loose")}update(t){if(this.state==="held"){this.sync();return}if(this.state==="shot"||this.state==="pass"){const e=this.flight;e.t+=t;const n=Math.min(e.t/e.T,1);if(this.pos.x=e.from.x+(e.to.x-e.from.x)*n,this.pos.z=e.from.z+(e.to.z-e.from.z)*n,this.pos.y=e.from.y+(e.to.y-e.from.y)*n+e.arc*Math.sin(Math.PI*n),this.group.rotation.x+=t*10,this.group.rotation.z+=t*2,e.t>=e.T){const i=(e.to.x-e.from.x)/e.T,s=(e.to.z-e.from.z)/e.T,o=-e.arc*Math.PI/e.T;if(this.pos.copy(e.to),this.vel.set(i,o,s),e.type==="shot"){this.state="loose";const a=e.meta;this.flight=null,this.lastShotMeta=a,this.emit("shotReached",a)}else{const a=e.receiver;this.state="loose",this.flight=null,this.vel.multiplyScalar(.1),this.emit("passReached",{receiver:a,pos:this.pos.clone()})}}this.updateShadow(),this.sync();return}if(this.state==="loose"){const e=this.pos.y,n=this.pos.x;this.pos.z;const i=this.radius;if(this.vel.y-=rs.gravity*t,this.pos.addScaledVector(this.vel,t),this.pos.y<i){this.pos.y=i,this.vel.y<-1.2?(this.emit("bounce",{power:Math.min(-this.vel.y/9,1)}),this.vel.y=-this.vel.y*.64):this.vel.y=0,this.vel.y>-.4&&(this.vel.y=Math.max(this.vel.y,0)*.5),this.vel.x*=.88,this.vel.z*=.88;const o=Math.exp(-1.3*t);this.vel.y<=.01&&(this.vel.x*=o,this.vel.z*=o)}for(const o of[1,-1]){const a=o*Y.backboardX,l=n*o-a,c=this.pos.x*o-a;Math.abs(this.pos.z)<Y.backboardHalfW+i&&this.pos.y>Y.backboardBottom-i&&this.pos.y<Y.backboardTop+i&&(l>=i&&c<i?(this.pos.x=o*(a+i+.004),this.vel.x*o<0&&(this.vel.x=-this.vel.x*.56,this.vel.z*=.9,this.vel.y*=.94,this.emit("backboard",{power:Math.min(Math.abs(this.vel.x)/6,1)}))):l<=-i&&c>-i&&(this.pos.x=o*(a-i-.004),this.vel.x*o>0&&(this.vel.x=-this.vel.x*.56,this.vel.z*=.9,this.vel.y*=.94,this.emit("backboard",{power:Math.min(Math.abs(this.vel.x)/6,1)}))))}for(const o of[1,-1]){const a=o*Y.rimX,l=0,c=this.pos.x-a,h=this.pos.z-l,u=Math.hypot(c,h);if(u>1e-4){const f=a+c/u*Y.rimRadius,d=Y.rimY,m=l+h/u*Y.rimRadius,_=this.pos.x-f,g=this.pos.y-d,p=this.pos.z-m,x=Math.hypot(_,g,p),M=i+Y.rimTube;if(x<M&&x>1e-5){const y=new C(_/x,g/x,p/x);this.pos.addScaledVector(y,M-x);const L=this.vel.dot(y);L<0&&(this.vel.addScaledVector(y,-1.52*L),this.vel.multiplyScalar(.95),this.emit("rim",{power:Math.min(Math.abs(L)/6,1)}))}}this.scoredOn!==o&&e>=Y.rimY-.02&&this.pos.y<Y.rimY&&this.vel.y<0&&u<Y.rimRadius-.02&&(this.scoredOn=o,this.emit("score",{hoopDir:o,meta:this.lastShotMeta}))}!this.outOfBounds&&(Math.abs(this.pos.x)>Y.halfX||Math.abs(this.pos.z)>Y.halfZ)&&(this.outOfBounds=!0,this.emit("outOfBounds",{}));const s=Math.hypot(this.vel.x,this.vel.z);this.group.rotation.x+=t*(s*1.8+this.vel.y*.4),this.group.rotation.z+=t*1.2}this.updateShadow(),this.sync()}updateShadow(){const t=Math.max(this.pos.y,0),e=Math.max(.35,1-t*.1);this.shadow.position.set(this.pos.x,.024,this.pos.z),this.shadow.scale.set(e,e,1),this.shadow.material.opacity=Math.max(.15,.7-t*.05),this.shadow.visible=this.group.visible}sync(){this.group.position.copy(this.pos)}setVisible(t){this.group.visible=t,this.shadow.visible=t}}const Fi={particles:120,rings:8,ribbons:6,ribbonPoints:10,ghosts:6},Wi={BOS:{tail:3800970,head:15269873},HOU:{tail:16742972,head:16769162}},Bi={width:.9,life:.22,maxLen:1.3};function Pv(r){return r&&typeof r=="object"?{tail:r.tail??3800970,head:r.head??15269873}:typeof r=="string"&&Wi[r]?Wi[r]:typeof r=="string"?Wi.BOS:typeof r=="number"?{tail:r,head:16777215}:Wi.BOS}function Lv(){const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d");t.translate(32,32);const e=31,n=7;t.beginPath();for(let o=0;o<8;o++){const a=o*Math.PI/4-Math.PI/2,l=o%2===0?e:n,c=Math.cos(a)*l,h=Math.sin(a)*l;o===0?t.moveTo(c,h):t.lineTo(c,h)}t.closePath();const i=t.createRadialGradient(0,0,0,0,0,e);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.5,"rgba(255,255,255,0.95)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fill();const s=new hl(r);return s.colorSpace=Me,s}class Iv{constructor(t){this.scene=t,this.time=0,this.glowTex=fx("rgba(255,255,255,1)","rgba(255,255,255,0)"),this.starTex=Lv(),this.sprites=[],this.rings=[],this.pool=[],this.ringPool=[],this.ribbons=[],this.ghosts=[],this._ghostQueue=[],this._overlays=null,this._tmpColor=new bt;for(let e=0;e<Fi.particles;e++){const n=new ol({map:this.glowTex,color:16777215,transparent:!0,opacity:0,blending:Os,depthWrite:!1,toneMapped:!1}),i=new lu(n);i.visible=!1,i.renderOrder=8,t.add(i),this.pool.push({sprite:i,active:!1})}for(let e=0;e<Fi.rings;e++){const n=new fe({color:16777215,transparent:!0,opacity:0,blending:Os,depthWrite:!1,side:Re,toneMapped:!1}),i=new Rt(new Vs(.8,1,36),n);i.rotation.x=-Math.PI/2,i.visible=!1,i.renderOrder=7,t.add(i),this.ringPool.push({mesh:i,active:!1,delay:0,opacity0:.9})}for(let e=0;e<Fi.ribbons;e++)this.ribbons.push(this._createRibbon());for(let e=0;e<Fi.ghosts;e++)this.ghosts.push(this._createGhost())}_acquire(){for(const t of this.pool)if(!t.active)return t.active=!0,t.sprite.visible=!0,t;return null}_particle({x:t,y:e,z:n,color:i,size:s,scaleEnd:o,life:a,fadePow:l=1,vx:c=0,vy:h=0,vz:u=0,gravity:f=0,star:d=!1,opacity:m=1}){const _=this._acquire();if(!_)return null;const g=_.sprite;return g.position.set(t,e,n),g.material.map=d?this.starTex:this.glowTex,g.material.color.setHex(i),g.material.opacity=m,g.scale.setScalar(s),_.life=a,_.maxLife=a,_.scale0=s,_.scale1=o,_.vx=c,_.vy=h,_.vz=u,_.gravity=f,_.fadePow=l,_}trail(t,e,n,i,s=.6,o=.3,a=0,l=.2,c=0){this._particle({x:t,y:e,z:n,color:i,size:s,scaleEnd:s*.15,life:o,fadePow:1.2,vx:a,vy:l,vz:c,gravity:0,opacity:.75})}burst(t,e,n,i=[16765773,16777215],s=14,o=3.2,a=7,l=.55,c={}){const h=!!c.star,u=c.starMix||0,f=c.spread??1,d=c.lifeScale??1;for(let m=0;m<s;m++){const _=Math.random()*Math.PI*2,g=Math.random()*Math.PI*.5,p=o*(.4+Math.random()*.8),x=l*(.6+Math.random()*.8),M=(.5+Math.random()*.45)*d;this._particle({x:t,y:e,z:n,color:i[Math.random()*i.length|0],size:x,scaleEnd:x*.2,life:M,fadePow:1,vx:Math.cos(_)*Math.cos(g)*p*.6*f,vz:Math.sin(_)*Math.cos(g)*p*.6*.6*f+.8,vy:Math.sin(g)*p+1.2,gravity:a,star:h||u>0&&Math.random()<u})}}stars(t,e,n,i=[16769126,16765773,16777215],s=28,o=4.2,a=.5,l={}){this.burst(t,e,n,i,s,o,l.gravity??3.6,a,{star:!0,spread:l.spread??1.1,lifeScale:l.lifeScale??1.35})}ring(t,e,n,i,s=.25,o=2.2,a=.45,l={}){let c=this.ringPool.find(h=>!h.active);if(!c){c=this.ringPool[0];for(const h of this.ringPool)h.life<c.life&&(c=h)}c.active=!0,c.mesh.position.set(t,e,n),c.mesh.material.color.setHex(i),c.opacity0=l.opacity??.9,c.mesh.material.opacity=0,c.mesh.scale.setScalar(s),c.life=a,c.maxLife=a,c.s0=s,c.s1=o,c.delay=l.delay??0,c.mesh.visible=c.delay<=0,c.delay<=0&&(c.mesh.material.opacity=c.opacity0)}_createRibbon(){const t=Fi.ribbonPoints,e=new _e,n=new Float32Array(t*2*3),i=new Float32Array(t*2*4);e.setAttribute("position",new ve(n,3).setUsage(Ba)),e.setAttribute("color",new ve(i,4).setUsage(Ba));const s=[];for(let l=0;l<t-1;l++){const c=l*2;s.push(c,c+1,c+2,c+1,c+3,c+2)}e.setIndex(s),e.setDrawRange(0,0);const o=new fe({vertexColors:!0,transparent:!0,depthWrite:!1,blending:pi,side:Re,toneMapped:!1}),a=new Rt(e,o);return a.frustumCulled=!1,a.renderOrder=6,a.visible=!1,this.scene.add(a),{mesh:a,geom:e,pos:n,col:i,s:new Float32Array(t*4),count:0,active:!1,key:null,width:Bi.width,life:Bi.life,maxLen:Bi.maxLen,cTail:new bt(Wi.BOS.tail),cHead:new bt(Wi.BOS.head)}}ribbon(t,e,n,i,s="BOS",o={}){let a=this.ribbons.find(f=>f.active&&f.key===t);if(!a){if(a=this.ribbons.find(f=>!f.active),!a){a=this.ribbons[0];for(const f of this.ribbons){const d=f.count?f.s[(f.count-1)*4+3]:-1,m=a.count?a.s[(a.count-1)*4+3]:-1;d<m&&(a=f)}}a.key=t,a.count=0,a.active=!0}const l=Pv(s);a.cTail.setHex(l.tail),a.cHead.setHex(l.head),a.width=o.width??Bi.width,a.life=o.life??Bi.life,a.maxLen=o.maxLen??Bi.maxLen;const c=Fi.ribbonPoints,h=a.s;a.count>=c&&(h.copyWithin(0,4,c*4),a.count=c-1);const u=a.count*4;h[u]=e,h[u+1]=n,h[u+2]=i,h[u+3]=this.time,a.count++}ribbonClear(t){for(const e of this.ribbons)e.active&&e.key===t&&(e.count=0)}_updateRibbons(t){for(const e of this.ribbons){if(!e.active){e.mesh.visible=!1;continue}const n=e.s,i=this.time,s=e.life;let o=0;for(;o<e.count&&i-n[o*4+3]>=s;)o++;if(o>0&&(o>=e.count?e.count=0:(n.copyWithin(0,o*4,e.count*4),e.count-=o)),e.count>=2){const u=(e.count-1)*4;let f=0;for(;f<e.count-1;){const d=f*4,m=n[d]-n[u],_=n[d+1]-n[u+1],g=n[d+2]-n[u+2];if(m*m+_*_+g*g<=e.maxLen*e.maxLen)break;f++}f>0&&(n.copyWithin(0,f*4,e.count*4),e.count-=f)}if(e.count===0){e.active=!1,e.mesh.visible=!1,e.geom.setDrawRange(0,0);continue}if(e.count<2){e.mesh.visible=!1,e.geom.setDrawRange(0,0);continue}const a=e.pos,l=e.col,c=e.count,h=this._tmpColor;for(let u=0;u<c;u++){const f=u*4,d=i-n[f+3],m=Math.max(0,Math.min(1,1-d/s)),g=e.width*Math.pow(m,.5)*.5,p=u*6;a[p]=n[f],a[p+1]=n[f+1]+g,a[p+2]=n[f+2],a[p+3]=n[f],a[p+4]=n[f+1]-g,a[p+5]=n[f+2],h.copy(e.cTail).lerp(e.cHead,Math.pow(m,3.2));const x=.95*Math.pow(m,.7),M=u*8;l[M]=h.r,l[M+1]=h.g,l[M+2]=h.b,l[M+3]=x,l[M+4]=h.r,l[M+5]=h.g,l[M+6]=h.b,l[M+7]=x}e.geom.attributes.position.needsUpdate=!0,e.geom.attributes.color.needsUpdate=!0,e.geom.setDrawRange(0,(c-1)*6),e.mesh.visible=!0}}_createGhost(){const t=new se;t.visible=!1,t.matrixAutoUpdate=!1,this.scene.add(t);const e=new fe({color:16777215,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1});return{group:t,mat:e,meshes:[],active:!1,life:0,maxLife:.2,opacity0:.45}}_pickGhost(){let t=this.ghosts.find(e=>!e.active);if(!t){t=this.ghosts[0];for(const e of this.ghosts)e.life<t.life&&(t=e)}return t}_spawnGhost(t,e,n,i){if(!t||!t.traverse)return null;const s=this._pickGhost();t.updateWorldMatrix(!0,!0),s.mat.color.setHex(e),s.mat.opacity=i;let o=0;t.traverse(a=>{if(!a.isMesh||a.isSprite||a.isLine||a.userData&&a.userData.noGhost)return;const l=a.material;if(l&&l.map||a.visible===!1)return;let c=s.meshes[o];c||(c=new Rt(a.geometry,s.mat),c.matrixAutoUpdate=!1,c.frustumCulled=!1,c.renderOrder=5,s.meshes.push(c),s.group.add(c)),c.geometry=a.geometry,c.matrix.copy(a.matrixWorld),c.matrixWorldNeedsUpdate=!0,c.visible=!0,o++});for(let a=o;a<s.meshes.length;a++)s.meshes[a].visible=!1;return o===0?null:(s.active=!0,s.life=n,s.maxLife=n,s.opacity0=i,s.group.visible=!0,s.group.matrix.identity(),s.group.matrixWorldNeedsUpdate=!0,s.group.matrixWorldNeedsUpdate=!1,s)}afterimage(t,e=16777215,n={}){if(!t)return;const i=n.life??.2,s=n.opacity??.45,o=n.delay??0;if(o>0){this._ghostQueue.length<12&&this._ghostQueue.push({source:t,color:e,life:i,opacity:s,delay:o});return}this._spawnGhost(t,e,i,s)}afterimageBurst(t,e=16777215,n={}){if(!t)return;const i=n.count??3,s=n.interval??.05,o=n.life??.2,a=n.opacity??.45,l=n.delay??0;for(let c=0;c<i;c++)this.afterimage(t,e,{life:o,opacity:a,delay:l+c*s})}_ensureOverlays(){if(typeof document>"u")return null;if(this._overlays&&this._overlays.flash.isConnected)return this._overlays;const t=document.getElementById("stage")||document.body,e=(s,o)=>{let a=document.getElementById(s);return a||(a=document.createElement("div"),a.id=s,t.appendChild(a)),Object.assign(a.style,o),a},n=e("fx-flash",{position:"absolute",inset:"0",pointerEvents:"none",opacity:"0",zIndex:"13",background:"#ffffff",willChange:"opacity"}),i=e("fx-vignette",{position:"absolute",inset:"0",pointerEvents:"none",opacity:"0",zIndex:"12",background:"radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(0,0,0,0.78) 100%)",willChange:"opacity"});return this._overlays={flash:n,vign:i,flashA:0,flashDur:.12,flashT:0,vignA:0,vignDur:.3,vignT:0,flashOn:!1,vignOn:!1},this._overlays}flash(t="#ffffff",e=.32,n=.12){const i=this._ensureOverlays();i&&(i.flash.style.background=t,i.flashA=e,i.flashDur=Math.max(n,.02),i.flashT=i.flashDur,i.flashOn=!0,i.flash.style.opacity=String(e))}vignette(t=.3,e=.3){const n=this._ensureOverlays();n&&(n.vignA=t,n.vignDur=Math.max(e,.05),n.vignT=n.vignDur,n.vignOn=!0,n.vign.style.opacity="0")}_updateOverlays(t){const e=this._overlays;if(e){if(e.flashOn)if(e.flashT-=t,e.flashT<=0)e.flashOn=!1,e.flash.style.opacity="0";else{const n=1-e.flashT/e.flashDur;e.flash.style.opacity=String(e.flashA*Math.pow(1-n,1.6))}if(e.vignOn)if(e.vignT-=t,e.vignT<=0)e.vignOn=!1,e.vign.style.opacity="0";else{const n=1-e.vignT/e.vignDur,i=n<.22?n/.22:Math.pow(1-(n-.22)/.78,1.5);e.vign.style.opacity=String(e.vignA*i)}}}dunkImpact(t,e,n,i={}){const s=i.color??16757575;this.ring(t,e,n,s,.55,3.2,.5),this.ring(t,e,n,16777215,.3,2.4,.34,{delay:.06,opacity:.75}),i.floorRing!==!1&&this.ring(t,.06,n,s,.5,3,.45,{delay:.03,opacity:.55}),this.burst(t,e,n,i.colors||[16765773,16747068,16777215],20,4.4,6,.6,{starMix:.3,spread:1.15}),i.source&&this.afterimageBurst(i.source,i.ghostColor??16765773,{count:i.ghostCount??3,interval:i.ghostInterval??.05,life:i.ghostLife??.2,opacity:i.ghostOpacity??.45}),i.flash!==!1&&this.flash("#ffffff",i.flashAlpha??.22,.12),i.vignette!==!1&&this.vignette(i.vignetteStrength??.32,.34)}scoreFX(t,e,n,i,s={}){const a=(s.team||"BOS")==="HOU"?16742972:3800970;if(s.isDunk){this.dunkImpact(e,n,i,s);return}t>=3?(this.stars(e,n+.15,i,[16769126,16765773,16777215],28,4.6,.5,{gravity:3.4,lifeScale:1.35,spread:1.15}),this.ring(e,n,i,16765773,.5,3.6,.55),this.ring(e,n,i,a,.3,2.8,.42,{delay:.08,opacity:.8}),s.flash!==!1&&this.flash("#fff3c4",.16,.1),s.vignette!==!1&&this.vignette(.22,.28)):(this.burst(e,n+.15,i,[16769126,16777215,a],16,3.8,6,.55,{starMix:.25}),this.ring(e,n,i,a,.5,2.8,.48),s.vignette!==!1&&this.vignette(.14,.28))}update(t){this.time+=t;for(const e of this.pool){if(!e.active)continue;if(e.life-=t,e.life<=0){e.active=!1,e.sprite.visible=!1;continue}const n=1-e.life/e.maxLife,i=e.sprite;i.position.x+=e.vx*t,i.position.y+=e.vy*t,i.position.z+=e.vz*t,e.vy-=e.gravity*t,i.scale.setScalar(e.scale0+(e.scale1-e.scale0)*n),i.material.opacity=Math.pow(1-n,e.fadePow)}for(const e of this.ringPool){if(!e.active)continue;if(e.delay>0){if(e.delay-=t,e.delay>0)continue;e.mesh.visible=!0,e.mesh.material.opacity=e.opacity0}if(e.life-=t,e.life<=0){e.active=!1,e.mesh.visible=!1;continue}const n=1-e.life/e.maxLife;e.mesh.scale.setScalar(e.s0+(e.s1-e.s0)*(1-Math.pow(1-n,2.2))),e.mesh.material.opacity=e.opacity0*(1-n)}this._updateRibbons(t);for(let e=this._ghostQueue.length-1;e>=0;e--){const n=this._ghostQueue[e];n.delay-=t,n.delay<=0&&(this._ghostQueue.splice(e,1),this._spawnGhost(n.source,n.color,n.life,n.opacity))}for(const e of this.ghosts){if(!e.active)continue;if(e.life-=t,e.life<=0){e.active=!1,e.group.visible=!1;continue}const n=1-e.life/e.maxLife;e.mat.opacity=e.opacity0*(1-n)}this._updateOverlays(t)}}const Dv={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Mh=typeof import.meta<"u"&&Dv&&"/"||"/",Sh={props:`${Mh}models/arena/arena_props.glb`,referee:`${Mh}models/arena/referee.glb`},Uu={M_White:{color:15922423,roughness:.6,metalness:0},M_Skin:{color:15250572,roughness:.85},M_Hair:{color:1709072,roughness:.9},M_BenchGreen:{color:1997386,roughness:.62,metalness:.05},M_BenchDark:{color:1332794,roughness:.72,metalness:.05},M_BenchWood:{color:14264433,roughness:.55},M_SubGreen:{color:2002522,roughness:.78},M_SubWhite:{color:15790836,roughness:.82},M_CoolerBlue:{color:2845908,roughness:.5},M_BottleOrange:{color:15888412,roughness:.55},M_TowelWhite:{color:16054001,roughness:.95},M_TowelStripe:{color:1997386,roughness:.9},M_CamBody:{color:2764083,roughness:.6,metalness:.15},M_TripodDark:{color:1974566,roughness:.65,metalness:.2},M_CamLens:{color:1119516,roughness:.25,metalness:.35},M_TrophyDark:{color:2303790,roughness:.55,metalness:.2},M_Gold:{color:15909198,roughness:.3,metalness:.85},M_FoamGreen:{color:2002522,roughness:.8},M_SignWhite:{color:16054008,roughness:.8},M_ShirtWhite:{color:15922423,roughness:.8},M_ShirtBlack:{color:1447965,roughness:.8},M_PantsBlack:{color:1447965,roughness:.85},M_ShoeBlack:{color:1053206,roughness:.6},M_CapBlack:{color:1316378,roughness:.75},M_Eye:{color:1053206,roughness:.5}},Nu={color:9080728,roughness:.8,metalness:0},$o=new Map;let Ar=null;function Uv(){return Ar||(Ar=new Se({name:"arenaVertexColor",vertexColors:!0,roughness:.62,metalness:.06}),Ar)}function Nv(r){return(Uu[r]||Nu).color}function Ov(r){const t=r;if($o.has(t))return $o.get(t);const e=Uu[t]||Nu,n=new Se({name:t,color:e.color,roughness:e.roughness,metalness:e.metalness??0});return $o.set(t,n),n}const Ou={bench:"prop_bench",cooler:"prop_cooler",bottle:"prop_bottle",towel:"prop_towel",camera:"prop_camera",trophy:"prop_trophy",foamhand:"prop_foamhand",sign:"prop_sign"},Fv=Object.keys(Ou),Bv={high:["bench","cooler","bottle","towel","camera","trophy","foamhand","sign"],medium:["bench","cooler","bottle","towel","camera","trophy"],low:["bench","cooler","trophy"]},Zo={bench:{x:-13,z:9.55,rotY:Math.PI},cooler:{x:12.35,z:9.55,rotY:Math.PI},bottle:{x:13,z:9.62,rotY:Math.PI},towel:{x:11.85,z:9.75,rotY:Math.PI},camera:{x:15.25,z:9.55,rotY:Math.PI*.85},trophy:{x:-15.25,z:9.5,rotY:Math.PI},foamhand:{x:-11.85,z:10.05,rotY:Math.PI},sign:{x:-11.15,z:10.12,rotY:Math.PI},referee:{x:2.6,z:8.7,rotY:Math.PI*.82}},le={waist:[0,.62,0],neck:[0,1.04,0],shoulderL:[-.255,1,0],shoulderR:[.255,1,0],hipL:[-.115,.62,0],hipR:[.115,.62,0]},ki={torso:["RefTorso","RefStripe1","RefStripe2","RefStripe3","RefStripe4","RefCollar"],head:["RefHead","RefEyeL","RefEyeR","RefNose","RefCap","RefCapBrim"],armL:["RefArmL","RefArmB1L","RefArmB2L"],armR:["RefArmR","RefArmB1R","RefArmB2R"],legL:["RefLegL","RefShoeL","RefSoleL"],legR:["RefLegR","RefShoeR","RefSoleR"]};function kv(r){if(r==="high"||r==="medium"||r==="low")return r;const t=typeof window<"u"&&window.devicePixelRatio||1,e=typeof navigator<"u"&&navigator.deviceMemory||4;return t<=1.2&&e<=4?"low":t>=2&&e>=6?"high":"medium"}function bh(r){return Ml(r).catch(()=>null)}function Fu(r){r.traverse(t=>{if(!t.isMesh)return;const e=t.material&&t.material.name||t.userData.matName||"_default";t.material=Ov(e),t.castShadow=!1,t.receiveShadow=!1})}function zi(r,t,e){const n=new se,i=new C(e[0],e[1],e[2]);for(const s of t){const o=r.getObjectByName(s);if(!o)continue;o.updateWorldMatrix(!0,!1);const a=new Rt(o.geometry,o.material);a.name=s,o.matrixWorld.decompose(a.position,a.quaternion,a.scale),a.position.sub(i),n.add(a)}return n}function zv(r,t,e){const n=new se;n.name=`arena_${t}`,n.userData.propKey=t;const i=r.getObjectByName(Ou[t]);if(!i)return null;const s=i.clone(!0);Fu(s),s.updateMatrixWorld(!0);const o=new pn().setFromObject(s),a=o.getCenter(new C);return s.position.x-=a.x,s.position.z-=a.z,s.position.y-=o.min.y,n.add(s),n.position.set(e.x||0,e.y||0,e.z||0),n.rotation.y=e.rotY||0,e.scale&&n.scale.setScalar(e.scale),n}function Hv(r,t){t=t||r,t.updateMatrixWorld(!0);const e=new It().copy(t.matrixWorld).invert(),n=[],i=new It,s=new bt;if(r.traverse(h=>{if(!h.isMesh||!h.geometry)return;const u=h.material&&h.material.name||"_default",f=h.geometry.clone();for(const _ of Object.keys(f.attributes))_!=="position"&&_!=="normal"&&f.deleteAttribute(_);i.multiplyMatrices(e,h.matrixWorld),f.applyMatrix4(i),s.set(Nv(u));const d=f.attributes.position.count,m=new Float32Array(d*3);for(let _=0;_<d;_++)m[_*3]=s.r,m[_*3+1]=s.g,m[_*3+2]=s.b;f.setAttribute("color",new ve(m,3)),n.push(f)}),!n.length)throw new Error("no meshes");const o=n.every(h=>h.index),l=n.some(h=>h.index)&&!o?n.map(h=>h.index?h.toNonIndexed():h):n;if(l.length===1)return l[0];const c=Ys(l,!1);if(!c)throw new Error("mergeGeometries failed");return c}function Bu(r,t,e){try{const n=Hv(r,t),i=new Rt(n,Uv());return i.name=e||"arenaMerged",i.frustumCulled=!1,i.castShadow=!1,i.receiveShadow=!1,i}catch{return null}}function Vv(r,t){const e=new se;e.name="arenaReferee";const n=new se;n.name="refWaist",n.position.fromArray(le.waist),e.add(n);const i=zi(r,ki.torso,le.waist);i.name="refTorso",n.add(i);const s=zi(r,ki.head,le.neck);s.name="refHead",s.traverse(h=>{h.name==="RefEyeL"||h.name==="RefEyeR"?h.position.y-=.05:h.name==="RefNose"&&(h.position.y-=.04)}),s.position.set(le.neck[0]-le.waist[0],le.neck[1]-le.waist[1],le.neck[2]-le.waist[2]),n.add(s);const o=zi(r,ki.armL,le.shoulderL);o.name="refArmL",o.position.set(le.shoulderL[0]-le.waist[0],le.shoulderL[1]-le.waist[1],le.shoulderL[2]-le.waist[2]),n.add(o);const a=zi(r,ki.armR,le.shoulderR);a.name="refArmR",a.position.set(le.shoulderR[0]-le.waist[0],le.shoulderR[1]-le.waist[1],le.shoulderR[2]-le.waist[2]),n.add(a);const l=zi(r,ki.legL,le.hipL);l.name="refLegL",l.position.fromArray(le.hipL),e.add(l);const c=zi(r,ki.legR,le.hipR);return c.name="refLegR",c.position.fromArray(le.hipR),e.add(c),e.position.set(t.x||0,0,t.z||0),e.rotation.y=t.rotY||0,t.scale&&e.scale.setScalar(t.scale),a.rotation.x=.55,o.rotation.x=.05,a.rotation.z=-.12,{root:e,waist:n,torso:i,head:s,armL:o,armR:a,legL:l,legR:c,t:0,baseY:n.position.y}}function Gv(r){if(!r)return;const t=[["torso","refTorsoMesh"],["head","refHeadMesh"],["armL","refArmLMesh"],["armR","refArmRMesh"],["legL","refLegLMesh"],["legR","refLegRMesh"]];for(const[e,n]of t){const i=r[e];if(!i||!i.children.length)continue;const s=Bu(i,i,n);if(s){for(const o of[...i.children])i.remove(o);i.add(s)}}}async function Wv(r,t="medium",e={}){try{const n=kv(t),[i,s]=await Promise.all([bh(Sh.props),bh(Sh.referee)]);if(!i&&!s)return null;const o=new se;o.name="arenaProps";const a={...Zo,...e.layout||{}},l=new Set(e.props||Bv[n]),c=new se;if(c.name="arenaPropsStatic",o.add(c),i){const f=i.scene;f.updateMatrixWorld(!0);const d=[];for(const m of Fv){if(!l.has(m))continue;const _=zv(f,m,a[m]||Zo[m]);_&&(c.add(_),d.push(_))}if(e.merge!==!1&&d.length){const m=Bu(c,c,"arenaPropsMesh");if(m){for(const _ of d)c.remove(_);c.add(m)}}}let h=null;if(s&&e.referee!==!1){const f=s.scene;f.updateMatrixWorld(!0),Fu(f),h=Vv(f,a.referee||Zo.referee),e.merge!==!1&&Gv(h),o.add(h.root)}let u=e.animate!==!1;return o.userData={quality:n,referee:h,props:c,layout:a,setPaused(f){u=!f}},o.update=(f=.016)=>{if(!h||!u)return;h.t+=f;const d=h.t;h.waist.position.y=h.baseY+Math.sin(d*1.7)*.006,h.head.rotation.y=Math.sin(d*.8)*.16,h.head.rotation.x=Math.sin(d*1.3+.6)*.03,h.armR.rotation.x=.55+Math.sin(d*1.5)*.12,h.armL.rotation.x=.05+Math.sin(d*1.5+1.2)*.05,h.armR.rotation.z=-.12},r&&r.add(o),o}catch{return null}}function Th(r){r&&(r.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()}),r.parent&&r.parent.remove(r))}const wh=263948;function Xv(r){const t=new se;r.add(t);const e=th(2048),n=new Se({map:e,roughness:.42,metalness:.06}),i=new Rt(new Oe(Y.floorHalfX*2,Y.floorHalfZ*2),n);i.rotation.x=-Math.PI/2,i.position.y=0,t.add(i);let s=null,o=!1;function a(){if(s||o)return s;try{s=th(1024),s.anisotropy=4,s.needsUpdate=!0}catch(E){o=!0,console.warn("[court] createFloorTexture(1024) failed, keep 2048",E)}return s}const l=new Rt(new Oe(90,70),new Se({color:395791,roughness:.95}));l.rotation.x=-Math.PI/2,l.position.set(0,-.06,-8),t.add(l);const c=new W_(10467583,2365970,.35),h=new Ga(16773596,2.2);h.position.set(4,16,10),h.target.position.set(0,0,0);const u=new Ga(10405119,.25);u.position.set(-10,9,-10);const f=new yu(16767392,10,40,1.8);f.position.set(0,9,6),r.add(c,h,h.target,u,f);const d={right:Eh(1),left:Eh(-1)};t.add(d.right.group,d.left.group);const m=qv(t,r),_=Yv(),g=new Rt(new Oe(30,17),new fe({map:_,transparent:!0,opacity:.18,blending:Os,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(0,.035,.4),t.add(g),r.background=new bt(wh),r.fog=new rl(wh,30,80);let p=null,x=null,M=0;function y(E){const A=E.key==="high"?"high":E.key==="low"?"low":"medium";if(A===x)return;x=A;const R=++M;p&&(Th(p),p=null),Wv(t,A).then(b=>{if(b){if(R!==M){Th(b);return}p=b}})}function L(E){if(!E)return;y(E);const A=E.lights??4;if(u.visible=A>=3,f.visible=A>=4,c.visible=!0,h.visible=!0,r.fog){const R=E.fog||[30,80];r.fog.near=R[0],r.fog.far=R[1]}if(E.floorW&&E.floorW<2048){const R=a();R&&n.map!==R&&(n.map=R,n.needsUpdate=!0)}else n.map!==e&&(n.map=e,n.needsUpdate=!0);m.setTier(E)}return{group:t,hoops:d,crowd:m,lights:{hemi:c,key:h,fill:u,warm:f},floor:i,spot:g,setQuality:L,update(E,A){m.update(E,A);for(const R of[d.left,d.right])R.update(E);p&&p.update(E)},getArenaProps(){return p}}}function Eh(r){const t=new se,e=new Se({color:1149518,roughness:.45,metalness:.25}),n=new Se({color:679478,roughness:.6,metalness:.15}),i=new Se({color:16777215,roughness:.35}),s=new Se({color:16734740,roughness:.35,metalness:.35,emissive:5903872,emissiveIntensity:.5}),o=r*15.75,a=new Rt(new ce(1.5,1.15,1.25),e);a.position.set(o,.575,0),t.add(a);const l=new Rt(new ce(1.46,.42,1.28),n);l.position.set(o,.25,0),t.add(l);const c=new Rt(new ce(.9,.3,1.27),i);c.position.set(o,.72,0),t.add(c);const h=new C(r*15.65,1.35,0),u=new C(r*13.55,3.82,0),f=h.distanceTo(u),d=new Rt(new ce(f,.26,.3),e);d.position.copy(h).lerp(u,.5),d.rotation.z=Math.atan2(u.y-h.y,u.x-h.x),t.add(d);const m=new C(r*15.7,.85,0),_=new C(r*13.7,3.15,0),g=new Rt(new ce(m.distanceTo(_),.14,.18),n);g.position.copy(m).lerp(_,.5),g.rotation.z=Math.atan2(_.y-m.y,_.x-m.x),t.add(g);const p=new Rt(new ce(.16,.5,.34),n);p.position.set(r*13.3,3.55,0),t.add(p);const x=r*Y.backboardX,M=Y.backboardHalfW*2,y=Y.backboardTop-Y.backboardBottom,L=(Y.backboardTop+Y.backboardBottom)/2,E=new Rt(new Oe(M,y),new mn({color:14676223,transparent:!0,opacity:.2,roughness:.05,metalness:0,side:Re,depthWrite:!1}));E.position.set(x,L,0),E.rotation.y=Math.PI/2,t.add(E);const A=lx(),R=new Rt(new Oe(M,y),new fe({map:A,transparent:!0,side:Re,depthWrite:!1,toneMapped:!1}));R.position.set(x-r*.012,L,0),R.rotation.y=Math.PI/2,t.add(R);const b=new Se({color:15265525,roughness:.4,metalness:.4}),S=new Rt(new ce(.07,.07,M),b);S.position.set(x,Y.backboardTop,0);const P=S.clone();P.position.y=Y.backboardBottom,t.add(S,P);for(const J of[-M/2,M/2]){const W=new Rt(new ce(.07,y,.07),b);W.position.set(x,L,J),t.add(W)}const N=r*Y.rimX,B=new Rt(new fn(Y.rimRadius,Y.rimTube,10,32),s);B.rotation.x=Math.PI/2,B.position.set(N,Y.rimY,0),t.add(B);const I=new Rt(new ce(.22,.1,.16),s);I.position.set((N+x)/2+r*.02,Y.rimY-.02,0),t.add(I);const H=cx(),z=new Rt(new Xs(Y.rimRadius*.97,Y.rimRadius*.72,.52,20,1,!0),new fe({map:H,transparent:!0,alphaTest:.25,side:Re,depthWrite:!1,toneMapped:!1}));return z.position.set(N,Y.rimY-.26,0),t.add(z),{group:t,dir:r,rimPos:new C(N,Y.rimY,0),net:z,rim:B,swishT:0,swishPower:0,onScore(J=1){this.swishT=.55,this.swishPower=J},update(J){const W=performance.now()/1e3;if(this.swishT>0){this.swishT-=J;const it=Math.max(this.swishT/.55,0),rt=Math.sin((1-it)*22)*it;this.net.scale.set(1+.16*rt,1+.22*it,1+.16*rt),this.net.position.y=Y.rimY-.26-.03*it,this.net.rotation.y=rt*.25}else this.net.scale.setScalar(1),this.net.position.y=Y.rimY-.26,this.net.rotation.y=Math.sin(W*1.4+r)*.04}}}function qv(r,t){const e=new Se({color:658964,roughness:.92}),n=new Se({color:527120,roughness:.95}),i=4,o=i+11,a=.92,l=-11.75,c=j=>.52+j*.43;for(let j=0;j<o;j++){const w=l-j*a,v=j*.43+.52,D=new Rt(new ce(42,v,a+.02),j<i?e:n);D.position.set(0,v/2,w),r.add(D)}const h=new Rt(new Oe(52,16),new fe({color:198154}));h.position.set(0,7,l-o*a-.4),r.add(h);const u=new Rt(new ce(36,.16,.14),new Se({color:1870418,roughness:.5}));u.position.set(0,1.02,l-a*.5),r.add(u);const f=new fe({map:eh("BOUNCE","red"),toneMapped:!1}),d=new fe({map:eh("BOUNCE","blue"),toneMapped:!1}),m=4.82,_=1,g=1.36,p=-10.42,x=4.9,M=8,y=new Se({color:658964,roughness:.8});for(let j=0;j<M;j++){const w=-M*x*.5+x*.5+j*x,v=j%2?d:f,D=new Rt(new Oe(m,_),v);D.position.set(w,g,p),r.add(D);const V=new Rt(new ce(x-.04,_+.1,.12),y);V.position.set(w,g,p-.08),r.add(V)}const L=new Rt(new ce(40,.82,.3),new Se({color:678454,roughness:.7}));L.position.set(0,.41,p-.22),r.add(L);const E=new Rt(new ce(42,.5,.3),new Se({color:478510,roughness:.75}));E.position.set(0,.25,10.55),r.add(E);const A=ax("BOUNCE · 3V3"),R=new fe({map:A,toneMapped:!1});for(const j of[-12,-4,4,12]){const w=new Rt(new Oe(2.6,.36),R);w.position.set(j,.26,10.38),w.rotation.y=Math.PI,r.add(w)}const b=new Se({color:725273,roughness:.9});for(const j of[-1,1]){const w=new Rt(new ce(.6,2.2,14),b);w.position.set(j*18.6,1.1,-3),r.add(w)}const S=[],P=[],N=["#e94b4b","#f2c14e","#4d8ef7","#ffffff","#f28c3a","#8f6cf0","#4fd18b","#f26ca7","#ffd9a0","#62c6e8","#c9d4e0","#eae2c8"],B=["#e8b48c","#d49a6a","#b67b4e","#8a5a36","#6b4226","#f2c9a5"],I=["#1a1410","#3a2415","#6a4424","#c9a35a","#2b2b2b","#a8a8a8"];for(let j=0;j<i;j++){const w=l-j*a,v=c(j);for(let D=-18.6;D<=18.6;D+=1.12)Math.abs(D)<.5&&j===0||S.push({x:D+(Math.random()-.5)*.28,y:v,z:w+(Math.random()-.5)*.12,row:j,front:!0,scale:.9+Math.random()*.16,shirt:N[Math.random()*N.length|0],skin:B[Math.random()*B.length|0],hair:I[Math.random()*I.length|0],phase:Math.random()*Math.PI*2})}for(let j=i;j<o;j++){const w=l-j*a,v=c(j);for(let D=-20;D<=20;D+=1.02){const V=Math.random();P.push({x:D+(Math.random()-.5)*.3,y:v,z:w,row:j,front:!1,scale:.86+Math.random()*.14,shirt:V<.45?"#0f4a2f":V<.7?"#16324f":V<.86?"#3b2020":"#2a2a2a",skin:Math.random()<.5?"#3a2c24":"#4a3a30",hair:"#0d0d0d",phase:Math.random()*Math.PI*2})}}const H={body:new Io({color:16777215}),head:new Io({color:16777215}),hair:new Io({color:16777215})},z=new Xs(.17,.21,.62,6),J=new Map,W=new Map;function it(j){const w=j[0]+"x"+j[1];return J.has(w)||J.set(w,new Ce(.215,j[0],j[1])),J.get(w)}function rt(j){const w=j[0]+"x"+j[1];return W.has(w)||W.set(w,new Ce(.225,j[0],j[1],0,Math.PI*2,0,Math.PI*.55)),W.get(w)}const _t=[8,6],$=new de,st=new bt;function q(j,w){const v=j.length,D=new Or(z,H.body,v),V=new Or(it(_t),H.head,v),Q=new Or(rt(_t),H.hair,v),Z=w?Ba:Br;D.instanceMatrix.setUsage(Z),V.instanceMatrix.setUsage(Z),Q.instanceMatrix.setUsage(Z),D.frustumCulled=!1,V.frustumCulled=!1,Q.frustumCulled=!1;for(let vt=0;vt<v;vt++){const ct=j[vt];st.set(ct.shirt),ct.front||st.multiplyScalar(.85),D.setColorAt(vt,st),st.set(ct.skin),V.setColorAt(vt,st),st.set(ct.hair),Q.setColorAt(vt,st)}return D.instanceColor&&(D.instanceColor.needsUpdate=!0),V.instanceColor&&(V.instanceColor.needsUpdate=!0),Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),t.add(D,V,Q),{seats:j,n:v,bodies:D,heads:V,hairs:Q,bodyGeo:z}}function et(j,w,v,D){const V=w.scale;$.position.set(w.x,w.y+.31*V+D,w.z),$.rotation.set(0,0,0),$.scale.set(V,V,V*.8),$.updateMatrix(),j.bodies.setMatrixAt(v,$.matrix),$.position.set(w.x,w.y+.79*V+D,w.z+.02),$.scale.set(V,V*1.02,V),$.updateMatrix(),j.heads.setMatrixAt(v,$.matrix),$.position.set(w.x,w.y+.825*V+D,w.z-.015),$.rotation.set(-.28,0,0),$.updateMatrix(),j.hairs.setMatrixAt(v,$.matrix)}function lt(j,w){const{seats:v,n:D}=j;for(let V=0;V<D;V++)et(j,v[V],V,0);j.bodies.instanceMatrix.needsUpdate=!0,j.heads.instanceMatrix.needsUpdate=!0,j.hairs.instanceMatrix.needsUpdate=!0}const tt=q(S,!0),dt=q(P,!1);lt(tt),lt(dt);let St=tt.n,Pt=dt.n;function qt(j,w){j.bodies.count=w,j.heads.count=w,j.hairs.count=w;const v=w<=0;j.bodies.visible=!v,j.heads.visible=!v,j.hairs.visible=!v}qt(tt,St),qt(dt,Pt);function zt(j){const w=tt.n+dt.n,v=Math.min(j&&j.crowd?j.crowd:w,w);St=Math.min(tt.n,v),Pt=Math.max(0,Math.min(dt.n,v-tt.n)),qt(tt,St),qt(dt,Pt);const D=it(j.headSeg||_t),V=rt(j.hairSeg||_t);for(const Q of[tt,dt])Q.heads.geometry!==D&&(Q.heads.geometry=D),Q.hairs.geometry!==V&&(Q.hairs.geometry=V)}const re=.25,O=1/30;let Fe=0,Ht=0,Vt=!1;function Ct(j){const{seats:w,n:v}=tt,D=Math.min(v,St);for(let V=0;V<D;V++){const Q=w[V],Z=Math.max(0,Math.sin(Fe*9+Q.phase))*.18*j;et(tt,Q,V,Z)}tt.bodies.instanceMatrix.needsUpdate=!0,tt.heads.instanceMatrix.needsUpdate=!0,tt.hairs.instanceMatrix.needsUpdate=!0}function oe(){const{seats:j,n:w}=tt,v=Math.min(w,St);for(let D=0;D<v;D++)et(tt,j[D],D,0);tt.bodies.instanceMatrix.needsUpdate=!0,tt.heads.instanceMatrix.needsUpdate=!0,tt.hairs.instanceMatrix.needsUpdate=!0}return{count:tt.n+dt.n,frontCount:tt.n,rearCount:dt.n,setTier:zt,update(j,w){const v=Math.min(Math.max(w,0),1);if(!(v>re)){Vt&&(Vt=!1,oe());return}Vt=!0,Fe+=j,Ht+=j,!(Ht<O)&&(Ht=Ht%O,Ct(v))}}}function Yv(){const r=document.createElement("canvas");r.width=256,r.height=256;const t=r.getContext("2d"),e=t.createRadialGradient(128,128,10,128,128,126);return e.addColorStop(0,"rgba(255,240,210,0.9)"),e.addColorStop(.5,"rgba(255,240,210,0.35)"),e.addColorStop(1,"rgba(255,240,210,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),new hl(r)}const te=(r,t,e)=>Math.max(t,Math.min(e,r)),Ah=(r,t,e)=>r+(t-r)*e,Hi=r=>r==="BOS"?"HOU":"BOS";function Rh(){return{BOS:{fgm:0,fga:0,tpm:0,tpa:0,pts:0,stl:0,blk:0},HOU:{fgm:0,fga:0,tpm:0,tpa:0,pts:0,stl:0,blk:0}}}function Kv(){try{const r=JSON.parse(Tu("bounce-record",'{"wins":0,"losses":0}'));return{wins:r.wins|0,losses:r.losses|0}}catch{return{wins:0,losses:0}}}class jv{constructor({canvas:t,input:e,audio:n,ui:i}){this.canvas=t,this.input=e,this.audio=n,this.ui=i,this.renderer=new a_({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Me,this.renderer.toneMapping=Ph,this.renderer.toneMappingExposure=1.12,this.scene=new l_,this.camera=new ze(26,16/9,.5,260),this.arena=Xv(this.scene),this.fx=new Iv(this.scene),this.ball=new Cv(this.scene),this.ball.onEvent=(s,o)=>this._onBallEvent(s,o),this.teams={BOS:[],HOU:[]},this.players=[];for(const s of["BOS","HOU"])rx[s].forEach((o,a)=>{const l=new Rv({teamId:s,teamConf:Je[s],roster:o,index:a,isUser:s==="BOS"&&a===0,scene:this.scene});this._resetRuntime(l),this.teams[s].push(l),this.players.push(l)});if(this.ctrl=null,this._manualCtrl=null,this.diffKey="normal",this.conf=No.normal,this.phase="menu",this.demoMode=!1,this.paused=!1,this.scores={BOS:0,HOU:0},this.stats=Rh(),this.quarter=1,this.clock=Y.quarterSeconds,this.shotClock=Y.shotClock,this.possTeam="BOS",this.hype=.15,this._lastAudioHype=.15,this.shake=0,this.camFocus=0,this.titleT=0,this.deadTimer=0,this.deadNextTeam=null,this.deadFormation=null,this.breakTimer=0,this.buzzerWait=0,this._breakNextQuarter=2,this._nextPossTeam="BOS",this._endAfterDead=!1,this._shotInFlight=!1,this._buzzerPending=!1,this._buzzerAlreadySounded=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this._now=performance.now(),this._slowmoT=0,this._camKick=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._makeStreak={BOS:0,HOU:0},this._hint=this._newHintState(),this._mvp=null,this.record=Kv(),this.ui.updateRecord(this.record),this._proj=new C,this._lastT=performance.now(),this._menuInited=!1,this.stage=document.getElementById("stage"),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),window.addEventListener("orientationchange",()=>setTimeout(this._onResize,150)),window.ResizeObserver)try{new ResizeObserver(this._onResize).observe(this.stage)}catch{}this.resize(),this.input.onPause=()=>{["live","dead","break"].includes(this.phase)&&this.togglePause()},this.ui.showScreen("title"),this.ui.showHud(!1),this.ui.setPauseButtonVisible(!1),this.ui.setTouchVisible(!1),this._setupTitleScene()}_resetRuntime(t){t.vel.set(0,0,0),t.pos.set(0,0,0),t.hasBall=!1,t.charging=!1,t.charge=0,t.chargeTarget=1.07,t.humanCharge=!1,t.state="idle",t.actionT=0,t.actionDur=1,t.jumpY=0,t.stamina=100,t._wantVx=0,t._wantVz=0,t._noPickup=0,t._stealCooldown=0,t._trailAcc=0,t._dribPrev=0,t._contestT=0,t._dunk=null,t._sprinting=!1,t._exhausted=!1,t.points=0,t.fgm=0,t.fga=0,t.ai={think:.3+Math.random()*.4,handleThink:.3+Math.random()*.3,cutT:0,cutThink:2+Math.random()*2,stealT:.5+Math.random()*.6,driveSide:Math.random()<.5?1:-1}}resize(){const t=this.stage.clientWidth,e=this.stage.clientHeight;t<2||e<2||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this._hint&&(this._hint.rect=null,this._hint.cur=null,this._hint.blocked=!1),this._updateCamera(0,!0))}startLoop(){this.renderer.setAnimationLoop(()=>this._frame())}_frame(){const t=performance.now(),e=Math.min((t-this._lastT)/1e3,.05);if(this._lastT=t,this._now=t,this.phase==="menu")this._updateMenu(e);else if(this.paused){const n=this.input.consumeEvents();for(const i of n)if(i.type==="pause"){this.togglePause();break}}else{const n=this._slowmoT>0?.35:1;this._slowmoT>0&&(this._slowmoT=Math.max(0,this._slowmoT-e)),this._updateGame(e*n,e)}this.renderer.render(this.scene,this.camera)}_setupTitleScene(){var s,o,a,l;this.phase="menu",this.demoMode=!1,this.paused=!1,this.ctrl=null,this.cancelAllCharges(),this._buzzerPending=!1,this.buzzerWait=0,this._slowmoT=0,this._camKick=null,this._shootBuffer=0,this._endAfterDead=!1,this._oobTo=null,this.deadFormation=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._hint=this._newHintState(),(o=(s=this.ui).hideHint)==null||o.call(s);for(const c of this.players)c._dunk=null,c.charging=!1,c.charge=0,c.humanCharge=!1,c._stealCooldown=0,c.state="idle",c.actionT=0;this.ball.detach();const t=this.teams.BOS,e=this.teams.HOU,n=[[-2.4,.2],[-3.6,2.9],[-3.6,-2.6]],i=[[2.4,-.2],[3.6,2.7],[3.6,-2.8]];t.forEach((c,h)=>{c.teleport(n[h][0],n[h][1]),c.faceDir(1,0),c.facing=c.facingTarget,c.state="idle",c.setControlled(!1),c.hasBall=!1}),e.forEach((c,h)=>{c.teleport(i[h][0],i[h][1]),c.faceDir(-1,0),c.facing=c.facingTarget,c.state="idle",c.setControlled(!1),c.hasBall=!1}),this.ball.attach(t[0]),(l=(a=this.ball).teleportTo)==null||l.call(a,0,0,0),this.titleT=0,this.camFocus=0,this.hype=.2}_updateMenu(t){this.titleT+=t,this._updateHeldBall(t),this.ball.update(t);for(const e of this.players)e.jumpY=0,e.update(t);this.arena.update(t,.25),this.fx.update(t),this.camFocus=Math.sin(this.titleT*.28)*3.4,this._updateCamera(t)}startGame(t){var e,n;this.diffKey=t||this.ui.selectedDiff||"normal",this.conf=No[this.diffKey]||No.normal,this.scores={BOS:0,HOU:0},this.stats=Rh(),this.quarter=1,this.clock=Y.quarterSeconds,this.shotClock=Y.shotClock,this.paused=!1,this.input.clearTransient(),this.hype=.6,this.shake=0,this.buzzerWait=0,this._endAfterDead=!1,this._shotInFlight=!1,this._buzzerPending=!1,this._buzzerAlreadySounded=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this._slowmoT=0,this._camKick=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._makeStreak={BOS:0,HOU:0},this._hint=this._newHintState(),this._mvp=null,(n=(e=this.ui).hideHint)==null||n.call(e),this.deadTimer=0,this.breakTimer=0,this.camFocus=0,this.deadFormation=null;for(const i of this.players)this._resetRuntime(i),i.setControlled(!1);this.cancelAllCharges(),this.ball.outOfBounds=!1,this.ball.scoredOn=0,this.ball.lastShotMeta=null,this.ball._intercepted=!1,this.ball.flight=null,this.possTeam="BOS",this._placeFormation("BOS"),this.ball.attach(this.teams.BOS[0]),this.phase="live",this._updateControl(),this.ui.showScreen(null),this.ui.hideTransient(),this.ui.showHud(!0),this.ui.setPauseButtonVisible(!0),this.ui.setTouchVisible(!this.demoMode),this.audio.init(),this.audio.whistle(),this.ui.banner("开球！","第 1 节 · PNE vs FOX",""),this._lastT=performance.now(),this._updateCamera(0,!0),this._updateUI(0)}restart(){this.paused=!1,this.startGame(this.diffKey)}setDemoMode(t){this.demoMode=!!t,this.demoMode?(this._manualCtrl=null,this.ctrl&&this.ctrl.setControlled(!1),this.ctrl=null,this.cancelAllCharges(),this.ui.updateMeter({visible:!1}),this.ui.setTouchVisible(!1),this.ui.setPauseButtonVisible(!1)):(this.ui.setTouchVisible(!0),this.ui.setPauseButtonVisible(this.phase==="live"||this.phase==="dead"||this.phase==="break"),this._updateControl())}quitToTitle(){this.paused=!1,this.input.clearTransient(),this.ui.hideTransient(),this.ui.showHud(!1),this.ui.setPauseButtonVisible(!1),this.ui.setTouchVisible(!1),this._setupTitleScene(),this.ui.showScreen("title"),this.audio.setHype(.1),this._lastT=performance.now()}togglePause(){["live","dead","break"].includes(this.phase)&&(this.paused&&this.phase==="over"||(this.paused=!this.paused,this.paused?(this.cancelAllCharges(),this._shootBuffer=0,this.input.clearTransient(),this.ui.updateMeter({visible:!1}),this._setHint(null),this._refreshShootMode(),this.ui.showPause(!0,`PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`),this.ui.setTouchVisible(!1),this.audio.setHype(0)):(this.input.clearTransient(),this.phase==="break"?this.ui.showScreen("break"):this.ui.showScreen(null),this.ui.setTouchVisible(!0),this._refreshShootMode(),this._lastT=performance.now())))}_computeFormation(t){const e=Je[t].attack,n=this.teams[t],i=this.teams[Hi(t)],s=new Map,o=e*Y.rimX;s.set(n[0],{x:-e*4.6,z:0}),s.set(n[1],{x:o-e*4.9,z:4.4}),s.set(n[2],{x:o-e*5.4,z:-4});const a=-e*Y.rimX;for(let l=0;l<3;l++){const c=s.get(n[l]),h=a-c.x,u=0-c.z,f=Math.hypot(h,u)||1,d=l===0?1.4:1.9,m=te(c.x+h/f*d,-12.2,Y.playerMaxX),_=te(c.z+u/f*d,-6.8,6.8);s.set(i[l],{x:m,z:_})}return s}_placeFormation(t){const e=this._computeFormation(t),n=Je[t].attack;for(const i of this.players){const s=e.get(i);s&&(i.pos.set(s.x,0,s.z),i.vel.set(0,0,0),i._wantVx=0,i._wantVz=0,i.jumpY=0,i.state="idle",i.actionT=0,i.charging=!1,i.charge=0,i.humanCharge=!1,i._dunk=null,i.faceDir(i.teamId===t?n:-n,0),i.facing=i.facingTarget)}return e}_refreshShootMode(){if(!this.ui.setShootMode)return;const t=this.ball,e=this.phase==="live"&&!this.paused&&t.state==="held"&&t.holder&&t.holder.teamId==="HOU";this.ui.setShootMode(e?"steal":"shoot")}_newHintState(){return{liveSince:null,show1Ms:-1,moveAcc:0,lastPos:null,cur:null,blocked:!1,rect:null,done1:!1,done2:!1,done3:!1}}_setHint(t){const e=this._hint;if(!e||e.cur===t||(e.cur=t,e.blocked=!1,typeof this.ui.showHint!="function"||typeof this.ui.hideHint!="function"))return;if(!t){this.ui.hideHint();return}const n=!!(this.ui.isTouch||this.input&&this.input.isTouch);t==="move"?this.ui.showHint("① 移动球员",n?"左摇杆 / WASD，冲向右侧篮筐":"WASD 移动，冲向右侧篮筐"):t==="dunk"?this.ui.showHint("② 篮下扣篮","靠近篮筐按投篮键，直接起飞"):this.ui.showHint("③ 绿区松手","按住投篮蓄力，到绿区松手最准")}_updateHints(t){const e=this._hint;if(!e)return;if(this.phase!=="live"||this.paused){e.lastPos=null,e.liveSince=null,this._setHint(null);return}const n=performance.now();e.liveSince==null&&(e.liveSince=n);const i=(n-e.liveSince)/1e3,s=this.ctrl;s&&(e.lastPos&&(e.moveAcc+=Math.hypot(s.pos.x-e.lastPos.x,s.pos.z-e.lastPos.z)),e.lastPos={x:s.pos.x,z:s.pos.z}),this.quarter>1&&(e.done3=!0);let o=null;e.done1||(e.moveAcc>=2.5&&(e.done1=!0),!e.done1&&i>=.5&&(e.show1Ms<0&&(e.show1Ms=n),n-e.show1Ms>=4e3?e.done1=!0:o="move"));const a=this.ball,l=a.state==="held"&&a.holder&&s&&a.holder===s;if(!e.done1){if(o&&s&&s.charging&&(o=null),this._setHint(o),!o){e.blocked=!1;return}this._finishHintDisplay(e,o);return}if(!o&&l){const c=Je.BOS.attack*Y.rimX,h=Math.hypot(c-s.pos.x,s.pos.z);!e.done2&&s.pos.x>-2?o="dunk":(!e.done3&&h>5||e.done2&&!e.done3&&h>5)&&(o="green")}if(o&&s&&s.charging&&(o=null),this._setHint(o),!o){e.blocked=!1;return}this._finishHintDisplay(e,o)}_finishHintDisplay(t,e){const n=this.ui.el&&this.ui.el.hint;if(!n)return;if(!n.classList.contains("hidden")){const s=n.getBoundingClientRect();s.width>1&&s.height>1&&(t.rect=s)}if(!t.rect)return;const i=this._hintRectBlocked(t.rect);i&&!t.blocked?(this.ui.hideHint(),t.blocked=!0):!i&&t.blocked&&(t.blocked=!1,t.cur=null,this._setHint(e))}_hintRectBlocked(t){const e=this.ui.el||{},n=[e.btnSound,e.btnPause,e.banner,this.ui.meter,document.querySelector(".scoreboard"),e.joystick,e.btnShoot,e.btnPass,e.btnSprint];for(const i of n){if(!i)continue;let s;try{s=getComputedStyle(i)}catch{continue}if(s.display==="none"||s.visibility==="hidden"||parseFloat(s.opacity||"1")<.02)continue;const o=i.getBoundingClientRect();if(o.width<=1||o.height<=1)continue;const a=Math.min(t.right,o.right)-Math.max(t.left,o.left),l=Math.min(t.bottom,o.bottom)-Math.max(t.top,o.top);if(a>0&&l>0&&a*l>4)return!0}return!1}_updateControl(){if(this.demoMode||this.phase!=="live")return;const t=this.ball;let e=null,n=!1;if(t.state==="held"&&t.holder&&t.holder.teamId==="BOS")e=t.holder,n=!0,this._manualCtrl=null;else if(t.state==="pass"&&t.flight&&t.flight.receiver&&t.flight.receiver.teamId==="BOS")e=t.flight.receiver,n=!0,this._manualCtrl=null;else if(this._manualCtrl&&this._manualCtrl.teamId==="BOS"&&this._manualCtrl.state!=="stumble"&&this._manualCtrl.state!=="dunk")e=this._manualCtrl,n=!0;else{this._manualCtrl=null;let i=1e9;for(const s of this.teams.BOS){let o=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z);s===this.ctrl&&(o-=1.6),(s.state==="stumble"||s.state==="dunk")&&(o+=2.5),o<i&&(i=o,e=s)}e!==this.ctrl&&this._ctrlCooldown>0&&(e=this.ctrl)}e&&e!==this.ctrl&&(this.ctrl&&this.ctrl.setControlled(!1),e.setControlled(!0),this.ctrl=e,n?this._ctrlCooldown=.25:this.phase==="live"&&(this._ctrlCooldown=.25))}_handleAction(t){if(this.demoMode)return;const e=this.ctrl;if(!e)return;const n=this.ball,i=n.state==="held"?n.holder:null;if(t.type==="shootDown")if(i===e){const s=Je.BOS.attack*Y.rimX;this._hint&&Math.hypot(s-e.pos.x,e.pos.z)<5&&(this._hint.done2=!0),this._beginShotOrDunk(e)}else i&&i.teamId!==e.teamId?this.attemptSteal(e,!0):n.state==="loose"?e._stealCooldown<=0&&(e.playAction("steal",.28),e._stealCooldown=.4):n.state==="pass"&&n.flight&&n.flight.receiver===e&&(this._shootBuffer=.15);else t.type==="shootUp"?e.charging&&e.humanCharge?this.releaseShotFor(e,t.t):this._shootBuffer=0:t.type==="passDown"?i===e?(e.charging&&this.cancelCharge(e),this.doPass(e)):n.state==="pass"&&n.flight&&n.flight.receiver===e||this.switchDefender():t.type==="switchDown"&&i!==e&&this.switchDefender()}_beginShotOrDunk(t){if(["dunk","shoot","stumble"].includes(t.state)||this.phase!=="live"||this.clock<=0||this._buzzerPending)return;const e=Je[t.teamId].attack;Math.hypot(e*Y.rimX-t.pos.x,t.pos.z)<3.4?this.startDunk(t):this._startHumanCharge(t)}_updateUserMovement(t){if(this.demoMode)return;const e=this.ctrl;if(!e)return;if(["shoot","dunk","stumble","celebrate"].includes(e.state)){e._sprinting=!1,e.stamina=Math.min(100,e.stamina+t*12);return}const i=this.ball;if(i.state==="pass"&&i.flight&&i.flight.receiver===e){const l=this.input.getMove();if(Math.hypot(l.x,l.y)<.12){const c=i.flight.to.x,h=i.flight.to.z,u=c-e.pos.x,f=h-e.pos.z,d=Math.hypot(u,f);if(e._sprinting=!1,e.stamina=Math.min(100,e.stamina+t*15),d>.15){const m=d<.7?5.2*(.4+.6*(d/.7)):5.2;e._wantVx=u/d*m,e._wantVz=f/d*m,e.faceDir(u,f)}return}}const s=this.input.getMove(),o=Math.hypot(s.x,s.y),a=!!e._sprinting;if(o>.12){const l=this.input.isSprinting()&&!e.charging,c=a?e.stamina>0:e.stamina>=25,h=l&&c;let u=h?rs.sprintSpeed:rs.runSpeed;e.charging&&(u*=.34),h?(e.stamina=Math.max(0,e.stamina-t*24),e.stamina<=0&&(e.stamina=0)):e.stamina=Math.min(100,e.stamina+t*15),e._sprinting=h,e._wantVx=s.x/o*u*Math.min(o,1),e._wantVz=-s.y/o*u*Math.min(o,1),e.faceDir(e._wantVx,e._wantVz)}else e.stamina=Math.min(100,e.stamina+t*17),e._sprinting=!1}_startHumanCharge(t){t.charging||(t.charging=!0,t.charge=0,t.chargeTarget=ae.humanChargeTarget,t.humanCharge=!0,this.audio.chargeTick())}_startAICharge(t){if(this.clock<=0||this._buzzerPending||t.charging||t.state!=="idle")return;t.charging=!0,t.charge=0,t.humanCharge=!1;let e=t.teamId==="HOU"?this.conf.aiCharge:"neutral";e==="green"?t.chargeTarget=ae.sweetMin+.03+Math.random()*(ae.sweetMax-ae.sweetMin-.06):e==="wild"?t.chargeTarget=Math.random()<.5?.18+Math.random()*.28:.99+Math.random()*.08:t.chargeTarget=te(.8+(Math.random()-.5)*.46,.42,1.03)}_updateCharges(t){for(const e of this.players)if(e.charging){if(e.state==="dunk"||e.state==="stumble"){e.charging=!1,e.charge=0,e.humanCharge=!1;continue}if(e.humanCharge&&!(this.ball.state==="held"&&this.ball.holder===e)){e.charging=!1,e.charge=0,e.humanCharge=!1;continue}e.charge+=t/ae.chargeTime,e.charge>=e.chargeTarget&&this.releaseShotFor(e)}}releaseShotFor(t,e){if(!t.charging)return;const n=t.humanCharge;let i=t.charge;if(n&&e){const s=this._now-e;s>0&&s<150&&(i=Math.max(0,i-s/1e3/ae.chargeTime))}t.charging=!1,t.charge=0,t.humanCharge=!1,t.chargeTarget=ae.humanChargeTarget,this.ball.state==="held"&&this.ball.holder===t&&this.phase==="live"&&(this._shootBuffer=0,n&&this._hint&&(this._hint.done3=!0),this.shootBall(t,i,n))}cancelCharge(t){t.charging=!1,t.charge=0,t.humanCharge=!1,t.chargeTarget=ae.humanChargeTarget}cancelAllCharges(t=null){for(const e of this.players)e!==t&&this.cancelCharge(e)}_sweetWindow(t,e){return e&&this.hot[t]?{min:ae.sweetMin-ae.hotWindowPad,max:ae.sweetMax+ae.hotWindowPad}:{min:ae.sweetMin,max:ae.sweetMax}}_releaseBonus(t,e,n){const i=this._sweetWindow(n,e);if(t>=i.min&&t<=i.max)return ae.sweetBonus;if(t>=1.06)return-.16;const s=t<i.min?i.min-t:t-i.max;return-Math.min(ae.fullPenalty,s*.95)}_contest(t){let e=0;for(const n of this.players){if(n.teamId===t.teamId)continue;const i=Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z);if(i<2.6){let s=(2.6-i)/2.6;n._contestT>0&&(s*=1.45),e+=Math.min(1,s)}}return Math.min(1,e*.82)}_nearestOpponent(t){let e=null,n=1e9;for(const i of this.players){if(i.teamId===t.teamId)continue;const s=Math.hypot(i.pos.x-t.pos.x,i.pos.z-t.pos.z);s<n&&(n=s,e=i)}return e?{p:e,dist:n}:null}shootBall(t,e,n){if(this.phase!=="live"||this.clock<=0||this._buzzerPending)return;const i=t.teamId,s=Je[i].attack,o=s*Y.rimX,a=o-t.pos.x,l=-t.pos.z,c=Math.hypot(a,l),h=c>=6.55,u=this._contest(t);let f=this._releaseBonus(e,n,i);n?f+=this.conf.userBonus:f+=this.conf.aiShot+(this.hot[i]?ae.hotAIShot:0)+(Math.random()-.45)*.06;const d=h?Math.max(.1,.275-.03*(c-6.75)):.78-.38*(c/6.75),m=this.hot[i]&&!n?ae.hotCap:.97;let _=te(d+f-u*.34,.035,m);const g=this.stats[i];g.fga++,h&&g.tpa++,t.fga=(t.fga||0)+1,this._shotInFlight=!0,this.cancelCharge(t),t.playAction("shoot",.48),t.faceDir(a,l),t.facingTarget=Math.atan2(a,l);const p=this._nearestOpponent(t);if(p&&p.dist<1.05&&!h&&Math.random()<.07+u*.1){const N=p.p,B=N.teamId;this.stats[B].blk++,N._contestT=.42;const I=new C(t.pos.x+Math.sin(t.facing)*.26,1.5,t.pos.z+Math.cos(t.facing)*.26);this.ball.detach();const H=new C(t.pos.x-o,0,t.pos.z);H.lengthSq()<.01&&H.set(-s,0,0),H.normalize(),this.ball.state="loose",this.ball.flight=null,this.ball.pos.copy(I),this.ball.vel.set(H.x*3.2+(Math.random()-.5)*2.2,3.8,H.z*3.2+(Math.random()-.5)*2.2),this.ball.scoredOn=0,this.ball.outOfBounds=!1,this.ball.lastShotMeta=null,this._oobTo=B,this._makeStreak[i]=0,this.fx.burst(I.x,I.y,I.z,[16739179,16777215,16765773],12,3.2,6,.5),this.shake=Math.max(this.shake,.16),this.audio.rim(.6),this.ui.banner("盖帽！","球被扇飞了！","block"),this.hype=Math.min(1,this.hype+.3);return}const x=Math.random()<_;p&&p.dist<1.9&&(p.p._contestT=.42);const M=Math.random()*Math.PI*2,y=.27+Math.random()*.1,L=x?new C(o+(Math.random()-.5)*.05,Y.rimY+.005,(Math.random()-.5)*.05):new C(o+Math.cos(M)*y,Y.rimY+(Math.random()-.5)*.05,Math.sin(M)*y),E=Math.sin(t.facing),A=Math.cos(t.facing),R=new C(t.pos.x+E*.26,1.95+t.jumpY,t.pos.z+A*.26),b=1.55+c*.2,S=.62+c*.05+b*.035,P={shooter:t,team:i,points:h?3:2,make:x,isThree:h};this.ball.launchShot(R,L,S,b,P),this.audio.release(.8)}startDunk(t){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||!(this.ball.state==="held"&&this.ball.holder===t)||t.state==="dunk")return;const e=Je[t.teamId].attack,n=e*Y.rimX;if(Math.hypot(n-t.pos.x,t.pos.z)>4.1)return;const s=this._contest(t);let o=ae.dunkBase-s*ae.dunkDefense;t.teamId==="BOS"?o+=this.conf.userBonus*.5:o+=(this.conf.aiShot+(this.hot[t.teamId]?ae.hotAIShot:0))*.5,o=te(o,ae.dunkMin,ae.dunkMax);const a=Math.random()<o,c=(t===this.ctrl?this.input.isSprinting():!1)||s>=ae.dunkPowerThreshold;this.cancelCharge(t),t.charging=!1,t.charge=0,t.humanCharge=!1,t.stamina=Math.max(0,t.stamina-12);const h=c?.74:.8;t.playAction("dunk",h),t.facingTarget=Math.atan2(e,0),t.facing=t.facingTarget,t._dunk={t:0,dur:h,startX:t.pos.x,startZ:t.pos.z,endX:n-e*.85,endZ:te(t.pos.z*.35,-1.5,1.5),make:a,power:c,hoopDir:e,resolved:!1},this.stats[t.teamId].fga++,t.fga=(t.fga||0)+1,this._shotInFlight=!0,this.audio.release(.95)}_updateDunks(t){for(const e of this.players){const n=e._dunk;if(!n)continue;n.t+=t;const i=Math.min(n.t/n.dur,1),s=i<.72?this._easeInOut(i/.72):1;if(e.pos.x=Ah(n.startX,n.endX,s),e.pos.z=Ah(n.startZ,n.endZ,s),e.jumpY=Math.sin(Math.min(i/.86,1)*Math.PI)*(n.power?1.3:1.16),!n.resolved&&this.ball.state==="held"&&this.ball.holder===e){const o=Math.sin(e.facing),a=Math.cos(e.facing),l=a*.24,c=-o*.24;if(this.ball.pos.set(e.pos.x+l+o*.2,1.5+e.jumpY+.5,e.pos.z+c+a*.2),this.ball.sync(),i>=.58){n.resolved=!0;const h=n.hoopDir*Y.rimX,u=this.ball.pos.clone();let f;if(n.make)f=new C(h+(Math.random()-.5)*.04,Y.rimY+.005,(Math.random()-.5)*.04);else{const m=Math.random()*Math.PI*2;f=new C(h+Math.cos(m)*.31,Y.rimY,Math.sin(m)*.31)}const d={shooter:e,team:e.teamId,points:2,make:n.make,isThree:!1,isDunk:!0,powerDunk:n.power};this.ball.launchShot(u,f,.18,.05,d),this.audio.dunk(),this.shake=Math.max(this.shake,n.power?.3:.24)}}i>=1&&(e.teamId==="BOS"&&this._hint&&(this._hint.done2=!0),e.state="idle",e.actionT=0,e.jumpY=0,e._dunk=null)}}_easeInOut(t){return t=te(t,0,1),t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}doPass(t,e=null){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||!(this.ball.state==="held"&&this.ball.holder===t)||t.charging||t._dunk||["dunk","shoot","stumble"].includes(t.state))return;const i=this.teams[t.teamId].filter(g=>g!==t),s=Je[t.teamId].attack;let o=e;if(!o){let g=-1e9;for(const p of i){const x=this._nearestOpponent(p),M=x?Math.min(x.dist,4.5):4.5,y=Math.hypot(p.pos.x-t.pos.x,p.pos.z-t.pos.z),L=(p.pos.x-t.pos.x)*s,E=M*.95+L*.28-y*.12;E>g&&(g=E,o=p)}}if(!o)return;const a=te(o.pos.x+o.vel.x*.3+s*.45,-12.2,Y.playerMaxX),l=te(o.pos.z+o.vel.z*.3,-6.8,6.8),c=Math.sin(t.facing),h=Math.cos(t.facing),u=new C(t.pos.x+c*.28,1.15,t.pos.z+h*.28),f=Math.hypot(a-u.x,l-u.z),d=te(f/13.5,.2,.55),m=.5+f*.055,_=new C(a,.95,l);this.ball.launchPass(u,_,d,m,o),this.ball._intercepted=!1,this.audio.release(.55),t.faceDir(a-t.pos.x,l-t.pos.z)}switchDefender(){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||this.demoMode)return;const t=this.ball;if(t.state==="held"&&t.holder&&t.holder.teamId==="BOS"||t.state==="pass"&&t.flight&&t.flight.receiver&&t.flight.receiver.teamId==="BOS")return;const e=this.teams.BOS.filter(i=>i!==this.ctrl&&i.state!=="stumble"&&i.state!=="dunk");if(!e.length)return;e.sort((i,s)=>{const o=Math.hypot(i.pos.x-t.pos.x,i.pos.z-t.pos.z),a=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z);return o-a});const n=e[0];this.ctrl&&(this.cancelCharge(this.ctrl),this.ctrl.setControlled(!1)),n.setControlled(!0),this.ctrl=n,this._manualCtrl=n,this._ctrlCooldown=.45,this._shootBuffer=0,this.fx.ring(n.pos.x,.05,n.pos.z,3800970,.25,1.2,.3),this.audio.uiClick(),this._refreshShootMode()}attemptSteal(t,e){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||t._stealCooldown>0||["dunk","stumble","shoot","steal"].includes(t.state))return;const n=this.ball.state==="held"?this.ball.holder:null,i=()=>{t._stealCooldown=e?.66:this.conf.aiReact*(.9+Math.random()*.5)};if(!n||n.teamId===t.teamId){t.playAction("steal",.24),i();return}const s=n.pos.x-t.pos.x,o=n.pos.z-t.pos.z,a=Math.hypot(s,o);if(t.faceDir(s,o),t.facingTarget=Math.atan2(s,o),a>1.7){t.playAction("steal",.24),i();return}if(n.state==="dunk"&&n._dunk&&n._dunk.t<.2){t.playAction("steal",.24),i();return}t.playAction("steal",.24),i();let l=e?ae.stealPlayer:this.conf.aiSteal*(t.teamId==="HOU"?1:ae.stealAICoefBos);if(n.charging&&(l+=.08),Math.random()>=l)return;this.stats[t.teamId].stl++,this.cancelCharge(n),n.charging=!1,n.charge=0,n.humanCharge=!1,n.hasBall=!1,n._dunk?(n._dunk=null,n.state="idle",n.actionT=0):n.playAction("stumble",.45),n.jumpY=0,this.ball.attach(t),t._noPickup=.15;const c=this.possTeam;this.possTeam=t.teamId,c!==t.teamId&&(this._makeStreak[c]=0,this._onPossessionChange(c,t.teamId)),this._oobTo=null,this.shotClock=Y.shotClock,this._shotInFlight=!1,this.cancelAllCharges(t),this.ball.lastShotMeta=null,this.audio.steal(),this.fx.ring(t.pos.x,.05,t.pos.z,t.teamId==="BOS"?3997583:16738890,.3,1.9,.42),this.fx.burst(t.pos.x,.95,t.pos.z,[9169407,16777215],10,2.6,5,.45),this.fx.afterimage(t.root,9169407,{life:.18,opacity:.35}),this.ui.banner("抢断！",t.teamId==="BOS"?"漂亮！":"小心丢球！","steal"),this.hype=Math.min(1,this.hype+.45),this._startHotIfPending(t.teamId),t.state="idle",t.actionT=0,t.actionDur=0}_steerTo(t,e,n,i,s,o=!1){const a=e-t.pos.x,l=n-t.pos.z,c=Math.hypot(a,l);if(c<.1){t._wantVx=0,t._wantVz=0;return}const h=c<.7?i*(.4+.6*(c/.7)):i;t._wantVx=a/c*h,t._wantVz=l/c*h,o||t.faceDir(a,l)}_offSpot(t,e,n){const i=performance.now()/1e3;return t.index===1?{x:te(e-n*4.5,-12.2,Y.playerMaxX),z:te(4.2+Math.sin(i*.7+1.3)*.35,-6.6,6.6)}:{x:te(e-n*5.3,-12.2,Y.playerMaxX),z:te(-4+Math.sin(i*.6+2.1)*.35,-6.6,6.6)}}_assignMarks(t,e){const n=[];for(const o of t)for(const a of e)n.push({d:o,o:a,dist:Math.hypot(o.pos.x-a.pos.x,o.pos.z-a.pos.z)});n.sort((o,a)=>o.dist-a.dist);const i=new Map,s=new Set;for(const o of n)i.has(o.d)||s.has(o.o)||(i.set(o.d,o.o),s.add(o.o));return i}_pickPassMate(t){const e=this.teams[t.teamId],n=Je[t.teamId].attack;let i=null,s=-1e9;for(const o of e){if(o===t)continue;const a=this._nearestOpponent(o),l=a?Math.min(a.dist,4.5):4.5,c=(o.pos.x-t.pos.x)*n,h=Math.hypot(o.pos.x-t.pos.x,o.pos.z-t.pos.z),u=l*1+c*.25-h*.15;u>s&&(s=u,i=o)}return i}_updateAI(t){const e=this.ball;if(this.phase==="dead"){this._deadSteer(t);return}if(this.phase!=="live")return;const n=e.state==="held"?e.holder:null,i=e.state==="pass"?e.flight:null;i&&i.receiver&&i.receiver!==this.ctrl&&this._steerTo(i.receiver,i.to.x,i.to.z,5.2,t,!0);for(const s of["BOS","HOU"]){const o=this.teams[s],a=Je[s].attack,l=a*Y.rimX,c=-a*Y.rimX;if(e.state==="held"&&n&&n.teamId===s||i&&i.receiver&&i.receiver.teamId===s)for(const u of o){if(u===this.ctrl||u===n||u===(i&&i.receiver)||u.hasBall||u.charging||u.state==="stumble"||u.state==="steal")continue;const f=u.ai;f.cutT>0?f.cutT-=t:(f.cutThink-=t,f.cutThink<=0&&(f.cutThink=2.4+Math.random()*2.2,Math.random()<.42&&(f.cutT=1.2)));const d=this._offSpot(u,l,a);let m=d.x,_=d.z;f.cutT>0&&(m=l-a*1.3,_=te(u.pos.z*.35,-2.2,2.2)),n&&Math.hypot(m-n.pos.x,_-n.pos.z)<1.7&&(_+=(_>=n.pos.z?1:-1)*1.4);const g=4.45+(s==="BOS"?.4:0);this._steerTo(u,m,_,g,t)}else if(e.state==="loose"){const u=o.filter(_=>_!==this.ctrl);if(!u.length)continue;let f=null,d=1e9;for(const _ of u){if(_.state==="stumble"||_.state==="dunk")continue;const g=Math.hypot(_.pos.x-e.pos.x,_.pos.z-e.pos.z);g<d&&(d=g,f=_)}const m=s==="HOU"?Math.max(0,this.conf.aiSpeed-4.95):0;for(const _ of u)if(_===f){const g=te(e.pos.x+e.vel.x*.18,-12.2,Y.playerMaxX),p=te(e.pos.z+e.vel.z*.18,-7,7);this._steerTo(_,g,p,5.5+m,t)}else this._steerTo(_,c+a*3.2+(_.index-1)*2.2,(_.index-1)*2.7+a*.5,4.6,t)}else{const u=o.filter(m=>m!==this.ctrl);if(!u.length)continue;const f=this.teams[Hi(s)],d=this._assignMarks(u,f);for(const m of u){if(m.charging){m._wantVx=0,m._wantVz=0;continue}const _=d.get(m)||f[0];let g=_===n?.95:i&&_===i.receiver?1.1:1.55;e.state==="shot"&&(g=_===n?1.25:1.35);const p=c-_.pos.x,x=-_.pos.z,M=Math.hypot(p,x)||1,y=te(_.pos.x+p/M*g,-12.1,Y.playerMaxX-.1),L=te(_.pos.z+x/M*g,-6.9,6.9),E=(s==="HOU"?this.conf.aiSpeed:5.05)+(_===n?.15:0);this._steerTo(m,y,L,E,t),_===n&&n&&e.state==="held"&&!n.charging&&Math.hypot(m.pos.x-n.pos.x,m.pos.z-n.pos.z)<1.4&&(m.ai.stealT-=t,m.ai.stealT<=0&&(m.ai.stealT=this.conf.aiReact*(.7+Math.random()*.7),this.attemptSteal(m,!1)))}}}for(const s of this.players)s!==this.ctrl&&s===n&&e.state==="held"&&this._aiHandleBall(s,t)}_aiHandleBall(t,e){if(t.charging){t._wantVx=0,t._wantVz=0;return}if(this.clock<=0||this._buzzerPending){t._wantVx=0,t._wantVz=0;return}const s=Je[t.teamId].attack*Y.rimX-t.pos.x,o=-t.pos.z,a=Math.hypot(s,o),l=this._nearestOpponent(t),c=l?l.dist:9,h=t.ai;if(a<3.25){t._wantVx=0,t._wantVz=0,this.startDunk(t);return}if(h.handleThink-=e,h.handleThink<=0){h.handleThink=this.conf.aiReact*(.65+Math.random()*.55);const _=c>1.75,g=t.teamId==="HOU"?this.conf.shootProb:.56;if(a>3.6&&a<8.9&&_&&Math.random()<g){this._startAICharge(t);return}if(this.shotClock<2.6&&a<8.8){this._startAICharge(t);return}const p=this._pickPassMate(t);if(p&&Math.random()<.34){const x=this._nearestOpponent(p);if(!x||x.dist>1.6||this.shotClock<2.4){this.doPass(t,p);return}}h.driveSide=t.pos.z>=0?Math.random()<.7?-1:1:Math.random()<.7?1:-1}let u=s/(a||1),f=o/(a||1);for(const _ of this.teams[Hi(t.teamId)]){const g=t.pos.x-_.pos.x,p=t.pos.z-_.pos.z,x=Math.hypot(g,p);if(x<2.4&&x>.01){const M=(2.4-x)/2.4*1.9;u+=g/x*M,f+=p/x*M}}c<2.3&&(f+=h.driveSide*.5),Math.abs(t.pos.z)>6.1&&(f-=Math.sign(t.pos.z)*.9),Math.abs(t.pos.x)>Y.playerMaxX-.4&&(u-=Math.sign(t.pos.x)*.9);const d=Math.hypot(u,f)||1,m=(t.teamId==="HOU"?this.conf.aiSpeed:4.95)+.15;t._wantVx=u/d*m,t._wantVz=f/d*m,t.faceDir(u,f)}_deadSteer(t){if(this.deadFormation)for(const e of this.players){const n=this.deadFormation.get(e);if(n){if(e.state==="celebrate"){e._wantVx=0,e._wantVz=0;continue}this._steerTo(e,n.x,n.z,5.8,t,!0)}}}_integratePlayers(t){for(const n of this.players){if(n.state==="dunk"&&n._dunk){n.vel.set(0,0,0);continue}const i=["shoot","steal","stumble","celebrate"].includes(n.state);if(i)n.vel.multiplyScalar(Math.exp(-t*18));else{const s=1-Math.exp(-t*12);n.vel.x+=((n._wantVx||0)-n.vel.x)*s,n.vel.z+=((n._wantVz||0)-n.vel.z)*s}!i&&n!==this.ctrl&&!n._dunk&&Math.hypot(n.vel.x,n.vel.z)>.5&&n.faceDir(n.vel.x,n.vel.z),n.pos.x+=n.vel.x*t,n.pos.z+=n.vel.z*t,n.pos.x=te(n.pos.x,-12.2,Y.playerMaxX),n.pos.z=te(n.pos.z,-7,Y.playerMaxZ)}const e=this.players.length;for(let n=0;n<e;n++){const i=this.players[n];if(!(i.state==="dunk"||i._dunk))for(let s=n+1;s<e;s++){const o=this.players[s];if(o.state==="dunk"||o._dunk)continue;let a=o.pos.x-i.pos.x,l=o.pos.z-i.pos.z,c=Math.hypot(a,l);const h=.78;if(c<h){c<.001&&(a=Math.random()-.5,l=Math.random()-.5,c=Math.hypot(a,l)||1);const u=(h-c)*.5;i.pos.x-=a/c*u,i.pos.z-=l/c*u,o.pos.x+=a/c*u,o.pos.z+=l/c*u}}}for(const n of this.players)n.pos.x=te(n.pos.x,-12.2,Y.playerMaxX),n.pos.z=te(n.pos.z,-7,Y.playerMaxZ)}_updateHeldBall(t){const e=this.ball;if(e.state!=="held")return;const n=e.holder;if(!n||n.state==="dunk")return;const i=Math.sin(n.facing),s=Math.cos(n.facing);if(n.state==="shoot")e.pos.set(n.pos.x+i*.26,1.95+n.jumpY,n.pos.z+s*.26);else if(n.charging){const o=Math.min(n.charge,1.05);e.pos.set(n.pos.x+i*.32,1+o*.36+n.jumpY,n.pos.z+s*.32)}else{const o=Math.hypot(n.vel.x,n.vel.z),a=7.4+o*1.05;n.dribblePhase+=t*a;const l=Math.sin(n.dribblePhase),c=Math.abs(l),h=e.radius+c*(.9+Math.min(o,7)*.04),u=.3,f=.32;e.pos.set(n.pos.x+s*u+i*f,h,n.pos.z-i*u+s*f),n._dribPrev>0&&l<=0&&this.audio.bounce(.3+Math.min(o,7)*.05),n._dribPrev=l,n.dribbleAmp=.85+Math.min(o,7)*.04}e.sync()}_onBallEvent(t,e){switch(t){case"bounce":this.phase!=="menu"&&this.audio.bounce(.25+(e.power||.5)*.4);break;case"rim":this.audio.rim(e.power||.6),this.shake=Math.max(this.shake,.05),this.phase==="live"&&this._shotInFlight&&(this.shotClock=Y.shotClock);break;case"backboard":this.audio.backboard(e.power||.6),this.shake=Math.max(this.shake,.05),this.phase==="live"&&this._shotInFlight&&(this.shotClock=Y.shotClock);break;case"score":this._handleScore(e);break;case"outOfBounds":this._handleOutOfBounds();break;case"passReached":this._handlePassReached(e);break;case"shotReached":e&&e.team&&e.make===!1&&(this._makeStreak[e.team]=0);break}}_endHot(t,e=!1){this.hot[t]&&(this.hot[t]=!1,e||this.ui.toast("火热结束",1200))}_onPossessionChange(t,e){t&&t!==e&&(this._makeStreak[t]=0,this._endHot(t))}_startHotIfPending(t){!this._hotPending[t]||this.hot[t]||(this._hotPending[t]=!1,this.hot[t]=!0,t==="BOS"?this.ui.banner("手感火热！","PNE 绿区扩大，继续得分","hot"):this.ui.banner("FOX 起势了！","对手连中，注意防守","hot"),this.hype=Math.min(1,this.hype+.3))}_handlePassReached(t){if(this.phase!=="live")return;const e=this.ball;if(e.state!=="loose")return;const n=t.receiver;if(!n)return;if(Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z)<ae.closeBonus&&!e.outOfBounds&&(e.attach(n),n.playAction("receive",.2),this.audio.catchBall(),this._oobTo=null,this.possTeam!==n.teamId)){const s=this.possTeam;this.possTeam=n.teamId,this.shotClock=Y.shotClock,this._onPossessionChange(s,n.teamId),this._startHotIfPending(n.teamId)}}_checkPassIntercept(){const t=this.ball;if(t.state!=="pass"||!t.flight||t._intercepted)return;const e=t.flight.receiver?t.flight.receiver.teamId:null;if(e&&!(t.pos.y<.35||t.pos.y>2.1))for(const n of this.players){if(n.teamId===e||n.state==="stumble"||n.state==="dunk")continue;if(Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<.62){t._intercepted=!0,t.detach(),t.state="held",t.flight=null,t.attach(n),t.scoredOn=0,t.outOfBounds=!1,n.playAction("receive",.2),this.audio.catchBall(),this.audio.steal(),this.stats[n.teamId].stl++;const s=this.possTeam;this.possTeam=n.teamId,s!==n.teamId&&this._onPossessionChange(s,n.teamId),this.shotClock=Y.shotClock,this._shotInFlight=!1,this._oobTo=null,this.fx.ring(n.pos.x,.05,n.pos.z,n.teamId==="BOS"?3997583:16738890,.3,1.8,.4),this.fx.afterimage(n.root,9169407,{life:.18,opacity:.35}),this.ui.banner("抢断！",n.teamId==="BOS"?"拦截成功！":"传球被断了！","steal"),this.hype=Math.min(1,this.hype+.4),this._startHotIfPending(n.teamId),this.cancelAllCharges(n);return}}}_updatePickup(){const t=this.ball;if(t.state!=="loose"||t.outOfBounds||t.scoredOn||t.pos.y>1.55)return;let e=null,n=1e9;for(const s of this.players){if(s._noPickup>0||s.state==="stumble"||s._dunk||s.state==="steal"&&s._stealCooldown>0&&s!==this.ctrl)continue;const o=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z),a=s===this.ctrl?.82:.72;o<a&&o<n&&(n=o,e=s)}if(!e)return;const i=this._shotInFlight;if(t.attach(e),e.playAction("receive",.18),this.audio.catchBall(),this._oobTo=null,this.possTeam!==e.teamId){const s=this.possTeam;this.possTeam=e.teamId,this.shotClock=Y.shotClock,this._onPossessionChange(s,e.teamId),this._startHotIfPending(e.teamId)}i&&(this.shotClock=Y.shotClock,this._shotInFlight=!1),this.fx.ring(e.pos.x,.05,e.pos.z,e.teamId==="BOS"?3997583:16738890,.3,1.5,.35)}_handleScore(t){if(this.phase==="over"||this.phase==="break"||this.phase==="menu")return;const e=t.meta||this.ball.lastShotMeta,n=t.hoopDir,i=n>0?"BOS":"HOU";if(e&&e.team&&e.team!==i)return;const s=i,o=e&&e.team===s&&e.points?e.points:2,a=this.quarter>=5,l=this._buzzerPending||this.clock<=0,c=this.stats[s];c.fgm++,c.pts+=o,o===3&&c.tpm++,this.scores[s]+=o;const h=e&&e.shooter&&e.shooter.teamId===s?e.shooter:null;h&&(h.points=(h.points||0)+o,h.fgm=(h.fgm||0)+1),this._makeStreak[s]=(this._makeStreak[s]||0)+1,this._makeStreak[s]>=2&&(this._makeStreak[s]=0,this.hot[s]||(this._hotPending[s]=!0));const u=this.arena.hoops[n>0?"right":"left"];u.onScore(1),this.audio.swish(),this.fx.scoreFX(o,u.rimPos.x,u.rimPos.y,u.rimPos.z,{team:s,isDunk:!!(e&&e.isDunk),source:e&&e.shooter?e.shooter.root:null}),this.hype=1,this.ui.bumpTeam(s);const f=this._project(u.rimPos.x,u.rimPos.y+.75,u.rimPos.z);let d,m,_="";if(a?(d="金球制胜！",m=`${s} 险胜`,_="buzzer"):l?(d="绝杀！",m=`${s} +${o} · 压哨命中`,_="buzzer"):e&&e.isDunk?(s==="HOU"?(d="被隔扣了！",_="dunk"):e.powerDunk?(d="暴扣！",_="slam"):(d="扣篮！",_="dunk"),m=`${s} +2`):o===3?(d="三分命中！",m=`${s} +3`,_="three"):(d="得分！",m=`${s} +2`),this.ui.banner(d,m,_),this.ui.popup(`+${o}`,f.x,f.y,`${s.toLowerCase()} ${o===3?"three":""}`),e&&e.isDunk){this._slowmoT=.15;const g=e.shooter?e.shooter.pos.x:u.rimPos.x;this._camKick={t:0,dur:.58,x:te(g,-12.2,Y.playerMaxX),power:!!e.powerDunk},this.shake=Math.max(this.shake,.35)}else this.shake=Math.max(this.shake,o===3?.2:.12);if(this.phase==="live"){const g=l||a||this.clock<=0;this.startDeadBall({nextTeam:Hi(s),delay:Y.deadBallSeconds,endAfter:g})}else this.phase==="dead"&&(this.deadNextTeam=Hi(s),(a||this.clock<=0||this._endAfterDead)&&(this._endAfterDead=!0))}_handleOutOfBounds(){if(this.phase!=="live")return;const t=this._oobTo||this.possTeam;this.possTeam===t?this._makeStreak[this.possTeam]=0:this._onPossessionChange(this.possTeam,t),this.audio.whistle(),this.ui.toast("出界！",1200),this.startDeadBall({nextTeam:t,delay:Y.deadBallSeconds})}_turnover(t,e=Y.deadBallSeconds){this.phase==="live"&&(this._makeStreak[this.possTeam]=0,this.audio.whistle(),this.ui.toast(t,1200),this.startDeadBall({nextTeam:Hi(this.possTeam),delay:e}))}startDeadBall({nextTeam:t,delay:e=Y.deadBallSeconds,endAfter:n=!1}){this.phase==="live"&&(this.phase="dead",this._manualCtrl=null,this.deadTimer=e,this.deadNextTeam=t,this.deadFormation=this._computeFormation(t),this.cancelAllCharges(),this._shootBuffer=0,this._buzzerPending=!1,this.buzzerWait=0,this.ball.lastShotMeta=null,this._shotInFlight=!1,this._oobTo=null,this._endAfterDead=this._endAfterDead||n||this.clock<=0,this._endHot("BOS"),this._endHot("HOU"))}_finalizeInbound(t){this.phase="live",this.possTeam=t,this.shotClock=Y.shotClock,this._placeFormation(t),this.ball.outOfBounds=!1,this.ball.scoredOn=0,this.ball._intercepted=!1,this.ball.flight=null,this.ball.attach(this.teams[t][0]),this.cancelAllCharges(),this._shotInFlight=!1,this._buzzerPending=!1,this.buzzerWait=0,this._buzzerAlreadySounded=!1,this._endAfterDead=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this.ball.lastShotMeta=null,this.deadFormation=null,this._updateControl(),this._startHotIfPending(t),this.hype=Math.max(this.hype*.8,.15)}_quarterEnd(){if(this.phase==="break"||this.phase==="over")return;this.phase="break",this.cancelAllCharges(),this._buzzerPending=!1,this.buzzerWait=0,this._shootBuffer=0,this._endAfterDead=!1,this._oobTo=null,this.ball.lastShotMeta=null,this._shotInFlight=!1,this._endHot("BOS"),this._endHot("HOU"),this._buzzerAlreadySounded||this.audio.buzzer(),this._buzzerAlreadySounded=!1,this.hype=.9;const t=this.quarter,e=this.scores.BOS===this.scores.HOU;if(t<Y.quarters){this._breakNextQuarter=t+1,this._nextPossTeam=t%2===0?"BOS":"HOU",this.breakTimer=Y.breakSeconds,this.ui.showBreak(`第 ${t} 节结束`,`PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`,"下一节即将开始…");return}if(t===Y.quarters&&e){this._breakNextQuarter=5,this._nextPossTeam="BOS",this.breakTimer=Y.breakSeconds,this.ui.showBreak("金球加时！",`PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`,"先得分者胜 · 20 秒上限");return}this._finishGame()}_startNextQuarterPeriod(){this.phase==="break"&&(this.quarter=this._breakNextQuarter,this.quarter>1&&this._hint&&(this._hint.done3=!0),this.clock=this.quarter===5?Y.overtimeSeconds:Y.quarterSeconds,this.shotClock=Y.shotClock,this.buzzerWait=0,this._buzzerPending=!1,this._buzzerAlreadySounded=!1,this._endAfterDead=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this._slowmoT=0,this._camKick=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._makeStreak={BOS:0,HOU:0},this.deadFormation=null,this.cancelAllCharges(),this.possTeam=this._nextPossTeam,this._placeFormation(this._nextPossTeam),this.ball.outOfBounds=!1,this.ball.scoredOn=0,this.ball._intercepted=!1,this.ball.flight=null,this.ball.lastShotMeta=null,this._shotInFlight=!1,this.ball.attach(this.teams[this._nextPossTeam][0]),this.phase="live",this._updateControl(),this.ui.showScreen(null),this.ui.hideTransient(),this.audio.whistle(),this.hype=.5,this.camFocus=0,this.quarter===5?this.ui.banner("金球加时！","先得分者胜 · 20 秒上限",""):this.ui.banner(`第 ${this.quarter} 节`,"开球！",""))}_finishGame(){if(this.phase==="over")return;this.phase="over",this.cancelAllCharges(),this._buzzerPending=!1,this.buzzerWait=0,this._slowmoT=0,this._camKick=null,this._shootBuffer=0,this.deadFormation=null,this._endHot("BOS",!0),this._endHot("HOU",!0),this._buzzerAlreadySounded||this.audio.buzzer(),this._buzzerAlreadySounded=!1,this.audio.roar(.8),this.ui.setPauseButtonVisible(!1),this.ui.setTouchVisible(!1),this.ui.hideTransient(),this._setHint(null),this._refreshShootMode();const t=this.scores.BOS,e=this.scores.HOU,n=t===e,i=t>e;if(!n){i?this.record.wins++:this.record.losses++;try{wu("bounce-record",JSON.stringify(this.record))}catch{}}this.ui.updateRecord(this.record);const s=n?"平局收场":i?"胜利！":"惜败…",o=this.quarter>=5?"OVERTIME · FINAL":"FINAL";this._mvp=this._computeMvp(),this.ui.showGameOver({title:s,kicker:o,scores:this.scores,stats:this.stats,userWin:i,tie:n,mvp:this._mvp})}_computeMvp(){let t=null;for(const e of this.players){const n=e.points||0,i=e.fgm||0;(!t||n>t.pts||n===t.pts&&i>t.fgm)&&(t={p:e,pts:n,fgm:i})}return t?{team:t.p.teamId,number:t.p.number,points:t.pts}:null}_buzzerStillLive(){const t=this.ball;if(t.state==="shot"||t.state==="pass")return!0;for(const e of this.players)if(e._dunk&&!e._dunk.resolved)return!0;return!!(this._shotInFlight&&t.state==="loose"&&t.pos.y>.6)}_onBuzzer(){if(this.phase!=="live"||this._buzzerPending)return;this.cancelAllCharges(),this._shootBuffer=0,this._buzzerAlreadySounded=!0,this.audio.buzzer(),this.hype=1;const t=this.ball,e=this.players.some(i=>i._dunk&&!i._dunk.resolved),n=this._shotInFlight&&t.state==="loose";t.state==="shot"||t.state==="pass"||e||n?(this._buzzerPending=!0,this.buzzerWait=2.4,(t.state==="shot"||e||n)&&this.ui.banner("压哨出手！","","buzzer")):this._quarterEnd()}_deadEndPeriod(){this.quarter>=5?this._finishGame():this._quarterEnd()}_updateGame(t,e=t){this._now=performance.now(),this._ctrlCooldown>0&&(this._ctrlCooldown=Math.max(0,this._ctrlCooldown-e)),this._shootBuffer>0&&(this._shootBuffer=Math.max(0,this._shootBuffer-e));const n=this.input.consumeEvents();for(const i of n){if(i.type==="pause"){if(["live","dead","break"].includes(this.phase)&&(this.togglePause(),this.paused))return;continue}if(this.phase!=="live"||this.clock<=0||this._buzzerPending){i.type==="shootUp"&&(this._shootBuffer=0);continue}if(this._handleAction(i),this.phase!=="live")break}if(!this.paused){if(this.phase==="live"&&this.clock>0&&(this.clock-=t,this.clock<=0&&(this.clock=0,this._onBuzzer())),this.phase==="live"&&!this._buzzerPending&&this.clock>0&&(this.shotClock-=t,this.shotClock<=0&&(this.shotClock=0,this.ball.state==="shot"||this._shotInFlight&&this.ball.state==="loose"&&this.ball.pos.y>.6||this._turnover("进攻超时！",Y.deadBallSeconds))),this.phase==="live"){for(const i of this.players)i._wantVx=0,i._wantVz=0;this._updateUserMovement(t),this._updateCharges(t),this.phase==="live"&&this._updateAI(t),this._integratePlayers(t)}else if(this.phase==="dead")this.deadTimer-=e,this._deadSteer(t),this._integratePlayers(t),this.deadTimer<=0&&(this._endAfterDead||this.clock<=0?(this._endAfterDead=!1,this._deadEndPeriod()):this._finalizeInbound(this.deadNextTeam));else if(this.phase==="break"){this.breakTimer-=e;for(const i of this.players)i._wantVx=0,i._wantVz=0;this._integratePlayers(t),this.breakTimer<=0&&this._startNextQuarterPeriod()}else if(this.phase==="over"){for(const i of this.players)i._wantVx=0,i._wantVz=0;this._integratePlayers(t)}if(this._updateDunks(t),this._updateHeldBall(t),this.ball.update(t),this.phase==="live"&&(this._checkPassIntercept(),this._updatePickup()),this._updateControl(),this.phase==="live"&&this._buzzerPending&&(this.buzzerWait-=e,(!this._buzzerStillLive()||this.buzzerWait<=0)&&(this._buzzerPending=!1,this.buzzerWait=0,this._quarterEnd())),!(this.phase==="live"&&this._shootBuffer>0&&this.clock>0&&!this._buzzerPending&&this.ctrl&&this.ball.state==="held"&&this.ball.holder===this.ctrl&&!this.ctrl.charging&&(this._shootBuffer=0,this._beginShotOrDunk(this.ctrl),this.phase!=="live"))){for(const i of this.players){if(i._noPickup>0&&(i._noPickup-=t),i._stealCooldown>0&&(i._stealCooldown-=t),i.state==="shoot"&&i.actionDur>0){const s=te(1-i.actionT/i.actionDur,0,1);i.jumpY=Math.sin(Math.min(s/.92,1)*Math.PI)*.3}else if(i._contestT>0){i._contestT-=t;const s=te(1-i._contestT/.42,0,1);i.jumpY=Math.sin(s*Math.PI)*.44}else i._dunk||(i.jumpY=0);i.update(t)}this.arena.update(t,this.hype),this.fx.update(t),this._updateTrails(t),this._decay(t),this._updateHints(t),this._updateCamera(e),this._updateUI(t)}}}_updateTrails(t){for(const e of this.players){const n=Math.hypot(e.vel.x,e.vel.z),i=e.state==="dunk"&&e._dunk&&e._dunk.t<e._dunk.dur*.8,s=n>6.15||e===this.ctrl&&this.input.isSprinting()&&n>5.8;if(i||s){const o=`${e.teamId}${e.index}`;this.fx.ribbon(o,e.pos.x,.95+e.jumpY*.6,e.pos.z,e.teamId,{width:i?1.15:.9})}}(this.ball.state==="shot"||this.ball.state==="pass")&&Math.random()<t*45&&this.fx.trail(this.ball.pos.x,this.ball.pos.y,this.ball.pos.z,this.ball.state==="shot"?16756810:16773280,.36,.22)}_decay(t){this.hype+=(.1-this.hype)*(1-Math.exp(-t*.7)),this.shake*=Math.exp(-t*7.5),Math.abs(this.hype-this._lastAudioHype)>.035&&(this._lastAudioHype=this.hype,this.audio.setHype(this.hype))}_updateCamera(t,e=!1){if(this.phase!=="menu"){const x=te(this.ball.pos.x*.6,-5.5,5.5),M=e?1:1-Math.exp(-t*4.5);this.camFocus+=(x-this.camFocus)*M}const n=te(this.camFocus,-5.5,5.5),i=this.camera.aspect||1.7,s=Math.tan(ka.degToRad(this.camera.fov)/2),o=s*i,a=i<1.35?24.5:23;let l=Math.max(a/2/o,12.8/2/s);this.phase==="menu"&&(l*=1.02);let c=0,h=this._camKick;h&&(e||(h.t+=t),h.t>=h.dur?(this._camKick=null,h=null):h.t<.18?c=this._easeInOut(h.t/.18):c=1-this._easeInOut((h.t-.18)/.4));let u=n;if(h&&c>0){l/=1+.12*c;const x=te(h.x*.6,-5.5,5.5);u=n+(x-n)*c*.6}const f=ka.degToRad(22),d=1.6,m=-1;let _=u*.95,g=d+Math.sin(f)*l,p=m+Math.cos(f)*l;if(this.shake>.003){const x=this.shake;_+=(Math.random()-.5)*x*1,g+=(Math.random()-.5)*x*.8,p+=(Math.random()-.5)*x*.6}this.camera.position.set(_,g,p),this.camera.lookAt(u,d,m),this.camera.near=.5,this.camera.far=280,this.camera.updateProjectionMatrix()}_project(t,e,n){return this._proj.set(t,e,n).project(this.camera),{x:this._proj.x*50+50,y:-this._proj.y*50+50}}_updateUI(t){const e=["","1st","2nd","3rd","4th","OT"];this.ui.updateHud({bos:this.scores.BOS,hou:this.scores.HOU,clock:this.clock,quarterLabel:e[this.quarter]||"1st",shotClock:this.shotClock,possTeam:this.possTeam,clockLow:this.phase==="live"&&this.clock>0&&this.clock<=5,shotLow:this.phase==="live"&&this.shotClock<=4});const n=this.ctrl;if(this.phase==="live"&&n&&n.charging&&n.humanCharge&&this.ball.holder===n){const s=this._project(n.pos.x,2.45+n.jumpY,n.pos.z),o=this._sweetWindow(n.teamId,!0);this.ui.updateMeter({visible:!0,value:n.charge,xPct:s.x+5.2,yPct:s.y-2,sweetMin:o.min,sweetMax:o.max})}else this.ui.updateMeter({visible:!1});this._refreshShootMode()}}const Jo=new Vu,ws=new Gu,Rr=new _x,Qo=document.getElementById("game");function $v(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}let Ne=null;async function Zv(){var r,t;if(await px(["bounce-record","bounce-quality"]),$v())try{Ne=new jv({canvas:Qo,input:Jo,audio:ws,ui:Rr})}catch(e){console.error("[BOUNCE] WebGL init failed",e),Ne=null}Ne?(Gi.init(Ne),Rr.bind(Ne,ws,Jo),Jo.onAnyKey=()=>ws.init(),window.__game=Ne,window.__quality=Gi,Qo.addEventListener("webglcontextlost",e=>{e.preventDefault();try{["live","dead","break"].includes(Ne.phase)&&!Ne.paused&&Ne.togglePause()}catch{}Rr.toast("画面渲染中断，正在恢复…",2500)},!1),Qo.addEventListener("webglcontextrestored",()=>{try{Ne.resize()}catch{}Rr.toast("画面已恢复",1600)},!1),window.addEventListener("keydown",e=>{(e.code==="Escape"||e.code==="KeyP")&&setTimeout(()=>{!Ne.paused&&["live","dead","break"].includes(Ne.phase)&&ws.wake()},0)}),document.addEventListener("visibilitychange",()=>{document.hidden?["live","dead","break"].includes(Ne.phase)&&!Ne.paused&&Ne.togglePause():ws.resume()}),Ne.startLoop()):((r=document.getElementById("overlay-title"))==null||r.classList.add("hidden"),(t=document.getElementById("webgl-fallback"))==null||t.classList.remove("hidden"),document.body.classList.add("no-webgl"))}Zv();
