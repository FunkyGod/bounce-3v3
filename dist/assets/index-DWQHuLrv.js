(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();class Wu{constructor(){this.keys=new Set,this.events=[],this.joy={x:0,y:0,active:!1,id:null},this.touchSprint=!1,this.isTouch=!1,this.enabled=!0,this.onAnyKey=null,this.onPause=null,this._resetVisuals=null,this._onKeyDown=t=>{const e=t.code;this._isGameKey(e)&&t.preventDefault(),this.onAnyKey&&this.onAnyKey(),!t.repeat&&(this.keys.add(e),this.enabled&&(e==="Space"||e==="KeyJ"?this.events.push({type:"shootDown",t:t.timeStamp}):e==="KeyK"||e==="KeyE"?this.events.push({type:"passDown",t:t.timeStamp}):e==="KeyF"?this.events.push({type:"switchDown",t:t.timeStamp}):e==="ShiftLeft"||e==="ShiftRight"?this.events.push({type:"sprintDown",t:t.timeStamp}):(e==="Escape"||e==="KeyP")&&(this.onPause?this.onPause():this.events.push({type:"pause"}))))},this._onKeyUp=t=>{const e=t.code;if(this.keys.delete(e),!!this.enabled)if(e==="Space"||e==="KeyJ"){const n=e==="Space"?"KeyJ":"Space";this.keys.has(n)||this.events.push({type:"shootUp",t:t.timeStamp})}else(e==="ShiftLeft"||e==="ShiftRight")&&this.events.push({type:"sprintUp",t:t.timeStamp})},window.addEventListener("keydown",this._onKeyDown,{passive:!1}),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",()=>{this.clearTransient()})}_isGameKey(t){return["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","KeyJ","KeyK","KeyE","KeyF","ShiftLeft","ShiftRight"].includes(t)}attachTouch({joystick:t,knob:e,shootBtn:n,passBtn:i,sprintBtn:s,isTouchDevice:o=!1}){this.isTouch=!!o;const a=()=>Math.min(t.clientWidth*.34,46);let l=null;const c=(x,M)=>{e.style.transform=`translate(${x}px, ${M}px)`},h=x=>{if(this.joy.id!==x.pointerId)return;const M=a();let v=x.clientX-l.cx,L=x.clientY-l.cy;const E=Math.hypot(v,L);E>M&&(v=v/E*M,L=L/E*M),c(v,L),this.joy.x=v/M,this.joy.y=-L/M},u=x=>{this.joy.id===x.pointerId&&(this.joy.id=null,this.joy.active=!1,this.joy.x=0,this.joy.y=0,c(0,0))};t.addEventListener("pointerdown",x=>{x.preventDefault(),this.onAnyKey&&this.onAnyKey();const M=t.getBoundingClientRect();l={cx:M.left+M.width/2,cy:M.top+M.height/2},this.joy.id=x.pointerId,this.joy.active=!0;try{t.setPointerCapture(x.pointerId)}catch{}h(x)}),t.addEventListener("pointermove",h),t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),t.addEventListener("lostpointercapture",u);const f=[],d=(x,M,v)=>{let L=!1;f.push(()=>{L=!1,x.classList.remove("pressed")}),x.addEventListener("pointerdown",w=>{w.preventDefault(),this.onAnyKey&&this.onAnyKey(),L=!0,x.classList.add("pressed");try{x.setPointerCapture(w.pointerId)}catch{}M&&this.enabled&&this.events.push({type:M,t:w.timeStamp})});const E=w=>{var R;L&&(L=!1,x.classList.remove("pressed"),v&&this.enabled&&this.events.push({type:v,t:w.timeStamp}),(R=w.preventDefault)==null||R.call(w))};x.addEventListener("pointerup",E),x.addEventListener("pointercancel",E),x.addEventListener("lostpointercapture",E)};d(n,"shootDown","shootUp"),d(i,"passDown",null);let m=!1;const _=x=>{x.preventDefault(),this.onAnyKey&&this.onAnyKey(),m||(m=!0,g())},g=()=>{this.touchSprint=!0,s.classList.add("pressed")},p=x=>{var M;m&&(m=!1,this.touchSprint=!1,s.classList.remove("pressed"),(M=x.preventDefault)==null||M.call(x))};f.push(()=>{m=!1,s.classList.remove("pressed")}),this._resetVisuals=()=>{c(0,0);for(const x of f)x()},s.addEventListener("pointerdown",_),s.addEventListener("pointerup",p),s.addEventListener("pointercancel",p),s.addEventListener("lostpointercapture",p)}consumeEvents(){const t=this.events;return this.events=[],t}clearEvents(){this.events=[],this.joy.x=0,this.joy.y=0}clearTransient(){this.events=[],this.keys.clear(),this.joy.active=!1,this.joy.id=null,this.joy.x=0,this.joy.y=0,this.touchSprint=!1,this._resetVisuals&&this._resetVisuals()}getMove(){let t=0,e=0;this.joy.active&&(t=this.joy.x,e=this.joy.y),(!this.joy.active||Math.hypot(t,e)<.12)&&((this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1));const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}isSprinting(){return this.touchSprint||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}}class Xu{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.crowdGain=null,this.crowdFilter=null,this.noiseBuf=null,this.hype=0,this.musicGain=null,this._musicTimer=null,this._musicActive=!1,this._musicMuted=!1,this._step=0,this._bar=0,this._nextNoteTime=0,this._bpm=90,this._energy=.1,this._resumeHype=.3,this._pausedByHype=!1,this._musicStats={steps:0,nodes:0,bars:0}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx&&this.ctx.state==="running"&&this._applyMusicLevel()}init(){if(this.ctx){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);let s=0;for(let o=0;o<e;o++){const a=Math.random()*2-1;s=(s+.035*a)/1.035,i[o]=a*.45+s*3.2}this.noiseBuf=n,this.startCrowd(),this.hype<=.02&&(this.hype=.1),this._initMusic()}catch(t){console.warn("音频初始化失败",t)}}setMuted(t){this.muted=!!t,this._musicMuted=this.muted,this.master&&(this.master.gain.value=this.muted?0:.85),this.ctx&&this.musicGain&&(this.muted?(this._musicActive=!1,this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime),this.musicGain.gain.setTargetAtTime(0,this.ctx.currentTime,.04)):this._applyMusicLevel())}startCrowd(){if(!this.ctx||this.crowdGain)return;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=720,e.Q.value=.4;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=120;const i=this.ctx.createGain();i.gain.value=.07,t.connect(e).connect(n).connect(i).connect(this.master),t.start(),this.crowdGain=i,this.crowdFilter=e}setHype(t){const e=Math.max(0,Number.isFinite(t)?t:0);if(this.hype=e,e>.02?(this._resumeHype=e,this._pausedByHype=!1):this._pausedByHype=!0,this.ctx&&this.crowdGain){const n=this.ctx.currentTime,i=.055+Math.min(e,1)*.14;this.crowdGain.gain.setTargetAtTime(i,n,.25),this.crowdFilter.frequency.setTargetAtTime(650+e*900,n,.3)}this._applyMusicLevel()}_levelFor(t){return t<=.02?0:t<=.18?.11:t<=.55?.14:.16}_targetBpmFor(t){return t<=.18?90:t<=.55?104:t<=.8?118:128}_energyFor(t){return t<=.02?0:t<=.18?.12:t<=.55?.45:t<=.8?.72:.95}wake(){if(!this._musicMuted&&this.hype<=.02){if(this.hype=this._resumeHype>.02?this._resumeHype:.3,this._pausedByHype=!1,this.ctx&&this.crowdGain){const t=this.ctx.currentTime;this.crowdGain.gain.setTargetAtTime(.055+Math.min(this.hype,1)*.14,t,.25),this.crowdFilter.frequency.setTargetAtTime(650+this.hype*900,t,.3)}this._applyMusicLevel()}}_initMusic(){!this.ctx||this.musicGain||(this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this._musicTimer=setInterval(()=>this._musicTick(),25),this._nextNoteTime=0,this._step=0,this._bar=0,this._bpm=this._targetBpmFor(this.hype),this._energy=this._energyFor(this.hype),this._musicActive=!1,this._musicMuted=this.muted,this._applyMusicLevel(!0))}_applyMusicLevel(t=!1){if(!this.ctx||!this.musicGain)return;const e=this.ctx.currentTime,n=this._musicMuted?0:this._levelFor(this.hype),i=this.musicGain.gain;if(n<=.001){(this._musicActive||t)&&(this._musicActive=!1,i.cancelScheduledValues(e),i.setTargetAtTime(0,e,.16));return}const s=this._musicActive;this._musicActive=!0,i.cancelScheduledValues(e),i.setTargetAtTime(n,e,.2),(!s||t)&&(this._nextNoteTime=e+.06,this._step=0,this._bar=0,this._bpm=this._targetBpmFor(this.hype),this._energy=this._energyFor(this.hype))}_musicTick(){const t=this.ctx;if(!t||t.state!=="running"||!this.musicGain||!this._musicActive||this._musicMuted)return;const e=t.currentTime,n=.2;(this._nextNoteTime<e-.25||this._nextNoteTime===0)&&(this._nextNoteTime=e+.05,this._step=0);const i=this._energyFor(this.hype);this._energy+=(i-this._energy)*.1;let s=0;for(;this._nextNoteTime<e+n&&s++<8;)if(this._scheduleStep(this._step,this._nextNoteTime),this._nextNoteTime+=60/this._bpm/4,this._step===15){this._step=0,this._bar++,this._musicStats.bars++;const a=this._targetBpmFor(this.hype)-this._bpm;Math.abs(a)>.5&&(this._bpm+=Math.sign(a)*Math.min(Math.abs(a),14))}else this._step++}_scheduleStep(t,e){const n=this._energy,i=this._bar%4;this._musicStats.steps++;const s=this.musicGain;t===0&&this._mKick(e,.95,s),t===6&&this._mKick(e,.78,s),n>.4&&t===10&&this._mKick(e,.62,s),n>.75&&t===14&&this._mKick(e,.55,s),(t===4||t===12)&&this._mSnare(e,.5+.1*n,n>.7?.32:0,s),n>.6&&t===15&&this._mSnare(e,.16,0,s),t%2===0?this._mHat(e,!1,.15+.07*n,s):n>.35&&this._mHat(e,!1,.06+.06*n,s),n>.65&&(t===7||t===15)&&this._mHat(e,!0,.15,s);const a=[55,87.31,65.41,49][i];if({0:1,3:1,6:1,8:1,11:1,14:1}[t]){const h=(t===6||t===14)&&n>.4;this._mBass(e,h?a*2:a,.2,.3+.08*n,s)}const c=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]];if(n>.28&&(t===2||t===10)){const h=c[i];for(let u=0;u<h.length;u++)this._mPluck(e,h[u],.24,.05+.025*n,s,"triangle")}if(n>.6&&(t===5||t===13)){const h=c[i];this._mPluck(e,h[1],.16,.045,s,"triangle"),this._mPluck(e,h[2],.16,.045,s,"triangle")}if(n>.8&&(t===1||t===9)){const h=[659.25,523.25,587.33,783.99];this._mPluck(e,h[i],.14,.05,s,"square")}}_mKick(t,e,n){const i=this.ctx,s=i.createOscillator(),o=i.createGain();s.type="sine",s.frequency.setValueAtTime(150,t),s.frequency.exponentialRampToValueAtTime(45,t+.12),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(e,t+.005),o.gain.exponentialRampToValueAtTime(1e-4,t+.22),s.connect(o).connect(n),s.start(t),s.stop(t+.25),this._musicStats.nodes+=2}_mSnare(t,e,n,i){const s=this.ctx,o=s.createBufferSource();o.buffer=this.noiseBuf;const a=s.createBiquadFilter();a.type="bandpass",a.frequency.value=1800,a.Q.value=.9;const l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(Math.max(e,.001),t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+.13),o.connect(a).connect(l).connect(i),o.start(t,0),o.stop(t+.15);const c=s.createOscillator(),h=s.createGain();if(c.type="triangle",c.frequency.setValueAtTime(195,t),c.frequency.exponentialRampToValueAtTime(120,t+.08),h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(e*.5,t+.004),h.gain.exponentialRampToValueAtTime(1e-4,t+.1),c.connect(h).connect(i),c.start(t),c.stop(t+.12),this._musicStats.nodes+=5,n>.01)for(let u=0;u<3;u++){const f=t+u*.012,d=s.createBufferSource();d.buffer=this.noiseBuf;const m=s.createBiquadFilter();m.type="bandpass",m.frequency.value=1100,m.Q.value=1.4;const _=s.createGain();_.gain.setValueAtTime(1e-4,f),_.gain.exponentialRampToValueAtTime(n,f+.003),_.gain.exponentialRampToValueAtTime(1e-4,f+.07),d.connect(m).connect(_).connect(i),d.start(f,.1),d.stop(f+.09),this._musicStats.nodes+=4}}_mHat(t,e,n,i){const s=this.ctx,o=s.createBufferSource();o.buffer=this.noiseBuf;const a=s.createBiquadFilter();a.type="highpass",a.frequency.value=7200;const l=s.createGain(),c=e?.16:.035;l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(Math.max(n,.001),t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+c),o.connect(a).connect(l).connect(i),o.start(t,.3),o.stop(t+c+.02),this._musicStats.nodes+=4}_mBass(t,e,n,i,s){const o=this.ctx,a=o.createOscillator(),l=o.createBiquadFilter(),c=o.createGain();a.type="sawtooth",a.frequency.setValueAtTime(e,t),l.type="lowpass",l.Q.value=1.6,l.frequency.setValueAtTime(620,t),l.frequency.exponentialRampToValueAtTime(220,t+n),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(Math.max(i,.001),t+.012),c.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(l).connect(c).connect(s),a.start(t),a.stop(t+n+.03),this._musicStats.nodes+=4}_mPluck(t,e,n,i,s,o="triangle"){const a=this.ctx,l=a.createOscillator(),c=a.createBiquadFilter(),h=a.createGain();l.type=o,l.frequency.setValueAtTime(e,t),c.type="lowpass",c.frequency.value=2400,h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(Math.max(i,.001),t+.008),h.gain.exponentialRampToValueAtTime(1e-4,t+n),l.connect(c).connect(h).connect(s),l.start(t),l.stop(t+n+.03),this._musicStats.nodes+=4}getMusicDebug(){return{ctxState:this.ctx?this.ctx.state:"none",active:this._musicActive,muted:this._musicMuted,hype:this.hype,bpm:Math.round(this._bpm*10)/10,energy:Math.round(this._energy*100)/100,step:this._step,bar:this._bar,gain:this.musicGain?Math.round(this.musicGain.gain.value*1e3)/1e3:0,master:this.master?this.master.gain.value:0,...this._musicStats}}_tone({type:t="sine",freq:e=440,freqEnd:n=null,dur:i=.15,gain:s=.3,delay:o=0,curve:a="exp"}){if(!this.ctx)return;const l=this.ctx.currentTime+o,c=this.ctx.createOscillator();c.type=t,c.frequency.setValueAtTime(e,l),n&&(a==="exp"?c.frequency.exponentialRampToValueAtTime(Math.max(n,1),l+i):c.frequency.linearRampToValueAtTime(n,l+i));const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.master),c.start(l),c.stop(l+i+.03)}_noise({dur:t=.2,gain:e=.25,type:n="bandpass",freq:i=1e3,freqEnd:s=null,q:o=1,delay:a=0}){if(!this.ctx)return;const l=this.ctx.currentTime+a,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type=n,h.Q.value=o,h.frequency.setValueAtTime(i,l),s&&h.frequency.exponentialRampToValueAtTime(Math.max(s,20),l+t);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(Math.max(e,2e-4),l+.012),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(u).connect(this.master),c.start(l),c.stop(l+t+.03)}bounce(t=.6){this.wake();const e=Math.min(Math.max(t,.15),1);this._tone({type:"sine",freq:120,freqEnd:52,dur:.11,gain:.36*e}),this._noise({dur:.045,gain:.14*e,type:"lowpass",freq:900,q:.5})}rim(t=.7){this.wake();const e=Math.min(Math.max(t,.2),1);this._tone({type:"triangle",freq:520,freqEnd:430,dur:.16,gain:.2*e}),this._tone({type:"square",freq:1040,freqEnd:900,dur:.09,gain:.05*e}),this._noise({dur:.08,gain:.16*e,type:"bandpass",freq:2800,q:2})}backboard(t=.7){this.wake(),this._tone({type:"triangle",freq:190,freqEnd:90,dur:.14,gain:.32*t}),this._noise({dur:.06,gain:.14*t,type:"bandpass",freq:600,q:1})}swish(){this.wake(),this._noise({dur:.32,gain:.32,type:"bandpass",freq:2600,freqEnd:700,q:.9}),this._noise({dur:.18,gain:.12,type:"highpass",freq:3500,q:.5,delay:.02}),this.roar(.55),this.chime()}chime(){this._tone({type:"sine",freq:880,dur:.22,gain:.1}),this._tone({type:"sine",freq:1318,dur:.28,gain:.09,delay:.07})}roar(t=.8){this.wake(),this._noise({dur:1.3,gain:.3*t,type:"bandpass",freq:750,freqEnd:480,q:.35}),this._noise({dur:.8,gain:.16*t,type:"highpass",freq:1800,q:.4,delay:.05})}whistle(){this.wake(),this._tone({type:"sine",freq:2350,freqEnd:2500,dur:.14,gain:.16}),this._tone({type:"sine",freq:2320,freqEnd:2450,dur:.32,gain:.16,delay:.17}),this._noise({dur:.1,gain:.04,type:"highpass",freq:3e3,q:.5})}buzzer(){this.wake(),this._tone({type:"sawtooth",freq:175,dur:1,gain:.22,curve:"linear"}),this._tone({type:"square",freq:178,dur:1,gain:.1,curve:"linear"})}steal(){this.wake(),this._noise({dur:.12,gain:.22,type:"highpass",freq:1600,q:.6}),this._tone({type:"square",freq:240,freqEnd:120,dur:.12,gain:.08})}dunk(){this.wake(),this._tone({type:"sine",freq:95,freqEnd:42,dur:.3,gain:.55}),this._tone({type:"triangle",freq:400,freqEnd:300,dur:.2,gain:.16}),this._noise({dur:.22,gain:.28,type:"bandpass",freq:2200,freqEnd:500,q:.8}),this.roar(1)}catchBall(){this.wake(),this._tone({type:"sine",freq:150,freqEnd:80,dur:.07,gain:.22}),this._noise({dur:.03,gain:.08,type:"lowpass",freq:1200,q:.5})}chargeTick(){this.wake(),this._tone({type:"triangle",freq:660,dur:.05,gain:.06})}release(t=.6){this.wake(),this._noise({dur:.1,gain:.13*t,type:"bandpass",freq:1500,freqEnd:2600,q:1})}uiClick(){this._tone({type:"triangle",freq:660,freqEnd:880,dur:.08,gain:.14})}buzzerShort(){this._tone({type:"square",freq:210,dur:.35,gain:.16,curve:"linear"})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ja="170",qu=0,Il=1,Yu=2,Ch=1,Ku=2,In=3,kn=0,We=1,Oe=2,ti=0,gi=1,Fn=2,Dl=3,Ul=4,ju=5,pi=100,$u=101,Zu=102,Ju=103,Qu=104,tf=200,ef=201,nf=202,sf=203,ia=204,sa=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,ra=0,oa=1,aa=2,Ji=3,la=4,ca=5,ha=6,ua=7,qr=0,pf=1,mf=2,ei=0,gf=1,_f=2,xf=3,Ph=4,vf=5,yf=6,Mf=7,Nl="attached",Sf="detached",Lh=300,Qi=301,ts=302,fa=303,da=304,Yr=306,es=1e3,Jn=1001,zr=1002,Xe=1003,Ih=1004,Ls=1005,Je=1006,Ir=1007,Nn=1008,zn=1009,Dh=1010,Uh=1011,Hs=1012,$a=1013,_i=1014,dn=1015,Ks=1016,Za=1017,Ja=1018,ns=1020,Nh=35902,Oh=1021,Fh=1022,on=1023,Bh=1024,kh=1025,Ki=1026,is=1027,Qa=1028,tl=1029,zh=1030,el=1031,nl=1033,Dr=33776,Ur=33777,Nr=33778,Or=33779,pa=35840,ma=35841,ga=35842,_a=35843,xa=36196,va=37492,ya=37496,Ma=37808,Sa=37809,ba=37810,Ta=37811,wa=37812,Ea=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,La=37818,Ia=37819,Da=37820,Ua=37821,Fr=36492,Na=36494,Oa=36495,Hh=36283,Fa=36284,Ba=36285,ka=36286,Vs=2300,Gs=2301,to=2302,Ol=2400,Fl=2401,Bl=2402,bf=2500,Tf=0,Vh=1,za=2,wf=3200,Ef=3201,Kr=0,Af=1,Zn="",Te="srgb",qe="srgb-linear",jr="linear",ue="srgb",Mi=7680,kl=519,Rf=512,Cf=513,Pf=514,Gh=515,Lf=516,If=517,Df=518,Uf=519,Hr=35044,Vr=35048,zl="300 es",On=2e3,Gr=2001;class hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hl=1234567;const Os=Math.PI/180,ss=180/Math.PI;function pn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[r&255]+Be[r>>8&255]+Be[r>>16&255]+Be[r>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Pe(r,t,e){return Math.max(t,Math.min(e,r))}function il(r,t){return(r%t+t)%t}function Nf(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Of(r,t,e){return r!==t?(e-r)/(t-r):0}function Fs(r,t,e){return(1-e)*r+e*t}function Ff(r,t,e,n){return Fs(r,t,1-Math.exp(-e*n))}function Bf(r,t=1){return t-Math.abs(il(r,t*2)-t)}function kf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function zf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Hf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Vf(r,t){return r+Math.random()*(t-r)}function Gf(r){return r*(.5-Math.random())}function Wf(r){r!==void 0&&(Hl=r);let t=Hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(r){return r*Os}function qf(r){return r*ss}function Yf(r){return(r&r-1)===0&&r!==0}function Kf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function jf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $f(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ce(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ha={DEG2RAD:Os,RAD2DEG:ss,generateUUID:pn,clamp:Pe,euclideanModulo:il,mapLinear:Nf,inverseLerp:Of,lerp:Fs,damp:Ff,pingpong:Bf,smoothstep:kf,smootherstep:zf,randInt:Hf,randFloat:Vf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:Kf,floorPowerOfTwo:jf,setQuaternionFromProperEuler:$f,normalize:ce,denormalize:fn};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,i,s,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],x=i[1],M=i[4],v=i[7],L=i[2],E=i[5],w=i[8];return s[0]=o*_+a*x+l*L,s[3]=o*g+a*M+l*E,s[6]=o*p+a*v+l*w,s[1]=c*_+h*x+u*L,s[4]=c*g+h*M+u*E,s[7]=c*p+h*v+u*w,s[2]=f*_+d*x+m*L,s[5]=f*g+d*M+m*E,s[8]=f*p+d*v+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new Xt;function Wh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ws(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zf(){const r=Ws("canvas");return r.style.display="block",r}const Vl={};function Is(r){r in Vl||(Vl[r]=!0,console.warn(r))}function Jf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Qf(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function td(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zn?jr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Bn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ji(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Gl=[.64,.33,.3,.6,.15,.06],Wl=[.2126,.7152,.0722],Xl=[.3127,.329],ql=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[qe]:{primaries:Gl,whitePoint:Xl,transfer:jr,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:Wl,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:Gl,whitePoint:Xl,transfer:ue,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:Wl,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});let Si;class ed{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=Ws("canvas")),Si.width=t.width,Si.height=t.height;const n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Bn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class Xh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(no(i[o].image)):s.push(no(i[o]))}else s=no(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function no(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ed.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;class Le extends hs{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Jn,i=Jn,s=Je,o=Nn,a=on,l=zn,c=Le.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=pn(),this.name="",this.source=new Xh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Lh;Le.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(d+1)/2,L=(p+1)/2,E=(h+f)/4,w=(u+_)/4,R=(m+g)/4;return M>v&&M>L?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=w/n):v>L?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=R/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=w/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sd extends hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Xh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qh extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rd extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],m=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const L=Math.sqrt(M),E=Math.atan2(L,p*x);g=Math.sin(g*E)/L,a=Math.sin(a*E)/L}const v=a*x;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new P,Kl=new vn;class mn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(s,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Qs.subVectors(this.max,xs),bi.subVectors(t.a,xs),Ti.subVectors(t.b,xs),wi.subVectors(t.c,xs),Gn.subVectors(Ti,bi),Wn.subVectors(wi,Ti),si.subVectors(bi,wi);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-si.z,si.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,si.z,0,-si.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-si.y,si.x,0];return!so(e,bi,Ti,wi,Qs)||(e=[1,0,0,0,1,0,0,0,1],!so(e,bi,Ti,wi,Qs))?!1:(tr.crossVectors(Gn,Wn),e=[tr.x,tr.y,tr.z],so(e,bi,Ti,wi,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new P,new P,new P,new P,new P,new P,new P,new P],ln=new P,Js=new mn,bi=new P,Ti=new P,wi=new P,Gn=new P,Wn=new P,si=new P,xs=new P,Qs=new P,tr=new P,ri=new P;function so(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ri.fromArray(r,s);const a=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const od=new mn,vs=new P,ro=new P;class yn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(ro)),this.expandByPoint(vs.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new P,oo=new P,er=new P,Xn=new P,ao=new P,nr=new P,lo=new P;class $r{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oo.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(oo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(er),a=Xn.dot(this.direction),l=-Xn.dot(er),c=Xn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(oo).addScaledVector(er,f),d}intersectSphere(t,e){An.subVectors(t.center,this.origin);const n=An.dot(this.direction),i=An.dot(An)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,i,s){ao.subVectors(e,t),nr.subVectors(n,t),lo.crossVectors(ao,nr);let o=this.direction.dot(lo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const l=a*this.direction.dot(nr.crossVectors(Xn,nr));if(l<0)return null;const c=a*this.direction.dot(ao.cross(Xn));if(c<0||l+c>o)return null;const h=-a*Xn.dot(lo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,m,_,g){Ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,_,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ei.setFromMatrixColumn(t,0).length(),s=1/Ei.setFromMatrixColumn(t,1).length(),o=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,ld)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),qn.crossVectors(n,$e),qn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),qn.crossVectors(n,$e)),qn.normalize(),ir.crossVectors($e,qn),i[0]=qn.x,i[4]=ir.x,i[8]=$e.x,i[1]=qn.y,i[5]=ir.y,i[9]=$e.y,i[2]=qn.z,i[6]=ir.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],M=n[7],v=n[11],L=n[15],E=i[0],w=i[4],R=i[8],S=i[12],y=i[1],C=i[5],N=i[9],B=i[13],I=i[2],W=i[6],X=i[10],J=i[14],H=i[3],st=i[7],lt=i[11],pt=i[15];return s[0]=o*E+a*y+l*I+c*H,s[4]=o*w+a*C+l*W+c*st,s[8]=o*R+a*N+l*X+c*lt,s[12]=o*S+a*B+l*J+c*pt,s[1]=h*E+u*y+f*I+d*H,s[5]=h*w+u*C+f*W+d*st,s[9]=h*R+u*N+f*X+d*lt,s[13]=h*S+u*B+f*J+d*pt,s[2]=m*E+_*y+g*I+p*H,s[6]=m*w+_*C+g*W+p*st,s[10]=m*R+_*N+g*X+p*lt,s[14]=m*S+_*B+g*J+p*pt,s[3]=x*E+M*y+v*I+L*H,s[7]=x*w+M*C+v*W+L*st,s[11]=x*R+M*N+v*X+L*lt,s[15]=x*S+M*B+v*J+L*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=u*g*c-_*f*c+_*l*d-a*g*d-u*l*p+a*f*p,M=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*_*c-m*u*c+m*a*d-o*_*d-h*a*p+o*u*p,L=m*u*l-h*_*l-m*a*f+o*_*f+h*a*g-o*u*g,E=e*x+n*M+i*v+s*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=x*w,t[1]=(_*f*s-u*g*s-_*i*d+n*g*d+u*i*p-n*f*p)*w,t[2]=(a*g*s-_*l*s+_*i*c-n*g*c-a*i*p+n*l*p)*w,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*w,t[4]=M*w,t[5]=(h*g*s-m*f*s+m*i*d-e*g*d-h*i*p+e*f*p)*w,t[6]=(m*l*s-o*g*s-m*i*c+e*g*c+o*i*p-e*l*p)*w,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*w,t[8]=v*w,t[9]=(m*u*s-h*_*s-m*n*d+e*_*d+h*n*p-e*u*p)*w,t[10]=(o*_*s-m*a*s+m*n*c-e*_*c-o*n*p+e*a*p)*w,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=L*w,t[13]=(h*_*i-m*u*i+m*n*f-e*_*f-h*n*g+e*u*g)*w,t[14]=(m*a*i-o*_*i-m*n*l+e*_*l+o*n*g-e*a*g)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,_=o*h,g=o*u,p=a*u,x=l*c,M=l*h,v=l*u,L=n.x,E=n.y,w=n.z;return i[0]=(1-(_+p))*L,i[1]=(d+v)*L,i[2]=(m-M)*L,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(f+p))*E,i[6]=(g+x)*E,i[7]=0,i[8]=(m+M)*w,i[9]=(g-x)*w,i[10]=(1-(f+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ei.set(i[0],i[1],i[2]).length();const o=Ei.set(i[4],i[5],i[6]).length(),a=Ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);const c=1/s,h=1/o,u=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=On){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(a===On)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Gr)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=On){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let m,_;if(a===On)m=(o+s)*u,_=-2*u;else if(a===Gr)m=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new P,cn=new Ft,ad=new P(0,0,0),ld=new P(1,1,1),qn=new P,ir=new P,$e=new P,jl=new Ft,$l=new vn;class Ke{constructor(t=0,e=0,n=0,i=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cd=0;const Zl=new P,Ai=new vn,Rn=new Ft,sr=new P,ys=new P,hd=new P,ud=new vn,Jl=new P(1,0,0),Ql=new P(0,1,0),tc=new P(0,0,1),ec={type:"added"},fd={type:"removed"},Ri={type:"childadded",child:null},co={type:"childremoved",child:null};class ve extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new P,e=new Ke,n=new vn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Xt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ys,sr,this.up):Rn.lookAt(sr,ys,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new P(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new P,Cn=new P,ho=new P,Pn=new P,Ci=new P,Pi=new P,nc=new P,uo=new P,fo=new P,po=new P,mo=new te,go=new te,_o=new te;class rn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){hn.subVectors(i,e),Cn.subVectors(n,e),ho.subVectors(t,e);const o=hn.dot(hn),a=hn.dot(Cn),l=hn.dot(ho),c=Cn.dot(Cn),h=Cn.dot(ho),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pn.x),l.addScaledVector(o,Pn.y),l.addScaledVector(a,Pn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(mo,s.x),o.addScaledVector(go,s.y),o.addScaledVector(_o,s.z),o}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),Cn.subVectors(t,e),hn.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),hn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ci.subVectors(i,n),Pi.subVectors(s,n),uo.subVectors(t,n);const l=Ci.dot(uo),c=Pi.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,i);const h=Ci.dot(fo),u=Pi.dot(fo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ci,o);po.subVectors(t,s);const d=Ci.dot(po),m=Pi.dot(po);if(m>=0&&d<=m)return e.copy(s);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Pi,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return nc.subVectors(s,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(nc,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Ci,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function xo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=il(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=xo(o,s,t+1/3),this.g=xo(o,s,t),this.b=xo(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Te){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Zt.fromWorkingColorSpace(ke.copy(this),t),Math.round(Pe(ke.r*255,0,255))*65536+Math.round(Pe(ke.g*255,0,255))*256+Math.round(Pe(ke.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,s=ke.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Te){Zt.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(rr);const n=Fs(Yn.h,rr.h,e),i=Fs(Yn.s,rr.s,e),s=Fs(Yn.l,rr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new wt;wt.NAMES=Kh;let dd=0;class Qe extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=pn(),this.name="",this.blending=gi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class se extends Qe{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new P,or=new ft;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hr,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hr&&(t.usage=this.usage),t}}class jh extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $h extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pd=0;const en=new Ft,vo=new ve,Li=new P,Ze=new mn,Ms=new mn,Ne=new P;class ge extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wh(t)?$h:jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(Ze.min,Ms.min),Ze.expandByPoint(Ne),Ne.addVectors(Ze.max,Ms.max),Ze.expandByPoint(Ne)):(Ze.expandByPoint(Ms.min),Ze.expandByPoint(Ms.max))}Ze.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ne.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(t,c),Ne.add(Li)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;const c=new P,h=new P,u=new P,f=new ft,d=new ft,m=new ft,_=new P,g=new P;function p(R,S,y){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[R].add(_),a[S].add(_),a[y].add(_),l[R].add(g),l[S].add(g),l[y].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,S=x.length;R<S;++R){const y=x[R],C=y.start,N=y.count;for(let B=C,I=C+N;B<I;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new P,v=new P,L=new P,E=new P;function w(R){L.fromBufferAttribute(i,R),E.copy(L);const S=a[R];M.copy(S),M.sub(L.multiplyScalar(L.dot(S))).normalize(),v.crossVectors(E,S);const C=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,S=x.length;R<S;++R){const y=x[R],C=y.start,N=y.count;for(let B=C,I=C+N;B<I;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ic=new Ft,oi=new $r,ar=new yn,sc=new P,lr=new P,cr=new P,hr=new P,yo=new P,ur=new P,rc=new P,fr=new P;class St extends ve{constructor(t=new ge,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){ur.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(yo.fromBufferAttribute(u,t),o?ur.addScaledVector(yo,h):ur.addScaledVector(yo.sub(e),h))}e.add(ur)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(s),oi.copy(t.ray).recast(t.near),!(ar.containsPoint(oi.origin)===!1&&(oi.intersectSphere(ar,sc)===null||oi.origin.distanceToSquared(sc)>(t.far-t.near)**2))&&(ic.copy(s).invert(),oi.copy(t.ray).applyMatrix4(ic),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,L=M;v<L;v+=3){const E=a.getX(v),w=a.getX(v+1),R=a.getX(v+2);i=dr(this,p,t,n,c,h,u,E,w,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);i=dr(this,o,t,n,c,h,u,x,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,L=M;v<L;v+=3){const E=v,w=v+1,R=v+2;i=dr(this,p,t,n,c,h,u,E,w,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,v=g+2;i=dr(this,o,t,n,c,h,u,x,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function md(r,t,e,n,i,s,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===kn,a),l===null)return null;fr.copy(a),fr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:r}}function dr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,lr),r.getVertexPosition(l,cr),r.getVertexPosition(c,hr);const h=md(r,t,e,n,lr,cr,hr,rc);if(h){const u=new P;rn.getBarycoord(rc,lr,cr,hr,u),i&&(h.uv=rn.getInterpolatedAttribute(i,a,l,c,u,new ft)),s&&(h.uv1=rn.getInterpolatedAttribute(s,a,l,c,u,new ft)),o&&(h.normal=rn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};rn.getNormal(lr,cr,hr,f.normal),h.face=f,h.barycoord=u}return h}class $t extends ge{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function m(_,g,p,x,M,v,L,E,w,R,S){const y=v/w,C=L/R,N=v/2,B=L/2,I=E/2,W=w+1,X=R+1;let J=0,H=0;const st=new P;for(let lt=0;lt<X;lt++){const pt=lt*C-B;for(let Dt=0;Dt<W;Dt++){const Jt=Dt*y-N;st[_]=Jt*x,st[g]=pt*M,st[p]=I,c.push(st.x,st.y,st.z),st[_]=0,st[g]=0,st[p]=E>0?1:-1,h.push(st.x,st.y,st.z),u.push(Dt/w),u.push(1-lt/R),J+=1}}for(let lt=0;lt<R;lt++)for(let pt=0;pt<w;pt++){const Dt=f+pt+W*lt,Jt=f+pt+W*(lt+1),D=f+(pt+1)+W*(lt+1),V=f+(pt+1)+W*lt;l.push(Dt,Jt,V),l.push(Jt,D,V),H+=6}a.addGroup(d,H,S),d+=H,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(r){const t={};for(let e=0;e<r.length;e++){const n=rs(r[e]);for(const i in n)t[i]=n[i]}return t}function gd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Zh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const _d={clone:rs,merge:Ve};var xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends Qe{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jh extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new P,oc=new ft,ac=new ft;class Ge extends Jh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,oc,ac),e.subVectors(ac,oc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Os*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Di=1;class yd extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(Ii,Di,t,e);i.layers=this.layers,this.add(i);const s=new Ge(Ii,Di,t,e);s.layers=this.layers,this.add(s);const o=new Ge(Ii,Di,t,e);o.layers=this.layers,this.add(o);const a=new Ge(Ii,Di,t,e);a.layers=this.layers,this.add(a);const l=new Ge(Ii,Di,t,e);l.layers=this.layers,this.add(l);const c=new Ge(Ii,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Qh extends Le{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Md extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $t(5,5,5),s=new ni({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:ti});s.uniforms.tEquirect.value=e;const o=new St(i,s),a=e.minFilter;return e.minFilter===Nn&&(e.minFilter=Je),new yd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const Mo=new P,Sd=new P,bd=new Xt;class fi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Mo.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bd.getNormalMatrix(t),i=this.coplanarPoint(Mo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new yn,pr=new P;class sl{constructor(t=new fi,e=new fi,n=new fi,i=new fi,s=new fi,o=new fi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],_=i[10],g=i[11],p=i[12],x=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-s,f-c,g-d,v-p).normalize(),n[1].setComponents(l+s,f+c,g+d,v+p).normalize(),n[2].setComponents(l+o,f+h,g+m,v+x).normalize(),n[3].setComponents(l-o,f-h,g-m,v-x).normalize(),n[4].setComponents(l-a,f-u,g-_,v-M).normalize(),e===On)n[5].setComponents(l+a,f+u,g+_,v+M).normalize();else if(e===Gr)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(pr.x=i.normal.x>0?t.max.x:t.min.x,pr.y=i.normal.y>0?t.max.y:t.min.y,pr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Td(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Re extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const x=p*f-o;for(let M=0;M<c;M++){const v=M*u-s;m.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const M=x+c*p,v=x+c*(p+1),L=x+1+c*(p+1),E=x+1+c*p;d.push(M,v,E),d.push(v,L,E)}this.setIndex(d),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.widthSegments,t.heightSegments)}}var wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,bp=`struct PhysicalMaterial {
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
}`,Tp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,$m=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,i0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:wd,alphahash_pars_fragment:Ed,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Ld,aomap_pars_fragment:Id,batching_pars_vertex:Dd,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Od,bsdfs:Fd,iridescence_fragment:Bd,bumpmap_pars_fragment:kd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:Kd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:_p,envmap_vertex:ap,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:dp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:bp,lights_fragment_begin:Tp,lights_fragment_maps:wp,lights_fragment_end:Ep,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Pp,map_fragment:Lp,map_pars_fragment:Ip,map_particle_fragment:Dp,map_particle_pars_fragment:Up,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Op,morphinstance_vertex:Fp,morphcolor_vertex:Bp,morphnormal_vertex:kp,morphtarget_pars_vertex:zp,morphtarget_vertex:Hp,normal_fragment_begin:Vp,normal_fragment_maps:Gp,normal_pars_fragment:Wp,normal_pars_vertex:Xp,normal_vertex:qp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Zp,opaque_fragment:Jp,packing:Qp,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:om,shadowmap_pars_vertex:am,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:fm,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:_m,transmission_fragment:xm,transmission_pars_fragment:vm,uv_pars_fragment:ym,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:bm,background_vert:Tm,background_frag:wm,backgroundCube_vert:Em,backgroundCube_frag:Am,cube_vert:Rm,cube_frag:Cm,depth_vert:Pm,depth_frag:Lm,distanceRGBA_vert:Im,distanceRGBA_frag:Dm,equirect_vert:Um,equirect_frag:Nm,linedashed_vert:Om,linedashed_frag:Fm,meshbasic_vert:Bm,meshbasic_frag:km,meshlambert_vert:zm,meshlambert_frag:Hm,meshmatcap_vert:Vm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:Xm,meshphong_vert:qm,meshphong_frag:Ym,meshphysical_vert:Km,meshphysical_frag:jm,meshtoon_vert:$m,meshtoon_frag:Zm,points_vert:Jm,points_frag:Qm,shadow_vert:t0,shadow_frag:e0,sprite_vert:n0,sprite_frag:i0},ht={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},xn={basic:{uniforms:Ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new wt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ve([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ve([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new wt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ve([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ve([ht.points,ht.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ve([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ve([ht.common,ht.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ve([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ve([ht.sprite,ht.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ve([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ve([ht.lights,ht.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};xn.physical={uniforms:Ve([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const mr={r:0,b:0,g:0},li=new Ke,s0=new Ft;function r0(r,t,e,n,i,s,o){const a=new wt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=m(x);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===Yr)?(h===void 0&&(h=new St(new $t(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:rs(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),li.copy(M.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(li)),h.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ue,(u!==v||f!==v.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new St(new Re(2,2),new ni({name:"BackgroundMaterial",uniforms:rs(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(mr,Zh(r)),n.buffers.color.setClear(mr.r,mr.g,mr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g}}function o0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(y,C,N,B,I){let W=!1;const X=u(B,N,C);s!==X&&(s=X,c(s.object)),W=d(y,B,N,I),W&&m(y,B,N,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(y,C,N,B),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,C,N){const B=N.wireframe===!0;let I=n[y.id];I===void 0&&(I={},n[y.id]=I);let W=I[C.id];W===void 0&&(W={},I[C.id]=W);let X=W[B];return X===void 0&&(X=f(l()),W[B]=X),X}function f(y){const C=[],N=[],B=[];for(let I=0;I<e;I++)C[I]=0,N[I]=0,B[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,C,N,B){const I=s.attributes,W=C.attributes;let X=0;const J=N.getAttributes();for(const H in J)if(J[H].location>=0){const lt=I[H];let pt=W[H];if(pt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),lt===void 0||lt.attribute!==pt||pt&&lt.data!==pt.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function m(y,C,N,B){const I={},W=C.attributes;let X=0;const J=N.getAttributes();for(const H in J)if(J[H].location>=0){let lt=W[H];lt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor));const pt={};pt.attribute=lt,lt&&lt.data&&(pt.data=lt.data),I[H]=pt,X++}s.attributes=I,s.attributesNum=X,s.index=B}function _(){const y=s.newAttributes;for(let C=0,N=y.length;C<N;C++)y[C]=0}function g(y){p(y,0)}function p(y,C){const N=s.newAttributes,B=s.enabledAttributes,I=s.attributeDivisors;N[y]=1,B[y]===0&&(r.enableVertexAttribArray(y),B[y]=1),I[y]!==C&&(r.vertexAttribDivisor(y,C),I[y]=C)}function x(){const y=s.newAttributes,C=s.enabledAttributes;for(let N=0,B=C.length;N<B;N++)C[N]!==y[N]&&(r.disableVertexAttribArray(N),C[N]=0)}function M(y,C,N,B,I,W,X){X===!0?r.vertexAttribIPointer(y,C,N,I,W):r.vertexAttribPointer(y,C,N,B,I,W)}function v(y,C,N,B){_();const I=B.attributes,W=N.getAttributes(),X=C.defaultAttributeValues;for(const J in W){const H=W[J];if(H.location>=0){let st=I[J];if(st===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const lt=st.normalized,pt=st.itemSize,Dt=t.get(st);if(Dt===void 0)continue;const Jt=Dt.buffer,D=Dt.type,V=Dt.bytesPerElement,ot=D===r.INT||D===r.UNSIGNED_INT||st.gpuType===$a;if(st.isInterleavedBufferAttribute){const et=st.data,vt=et.stride,yt=st.offset;if(et.isInstancedInterleavedBuffer){for(let bt=0;bt<H.locationSize;bt++)p(H.location+bt,et.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<H.locationSize;bt++)g(H.location+bt);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let bt=0;bt<H.locationSize;bt++)M(H.location+bt,pt/H.locationSize,D,lt,vt*V,(yt+pt/H.locationSize*bt)*V,ot)}else{if(st.isInstancedBufferAttribute){for(let et=0;et<H.locationSize;et++)p(H.location+et,st.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let et=0;et<H.locationSize;et++)g(H.location+et);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let et=0;et<H.locationSize;et++)M(H.location+et,pt/H.locationSize,D,lt,pt*V,pt/H.locationSize*et*V,ot)}}else if(X!==void 0){const lt=X[J];if(lt!==void 0)switch(lt.length){case 2:r.vertexAttrib2fv(H.location,lt);break;case 3:r.vertexAttrib3fv(H.location,lt);break;case 4:r.vertexAttrib4fv(H.location,lt);break;default:r.vertexAttrib1fv(H.location,lt)}}}}x()}function L(){R();for(const y in n){const C=n[y];for(const N in C){const B=C[N];for(const I in B)h(B[I].object),delete B[I];delete C[N]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const N in C){const B=C[N];for(const I in B)h(B[I].object),delete B[I];delete C[N]}delete n[y.id]}function w(y){for(const C in n){const N=n[C];if(N[y.id]===void 0)continue;const B=N[y.id];for(const I in B)h(B[I].object),delete B[I];delete N[y.id]}}function R(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function a0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function l0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==on&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==zn&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==dn&&!R)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:L,maxSamples:E}}function c0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new fi,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const x=s?0:n,M=x*4;let v=p.clippingState||null;l.value=v,v=h(m,f,M,d);for(let L=0;L!==M;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function h0(r){let t=new WeakMap;function e(o,a){return a===fa?o.mapping=Qi:a===da&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fa||a===da)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Md(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class rl extends Jh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Xi=4,lc=[.125,.215,.35,.446,.526,.582],mi=20,So=new rl,cc=new wt;let bo=null,To=0,wo=0,Eo=!1;const di=(1+Math.sqrt(5))/2,Ui=1/di,hc=[new P(-di,Ui,0),new P(di,Ui,0),new P(-Ui,0,di),new P(Ui,0,di),new P(0,di,-Ui),new P(0,di,Ui),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class uc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bo,To,wo),this._renderer.xr.enabled=Eo,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Ks,format:on,colorSpace:qe,depthBuffer:!1},i=fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(s)),this._blurMaterial=f0(s,t,e)}return i}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,So)}_sceneToCubeUV(t,e,n,i){const a=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(cc),h.toneMapping=ei,h.autoClear=!1;const d=new se({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new St(new $t,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(cc),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;gr(i,x*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,So)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=hc[(i-s-1)%hc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new St(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*mi-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):mi;g>mi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mi}`);const p=[];let x=0;for(let w=0;w<mi;++w){const R=w/_,S=Math.exp(-R*R/2);p.push(S),w===0?x+=S:w<g&&(x+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const v=this._sizeLods[i],L=3*v*(i>M-Xi?i-M+Xi:0),E=4*(this._cubeSize-v);gr(e,L,E,3*v,2*v),l.setRenderTarget(e),l.render(u,So)}}function u0(r){const t=[],e=[],n=[];let i=r;const s=r-Xi+1+lc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Xi?l=lc[o-r+Xi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),M=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){const w=E%3*2/3-1,R=E>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];x.set(S,_*m*E),M.set(f,g*m*E);const y=[E,E,E,E,E,E];v.set(y,p*m*E)}const L=new ge;L.setAttribute("position",new be(x,_)),L.setAttribute("uv",new be(M,g)),L.setAttribute("faceIndex",new be(v,p)),t.push(L),i>Xi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fc(r,t,e){const n=new xi(r,t,e);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function f0(r,t,e){const n=new Float32Array(mi),i=new P(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ol(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function dc(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function pc(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function d0(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===fa||l===da,h=l===Qi||l===ts;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new uc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new uc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function p0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m0(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const L=x[M+0],E=x[M+1],w=x[M+2];f.push(L,E,E,w,w,L)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const L=M+0,E=M+1,w=M+2;f.push(L,E,E,w,w,L)}}else return;const g=new(Wh(f)?$h:jh)(f,1);g.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function g0(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function x0(r,t,e){const n=new WeakMap,i=new te;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*L*4*u),w=new qh(E,v,L,u);w.type=dn,w.needsUpdate=!0;const R=M*4;for(let y=0;y<u;y++){const C=g[y],N=p[y],B=x[y],I=v*L*4*y;for(let W=0;W<C.count;W++){const X=W*R;d===!0&&(i.fromBufferAttribute(C,W),E[I+X+0]=i.x,E[I+X+1]=i.y,E[I+X+2]=i.z,E[I+X+3]=0),m===!0&&(i.fromBufferAttribute(N,W),E[I+X+4]=i.x,E[I+X+5]=i.y,E[I+X+6]=i.z,E[I+X+7]=0),_===!0&&(i.fromBufferAttribute(B,W),E[I+X+8]=i.x,E[I+X+9]=i.y,E[I+X+10]=i.z,E[I+X+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new ft(v,L)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function v0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class eu extends Le{constructor(t,e,n,i,s,o,a,l,c,h=Ki){if(h!==Ki&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=_i),n===void 0&&h===is&&(n=ns),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nu=new Le,mc=new eu(1,1),iu=new qh,su=new rd,ru=new Qh,gc=[],_c=[],xc=new Float32Array(16),vc=new Float32Array(9),yc=new Float32Array(4);function us(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=gc[i];if(s===void 0&&(s=new Float32Array(i),gc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ie(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function De(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Zr(r,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function y0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function M0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2fv(this.addr,t),De(e,t)}}function S0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;r.uniform3fv(this.addr,t),De(e,t)}}function b0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4fv(this.addr,t),De(e,t)}}function T0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;yc.set(n),r.uniformMatrix2fv(this.addr,!1,yc),De(e,n)}}function w0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;vc.set(n),r.uniformMatrix3fv(this.addr,!1,vc),De(e,n)}}function E0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;xc.set(n),r.uniformMatrix4fv(this.addr,!1,xc),De(e,n)}}function A0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function R0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2iv(this.addr,t),De(e,t)}}function C0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3iv(this.addr,t),De(e,t)}}function P0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4iv(this.addr,t),De(e,t)}}function L0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function I0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2uiv(this.addr,t),De(e,t)}}function D0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3uiv(this.addr,t),De(e,t)}}function U0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4uiv(this.addr,t),De(e,t)}}function N0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(mc.compareFunction=Gh,s=mc):s=nu,e.setTexture2D(t||s,i)}function O0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||su,i)}function F0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ru,i)}function B0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||iu,i)}function k0(r){switch(r){case 5126:return y0;case 35664:return M0;case 35665:return S0;case 35666:return b0;case 35674:return T0;case 35675:return w0;case 35676:return E0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return I0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return B0}}function z0(r,t){r.uniform1fv(this.addr,t)}function H0(r,t){const e=us(t,this.size,2);r.uniform2fv(this.addr,e)}function V0(r,t){const e=us(t,this.size,3);r.uniform3fv(this.addr,e)}function G0(r,t){const e=us(t,this.size,4);r.uniform4fv(this.addr,e)}function W0(r,t){const e=us(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function X0(r,t){const e=us(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function q0(r,t){const e=us(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Y0(r,t){r.uniform1iv(this.addr,t)}function K0(r,t){r.uniform2iv(this.addr,t)}function j0(r,t){r.uniform3iv(this.addr,t)}function $0(r,t){r.uniform4iv(this.addr,t)}function Z0(r,t){r.uniform1uiv(this.addr,t)}function J0(r,t){r.uniform2uiv(this.addr,t)}function Q0(r,t){r.uniform3uiv(this.addr,t)}function tg(r,t){r.uniform4uiv(this.addr,t)}function eg(r,t,e){const n=this.cache,i=t.length,s=Zr(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||nu,s[o])}function ng(r,t,e){const n=this.cache,i=t.length,s=Zr(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||su,s[o])}function ig(r,t,e){const n=this.cache,i=t.length,s=Zr(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ru,s[o])}function sg(r,t,e){const n=this.cache,i=t.length,s=Zr(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||iu,s[o])}function rg(r){switch(r){case 5126:return z0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return $0;case 5125:return Z0;case 36294:return J0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}class og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}}class lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Ao=/(\w+)(\])?(\[|\.)?/g;function Mc(r,t){r.seq.push(t),r.map[t.id]=t}function cg(r,t,e){const n=r.name,i=n.length;for(Ao.lastIndex=0;;){const s=Ao.exec(n),o=Ao.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Mc(e,c===void 0?new og(a,r,t):new ag(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new lg(a),Mc(e,u)),e=u}}}class Br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);cg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Sc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const hg=37297;let ug=0;function fg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const bc=new Xt;function dg(r){Zt._getMatrix(bc,Zt.workingColorSpace,r);const t=`mat3( ${bc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case jr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Tc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+fg(r.getShaderSource(t),o)}else return i}function pg(r,t){const e=dg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mg(r,t){let e;switch(t){case gf:e="Linear";break;case _f:e="Reinhard";break;case xf:e="Cineon";break;case Ph:e="ACESFilmic";break;case yf:e="AgX";break;case Mf:e="Neutral";break;case vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new P;function gg(){Zt.getLuminanceCoefficients(_r);const r=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function xg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ds(r){return r!==""}function wc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ec(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Va(r){return r.replace(yg,Sg)}const Mg=new Map;function Sg(r,t){let e=qt[t];if(e===void 0){const n=Mg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Va(e)}const bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ac(r){return r.replace(bg,Tg)}function Tg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Rc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function wg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ku?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function Eg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Rg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case qr:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pg(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=wg(e),c=Eg(e),h=Ag(e),u=Rg(e),f=Cg(e),d=_g(e),m=xg(s),_=i.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ds).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(g=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?qt.tonemapping_pars_fragment:"",e.toneMapping!==ei?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=Va(o),o=wc(o,e),o=Ec(o,e),a=Va(a),a=wc(a,e),a=Ec(a,e),o=Ac(o),a=Ac(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+o,v=x+p+a,L=Sc(i,i.VERTEX_SHADER,M),E=Sc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,L),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(C){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(L).trim(),I=i.getShaderInfoLog(E).trim();let W=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,L,E);else{const J=Tc(i,L,"vertex"),H=Tc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+J+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||I==="")&&(X=!1);X&&(C.diagnostics={runnable:W,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:I,prefix:p}})}i.deleteShader(L),i.deleteShader(E),R=new Br(i,_),S=vg(i,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,hg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=E,this}let Lg=0;class Ig{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dg(t),e.set(t,n)),n}}class Dg{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}}function Ug(r,t,e,n,i,s,o){const a=new Yh,l=new Ig,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,C,N,B){const I=N.fog,W=B.geometry,X=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),H=J&&J.mapping===Yr?J.image.height:null,st=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=lt!==void 0?lt.length:0;let Dt=0;W.morphAttributes.position!==void 0&&(Dt=1),W.morphAttributes.normal!==void 0&&(Dt=2),W.morphAttributes.color!==void 0&&(Dt=3);let Jt,D,V,ot;if(st){const Pt=xn[st];Jt=Pt.vertexShader,D=Pt.fragmentShader}else Jt=S.vertexShader,D=S.fragmentShader,l.update(S),V=l.getVertexShaderID(S),ot=l.getFragmentShaderID(S);const et=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),yt=B.isInstancedMesh===!0,bt=B.isBatchedMesh===!0,Gt=!!S.map,Bt=!!S.matcap,re=!!J,O=!!S.aoMap,Ce=!!S.lightMap,Vt=!!S.bumpMap,Lt=!!S.normalMap,Et=!!S.displacementMap,de=!!S.emissiveMap,Ut=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,G=S.clearcoat>0,Q=S.dispersion>0,nt=S.iridescence>0,K=S.sheen>0,_t=S.transmission>0,ct=b&&!!S.anisotropyMap,mt=G&&!!S.clearcoatMap,Yt=G&&!!S.clearcoatNormalMap,rt=G&&!!S.clearcoatRoughnessMap,Mt=nt&&!!S.iridescenceMap,Nt=nt&&!!S.iridescenceThicknessMap,Ot=K&&!!S.sheenColorMap,gt=K&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,kt=!!S.specularColorMap,oe=!!S.specularIntensityMap,U=_t&&!!S.transmissionMap,ut=_t&&!!S.thicknessMap,Z=!!S.gradientMap,tt=!!S.alphaMap,z=S.alphaTest>0,j=!!S.alphaHash,it=!!S.extensions;let xt=ei;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(xt=r.toneMapping);const Tt={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:D,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:bt,batchingColor:bt&&B._colorsTexture!==null,instancing:yt,instancingColor:yt&&B.instanceColor!==null,instancingMorph:yt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?r.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:qe,alphaToCoverage:!!S.alphaToCoverage,map:Gt,matcap:Bt,envMap:re,envMapMode:re&&J.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:Ce,bumpMap:Vt,normalMap:Lt,displacementMap:f&&Et,emissiveMap:de,normalMapObjectSpace:Lt&&S.normalMapType===Af,normalMapTangentSpace:Lt&&S.normalMapType===Kr,metalnessMap:Ut,roughnessMap:A,anisotropy:b,anisotropyMap:ct,clearcoat:G,clearcoatMap:mt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:rt,dispersion:Q,iridescence:nt,iridescenceMap:Mt,iridescenceThicknessMap:Nt,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:gt,specularMap:Kt,specularColorMap:kt,specularIntensityMap:oe,transmission:_t,transmissionMap:U,thicknessMap:ut,gradientMap:Z,opaque:S.transparent===!1&&S.blending===gi&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:z,alphaHash:j,combine:S.combine,mapUv:Gt&&_(S.map.channel),aoMapUv:O&&_(S.aoMap.channel),lightMapUv:Ce&&_(S.lightMap.channel),bumpMapUv:Vt&&_(S.bumpMap.channel),normalMapUv:Lt&&_(S.normalMap.channel),displacementMapUv:Et&&_(S.displacementMap.channel),emissiveMapUv:de&&_(S.emissiveMap.channel),metalnessMapUv:Ut&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:ct&&_(S.anisotropyMap.channel),clearcoatMapUv:mt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(S.sheenRoughnessMap.channel),specularMapUv:Kt&&_(S.specularMap.channel),specularColorMapUv:kt&&_(S.specularColorMap.channel),specularIntensityMapUv:oe&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:ut&&_(S.thicknessMap.channel),alphaMapUv:tt&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Lt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Gt||tt),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:xt,decodeVideoTexture:Gt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===We,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:it&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=m[S.type];let C;if(y){const N=xn[y];C=_d.clone(N.uniforms)}else C=S.uniforms;return C}function L(S,y){let C;for(let N=0,B=h.length;N<B;N++){const I=h[N];if(I.cacheKey===y){C=I,++C.usedTimes;break}}return C===void 0&&(C=new Pg(r,y,S,s),h.push(C)),C}function E(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:R}}function Ng(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Og(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Cc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Pc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,_,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Og),n.length>1&&n.sort(f||Cc),i.length>1&&i.sort(f||Cc)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Fg(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Pc,r.set(n,[o])):i>=s.length?(o=new Pc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Bg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new wt};break;case"SpotLight":e={position:new P,direction:new P,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function kg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let zg=0;function Hg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Vg(r){const t=new Bg,e=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new Ft,o=new Ft;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,M=0,v=0,L=0,E=0,w=0;c.sort(Hg);for(let S=0,y=c.length;S<y;S++){const C=c[S],N=C.color,B=C.intensity,I=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],B);w++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,H=e.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=X,d++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=I,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;const J=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,J.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=J.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=W,v++}_++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=X,g++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const J=C.shadow,H=e.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=X,m++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(B),X.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==L||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=L,R.numLightProbes=w,n.version=zg++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Lc(r){const t=new Vg(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Gg(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Lc(r),t.set(i,[a])):s>=o.length?(a=new Lc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Wg extends Qe{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xg extends Qe{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function Kg(r,t,e){let n=new sl;const i=new ft,s=new ft,o=new te,a=new Wg({depthPacking:Ef}),l=new Xg,c={},h=e.maxTextureSize,u={[kn]:We,[We]:kn,[Oe]:Oe},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new ge;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(E,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=r.getRenderTarget(),y=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),N=r.state;N.setBlending(ti),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==In&&this.type===In,I=p===In&&this.type!==In;for(let W=0,X=E.length;W<X;W++){const J=E[W],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const st=H.getFrameExtents();if(i.multiply(st),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,H.mapSize.y=s.y)),H.map===null||B===!0||I===!0){const pt=this.type!==In?{minFilter:Xe,magFilter:Xe}:{};H.map!==null&&H.map.dispose(),H.map=new xi(i.x,i.y,pt),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const lt=H.getViewportCount();for(let pt=0;pt<lt;pt++){const Dt=H.getViewport(pt);o.set(s.x*Dt.x,s.y*Dt.y,s.x*Dt.z,s.y*Dt.w),N.viewport(o),H.updateMatrices(J,pt),n=H.getFrustum(),v(w,R,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===In&&x(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,y,C)};function x(E,w){const R=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new xi(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(w,null,R,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(w,null,R,d,_,null)}function M(E,w,R,S){let y=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const N=y.uuid,B=w.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let W=I[B];W===void 0&&(W=y.clone(),I[B]=W,w.addEventListener("dispose",L)),y=W}if(y.visible=w.visible,y.wireframe=w.wireframe,S===In?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=r.properties.get(y);N.light=R}return y}function v(E,w,R,S,y){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===In)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const B=t.update(E),I=E.material;if(Array.isArray(I)){const W=B.groups;for(let X=0,J=W.length;X<J;X++){const H=W[X],st=I[H.materialIndex];if(st&&st.visible){const lt=M(E,st,S,y);E.onBeforeShadow(r,E,w,R,B,lt,H),r.renderBufferDirect(R,null,B,lt,E,H),E.onAfterShadow(r,E,w,R,B,lt,H)}}}else if(I.visible){const W=M(E,I,S,y);E.onBeforeShadow(r,E,w,R,B,W,null),r.renderBufferDirect(R,null,B,W,E,null),E.onAfterShadow(r,E,w,R,B,W,null)}}const N=E.children;for(let B=0,I=N.length;B<I;B++)v(N[B],w,R,S,y)}function L(E){E.target.removeEventListener("dispose",L);for(const R in c){const S=c[R],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const jg={[ra]:oa,[aa]:ha,[la]:ua,[Ji]:ca,[oa]:ra,[ha]:aa,[ua]:la,[ca]:Ji};function $g(r,t){function e(){let U=!1;const ut=new te;let Z=null;const tt=new te(0,0,0,0);return{setMask:function(z){Z!==z&&!U&&(r.colorMask(z,z,z,z),Z=z)},setLocked:function(z){U=z},setClear:function(z,j,it,xt,Tt){Tt===!0&&(z*=xt,j*=xt,it*=xt),ut.set(z,j,it,xt),tt.equals(ut)===!1&&(r.clearColor(z,j,it,xt),tt.copy(ut))},reset:function(){U=!1,Z=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,ut=!1,Z=null,tt=null,z=null;return{setReversed:function(j){if(ut!==j){const it=t.get("EXT_clip_control");ut?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);const xt=z;z=null,this.setClear(xt)}ut=j},getReversed:function(){return ut},setTest:function(j){j?et(r.DEPTH_TEST):vt(r.DEPTH_TEST)},setMask:function(j){Z!==j&&!U&&(r.depthMask(j),Z=j)},setFunc:function(j){if(ut&&(j=jg[j]),tt!==j){switch(j){case ra:r.depthFunc(r.NEVER);break;case oa:r.depthFunc(r.ALWAYS);break;case aa:r.depthFunc(r.LESS);break;case Ji:r.depthFunc(r.LEQUAL);break;case la:r.depthFunc(r.EQUAL);break;case ca:r.depthFunc(r.GEQUAL);break;case ha:r.depthFunc(r.GREATER);break;case ua:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}tt=j}},setLocked:function(j){U=j},setClear:function(j){z!==j&&(ut&&(j=1-j),r.clearDepth(j),z=j)},reset:function(){U=!1,Z=null,tt=null,z=null,ut=!1}}}function i(){let U=!1,ut=null,Z=null,tt=null,z=null,j=null,it=null,xt=null,Tt=null;return{setTest:function(Pt){U||(Pt?et(r.STENCIL_TEST):vt(r.STENCIL_TEST))},setMask:function(Pt){ut!==Pt&&!U&&(r.stencilMask(Pt),ut=Pt)},setFunc:function(Pt,_e,ae){(Z!==Pt||tt!==_e||z!==ae)&&(r.stencilFunc(Pt,_e,ae),Z=Pt,tt=_e,z=ae)},setOp:function(Pt,_e,ae){(j!==Pt||it!==_e||xt!==ae)&&(r.stencilOp(Pt,_e,ae),j=Pt,it=_e,xt=ae)},setLocked:function(Pt){U=Pt},setClear:function(Pt){Tt!==Pt&&(r.clearStencil(Pt),Tt=Pt)},reset:function(){U=!1,ut=null,Z=null,tt=null,z=null,j=null,it=null,xt=null,Tt=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,L=null,E=null,w=new wt(0,0,0),R=0,S=!1,y=null,C=null,N=null,B=null,I=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=J>=2);let st=null,lt={};const pt=r.getParameter(r.SCISSOR_BOX),Dt=r.getParameter(r.VIEWPORT),Jt=new te().fromArray(pt),D=new te().fromArray(Dt);function V(U,ut,Z,tt){const z=new Uint8Array(4),j=r.createTexture();r.bindTexture(U,j),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let it=0;it<Z;it++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ut,0,r.RGBA,1,1,tt,0,r.RGBA,r.UNSIGNED_BYTE,z):r.texImage2D(ut+it,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,z);return j}const ot={};ot[r.TEXTURE_2D]=V(r.TEXTURE_2D,r.TEXTURE_2D,1),ot[r.TEXTURE_CUBE_MAP]=V(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[r.TEXTURE_2D_ARRAY]=V(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ot[r.TEXTURE_3D]=V(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(r.DEPTH_TEST),o.setFunc(Ji),Vt(!1),Lt(Il),et(r.CULL_FACE),O(ti);function et(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function yt(U,ut){return u[U]!==ut?(r.bindFramebuffer(U,ut),u[U]=ut,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ut),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ut),!0):!1}function bt(U,ut){let Z=d,tt=!1;if(U){Z=f.get(ut),Z===void 0&&(Z=[],f.set(ut,Z));const z=U.textures;if(Z.length!==z.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let j=0,it=z.length;j<it;j++)Z[j]=r.COLOR_ATTACHMENT0+j;Z.length=z.length,tt=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,tt=!0);tt&&r.drawBuffers(Z)}function Gt(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const Bt={[pi]:r.FUNC_ADD,[$u]:r.FUNC_SUBTRACT,[Zu]:r.FUNC_REVERSE_SUBTRACT};Bt[Ju]=r.MIN,Bt[Qu]=r.MAX;const re={[tf]:r.ZERO,[ef]:r.ONE,[nf]:r.SRC_COLOR,[ia]:r.SRC_ALPHA,[cf]:r.SRC_ALPHA_SATURATE,[af]:r.DST_COLOR,[rf]:r.DST_ALPHA,[sf]:r.ONE_MINUS_SRC_COLOR,[sa]:r.ONE_MINUS_SRC_ALPHA,[lf]:r.ONE_MINUS_DST_COLOR,[of]:r.ONE_MINUS_DST_ALPHA,[hf]:r.CONSTANT_COLOR,[uf]:r.ONE_MINUS_CONSTANT_COLOR,[ff]:r.CONSTANT_ALPHA,[df]:r.ONE_MINUS_CONSTANT_ALPHA};function O(U,ut,Z,tt,z,j,it,xt,Tt,Pt){if(U===ti){_===!0&&(vt(r.BLEND),_=!1);return}if(_===!1&&(et(r.BLEND),_=!0),U!==ju){if(U!==g||Pt!==S){if((p!==pi||v!==pi)&&(r.blendEquation(r.FUNC_ADD),p=pi,v=pi),Pt)switch(U){case gi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fn:r.blendFunc(r.ONE,r.ONE);break;case Dl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ul:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Dl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ul:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,M=null,L=null,E=null,w.set(0,0,0),R=0,g=U,S=Pt}return}z=z||ut,j=j||Z,it=it||tt,(ut!==p||z!==v)&&(r.blendEquationSeparate(Bt[ut],Bt[z]),p=ut,v=z),(Z!==x||tt!==M||j!==L||it!==E)&&(r.blendFuncSeparate(re[Z],re[tt],re[j],re[it]),x=Z,M=tt,L=j,E=it),(xt.equals(w)===!1||Tt!==R)&&(r.blendColor(xt.r,xt.g,xt.b,Tt),w.copy(xt),R=Tt),g=U,S=!1}function Ce(U,ut){U.side===Oe?vt(r.CULL_FACE):et(r.CULL_FACE);let Z=U.side===We;ut&&(Z=!Z),Vt(Z),U.blending===gi&&U.transparent===!1?O(ti):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),de(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?et(r.SAMPLE_ALPHA_TO_COVERAGE):vt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function Lt(U){U!==qu?(et(r.CULL_FACE),U!==C&&(U===Il?r.cullFace(r.BACK):U===Yu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):vt(r.CULL_FACE),C=U}function Et(U){U!==N&&(X&&r.lineWidth(U),N=U)}function de(U,ut,Z){U?(et(r.POLYGON_OFFSET_FILL),(B!==ut||I!==Z)&&(r.polygonOffset(ut,Z),B=ut,I=Z)):vt(r.POLYGON_OFFSET_FILL)}function Ut(U){U?et(r.SCISSOR_TEST):vt(r.SCISSOR_TEST)}function A(U){U===void 0&&(U=r.TEXTURE0+W-1),st!==U&&(r.activeTexture(U),st=U)}function b(U,ut,Z){Z===void 0&&(st===null?Z=r.TEXTURE0+W-1:Z=st);let tt=lt[Z];tt===void 0&&(tt={type:void 0,texture:void 0},lt[Z]=tt),(tt.type!==U||tt.texture!==ut)&&(st!==Z&&(r.activeTexture(Z),st=Z),r.bindTexture(U,ut||ot[U]),tt.type=U,tt.texture=ut)}function G(){const U=lt[st];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(U){Jt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Jt.copy(U))}function gt(U){D.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),D.copy(U))}function Kt(U,ut){let Z=c.get(ut);Z===void 0&&(Z=new WeakMap,c.set(ut,Z));let tt=Z.get(U);tt===void 0&&(tt=r.getUniformBlockIndex(ut,U.name),Z.set(U,tt))}function kt(U,ut){const tt=c.get(ut).get(U);l.get(ut)!==tt&&(r.uniformBlockBinding(ut,tt,U.__bindingPointIndex),l.set(ut,tt))}function oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,lt={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,L=null,E=null,w=new wt(0,0,0),R=0,S=!1,y=null,C=null,N=null,B=null,I=null,Jt.set(0,0,r.canvas.width,r.canvas.height),D.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:et,disable:vt,bindFramebuffer:yt,drawBuffers:bt,useProgram:Gt,setBlending:O,setMaterial:Ce,setFlipSided:Vt,setCullFace:Lt,setLineWidth:Et,setPolygonOffset:de,setScissorTest:Ut,activeTexture:A,bindTexture:b,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:Mt,texImage3D:Nt,updateUBOMapping:Kt,uniformBlockBinding:kt,texStorage2D:Yt,texStorage3D:rt,texSubImage2D:K,texSubImage3D:_t,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:Ot,viewport:gt,reset:oe}}function Ic(r,t,e,n){const i=Zg(n);switch(e){case Oh:return r*t;case Bh:return r*t;case kh:return r*t*2;case Qa:return r*t/i.components*i.byteLength;case tl:return r*t/i.components*i.byteLength;case zh:return r*t*2/i.components*i.byteLength;case el:return r*t*2/i.components*i.byteLength;case Fh:return r*t*3/i.components*i.byteLength;case on:return r*t*4/i.components*i.byteLength;case nl:return r*t*4/i.components*i.byteLength;case Dr:case Ur:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Or:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ma:case _a:return Math.max(r,16)*Math.max(t,8)/4;case pa:case ga:return Math.max(r,8)*Math.max(t,8)/2;case xa:case va:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Fr:case Na:case Oa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Hh:case Fa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ba:case ka:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zg(r){switch(r){case zn:case Dh:return{byteLength:1,components:1};case Hs:case Uh:case Ks:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case _i:case $a:case dn:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Jg(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return d?new OffscreenCanvas(A,b):Ws("canvas")}function _(A,b,G){let Q=1;const nt=Ut(A);if((nt.width>G||nt.height>G)&&(Q=G/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(Q*nt.width),_t=Math.floor(Q*nt.height);u===void 0&&(u=m(K,_t));const ct=b?m(K,_t):u;return ct.width=K,ct.height=_t,ct.getContext("2d").drawImage(A,0,0,K,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+_t+")."),ct}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(A,b,G,Q,nt=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===r.RED&&(G===r.FLOAT&&(K=r.R32F),G===r.HALF_FLOAT&&(K=r.R16F),G===r.UNSIGNED_BYTE&&(K=r.R8)),b===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.R8UI),G===r.UNSIGNED_SHORT&&(K=r.R16UI),G===r.UNSIGNED_INT&&(K=r.R32UI),G===r.BYTE&&(K=r.R8I),G===r.SHORT&&(K=r.R16I),G===r.INT&&(K=r.R32I)),b===r.RG&&(G===r.FLOAT&&(K=r.RG32F),G===r.HALF_FLOAT&&(K=r.RG16F),G===r.UNSIGNED_BYTE&&(K=r.RG8)),b===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RG8UI),G===r.UNSIGNED_SHORT&&(K=r.RG16UI),G===r.UNSIGNED_INT&&(K=r.RG32UI),G===r.BYTE&&(K=r.RG8I),G===r.SHORT&&(K=r.RG16I),G===r.INT&&(K=r.RG32I)),b===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGB8UI),G===r.UNSIGNED_SHORT&&(K=r.RGB16UI),G===r.UNSIGNED_INT&&(K=r.RGB32UI),G===r.BYTE&&(K=r.RGB8I),G===r.SHORT&&(K=r.RGB16I),G===r.INT&&(K=r.RGB32I)),b===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),G===r.UNSIGNED_INT&&(K=r.RGBA32UI),G===r.BYTE&&(K=r.RGBA8I),G===r.SHORT&&(K=r.RGBA16I),G===r.INT&&(K=r.RGBA32I)),b===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),b===r.RGBA){const _t=nt?jr:Zt.getTransfer(Q);G===r.FLOAT&&(K=r.RGBA32F),G===r.HALF_FLOAT&&(K=r.RGBA16F),G===r.UNSIGNED_BYTE&&(K=_t===ue?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(A,b){let G;return A?b===null||b===_i||b===ns?G=r.DEPTH24_STENCIL8:b===dn?G=r.DEPTH32F_STENCIL8:b===Hs&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_i||b===ns?G=r.DEPTH_COMPONENT24:b===dn?G=r.DEPTH_COMPONENT32F:b===Hs&&(G=r.DEPTH_COMPONENT16),G}function L(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Xe&&A.minFilter!==Je?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){const b=A.target;b.removeEventListener("dispose",E),R(b),b.isVideoTexture&&h.delete(b)}function w(A){const b=A.target;b.removeEventListener("dispose",w),y(b)}function R(A){const b=n.get(A);if(b.__webglInit===void 0)return;const G=A.source,Q=f.get(G);if(Q){const nt=Q[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(A),Object.keys(Q).length===0&&f.delete(G)}n.remove(A)}function S(A){const b=n.get(A);r.deleteTexture(b.__webglTexture);const G=A.source,Q=f.get(G);delete Q[b.__cacheKey],o.memory.textures--}function y(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let nt=0;nt<b.__webglFramebuffer[Q].length;nt++)r.deleteFramebuffer(b.__webglFramebuffer[Q][nt]);else r.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)r.deleteFramebuffer(b.__webglFramebuffer[Q]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=A.textures;for(let Q=0,nt=G.length;Q<nt;Q++){const K=n.get(G[Q]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(A)}let C=0;function N(){C=0}function B(){const A=C;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),C+=1,A}function I(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function W(A,b){const G=n.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(G,A,b);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+b)}function X(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){D(G,A,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+b)}function J(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){D(G,A,b);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+b)}function H(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){V(G,A,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+b)}const st={[es]:r.REPEAT,[Jn]:r.CLAMP_TO_EDGE,[zr]:r.MIRRORED_REPEAT},lt={[Xe]:r.NEAREST,[Ih]:r.NEAREST_MIPMAP_NEAREST,[Ls]:r.NEAREST_MIPMAP_LINEAR,[Je]:r.LINEAR,[Ir]:r.LINEAR_MIPMAP_NEAREST,[Nn]:r.LINEAR_MIPMAP_LINEAR},pt={[Rf]:r.NEVER,[Uf]:r.ALWAYS,[Cf]:r.LESS,[Gh]:r.LEQUAL,[Pf]:r.EQUAL,[Df]:r.GEQUAL,[Lf]:r.GREATER,[If]:r.NOTEQUAL};function Dt(A,b){if(b.type===dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Je||b.magFilter===Ir||b.magFilter===Ls||b.magFilter===Nn||b.minFilter===Je||b.minFilter===Ir||b.minFilter===Ls||b.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,st[b.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,st[b.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,st[b.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,lt[b.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,lt[b.minFilter]),b.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xe||b.minFilter!==Ls&&b.minFilter!==Nn||b.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));const Q=b.source;let nt=f.get(Q);nt===void 0&&(nt={},f.set(Q,nt));const K=I(b);if(K!==A.__cacheKey){nt[K]===void 0&&(nt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[K].usedTimes++;const _t=nt[A.__cacheKey];_t!==void 0&&(nt[A.__cacheKey].usedTimes--,_t.usedTimes===0&&S(b)),A.__cacheKey=K,A.__webglTexture=nt[K].texture}return G}function D(A,b,G){let Q=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=r.TEXTURE_3D);const nt=Jt(A,b),K=b.source;e.bindTexture(Q,A.__webglTexture,r.TEXTURE0+G);const _t=n.get(K);if(K.version!==_t.__version||nt===!0){e.activeTexture(r.TEXTURE0+G);const ct=Zt.getPrimaries(Zt.workingColorSpace),mt=b.colorSpace===Zn?null:Zt.getPrimaries(b.colorSpace),Yt=b.colorSpace===Zn||ct===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let rt=_(b.image,!1,i.maxTextureSize);rt=de(b,rt);const Mt=s.convert(b.format,b.colorSpace),Nt=s.convert(b.type);let Ot=M(b.internalFormat,Mt,Nt,b.colorSpace,b.isVideoTexture);Dt(Q,b);let gt;const Kt=b.mipmaps,kt=b.isVideoTexture!==!0,oe=_t.__version===void 0||nt===!0,U=K.dataReady,ut=L(b,rt);if(b.isDepthTexture)Ot=v(b.format===is,b.type),oe&&(kt?e.texStorage2D(r.TEXTURE_2D,1,Ot,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,Ot,rt.width,rt.height,0,Mt,Nt,null));else if(b.isDataTexture)if(Kt.length>0){kt&&oe&&e.texStorage2D(r.TEXTURE_2D,ut,Ot,Kt[0].width,Kt[0].height);for(let Z=0,tt=Kt.length;Z<tt;Z++)gt=Kt[Z],kt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,gt.width,gt.height,Mt,Nt,gt.data):e.texImage2D(r.TEXTURE_2D,Z,Ot,gt.width,gt.height,0,Mt,Nt,gt.data);b.generateMipmaps=!1}else kt?(oe&&e.texStorage2D(r.TEXTURE_2D,ut,Ot,rt.width,rt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,rt.width,rt.height,Mt,Nt,rt.data)):e.texImage2D(r.TEXTURE_2D,0,Ot,rt.width,rt.height,0,Mt,Nt,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,Ot,Kt[0].width,Kt[0].height,rt.depth);for(let Z=0,tt=Kt.length;Z<tt;Z++)if(gt=Kt[Z],b.format!==on)if(Mt!==null)if(kt){if(U)if(b.layerUpdates.size>0){const z=Ic(gt.width,gt.height,b.format,b.type);for(const j of b.layerUpdates){const it=gt.data.subarray(j*z/gt.data.BYTES_PER_ELEMENT,(j+1)*z/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,j,gt.width,gt.height,1,Mt,it)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,gt.width,gt.height,rt.depth,Mt,gt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,Ot,gt.width,gt.height,rt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,gt.width,gt.height,rt.depth,Mt,Nt,gt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,Ot,gt.width,gt.height,rt.depth,0,Mt,Nt,gt.data)}else{kt&&oe&&e.texStorage2D(r.TEXTURE_2D,ut,Ot,Kt[0].width,Kt[0].height);for(let Z=0,tt=Kt.length;Z<tt;Z++)gt=Kt[Z],b.format!==on?Mt!==null?kt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,gt.width,gt.height,Mt,gt.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,Ot,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,gt.width,gt.height,Mt,Nt,gt.data):e.texImage2D(r.TEXTURE_2D,Z,Ot,gt.width,gt.height,0,Mt,Nt,gt.data)}else if(b.isDataArrayTexture)if(kt){if(oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,Ot,rt.width,rt.height,rt.depth),U)if(b.layerUpdates.size>0){const Z=Ic(rt.width,rt.height,b.format,b.type);for(const tt of b.layerUpdates){const z=rt.data.subarray(tt*Z/rt.data.BYTES_PER_ELEMENT,(tt+1)*Z/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,Mt,Nt,z)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Nt,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ot,rt.width,rt.height,rt.depth,0,Mt,Nt,rt.data);else if(b.isData3DTexture)kt?(oe&&e.texStorage3D(r.TEXTURE_3D,ut,Ot,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Nt,rt.data)):e.texImage3D(r.TEXTURE_3D,0,Ot,rt.width,rt.height,rt.depth,0,Mt,Nt,rt.data);else if(b.isFramebufferTexture){if(oe)if(kt)e.texStorage2D(r.TEXTURE_2D,ut,Ot,rt.width,rt.height);else{let Z=rt.width,tt=rt.height;for(let z=0;z<ut;z++)e.texImage2D(r.TEXTURE_2D,z,Ot,Z,tt,0,Mt,Nt,null),Z>>=1,tt>>=1}}else if(Kt.length>0){if(kt&&oe){const Z=Ut(Kt[0]);e.texStorage2D(r.TEXTURE_2D,ut,Ot,Z.width,Z.height)}for(let Z=0,tt=Kt.length;Z<tt;Z++)gt=Kt[Z],kt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Mt,Nt,gt):e.texImage2D(r.TEXTURE_2D,Z,Ot,Mt,Nt,gt);b.generateMipmaps=!1}else if(kt){if(oe){const Z=Ut(rt);e.texStorage2D(r.TEXTURE_2D,ut,Ot,Z.width,Z.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Nt,rt)}else e.texImage2D(r.TEXTURE_2D,0,Ot,Mt,Nt,rt);g(b)&&p(Q),_t.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function V(A,b,G){if(b.image.length!==6)return;const Q=Jt(A,b),nt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+G);const K=n.get(nt);if(nt.version!==K.__version||Q===!0){e.activeTexture(r.TEXTURE0+G);const _t=Zt.getPrimaries(Zt.workingColorSpace),ct=b.colorSpace===Zn?null:Zt.getPrimaries(b.colorSpace),mt=b.colorSpace===Zn||_t===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let tt=0;tt<6;tt++)!Yt&&!rt?Mt[tt]=_(b.image[tt],!0,i.maxCubemapSize):Mt[tt]=rt?b.image[tt].image:b.image[tt],Mt[tt]=de(b,Mt[tt]);const Nt=Mt[0],Ot=s.convert(b.format,b.colorSpace),gt=s.convert(b.type),Kt=M(b.internalFormat,Ot,gt,b.colorSpace),kt=b.isVideoTexture!==!0,oe=K.__version===void 0||Q===!0,U=nt.dataReady;let ut=L(b,Nt);Dt(r.TEXTURE_CUBE_MAP,b);let Z;if(Yt){kt&&oe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Kt,Nt.width,Nt.height);for(let tt=0;tt<6;tt++){Z=Mt[tt].mipmaps;for(let z=0;z<Z.length;z++){const j=Z[z];b.format!==on?Ot!==null?kt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z,0,0,j.width,j.height,Ot,j.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z,Kt,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z,0,0,j.width,j.height,Ot,gt,j.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z,Kt,j.width,j.height,0,Ot,gt,j.data)}}}else{if(Z=b.mipmaps,kt&&oe){Z.length>0&&ut++;const tt=Ut(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){kt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Mt[tt].width,Mt[tt].height,Ot,gt,Mt[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,Mt[tt].width,Mt[tt].height,0,Ot,gt,Mt[tt].data);for(let z=0;z<Z.length;z++){const it=Z[z].image[tt].image;kt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z+1,0,0,it.width,it.height,Ot,gt,it.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z+1,Kt,it.width,it.height,0,Ot,gt,it.data)}}else{kt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,gt,Mt[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,Ot,gt,Mt[tt]);for(let z=0;z<Z.length;z++){const j=Z[z];kt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z+1,0,0,Ot,gt,j.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,z+1,Kt,Ot,gt,j.image[tt])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),K.__version=nt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ot(A,b,G,Q,nt,K){const _t=s.convert(G.format,G.colorSpace),ct=s.convert(G.type),mt=M(G.internalFormat,_t,ct,G.colorSpace),Yt=n.get(b),rt=n.get(G);if(rt.__renderTarget=b,!Yt.__hasExternalTextures){const Mt=Math.max(1,b.width>>K),Nt=Math.max(1,b.height>>K);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,mt,Mt,Nt,b.depth,0,_t,ct,null):e.texImage2D(nt,K,mt,Mt,Nt,0,_t,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),Lt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,nt,rt.__webglTexture,0,Vt(b)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,nt,rt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function et(A,b,G){if(r.bindRenderbuffer(r.RENDERBUFFER,A),b.depthBuffer){const Q=b.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,K=v(b.stencilBuffer,nt),_t=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=Vt(b);Lt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,K,b.width,b.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,K,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,K,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,A)}else{const Q=b.textures;for(let nt=0;nt<Q.length;nt++){const K=Q[nt],_t=s.convert(K.format,K.colorSpace),ct=s.convert(K.type),mt=M(K.internalFormat,_t,ct,K.colorSpace),Yt=Vt(b);G&&Lt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,mt,b.width,b.height):Lt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,mt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,mt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function vt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const nt=Q.__webglTexture,K=Vt(b);if(b.depthTexture.format===Ki)Lt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(b.depthTexture.format===is)Lt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function yt(A){const b=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const Q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=Q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");vt(b.__webglFramebuffer,A)}else if(G){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=r.createRenderbuffer(),et(b.__webglDepthbuffer[Q],A,!1);else{const nt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),et(b.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function bt(A,b,G){const Q=n.get(A);b!==void 0&&ot(Q.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&yt(A)}function Gt(A){const b=A.texture,G=n.get(A),Q=n.get(b);A.addEventListener("dispose",w);const nt=A.textures,K=A.isWebGLCubeRenderTarget===!0,_t=nt.length>1;if(_t||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=b.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let mt=0;mt<b.mipmaps.length;mt++)G.__webglFramebuffer[ct][mt]=r.createFramebuffer()}else G.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)G.__webglFramebuffer[ct]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(_t)for(let ct=0,mt=nt.length;ct<mt;ct++){const Yt=n.get(nt[ct]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&Lt(A)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){const mt=nt[ct];G.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const Yt=s.convert(mt.format,mt.colorSpace),rt=s.convert(mt.type),Mt=M(mt.internalFormat,Yt,rt,mt.colorSpace,A.isXRRenderTarget===!0),Nt=Vt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,Mt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),et(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),Dt(r.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ot(G.__webglFramebuffer[ct][mt],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else ot(G.__webglFramebuffer[ct],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ct=0,mt=nt.length;ct<mt;ct++){const Yt=nt[ct],rt=n.get(Yt);e.bindTexture(r.TEXTURE_2D,rt.__webglTexture),Dt(r.TEXTURE_2D,Yt),ot(G.__webglFramebuffer,A,Yt,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),g(Yt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),Dt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ot(G.__webglFramebuffer[mt],A,b,r.COLOR_ATTACHMENT0,ct,mt);else ot(G.__webglFramebuffer,A,b,r.COLOR_ATTACHMENT0,ct,0);g(b)&&p(ct),e.unbindTexture()}A.depthBuffer&&yt(A)}function Bt(A){const b=A.textures;for(let G=0,Q=b.length;G<Q;G++){const nt=b[G];if(g(nt)){const K=x(A),_t=n.get(nt).__webglTexture;e.bindTexture(K,_t),p(K),e.unbindTexture()}}}const re=[],O=[];function Ce(A){if(A.samples>0){if(Lt(A)===!1){const b=A.textures,G=A.width,Q=A.height;let nt=r.COLOR_BUFFER_BIT;const K=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=n.get(A),ct=b.length>1;if(ct)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);const Yt=n.get(b[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,G,Q,0,0,G,Q,nt,r.NEAREST),l===!0&&(re.length=0,O.length=0,re.push(r.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(re.push(K),O.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);const Yt=n.get(b[mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Vt(A){return Math.min(i.maxSamples,A.samples)}function Lt(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(A){const b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function de(A,b){const G=A.colorSpace,Q=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==qe&&G!==Zn&&(Zt.getTransfer(G)===ue?(Q!==on||nt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Ut(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=bt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Lt}function Qg(r,t){function e(n,i=Zn){let s;const o=Zt.getTransfer(i);if(n===zn)return r.UNSIGNED_BYTE;if(n===Za)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return r.BYTE;if(n===Uh)return r.SHORT;if(n===Hs)return r.UNSIGNED_SHORT;if(n===$a)return r.INT;if(n===_i)return r.UNSIGNED_INT;if(n===dn)return r.FLOAT;if(n===Ks)return r.HALF_FLOAT;if(n===Oh)return r.ALPHA;if(n===Fh)return r.RGB;if(n===on)return r.RGBA;if(n===Bh)return r.LUMINANCE;if(n===kh)return r.LUMINANCE_ALPHA;if(n===Ki)return r.DEPTH_COMPONENT;if(n===is)return r.DEPTH_STENCIL;if(n===Qa)return r.RED;if(n===tl)return r.RED_INTEGER;if(n===zh)return r.RG;if(n===el)return r.RG_INTEGER;if(n===nl)return r.RGBA_INTEGER;if(n===Dr||n===Ur||n===Nr||n===Or)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===va||n===ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xa||n===va)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ya)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===Sa||n===ba||n===Ta||n===wa||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Ia||n===Da||n===Ua)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ma)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===Na||n===Oa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Fr)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Fa||n===Ba||n===ka)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class t_ extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fe extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e_={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`;class s_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Le,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ni({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r_ extends hs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const _=new s_,g=e.getContextAttributes();let p=null,x=null;const M=[],v=[],L=new ft;let E=null;const w=new Ge;w.viewport=new te;const R=new Ge;R.viewport=new te;const S=[w,R],y=new t_;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let V=M[D];return V===void 0&&(V=new Ro,M[D]=V),V.getTargetRaySpace()},this.getControllerGrip=function(D){let V=M[D];return V===void 0&&(V=new Ro,M[D]=V),V.getGripSpace()},this.getHand=function(D){let V=M[D];return V===void 0&&(V=new Ro,M[D]=V),V.getHandSpace()};function B(D){const V=v.indexOf(D.inputSource);if(V===-1)return;const ot=M[V];ot!==void 0&&(ot.update(D.inputSource,D.frame,c||o),ot.dispatchEvent({type:D.type,data:D.inputSource}))}function I(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",W);for(let D=0;D<M.length;D++){const V=v[D];V!==null&&(v[D]=null,M[D].disconnect(V))}C=null,N=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){s=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",I),i.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,V),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new xi(d.framebufferWidth,d.framebufferHeight,{format:on,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let V=null,ot=null,et=null;g.depth&&(et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=g.stencil?is:Ki,ot=g.stencil?ns:_i);const vt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(vt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new xi(f.textureWidth,f.textureHeight,{format:on,type:zn,depthTexture:new eu(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(D){for(let V=0;V<D.removed.length;V++){const ot=D.removed[V],et=v.indexOf(ot);et>=0&&(v[et]=null,M[et].disconnect(ot))}for(let V=0;V<D.added.length;V++){const ot=D.added[V];let et=v.indexOf(ot);if(et===-1){for(let yt=0;yt<M.length;yt++)if(yt>=v.length){v.push(ot),et=yt;break}else if(v[yt]===null){v[yt]=ot,et=yt;break}if(et===-1)break}const vt=M[et];vt&&vt.connect(ot)}}const X=new P,J=new P;function H(D,V,ot){X.setFromMatrixPosition(V.matrixWorld),J.setFromMatrixPosition(ot.matrixWorld);const et=X.distanceTo(J),vt=V.projectionMatrix.elements,yt=ot.projectionMatrix.elements,bt=vt[14]/(vt[10]-1),Gt=vt[14]/(vt[10]+1),Bt=(vt[9]+1)/vt[5],re=(vt[9]-1)/vt[5],O=(vt[8]-1)/vt[0],Ce=(yt[8]+1)/yt[0],Vt=bt*O,Lt=bt*Ce,Et=et/(-O+Ce),de=Et*-O;if(V.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(de),D.translateZ(Et),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),vt[10]===-1)D.projectionMatrix.copy(V.projectionMatrix),D.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const Ut=bt+Et,A=Gt+Et,b=Vt-de,G=Lt+(et-de),Q=Bt*Gt/A*Ut,nt=re*Gt/A*Ut;D.projectionMatrix.makePerspective(b,G,Q,nt,Ut,A),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function st(D,V){V===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(V.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let V=D.near,ot=D.far;_.texture!==null&&(_.depthNear>0&&(V=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),y.near=R.near=w.near=V,y.far=R.far=w.far=ot,(C!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,N=y.far),w.layers.mask=D.layers.mask|2,R.layers.mask=D.layers.mask|4,y.layers.mask=w.layers.mask|R.layers.mask;const et=D.parent,vt=y.cameras;st(y,et);for(let yt=0;yt<vt.length;yt++)st(vt[yt],et);vt.length===2?H(y,w,R):y.projectionMatrix.copy(w.projectionMatrix),lt(D,y,et)};function lt(D,V,ot){ot===null?D.matrix.copy(V.matrixWorld):(D.matrix.copy(ot.matrixWorld),D.matrix.invert(),D.matrix.multiply(V.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(V.projectionMatrix),D.projectionMatrixInverse.copy(V.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=ss*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(D){l=D,f!==null&&(f.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let pt=null;function Dt(D,V){if(h=V.getViewerPose(c||o),m=V,h!==null){const ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let et=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,et=!0);for(let yt=0;yt<ot.length;yt++){const bt=ot[yt];let Gt=null;if(d!==null)Gt=d.getViewport(bt);else{const re=u.getViewSubImage(f,bt);Gt=re.viewport,yt===0&&(t.setRenderTargetTextures(x,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(x))}let Bt=S[yt];Bt===void 0&&(Bt=new Ge,Bt.layers.enable(yt),Bt.viewport=new te,S[yt]=Bt),Bt.matrix.fromArray(bt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(bt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),yt===0&&(y.matrix.copy(Bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),et===!0&&y.cameras.push(Bt)}const vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")){const yt=u.getDepthInformation(ot[0]);yt&&yt.isValid&&yt.texture&&_.init(t,yt,i.renderState)}}for(let ot=0;ot<M.length;ot++){const et=v[ot],vt=M[ot];et!==null&&vt!==void 0&&vt.update(et,V,c||o)}pt&&pt(D,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),m=null}const Jt=new tu;Jt.setAnimationLoop(Dt),this.setAnimationLoop=function(D){pt=D},this.dispose=function(){}}}const ci=new Ke,o_=new Ft;function a_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,ci.copy(v),ci.x*=-1,ci.y*=-1,ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),g.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(ci)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function l_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=i[x.id];v===void 0&&(m(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",g));const L=M.program;n.updateUBOMapping(x,L);const E=t.render.frame;s[x.id]!==E&&(f(x),s[x.id]=E)}function h(x){const M=u();x.__bindingPointIndex=M;const v=r.createBuffer(),L=x.__size,E=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,L,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=i[x.id],v=x.uniforms,L=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,w=v.length;E<w;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,y=R.length;S<y;S++){const C=R[S];if(d(C,E,S,L)===!0){const N=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let W=0;W<B.length;W++){const X=B[W],J=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,N+I,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(x,M,v,L){const E=x.value,w=M+"_"+v;if(L[w]===void 0)return typeof E=="number"||typeof E=="boolean"?L[w]=E:L[w]=E.clone(),!0;{const R=L[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return L[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(x){const M=x.uniforms;let v=0;const L=16;for(let w=0,R=M.length;w<R;w++){const S=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,C=S.length;y<C;y++){const N=S[y],B=Array.isArray(N.value)?N.value:[N.value];for(let I=0,W=B.length;I<W;I++){const X=B[I],J=_(X),H=v%L,st=H%J.boundary,lt=H+st;v+=st,lt!==0&&L-lt<J.storage&&(v+=L-lt),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=J.storage}}}const E=v%L;return E>0&&(v+=L-E),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class c_{constructor(t={}){const{canvas:e=Zf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=ei,this.toneMappingExposure=1;const v=this;let L=!1,E=0,w=0,R=null,S=-1,y=null;const C=new te,N=new te;let B=null;const I=new wt(0);let W=0,X=e.width,J=e.height,H=1,st=null,lt=null;const pt=new te(0,0,X,J),Dt=new te(0,0,X,J);let Jt=!1;const D=new sl;let V=!1,ot=!1;const et=new Ft,vt=new Ft,yt=new P,bt=new te,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function re(){return R===null?H:1}let O=n;function Ce(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ja}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",j,!1),O===null){const F="webgl2";if(O=Ce(F,T),O===null)throw Ce(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Vt,Lt,Et,de,Ut,A,b,G,Q,nt,K,_t,ct,mt,Yt,rt,Mt,Nt,Ot,gt,Kt,kt,oe,U;function ut(){Vt=new p0(O),Vt.init(),kt=new Qg(O,Vt),Lt=new l0(O,Vt,t,kt),Et=new $g(O,Vt),Lt.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),de=new _0(O),Ut=new Ng,A=new Jg(O,Vt,Et,Ut,Lt,kt,de),b=new h0(v),G=new d0(v),Q=new Td(O),oe=new o0(O,Q),nt=new m0(O,Q,de,oe),K=new v0(O,nt,Q,de),Ot=new x0(O,Lt,A),rt=new c0(Ut),_t=new Ug(v,b,G,Vt,Lt,oe,rt),ct=new a_(v,Ut),mt=new Fg,Yt=new Gg(Vt),Nt=new r0(v,b,G,Et,K,d,l),Mt=new Kg(v,K,Lt),U=new l_(O,de,Lt,Et),gt=new a0(O,Vt,de),Kt=new g0(O,Vt,de),de.programs=_t.programs,v.capabilities=Lt,v.extensions=Vt,v.properties=Ut,v.renderLists=mt,v.shadowMap=Mt,v.state=Et,v.info=de}ut();const Z=new r_(v,O);this.xr=Z,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(X,J,!1))},this.getSize=function(T){return T.set(X,J)},this.setSize=function(T,F,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,J=F,e.width=Math.floor(T*H),e.height=Math.floor(F*H),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(X*H,J*H).floor()},this.setDrawingBufferSize=function(T,F,q){X=T,J=F,H=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,F,q,Y){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,F,q,Y),Et.viewport(C.copy(pt).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Dt)},this.setScissor=function(T,F,q,Y){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,F,q,Y),Et.scissor(N.copy(Dt).multiplyScalar(H).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){Et.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(T=!0,F=!0,q=!0){let Y=0;if(T){let k=!1;if(R!==null){const at=R.texture.format;k=at===nl||at===el||at===tl}if(k){const at=R.texture.type,dt=at===zn||at===_i||at===Hs||at===ns||at===Za||at===Ja,At=Nt.getClearColor(),Rt=Nt.getClearAlpha(),Ht=At.r,Wt=At.g,Ct=At.b;dt?(m[0]=Ht,m[1]=Wt,m[2]=Ct,m[3]=Rt,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=Ht,_[1]=Wt,_[2]=Ct,_[3]=Rt,O.clearBufferiv(O.COLOR,0,_))}else Y|=O.COLOR_BUFFER_BIT}F&&(Y|=O.DEPTH_BUFFER_BIT),q&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",j,!1),mt.dispose(),Yt.dispose(),Ut.dispose(),b.dispose(),G.dispose(),K.dispose(),oe.dispose(),U.dispose(),_t.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Se),Z.removeEventListener("sessionend",Ue),ii.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const T=de.autoReset,F=Mt.enabled,q=Mt.autoUpdate,Y=Mt.needsUpdate,k=Mt.type;ut(),de.autoReset=T,Mt.enabled=F,Mt.autoUpdate=q,Mt.needsUpdate=Y,Mt.type=k}function j(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){const F=T.target;F.removeEventListener("dispose",it),xt(F)}function xt(T){Tt(T),Ut.remove(T)}function Tt(T){const F=Ut.get(T).programs;F!==void 0&&(F.forEach(function(q){_t.releaseProgram(q)}),T.isShaderMaterial&&_t.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,Y,k,at){F===null&&(F=Gt);const dt=k.isMesh&&k.matrixWorld.determinant()<0,At=Hu(T,F,q,Y,k);Et.setMaterial(Y,dt);let Rt=q.index,Ht=1;if(Y.wireframe===!0){if(Rt=nt.getWireframeAttribute(q),Rt===void 0)return;Ht=2}const Wt=q.drawRange,Ct=q.attributes.position;let Qt=Wt.start*Ht,xe=(Wt.start+Wt.count)*Ht;at!==null&&(Qt=Math.max(Qt,at.start*Ht),xe=Math.min(xe,(at.start+at.count)*Ht)),Rt!==null?(Qt=Math.max(Qt,0),xe=Math.min(xe,Rt.count)):Ct!=null&&(Qt=Math.max(Qt,0),xe=Math.min(xe,Ct.count));const ye=xe-Qt;if(ye<0||ye===1/0)return;oe.setup(k,Y,At,q,Rt);let Ye,ne=gt;if(Rt!==null&&(Ye=Q.get(Rt),ne=Kt,ne.setIndex(Ye)),k.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*re()),ne.setMode(O.LINES)):ne.setMode(O.TRIANGLES);else if(k.isLine){let It=Y.linewidth;It===void 0&&(It=1),Et.setLineWidth(It*re()),k.isLineSegments?ne.setMode(O.LINES):k.isLineLoop?ne.setMode(O.LINE_LOOP):ne.setMode(O.LINE_STRIP)}else k.isPoints?ne.setMode(O.POINTS):k.isSprite&&ne.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ne.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const It=k._multiDrawStarts,wn=k._multiDrawCounts,ie=k._multiDrawCount,an=Rt?Q.get(Rt).bytesPerElement:1,yi=Ut.get(Y).currentProgram.getUniforms();for(let je=0;je<ie;je++)yi.setValue(O,"_gl_DrawID",je),ne.render(It[je]/an,wn[je])}else if(k.isInstancedMesh)ne.renderInstances(Qt,ye,k.count);else if(q.isInstancedBufferGeometry){const It=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,wn=Math.min(q.instanceCount,It);ne.renderInstances(Qt,ye,wn)}else ne.render(Qt,ye)};function Pt(T,F,q){T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Zs(T,F,q),T.side=kn,T.needsUpdate=!0,Zs(T,F,q),T.side=Oe):Zs(T,F,q)}this.compile=function(T,F,q=null){q===null&&(q=T),p=Yt.get(q),p.init(F),M.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const at=k.material;if(at)if(Array.isArray(at))for(let dt=0;dt<at.length;dt++){const At=at[dt];Pt(At,q,k),Y.add(At)}else Pt(at,q,k),Y.add(at)}),M.pop(),p=null,Y},this.compileAsync=function(T,F,q=null){const Y=this.compile(T,F,q);return new Promise(k=>{function at(){if(Y.forEach(function(dt){Ut.get(dt).currentProgram.isReady()&&Y.delete(dt)}),Y.size===0){k(T);return}setTimeout(at,10)}Vt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let _e=null;function ae(T){_e&&_e(T)}function Se(){ii.stop()}function Ue(){ii.start()}const ii=new tu;ii.setAnimationLoop(ae),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(T){_e=T,Z.setAnimationLoop(T),T===null?ii.stop():ii.start()},Z.addEventListener("sessionstart",Se),Z.addEventListener("sessionend",Ue),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,F,R),p=Yt.get(T,M.length),p.init(F),M.push(p),vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),D.setFromProjectionMatrix(vt),ot=this.localClippingEnabled,V=rt.init(this.clippingPlanes,ot),g=mt.get(T,x.length),g.init(),x.push(g),Z.enabled===!0&&Z.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&Qr(at,F,-1/0,v.sortObjects)}Qr(T,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(st,lt),Bt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Bt&&Nt.addToRenderList(g,T),this.info.render.frame++,V===!0&&rt.beginShadows();const q=p.state.shadowsArray;Mt.render(q,T,F),V===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const at=F.cameras;if(k.length>0)for(let dt=0,At=at.length;dt<At;dt++){const Rt=at[dt];Al(Y,k,T,Rt)}Bt&&Nt.render(T);for(let dt=0,At=at.length;dt<At;dt++){const Rt=at[dt];El(g,T,Rt,Rt.viewport)}}else k.length>0&&Al(Y,k,T,F),Bt&&Nt.render(T),El(g,T,F);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,F),oe.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],V===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Qr(T,F,q,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||D.intersectsSprite(T)){Y&&bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);const dt=K.update(T),At=T.material;At.visible&&g.push(T,dt,At,q,bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||D.intersectsObject(T))){const dt=K.update(T),At=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),bt.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),bt.copy(dt.boundingSphere.center)),bt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(At)){const Rt=dt.groups;for(let Ht=0,Wt=Rt.length;Ht<Wt;Ht++){const Ct=Rt[Ht],Qt=At[Ct.materialIndex];Qt&&Qt.visible&&g.push(T,dt,Qt,q,bt.z,Ct)}}else At.visible&&g.push(T,dt,At,q,bt.z,null)}}const at=T.children;for(let dt=0,At=at.length;dt<At;dt++)Qr(at[dt],F,q,Y)}function El(T,F,q,Y){const k=T.opaque,at=T.transmissive,dt=T.transparent;p.setupLightsView(q),V===!0&&rt.setGlobalState(v.clippingPlanes,q),Y&&Et.viewport(C.copy(Y)),k.length>0&&$s(k,F,q),at.length>0&&$s(at,F,q),dt.length>0&&$s(dt,F,q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Al(T,F,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new xi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ks:zn,minFilter:Nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const at=p.state.transmissionRenderTarget[Y.id],dt=Y.viewport||C;at.setSize(dt.z,dt.w);const At=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(I),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Bt&&Nt.render(q);const Rt=v.toneMapping;v.toneMapping=ei;const Ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),V===!0&&rt.setGlobalState(v.clippingPlanes,Y),$s(T,q,Y),A.updateMultisampleRenderTarget(at),A.updateRenderTargetMipmap(at),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ct=0,Qt=F.length;Ct<Qt;Ct++){const xe=F[Ct],ye=xe.object,Ye=xe.geometry,ne=xe.material,It=xe.group;if(ne.side===Oe&&ye.layers.test(Y.layers)){const wn=ne.side;ne.side=We,ne.needsUpdate=!0,Rl(ye,q,Y,Ye,ne,It),ne.side=wn,ne.needsUpdate=!0,Wt=!0}}Wt===!0&&(A.updateMultisampleRenderTarget(at),A.updateRenderTargetMipmap(at))}v.setRenderTarget(At),v.setClearColor(I,W),Ht!==void 0&&(Y.viewport=Ht),v.toneMapping=Rt}function $s(T,F,q){const Y=F.isScene===!0?F.overrideMaterial:null;for(let k=0,at=T.length;k<at;k++){const dt=T[k],At=dt.object,Rt=dt.geometry,Ht=Y===null?dt.material:Y,Wt=dt.group;At.layers.test(q.layers)&&Rl(At,F,q,Rt,Ht,Wt)}}function Rl(T,F,q,Y,k,at){T.onBeforeRender(v,F,q,Y,k,at),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,F,q,Y,T,at),k.transparent===!0&&k.side===Oe&&k.forceSinglePass===!1?(k.side=We,k.needsUpdate=!0,v.renderBufferDirect(q,F,Y,k,T,at),k.side=kn,k.needsUpdate=!0,v.renderBufferDirect(q,F,Y,k,T,at),k.side=Oe):v.renderBufferDirect(q,F,Y,k,T,at),T.onAfterRender(v,F,q,Y,k,at)}function Zs(T,F,q){F.isScene!==!0&&(F=Gt);const Y=Ut.get(T),k=p.state.lights,at=p.state.shadowsArray,dt=k.state.version,At=_t.getParameters(T,k.state,at,F,q),Rt=_t.getProgramCacheKey(At);let Ht=Y.programs;Y.environment=T.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",it),Ht=new Map,Y.programs=Ht);let Wt=Ht.get(Rt);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===dt)return Pl(T,At),Wt}else At.uniforms=_t.getUniforms(T),T.onBeforeCompile(At,v),Wt=_t.acquireProgram(At,Rt),Ht.set(Rt,Wt),Y.uniforms=At.uniforms;const Ct=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),Pl(T,At),Y.needsLights=Gu(T),Y.lightsStateVersion=dt,Y.needsLights&&(Ct.ambientLightColor.value=k.state.ambient,Ct.lightProbe.value=k.state.probe,Ct.directionalLights.value=k.state.directional,Ct.directionalLightShadows.value=k.state.directionalShadow,Ct.spotLights.value=k.state.spot,Ct.spotLightShadows.value=k.state.spotShadow,Ct.rectAreaLights.value=k.state.rectArea,Ct.ltc_1.value=k.state.rectAreaLTC1,Ct.ltc_2.value=k.state.rectAreaLTC2,Ct.pointLights.value=k.state.point,Ct.pointLightShadows.value=k.state.pointShadow,Ct.hemisphereLights.value=k.state.hemi,Ct.directionalShadowMap.value=k.state.directionalShadowMap,Ct.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ct.spotShadowMap.value=k.state.spotShadowMap,Ct.spotLightMatrix.value=k.state.spotLightMatrix,Ct.spotLightMap.value=k.state.spotLightMap,Ct.pointShadowMap.value=k.state.pointShadowMap,Ct.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function Cl(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Pl(T,F){const q=Ut.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Hu(T,F,q,Y,k){F.isScene!==!0&&(F=Gt),A.resetTextureUnits();const at=F.fog,dt=Y.isMeshStandardMaterial?F.environment:null,At=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qe,Rt=(Y.isMeshStandardMaterial?G:b).get(Y.envMap||dt),Ht=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Wt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ct=!!q.morphAttributes.position,Qt=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color;let ye=ei;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=v.toneMapping);const Ye=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ne=Ye!==void 0?Ye.length:0,It=Ut.get(Y),wn=p.state.lights;if(V===!0&&(ot===!0||T!==y)){const tn=T===y&&Y.id===S;rt.setState(Y,T,tn)}let ie=!1;Y.version===It.__version?(It.needsLights&&It.lightsStateVersion!==wn.state.version||It.outputColorSpace!==At||k.isBatchedMesh&&It.batching===!1||!k.isBatchedMesh&&It.batching===!0||k.isBatchedMesh&&It.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&It.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&It.instancing===!1||!k.isInstancedMesh&&It.instancing===!0||k.isSkinnedMesh&&It.skinning===!1||!k.isSkinnedMesh&&It.skinning===!0||k.isInstancedMesh&&It.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&It.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&It.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&It.instancingMorph===!1&&k.morphTexture!==null||It.envMap!==Rt||Y.fog===!0&&It.fog!==at||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==rt.numPlanes||It.numIntersection!==rt.numIntersection)||It.vertexAlphas!==Ht||It.vertexTangents!==Wt||It.morphTargets!==Ct||It.morphNormals!==Qt||It.morphColors!==xe||It.toneMapping!==ye||It.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,It.__version=Y.version);let an=It.currentProgram;ie===!0&&(an=Zs(Y,F,k));let yi=!1,je=!1,gs=!1;const Me=an.getUniforms(),_n=It.uniforms;if(Et.useProgram(an.program)&&(yi=!0,je=!0,gs=!0),Y.id!==S&&(S=Y.id,je=!0),yi||y!==T){Et.buffers.depth.getReversed()?(et.copy(T.projectionMatrix),Qf(et),td(et),Me.setValue(O,"projectionMatrix",et)):Me.setValue(O,"projectionMatrix",T.projectionMatrix),Me.setValue(O,"viewMatrix",T.matrixWorldInverse);const Hn=Me.map.cameraPosition;Hn!==void 0&&Hn.setValue(O,yt.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,je=!0,gs=!0)}if(k.isSkinnedMesh){Me.setOptional(O,k,"bindMatrix"),Me.setOptional(O,k,"bindMatrixInverse");const tn=k.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Me.setValue(O,"boneTexture",tn.boneTexture,A))}k.isBatchedMesh&&(Me.setOptional(O,k,"batchingTexture"),Me.setValue(O,"batchingTexture",k._matricesTexture,A),Me.setOptional(O,k,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",k._indirectTexture,A),Me.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",k._colorsTexture,A));const _s=q.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Ot.update(k,q,an),(je||It.receiveShadow!==k.receiveShadow)&&(It.receiveShadow=k.receiveShadow,Me.setValue(O,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(_n.envMap.value=Rt,_n.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(_n.envMapIntensity.value=F.environmentIntensity),je&&(Me.setValue(O,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&Vu(_n,gs),at&&Y.fog===!0&&ct.refreshFogUniforms(_n,at),ct.refreshMaterialUniforms(_n,Y,H,J,p.state.transmissionRenderTarget[T.id]),Br.upload(O,Cl(It),_n,A)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Br.upload(O,Cl(It),_n,A),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(O,"center",k.center),Me.setValue(O,"modelViewMatrix",k.modelViewMatrix),Me.setValue(O,"normalMatrix",k.normalMatrix),Me.setValue(O,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const tn=Y.uniformsGroups;for(let Hn=0,Vn=tn.length;Hn<Vn;Hn++){const Ll=tn[Hn];U.update(Ll,an),U.bind(Ll,an)}}return an}function Vu(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Gu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,q){Ut.get(T.texture).__webglTexture=F,Ut.get(T.depthTexture).__webglTexture=q;const Y=Ut.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const q=Ut.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){R=T,E=F,w=q;let Y=!0,k=null,at=!1,dt=!1;if(T){const Rt=Ut.get(T);if(Rt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(Rt.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Rt.__hasExternalTextures)A.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ct=T.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&Ut.has(Ct)&&(T.width!==Ct.image.width||T.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}const Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(dt=!0);const Wt=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?k=Wt[F][q]:k=Wt[F],at=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?k=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?k=Wt[q]:k=Wt,C.copy(T.viewport),N.copy(T.scissor),B=T.scissorTest}else C.copy(pt).multiplyScalar(H).floor(),N.copy(Dt).multiplyScalar(H).floor(),B=Jt;if(Et.bindFramebuffer(O.FRAMEBUFFER,k)&&Y&&Et.drawBuffers(T,k),Et.viewport(C),Et.scissor(N),Et.setScissorTest(B),at){const Rt=Ut.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,q)}else if(dt){const Rt=Ut.get(T.texture),Ht=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.__webglTexture,q||0,Ht)}S=-1},this.readRenderTargetPixels=function(T,F,q,Y,k,at,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(At=At[dt]),At){Et.bindFramebuffer(O.FRAMEBUFFER,At);try{const Rt=T.texture,Ht=Rt.format,Wt=Rt.type;if(!Lt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&q>=0&&q<=T.height-k&&O.readPixels(F,q,Y,k,kt.convert(Ht),kt.convert(Wt),at)}finally{const Rt=R!==null?Ut.get(R).__webglFramebuffer:null;Et.bindFramebuffer(O.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,Y,k,at,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(At=At[dt]),At){const Rt=T.texture,Ht=Rt.format,Wt=Rt.type;if(!Lt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-Y&&q>=0&&q<=T.height-k){Et.bindFramebuffer(O.FRAMEBUFFER,At);const Ct=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ct),O.bufferData(O.PIXEL_PACK_BUFFER,at.byteLength,O.STREAM_READ),O.readPixels(F,q,Y,k,kt.convert(Ht),kt.convert(Wt),0);const Qt=R!==null?Ut.get(R).__webglFramebuffer:null;Et.bindFramebuffer(O.FRAMEBUFFER,Qt);const xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Jf(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ct),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,at),O.deleteBuffer(Ct),O.deleteSync(xe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,q=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-q),k=Math.floor(T.image.width*Y),at=Math.floor(T.image.height*Y),dt=F!==null?F.x:0,At=F!==null?F.y:0;A.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,dt,At,k,at),Et.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,Y=null,k=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],F=arguments[2],k=arguments[3]||0,q=null);let at,dt,At,Rt,Ht,Wt,Ct,Qt,xe;const ye=T.isCompressedTexture?T.mipmaps[k]:T.image;q!==null?(at=q.max.x-q.min.x,dt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,Ht=q.min.y,Wt=q.isBox3?q.min.z:0):(at=ye.width,dt=ye.height,At=ye.depth||1,Rt=0,Ht=0,Wt=0),Y!==null?(Ct=Y.x,Qt=Y.y,xe=Y.z):(Ct=0,Qt=0,xe=0);const Ye=kt.convert(F.format),ne=kt.convert(F.type);let It;F.isData3DTexture?(A.setTexture3D(F,0),It=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),It=O.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),It=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const wn=O.getParameter(O.UNPACK_ROW_LENGTH),ie=O.getParameter(O.UNPACK_IMAGE_HEIGHT),an=O.getParameter(O.UNPACK_SKIP_PIXELS),yi=O.getParameter(O.UNPACK_SKIP_ROWS),je=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Rt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt);const gs=T.isDataArrayTexture||T.isData3DTexture,Me=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const _n=Ut.get(T),_s=Ut.get(F),tn=Ut.get(_n.__renderTarget),Hn=Ut.get(_s.__renderTarget);Et.bindFramebuffer(O.READ_FRAMEBUFFER,tn.__webglFramebuffer),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Vn=0;Vn<At;Vn++)gs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(T).__webglTexture,k,Wt+Vn),T.isDepthTexture?(Me&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,k,xe+Vn),O.blitFramebuffer(Rt,Ht,at,dt,Ct,Qt,at,dt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Me?O.copyTexSubImage3D(It,k,Ct,Qt,xe+Vn,Rt,Ht,at,dt):O.copyTexSubImage2D(It,k,Ct,Qt,xe+Vn,Rt,Ht,at,dt);Et.bindFramebuffer(O.READ_FRAMEBUFFER,null),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Me?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(It,k,Ct,Qt,xe,at,dt,At,Ye,ne,ye.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(It,k,Ct,Qt,xe,at,dt,At,Ye,ye.data):O.texSubImage3D(It,k,Ct,Qt,xe,at,dt,At,Ye,ne,ye):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,k,Ct,Qt,at,dt,Ye,ne,ye.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,k,Ct,Qt,ye.width,ye.height,Ye,ye.data):O.texSubImage2D(O.TEXTURE_2D,k,Ct,Qt,at,dt,Ye,ne,ye);O.pixelStorei(O.UNPACK_ROW_LENGTH,wn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),O.pixelStorei(O.UNPACK_SKIP_PIXELS,an),O.pixelStorei(O.UNPACK_SKIP_ROWS,yi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,je),k===0&&F.generateMipmaps&&O.generateMipmap(It),Et.unbindTexture()},this.copyTextureToTexture3D=function(T,F,q=null,Y=null,k=0){return T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],F=arguments[3],k=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,q,Y,k)},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,Et.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class al{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new al(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class h_ extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ou{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hr,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new P;class Xs{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ll extends Qe{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ni;const Ss=new P,Oi=new P,Fi=new P,Bi=new ft,bs=new ft,au=new Ft,xr=new P,Ts=new P,vr=new P,Dc=new ft,Co=new ft,Uc=new ft;class lu extends ve{constructor(t=new ll){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ou(e,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new Xs(n,3,0,!1)),Ni.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=Ni,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;yr(xr.set(-.5,-.5,0),Fi,o,Oi,i,s),yr(Ts.set(.5,-.5,0),Fi,o,Oi,i,s),yr(vr.set(.5,.5,0),Fi,o,Oi,i,s),Dc.set(0,0),Co.set(1,0),Uc.set(1,1);let a=t.ray.intersectTriangle(xr,Ts,vr,!1,Ss);if(a===null&&(yr(Ts.set(-.5,.5,0),Fi,o,Oi,i,s),Co.set(0,1),a=t.ray.intersectTriangle(xr,vr,Ts,!1,Ss),a===null))return;const l=t.ray.origin.distanceTo(Ss);l<t.near||l>t.far||e.push({distance:l,point:Ss.clone(),uv:rn.getInterpolation(Ss,xr,Ts,vr,Dc,Co,Uc,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function yr(r,t,e,n,i,s){Bi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(bs.x=s*Bi.x-i*Bi.y,bs.y=i*Bi.x+s*Bi.y):bs.copy(Bi),r.copy(t),r.x+=bs.x,r.y+=bs.y,r.applyMatrix4(au)}const Nc=new P,Oc=new te,Fc=new te,u_=new P,Bc=new Ft,Mr=new P,Po=new yn,kc=new Ft,Lo=new $r;class f_ extends St{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nl,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mr),this.boundingBox.expandByPoint(Mr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mr),this.boundingSphere.expandByPoint(Mr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),t.ray.intersectsSphere(Po)!==!1&&(kc.copy(i).invert(),Lo.copy(t.ray).applyMatrix4(kc),!(this.boundingBox!==null&&Lo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Lo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new te,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Oc.fromBufferAttribute(i.attributes.skinIndex,t),Fc.fromBufferAttribute(i.attributes.skinWeight,t),Nc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Fc.getComponent(s);if(o!==0){const a=Oc.getComponent(s);Bc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(u_.copy(Nc).applyMatrix4(Bc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class cu extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hu extends Le{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Xe,h=Xe,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zc=new Ft,d_=new Ft;class cl{constructor(t=[],e=[]){this.uuid=pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:d_;zc.multiplyMatrices(a,e[s]),zc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new cl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new hu(e,t,t,on,dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new cu),this.bones.push(o),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ga extends be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ki=new Ft,Hc=new Ft,Sr=[],Vc=new mn,p_=new Ft,ws=new St,Es=new yn;class Us extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,p_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ki),Vc.copy(t.boundingBox).applyMatrix4(ki),this.boundingBox.union(Vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ki),Es.copy(t.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ki),Hc.multiplyMatrices(n,ki),ws.matrixWorld=Hc,ws.raycast(t,Sr);for(let o=0,a=Sr.length;o<a;o++){const l=Sr[o];l.instanceId=s,l.object=this,e.push(l)}Sr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(i*this.count),i,this.count,Qa,dn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class uu extends Qe{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new P,Xr=new P,Gc=new Ft,As=new $r,br=new yn,Io=new P,Wc=new P;class hl extends ve{constructor(t=new ge,e=new uu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Wr.fromBufferAttribute(e,i-1),Xr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=s,t.ray.intersectsSphere(br)===!1)return;Gc.copy(i).invert(),As.copy(t.ray).applyMatrix4(Gc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=h.getX(_),x=h.getX(_+1),M=Tr(this,t,As,l,p,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(d),p=Tr(this,t,As,l,_,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=Tr(this,t,As,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Tr(this,t,As,l,m-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Tr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Wr.fromBufferAttribute(o,i),Xr.fromBufferAttribute(o,s),e.distanceSqToSegment(Wr,Xr,Io,Wc)>n)return;Io.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Io);if(!(l<t.near||l>t.far))return{distance:l,point:Wc.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Xc=new P,qc=new P;class m_ extends hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Xc.fromBufferAttribute(e,i),qc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xc.distanceTo(qc);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class g_ extends hl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ul extends Qe{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yc=new Ft,Wa=new $r,wr=new yn,Er=new P;class fu extends ve{constructor(t=new ge,e=new ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=s,t.ray.intersectsSphere(wr)===!1)return;Yc.copy(i).invert(),Wa.copy(t.ray).applyMatrix4(Yc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);Er.fromBufferAttribute(u,g),Kc(Er,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Er.fromBufferAttribute(u,m),Kc(Er,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Kc(r,t,e,n,i,s,o){const a=Wa.distanceSqToPoint(r);if(a<e){const l=new P;Wa.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class fs extends Le{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ft:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],s=[],o=[],a=new P,l=new Ft;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Pe(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Pe(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fl extends Mn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class __ extends fl{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function dl(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Ar=new P,Do=new dl,Uo=new dl,No=new dl;class x_ extends Mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ar.subVectors(i[0],i[1]).add(i[0]),c=Ar);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ar.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Do.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),Uo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),No.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),No.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Do.calc(l),Uo.calc(l),No.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jc(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function v_(r,t){const e=1-r;return e*e*t}function y_(r,t){return 2*(1-r)*r*t}function M_(r,t){return r*r*t}function Bs(r,t,e,n){return v_(r,t)+y_(r,e)+M_(r,n)}function S_(r,t){const e=1-r;return e*e*e*t}function b_(r,t){const e=1-r;return 3*e*e*r*t}function T_(r,t){return 3*(1-r)*r*r*t}function w_(r,t){return r*r*r*t}function ks(r,t,e,n,i){return S_(r,t)+b_(r,e)+T_(r,n)+w_(r,i)}class du extends Mn{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ks(t,i.x,s.x,o.x,a.x),ks(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class E_ extends Mn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ks(t,i.x,s.x,o.x,a.x),ks(t,i.y,s.y,o.y,a.y),ks(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pu extends Mn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A_ extends Mn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Mn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Bs(t,i.x,s.x,o.x),Bs(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class R_ extends Mn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Bs(t,i.x,s.x,o.x),Bs(t,i.y,s.y,o.y),Bs(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(jc(a,l.x,c.x,h.x,u.x),jc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var $c=Object.freeze({__proto__:null,ArcCurve:__,CatmullRomCurve3:x_,CubicBezierCurve:du,CubicBezierCurve3:E_,EllipseCurve:fl,LineCurve:pu,LineCurve3:A_,QuadraticBezierCurve:mu,QuadraticBezierCurve3:R_,SplineCurve:gu});class C_ extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new $c[i.type]().fromJSON(i))}return this}}class P_ extends C_{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pu(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new mu(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new du(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new fl(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pl extends ge{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Pe(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new ft,d=new P,m=new P,_=new P;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){const M=n+x*h*i,v=Math.sin(M),L=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*L,o.push(u.x,u.y,u.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);const w=l[3*E+0]*v,R=l[3*E+1],S=l[3*E+0]*L;c.push(w,R,S)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,L=v,E=v+t.length,w=v+t.length+1,R=v+1;s.push(L,E,R),s.push(w,R,E)}this.setIndex(s),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.points,t.segments,t.phiStart,t.phiLength)}}class $i extends pl{constructor(t=1,e=1,n=4,i=8){const s=new P_;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new $i(t.radius,t.length,t.capSegments,t.radialSegments)}}class ml extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new P,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Un extends ge{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function x(){const v=new P,L=new P;let E=0;const w=(e-t)/n;for(let R=0;R<=s;R++){const S=[],y=R/s,C=y*(e-t)+t;for(let N=0;N<=i;N++){const B=N/i,I=B*l+a,W=Math.sin(I),X=Math.cos(I);L.x=C*W,L.y=-y*n+g,L.z=C*X,u.push(L.x,L.y,L.z),v.set(W,w,X).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-y),S.push(m++)}_.push(S)}for(let R=0;R<i;R++)for(let S=0;S<s;S++){const y=_[S][R],C=_[S+1][R],N=_[S+1][R+1],B=_[S][R+1];(t>0||S!==0)&&(h.push(y,C,B),E+=3),(e>0||S!==s-1)&&(h.push(C,N,B),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){const L=m,E=new ft,w=new P;let R=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const C=m;for(let N=0;N<=i;N++){const I=N/i*l+a,W=Math.cos(I),X=Math.sin(I);w.x=S*X,w.y=g*y,w.z=S*W,u.push(w.x,w.y,w.z),f.push(0,y,0),E.x=W*.5+.5,E.y=X*.5*y+.5,d.push(E.x,E.y),m++}for(let N=0;N<i;N++){const B=L+N,I=C+N;v===!0?h.push(I,I+1,B):h.push(I+1,I,B),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qs extends ge{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new P,m=new ft;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const x=p+g,M=x,v=x+n+1,L=x+n+2,E=x+1;a.push(M,v,E),a.push(v,L,E)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ee extends ge{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){const E=L/e;u.x=-t*Math.cos(i+E*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+E*s)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(E+v,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],v=h[p][x],L=h[p+1][x],E=h[p+1][x+1];(p!==0||o>0)&&d.push(M,v,E),(p!==n-1||l<Math.PI)&&d.push(v,L,E)}this.setIndex(d),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fe extends ge{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const _=m/i*s,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const _=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ae extends Qe{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gn extends Ae{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _u extends Qe{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rr extends Qe{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Cr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function L_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function I_(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Zc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function xu(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class js{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class D_ extends js{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:s=t,a=2*e-n;break;case Bl:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:o=t,l=2*n-e;break;case Bl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*_+.5*m,v=d*g-d*_;for(let L=0;L!==a;++L)s[L]=p*o[h+L]+x*o[c+L]+M*o[l+L]+v*o[u+L];return s}}class U_ extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class N_ extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Sn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new N_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new U_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new D_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case Gs:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&L_(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===to,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Gs;class ds extends Sn{constructor(t,e,n){super(t,e,n)}}ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Vs;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;class vu extends Sn{}vu.prototype.ValueTypeName="color";class os extends Sn{}os.prototype.ValueTypeName="number";class O_ extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(s,0,o,c-a,o,c,l);return s}}class as extends Sn{InterpolantFactoryMethodLinear(t){return new O_(this.times,this.values,this.getValueSize(),t)}}as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;class ps extends Sn{constructor(t,e,n){super(t,e,n)}}ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Vs;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;class ls extends Sn{}ls.prototype.ValueTypeName="vector";class F_{constructor(t="",e=-1,n=[],i=bf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=pn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(k_(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Sn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=I_(l);l=Zc(l,1,h),c=Zc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new os(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,_){if(d.length!==0){const g=[],p=[];xu(d,g,p,m),g.length!==0&&_.push(new u(f,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){const M=f[m];g.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new os(".morphTargetInfluence["+_+"]",g,p))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(ls,d+".position",f,"pos",i),n(as,d+".quaternion",f,"rot",i),n(ls,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function B_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return vu;case"quaternion":return as;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function k_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=B_(r.type);if(r.times===void 0){const e=[],n=[];xu(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Qn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class z_{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const H_=new z_;class ms{constructor(t){this.manager=t!==void 0?t:H_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ln={};class V_ extends Error{constructor(t,e){super(t),this.response=e}}class yu extends ms{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Qn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Ln[t]!==void 0){Ln[t].push({onLoad:e,onProgress:n,onError:i});return}Ln[t]=[],Ln[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ln[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:v})=>{if(M)p.close();else{_+=v.byteLength;const L=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let E=0,w=h.length;E<w;E++){const R=h[E];R.onProgress&&R.onProgress(L)}p.enqueue(v),x()}},M=>{p.error(M)})}}});return new Response(g)}else throw new V_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Qn.add(t,c);const h=Ln[t];delete Ln[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Ln[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ln[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class G_ extends ms{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Qn.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Ws("img");function l(){h(),Qn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class W_ extends ms{constructor(t){super(t)}load(t,e,n,i){const s=new Le,o=new G_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Jr extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X_ extends Jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oo=new Ft,Jc=new P,Qc=new P;class gl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jc),Qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qc),e.updateMatrixWorld(),Oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class q_ extends gl{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ss*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Y_ extends Jr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new q_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const th=new Ft,Rs=new P,Fo=new P;class K_ extends gl{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rs),Fo.copy(n.position),Fo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fo),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th)}}class Mu extends Jr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new K_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class j_ extends gl{constructor(){super(new rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kr extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new j_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class $_ extends ms{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Qn.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Qn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Qn.add(t,l),s.manager.itemStart(t)}}const _l="\\[\\]\\.:\\/",Z_=new RegExp("["+_l+"]","g"),xl="[^"+_l+"]",J_="[^"+_l.replace("\\.","")+"]",Q_=/((?:WC+[\/:])*)/.source.replace("WC",xl),tx=/(WCOD+)?/.source.replace("WCOD",J_),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),ix=new RegExp("^"+Q_+tx+ex+nx+"$"),sx=["material","materials","bones","map"];class rx{constructor(t,e,n){const i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class he{constructor(t,e,n){this.path=e,this.parsedPath=n||he.parseTrackName(e),this.node=he.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new he.Composite(t,e,n):new he(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z_,"")}static parseTrackName(t){const e=ix.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);sx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=he.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}he.Composite=rx;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);const $={halfX:14,halfZ:7.5,floorHalfX:16.8,floorHalfZ:10.3,rimX:12.65,rimY:3.05,rimRadius:.33,rimTube:.035,backboardX:13.22,backboardHalfW:.92,backboardBottom:2.9,backboardTop:4,threeRadius:6.75,threeCornerZ:6.6,keyLength:5.8,keyHalfW:2.45,freeThrowR:1.8,centerCircleR:1.9,quarterSeconds:40,overtimeSeconds:20,shotClock:14,quarters:4,deadBallSeconds:.9,breakSeconds:1.5,playerMaxX:12.2,playerMaxZ:7};$.threeCornerX=Math.sqrt($.threeRadius*$.threeRadius-$.threeCornerZ*$.threeCornerZ);const nn={BOS:{id:"BOS",abbr:"PNE",city:"NORTHBAY",name:"PINES",attack:1,color:1018447,colorDark:678966,jersey:1015625,shorts:748092,trim:16777215,accent:3800970,trail:5111706,scoreBg:"#b21f2d",scoreBg2:"#6d0f18"},HOU:{id:"HOU",abbr:"FOX",city:"REDCLIFF",name:"FOXES",attack:-1,color:13775410,colorDark:9182236,jersey:13185072,shorts:10362912,trim:16765773,accent:16762173,trail:16742972,scoreBg:"#1f6fd0",scoreBg2:"#0b3a86"}},ox={BOS:[{number:11,skin:8014379,hair:1314830,hairStyle:"afro",height:1,accessory:null},{number:4,skin:14197626,hair:3875862,hairStyle:"short",height:.97,accessory:null},{number:9,skin:11037508,hair:1709074,hairStyle:"short",height:1.03,accessory:"headband"}],HOU:[{number:21,skin:14725258,hair:6964004,hairStyle:"short",height:.98,accessory:null},{number:3,skin:6240802,hair:986122,hairStyle:"bald",height:1.03,accessory:"headband"},{number:17,skin:12024398,hair:1183501,hairStyle:"afro",height:1,accessory:null}]},Bo={easy:{label:"简单",aiSpeed:4.35,aiShot:-.13,aiSteal:.09,aiReact:1.15,userBonus:.07,aiDunk:.72,shootProb:.4,aiCharge:"wild"},normal:{label:"普通",aiSpeed:4.9,aiShot:0,aiSteal:.16,aiReact:.8,userBonus:0,aiDunk:.86,shootProb:.52,aiCharge:"neutral"},hard:{label:"困难",aiSpeed:5.35,aiShot:.06,aiSteal:.24,aiReact:.58,userBonus:-.03,aiDunk:.93,shootProb:.64,aiCharge:"green"}},pe={chargeTime:.62,sweetMin:.55,sweetMax:.9,humanChargeTarget:1.07,sweetBonus:.16,fullPenalty:.16,hotWindowPad:.035,hotAIShot:.05,hotCap:.9,dunkBase:.55,dunkDefense:.3,dunkMin:.25,dunkMax:.75,dunkPowerThreshold:.32,closeBonus:2,stealPlayer:.52,stealAICoefBos:.45},cs={gravity:20,ballRadius:.13,runSpeed:5.25,sprintSpeed:7.35,sweetMin:.55,sweetMax:.9};function bn(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function Tn(r,{srgb:t=!0,aniso:e=8}={}){const n=new fs(r);return t&&(n.colorSpace=Te),n.anisotropy=e,n.needsUpdate=!0,n}function eh(r=2048){const t=$.floorHalfX,e=$.floorHalfZ,n=r,i=Math.round(n*(2*e)/(2*t)),[s,o]=bn(n,i),a=n/(2*t),l=i/(2*e),c=I=>(I+t)*a,h=I=>(I+e)*l,u=a,f=o.createLinearGradient(0,0,0,i);f.addColorStop(0,"#0b4f34"),f.addColorStop(.5,"#0f5f3f"),f.addColorStop(1,"#0c5739"),o.fillStyle=f,o.fillRect(0,0,n,i);for(let I=0;I<120;I++)o.fillStyle=`rgba(${I%2?"255,255,255":"0,0,0"},${.012+Math.random()*.016})`,o.fillRect(0,Math.random()*i,n,2+Math.random()*5);const d=c(-14),m=c($.halfX),_=h(-7.5),g=h($.halfZ);o.save(),o.beginPath(),o.rect(d,_,m-d,g-_),o.clip();const p=o.createLinearGradient(0,_,0,g);p.addColorStop(0,"#b57c48"),p.addColorStop(.5,"#c08a55"),p.addColorStop(1,"#b27844"),o.fillStyle=p,o.fillRect(d,_,m-d,g-_);const x=.22*u,M=["#cf9a64","#b9834e","#c6905a","#ad7643","#d4a06b","#bb8652"];let v=0;for(let I=_;I<g;I+=x,v++){o.fillStyle=M[(v*3+v%2)%M.length],o.fillRect(d,I,m-d,x+1),v%7===3&&(o.fillStyle="rgba(122,75,38,0.10)",o.fillRect(d,I,m-d,x+1)),o.strokeStyle="rgba(88,44,16,0.16)",o.lineWidth=1;for(let X=0;X<3;X++){const J=I+Math.random()*x;o.beginPath(),o.moveTo(d,J),o.bezierCurveTo(d+(m-d)*.3,J+(Math.random()-.5)*3,d+(m-d)*.7,J+(Math.random()-.5)*3,m,J+(Math.random()-.5)*2),o.stroke()}let W=d-Math.random()*2.2*u-v%2*1*u;for(;W<m;){const X=(1.6+Math.random()*1.2)*u;o.fillStyle=`rgba(${Math.random()>.5?"255,230,200":"122,75,38"},${.04+Math.random()*.06})`,o.fillRect(W,I+1,X,x-1),o.strokeStyle="rgba(122,75,38,0.55)",o.lineWidth=1.6,o.beginPath(),o.moveTo(W,I),o.lineTo(W,I+x),o.stroke(),W+=X}o.strokeStyle="rgba(122,75,38,0.50)",o.lineWidth=1.7,o.beginPath(),o.moveTo(d,I),o.lineTo(m,I),o.stroke()}const L=o.createRadialGradient(c(0),h(0),10,c(0),h(0),14*u);L.addColorStop(0,"rgba(255,236,205,0.07)"),L.addColorStop(.6,"rgba(255,236,205,0.02)"),L.addColorStop(1,"rgba(255,236,205,0)"),o.fillStyle=L,o.fillRect(d,_,m-d,g-_);const E="#1e7a4a",w=[1,-1];for(const I of w){const W=I>0?14-$.keyLength:-14,X=I>0?14:-14+$.keyLength;o.fillStyle=E,o.fillRect(c(W),h(-2.45),c(X)-c(W),h($.keyHalfW)-h(-2.45)),o.fillStyle="rgba(255,255,255,0.04)";for(let J=0;J<12;J++)o.fillRect(c(W),h(-2.45)+J*14,c(X)-c(W),4)}o.fillStyle="#17673e",o.beginPath(),o.arc(c(0),h(0),$.centerCircleR*u,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(255,255,255,0.92)",o.lineCap="butt",o.lineJoin="round";const R=.065*u;o.lineWidth=R,o.strokeRect(c(-14),h(-7.5),2*$.halfX*u,2*$.halfZ*u),o.beginPath(),o.moveTo(c(0),h(-7.5)),o.lineTo(c(0),h($.halfZ)),o.stroke(),o.lineWidth=.09*u,o.beginPath(),o.arc(c(0),h(0),$.centerCircleR*u,0,Math.PI*2),o.stroke();for(const I of w){const W=I*$.rimX,X=I*$.halfX;o.lineWidth=R;const J=I*($.halfX-$.keyLength);o.beginPath(),o.moveTo(c(J),h(-2.45)),o.lineTo(c(J),h($.keyHalfW)),o.moveTo(c(J),h(-2.45)),o.lineTo(c(X),h(-2.45)),o.moveTo(c(J),h($.keyHalfW)),o.lineTo(c(X),h($.keyHalfW)),o.stroke();const H=$.freeThrowR*u;o.beginPath(),I>0?o.arc(c(J),h(0),H,Math.PI/2,Math.PI*3/2):o.arc(c(J),h(0),H,-Math.PI/2,Math.PI/2),o.stroke(),o.save(),o.setLineDash([14,12]),o.beginPath(),I>0?o.arc(c(J),h(0),H,-Math.PI/2,Math.PI/2):o.arc(c(J),h(0),H,Math.PI/2,Math.PI*3/2),o.stroke(),o.restore();const st=I*($.rimX-$.threeCornerX);if(o.beginPath(),o.moveTo(c(X),h($.threeCornerZ)),o.lineTo(c(st),h($.threeCornerZ)),I>0){const lt=Math.atan2($.threeCornerZ,st-W),pt=Math.atan2(-6.6,st-W);o.arc(c(W),h(0),$.threeRadius*u,lt,pt,!0)}else{const lt=Math.atan2($.threeCornerZ,st-W),pt=Math.atan2(-6.6,st-W);o.arc(c(W),h(0),$.threeRadius*u,lt,pt,!1)}o.lineTo(c(X),h(-6.6)),o.stroke(),o.beginPath(),o.arc(c(W),h(0),1.25*u,I>0?Math.PI/2:-Math.PI/2,I>0?Math.PI*3/2:Math.PI/2),o.stroke();for(let lt=0;lt<4;lt++){const pt=I*($.halfX-1.2-lt*1.05);for(const Dt of[-1,1])o.beginPath(),o.moveTo(c(pt),h(Dt*$.keyHalfW)),o.lineTo(c(pt),h(Dt*($.keyHalfW+.32))),o.stroke()}o.beginPath(),o.moveTo(c(st),h($.threeCornerZ)),o.lineTo(c(st),h($.halfZ)),o.moveTo(c(st),h(-6.6)),o.lineTo(c(st),h(-7.5)),o.stroke(),o.fillStyle="rgba(255,255,255,0.85)",o.fillRect(c(I*$.rimX)-3,h(0)-3,6,6)}o.save(),o.translate(c(0),h(0)),o.rotate(-.3);const S=[{o:-4.6*u,w:2.6*u,a:.15},{o:.4*u,w:3.4*u,a:.11},{o:4.2*u,w:2.2*u,a:.13}];for(const I of S){const W=o.createLinearGradient(0,I.o-I.w/2,0,I.o+I.w/2);W.addColorStop(0,"rgba(255,255,255,0)"),W.addColorStop(.5,`rgba(255,246,226,${I.a})`),W.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=W,o.fillRect(-34*u,I.o-I.w/2,68*u,I.w)}o.restore(),o.restore(),o.save();const y=c(0),C=h(0);o.fillStyle="#0c5236",o.beginPath(),o.arc(y,C,2.42*u,0,Math.PI*2),o.fill(),o.strokeStyle="#f4f6f1",o.lineWidth=.1*u,o.beginPath(),o.arc(y,C,2.42*u,0,Math.PI*2),o.stroke(),o.lineWidth=.045*u,o.beginPath(),o.arc(y,C,2.18*u,0,Math.PI*2),o.stroke(),o.fillStyle="#f4f6f1";const N=[[[0,-1.32],[-.52,-.38],[.52,-.38]],[[0,-.82],[-.78,.12],[.78,.12]],[[0,-.28],[-1.02,.68],[1.02,.68]]];for(const I of N)o.beginPath(),o.moveTo(y+I[0][0]*u,C+I[0][1]*u),o.lineTo(y+I[1][0]*u,C+I[1][1]*u),o.lineTo(y+I[2][0]*u,C+I[2][1]*u),o.closePath(),o.fill();Su(o,y-.16*u,C+.66*u,.32*u,.52*u,.05*u),o.fill(),ax(o,"NORTHBAY PINES",y,C,1.86*u,-Math.PI/2,.3,{font:`900 ${.4*u}px "Arial Black", "PingFang SC", sans-serif`,fill:"#f4f6f1",stretch:1.15}),o.restore(),o.save(),o.textAlign="center",o.textBaseline="middle";for(const I of[-1,1])o.save(),o.translate(c(I*8.1),h(($.halfZ+e)/2+.02)),o.font=`900 ${.72*u}px "Arial Black", "Helvetica Neue", sans-serif`,o.fillStyle="rgba(244,246,241,0.88)",o.fillText("NORTHBAY PINES",0,0),o.restore();for(const I of[-1,1])o.save(),o.translate(c(I*($.halfX+(t-$.halfX)/2)),h(0)),o.rotate(-Math.PI/2),o.font=`900 ${.7*u}px "Arial Black", "Helvetica Neue", sans-serif`,o.fillStyle="rgba(244,246,241,0.84)",o.fillText("BOUNCE ARENA",0,0),o.restore();for(const I of[-1,1])for(const W of[-1,1])o.save(),o.translate(c(I*15.55),h(W*$.halfZ-W*.8)),o.font=`italic 900 ${.46*u}px "Arial Black", sans-serif`,o.fillStyle="rgba(244,246,241,0.5)",o.fillText("BOUNCE",0,0),o.restore();o.restore();const B=o.createRadialGradient(n/2,i/2,i*.35,n/2,i/2,n*.72);return B.addColorStop(0,"rgba(0,0,0,0)"),B.addColorStop(1,"rgba(0,0,0,0.16)"),o.fillStyle=B,o.fillRect(0,0,n,i),Tn(s,{aniso:16})}function ax(r,t,e,n,i,s,o,{font:a,fill:l,stretch:c=1}){r.save(),r.font=a,r.fillStyle=l,r.textAlign="center",r.textBaseline="middle";const u=[...t].map(_=>r.measureText(_).width*c).map(_=>_/i),f=t.length>1?o/t.length:0,d=u.reduce((_,g)=>_+g,0)+f*(t.length-1);let m=s-d/2;for(let _=0;_<t.length;_++){const g=u[_],p=m+g/2;r.save(),r.translate(e+Math.cos(p)*i,n+Math.sin(p)*i),r.rotate(p+Math.PI/2),r.scale(c,1),r.fillText(t[_],0,0),r.restore(),m+=g+f}r.restore()}function lx(r=8){const[n,i]=bn(2048,64),s=2048/r;for(let a=0;a<r;a++){const l=a%2===1,c=a*s,h=l?"#4b94ff":"#ef4b42",u=l?"#2364d6":"#c62d2a",f=l?"#123989":"#7e1418",d=i.createLinearGradient(0,0,0,64);d.addColorStop(0,h),d.addColorStop(.45,u),d.addColorStop(1,f),i.fillStyle=d,i.fillRect(c,0,s,64),i.fillStyle="rgba(255,255,255,0.10)",i.beginPath(),i.moveTo(c+s*.08,0),i.lineTo(c+s*.26,0),i.lineTo(c+s*.16,64),i.lineTo(c-2,64),i.closePath(),i.fill(),i.fillStyle="rgba(0,0,0,0.13)";for(let p=c;p<c+s;p+=4)i.fillRect(p,0,1,64);for(let p=0;p<64;p+=4)i.fillRect(c,p,s,1);i.fillStyle="rgba(255,255,255,0.38)",i.fillRect(c,0,s,3),i.fillStyle="rgba(0,0,0,0.28)",i.fillRect(c,60,s,4),i.fillStyle="rgba(0,0,0,0.42)",i.fillRect(c,0,2,64);const m=c+27,_=64/2;i.fillStyle="#ff9a2e",i.beginPath(),i.arc(m,_,11,0,Math.PI*2),i.fill(),i.strokeStyle="#7a3306",i.lineWidth=1.8,i.beginPath(),i.arc(m,_,11,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(m-9,_),i.lineTo(m+9,_),i.moveTo(m,_-11),i.lineTo(m,_+11),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.font='italic 900 30px "Arial Black", "Helvetica Neue", sans-serif',i.lineJoin="round",i.strokeStyle=l?"#0b275f":"#5c0c10",i.lineWidth=4;const g=c+s*.54;i.strokeText("BOUNCE",g,_+1),i.fillStyle="#ffffff",i.fillText("BOUNCE",g,_+1),i.font='italic 900 14px "Arial Black", "Helvetica Neue", sans-serif',i.fillStyle=l?"#ffe37a":"#ffe9a6",i.fillText("3V3",c+s-19,_+8)}const o=i.createLinearGradient(0,0,0,64*.5);return o.addColorStop(0,"rgba(255,255,255,0.20)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.fillRect(0,0,2048,64*.5),Tn(n,{aniso:8})}function cx(r="BOUNCE · 3V3"){const[n,i]=bn(768,106);i.fillStyle="#0d2a55",i.fillRect(0,0,768,106),i.fillStyle="#f2701c",i.fillRect(0,0,768,7),i.fillRect(0,99,768,7),i.fillStyle="rgba(255,255,255,0.10)",i.fillRect(0,7,768,18),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#f4f7fb";let s=62;do i.font=`italic 900 ${s}px "Arial Black", "Helvetica Neue", sans-serif`,s-=2;while(i.measureText(r).width>704&&s>24);return i.fillText(r,768/2,106/2+2),Tn(n)}function hx(){const[r,t]=bn(512,320);return t.clearRect(0,0,512,320),t.strokeStyle="rgba(255,255,255,0.98)",t.lineWidth=16,t.strokeRect(10,10,492,300),t.lineWidth=12,t.strokeRect(512/2-82,168,164,128),t.strokeStyle="rgba(255,255,255,0.5)",t.lineWidth=5,t.strokeRect(30,30,452,260),Tn(r,{aniso:8})}function ux(){const[r,t]=bn(256,256);t.clearRect(0,0,256,256),t.strokeStyle="rgba(255,255,255,0.95)",t.lineWidth=4.5;const e=42;for(let n=-6;n<13;n++)t.beginPath(),t.moveTo(n*e,0),t.lineTo(n*e+256,256),t.stroke(),t.beginPath(),t.moveTo(n*e,0),t.lineTo(n*e-256,256),t.stroke();return t.lineWidth=9,t.beginPath(),t.moveTo(0,4),t.lineTo(256,4),t.stroke(),Tn(r,{aniso:4})}function fx(r,t="#ffffff",e="#062b17"){const[n,i]=bn(256,256);return i.clearRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.font='italic 900 132px "Arial Black", "Helvetica Neue", sans-serif',i.lineJoin="round",i.strokeStyle=e,i.lineWidth=16,i.strokeText(String(r),128,138),i.fillStyle=t,i.fillText(String(r),128,138),Tn(n)}function Su(r,t,e,n,i,s){const o=Math.min(Math.abs(s),n/2,i/2);r.beginPath(),r.moveTo(t+o,e),r.lineTo(t+n-o,e),r.arcTo(t+n,e,t+n,e+o,o),r.lineTo(t+n,e+i-o),r.arcTo(t+n,e+i,t+n-o,e+i,o),r.lineTo(t+o,e+i),r.arcTo(t,e+i,t,e+i-o,o),r.lineTo(t,e+o),r.arcTo(t,e,t+o,e,o),r.closePath()}function dx(){const[r,t]=bn(256,160);return t.clearRect(0,0,256,160),Su(t,28,10,200,104,22),t.fillStyle="#2f8cff",t.fill(),t.lineWidth=8,t.strokeStyle="#ffffff",t.stroke(),t.beginPath(),t.moveTo(112,112),t.lineTo(144,112),t.lineTo(128,148),t.closePath(),t.fillStyle="#2f8cff",t.fill(),t.lineWidth=6,t.strokeStyle="#ffffff",t.stroke(),t.font='italic 900 74px "Arial Black", "Helvetica Neue", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffffff",t.fillText("P1",128,66),Tn(r)}function bu(){const[r,t]=bn(128,128),e=t.createRadialGradient(64,64,4,64,64,62);return e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.55,"rgba(0,0,0,0.35)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Tn(r,{srgb:!1,aniso:2})}function px(r="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){const[e,n]=bn(128,128),i=n.createRadialGradient(64,64,2,64,64,62);return i.addColorStop(0,r),i.addColorStop(.4,r.replace(/[\d.]+\)$/,"0.55)")),i.addColorStop(1,t),n.fillStyle=i,n.fillRect(0,0,128,128),Tn(e,{srgb:!1,aniso:2})}function mx(r="PNE"){const[t,e]=bn(1024,256),n=r==="PNE",i=e.createLinearGradient(0,0,1024,256);n?(i.addColorStop(0,"#0a5c36"),i.addColorStop(.5,"#0f7f49"),i.addColorStop(1,"#083f25")):(i.addColorStop(0,"#8f1219"),i.addColorStop(.5,"#c9202b"),i.addColorStop(1,"#650c12")),e.fillStyle=i,e.fillRect(0,0,1024,256),e.save(),e.globalAlpha=.14,e.fillStyle="#ffffff";for(let l=-256;l<1100;l+=96)e.beginPath(),e.moveTo(l,0),e.lineTo(l+38,0),e.lineTo(l+38-120,256),e.lineTo(l-120,256),e.closePath(),e.fill();e.restore();for(let l=0;l<5;l++){const c=120+l*200,h=e.createLinearGradient(c-34,0,c+34,0);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(.45,"rgba(0,0,0,0.2)"),h.addColorStop(.55,"rgba(255,255,255,0.12)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(c-34,0,68,256)}const s="#ffd34d";e.strokeStyle=s,e.lineWidth=10,e.strokeRect(10,10,1004,236),e.strokeStyle="rgba(255,255,255,0.55)",e.lineWidth=2,e.strokeRect(24,24,976,208),e.save(),e.translate(112,128),n?(e.fillStyle="#ffffff",e.beginPath(),e.moveTo(0,-76),e.lineTo(40,-18),e.lineTo(20,-18),e.lineTo(54,34),e.lineTo(24,34),e.lineTo(64,76),e.lineTo(-64,76),e.lineTo(-24,34),e.lineTo(-54,34),e.lineTo(-20,-18),e.lineTo(-40,-18),e.closePath(),e.fill(),e.fillStyle="#0a4b2c",e.fillRect(-10,74,20,22)):(e.fillStyle="#ffffff",e.beginPath(),e.moveTo(0,-74),e.lineTo(62,-52),e.lineTo(62,8),e.quadraticCurveTo(62,58,0,82),e.quadraticCurveTo(-62,58,-62,8),e.lineTo(-62,-52),e.closePath(),e.fill(),e.strokeStyle="#a81822",e.lineWidth=8,e.lineJoin="miter",e.beginPath(),e.moveTo(-30,-42),e.lineTo(-10,-8),e.lineTo(0,-22),e.lineTo(10,-8),e.lineTo(30,-42),e.lineTo(26,14),e.lineTo(0,50),e.lineTo(-26,14),e.closePath(),e.stroke(),e.fillStyle="#ffd34d",e.beginPath(),e.moveTo(4,6),e.lineTo(-14,32),e.lineTo(-1,32),e.lineTo(-6,58),e.lineTo(16,26),e.lineTo(3,26),e.closePath(),e.fill()),e.restore(),e.save(),e.translate(608,132),e.transform(1,0,-.1,1,0,0),e.textAlign="center",e.textBaseline="middle",e.font='italic 900 104px "Arial Black", "PingFang SC", sans-serif',e.lineJoin="round",e.strokeStyle=n?"#063a22":"#4a0c0c",e.lineWidth=16;const o=n?"PINES":"FOXES";e.strokeText(o,0,-34),e.fillStyle="#ffffff",e.fillText(o,0,-34),e.font='italic 900 46px "Arial Black", "PingFang SC", sans-serif',e.strokeStyle=n?"#063a22":"#4a0c0c",e.lineWidth=8,e.strokeText(n?"NATION":"DEN",0,48),e.fillStyle=s,e.fillText(n?"NATION":"DEN",0,48),e.restore();const a=e.createLinearGradient(0,0,0,256);return a.addColorStop(0,"rgba(255,255,255,0.16)"),a.addColorStop(.35,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(0,0,0,0.26)"),e.fillStyle=a,e.fillRect(0,0,1024,256),Tn(t,{aniso:8})}function gx(r){return r==="HOU"?`<svg viewBox="0 0 48 52" aria-hidden="true">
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
  </svg>`}const $n=Object.create(null),vl=typeof __XHS__<"u"&&__XHS__;function yl(){return typeof window<"u"&&window.xhs&&window.xhs.miniTool||null}function Tu(){return vl||!!yl()}function Ml(){return typeof window<"u"&&window.__bounceHostStorage||null}function wu(r,t=null){const e=Ml();if(e){const n=e.getItem(r);return n??t}if(vl||Tu())return Object.prototype.hasOwnProperty.call($n,r)?$n[r]:t;try{const n=window.localStorage.getItem(r);return n===null?t:n}catch{return Object.prototype.hasOwnProperty.call($n,r)?$n[r]:t}}function Eu(r,t){const e=String(t);$n[r]=e;const n=Ml();if(n)try{return n.setItem(r,e),!0}catch{return!1}if(vl||Tu()){const i=yl();if(!i||typeof i.setStorage!="function")return!1;try{const s=i.setStorage({key:r,data:e});return s&&typeof s.catch=="function"&&s.catch(()=>{}),!0}catch{return!1}}try{return window.localStorage.setItem(r,e),!0}catch{return!1}}function _x(r){if(Ml())return Promise.resolve();const t=yl();if(!t||typeof t.getStorage!="function")return Promise.resolve();const e=r.map(i=>Promise.resolve().then(()=>t.getStorage({key:i})).then(s=>{s&&typeof s.data=="string"&&($n[i]=s.data)}).catch(()=>{})),n=new Promise(i=>setTimeout(i,800));return Promise.race([Promise.all(e),n])}function vi(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new ge;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=nh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const m=nh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function nh(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new be(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function ih(r,t){if(t===Tf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===za||t===Vh){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===za)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class xx extends ms{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bx(e)}),this.register(function(e){return new Tx(e)}),this.register(function(e){return new Dx(e)}),this.register(function(e){return new Ux(e)}),this.register(function(e){return new Nx(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new Ax(e)}),this.register(function(e){return new Rx(e)}),this.register(function(e){return new Cx(e)}),this.register(function(e){return new Sx(e)}),this.register(function(e){return new Px(e)}),this.register(function(e){return new wx(e)}),this.register(function(e){return new Ix(e)}),this.register(function(e){return new Lx(e)}),this.register(function(e){return new yx(e)}),this.register(function(e){return new Ox(e)}),this.register(function(e){return new Fx(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=zs.extractUrlBase(t);o=zs.resolveURL(c,this.path)}else o=zs.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new yu(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Au){try{o[jt.KHR_BINARY_GLTF]=new Bx(t)}catch(u){i&&i(u);return}s=JSON.parse(o[jt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Zx(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case jt.KHR_MATERIALS_UNLIT:o[u]=new Mx;break;case jt.KHR_DRACO_MESH_COMPRESSION:o[u]=new kx(s,this.dracoLoader);break;case jt.KHR_TEXTURE_TRANSFORM:o[u]=new zx;break;case jt.KHR_MESH_QUANTIZATION:o[u]=new Hx;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function vx(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yx{constructor(t){this.parser=t,this.name=jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new wt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],qe);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new kr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Mu(h),c.distance=u;break;case"spot":c=new Y_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Dn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class Mx{constructor(){this.name=jt.KHR_MATERIALS_UNLIT}getMaterialType(){return se}extendParams(t,e,n){const i=[];t.color=new wt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],qe),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Te))}return Promise.all(i)}}class Sx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class bx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ft(a,a)}return Promise.all(s)}}class Tx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class wx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Ex{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new wt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],qe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Te)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Ax{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Rx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new wt().setRGB(a[0],a[1],a[2],qe),Promise.all(s)}}class Cx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Px{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new wt().setRGB(a[0],a[1],a[2],qe),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Te)),Promise.all(s)}}class Lx{constructor(t){this.parser=t,this.name=jt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Ix{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Dx{constructor(t){this.parser=t,this.name=jt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class Ux{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Nx{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Ox{constructor(t){this.name=jt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Fx{constructor(t){this.name=jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==sn.TRIANGLES&&c.mode!==sn.TRIANGLE_STRIP&&c.mode!==sn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const _=new Ft,g=new P,p=new vn,x=new P(1,1,1),M=new Us(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,_.compose(g,p,x));for(const v in l)if(v==="_COLOR_0"){const L=l[v];M.instanceColor=new Ga(L.array,L.itemSize,L.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);ve.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Au="glTF",Cs=12,sh={JSON:1313821514,BIN:5130562};class Bx{constructor(t){this.name=jt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Cs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Au)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Cs,s=new DataView(t,Cs);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===sh.JSON){const c=new Uint8Array(t,Cs+o,a);this.content=n.decode(c)}else if(l===sh.BIN){const c=Cs+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class kx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Xa[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Xa[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Zi[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const _=d.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(d)},a,c,qe,f)})})}}class zx{constructor(){this.name=jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Hx{constructor(){this.name=jt.KHR_MESH_QUANTIZATION}}class Ru extends js{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*c,_=m-c,g=-2*d+3*f,p=d-f,x=1-g,M=p-f+u;for(let v=0;v!==a;v++){const L=o[_+v+a],E=o[_+v+l]*h,w=o[m+v+a],R=o[m+v]*h;s[v]=x*L+M*E+g*w+p*R}return s}}const Vx=new vn;class Gx extends Ru{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Vx.fromArray(s).normalize().toArray(s),s}}const sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Zi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rh={9728:Xe,9729:Je,9984:Ih,9985:Ir,9986:Ls,9987:Nn},oh={33071:Jn,33648:zr,10497:es},ko={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wx={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Vs},zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),r.DefaultMaterial}function hi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Dn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function qx(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Yx(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Kx(r){let t;const e=r.extensions&&r.extensions[jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ho(e.attributes):t=r.indices+":"+Ho(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Ho(r.targets[n]);return t}function Ho(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function qa(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const $x=new Ft;class Zx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new W_(this.options.manager):this.textureLoader=new $_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hi(s,a,i),Dn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[jt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(zs.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ko[i.type],a=Zi[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new be(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=ko[i.type],c=Zi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(d&&d!==u){const p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=e.cache.get(x);M||(_=new c(a,p*d,i.count*d/h),M=new ou(_,d/h),e.cache.add(x,M)),g=new Xs(M,l,f%d/h,m)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),g=new be(_,l,m);if(i.sparse!==void 0){const p=ko.SCALAR,x=Zi[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,L=new x(o[1],M,i.sparse.count*p),E=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new be(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,R=L.length;w<R;w++){const S=L[w];if(g.setX(S,E[w*l]),l>=2&&g.setY(S,E[w*l+1]),l>=3&&g.setZ(S,E[w*l+2]),l>=4&&g.setW(S,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=rh[f.magFilter]||Je,h.minFilter=rh[f.minFilter]||Nn,h.wrapS=oh[f.wrapS]||es,h.wrapT=oh[f.wrapT]||es,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xe&&h.minFilter!==Je,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(_){const g=new Le(_);g.needsUpdate=!0,f(g)}),e.load(zs.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Dn(u,o),u.userData.mimeType=o.mimeType||jx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[jt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[jt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[jt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ul,Qe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new uu,Qe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ae}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[jt.KHR_MATERIALS_UNLIT]){const u=i[jt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new wt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],qe),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Te)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Oe);const h=s.alphaMode||zo.OPAQUE;if(h===zo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===zo.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==se&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ft(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==se&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==se){const u=s.emissiveFactor;a.emissive=new wt().setRGB(u[0],u[1],u[2],qe)}return s.emissiveTexture!==void 0&&o!==se&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Te)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Dn(u,s),e.associations.set(u,{materials:t}),s.extensions&&hi(i,u,s),u})}createUniqueName(t){const e=he.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return ah(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Kx(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[jt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=ah(new ge,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Xx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const _=h[d],g=o[d];let p;const x=c[d];if(g.mode===sn.TRIANGLES||g.mode===sn.TRIANGLE_STRIP||g.mode===sn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new f_(_,x):new St(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===sn.TRIANGLE_STRIP?p.geometry=ih(p.geometry,Vh):g.mode===sn.TRIANGLE_FAN&&(p.geometry=ih(p.geometry,za));else if(g.mode===sn.LINES)p=new m_(_,x);else if(g.mode===sn.LINE_STRIP)p=new hl(_,x);else if(g.mode===sn.LINE_LOOP)p=new g_(_,x);else if(g.mode===sn.POINTS)p=new fu(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Yx(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Dn(p,s),g.extensions&&hi(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&hi(i,u[0],s),u[0];const f=new fe;s.extensions&&hi(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ge(Ha.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new rl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Dn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Ft;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new cl(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],_=d.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let x=0,M=f.length;x<M;x++){const v=f[x],L=d[x],E=m[x],w=_[x],R=g[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const S=n._createAnimationTracks(v,L,E,w,R);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new F_(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$x)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new cu:c.length>1?h=new fe:c.length===1?h=c[0]:h=new ve,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Dn(h,s),s.extensions&&hi(n,h,s),s.matrix!==void 0){const u=new Ft;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new fe;n.name&&(s.name=i.createUniqueName(n.name)),Dn(s,n),n.extensions&&hi(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Qe||f instanceof Le)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];jn[s.path]===jn.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(jn[s.path]){case jn.weights:c=os;break;case jn.rotation:c=as;break;case jn.position:case jn.scale:c=ls;break;default:switch(n.itemSize){case 1:c=os;break;case 2:case 3:default:c=ls;break}break}const h=i.interpolation!==void 0?Wx[i.interpolation]:Gs,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+jn[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=qa(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof as?Gx:Ru;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Jx(r,t,e){const n=t.attributes,i=new mn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=qa(Zi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new P,l=new P;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const _=qa(Zi[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new yn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function ah(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Xa[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Zt.workingColorSpace!==qe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),Dn(r,t),Jx(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?qx(r,t.targets,e):r})}const lh=["models/player_base.glb","models/player_parts.glb","models/arena/arena_props.glb","models/arena/referee.glb"];function Qx(r){if(typeof window>"u"||!window.__BOUNCE_MODELS)return null;const t=window.__BOUNCE_MODELS,e=String(r||"").split("?")[0].split("#")[0];for(let n=0;n<lh.length;n++){const i=lh[n];if(e===i||e.endsWith("/"+i)||e.endsWith(i)){const s=t[i];if(typeof s=="string"&&s)return s}}return null}function tv(r){const t=r.indexOf(",")>=0?r.slice(r.indexOf(",")+1):r,e=atob(t),n=e.length,i=new Uint8Array(n);for(let s=0;s<n;s++)i[s]=e.charCodeAt(s);return i.buffer}function Sl(r){const t=new xx,e=Qx(r);return e?t.parseAsync(tv(e),""):t.loadAsync(r)}const ev={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Cu=typeof import.meta<"u"&&ev&&"/"||"/",Pu=`${Cu}models/player_base.glb`,bl=`${Cu}models/player_parts.glb`,Ys={Head:[0,1,0],Collar:[0,1,0],Torso:[0,.62,0],Shorts:[0,.62,0],ArmL:[-.345,.93,0],ArmR:[.345,.93,0],LegL:[-.145,.62,0],LegR:[.145,.62,0],FootL:[-.145,.19,-.04],FootR:[.145,.19,-.04],Ball:[0,0,0]},ch={Head:"Head",Hair:"Head",Neck:"Head",Collar:"Collar",Torso:"Torso",Shorts:"Shorts",StripeL:"Shorts",StripeR:"Shorts",ArmL:"ArmR",ArmR:"ArmL",LegL:"LegR",LegR:"LegL",ShoeL:"FootR",SoleL:"FootR",ShoeR:"FootL",SoleR:"FootL",Ball:"Ball"},nv={ArmL:"ArmR",ArmR:"ArmL",LegL:"LegR",LegR:"LegL",ShoeL:"ShoeR",ShoeR:"ShoeL",SoleL:"SoleR",SoleR:"SoleL"},hh={M_Skin:"skin",M_Hair:"hair",M_Jersey:"jersey",M_Shorts:"shorts",M_Trim:"trim",M_Shoe:"shoe",M_Sole:"sole",M_Ball:"ball",M_Accent:"gold",M_White:"white",M_FaceWhite:"white",M_Eye:"eye",M_Blush:"blush"};let Vo=null,Go=null,Ya=!0;const Tl=new Set;function Lu(){return Vo||(Vo=new _u({vertexColors:!0,shininess:34,specular:3815994})),Vo}function wl(){return Go||(Go=new se({color:658708,side:We})),Go}function iv(r){Ya=!!r;for(const t of Tl){const e=t._outlineJoints;if(e)for(const n of["torso","head"]){const i=e[n];if(!i)continue;const s=!!(i.geometry&&i.geometry.attributes&&i.geometry.attributes.position&&i.geometry.attributes.position.count>0);i.visible=Ya&&s}}}function uh({roster:r={},team:t={},index:e=0,colors:n={}}={}){return{skin:n.skin??r.skin??14197626,hair:n.hair??r.hair??1709074,jersey:n.jersey??t.jersey??1015625,shorts:n.shorts??t.shorts??748092,trim:n.trim??t.trim??16777215,shoe:n.shoe??(e===0?16777215:15921906),sole:n.sole??(e===0?t.color??2060246:2237996),ball:n.ball??15301154,accent:n.accent??t.accent??3800970,gold:n.gold??16106818,white:16777215,eye:1708560,blush:n.blush??16748431}}const Ns=new wt,sv=r=>[r[0],r[1],r[2]];function un(r,t){const e=r.clone();return(t[0]!==0||t[1]!==0||t[2]!==0)&&e.translate(-t[0],-t[1],-t[2]),e.computeBoundingBox(),e.computeBoundingSphere(),e}function rv(r=[0,0,0],t=[0,0,0],e=[1,1,1]){const n=new Ft;return n.compose(new P(r[0],r[1],r[2]),new vn().setFromEuler(new Ke(t[0],t[1],t[2])),new P(e[0],e[1],e[2])),n}function fh(r){const t=r.clone(),e=t.attributes.position,n=t.attributes.normal;for(let s=0;s<e.count;s++)e.setX(s,-e.getX(s));if(e.needsUpdate=!0,n){for(let s=0;s<n.count;s++)n.setX(s,-n.getX(s));n.needsUpdate=!0}const i=(s,o)=>{const a=o*3;for(let l=0;l<s.length;l+=a)for(let c=0;c<o;c++){const h=l+o+c,u=l+o*2+c,f=s[h];s[h]=s[u],s[u]=f}};return t.index?(i(t.index.array,1),t.index.needsUpdate=!0):(i(e.array,3),e.needsUpdate=!0,n&&(i(n.array,3),n.needsUpdate=!0)),t.computeBoundingBox(),t.computeBoundingSphere(),t}function ov(r,t,e){const n=r.attributes.position,i=r.attributes.normal,s=r.index?r.index.array:null,o=(s?s.length:n.count)/3,a=[],l=[];let c=0;for(let u=0;u<o;u++){const f=s?s[u*3]:u*3,d=s?s[u*3+1]:u*3+1,m=s?s[u*3+2]:u*3+2,_=(n.getX(f)+n.getX(d)+n.getX(m))/3,g=(n.getY(f)+n.getY(d)+n.getY(m))/3,p=(n.getZ(f)+n.getZ(d)+n.getZ(m))/3;if(g<t&&p>e&&Math.abs(_)<.26){c++;continue}for(const x of[f,d,m])a.push(n.getX(x),n.getY(x),n.getZ(x)),i&&l.push(i.getX(x),i.getY(x),i.getZ(x))}if(c===0)return r;const h=new ge;return h.setAttribute("position",new ee(a,3)),i&&h.setAttribute("normal",new ee(l,3)),i||h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h}function dh(r,t=!0){const e=r.attributes.position,n=r.attributes.normal,i=r.index?r.index.array:null,s=(i?i.length:e.count)/3,o=[],a=[];for(let c=0;c<s;c++){const h=i?i[c*3]:c*3,u=i?i[c*3+1]:c*3+1,f=i?i[c*3+2]:c*3+2,d=(e.getX(h)+e.getX(u)+e.getX(f))/3;if(!(t?d>=0:d<0))for(const m of[h,u,f])o.push(e.getX(m),e.getY(m),e.getZ(m)),n&&a.push(n.getX(m),n.getY(m),n.getZ(m))}if(o.length===0)return null;const l=new ge;return l.setAttribute("position",new ee(o,3)),n&&l.setAttribute("normal",new ee(a,3)),n||l.computeVertexNormals(),l.computeBoundingBox(),l.computeBoundingSphere(),l}function Iu(r,t=1.45,e=100){if(!r||t<=0)return r;const n=r.attributes.position,i=r.index?r.index.array:null,s=(i?i.length:n.count)/3;if(s<=e)return r;let o=0;const a=new P,l=new P,c=new P,h=new P,u=new P,f=new P;for(let w=0;w<s;w++){const R=i?i[w*3]:w*3,S=i?i[w*3+1]:w*3+1,y=i?i[w*3+2]:w*3+2;a.fromBufferAttribute(n,R),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,y),h.subVectors(l,a),u.subVectors(c,a),o+=f.crossVectors(h,u).length()*.5}if(o<=0)return r;const m=Math.sqrt(4*o/s/Math.sqrt(3))*t;if(m<=1e-6)return r;const _=new Map,g=new Int32Array(n.count),p=w=>Math.floor(w/m);for(let w=0;w<n.count;w++){const R=n.getX(w),S=n.getY(w),y=n.getZ(w),C=`${p(R)},${p(S)},${p(y)}`;let N=_.get(C);N||(N={sx:0,sy:0,sz:0,n:0,id:_.size},_.set(C,N)),N.sx+=R,N.sy+=S,N.sz+=y,N.n++,g[w]=N.id}if(_.size>=n.count*.98)return r;const x=_.size,M=new Float32Array(x*3);for(const w of _.values())M[w.id*3]=w.sx/w.n,M[w.id*3+1]=w.sy/w.n,M[w.id*3+2]=w.sz/w.n;const v=[],L=new Set;for(let w=0;w<s;w++){const R=i?i[w*3]:w*3,S=i?i[w*3+1]:w*3+1,y=i?i[w*3+2]:w*3+2,C=g[R],N=g[S],B=g[y];if(C===N||N===B||C===B)continue;const I=Math.min(C,N,B),W=Math.max(C,N,B),X=C+N+B-I-W,J=I*1000003+X*1009+W;L.has(J)||(L.add(J),v.push(C,N,B))}if(v.length<12)return r;const E=new ge;return E.setAttribute("position",new be(M,3)),E.setIndex(v),E.computeVertexNormals(),E.computeBoundingBox(),E.computeBoundingSphere(),E}const av=new Ft().makeRotationY(Math.PI);function Du(r,t=1.45){r.scene.updateMatrixWorld(!0);const e=new Map,n=new Map;let i=0,s=0;return r.scene.traverse(o=>{if(!o.isMesh)return;s++;const l=(o.name||`Mesh_${e.size}`).replace(/\s+/g,"_").replace(/_\d+$/,"");let c=o.geometry.clone();c.applyMatrix4(o.matrixWorld),c.applyMatrix4(av);for(const f of Object.keys(c.attributes))["position","normal"].includes(f)||c.deleteAttribute(f);if(c.attributes.normal||c.computeVertexNormals(),e.has(l)){console.warn("[models] 节点重名，仅保留第一份：",l);return}c=Iu(c,typeof t=="number"?t:1.45,100);const u=c.index?c.index.count:c.attributes.position.count;i+=u/3,c.computeBoundingBox(),e.set(l,{geometry:c,materialName:o.material&&o.material.name||"M_Skin"}),n.set(l,c.boundingBox.clone())}),{raw:e,bounds:n,tris:Math.round(i),meshes:s}}function lv(r,t=Ys){const e=a=>r.get(a)||null,n=a=>[(a.min.x+a.max.x)/2,(a.min.y+a.max.y)/2,(a.min.z+a.max.z)/2],i={};for(const a of Object.keys(Ys))i[a]=sv(t[a]);const s=e("Head");if(s){const a=n(s),l=[a[0],s.min.y+.03,a[2]];i.Head=l,i.Collar=l.slice()}const o=e("Torso");if(o){const a=n(o),l=[a[0],o.min.y,a[2]];i.Torso=l,i.Shorts=l.slice()}for(const[a,l]of[["L","R"],["R","L"]]){const c=e(`Arm${a}`);if(c){const f=n(c);i[`Arm${l}`]=[f[0],c.max.y-.03,f[2]]}const h=e(`Leg${a}`);if(h){const f=n(h);i[`Leg${l}`]=[f[0],h.max.y-.005,f[2]]}const u=e(`Shoe${a}`);if(u){const f=n(u);i[`Foot${l}`]=[f[0],u.max.y-.025,f[2]]}}return i.Ball=[0,0,0],i}const ph=new Map,Wo=new Map,Ka=new Map,Xo=new Map;function cv(r=bl){return Ka.get(r)||null}function hv(r=Pu,t={}){if(Wo.has(r))return Wo.get(r);const e=t.decimate??1.45,n=Sl(r).then(i=>{const s=uv(i,r,e);return ph.set(r,s),s}).catch(i=>(console.warn("[models] base GLB 加载失败，回退程序化角色：",r,i&&i.message?i.message:i),ph.set(r,null),null));return Wo.set(r,n),n}function uv(r,t,e){const{raw:n,bounds:i,tris:s,meshes:o}=Du(r,e),a=lv(i),l=d=>ch[d]?ch[d]:d.startsWith("Hair")||d.startsWith("Acc_")||d.startsWith("Face")?"Head":null,c=new Map,h=new Map,u=new mn;for(const[d,m]of n){d!=="Ball"&&u.union(m.geometry.boundingBox);const _=nv[d]||d;h.set(_,m.materialName);const g=l(d),p=g&&a[g]?a[g]:[0,0,0];c.set(_,un(m.geometry,p))}const f=["Hair","Hair_afro"].find(d=>c.has(d))||null;return{url:t,geoms:c,matNames:h,bounds:i,pivots:a,names:[...c.keys()],baseHairName:f,height:+(u.max.y-u.min.y).toFixed(4),footY:+u.min.y.toFixed(4),min:u.min.clone(),max:u.max.clone(),tris:s,meshCount:o,decimate:e,has:d=>c.has(d)}}function fv(r=bl,t={}){if(Xo.has(r))return Xo.get(r);const e=t.decimate??1.45,n=Sl(r).then(i=>{const{raw:s,tris:o}=Du(i,e);let a=0;for(const[c,h]of s){if(!c.startsWith("Face"))continue;h.geometry.index?h.geometry.index.count/3:h.geometry.attributes.position.count/3;const u=Iu(h.geometry,e>0?2.8:0,0);h.geometry.dispose(),h.geometry=u,a+=(u.index?u.index.count:u.attributes.position.count)/3}const l={url:r,raw:s,names:[...s.keys()],tris:o,faceTris:Math.round(a),has:c=>s.has(c)};return Ka.set(r,l),l}).catch(i=>(console.warn("[models] parts GLB 未加载（发型/配饰使用回退）：",r,i&&i.message?i.message:i),Ka.set(r,null),null));return Xo.set(r,n),n}function dv(r,t){const e=new Map,n=new Map,i=[];if(!r||!r.raw)return{hairs:e,acc:n,face:i};const s=t.pivots||Ys,o=s.Torso[1],a=s.Head[1];for(const[l,c]of r.raw){const h=c.geometry,u=c.materialName;h.computeBoundingBox();const f=h.boundingBox,d=(f.min.x+f.max.x)/2,m=f.max.x-f.min.x;if(l.startsWith("Face")){i.push({geometry:un(h,s.Head),matName:u});continue}if(l.startsWith("Hair")){const y=l.slice(4).replace(/^_/,"")||"afro",C=y==="slick"?ov(h,s.Head[1]+.155,.16):h;e.set(y,{geometry:un(C,s.Head),matName:u});continue}if(!l.startsWith("Acc_")){const S=l.toLowerCase();l.startsWith("Torso")?n.set(S,{matName:u,parts:{torso:un(h,s.Torso)}}):l.startsWith("Shorts")&&n.set(S,{matName:u,parts:{shorts:un(h,s.Shorts)}});continue}const _=l.slice(4).toLowerCase(),g={parts:{}},p=()=>{g.parts.head=un(h,s.Head)},x=()=>{g.parts.torso=un(h,s.Torso)},M=S=>{g.parts[S?"armR":"armL"]=un(h,S?s.ArmR:s.ArmL)},v=()=>{if(m>.3){const C=dh(h,!0),N=dh(h,!1);if(C&&N){g.parts.legL=un(C,s.LegL),g.parts.legR=un(N,s.LegR);return}}const S=d<=0,y=un(h,S?s.LegL:s.LegR);g.parts.legL=S?y:fh(y),g.parts.legR=S?fh(y):y},L=["headband","head","band","goggles","glasses","hairpin","clip","cap","hat"],E=["arm","arms","wrist","wristband","sleeve","armband","elbow"],w=["knee","knees","shin","sock","socks","leg","legs","legging","leggings","shinpad"],R=["torso","chest","shoulder","shoulders","jersey"];g.matName=u,L.includes(_)?p():_.startsWith("wristband")?M(_.endsWith("_r")?!0:_.endsWith("_l")?!1:d>=0):E.includes(_)?M(d>=0):w.includes(_)?v():R.includes(_)?x():f.max.y>a+.15?p():f.max.y>=o&&Math.abs(d)>.24?M(d>=0):f.max.y<=o+.15&&f.min.y<o-.1?v():x(),n.set(_,g)}return{hairs:e,acc:n,face:i}}function pv(r,t){if(!t)return{hairs:new Map,acc:new Map,face:[]};let e=r._resolvedParts;e||(e=new Map,r._resolvedParts=e);let n=e.get(t);return n||(n=dv(t,r),e.set(t,n)),n}function mv(r){const t=[];for(const n of r){if(!n||!n.geom)continue;const i=n.geom.index?n.geom.toNonIndexed():n.geom.clone();i.attributes.normal||i.computeVertexNormals();for(const l of Object.keys(i.attributes))["position","normal"].includes(l)||i.deleteAttribute(l);n.matrix?i.applyMatrix4(n.matrix):n.offset&&i.translate(n.offset[0],n.offset[1],n.offset[2]);const s=Ns.set(n.color??16777215),o=i.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=s.r,a[l*3+1]=s.g,a[l*3+2]=s.b;i.setAttribute("color",new be(a,3)),t.push(i)}if(!t.length)return null;if(t.length===1)return t[0];const e=vi(t,!1);for(const n of t)n.dispose();return e||(console.warn("[models] 合批失败，退回第一件"),t[0]||null)}const gv=.55;function mh(r,t,e={}){const n=r.pivots||Ys,i=r.bounds&&r.bounds.get("Head"),s=i?(i.min.x+i.max.x)/2:0,o=i?(i.min.y+i.max.y)/2:1.32,a=i?(i.min.z+i.max.z)/2:0,l=i?(i.max.x-i.min.x)/2:.36,c=i?(i.max.y-i.min.y)/2:.353,h=i?(i.max.z-i.min.z)/2:.349,u=(C,N)=>{const B=(C-s)/l,I=(N-o)/c;return a+h*Math.sqrt(Math.max(.06,1-B*B-I*I))},f=(C,N,B)=>[C-n.Head[0],N-n.Head[1],B-n.Head[2]],d=l/.36,m=.118*d,_=o+.022*d,g=o+.072*d,p=o-.068*d,x=o-.098*d,M=t.white??16777215,v=t.eye??1708560,L=t.hair??1709074,E=3809304;Ns.set(t.skin??14197626).lerp(new wt(t.blush??16748431),gv);const w=Ns.getHex(),R=[],S=(C,N,B,I=[0,0,0],W=[1,1,1])=>{R.push({geom:C,color:N,matrix:rv(B,I,W)})},y=(C,N)=>new Ee(1,C,N);for(const C of[-1,1]){const N=C*m,B=u(N,_)+.004;S(y(8,6),M,f(N,_,B),[0,C*-.12,0],[.056*d,.066*d,.03*d]);const I=N-C*.008*d,W=u(I,_-.004*d)+.03;S(y(6,5),v,f(I,_-.004*d,W),[0,0,0],[.031*d,.04*d,.02*d]),S(new Ee(1,5,4),M,f(I-.012*d,_+.016*d,W+.016),[0,0,0],[.012*d,.012*d,.008*d]),S(y(5,4),M,f(I+.011*d,_-.014*d,W+.014),[0,0,0],[.006*d,.006*d,.005*d]),S(new $t(.082*d,.02*d,.02*d),L,f(N,g,u(N,g)+.004),[0,C*-.18,C*.16]),S(y(6,4),w,f(C*.205*d,p,u(C*.205*d,p)+.002),[0,C*-.42,0],[.052*d,.032*d,.012*d])}return S(new Fe(.052*d,.011*d,4,10,Math.PI),E,f(0,x,u(0,x)+.005),[.12,0,Math.PI],[1,.85,.7]),Ns.set(t.skin??14197626).multiplyScalar(.88),S(y(5,4),Ns.getHex(),f(0,o-.022*d,u(0,o-.022*d)+.006),[0,0,0],[.018*d,.014*d,.012*d]),R}const _v={Head:"skin",Neck:"skin",Hair:"hair",Torso:"jersey",Collar:"trim",Shorts:"shorts",StripeL:"trim",StripeR:"trim",ArmL:"skin",ArmR:"skin",LegL:"skin",LegR:"skin",ShoeL:"shoe",ShoeR:"shoe",SoleL:"sole",SoleR:"sole",Ball:"ball"};function xv(r,t={}){if(!r||!r.geoms)return null;const e=t.roster||{},n=t.team||{},i=t.index||0,s=r.geoms,o=r.matNames,a=r.pivots||Ys,l=t.parts!==void 0?t.parts:cv(),c=pv(r,l);let h=uh({roster:e,team:n,index:i});const u=t.scale??1,f=Lu(),d=D=>{const V=_v[D];if(V)return h[V];const ot=o.get(D),et=ot&&hh[ot];return h[et||"accent"]??16777215},m=(D,V="trim")=>{const ot=D&&hh[D];return h[ot||V]??h[V]??16777215},_=D=>{const V=s.get(D);return V?{geom:V,color:d(D)}:null},g=(D,V)=>[D[0]-V[0],D[1]-V[1],D[2]-V[2]],p=new fe;p.name="PlayerRoot";const x=new fe;x.name="Body",p.add(x);const M=(D,V,ot)=>{const et=new fe;return et.name=D,V&&et.position.set(V[0],V[1],V[2]),ot.add(et),et},v=M("Shorts",a.Torso,x),L=M("Torso",a.Torso,x),E=M("Head",g(a.Head,a.Torso),L),w=M("ArmL",g(a.ArmL,a.Torso),L),R=M("ArmR",g(a.ArmR,a.Torso),L),S=M("LegL",a.LegL,x),y=M("LegR",a.LegR,x),C=M("FootL",g(a.FootL,a.LegL),S),N=M("FootR",g(a.FootR,a.LegR),y);w.userData.side=-1,R.userData.side=1,S.userData.side=-1,y.userData.side=1;const B={shorts:v,torso:L,head:E,armL:w,armR:R,legL:S,legR:y},I={};for(const D of Object.keys(B)){const V=new St(new ge,f);V.name=`Mesh_${D}`,V.frustumCulled=!0,B[D].add(V),I[D]=V}const W=wl(),X={};for(const D of["torso","head"]){const V=new St(new ge,W);V.name=`Outline_${D}`,V.frustumCulled=!0,V.visible=!1,B[D].add(V),X[D]=V}let J=null;t.numberTexture&&(J=vv(t.numberTexture),L.add(J));const H={assets:r,partsAssets:l||null,_outlineJoints:X,root:p,body:x,torso:L,head:E,armL:w,armR:R,legL:S,legR:y,footL:C,footR:N,shorts:v,collar:null,hair:null,materials:{},joints:{body:x,torso:L,head:E,armL:w,armR:R,legL:S,legR:y,footL:C,footR:N,shorts:v},parts:{torso:L,head:E,armL:w,armR:R,legL:S,legR:y,footL:C,footR:N,shorts:v},baseScale:u,totalHeight:r.height,merged:!0,numberMesh:J};H.hairStyle="afro",H.accessory=null,H._accActive=new Set,H.faceMode=t.face||"auto";const st=()=>["afro",...c.hairs.keys()].filter((D,V,ot)=>ot.indexOf(D)===V);H.getAvailableHairs=st;const lt=D=>{const V=D||"afro";if(V==="bald"||V==="none")return null;if(V==="afro"){const vt=s.get(r.baseHairName||"Hair");if(vt)return{geom:vt,color:h.hair};const yt=c.hairs.get("afro");return yt?{geom:yt.geometry,color:h.hair}:null}const ot=c.hairs.get(V);if(ot)return{geom:ot.geometry,color:h.hair};const et=s.get(`Hair_${V}`);return et?{geom:et,color:h.hair}:!1},pt=D=>{const V=[];for(const ot of H._accActive){const et=c.acc.get(ot);et&&et.parts&&et.parts[D]&&V.push({geom:et.parts[D],color:m(et.matName,"trim")})}return V},Dt=D=>{const V=[];if(D==="shorts"){for(const yt of["Shorts","StripeL","StripeR"]){const bt=_(yt);bt&&V.push(bt)}V.push(...pt("shorts"))}else if(D==="torso"){const yt=_("Torso");yt&&V.push(yt);const bt=_("Collar");bt&&V.push({geom:bt.geom,color:bt.color,offset:g(a.Collar,a.Torso)}),V.push(...pt("torso"))}else if(D==="head"){for(const Gt of["Head","Neck"]){const Bt=_(Gt);Bt&&V.push(Bt)}const yt=lt(H.hairStyle);yt&&V.push({geom:yt.geom,color:h.hair});let bt=[];H.faceMode==="none"?bt=[]:H.faceMode==="procedural"?bt=mh(r,h,t):H.faceMode==="parts"?bt=c.face.map(Gt=>({geom:Gt.geometry,color:m(Gt.matName,"accent")})):bt=c.face.length?c.face.map(Gt=>({geom:Gt.geometry,color:m(Gt.matName,"accent")})):mh(r,h,t),V.push(...bt),V.push(...pt("head"))}else if(D==="armL"||D==="armR"){const yt=_(D==="armL"?"ArmL":"ArmR");yt&&V.push(yt),V.push(...pt(D))}else if(D==="legL"||D==="legR"){const yt=D==="legL"?"LegL":"LegR",bt=D==="legL"?"ShoeL":"ShoeR",Gt=D==="legL"?"SoleL":"SoleR",Bt=D==="legL"?a.FootL:a.FootR,re=D==="legL"?a.LegL:a.LegR,O=_(yt);O&&V.push(O);const Ce=_(bt),Vt=_(Gt),Lt=g(Bt,re);Ce&&V.push({geom:Ce.geom,color:Ce.color,offset:Lt}),Vt&&V.push({geom:Vt.geom,color:Vt.color,offset:Lt}),V.push(...pt(D))}const ot=I[D],et=mv(V);ot.geometry&&ot.geometry.dispose(),ot.geometry=et||new ge,ot.visible=!!et;const vt=X[D];vt&&(vt.geometry&&vt.geometry.dispose(),et&&et.attributes&&et.attributes.normal?(vt.geometry=Uu(et,.022),vt.visible=Ya):(vt.geometry=new ge,vt.visible=!1))},Jt=()=>{for(const D of Object.keys(B))Dt(D)};return H.setHair=D=>{const V=lt(D);return V===!1?(H.hairStyle="afro",Dt("head"),!1):(H.hairStyle=V?D==="bald"||D==="none"?"bald":D||"afro":"bald",Dt("head"),!0)},H.setAccessory=D=>{const V=D==null?[]:Array.isArray(D)?D.filter(Boolean):[D],ot=new Set;let et=!0;for(const Gt of V){const Bt=String(Gt).toLowerCase();c.acc.has(Bt)?ot.add(Bt):et=!1}const vt=H._accActive;H._accActive=ot;const yt=new Set;for(const Gt of[...vt,...ot]){const Bt=c.acc.get(Gt);if(Bt)for(const re of Object.keys(Bt.parts))yt.add(re)}for(const Gt of yt)Dt(Gt);const bt=[...ot];return H.accessory=bt.length?Array.isArray(D)?bt:bt[0]:null,et},H.setFace=(D="auto")=>{H.faceMode=D,Dt("head")},H.setHair(e.hairStyle||"afro"),e.accessory&&H.setAccessory(e.accessory),Dt("shorts"),Dt("torso"),Dt("armL"),Dt("armR"),Dt("legL"),Dt("legR"),x.scale.setScalar(u*(e.height??1)),H.setAppearance=({roster:D=e,team:V=n,index:ot=i}={})=>{if(h=uh({roster:D,team:V,index:ot}),H.hairStyle=D.hairStyle||"afro",H._accActive=new Set,D.accessory){const et=Array.isArray(D.accessory)?D.accessory:[D.accessory];for(const vt of et)c.acc.has(String(vt).toLowerCase())&&H._accActive.add(String(vt).toLowerCase());H.accessory=D.accessory}else H.accessory=null;Jt(),x.scale.setScalar(u*(D.height??1))},Tl.add(H),H}function vv(r){const t=(a,l,c,h)=>{const u=new Re(a,l,6,1),f=u.attributes.position;for(let d=0;d<f.count;d++){const m=f.getX(d),_=f.getY(d),g=.221*Math.sqrt(Math.max(.15,1-m/.315*(m/.315))),p=(h?1:-1)*(g+.008);f.setXYZ(d,h?m:-m,_+c,p)}return f.needsUpdate=!0,u.computeBoundingSphere(),u},e=t(.27,.27,.15,!0),n=t(.33,.33,.16,!1),i=vi([e,n],!1);e.dispose(),n.dispose();const s=new se({map:r,transparent:!0,toneMapped:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Oe}),o=new St(i,s);return o.name="Number",o.userData.noGhost=!0,o.renderOrder=1,o}async function yv(r={}){const t=r.url||Pu,e=r.partsUrl||bl,n=r.decimate,[i,s]=await Promise.all([hv(t,{decimate:n}),r.parts!==void 0?Promise.resolve(r.parts):fv(e,{decimate:n})]);return i?xv(i,{...r,parts:s}):null}function Uu(r,t=.014){const e=r.clone(),n=e.attributes.position,i=e.attributes.normal;if(!n||!i)return e;for(let s=0;s<n.count;s++)n.setXYZ(s,n.getX(s)+i.getX(s)*t,n.getY(s)+i.getY(s)*t,n.getZ(s)+i.getZ(s)*t);return n.needsUpdate=!0,e}function gh(r){r&&(Tl.delete(r),r.root&&r.root.parent&&r.root.parent.remove(r.root),r.root.traverse(t=>{t.isMesh&&(t.geometry&&t.geometry.dispose(),t.material&&t.material!==Lu()&&t.material!==wl()&&(t.material.map&&t.material.userData&&t.material.userData.ownsMap&&t.material.map.dispose(),t.material.dispose()))}))}const _h="bounce-quality",qo={high:{key:"high",label:"高",crowd:9999,headSeg:[8,6],hairSeg:[8,6],floorW:2048,dpr:2,aa:!0,lights:4,fog:[30,80],vignette:!0,outlines:!0},med:{key:"med",label:"中",crowd:360,headSeg:[8,5],hairSeg:[8,5],floorW:1024,dpr:1.5,aa:!0,lights:3,fog:[28,72],vignette:!0,outlines:!0},low:{key:"low",label:"低",crowd:240,headSeg:[6,4],hairSeg:[6,4],floorW:1024,dpr:1,aa:!1,lights:2,fog:[26,64],vignette:!1,outlines:!1}},Yo=["auto","high","med","low"];class Mv{constructor(){this.mode="auto",this.tierKey="med",this.tier=qo.med,this.fps=null,this.game=null,this._subs=[],this._probing=!1,this._autoTier=null}init(t){this.game=t;let e=null;try{e=wu(_h,null)}catch{}this.mode=Yo.includes(e)?e:"auto";let n=null;try{n=new URLSearchParams(window.location.search).get("q")}catch{}return this._urlOverride=Yo.includes(n)?n:null,this._urlOverride?(this._apply(this._urlOverride==="auto"?"med":this._urlOverride),this._urlOverride==="auto"&&this._startProbe()):this.mode==="auto"?(this._apply("med"),this._startProbe()):this._apply(this.mode),this}setMode(t){if(Yo.includes(t)){this.mode=t,this._urlOverride=null;try{Eu(_h,t)}catch{}t==="auto"?(this._autoTier=null,this._probing=!1,this._apply("med"),this._startProbe()):(this._probing=!1,this._autoTier=null,this._apply(t))}}subscribe(t){return this._subs.push(t),()=>{const e=this._subs.indexOf(t);e>=0&&this._subs.splice(e,1)}}snapshot(){return{mode:this.mode,tierKey:this.tierKey,tier:this.tier,fps:this.fps}}_emit(){for(const t of this._subs)try{t(this.mode,this.tierKey,this.tier)}catch{}}_startProbe(){if(this._probing)return;this._probing=!0;let t=0,e=0,n=!1;const i=performance.now();let s=i;const o=()=>{this._probing=!1;const l=e>0?t*1e3/e:0;this.fps=Math.round(l*10)/10,this._autoTier=l<=30?"low":l<=50?"med":"high",this.mode==="auto"&&this._apply(this._autoTier)},a=l=>{if(!this._probing||this.mode!=="auto"){this._probing=!1;return}const c=l-s;if(s=l,document.hidden){t=0,e=0,n=!1,s=l,requestAnimationFrame(a);return}if(n?c>0&&(t++,e+=Math.min(c,1e3)):n=!0,t>=30||e>=1400&&t>=3||l-i>2500&&t>=1){o();return}requestAnimationFrame(a)};requestAnimationFrame(a)}_apply(t){const e=qo[t]||qo.med;this.tierKey=e.key,this.tier=e;const n=document.body;n&&(n.classList.remove("q-high","q-med","q-low"),n.classList.add("q-"+e.key));const i=this.game;if(i){const s=i.renderer;if(s){s.shadowMap&&(s.shadowMap.enabled=!1);let o=Math.min(window.devicePixelRatio||1,e.dpr);typeof window<"u"&&window.xhs&&(o=Math.min(o,1.5)),s.setPixelRatio(o)}try{i.arena&&typeof i.arena.setQuality=="function"&&i.arena.setQuality(e)}catch(o){console.warn("[quality] arena.setQuality failed",o)}try{iv(e.outlines!==!1)}catch(o){console.warn("[quality] outline toggle failed",o)}}this._emit()}}const qi=new Mv,xh={auto:"按设备性能自动选择，推荐",high:"最清晰，适合新设备与桌面",med:"清晰与流畅兼顾",low:"优先流畅，弱机与串流推荐"},Sv={auto:"自动",high:"高",med:"中",low:"低"};class bv{constructor(){const t=e=>document.getElementById(e);this.el={hud:t("hud"),scoreHou:t("score-hou"),scoreBos:t("score-bos"),clock:t("clock"),quarter:t("quarter"),shotclock:t("shotclock"),blkHou:t("blk-hou"),blkBos:t("blk-bos"),banner:t("banner"),bannerMain:t("banner-main"),bannerSub:t("banner-sub"),toast:t("toast"),hint:t("hint"),hintTitle:t("hint-title"),hintSub:t("hint-sub"),fxLayer:t("fx-layer"),topbar:t("topbar"),btnSound:t("btn-sound"),btnPause:t("btn-pause"),touchUI:t("touch-ui"),joystick:t("joystick"),knob:t("knob"),btnShoot:t("btn-shoot"),shootLabel:t("shoot-label"),btnPass:t("btn-pass"),passLabel:t("pass-label"),tipPass:t("tip-pass"),tipShoot:t("tip-shoot"),btnSprint:t("btn-sprint"),overlayTitle:t("overlay-title"),overlayPause:t("overlay-pause"),overlayBreak:t("overlay-break"),overlayOver:t("overlay-over"),pauseScore:t("pause-score"),breakTitle:t("break-title"),breakScore:t("break-score"),breakSub:t("break-sub"),resultKicker:t("result-kicker"),resultTitle:t("result-title"),resBos:t("res-bos"),resHou:t("res-hou"),resultMvp:t("result-mvp"),recordText:t("record-text")},document.querySelectorAll(".shield").forEach(e=>{e.innerHTML=gx(e.dataset.team)}),this.meter=document.createElement("div"),this.meter.className="meter",this.meter.innerHTML='<div class="zone"></div><div class="fill"></div><div class="head"></div><div class="label">蓄力</div>',this.el.fxLayer.appendChild(this.meter),this.meterFill=this.meter.querySelector(".fill"),this.meterHead=this.meter.querySelector(".head"),this.meterLabel=this.meter.querySelector(".label"),this.selectedDiff="normal",this.isTouch=!1,this._last={},this._bannerOutT=null,this._bannerHideT=null,this._toastT=null,this._popupCount=0,this._qualityBtns=[],this._qualityDescs=[],this._meterCache={visible:!1,x:null,y:null,pct:null,good:null},this._shootMode="shoot",this._qualityWired=!1}bind(t,e,n){const i=this.el,s=document.getElementById("diff-seg");s.querySelectorAll("button").forEach(l=>{l.addEventListener("click",()=>{e.init(),e.uiClick(),this.selectedDiff=l.dataset.diff,s.querySelectorAll("button").forEach(c=>c.classList.toggle("active",c===l))})}),document.getElementById("btn-start").addEventListener("click",()=>{e.init(),e.uiClick(),t.startGame(this.selectedDiff)}),document.getElementById("btn-resume").addEventListener("click",()=>{e.uiClick(),t.togglePause(),t.paused||e.wake()}),document.getElementById("btn-restart").addEventListener("click",()=>{e.uiClick(),t.restart()}),document.getElementById("btn-quit").addEventListener("click",()=>{e.uiClick(),t.quitToTitle()}),document.getElementById("btn-again").addEventListener("click",()=>{e.uiClick(),t.restart()}),document.getElementById("btn-back-title").addEventListener("click",()=>{e.uiClick(),t.quitToTitle()}),i.btnSound.addEventListener("click",()=>{e.init();const l=!e.muted;e.setMuted(l),e.uiClick(),this.setSoundIcon(l)}),i.btnPause.addEventListener("click",()=>{e.uiClick(),t.togglePause(),t.paused||e.wake()});const o=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),a=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);this.isTouch=o||!a&&("ontouchstart"in window||(navigator.maxTouchPoints||0)>0),document.body.classList.toggle("touch",this.isTouch),n.attachTouch({joystick:i.joystick,knob:i.knob,shootBtn:i.btnShoot,passBtn:i.btnPass,sprintBtn:i.btnSprint,isTouchDevice:this.isTouch}),this._bindQuality(e)}_bindQuality(t){if(!this._qualityWired){this._qualityWired=!0,this._qualityBtns=Array.from(document.querySelectorAll("[data-quality-seg] button")),this._qualityDescs=Array.from(document.querySelectorAll("[data-quality-desc]"));for(const e of this._qualityBtns)e.addEventListener("click",()=>{t.init(),t.uiClick();const n=e.dataset.q;qi.setMode(n),this.toast("画质："+(Sv[n]||"自动"),1400)});qi.subscribe(e=>this.refreshQualityUI(e)),this.refreshQualityUI(qi.mode)}}refreshQualityUI(t=qi.mode){for(const n of this._qualityBtns)n.classList.toggle("active",n.dataset.q===t);const e=xh[t]||xh.auto;for(const n of this._qualityDescs)n.textContent!==e&&(n.textContent=e)}setTouchVisible(t){this.el.touchUI.classList.toggle("hidden",!t)}setPauseButtonVisible(t){this.el.btnPause.classList.toggle("hidden",!t)}setSoundIcon(t){this.el.btnSound.textContent=t?"🔇":"🔊"}showScreen(t){const e={title:this.el.overlayTitle,pause:this.el.overlayPause,break:this.el.overlayBreak,over:this.el.overlayOver};for(const n of Object.keys(e))e[n].classList.toggle("hidden",n!==t)}showHud(t){this.el.hud.classList.toggle("hidden",!t)}updateHud({bos:t,hou:e,clock:n,quarterLabel:i,shotClock:s,possTeam:o,clockLow:a=!1,shotLow:l=!1}){const c=this._last;c.bos!==t&&(this.el.scoreBos.textContent=t,c.bos=t),c.hou!==e&&(this.el.scoreHou.textContent=e,c.hou=e);const h=n<=0?"0.0":Math.min(n,99.9).toFixed(1);c.clock!==h&&(this.el.clock.textContent=h,c.clock=h),c.clockLow!==a&&(this.el.clock.classList.toggle("low",a),c.clockLow=a),c.quarter!==i&&(this.el.quarter.textContent=i,c.quarter=i);const u=Math.max(0,Math.ceil(s)),f=`00:${String(u).padStart(2,"0")}`;c.shot!==f&&(this.el.shotclock.textContent=f,c.shot=f),c.shotLow!==l&&(this.el.shotclock.classList.toggle("low",l),c.shotLow=l),c.poss!==o&&(this.el.blkBos.classList.toggle("has-ball",o==="BOS"),this.el.blkHou.classList.toggle("has-ball",o==="HOU"),c.poss=o)}bumpTeam(t){const e=t==="BOS"?this.el.blkBos:this.el.blkHou;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),setTimeout(()=>e.classList.remove("bump"),500)}banner(t,e="",n=""){const i=this.el.banner;clearTimeout(this._bannerOutT),clearTimeout(this._bannerHideT),i.className=n||"",this.el.bannerMain.textContent=t,this.el.bannerSub.textContent=e,i.classList.remove("hidden","out"),i.style.animation="none",i.offsetWidth,i.style.animation="",this._bannerOutT=setTimeout(()=>{i.classList.add("out")},1150),this._bannerHideT=setTimeout(()=>{i.classList.add("hidden")},1480)}toast(t,e=1400){const n=this.el.toast;clearTimeout(this._toastT),n.textContent=t,n.classList.remove("hidden"),this._toastT=setTimeout(()=>n.classList.add("hidden"),e)}hideTransient(){clearTimeout(this._bannerOutT),clearTimeout(this._bannerHideT),clearTimeout(this._toastT),this.el.banner.classList.add("hidden"),this.el.toast.classList.add("hidden"),this.hideHint(),this.updateMeter({visible:!1})}showHint(t,e=""){const n=this.el.hint;n&&(this.el.hintTitle.textContent!==t&&(this.el.hintTitle.textContent=t),this.el.hintSub.textContent!==e&&(this.el.hintSub.textContent=e),n.classList.remove("hidden"))}hideHint(){var t;(t=this.el.hint)==null||t.classList.add("hidden")}popup(t,e,n,i=""){if(this._popupCount>14)return;const s=document.createElement("div");s.className="popup "+i,s.textContent=t,s.style.left=Math.max(6,Math.min(94,e))+"%",s.style.top=Math.max(8,Math.min(92,n))+"%",this.el.fxLayer.appendChild(s),this._popupCount++;const o=()=>{s.parentNode&&s.parentNode.removeChild(s),this._popupCount=Math.max(0,this._popupCount-1)};s.addEventListener("animationend",o),setTimeout(o,1200)}updateMeter({visible:t,value:e=0,xPct:n=50,yPct:i=50,sweetMin:s,sweetMax:o}){const a=this.meter,l=this._meterCache;if(!t){l.visible!==!1&&(l.visible=!1,a.style.display="none");return}l.visible!==!0&&(l.visible=!0,a.style.display="block");const c=Number.isFinite(s)?s:cs.sweetMin,h=Number.isFinite(o)?o:cs.sweetMax,u=Math.round(Math.max(0,Math.min(100,c/1.06*100))*10)/10,f=Math.round(Math.max(0,Math.min(100-u,(h-c)/1.06*100))*10)/10;(l.zb!==u||l.zh!==f)&&(l.zb=u,l.zh=f,a.style.setProperty("--zb",String(u)),a.style.setProperty("--zh",String(f)));const d=Math.round(n*10)/10,m=Math.round(i*10)/10;(l.x!==d||l.y!==m)&&(l.x=d,l.y=m,a.style.left=d+"%",a.style.top=m+"%");const _=Math.max(0,Math.min(e,1.06)),g=Math.round(Math.min(100,_/1.06*100)*2)/2;l.pct!==g&&(l.pct=g,a.style.setProperty("--p",String(g)));const p=e>=c&&e<=h;l.good!==p&&(l.good=p,this.meterFill.classList.toggle("good",p),this.meterLabel.textContent=p?"绿区！松手":"蓄力…",this.meterLabel.style.color=p?"#7dffae":"#ffffff")}showPause(t,e=""){t?(this.el.pauseScore.textContent=e,this.showScreen("pause")):this.showScreen(null)}showBreak(t,e,n="下一节即将开始…"){this.el.breakTitle.textContent=t,this.el.breakScore.textContent=e,this.el.breakSub.textContent=n,this.showScreen("break")}showGameOver({title:t,kicker:e="FINAL",scores:n,stats:i,userWin:s,tie:o=!1,mvp:a=null}){this.el.resultKicker.textContent=e,this.el.resultTitle.textContent=t,this.el.resultTitle.classList.toggle("lose",!s&&!o),this.el.resBos.textContent=n.BOS,this.el.resHou.textContent=n.HOU;const l=this.el.resultMvp;l&&(a&&(a.team==="BOS"||a.team==="HOU")&&Number.isFinite(Number(a.points))?(l.textContent=`本场 MVP：${a.team} ${a.number??""} 号 · ${Number(a.points)} 分`.replace(/\s+号/," 号"),l.classList.remove("hidden","bos","hou"),l.classList.add(a.team==="BOS"?"bos":"hou")):l.classList.add("hidden"));const c=u=>`${i[u].fgm}/${i[u].fga}`,h=u=>`${i[u].tpm}/${i[u].tpa}`;document.getElementById("st-bos-fg").textContent=c("BOS"),document.getElementById("st-bos-3p").textContent=h("BOS"),document.getElementById("st-bos-stl").textContent=i.BOS.stl,document.getElementById("st-bos-blk").textContent=i.BOS.blk,document.getElementById("st-hou-fg").textContent=c("HOU"),document.getElementById("st-hou-3p").textContent=h("HOU"),document.getElementById("st-hou-stl").textContent=i.HOU.stl,document.getElementById("st-hou-blk").textContent=i.HOU.blk,this.showScreen("over")}updateRecord(t){this.el.recordText.textContent=`战绩 ${t.wins} 胜 ${t.losses} 负`}setShootMode(t){const e=t==="steal"?"steal":"shoot";if(this._shootMode===e)return;this._shootMode=e;const n=this.el.btnShoot;n.dataset.mode=e;const i=e==="steal"?"抢断":"投篮";this.el.shootLabel.textContent=i,n.setAttribute("aria-label",i),n.setAttribute("title",e==="steal"?"抢断（空格 / J）":"投篮（空格 / J）"),this.el.tipShoot&&(this.el.tipShoot.textContent="空格 / J");const s=e==="steal"?"切人":"传球";this.el.passLabel?this.el.passLabel.textContent=s:this.el.btnPass.textContent=s,this.el.btnPass.setAttribute("aria-label",s),this.el.btnPass.setAttribute("title",e==="steal"?"切人（F / E / K）":"传球（E / K）"),this.el.tipPass&&(this.el.tipPass.textContent=e==="steal"?"E / K / F":"E / K"),this.el.btnPass.classList.remove("dim")}}const Tv=.9,vh={BOS:{0:{hairStyle:"afro",accessory:["hairpin","torso_shoulder","shorts_belt"]},1:{hairStyle:"pony",accessory:["wristband_r","sock"]},2:{hairStyle:"short",accessory:["headband","wristband_l"]}},HOU:{0:{hairStyle:"slick",accessory:["goggles","legging"]},1:{hairStyle:"bald",accessory:["headband","sock"]},2:{hairStyle:"braids",accessory:["knee","torso_shoulder","shorts_belt"]}}};function yh(r){r&&r.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()})}let Ko=null,jo=null,$o=null,Zo=null;function wv(){return $o||($o=new _u({vertexColors:!0,shininess:30,specular:3355443})),$o}function Ev(){return Zo||(Zo=new se({vertexColors:!0})),Zo}const Jo=1708560;function Av(r,t,e){let n=(t-r+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),r+n*e}function Nu(r=[0,0,0],t=[0,0,0],e=[1,1,1]){const n=new Ft;return n.compose(new P(r[0],r[1],r[2]),new vn().setFromEuler(new Ke(t[0],t[1],t[2])),new P(e[0],e[1],e[2])),n}function zt(r,t,e,n,i){return{geo:r,color:t,matrix:Nu(e,n,i)}}function Rv(r){const t=[];for(const n of r){let i=n.geo;if(i.index){const l=i.toNonIndexed();i.dispose(),i=l}i.applyMatrix4(n.matrix);const s=new wt(n.color),o=i.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=s.r,a[l*3+1]=s.g,a[l*3+2]=s.b;i.setAttribute("color",new be(a,3));for(const l of Object.keys(i.attributes))l!=="position"&&l!=="normal"&&l!=="color"&&i.deleteAttribute(l);t.push(i)}if(!t.length)return null;if(t.length===1)return t[0];const e=vi(t,!1);for(const n of t)n.dispose();return e||(console.warn("[character] mergeGeometries failed"),null)}function Cv(r){const t=r.map(({w:n,h:i,pos:s,rot:o})=>{const a=new Re(n,i);return a.applyMatrix4(Nu(s,o)),a}),e=vi(t,!1);for(const n of t)n.dispose();return e}function Pv(r,t,e,n){const i=r.skin,s=r.hair,o=e.jersey,a=e.shorts,l=e.trim,c=n===0?16777215:15921906,h=n===0?e.color:2237996,u=[zt(new Un(.235,.268,.24,16),a,[0,.47,0],[0,0,0],[1,1,.82]),zt(new Un(.272,.276,.032,16),l,[0,.365,0],[0,0,0],[1,1,.82]),zt(new Un(.242,.246,.04,16),l,[0,.585,0],[0,0,0],[1,1,.82]),zt(new $t(.04,.22,.13),l,[-.25,.47,.01],[0,0,-.05]),zt(new $t(.04,.22,.13),l,[.25,.47,.01],[0,0,.05]),zt(new $i(.225,.2,8,18),o,[0,.77,0],[0,0,0],[1,1,.72]),zt(new $t(.028,.34,.115),l,[-.228,.77,0],[0,0,.04]),zt(new $t(.028,.34,.115),l,[.228,.77,0],[0,0,-.04]),zt(new Fe(.086,.022,7,16),l,[-.232,.955,0],[0,0,Math.PI/2]),zt(new Fe(.086,.022,7,16),l,[.232,.955,0],[0,0,Math.PI/2]),zt(new Fe(.118,.03,7,18),l,[0,.995,0],[Math.PI/2,0,0]),zt(new $t(.028,.13,.022),l,[-.045,.925,.166],[0,0,-.42]),zt(new $t(.028,.13,.022),l,[.045,.925,.166],[0,0,.42])],f=[zt(new Ee(.29,18,14),i,[0,0,0],[0,0,0],[1,.97,1]),zt(new Ee(.06,8,6),i,[-.28,-.01,0]),zt(new Ee(.06,8,6),i,[.28,-.01,0]),zt(new $t(.075,.018,.02),s,[-.1,.092,.252],[0,0,.12]),zt(new $t(.075,.018,.02),s,[.1,.092,.252],[0,0,-.12])],d=r.hairStyle;f.push(zt(new Ee(.04,8,8),i,[0,-.025,.292],[0,0,0],[.85,.8,.75])),d==="afro"?f.push(zt(new Ee(.33,18,14),s,[0,.085,-.035],[0,0,0],[1.04,.94,1.02]),zt(new Ee(.16,12,10),s,[-.245,-.03,.02],[0,0,0],[.85,1.05,.9]),zt(new Ee(.16,12,10),s,[.245,-.03,.02],[0,0,0],[.85,1.05,.9])):d==="short"?f.push(zt(new Ee(.305,18,12,0,Math.PI*2,0,Math.PI*.58),s,[0,.025,-.008],[-.32,0,0]),zt(new $t(.035,.12,.055),s,[-.27,.035,.06],[0,0,.08]),zt(new $t(.035,.12,.055),s,[.27,.035,.06],[0,0,-.08])):d==="bald"&&f.push(zt(new Ee(.298,16,8,0,Math.PI*2,Math.PI*.42,Math.PI*.16),s,[0,0,0],[.4,0,0]),zt(new Fe(.15,.022,6,14,Math.PI),s,[0,-.085,.235],[.2,0,Math.PI])),r.accessory==="headband"?f.push(zt(new Fe(.284,.045,8,24),l,[0,.092,0],[Math.PI/2-.08,0,0],[1,1,.92])):n===0&&f.push(zt(new Fe(.19,.028,8,18,Math.PI),l,[0,.24,.06],[.35,0,0],[1,1,1]));const m=[zt(new Ee(.036,8,8),Jo,[-.098,.015,.262],[0,0,0],[.85,1.15,.6]),zt(new Ee(.036,8,8),Jo,[.098,.015,.262],[0,0,0],[.85,1.15,.6]),zt(new Fe(.05,.012,6,12,Math.PI),Jo,[0,-.085,.262],[.15,0,Math.PI])],_=()=>[zt(new $i(.072,.24,5,10),i,[0,-.17,0]),zt(new Ee(.082,10,8),i,[0,-.36,0]),zt(new Un(.09,.102,.15,12),o,[0,-.065,0]),zt(new Fe(.096,.022,6,14),l,[0,-.14,0],[Math.PI/2,0,0]),zt(new Fe(.076,.03,7,14),l,[0,-.285,0],[Math.PI/2,0,0])],g=_(),p=_(),x=()=>[zt(new $i(.088,.2,5,10),i,[0,-.17,0]),zt(new Un(.086,.092,.11,10),16053492,[0,-.265,0]),zt(new Fe(.09,.02,6,12),e.color,[0,-.222,0],[Math.PI/2,0,0]),zt(new $t(.19,.13,.31),c,[0,-.355,.05]),zt(new Ee(.095,10,8),c,[0,-.355,.19],[0,0,0],[1,.68,1]),zt(new $t(.2,.045,.36),h,[0,-.415,.07]),zt(new $t(.2,.055,.11),e.color,[0,-.348,.12]),zt(new $t(.14,.075,.03),e.color,[0,-.33,-.105])],M=x(),v=x();return{body:u,head:f,eyes:m,armL:g,armR:p,legL:M,legR:v,number:[{w:.28,h:.28,pos:[0,.76,.176],rot:[0,0,0]},{w:.34,h:.34,pos:[0,.77,-.176],rot:[0,Math.PI,0]}],meshesMode:!1}}function ui(r,t,e){if(!t||!t.length)return;const n=Rv(t);if(!n)return;const i=new St(n,e);r.add(i)}class Lv{constructor({teamId:t,teamConf:e,roster:n,index:i,isUser:s=!1,scene:o}){this.teamId=t,this.team=e,this.number=n.number,this.index=i,this.isUser=s,this.heightScale=n.height||1,this.pos=new P(0,0,0),this.vel=new P,this.facing=0,this.facingTarget=0,this.stamina=100,this.phase=Math.random()*Math.PI*2,this.state="idle",this.actionT=0,this.actionDur=1,this.jumpY=0,this.hasBall=!1,this.charging=!1,this.charge=0,this.dribblePhase=0,this.dribbleAmp=1,this.root=new fe,this.root.position.copy(this.pos),this.body=new fe,this.root.add(this.body),Ko||(Ko=bu()),this.shadow=new St(new Re(1.05,.78),new se({map:Ko,transparent:!0,depthWrite:!1,toneMapped:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.022,this.shadow.renderOrder=2,this.root.add(this.shadow);const a=Pv(n,t,e,i),l=wv();ui(this.body,a.body,l),this._addOutline(this.body,.02);const c=fx(n.number,"#ffffff",t==="BOS"?"#063a22":"#4a0c0c"),h=new se({map:c,transparent:!0,toneMapped:!1,depthWrite:!1}),u=Cv(a.number);if(u){const f=new St(u,h);this.body.add(f)}this._numMat=h,this._numTex=c,this._disposed=!1,this._formaRig=null,this._formaFailed=!1,this.useForma=!1,this._p1BaseY=2.12,this.head=new fe,this.head.position.y=1.185,this.body.add(this.head),ui(this.head,a.head,l),this._addOutline(this.head,.018),ui(this.head,a.eyes,Ev()),this.armL=new fe,this.armL.position.set(-.285,.915,0),ui(this.armL,a.armL,l),this.armL.userData.side=-1,this.armR=new fe,this.armR.position.set(.285,.915,0),ui(this.armR,a.armR,l),this.armR.userData.side=1,this.body.add(this.armL,this.armR),this.legL=new fe,this.legL.position.set(-.13,.42,0),ui(this.legL,a.legL,l),this.legL.userData.side=-1,this.legR=new fe,this.legR.position.set(.13,.42,0),ui(this.legR,a.legR,l),this.legR.userData.side=1,this.body.add(this.legL,this.legR),this.body.scale.setScalar(this.heightScale),this.bodyBaseY=0,jo||(jo=dx()),this.p1=new lu(new ll({map:jo,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.p1.scale.set(.95,.59,1),this.p1.position.set(0,2.12,0),this.p1.renderOrder=20,this.p1.visible=!1,this.root.add(this.p1),this.ring=this.buildRing(),this.ring.visible=!1,o.add(this.root),o.add(this.ring),this._loadForma(n)}_addOutline(t,e){const n=t.children.find(s=>s.isMesh);if(!n||!n.geometry)return;const i=new St(Uu(n.geometry,e),wl());i.userData.isOutline=!0,t.add(i)}async _loadForma(t){try{const e=vh[this.teamId]&&vh[this.teamId][this.index],n={hairStyle:t.hairStyle||"afro",accessory:t.accessory||null},i={...t,...n,...e||{}},s=await yv({roster:i,team:this.team,index:this.index,isUser:this.isUser,scale:Tv,numberTexture:this._numTex});if(!s){this._formaFailed=!0;return}if(this._disposed){gh(s);return}this._applyForma(s)}catch(e){this._formaFailed=!0,console.warn("[character] Forma 模型接入失败，保留程序化角色：",e&&e.message?e.message:e)}}_applyForma(t){this.root.remove(this.body),yh(this.body),this._numMat&&(this._numMat.dispose(),this._numMat=null),this._formaRig=t,this.useForma=!0,this.formaRig=t,this.root.add(t.body),this.body=t.body,this.torso=t.torso,this.head=t.head,this.armL=t.armL,this.armR=t.armR,this.legL=t.legL,this.legR=t.legR,this.footL=t.footL,this.footR=t.footR,this._p1BaseY=.555+1.76*t.body.scale.y,this.p1&&(this.p1.position.y=this._p1BaseY)}buildRing(){const t=new fe,e=new St(new ml(.52,32),new se({color:3116287,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.y=.03,e.renderOrder=4,t.add(e);const n=new St(new qs(.54,.68,36),new se({color:3116287,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1,side:Oe}));n.rotation.x=-Math.PI/2,n.position.y=.032,n.renderOrder=5,t.add(n);const i=new St(new qs(.44,.49,32),new se({color:9421055,transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1,side:Oe}));return i.rotation.x=-Math.PI/2,i.position.y=.033,i.renderOrder=5,t.add(i),t.userData.outer=n,t}setControlled(t){this.p1.visible=t,this.ring.visible=t}playAction(t,e){this.state=t,this.actionT=e,this.actionDur=e}faceDir(t,e){Math.abs(t)+Math.abs(e)>1e-4&&(this.facingTarget=Math.atan2(t,e))}teleport(t,e){this.pos.set(t,0,e),this.vel.set(0,0,0)}get forwardVec(){return new P(Math.sin(this.facing),0,Math.cos(this.facing))}get rightVec(){return new P(Math.cos(this.facing),0,-Math.sin(this.facing))}update(t){let e=1;this.state!=="idle"&&(this.actionT-=t,e=1-Math.max(this.actionT,0)/this.actionDur,this.actionT<=0&&(this.state="idle")),this.facing=Av(this.facing,this.facingTarget,1-Math.exp(-t*14));const n=Math.hypot(this.vel.x,this.vel.z),i=Math.min(n/4.6,1);this.phase+=t*(3.2+n*2.25),this.hasBall&&n<1.5&&!this.charging&&(this.phase+=t*4);const s=performance.now()/1e3;let o=0,a=0,l=0,c=0,h=0,u=0,f=0,d=-.16,m=.16,_=0,g=0,p=0,x=0;const M=Math.sin(this.phase),v=Math.sin(this.phase*2);if(this.charging){const R=Math.min(this.charge,1);o=-.055-R*.07,a=-.06-R*.06,c=.38+R*.2,h=-.12-R*.1,u=-1.1-R*.35,f=-1.1-R*.35,d=-.32,m=.32,p=-.05}else if(this.state==="shoot"){const R=Math.sin(Math.min(e/.55,1)*Math.PI*.5),S=e>.45?(e-.45)/.55:0;c=.16-R*.1+S*.18,h=-.2+R*.1+S*.1,u=-2.45+S*.35,f=-2.85+S*.9,d=-.22,m=.2,g=0,a=-.04+S*.05,p=-.12+S*.08}else if(this.state==="dunk"){const R=Math.sin(Math.min(e/.55,1)*Math.PI*.5),S=e>.55?1:0;a=.1-S*.12,c=.55*R-.25*S,h=-.5*R+.35*S,f=-3+S*.9,m=.18,u=-.5,d=-.7,p=-.1}else if(this.state==="steal"){const R=Math.sin(Math.min(e/.6,1)*Math.PI);a=.42*R,o=-.08*R,f=-1.55*R-.2,m=.05,u=.5*R,d=-.4,c=.5*R,h=-.35*R}else if(this.state==="stumble"){const R=Math.sin(Math.min(e/.7,1)*Math.PI);a=-.35*R,l=Math.sin(e*14)*.14*R,d=-.9*R,m=.9*R,c=-.4*R,h=.4*R}else if(this.state==="celebrate"){const R=Math.sin(e*Math.PI);u=-2.7+Math.sin(s*12)*.2,f=-2.7+Math.sin(s*12+1.2)*.2,d=-.35,m=.35,c=Math.sin(s*10)*.25*R,h=-c,o=Math.abs(Math.sin(s*8))*.06*R}else if(this.state==="receive"){const R=Math.sin(Math.min(e/.5,1)*Math.PI);u=-1*R,f=-1*R,d=-.25,m=.25}else if(i>.08){const R=i;c=M*.95*R,h=-M*.95*R,o=Math.abs(v)*.035*R,a=.16*R,this.hasBall?(f=-.45+Math.sin(this.dribblePhase)*.65*this.dribbleAmp,m=.42,u=-M*.55*R-.25,d=-.55,o+=Math.abs(Math.sin(this.dribblePhase))*.02):(u=-M*.8*R,f=M*.8*R,d=-.28,m=.28),p=-a*.5}else{if(o=Math.sin(s*2.2+this.index)*.012,u=Math.sin(s*2.2+this.index)*.05,f=-Math.sin(s*2.2+this.index)*.05,this.hasBall){const R=Math.sin(this.dribblePhase);f=-.45+R*.65*this.dribbleAmp,m=.42,u=-.4,d=-.6,o+=Math.abs(R)*.015}c=0,h=0}this.legL.rotation.x=c,this.legR.rotation.x=h,this.armL.rotation.x=u,this.armR.rotation.x=f,this.armL.rotation.z=d,this.armR.rotation.z=m,this.armL.rotation.y=_,this.armR.rotation.y=g,this.body.rotation.x=a,this.body.rotation.z=l,this.head.rotation.x=p,this.head.rotation.y=x,this.body.position.y=this.bodyBaseY+this.jumpY+o;const L=Math.max(this.jumpY,0),E=Math.max(.45,1-L*.38);this.shadow.scale.set(E,E,1),this.shadow.material.opacity=Math.max(.35,1-L*.5),this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.facing,this.ring.position.set(this.pos.x,0,this.pos.z);const w=1+Math.sin(s*5.5)*.045;this.ring.scale.setScalar(w),this.p1.position.y=this._p1BaseY+Math.sin(s*3.4)*.05}dispose(t){this._disposed=!0,t.remove(this.root),t.remove(this.ring),this._formaRig?gh(this._formaRig):yh(this.body),this._numMat&&(this._numMat.dispose(),this._numMat=null)}}class Iv{constructor(t){this.radius=cs.ballRadius,this.pos=new P(0,1,0),this.vel=new P,this.state="loose",this.holder=null,this.flight=null,this.lastShotMeta=null,this.scoredOn=0,this.outOfBounds=!1,this.onEvent=null,this.group=new fe;const e=new Ae({color:15301154,roughness:.62,metalness:.05,emissive:3806720,emissiveIntensity:.35}),n=new St(new Ee(this.radius,20,16),e);this.group.add(n);const i=new se({color:2364424}),s=this.radius+.0025,o=new St(new Fe(s,.0065,6,26),i);o.rotation.x=Math.PI/2;const a=new St(new Fe(s,.0065,6,26),i);a.rotation.y=Math.PI/2;const l=new St(new Fe(s,.006,6,26),i);l.rotation.x=Math.PI/2,l.rotation.y=.6,l.scale.set(.7,1,.7),this.group.add(o,a,l),this.spin=new P(0,0,0),t.add(this.group),this.shadow=new St(new Re(.8,.8),new se({map:bu(),transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.024,this.shadow.renderOrder=3,t.add(this.shadow)}emit(t,e={}){this.onEvent&&this.onEvent(t,e)}get altitude(){return this.pos.y}attach(t){this.holder&&this.holder!==t&&(this.holder.hasBall=!1),this.state="held",this.holder=t,this.flight=null,this.scoredOn=0,this.outOfBounds=!1,t.hasBall=!0}detach(){this.holder&&(this.holder.hasBall=!1),this.holder=null}launchShot(t,e,n,i,s){this.detach(),this.state="shot",this.lastShotMeta=s,this.flight={type:"shot",from:t.clone(),to:e.clone(),T:Math.max(n,.25),t:0,arc:i,meta:s},this.pos.copy(t),this.vel.set(0,0,0),this.spin.set(-9,2,0),this.scoredOn=0,this.outOfBounds=!1,this.emit("shotLaunch",s)}launchPass(t,e,n,i,s){this.detach(),this.state="pass",this.flight={type:"pass",from:t.clone(),to:e.clone(),T:Math.max(n,.16),t:0,arc:i,receiver:s},this.pos.copy(t),this.spin.set(-6,1,0),this.scoredOn=0,this.outOfBounds=!1,this.emit("passLaunch",{receiver:s})}dropLoose(t=new P){this.detach(),this.state="loose",this.flight=null,this.vel.copy(t),this.emit("loose")}update(t){if(this.state==="held"){this.sync();return}if(this.state==="shot"||this.state==="pass"){const e=this.flight;e.t+=t;const n=Math.min(e.t/e.T,1);if(this.pos.x=e.from.x+(e.to.x-e.from.x)*n,this.pos.z=e.from.z+(e.to.z-e.from.z)*n,this.pos.y=e.from.y+(e.to.y-e.from.y)*n+e.arc*Math.sin(Math.PI*n),this.group.rotation.x+=t*10,this.group.rotation.z+=t*2,e.t>=e.T){const i=(e.to.x-e.from.x)/e.T,s=(e.to.z-e.from.z)/e.T,o=-e.arc*Math.PI/e.T;if(this.pos.copy(e.to),this.vel.set(i,o,s),e.type==="shot"){this.state="loose";const a=e.meta;this.flight=null,this.lastShotMeta=a,this.emit("shotReached",a)}else{const a=e.receiver;this.state="loose",this.flight=null,this.vel.multiplyScalar(.1),this.emit("passReached",{receiver:a,pos:this.pos.clone()})}}this.updateShadow(),this.sync();return}if(this.state==="loose"){const e=this.pos.y,n=this.pos.x;this.pos.z;const i=this.radius;if(this.vel.y-=cs.gravity*t,this.pos.addScaledVector(this.vel,t),this.pos.y<i){this.pos.y=i,this.vel.y<-1.2?(this.emit("bounce",{power:Math.min(-this.vel.y/9,1)}),this.vel.y=-this.vel.y*.64):this.vel.y=0,this.vel.y>-.4&&(this.vel.y=Math.max(this.vel.y,0)*.5),this.vel.x*=.88,this.vel.z*=.88;const o=Math.exp(-1.3*t);this.vel.y<=.01&&(this.vel.x*=o,this.vel.z*=o)}for(const o of[1,-1]){const a=o*$.backboardX,l=n*o-a,c=this.pos.x*o-a;Math.abs(this.pos.z)<$.backboardHalfW+i&&this.pos.y>$.backboardBottom-i&&this.pos.y<$.backboardTop+i&&(l>=i&&c<i?(this.pos.x=o*(a+i+.004),this.vel.x*o<0&&(this.vel.x=-this.vel.x*.56,this.vel.z*=.9,this.vel.y*=.94,this.emit("backboard",{power:Math.min(Math.abs(this.vel.x)/6,1)}))):l<=-i&&c>-i&&(this.pos.x=o*(a-i-.004),this.vel.x*o>0&&(this.vel.x=-this.vel.x*.56,this.vel.z*=.9,this.vel.y*=.94,this.emit("backboard",{power:Math.min(Math.abs(this.vel.x)/6,1)}))))}for(const o of[1,-1]){const a=o*$.rimX,l=0,c=this.pos.x-a,h=this.pos.z-l,u=Math.hypot(c,h);if(u>1e-4){const f=a+c/u*$.rimRadius,d=$.rimY,m=l+h/u*$.rimRadius,_=this.pos.x-f,g=this.pos.y-d,p=this.pos.z-m,x=Math.hypot(_,g,p),M=i+$.rimTube;if(x<M&&x>1e-5){const v=new P(_/x,g/x,p/x);this.pos.addScaledVector(v,M-x);const L=this.vel.dot(v);L<0&&(this.vel.addScaledVector(v,-1.52*L),this.vel.multiplyScalar(.95),this.emit("rim",{power:Math.min(Math.abs(L)/6,1)}))}}this.scoredOn!==o&&e>=$.rimY-.02&&this.pos.y<$.rimY&&this.vel.y<0&&u<$.rimRadius-.02&&(this.scoredOn=o,this.emit("score",{hoopDir:o,meta:this.lastShotMeta}))}!this.outOfBounds&&(Math.abs(this.pos.x)>$.halfX||Math.abs(this.pos.z)>$.halfZ)&&(this.outOfBounds=!0,this.emit("outOfBounds",{}));const s=Math.hypot(this.vel.x,this.vel.z);this.group.rotation.x+=t*(s*1.8+this.vel.y*.4),this.group.rotation.z+=t*1.2}this.updateShadow(),this.sync()}updateShadow(){const t=Math.max(this.pos.y,0),e=Math.max(.35,1-t*.1);this.shadow.position.set(this.pos.x,.024,this.pos.z),this.shadow.scale.set(e,e,1),this.shadow.material.opacity=Math.max(.15,.7-t*.05),this.shadow.visible=this.group.visible}sync(){this.group.position.copy(this.pos)}setVisible(t){this.group.visible=t,this.shadow.visible=t}}const zi={particles:120,rings:8,ribbons:6,ribbonPoints:10,ghosts:6},Yi={BOS:{tail:3800970,head:15269873},HOU:{tail:16742972,head:16769162}},Hi={width:.9,life:.22,maxLen:1.3};function Dv(r){return r&&typeof r=="object"?{tail:r.tail??3800970,head:r.head??15269873}:typeof r=="string"&&Yi[r]?Yi[r]:typeof r=="string"?Yi.BOS:typeof r=="number"?{tail:r,head:16777215}:Yi.BOS}function Uv(){const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d");t.translate(32,32);const e=31,n=7;t.beginPath();for(let o=0;o<8;o++){const a=o*Math.PI/4-Math.PI/2,l=o%2===0?e:n,c=Math.cos(a)*l,h=Math.sin(a)*l;o===0?t.moveTo(c,h):t.lineTo(c,h)}t.closePath();const i=t.createRadialGradient(0,0,0,0,0,e);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.5,"rgba(255,255,255,0.95)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fill();const s=new fs(r);return s.colorSpace=Te,s}class Nv{constructor(t){this.scene=t,this.time=0,this.glowTex=px("rgba(255,255,255,1)","rgba(255,255,255,0)"),this.starTex=Uv(),this.sprites=[],this.rings=[],this.pool=[],this.ringPool=[],this.ribbons=[],this.ghosts=[],this._ghostQueue=[],this._overlays=null,this._tmpColor=new wt;for(let e=0;e<zi.particles;e++){const n=new ll({map:this.glowTex,color:16777215,transparent:!0,opacity:0,blending:Fn,depthWrite:!1,toneMapped:!1}),i=new lu(n);i.visible=!1,i.renderOrder=8,t.add(i),this.pool.push({sprite:i,active:!1})}for(let e=0;e<zi.rings;e++){const n=new se({color:16777215,transparent:!0,opacity:0,blending:Fn,depthWrite:!1,side:Oe,toneMapped:!1}),i=new St(new qs(.8,1,36),n);i.rotation.x=-Math.PI/2,i.visible=!1,i.renderOrder=7,t.add(i),this.ringPool.push({mesh:i,active:!1,delay:0,opacity0:.9})}for(let e=0;e<zi.ribbons;e++)this.ribbons.push(this._createRibbon());for(let e=0;e<zi.ghosts;e++)this.ghosts.push(this._createGhost())}_acquire(){for(const t of this.pool)if(!t.active)return t.active=!0,t.sprite.visible=!0,t;return null}_particle({x:t,y:e,z:n,color:i,size:s,scaleEnd:o,life:a,fadePow:l=1,vx:c=0,vy:h=0,vz:u=0,gravity:f=0,star:d=!1,opacity:m=1}){const _=this._acquire();if(!_)return null;const g=_.sprite;return g.position.set(t,e,n),g.material.map=d?this.starTex:this.glowTex,g.material.color.setHex(i),g.material.opacity=m,g.scale.setScalar(s),_.life=a,_.maxLife=a,_.scale0=s,_.scale1=o,_.vx=c,_.vy=h,_.vz=u,_.gravity=f,_.fadePow=l,_}trail(t,e,n,i,s=.6,o=.3,a=0,l=.2,c=0){this._particle({x:t,y:e,z:n,color:i,size:s,scaleEnd:s*.15,life:o,fadePow:1.2,vx:a,vy:l,vz:c,gravity:0,opacity:.75})}burst(t,e,n,i=[16765773,16777215],s=14,o=3.2,a=7,l=.55,c={}){const h=!!c.star,u=c.starMix||0,f=c.spread??1,d=c.lifeScale??1;for(let m=0;m<s;m++){const _=Math.random()*Math.PI*2,g=Math.random()*Math.PI*.5,p=o*(.4+Math.random()*.8),x=l*(.6+Math.random()*.8),M=(.5+Math.random()*.45)*d;this._particle({x:t,y:e,z:n,color:i[Math.random()*i.length|0],size:x,scaleEnd:x*.2,life:M,fadePow:1,vx:Math.cos(_)*Math.cos(g)*p*.6*f,vz:Math.sin(_)*Math.cos(g)*p*.6*.6*f+.8,vy:Math.sin(g)*p+1.2,gravity:a,star:h||u>0&&Math.random()<u})}}stars(t,e,n,i=[16769126,16765773,16777215],s=28,o=4.2,a=.5,l={}){this.burst(t,e,n,i,s,o,l.gravity??3.6,a,{star:!0,spread:l.spread??1.1,lifeScale:l.lifeScale??1.35})}ring(t,e,n,i,s=.25,o=2.2,a=.45,l={}){let c=this.ringPool.find(h=>!h.active);if(!c){c=this.ringPool[0];for(const h of this.ringPool)h.life<c.life&&(c=h)}c.active=!0,c.mesh.position.set(t,e,n),c.mesh.material.color.setHex(i),c.opacity0=l.opacity??.9,c.mesh.material.opacity=0,c.mesh.scale.setScalar(s),c.life=a,c.maxLife=a,c.s0=s,c.s1=o,c.delay=l.delay??0,c.mesh.visible=c.delay<=0,c.delay<=0&&(c.mesh.material.opacity=c.opacity0)}_createRibbon(){const t=zi.ribbonPoints,e=new ge,n=new Float32Array(t*2*3),i=new Float32Array(t*2*4);e.setAttribute("position",new be(n,3).setUsage(Vr)),e.setAttribute("color",new be(i,4).setUsage(Vr));const s=[];for(let l=0;l<t-1;l++){const c=l*2;s.push(c,c+1,c+2,c+1,c+3,c+2)}e.setIndex(s),e.setDrawRange(0,0);const o=new se({vertexColors:!0,transparent:!0,depthWrite:!1,blending:gi,side:Oe,toneMapped:!1}),a=new St(e,o);return a.frustumCulled=!1,a.renderOrder=6,a.visible=!1,this.scene.add(a),{mesh:a,geom:e,pos:n,col:i,s:new Float32Array(t*4),count:0,active:!1,key:null,width:Hi.width,life:Hi.life,maxLen:Hi.maxLen,cTail:new wt(Yi.BOS.tail),cHead:new wt(Yi.BOS.head)}}ribbon(t,e,n,i,s="BOS",o={}){let a=this.ribbons.find(f=>f.active&&f.key===t);if(!a){if(a=this.ribbons.find(f=>!f.active),!a){a=this.ribbons[0];for(const f of this.ribbons){const d=f.count?f.s[(f.count-1)*4+3]:-1,m=a.count?a.s[(a.count-1)*4+3]:-1;d<m&&(a=f)}}a.key=t,a.count=0,a.active=!0}const l=Dv(s);a.cTail.setHex(l.tail),a.cHead.setHex(l.head),a.width=o.width??Hi.width,a.life=o.life??Hi.life,a.maxLen=o.maxLen??Hi.maxLen;const c=zi.ribbonPoints,h=a.s;a.count>=c&&(h.copyWithin(0,4,c*4),a.count=c-1);const u=a.count*4;h[u]=e,h[u+1]=n,h[u+2]=i,h[u+3]=this.time,a.count++}ribbonClear(t){for(const e of this.ribbons)e.active&&e.key===t&&(e.count=0)}_updateRibbons(t){for(const e of this.ribbons){if(!e.active){e.mesh.visible=!1;continue}const n=e.s,i=this.time,s=e.life;let o=0;for(;o<e.count&&i-n[o*4+3]>=s;)o++;if(o>0&&(o>=e.count?e.count=0:(n.copyWithin(0,o*4,e.count*4),e.count-=o)),e.count>=2){const u=(e.count-1)*4;let f=0;for(;f<e.count-1;){const d=f*4,m=n[d]-n[u],_=n[d+1]-n[u+1],g=n[d+2]-n[u+2];if(m*m+_*_+g*g<=e.maxLen*e.maxLen)break;f++}f>0&&(n.copyWithin(0,f*4,e.count*4),e.count-=f)}if(e.count===0){e.active=!1,e.mesh.visible=!1,e.geom.setDrawRange(0,0);continue}if(e.count<2){e.mesh.visible=!1,e.geom.setDrawRange(0,0);continue}const a=e.pos,l=e.col,c=e.count,h=this._tmpColor;for(let u=0;u<c;u++){const f=u*4,d=i-n[f+3],m=Math.max(0,Math.min(1,1-d/s)),g=e.width*Math.pow(m,.5)*.5,p=u*6;a[p]=n[f],a[p+1]=n[f+1]+g,a[p+2]=n[f+2],a[p+3]=n[f],a[p+4]=n[f+1]-g,a[p+5]=n[f+2],h.copy(e.cTail).lerp(e.cHead,Math.pow(m,3.2));const x=.95*Math.pow(m,.7),M=u*8;l[M]=h.r,l[M+1]=h.g,l[M+2]=h.b,l[M+3]=x,l[M+4]=h.r,l[M+5]=h.g,l[M+6]=h.b,l[M+7]=x}e.geom.attributes.position.needsUpdate=!0,e.geom.attributes.color.needsUpdate=!0,e.geom.setDrawRange(0,(c-1)*6),e.mesh.visible=!0}}_createGhost(){const t=new fe;t.visible=!1,t.matrixAutoUpdate=!1,this.scene.add(t);const e=new se({color:16777215,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1});return{group:t,mat:e,meshes:[],active:!1,life:0,maxLife:.2,opacity0:.45}}_pickGhost(){let t=this.ghosts.find(e=>!e.active);if(!t){t=this.ghosts[0];for(const e of this.ghosts)e.life<t.life&&(t=e)}return t}_spawnGhost(t,e,n,i){if(!t||!t.traverse)return null;const s=this._pickGhost();t.updateWorldMatrix(!0,!0),s.mat.color.setHex(e),s.mat.opacity=i;let o=0;t.traverse(a=>{if(!a.isMesh||a.isSprite||a.isLine||a.userData&&a.userData.noGhost)return;const l=a.material;if(l&&l.map||a.visible===!1)return;let c=s.meshes[o];c||(c=new St(a.geometry,s.mat),c.matrixAutoUpdate=!1,c.frustumCulled=!1,c.renderOrder=5,s.meshes.push(c),s.group.add(c)),c.geometry=a.geometry,c.matrix.copy(a.matrixWorld),c.matrixWorldNeedsUpdate=!0,c.visible=!0,o++});for(let a=o;a<s.meshes.length;a++)s.meshes[a].visible=!1;return o===0?null:(s.active=!0,s.life=n,s.maxLife=n,s.opacity0=i,s.group.visible=!0,s.group.matrix.identity(),s.group.matrixWorldNeedsUpdate=!0,s.group.matrixWorldNeedsUpdate=!1,s)}afterimage(t,e=16777215,n={}){if(!t)return;const i=n.life??.2,s=n.opacity??.45,o=n.delay??0;if(o>0){this._ghostQueue.length<12&&this._ghostQueue.push({source:t,color:e,life:i,opacity:s,delay:o});return}this._spawnGhost(t,e,i,s)}afterimageBurst(t,e=16777215,n={}){if(!t)return;const i=n.count??3,s=n.interval??.05,o=n.life??.2,a=n.opacity??.45,l=n.delay??0;for(let c=0;c<i;c++)this.afterimage(t,e,{life:o,opacity:a,delay:l+c*s})}_ensureOverlays(){if(typeof document>"u")return null;if(this._overlays&&this._overlays.flash.isConnected)return this._overlays;const t=document.getElementById("stage")||document.body,e=(s,o)=>{let a=document.getElementById(s);return a||(a=document.createElement("div"),a.id=s,t.appendChild(a)),Object.assign(a.style,o),a},n=e("fx-flash",{position:"absolute",inset:"0",pointerEvents:"none",opacity:"0",zIndex:"13",background:"#ffffff",willChange:"opacity"}),i=e("fx-vignette",{position:"absolute",inset:"0",pointerEvents:"none",opacity:"0",zIndex:"12",background:"radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(0,0,0,0.78) 100%)",willChange:"opacity"});return this._overlays={flash:n,vign:i,flashA:0,flashDur:.12,flashT:0,vignA:0,vignDur:.3,vignT:0,flashOn:!1,vignOn:!1},this._overlays}flash(t="#ffffff",e=.32,n=.12){const i=this._ensureOverlays();i&&(i.flash.style.background=t,i.flashA=e,i.flashDur=Math.max(n,.02),i.flashT=i.flashDur,i.flashOn=!0,i.flash.style.opacity=String(e))}vignette(t=.3,e=.3){const n=this._ensureOverlays();n&&(n.vignA=t,n.vignDur=Math.max(e,.05),n.vignT=n.vignDur,n.vignOn=!0,n.vign.style.opacity="0")}_updateOverlays(t){const e=this._overlays;if(e){if(e.flashOn)if(e.flashT-=t,e.flashT<=0)e.flashOn=!1,e.flash.style.opacity="0";else{const n=1-e.flashT/e.flashDur;e.flash.style.opacity=String(e.flashA*Math.pow(1-n,1.6))}if(e.vignOn)if(e.vignT-=t,e.vignT<=0)e.vignOn=!1,e.vign.style.opacity="0";else{const n=1-e.vignT/e.vignDur,i=n<.22?n/.22:Math.pow(1-(n-.22)/.78,1.5);e.vign.style.opacity=String(e.vignA*i)}}}dunkImpact(t,e,n,i={}){const s=i.color??16757575;this.ring(t,e,n,s,.55,3.2,.5),this.ring(t,e,n,16777215,.3,2.4,.34,{delay:.06,opacity:.75}),i.floorRing!==!1&&this.ring(t,.06,n,s,.5,3,.45,{delay:.03,opacity:.55}),this.burst(t,e,n,i.colors||[16765773,16747068,16777215],20,4.4,6,.6,{starMix:.3,spread:1.15}),i.source&&this.afterimageBurst(i.source,i.ghostColor??16765773,{count:i.ghostCount??3,interval:i.ghostInterval??.05,life:i.ghostLife??.2,opacity:i.ghostOpacity??.45}),i.flash!==!1&&this.flash("#ffffff",i.flashAlpha??.22,.12),i.vignette!==!1&&this.vignette(i.vignetteStrength??.32,.34)}scoreFX(t,e,n,i,s={}){const a=(s.team||"BOS")==="HOU"?16742972:3800970;if(s.isDunk){this.dunkImpact(e,n,i,s);return}t>=3?(this.stars(e,n+.15,i,[16769126,16765773,16777215],28,4.6,.5,{gravity:3.4,lifeScale:1.35,spread:1.15}),this.ring(e,n,i,16765773,.5,3.6,.55),this.ring(e,n,i,a,.3,2.8,.42,{delay:.08,opacity:.8}),s.flash!==!1&&this.flash("#fff3c4",.16,.1),s.vignette!==!1&&this.vignette(.22,.28)):(this.burst(e,n+.15,i,[16769126,16777215,a],16,3.8,6,.55,{starMix:.25}),this.ring(e,n,i,a,.5,2.8,.48),s.vignette!==!1&&this.vignette(.14,.28))}update(t){this.time+=t;for(const e of this.pool){if(!e.active)continue;if(e.life-=t,e.life<=0){e.active=!1,e.sprite.visible=!1;continue}const n=1-e.life/e.maxLife,i=e.sprite;i.position.x+=e.vx*t,i.position.y+=e.vy*t,i.position.z+=e.vz*t,e.vy-=e.gravity*t,i.scale.setScalar(e.scale0+(e.scale1-e.scale0)*n),i.material.opacity=Math.pow(1-n,e.fadePow)}for(const e of this.ringPool){if(!e.active)continue;if(e.delay>0){if(e.delay-=t,e.delay>0)continue;e.mesh.visible=!0,e.mesh.material.opacity=e.opacity0}if(e.life-=t,e.life<=0){e.active=!1,e.mesh.visible=!1;continue}const n=1-e.life/e.maxLife;e.mesh.scale.setScalar(e.s0+(e.s1-e.s0)*(1-Math.pow(1-n,2.2))),e.mesh.material.opacity=e.opacity0*(1-n)}this._updateRibbons(t);for(let e=this._ghostQueue.length-1;e>=0;e--){const n=this._ghostQueue[e];n.delay-=t,n.delay<=0&&(this._ghostQueue.splice(e,1),this._spawnGhost(n.source,n.color,n.life,n.opacity))}for(const e of this.ghosts){if(!e.active)continue;if(e.life-=t,e.life<=0){e.active=!1,e.group.visible=!1;continue}const n=1-e.life/e.maxLife;e.mat.opacity=e.opacity0*(1-n)}this._updateOverlays(t)}}const Ov={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Mh=typeof import.meta<"u"&&Ov&&"/"||"/",Sh={props:`${Mh}models/arena/arena_props.glb`,referee:`${Mh}models/arena/referee.glb`},Ou={M_White:{color:15922423,roughness:.6,metalness:0},M_Skin:{color:15250572,roughness:.85},M_Hair:{color:1709072,roughness:.9},M_BenchGreen:{color:1997386,roughness:.62,metalness:.05},M_BenchDark:{color:1332794,roughness:.72,metalness:.05},M_BenchWood:{color:14264433,roughness:.55},M_SubGreen:{color:2002522,roughness:.78},M_SubWhite:{color:15790836,roughness:.82},M_CoolerBlue:{color:2845908,roughness:.5},M_BottleOrange:{color:15888412,roughness:.55},M_TowelWhite:{color:16054001,roughness:.95},M_TowelStripe:{color:1997386,roughness:.9},M_CamBody:{color:2764083,roughness:.6,metalness:.15},M_TripodDark:{color:1974566,roughness:.65,metalness:.2},M_CamLens:{color:1119516,roughness:.25,metalness:.35},M_TrophyDark:{color:2303790,roughness:.55,metalness:.2},M_Gold:{color:15909198,roughness:.3,metalness:.85},M_FoamGreen:{color:2002522,roughness:.8},M_SignWhite:{color:16054008,roughness:.8},M_ShirtWhite:{color:15922423,roughness:.8},M_ShirtBlack:{color:1447965,roughness:.8},M_PantsBlack:{color:1447965,roughness:.85},M_ShoeBlack:{color:1053206,roughness:.6},M_CapBlack:{color:1316378,roughness:.75},M_Eye:{color:1053206,roughness:.5}},Fu={color:9080728,roughness:.8,metalness:0},Qo=new Map;let Pr=null;function Fv(){return Pr||(Pr=new Ae({name:"arenaVertexColor",vertexColors:!0,roughness:.62,metalness:.06}),Pr)}function Bv(r){return(Ou[r]||Fu).color}function kv(r){const t=r;if(Qo.has(t))return Qo.get(t);const e=Ou[t]||Fu,n=new Ae({name:t,color:e.color,roughness:e.roughness,metalness:e.metalness??0});return Qo.set(t,n),n}const Bu={bench:"prop_bench",cooler:"prop_cooler",bottle:"prop_bottle",towel:"prop_towel",camera:"prop_camera",trophy:"prop_trophy",foamhand:"prop_foamhand",sign:"prop_sign"},zv=Object.keys(Bu),Hv={high:["bench","cooler","bottle","towel","camera","trophy","foamhand","sign"],medium:["bench","cooler","bottle","towel","camera","trophy"],low:["bench","cooler","trophy"]},ta={bench:{x:-13,z:9.55,rotY:Math.PI},cooler:{x:12.35,z:9.55,rotY:Math.PI},bottle:{x:13,z:9.62,rotY:Math.PI},towel:{x:11.85,z:9.75,rotY:Math.PI},camera:{x:15.25,z:9.55,rotY:Math.PI*.85},trophy:{x:-15.25,z:9.5,rotY:Math.PI},foamhand:{x:-11.85,z:10.05,rotY:Math.PI},sign:{x:-11.15,z:10.12,rotY:Math.PI},referee:{x:2.6,z:8.7,rotY:Math.PI*.82}},me={waist:[0,.62,0],neck:[0,1.04,0],shoulderL:[-.255,1,0],shoulderR:[.255,1,0],hipL:[-.115,.62,0],hipR:[.115,.62,0]},Vi={torso:["RefTorso","RefStripe1","RefStripe2","RefStripe3","RefStripe4","RefCollar"],head:["RefHead","RefEyeL","RefEyeR","RefNose","RefCap","RefCapBrim"],armL:["RefArmL","RefArmB1L","RefArmB2L"],armR:["RefArmR","RefArmB1R","RefArmB2R"],legL:["RefLegL","RefShoeL","RefSoleL"],legR:["RefLegR","RefShoeR","RefSoleR"]};function Vv(r){if(r==="high"||r==="medium"||r==="low")return r;const t=typeof window<"u"&&window.devicePixelRatio||1,e=typeof navigator<"u"&&navigator.deviceMemory||4;return t<=1.2&&e<=4?"low":t>=2&&e>=6?"high":"medium"}function bh(r){return Sl(r).catch(()=>null)}function ku(r){r.traverse(t=>{if(!t.isMesh)return;const e=t.material&&t.material.name||t.userData.matName||"_default";t.material=kv(e),t.castShadow=!1,t.receiveShadow=!1})}function Gi(r,t,e){const n=new fe,i=new P(e[0],e[1],e[2]);for(const s of t){const o=r.getObjectByName(s);if(!o)continue;o.updateWorldMatrix(!0,!1);const a=new St(o.geometry,o.material);a.name=s,o.matrixWorld.decompose(a.position,a.quaternion,a.scale),a.position.sub(i),n.add(a)}return n}function Gv(r,t,e){const n=new fe;n.name=`arena_${t}`,n.userData.propKey=t;const i=r.getObjectByName(Bu[t]);if(!i)return null;const s=i.clone(!0);ku(s),s.updateMatrixWorld(!0);const o=new mn().setFromObject(s),a=o.getCenter(new P);return s.position.x-=a.x,s.position.z-=a.z,s.position.y-=o.min.y,n.add(s),n.position.set(e.x||0,e.y||0,e.z||0),n.rotation.y=e.rotY||0,e.scale&&n.scale.setScalar(e.scale),n}function Wv(r,t){t=t||r,t.updateMatrixWorld(!0);const e=new Ft().copy(t.matrixWorld).invert(),n=[],i=new Ft,s=new wt;if(r.traverse(h=>{if(!h.isMesh||!h.geometry)return;const u=h.material&&h.material.name||"_default",f=h.geometry.clone();for(const _ of Object.keys(f.attributes))_!=="position"&&_!=="normal"&&f.deleteAttribute(_);i.multiplyMatrices(e,h.matrixWorld),f.applyMatrix4(i),s.set(Bv(u));const d=f.attributes.position.count,m=new Float32Array(d*3);for(let _=0;_<d;_++)m[_*3]=s.r,m[_*3+1]=s.g,m[_*3+2]=s.b;f.setAttribute("color",new be(m,3)),n.push(f)}),!n.length)throw new Error("no meshes");const o=n.every(h=>h.index),l=n.some(h=>h.index)&&!o?n.map(h=>h.index?h.toNonIndexed():h):n;if(l.length===1)return l[0];const c=vi(l,!1);if(!c)throw new Error("mergeGeometries failed");return c}function zu(r,t,e){try{const n=Wv(r,t),i=new St(n,Fv());return i.name=e||"arenaMerged",i.frustumCulled=!1,i.castShadow=!1,i.receiveShadow=!1,i}catch{return null}}function Xv(r,t){const e=new fe;e.name="arenaReferee";const n=new fe;n.name="refWaist",n.position.fromArray(me.waist),e.add(n);const i=Gi(r,Vi.torso,me.waist);i.name="refTorso",n.add(i);const s=Gi(r,Vi.head,me.neck);s.name="refHead",s.traverse(h=>{h.name==="RefEyeL"||h.name==="RefEyeR"?h.position.y-=.05:h.name==="RefNose"&&(h.position.y-=.04)}),s.position.set(me.neck[0]-me.waist[0],me.neck[1]-me.waist[1],me.neck[2]-me.waist[2]),n.add(s);const o=Gi(r,Vi.armL,me.shoulderL);o.name="refArmL",o.position.set(me.shoulderL[0]-me.waist[0],me.shoulderL[1]-me.waist[1],me.shoulderL[2]-me.waist[2]),n.add(o);const a=Gi(r,Vi.armR,me.shoulderR);a.name="refArmR",a.position.set(me.shoulderR[0]-me.waist[0],me.shoulderR[1]-me.waist[1],me.shoulderR[2]-me.waist[2]),n.add(a);const l=Gi(r,Vi.legL,me.hipL);l.name="refLegL",l.position.fromArray(me.hipL),e.add(l);const c=Gi(r,Vi.legR,me.hipR);return c.name="refLegR",c.position.fromArray(me.hipR),e.add(c),e.position.set(t.x||0,0,t.z||0),e.rotation.y=t.rotY||0,t.scale&&e.scale.setScalar(t.scale),a.rotation.x=.55,o.rotation.x=.05,a.rotation.z=-.12,{root:e,waist:n,torso:i,head:s,armL:o,armR:a,legL:l,legR:c,t:0,baseY:n.position.y}}function qv(r){if(!r)return;const t=[["torso","refTorsoMesh"],["head","refHeadMesh"],["armL","refArmLMesh"],["armR","refArmRMesh"],["legL","refLegLMesh"],["legR","refLegRMesh"]];for(const[e,n]of t){const i=r[e];if(!i||!i.children.length)continue;const s=zu(i,i,n);if(s){for(const o of[...i.children])i.remove(o);i.add(s)}}}async function Yv(r,t="medium",e={}){try{const n=Vv(t),[i,s]=await Promise.all([bh(Sh.props),bh(Sh.referee)]);if(!i&&!s)return null;const o=new fe;o.name="arenaProps";const a={...ta,...e.layout||{}},l=new Set(e.props||Hv[n]),c=new fe;if(c.name="arenaPropsStatic",o.add(c),i){const f=i.scene;f.updateMatrixWorld(!0);const d=[];for(const m of zv){if(!l.has(m))continue;const _=Gv(f,m,a[m]||ta[m]);_&&(c.add(_),d.push(_))}if(e.merge!==!1&&d.length){const m=zu(c,c,"arenaPropsMesh");if(m){for(const _ of d)c.remove(_);c.add(m)}}}let h=null;if(s&&e.referee!==!1){const f=s.scene;f.updateMatrixWorld(!0),ku(f),h=Xv(f,a.referee||ta.referee),e.merge!==!1&&qv(h),o.add(h.root)}let u=e.animate!==!1;return o.userData={quality:n,referee:h,props:c,layout:a,setPaused(f){u=!f}},o.update=(f=.016)=>{if(!h||!u)return;h.t+=f;const d=h.t;h.waist.position.y=h.baseY+Math.sin(d*1.7)*.006,h.head.rotation.y=Math.sin(d*.8)*.16,h.head.rotation.x=Math.sin(d*1.3+.6)*.03,h.armR.rotation.x=.55+Math.sin(d*1.5)*.12,h.armL.rotation.x=.05+Math.sin(d*1.5+1.2)*.05,h.armR.rotation.z=-.12},r&&r.add(o),o}catch{return null}}function Th(r){r&&(r.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()}),r.parent&&r.parent.remove(r))}const wh=263948;function Kv(r){const t=new fe;r.add(t);const e=eh(2048);e.anisotropy=8;const n=new Ae({map:e,roughness:.33,metalness:.09}),i=new St(new Re($.floorHalfX*2,$.floorHalfZ*2),n);i.rotation.x=-Math.PI/2,i.position.y=0,t.add(i);let s=null,o=!1;function a(){if(s||o)return s;try{s=eh(1024),s.anisotropy=4,s.needsUpdate=!0}catch(S){o=!0,console.warn("[court] createFloorTexture(1024) failed, keep 2048",S)}return s}const l=new St(new Re(90,70),new Ae({color:395791,roughness:.95}));l.rotation.x=-Math.PI/2,l.position.set(0,-.06,-8),t.add(l);const c=new X_(10467583,2365970,.32),h=new kr(16773336,2.18);h.position.set(4,16,10),h.target.position.set(0,0,0);const u=new kr(10405119,.24);u.position.set(-10,9,-10);const f=new Mu(16766106,9,42,1.8);f.position.set(0,9,6);const d=new kr(6534399,.6);d.position.set(-9,7,-13),d.target.position.set(0,1.2,2),r.add(c,h,h.target,u,f,d,d.target);const m={right:Eh(1),left:Eh(-1)};t.add(m.right.group,m.left.group);const _=jv(t,r),g=$v(),p=new St(new Re(30,17),new se({map:g,transparent:!0,opacity:.2,blending:Fn,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(0,.035,.4),t.add(p);const x=new St(new Re(34,18),new se({map:Zv(),transparent:!0,opacity:.22,blending:Fn,depthWrite:!1,toneMapped:!1}));x.rotation.x=-Math.PI/2,x.position.set(0,.032,1),t.add(x);const M=new St(new Re(54,18),new se({map:Jv(),transparent:!0,opacity:.95,blending:Fn,depthWrite:!1,toneMapped:!1}));M.position.set(0,6.4,-25.55),t.add(M),r.background=new wt(wh),r.fog=new al(wh,26,72);let v=null,L=null,E=0;function w(S){const y=S.key==="high"?"high":S.key==="low"?"low":"medium";if(y===L)return;L=y;const C=++E;v&&(Th(v),v=null),Yv(t,y).then(N=>{if(N){if(C!==E){Th(N);return}v=N}})}function R(S){if(!S)return;w(S);const y=S.lights??4;if(u.visible=y>=3,f.visible=y>=4,c.visible=!0,h.visible=!0,d.visible=!0,r.fog){const C=S.fog||[26,72];r.fog.near=C[0],r.fog.far=C[1]}if(S.floorW&&S.floorW<2048){const C=a();C&&n.map!==C&&(n.map=C,n.needsUpdate=!0)}else n.map!==e&&(n.map=e,n.needsUpdate=!0);_.setTier(S)}return{group:t,hoops:m,crowd:_,lights:{hemi:c,key:h,fill:u,warm:f,rim:d},floor:i,spot:p,setQuality:R,update(S,y){_.update(S,y);for(const C of[m.left,m.right])C.update(S);v&&v.update(S)},getArenaProps(){return v}}}function Eh(r){const t=new fe,e=new Ae({color:1149518,roughness:.45,metalness:.25}),n=new Ae({color:679478,roughness:.6,metalness:.15}),i=new Ae({color:16777215,roughness:.35}),s=new Ae({color:16734740,roughness:.35,metalness:.35,emissive:5903872,emissiveIntensity:.5}),o=r*15.75,a=new St(new $t(1.5,1.15,1.25),e);a.position.set(o,.575,0),t.add(a);const l=new St(new $t(1.46,.42,1.28),n);l.position.set(o,.25,0),t.add(l);const c=new St(new $t(.9,.3,1.27),i);c.position.set(o,.72,0),t.add(c);const h=new P(r*15.65,1.35,0),u=new P(r*13.55,3.82,0),f=h.distanceTo(u),d=new St(new $t(f,.26,.3),e);d.position.copy(h).lerp(u,.5),d.rotation.z=Math.atan2(u.y-h.y,u.x-h.x),t.add(d);const m=new P(r*15.7,.85,0),_=new P(r*13.7,3.15,0),g=new St(new $t(m.distanceTo(_),.14,.18),n);g.position.copy(m).lerp(_,.5),g.rotation.z=Math.atan2(_.y-m.y,_.x-m.x),t.add(g);const p=new St(new $t(.16,.5,.34),n);p.position.set(r*13.3,3.55,0),t.add(p);const x=r*$.backboardX,M=$.backboardHalfW*2,v=$.backboardTop-$.backboardBottom,L=($.backboardTop+$.backboardBottom)/2,E=new St(new Re(M,v),new gn({color:14676223,transparent:!0,opacity:.2,roughness:.05,metalness:0,side:Oe,depthWrite:!1}));E.position.set(x,L,0),E.rotation.y=Math.PI/2,t.add(E);const w=hx(),R=new St(new Re(M,v),new se({map:w,transparent:!0,side:Oe,depthWrite:!1,toneMapped:!1}));R.position.set(x-r*.012,L,0),R.rotation.y=Math.PI/2,t.add(R);const S=new Ae({color:15265525,roughness:.4,metalness:.4}),y=new St(new $t(.07,.07,M),S);y.position.set(x,$.backboardTop,0);const C=y.clone();C.position.y=$.backboardBottom,t.add(y,C);for(const J of[-M/2,M/2]){const H=new St(new $t(.07,v,.07),S);H.position.set(x,L,J),t.add(H)}const N=r*$.rimX,B=new St(new Fe($.rimRadius,$.rimTube,10,32),s);B.rotation.x=Math.PI/2,B.position.set(N,$.rimY,0),t.add(B);const I=new St(new $t(.22,.1,.16),s);I.position.set((N+x)/2+r*.02,$.rimY-.02,0),t.add(I);const W=ux(),X=new St(new Un($.rimRadius*.97,$.rimRadius*.72,.52,20,1,!0),new se({map:W,transparent:!0,alphaTest:.25,side:Oe,depthWrite:!1,toneMapped:!1}));return X.position.set(N,$.rimY-.26,0),t.add(X),{group:t,dir:r,rimPos:new P(N,$.rimY,0),net:X,rim:B,swishT:0,swishPower:0,onScore(J=1){this.swishT=.55,this.swishPower=J},update(J){const H=performance.now()/1e3;if(this.swishT>0){this.swishT-=J;const st=Math.max(this.swishT/.55,0),lt=Math.sin((1-st)*22)*st;this.net.scale.set(1+.16*lt,1+.22*st,1+.16*lt),this.net.position.y=$.rimY-.26-.03*st,this.net.rotation.y=lt*.25}else this.net.scale.setScalar(1),this.net.position.y=$.rimY-.26,this.net.rotation.y=Math.sin(H*1.4+r)*.04}}}function jv(r,t){const e=new Ae({color:658964,roughness:.92}),n=new Ae({color:527120,roughness:.95}),i=4,o=i+11,a=.92,l=-11.75,c=z=>.52+z*.43,h=[],u=[];for(let z=0;z<o;z++){const j=l-z*a,it=z*.43+.52,xt=new $t(42,it,a+.02);xt.translate(0,it/2,j),(z<i?h:u).push(xt)}for(const[z,j]of[[h,e],[u,n]]){const it=vi(z,!1);z.forEach(xt=>xt.dispose()),it&&r.add(new St(it,j))}const f=new St(new Re(52,16),new se({color:198154}));f.position.set(0,7,l-o*a-.4),r.add(f);const d=new St(new $t(36,.16,.14),new Ae({color:1870418,roughness:.5}));d.position.set(0,1.02,l-a*.5),r.add(d);const m=1,_=1.36,g=-10.42,p=4.9,x=8,M=x*p-.12,v=lx(x),L=new se({map:v,toneMapped:!1}),E=new St(new Re(M,m),L);E.position.set(0,_,g),r.add(E);const w=new St(new Re(M+.5,m+.4),new se({map:v,transparent:!0,opacity:.22,blending:Fn,depthWrite:!1,toneMapped:!1}));w.position.set(0,_,g+.01),r.add(w);const R=new Ae({color:658964,roughness:.8}),S=new St(new $t(x*p,m+.14,.12),R);S.position.set(0,_,g-.08),r.add(S);const y=new St(new $t(40,.82,.3),new Ae({color:678454,roughness:.7}));y.position.set(0,.41,g-.22),r.add(y);const C=new St(new $t(42,.5,.3),new Ae({color:478510,roughness:.75}));C.position.set(0,.25,10.55),r.add(C);const N=cx("BOUNCE · 3V3"),B=new se({map:N,toneMapped:!1}),I=[];for(const z of[-12,-4,4,12]){const j=new Re(2.6,.36),it=new Ft().makeRotationY(Math.PI).setPosition(z,.26,10.38);j.applyMatrix4(it),I.push(j)}const W=vi(I,!1);I.forEach(z=>z.dispose()),W&&r.add(new St(W,B));const X=[{kind:"PNE",x:-8.2,rot:.014},{kind:"FOX",x:8.2,rot:-.014}];for(const z of X){const j=new se({map:mx(z.kind),toneMapped:!1}),it=new St(new Re(5.2,1.3),j);it.position.set(z.x,2.62,-10.44),it.rotation.z=z.rot,r.add(it)}const J=new Ae({color:725273,roughness:.9});for(const z of[-1,1]){const j=new St(new $t(.6,2.2,14),J);j.position.set(z*18.6,1.1,-3),r.add(j)}const H=[],st=[],lt=["#0e6b3a","#12834a","#0a4b2c","#1b9b5a","#0f5a37","#a31c24","#d02a32","#7a1218","#b8232c","#ffffff","#e9e5d8","#f0c24a","#2d6fc4","#1a2432"],pt=["#e8b48c","#d49a6a","#b67b4e","#8a5a36","#6b4226","#f2c9a5"],Dt=["#1a1410","#3a2415","#6a4424","#c9a35a","#2b2b2b","#a8a8a8"];for(let z=0;z<i;z++){const j=l-z*a,it=c(z);for(let xt=-18.6;xt<=18.6;xt+=1.12)Math.abs(xt)<.5&&z===0||H.push({x:xt+(Math.random()-.5)*.28,y:it,z:j+(Math.random()-.5)*.12,row:z,front:!0,scale:.9+Math.random()*.16,shirt:lt[Math.random()*lt.length|0],skin:pt[Math.random()*pt.length|0],hair:Dt[Math.random()*Dt.length|0],phase:Math.random()*Math.PI*2})}for(let z=i;z<o;z++){const j=l-z*a,it=c(z);for(let xt=-20;xt<=20;xt+=1.02){const Tt=Math.random();st.push({x:xt+(Math.random()-.5)*.3,y:it,z:j,row:z,front:!1,scale:.86+Math.random()*.14,shirt:Tt<.45?"#0f4a2f":Tt<.7?"#16324f":Tt<.86?"#3b2020":"#2a2a2a",skin:Math.random()<.5?"#3a2c24":"#4a3a30",hair:"#0d0d0d",phase:Math.random()*Math.PI*2})}}const Jt=90,D=new Float32Array(Jt*3),V=new Float32Array(Jt*3),ot=[];for(let z=0;z<Jt;z++){const j=Math.min(o-1,1+Math.floor(Math.random()*(o-1))),it={x:(Math.random()-.5)*37,y:c(j)+.95+Math.random()*.25,z:l-j*a+.35,phase:Math.random()*Math.PI*2,speed:.5+Math.random()*1.4,power:Math.random()<.18?1:.12+Math.random()*.25};ot.push(it),D[z*3]=it.x,D[z*3+1]=it.y,D[z*3+2]=it.z,V[z*3]=1,V[z*3+1]=.94,V[z*3+2]=.82}const et=new ge;et.setAttribute("position",new be(D,3)),et.setAttribute("color",new be(V,3));const vt=new ul({map:Qv(),size:.62,sizeAttenuation:!0,transparent:!0,opacity:.9,blending:Fn,depthWrite:!1,vertexColors:!0,toneMapped:!1}),yt=new fu(et,vt);yt.frustumCulled=!1,yt.renderOrder=4,t.add(yt);const bt={body:new Rr({color:16777215}),head:new Rr({color:16777215}),hair:new Rr({color:16777215})},Gt=new Un(.17,.21,.62,6),Bt=new Map,re=new Map;function O(z){const j=z[0]+"x"+z[1];return Bt.has(j)||Bt.set(j,new Ee(.215,z[0],z[1])),Bt.get(j)}function Ce(z){const j=z[0]+"x"+z[1];return re.has(j)||re.set(j,new Ee(.225,z[0],z[1],0,Math.PI*2,0,Math.PI*.55)),re.get(j)}const Vt=[8,6],Lt=new ve,Et=new wt,de=new $i(.042,.36,3,6),Ut=new Rr({color:16777215}),A=["#12834a","#1b9b5a","#0e6b3a","#ffd34d","#ffffff","#d02a32","#a31c24","#ffd34d"];function b(z,j){const it=z.length,xt=new Us(Gt,bt.body,it),Tt=new Us(O(Vt),bt.head,it),Pt=new Us(Ce(Vt),bt.hair,it),_e=j?Vr:Hr;xt.instanceMatrix.setUsage(_e),Tt.instanceMatrix.setUsage(_e),Pt.instanceMatrix.setUsage(_e),xt.frustumCulled=!1,Tt.frustumCulled=!1,Pt.frustumCulled=!1;let ae=null;if(j){ae=new Us(de,Ut,it),ae.instanceMatrix.setUsage(Vr),ae.frustumCulled=!1;for(let Se=0;Se<it;Se++){const Ue=z[Se];Ue.hasStick=Math.random()<.62,Ue.stickDir=Math.random()<.5?-1:1,Ue.stickPhase=Ue.phase+Math.random()*1.5,Et.set(A[Math.random()*A.length|0]),ae.setColorAt(Se,Et)}ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),t.add(ae)}for(let Se=0;Se<it;Se++){const Ue=z[Se];Et.set(Ue.shirt),Ue.front||Et.multiplyScalar(.58),xt.setColorAt(Se,Et),Et.set(Ue.skin),Tt.setColorAt(Se,Et),Et.set(Ue.hair),Pt.setColorAt(Se,Et)}return xt.instanceColor&&(xt.instanceColor.needsUpdate=!0),Tt.instanceColor&&(Tt.instanceColor.needsUpdate=!0),Pt.instanceColor&&(Pt.instanceColor.needsUpdate=!0),t.add(xt,Tt,Pt),{seats:z,n:it,bodies:xt,heads:Tt,hairs:Pt,bodyGeo:Gt,sticks:ae}}function G(z,j,it){if(!z.sticks)return;const{seats:xt,n:Tt}=z,Pt=Math.min(Tt,ct);for(let _e=0;_e<Pt;_e++){const ae=xt[_e],Se=ae.scale,Ue=ae.hasStick?1:0;Lt.position.set(ae.x+.24*ae.stickDir*Se,ae.y+(1.02+.28*Ue)*Se,ae.z+.16),Lt.rotation.set(.18,0,ae.stickDir*(.28+Math.sin(j*5.2+ae.stickPhase)*(.28+it*.4))*Ue),Lt.scale.set(Ue?Se:1e-4,Ue?Se:1e-4,Ue?Se:1e-4),Lt.updateMatrix(),z.sticks.setMatrixAt(_e,Lt.matrix)}z.sticks.instanceMatrix.needsUpdate=!0}function Q(z,j,it,xt){const Tt=j.scale;Lt.position.set(j.x,j.y+.31*Tt+xt,j.z),Lt.rotation.set(0,0,0),Lt.scale.set(Tt,Tt,Tt*.8),Lt.updateMatrix(),z.bodies.setMatrixAt(it,Lt.matrix),Lt.position.set(j.x,j.y+.79*Tt+xt,j.z+.02),Lt.scale.set(Tt,Tt*1.02,Tt),Lt.updateMatrix(),z.heads.setMatrixAt(it,Lt.matrix),Lt.position.set(j.x,j.y+.825*Tt+xt,j.z-.015),Lt.rotation.set(-.28,0,0),Lt.updateMatrix(),z.hairs.setMatrixAt(it,Lt.matrix)}function nt(z,j){const{seats:it,n:xt}=z;for(let Tt=0;Tt<xt;Tt++)Q(z,it[Tt],Tt,0);z.bodies.instanceMatrix.needsUpdate=!0,z.heads.instanceMatrix.needsUpdate=!0,z.hairs.instanceMatrix.needsUpdate=!0}const K=b(H,!0),_t=b(st,!1);nt(K),nt(_t);let ct=K.n,mt=_t.n;G(K,0,0);function Yt(z,j){z.bodies.count=j,z.heads.count=j,z.hairs.count=j;const it=j<=0;z.bodies.visible=!it,z.heads.visible=!it,z.hairs.visible=!it,z.sticks&&(z.sticks.count=j,z.sticks.visible=!it)}Yt(K,ct),Yt(_t,mt);function rt(z){const j=K.n+_t.n,it=Math.min(z&&z.crowd?z.crowd:j,j);ct=Math.min(K.n,it),mt=Math.max(0,Math.min(_t.n,it-K.n)),Yt(K,ct),Yt(_t,mt);const xt=O(z.headSeg||Vt),Tt=Ce(z.hairSeg||Vt);for(const Pt of[K,_t])Pt.heads.geometry!==xt&&(Pt.heads.geometry=xt),Pt.hairs.geometry!==Tt&&(Pt.hairs.geometry=Tt)}const Mt=.25,Nt=1/30;let Ot=0,gt=0,Kt=!1,kt=0,oe=0,U=0;function ut(z,j){if(kt+=z,kt<.11)return;const it=Math.min(kt,.4);kt=0;const xt=.55+Math.min(Math.max(j,0),1)*.55,Tt=et.attributes.color.array;for(let Pt=0;Pt<Jt;Pt++){const _e=ot[Pt],ae=Math.pow(Math.max(0,Math.sin((Ot+_e.phase)*_e.speed*3.2)),12),Se=Math.max(.04,_e.power*(.35+ae*2.2)*xt*Math.min(1,it*9));Tt[Pt*3]=Math.min(1.5,Tt[Pt*3]*.72+Se),Tt[Pt*3+1]=Math.min(1.45,Tt[Pt*3+1]*.72+Se*.96),Tt[Pt*3+2]=Math.min(1.5,Tt[Pt*3+2]*.72+Se*.9)}et.attributes.color.needsUpdate=!0}function Z(z){const{seats:j,n:it}=K,xt=Math.min(it,ct);for(let Tt=0;Tt<xt;Tt++){const Pt=j[Tt],_e=Math.max(0,Math.sin(Ot*9+Pt.phase))*.18*z;Q(K,Pt,Tt,_e)}K.bodies.instanceMatrix.needsUpdate=!0,K.heads.instanceMatrix.needsUpdate=!0,K.hairs.instanceMatrix.needsUpdate=!0}function tt(){const{seats:z,n:j}=K,it=Math.min(j,ct);for(let xt=0;xt<it;xt++)Q(K,z[xt],xt,0);K.bodies.instanceMatrix.needsUpdate=!0,K.heads.instanceMatrix.needsUpdate=!0,K.hairs.instanceMatrix.needsUpdate=!0}return{count:K.n+_t.n,frontCount:K.n,rearCount:_t.n,setTier:rt,update(z,j){const it=Math.min(Math.max(j,0),1);ut(z,it);const xt=it>Mt;if(oe+=z,U+=z,U>=1/16&&(U=0,G(K,oe,it)),!xt){Kt&&(Kt=!1,tt());return}Kt=!0,Ot+=z,gt+=z,!(gt<Nt)&&(gt=gt%Nt,Z(it))}}}function $v(){const r=document.createElement("canvas");r.width=256,r.height=256;const t=r.getContext("2d"),e=t.createRadialGradient(128,128,10,128,128,126);return e.addColorStop(0,"rgba(255,240,210,0.9)"),e.addColorStop(.5,"rgba(255,240,210,0.35)"),e.addColorStop(1,"rgba(255,240,210,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),new fs(r)}function Zv(){const r=document.createElement("canvas");r.width=512,r.height=256;const t=r.getContext("2d");t.clearRect(0,0,512,256);const e=t.createRadialGradient(96,140,4,96,140,180);e.addColorStop(0,"rgba(50,130,255,0.22)"),e.addColorStop(.45,"rgba(30,80,200,0.08)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,512,256);const n=t.createRadialGradient(420,128,4,420,128,180);n.addColorStop(0,"rgba(255,112,32,0.25)"),n.addColorStop(.45,"rgba(255,90,20,0.09)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,512,256);const i=new fs(r);return i.colorSpace=Te,i}function Jv(){const r=document.createElement("canvas");r.width=1024,r.height=384;const t=r.getContext("2d");t.clearRect(0,0,1024,384);const e=t.createLinearGradient(0,0,0,384);e.addColorStop(0,"rgba(120,165,255,0.14)"),e.addColorStop(.28,"rgba(255,170,80,0.11)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,1024,384);const n=[70,190,320,450,574,704,834,954];for(let s=0;s<n.length;s++){const o=n[s],a=30,l=t.createRadialGradient(o,a,2,o,a,58);l.addColorStop(0,"rgba(255,248,225,0.95)"),l.addColorStop(.18,"rgba(255,225,165,0.55)"),l.addColorStop(.5,"rgba(255,170,80,0.18)"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.fillRect(o-60,a-60,120,120),t.fillStyle="rgba(255,252,240,0.98)",t.beginPath(),t.arc(o,a,6.5,0,Math.PI*2),t.fill(),t.fillStyle="rgba(180,200,230,0.45)",t.fillRect(o-20,a-12,40,4)}t.fillStyle="rgba(90,150,255,0.35)",t.fillRect(0,86,1024,4),t.fillStyle="rgba(255,130,45,0.28)",t.fillRect(0,96,1024,2);const i=new fs(r);return i.colorSpace=Te,i}function Qv(){const r=document.createElement("canvas");r.width=64,r.height=64;const t=r.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,246,220,0.8)"),e.addColorStop(.6,"rgba(255,220,160,0.22)"),e.addColorStop(1,"rgba(255,200,120,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new fs(r)}const le=(r,t,e)=>Math.max(t,Math.min(e,r)),Ah=(r,t,e)=>r+(t-r)*e,Wi=r=>r==="BOS"?"HOU":"BOS";function Rh(){return{BOS:{fgm:0,fga:0,tpm:0,tpa:0,pts:0,stl:0,blk:0},HOU:{fgm:0,fga:0,tpm:0,tpa:0,pts:0,stl:0,blk:0}}}function ty(){try{const r=JSON.parse(wu("bounce-record",'{"wins":0,"losses":0}'));return{wins:r.wins|0,losses:r.losses|0}}catch{return{wins:0,losses:0}}}class ey{constructor({canvas:t,input:e,audio:n,ui:i}){this.canvas=t,this.input=e,this.audio=n,this.ui=i,this.renderer=new c_({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Te,this.renderer.toneMapping=Ph,this.renderer.toneMappingExposure=1.12,this.scene=new h_,this.camera=new Ge(26,16/9,.5,260),this.arena=Kv(this.scene),this.fx=new Nv(this.scene),this.ball=new Iv(this.scene),this.ball.onEvent=(s,o)=>this._onBallEvent(s,o),this.teams={BOS:[],HOU:[]},this.players=[];for(const s of["BOS","HOU"])ox[s].forEach((o,a)=>{const l=new Lv({teamId:s,teamConf:nn[s],roster:o,index:a,isUser:s==="BOS"&&a===0,scene:this.scene});this._resetRuntime(l),this.teams[s].push(l),this.players.push(l)});if(this.ctrl=null,this._manualCtrl=null,this.diffKey="normal",this.conf=Bo.normal,this.phase="menu",this.demoMode=!1,this.paused=!1,this.scores={BOS:0,HOU:0},this.stats=Rh(),this.quarter=1,this.clock=$.quarterSeconds,this.shotClock=$.shotClock,this.possTeam="BOS",this.hype=.15,this._lastAudioHype=.15,this.shake=0,this.camFocus=0,this.titleT=0,this.deadTimer=0,this.deadNextTeam=null,this.deadFormation=null,this.breakTimer=0,this.buzzerWait=0,this._breakNextQuarter=2,this._nextPossTeam="BOS",this._endAfterDead=!1,this._shotInFlight=!1,this._buzzerPending=!1,this._buzzerAlreadySounded=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this._now=performance.now(),this._slowmoT=0,this._camKick=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._makeStreak={BOS:0,HOU:0},this._hint=this._newHintState(),this._mvp=null,this.record=ty(),this.ui.updateRecord(this.record),this._proj=new P,this._lastT=performance.now(),this._menuInited=!1,this.stage=document.getElementById("stage"),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),window.addEventListener("orientationchange",()=>setTimeout(this._onResize,150)),window.ResizeObserver)try{new ResizeObserver(this._onResize).observe(this.stage)}catch{}this.resize(),this.input.onPause=()=>{["live","dead","break"].includes(this.phase)&&this.togglePause()},this.ui.showScreen("title"),this.ui.showHud(!1),this.ui.setPauseButtonVisible(!1),this.ui.setTouchVisible(!1),this._setupTitleScene()}_resetRuntime(t){t.vel.set(0,0,0),t.pos.set(0,0,0),t.hasBall=!1,t.charging=!1,t.charge=0,t.chargeTarget=1.07,t.humanCharge=!1,t.state="idle",t.actionT=0,t.actionDur=1,t.jumpY=0,t.stamina=100,t._wantVx=0,t._wantVz=0,t._noPickup=0,t._stealCooldown=0,t._trailAcc=0,t._dribPrev=0,t._contestT=0,t._dunk=null,t._sprinting=!1,t._exhausted=!1,t.points=0,t.fgm=0,t.fga=0,t.ai={think:.3+Math.random()*.4,handleThink:.3+Math.random()*.3,cutT:0,cutThink:2+Math.random()*2,stealT:.5+Math.random()*.6,driveSide:Math.random()<.5?1:-1}}resize(){const t=this.stage.clientWidth,e=this.stage.clientHeight;t<2||e<2||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this._hint&&(this._hint.rect=null,this._hint.cur=null,this._hint.blocked=!1),this._updateCamera(0,!0))}startLoop(){this.renderer.setAnimationLoop(()=>this._frame())}_frame(){const t=performance.now(),e=Math.min((t-this._lastT)/1e3,.05);if(this._lastT=t,this._now=t,this.phase==="menu")this._updateMenu(e);else if(this.paused){const n=this.input.consumeEvents();for(const i of n)if(i.type==="pause"){this.togglePause();break}}else{const n=this._slowmoT>0?.35:1;this._slowmoT>0&&(this._slowmoT=Math.max(0,this._slowmoT-e)),this._updateGame(e*n,e)}this.renderer.render(this.scene,this.camera)}_setupTitleScene(){var s,o,a,l;this.phase="menu",this.demoMode=!1,this.paused=!1,this.ctrl=null,this.cancelAllCharges(),this._buzzerPending=!1,this.buzzerWait=0,this._slowmoT=0,this._camKick=null,this._shootBuffer=0,this._endAfterDead=!1,this._oobTo=null,this.deadFormation=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._hint=this._newHintState(),(o=(s=this.ui).hideHint)==null||o.call(s);for(const c of this.players)c._dunk=null,c.charging=!1,c.charge=0,c.humanCharge=!1,c._stealCooldown=0,c.state="idle",c.actionT=0;this.ball.detach();const t=this.teams.BOS,e=this.teams.HOU,n=[[-2.4,.2],[-3.6,2.9],[-3.6,-2.6]],i=[[2.4,-.2],[3.6,2.7],[3.6,-2.8]];t.forEach((c,h)=>{c.teleport(n[h][0],n[h][1]),c.faceDir(1,0),c.facing=c.facingTarget,c.state="idle",c.setControlled(!1),c.hasBall=!1}),e.forEach((c,h)=>{c.teleport(i[h][0],i[h][1]),c.faceDir(-1,0),c.facing=c.facingTarget,c.state="idle",c.setControlled(!1),c.hasBall=!1}),this.ball.attach(t[0]),(l=(a=this.ball).teleportTo)==null||l.call(a,0,0,0),this.titleT=0,this.camFocus=0,this.hype=.2}_updateMenu(t){this.titleT+=t,this._updateHeldBall(t),this.ball.update(t);for(const e of this.players)e.jumpY=0,e.update(t);this.arena.update(t,.25),this.fx.update(t),this.camFocus=Math.sin(this.titleT*.28)*3.4,this._updateCamera(t)}startGame(t){var e,n;this.diffKey=t||this.ui.selectedDiff||"normal",this.conf=Bo[this.diffKey]||Bo.normal,this.scores={BOS:0,HOU:0},this.stats=Rh(),this.quarter=1,this.clock=$.quarterSeconds,this.shotClock=$.shotClock,this.paused=!1,this.input.clearTransient(),this.hype=.6,this.shake=0,this.buzzerWait=0,this._endAfterDead=!1,this._shotInFlight=!1,this._buzzerPending=!1,this._buzzerAlreadySounded=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this._slowmoT=0,this._camKick=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._makeStreak={BOS:0,HOU:0},this._hint=this._newHintState(),this._mvp=null,(n=(e=this.ui).hideHint)==null||n.call(e),this.deadTimer=0,this.breakTimer=0,this.camFocus=0,this.deadFormation=null;for(const i of this.players)this._resetRuntime(i),i.setControlled(!1);this.cancelAllCharges(),this.ball.outOfBounds=!1,this.ball.scoredOn=0,this.ball.lastShotMeta=null,this.ball._intercepted=!1,this.ball.flight=null,this.possTeam="BOS",this._placeFormation("BOS"),this.ball.attach(this.teams.BOS[0]),this.phase="live",this._updateControl(),this.ui.showScreen(null),this.ui.hideTransient(),this.ui.showHud(!0),this.ui.setPauseButtonVisible(!0),this.ui.setTouchVisible(!this.demoMode),this.audio.init(),this.audio.whistle(),this.ui.banner("开球！","第 1 节 · PNE vs FOX",""),this._lastT=performance.now(),this._updateCamera(0,!0),this._updateUI(0)}restart(){this.paused=!1,this.startGame(this.diffKey)}setDemoMode(t){this.demoMode=!!t,this.demoMode?(this._manualCtrl=null,this.ctrl&&this.ctrl.setControlled(!1),this.ctrl=null,this.cancelAllCharges(),this.ui.updateMeter({visible:!1}),this.ui.setTouchVisible(!1),this.ui.setPauseButtonVisible(!1)):(this.ui.setTouchVisible(!0),this.ui.setPauseButtonVisible(this.phase==="live"||this.phase==="dead"||this.phase==="break"),this._updateControl())}quitToTitle(){this.paused=!1,this.input.clearTransient(),this.ui.hideTransient(),this.ui.showHud(!1),this.ui.setPauseButtonVisible(!1),this.ui.setTouchVisible(!1),this._setupTitleScene(),this.ui.showScreen("title"),this.audio.setHype(.1),this._lastT=performance.now()}togglePause(){["live","dead","break"].includes(this.phase)&&(this.paused&&this.phase==="over"||(this.paused=!this.paused,this.paused?(this.cancelAllCharges(),this._shootBuffer=0,this.input.clearTransient(),this.ui.updateMeter({visible:!1}),this._setHint(null),this._refreshShootMode(),this.ui.showPause(!0,`PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`),this.ui.setTouchVisible(!1),this.audio.setHype(0)):(this.input.clearTransient(),this.phase==="break"?this.ui.showScreen("break"):this.ui.showScreen(null),this.ui.setTouchVisible(!0),this._refreshShootMode(),this._lastT=performance.now())))}_computeFormation(t){const e=nn[t].attack,n=this.teams[t],i=this.teams[Wi(t)],s=new Map,o=e*$.rimX;s.set(n[0],{x:-e*4.6,z:0}),s.set(n[1],{x:o-e*4.9,z:4.4}),s.set(n[2],{x:o-e*5.4,z:-4});const a=-e*$.rimX;for(let l=0;l<3;l++){const c=s.get(n[l]),h=a-c.x,u=0-c.z,f=Math.hypot(h,u)||1,d=l===0?1.4:1.9,m=le(c.x+h/f*d,-12.2,$.playerMaxX),_=le(c.z+u/f*d,-6.8,6.8);s.set(i[l],{x:m,z:_})}return s}_placeFormation(t){const e=this._computeFormation(t),n=nn[t].attack;for(const i of this.players){const s=e.get(i);s&&(i.pos.set(s.x,0,s.z),i.vel.set(0,0,0),i._wantVx=0,i._wantVz=0,i.jumpY=0,i.state="idle",i.actionT=0,i.charging=!1,i.charge=0,i.humanCharge=!1,i._dunk=null,i.faceDir(i.teamId===t?n:-n,0),i.facing=i.facingTarget)}return e}_refreshShootMode(){if(!this.ui.setShootMode)return;const t=this.ball,e=this.phase==="live"&&!this.paused&&t.state==="held"&&t.holder&&t.holder.teamId==="HOU";this.ui.setShootMode(e?"steal":"shoot")}_newHintState(){return{liveSince:null,show1Ms:-1,moveAcc:0,lastPos:null,cur:null,blocked:!1,rect:null,done1:!1,done2:!1,done3:!1}}_setHint(t){const e=this._hint;if(!e||e.cur===t||(e.cur=t,e.blocked=!1,typeof this.ui.showHint!="function"||typeof this.ui.hideHint!="function"))return;if(!t){this.ui.hideHint();return}const n=!!(this.ui.isTouch||this.input&&this.input.isTouch);t==="move"?this.ui.showHint("① 移动球员",n?"左摇杆 / WASD，冲向右侧篮筐":"WASD 移动，冲向右侧篮筐"):t==="dunk"?this.ui.showHint("② 篮下扣篮","靠近篮筐按投篮键，直接起飞"):this.ui.showHint("③ 绿区松手","按住投篮蓄力，到绿区松手最准")}_updateHints(t){const e=this._hint;if(!e)return;if(this.phase!=="live"||this.paused){e.lastPos=null,e.liveSince=null,this._setHint(null);return}const n=performance.now();e.liveSince==null&&(e.liveSince=n);const i=(n-e.liveSince)/1e3,s=this.ctrl;s&&(e.lastPos&&(e.moveAcc+=Math.hypot(s.pos.x-e.lastPos.x,s.pos.z-e.lastPos.z)),e.lastPos={x:s.pos.x,z:s.pos.z}),this.quarter>1&&(e.done3=!0);let o=null;e.done1||(e.moveAcc>=2.5&&(e.done1=!0),!e.done1&&i>=.5&&(e.show1Ms<0&&(e.show1Ms=n),n-e.show1Ms>=4e3?e.done1=!0:o="move"));const a=this.ball,l=a.state==="held"&&a.holder&&s&&a.holder===s;if(!e.done1){if(o&&s&&s.charging&&(o=null),this._setHint(o),!o){e.blocked=!1;return}this._finishHintDisplay(e,o);return}if(!o&&l){const c=nn.BOS.attack*$.rimX,h=Math.hypot(c-s.pos.x,s.pos.z);!e.done2&&s.pos.x>-2?o="dunk":(!e.done3&&h>5||e.done2&&!e.done3&&h>5)&&(o="green")}if(o&&s&&s.charging&&(o=null),this._setHint(o),!o){e.blocked=!1;return}this._finishHintDisplay(e,o)}_finishHintDisplay(t,e){const n=this.ui.el&&this.ui.el.hint;if(!n)return;if(!n.classList.contains("hidden")){const s=n.getBoundingClientRect();s.width>1&&s.height>1&&(t.rect=s)}if(!t.rect)return;const i=this._hintRectBlocked(t.rect);i&&!t.blocked?(this.ui.hideHint(),t.blocked=!0):!i&&t.blocked&&(t.blocked=!1,t.cur=null,this._setHint(e))}_hintRectBlocked(t){const e=this.ui.el||{},n=[e.btnSound,e.btnPause,e.banner,this.ui.meter,document.querySelector(".scoreboard"),e.joystick,e.btnShoot,e.btnPass,e.btnSprint];for(const i of n){if(!i)continue;let s;try{s=getComputedStyle(i)}catch{continue}if(s.display==="none"||s.visibility==="hidden"||parseFloat(s.opacity||"1")<.02)continue;const o=i.getBoundingClientRect();if(o.width<=1||o.height<=1)continue;const a=Math.min(t.right,o.right)-Math.max(t.left,o.left),l=Math.min(t.bottom,o.bottom)-Math.max(t.top,o.top);if(a>0&&l>0&&a*l>4)return!0}return!1}_updateControl(){if(this.demoMode||this.phase!=="live")return;const t=this.ball;let e=null,n=!1;if(t.state==="held"&&t.holder&&t.holder.teamId==="BOS")e=t.holder,n=!0,this._manualCtrl=null;else if(t.state==="pass"&&t.flight&&t.flight.receiver&&t.flight.receiver.teamId==="BOS")e=t.flight.receiver,n=!0,this._manualCtrl=null;else if(this._manualCtrl&&this._manualCtrl.teamId==="BOS"&&this._manualCtrl.state!=="stumble"&&this._manualCtrl.state!=="dunk")e=this._manualCtrl,n=!0;else{this._manualCtrl=null;let i=1e9;for(const s of this.teams.BOS){let o=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z);s===this.ctrl&&(o-=1.6),(s.state==="stumble"||s.state==="dunk")&&(o+=2.5),o<i&&(i=o,e=s)}e!==this.ctrl&&this._ctrlCooldown>0&&(e=this.ctrl)}e&&e!==this.ctrl&&(this.ctrl&&this.ctrl.setControlled(!1),e.setControlled(!0),this.ctrl=e,n?this._ctrlCooldown=.25:this.phase==="live"&&(this._ctrlCooldown=.25))}_handleAction(t){if(this.demoMode)return;const e=this.ctrl;if(!e)return;const n=this.ball,i=n.state==="held"?n.holder:null;if(t.type==="shootDown")if(i===e){const s=nn.BOS.attack*$.rimX;this._hint&&Math.hypot(s-e.pos.x,e.pos.z)<5&&(this._hint.done2=!0),this._beginShotOrDunk(e)}else i&&i.teamId!==e.teamId?this.attemptSteal(e,!0):n.state==="loose"?e._stealCooldown<=0&&(e.playAction("steal",.28),e._stealCooldown=.4):n.state==="pass"&&n.flight&&n.flight.receiver===e&&(this._shootBuffer=.15);else t.type==="shootUp"?e.charging&&e.humanCharge?this.releaseShotFor(e,t.t):this._shootBuffer=0:t.type==="passDown"?i===e?(e.charging&&this.cancelCharge(e),this.doPass(e)):n.state==="pass"&&n.flight&&n.flight.receiver===e||this.switchDefender():t.type==="switchDown"&&i!==e&&this.switchDefender()}_beginShotOrDunk(t){if(["dunk","shoot","stumble"].includes(t.state)||this.phase!=="live"||this.clock<=0||this._buzzerPending)return;const e=nn[t.teamId].attack;Math.hypot(e*$.rimX-t.pos.x,t.pos.z)<3.4?this.startDunk(t):this._startHumanCharge(t)}_updateUserMovement(t){if(this.demoMode)return;const e=this.ctrl;if(!e)return;if(["shoot","dunk","stumble","celebrate"].includes(e.state)){e._sprinting=!1,e.stamina=Math.min(100,e.stamina+t*12);return}const i=this.ball;if(i.state==="pass"&&i.flight&&i.flight.receiver===e){const l=this.input.getMove();if(Math.hypot(l.x,l.y)<.12){const c=i.flight.to.x,h=i.flight.to.z,u=c-e.pos.x,f=h-e.pos.z,d=Math.hypot(u,f);if(e._sprinting=!1,e.stamina=Math.min(100,e.stamina+t*15),d>.15){const m=d<.7?5.2*(.4+.6*(d/.7)):5.2;e._wantVx=u/d*m,e._wantVz=f/d*m,e.faceDir(u,f)}return}}const s=this.input.getMove(),o=Math.hypot(s.x,s.y),a=!!e._sprinting;if(o>.12){const l=this.input.isSprinting()&&!e.charging,c=a?e.stamina>0:e.stamina>=25,h=l&&c;let u=h?cs.sprintSpeed:cs.runSpeed;e.charging&&(u*=.34),h?(e.stamina=Math.max(0,e.stamina-t*24),e.stamina<=0&&(e.stamina=0)):e.stamina=Math.min(100,e.stamina+t*15),e._sprinting=h,e._wantVx=s.x/o*u*Math.min(o,1),e._wantVz=-s.y/o*u*Math.min(o,1),e.faceDir(e._wantVx,e._wantVz)}else e.stamina=Math.min(100,e.stamina+t*17),e._sprinting=!1}_startHumanCharge(t){t.charging||(t.charging=!0,t.charge=0,t.chargeTarget=pe.humanChargeTarget,t.humanCharge=!0,this.audio.chargeTick())}_startAICharge(t){if(this.clock<=0||this._buzzerPending||t.charging||t.state!=="idle")return;t.charging=!0,t.charge=0,t.humanCharge=!1;let e=t.teamId==="HOU"?this.conf.aiCharge:"neutral";e==="green"?t.chargeTarget=pe.sweetMin+.03+Math.random()*(pe.sweetMax-pe.sweetMin-.06):e==="wild"?t.chargeTarget=Math.random()<.5?.18+Math.random()*.28:.99+Math.random()*.08:t.chargeTarget=le(.8+(Math.random()-.5)*.46,.42,1.03)}_updateCharges(t){for(const e of this.players)if(e.charging){if(e.state==="dunk"||e.state==="stumble"){e.charging=!1,e.charge=0,e.humanCharge=!1;continue}if(e.humanCharge&&!(this.ball.state==="held"&&this.ball.holder===e)){e.charging=!1,e.charge=0,e.humanCharge=!1;continue}e.charge+=t/pe.chargeTime,e.charge>=e.chargeTarget&&this.releaseShotFor(e)}}releaseShotFor(t,e){if(!t.charging)return;const n=t.humanCharge;let i=t.charge;if(n&&e){const s=this._now-e;s>0&&s<150&&(i=Math.max(0,i-s/1e3/pe.chargeTime))}t.charging=!1,t.charge=0,t.humanCharge=!1,t.chargeTarget=pe.humanChargeTarget,this.ball.state==="held"&&this.ball.holder===t&&this.phase==="live"&&(this._shootBuffer=0,n&&this._hint&&(this._hint.done3=!0),this.shootBall(t,i,n))}cancelCharge(t){t.charging=!1,t.charge=0,t.humanCharge=!1,t.chargeTarget=pe.humanChargeTarget}cancelAllCharges(t=null){for(const e of this.players)e!==t&&this.cancelCharge(e)}_sweetWindow(t,e){return e&&this.hot[t]?{min:pe.sweetMin-pe.hotWindowPad,max:pe.sweetMax+pe.hotWindowPad}:{min:pe.sweetMin,max:pe.sweetMax}}_releaseBonus(t,e,n){const i=this._sweetWindow(n,e);if(t>=i.min&&t<=i.max)return pe.sweetBonus;if(t>=1.06)return-.16;const s=t<i.min?i.min-t:t-i.max;return-Math.min(pe.fullPenalty,s*.95)}_contest(t){let e=0;for(const n of this.players){if(n.teamId===t.teamId)continue;const i=Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z);if(i<2.6){let s=(2.6-i)/2.6;n._contestT>0&&(s*=1.45),e+=Math.min(1,s)}}return Math.min(1,e*.82)}_nearestOpponent(t){let e=null,n=1e9;for(const i of this.players){if(i.teamId===t.teamId)continue;const s=Math.hypot(i.pos.x-t.pos.x,i.pos.z-t.pos.z);s<n&&(n=s,e=i)}return e?{p:e,dist:n}:null}shootBall(t,e,n){if(this.phase!=="live"||this.clock<=0||this._buzzerPending)return;const i=t.teamId,s=nn[i].attack,o=s*$.rimX,a=o-t.pos.x,l=-t.pos.z,c=Math.hypot(a,l),h=c>=6.55,u=this._contest(t);let f=this._releaseBonus(e,n,i);n?f+=this.conf.userBonus:f+=this.conf.aiShot+(this.hot[i]?pe.hotAIShot:0)+(Math.random()-.45)*.06;const d=h?Math.max(.1,.275-.03*(c-6.75)):.78-.38*(c/6.75),m=this.hot[i]&&!n?pe.hotCap:.97;let _=le(d+f-u*.34,.035,m);const g=this.stats[i];g.fga++,h&&g.tpa++,t.fga=(t.fga||0)+1,this._shotInFlight=!0,this.cancelCharge(t),t.playAction("shoot",.48),t.faceDir(a,l),t.facingTarget=Math.atan2(a,l);const p=this._nearestOpponent(t);if(p&&p.dist<1.05&&!h&&Math.random()<.07+u*.1){const N=p.p,B=N.teamId;this.stats[B].blk++,N._contestT=.42;const I=new P(t.pos.x+Math.sin(t.facing)*.26,1.5,t.pos.z+Math.cos(t.facing)*.26);this.ball.detach();const W=new P(t.pos.x-o,0,t.pos.z);W.lengthSq()<.01&&W.set(-s,0,0),W.normalize(),this.ball.state="loose",this.ball.flight=null,this.ball.pos.copy(I),this.ball.vel.set(W.x*3.2+(Math.random()-.5)*2.2,3.8,W.z*3.2+(Math.random()-.5)*2.2),this.ball.scoredOn=0,this.ball.outOfBounds=!1,this.ball.lastShotMeta=null,this._oobTo=B,this._makeStreak[i]=0,this.fx.burst(I.x,I.y,I.z,[16739179,16777215,16765773],12,3.2,6,.5),this.shake=Math.max(this.shake,.16),this.audio.rim(.6),this.ui.banner("盖帽！","球被扇飞了！","block"),this.hype=Math.min(1,this.hype+.3);return}const x=Math.random()<_;p&&p.dist<1.9&&(p.p._contestT=.42);const M=Math.random()*Math.PI*2,v=.27+Math.random()*.1,L=x?new P(o+(Math.random()-.5)*.05,$.rimY+.005,(Math.random()-.5)*.05):new P(o+Math.cos(M)*v,$.rimY+(Math.random()-.5)*.05,Math.sin(M)*v),E=Math.sin(t.facing),w=Math.cos(t.facing),R=new P(t.pos.x+E*.26,1.95+t.jumpY,t.pos.z+w*.26),S=1.55+c*.2,y=.62+c*.05+S*.035,C={shooter:t,team:i,points:h?3:2,make:x,isThree:h};this.ball.launchShot(R,L,y,S,C),this.audio.release(.8)}startDunk(t){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||!(this.ball.state==="held"&&this.ball.holder===t)||t.state==="dunk")return;const e=nn[t.teamId].attack,n=e*$.rimX;if(Math.hypot(n-t.pos.x,t.pos.z)>4.1)return;const s=this._contest(t);let o=pe.dunkBase-s*pe.dunkDefense;t.teamId==="BOS"?o+=this.conf.userBonus*.5:o+=(this.conf.aiShot+(this.hot[t.teamId]?pe.hotAIShot:0))*.5,o=le(o,pe.dunkMin,pe.dunkMax);const a=Math.random()<o,c=(t===this.ctrl?this.input.isSprinting():!1)||s>=pe.dunkPowerThreshold;this.cancelCharge(t),t.charging=!1,t.charge=0,t.humanCharge=!1,t.stamina=Math.max(0,t.stamina-12);const h=c?.74:.8;t.playAction("dunk",h),t.facingTarget=Math.atan2(e,0),t.facing=t.facingTarget,t._dunk={t:0,dur:h,startX:t.pos.x,startZ:t.pos.z,endX:n-e*.85,endZ:le(t.pos.z*.35,-1.5,1.5),make:a,power:c,hoopDir:e,resolved:!1},this.stats[t.teamId].fga++,t.fga=(t.fga||0)+1,this._shotInFlight=!0,this.audio.release(.95)}_updateDunks(t){for(const e of this.players){const n=e._dunk;if(!n)continue;n.t+=t;const i=Math.min(n.t/n.dur,1),s=i<.72?this._easeInOut(i/.72):1;if(e.pos.x=Ah(n.startX,n.endX,s),e.pos.z=Ah(n.startZ,n.endZ,s),e.jumpY=Math.sin(Math.min(i/.86,1)*Math.PI)*(n.power?1.3:1.16),!n.resolved&&this.ball.state==="held"&&this.ball.holder===e){const o=Math.sin(e.facing),a=Math.cos(e.facing),l=a*.24,c=-o*.24;if(this.ball.pos.set(e.pos.x+l+o*.2,1.5+e.jumpY+.5,e.pos.z+c+a*.2),this.ball.sync(),i>=.58){n.resolved=!0;const h=n.hoopDir*$.rimX,u=this.ball.pos.clone();let f;if(n.make)f=new P(h+(Math.random()-.5)*.04,$.rimY+.005,(Math.random()-.5)*.04);else{const m=Math.random()*Math.PI*2;f=new P(h+Math.cos(m)*.31,$.rimY,Math.sin(m)*.31)}const d={shooter:e,team:e.teamId,points:2,make:n.make,isThree:!1,isDunk:!0,powerDunk:n.power};this.ball.launchShot(u,f,.18,.05,d),this.audio.dunk(),this.shake=Math.max(this.shake,n.power?.3:.24)}}i>=1&&(e.teamId==="BOS"&&this._hint&&(this._hint.done2=!0),e.state="idle",e.actionT=0,e.jumpY=0,e._dunk=null)}}_easeInOut(t){return t=le(t,0,1),t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}doPass(t,e=null){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||!(this.ball.state==="held"&&this.ball.holder===t)||t.charging||t._dunk||["dunk","shoot","stumble"].includes(t.state))return;const i=this.teams[t.teamId].filter(g=>g!==t),s=nn[t.teamId].attack;let o=e;if(!o){let g=-1e9;for(const p of i){const x=this._nearestOpponent(p),M=x?Math.min(x.dist,4.5):4.5,v=Math.hypot(p.pos.x-t.pos.x,p.pos.z-t.pos.z),L=(p.pos.x-t.pos.x)*s,E=M*.95+L*.28-v*.12;E>g&&(g=E,o=p)}}if(!o)return;const a=le(o.pos.x+o.vel.x*.3+s*.45,-12.2,$.playerMaxX),l=le(o.pos.z+o.vel.z*.3,-6.8,6.8),c=Math.sin(t.facing),h=Math.cos(t.facing),u=new P(t.pos.x+c*.28,1.15,t.pos.z+h*.28),f=Math.hypot(a-u.x,l-u.z),d=le(f/13.5,.2,.55),m=.5+f*.055,_=new P(a,.95,l);this.ball.launchPass(u,_,d,m,o),this.ball._intercepted=!1,this.audio.release(.55),t.faceDir(a-t.pos.x,l-t.pos.z)}switchDefender(){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||this.demoMode)return;const t=this.ball;if(t.state==="held"&&t.holder&&t.holder.teamId==="BOS"||t.state==="pass"&&t.flight&&t.flight.receiver&&t.flight.receiver.teamId==="BOS")return;const e=this.teams.BOS.filter(i=>i!==this.ctrl&&i.state!=="stumble"&&i.state!=="dunk");if(!e.length)return;e.sort((i,s)=>{const o=Math.hypot(i.pos.x-t.pos.x,i.pos.z-t.pos.z),a=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z);return o-a});const n=e[0];this.ctrl&&(this.cancelCharge(this.ctrl),this.ctrl.setControlled(!1)),n.setControlled(!0),this.ctrl=n,this._manualCtrl=n,this._ctrlCooldown=.45,this._shootBuffer=0,this.fx.ring(n.pos.x,.05,n.pos.z,3800970,.25,1.2,.3),this.audio.uiClick(),this._refreshShootMode()}attemptSteal(t,e){if(this.phase!=="live"||this.clock<=0||this._buzzerPending||t._stealCooldown>0||["dunk","stumble","shoot","steal"].includes(t.state))return;const n=this.ball.state==="held"?this.ball.holder:null,i=()=>{t._stealCooldown=e?.66:this.conf.aiReact*(.9+Math.random()*.5)};if(!n||n.teamId===t.teamId){t.playAction("steal",.24),i();return}const s=n.pos.x-t.pos.x,o=n.pos.z-t.pos.z,a=Math.hypot(s,o);if(t.faceDir(s,o),t.facingTarget=Math.atan2(s,o),a>1.7){t.playAction("steal",.24),i();return}if(n.state==="dunk"&&n._dunk&&n._dunk.t<.2){t.playAction("steal",.24),i();return}t.playAction("steal",.24),i();let l=e?pe.stealPlayer:this.conf.aiSteal*(t.teamId==="HOU"?1:pe.stealAICoefBos);if(n.charging&&(l+=.08),Math.random()>=l)return;this.stats[t.teamId].stl++,this.cancelCharge(n),n.charging=!1,n.charge=0,n.humanCharge=!1,n.hasBall=!1,n._dunk?(n._dunk=null,n.state="idle",n.actionT=0):n.playAction("stumble",.45),n.jumpY=0,this.ball.attach(t),t._noPickup=.15;const c=this.possTeam;this.possTeam=t.teamId,c!==t.teamId&&(this._makeStreak[c]=0,this._onPossessionChange(c,t.teamId)),this._oobTo=null,this.shotClock=$.shotClock,this._shotInFlight=!1,this.cancelAllCharges(t),this.ball.lastShotMeta=null,this.audio.steal(),this.fx.ring(t.pos.x,.05,t.pos.z,t.teamId==="BOS"?3997583:16738890,.3,1.9,.42),this.fx.burst(t.pos.x,.95,t.pos.z,[9169407,16777215],10,2.6,5,.45),this.fx.afterimage(t.root,9169407,{life:.18,opacity:.35}),this.ui.banner("抢断！",t.teamId==="BOS"?"漂亮！":"小心丢球！","steal"),this.hype=Math.min(1,this.hype+.45),this._startHotIfPending(t.teamId),t.state="idle",t.actionT=0,t.actionDur=0}_steerTo(t,e,n,i,s,o=!1){const a=e-t.pos.x,l=n-t.pos.z,c=Math.hypot(a,l);if(c<.1){t._wantVx=0,t._wantVz=0;return}const h=c<.7?i*(.4+.6*(c/.7)):i;t._wantVx=a/c*h,t._wantVz=l/c*h,o||t.faceDir(a,l)}_offSpot(t,e,n){const i=performance.now()/1e3;return t.index===1?{x:le(e-n*4.5,-12.2,$.playerMaxX),z:le(4.2+Math.sin(i*.7+1.3)*.35,-6.6,6.6)}:{x:le(e-n*5.3,-12.2,$.playerMaxX),z:le(-4+Math.sin(i*.6+2.1)*.35,-6.6,6.6)}}_assignMarks(t,e){const n=[];for(const o of t)for(const a of e)n.push({d:o,o:a,dist:Math.hypot(o.pos.x-a.pos.x,o.pos.z-a.pos.z)});n.sort((o,a)=>o.dist-a.dist);const i=new Map,s=new Set;for(const o of n)i.has(o.d)||s.has(o.o)||(i.set(o.d,o.o),s.add(o.o));return i}_pickPassMate(t){const e=this.teams[t.teamId],n=nn[t.teamId].attack;let i=null,s=-1e9;for(const o of e){if(o===t)continue;const a=this._nearestOpponent(o),l=a?Math.min(a.dist,4.5):4.5,c=(o.pos.x-t.pos.x)*n,h=Math.hypot(o.pos.x-t.pos.x,o.pos.z-t.pos.z),u=l*1+c*.25-h*.15;u>s&&(s=u,i=o)}return i}_updateAI(t){const e=this.ball;if(this.phase==="dead"){this._deadSteer(t);return}if(this.phase!=="live")return;const n=e.state==="held"?e.holder:null,i=e.state==="pass"?e.flight:null;i&&i.receiver&&i.receiver!==this.ctrl&&this._steerTo(i.receiver,i.to.x,i.to.z,5.2,t,!0);for(const s of["BOS","HOU"]){const o=this.teams[s],a=nn[s].attack,l=a*$.rimX,c=-a*$.rimX;if(e.state==="held"&&n&&n.teamId===s||i&&i.receiver&&i.receiver.teamId===s)for(const u of o){if(u===this.ctrl||u===n||u===(i&&i.receiver)||u.hasBall||u.charging||u.state==="stumble"||u.state==="steal")continue;const f=u.ai;f.cutT>0?f.cutT-=t:(f.cutThink-=t,f.cutThink<=0&&(f.cutThink=2.4+Math.random()*2.2,Math.random()<.42&&(f.cutT=1.2)));const d=this._offSpot(u,l,a);let m=d.x,_=d.z;f.cutT>0&&(m=l-a*1.3,_=le(u.pos.z*.35,-2.2,2.2)),n&&Math.hypot(m-n.pos.x,_-n.pos.z)<1.7&&(_+=(_>=n.pos.z?1:-1)*1.4);const g=4.45+(s==="BOS"?.4:0);this._steerTo(u,m,_,g,t)}else if(e.state==="loose"){const u=o.filter(_=>_!==this.ctrl);if(!u.length)continue;let f=null,d=1e9;for(const _ of u){if(_.state==="stumble"||_.state==="dunk")continue;const g=Math.hypot(_.pos.x-e.pos.x,_.pos.z-e.pos.z);g<d&&(d=g,f=_)}const m=s==="HOU"?Math.max(0,this.conf.aiSpeed-4.95):0;for(const _ of u)if(_===f){const g=le(e.pos.x+e.vel.x*.18,-12.2,$.playerMaxX),p=le(e.pos.z+e.vel.z*.18,-7,7);this._steerTo(_,g,p,5.5+m,t)}else this._steerTo(_,c+a*3.2+(_.index-1)*2.2,(_.index-1)*2.7+a*.5,4.6,t)}else{const u=o.filter(m=>m!==this.ctrl);if(!u.length)continue;const f=this.teams[Wi(s)],d=this._assignMarks(u,f);for(const m of u){if(m.charging){m._wantVx=0,m._wantVz=0;continue}const _=d.get(m)||f[0];let g=_===n?.95:i&&_===i.receiver?1.1:1.55;e.state==="shot"&&(g=_===n?1.25:1.35);const p=c-_.pos.x,x=-_.pos.z,M=Math.hypot(p,x)||1,v=le(_.pos.x+p/M*g,-12.1,$.playerMaxX-.1),L=le(_.pos.z+x/M*g,-6.9,6.9),E=(s==="HOU"?this.conf.aiSpeed:5.05)+(_===n?.15:0);this._steerTo(m,v,L,E,t),_===n&&n&&e.state==="held"&&!n.charging&&Math.hypot(m.pos.x-n.pos.x,m.pos.z-n.pos.z)<1.4&&(m.ai.stealT-=t,m.ai.stealT<=0&&(m.ai.stealT=this.conf.aiReact*(.7+Math.random()*.7),this.attemptSteal(m,!1)))}}}for(const s of this.players)s!==this.ctrl&&s===n&&e.state==="held"&&this._aiHandleBall(s,t)}_aiHandleBall(t,e){if(t.charging){t._wantVx=0,t._wantVz=0;return}if(this.clock<=0||this._buzzerPending){t._wantVx=0,t._wantVz=0;return}const s=nn[t.teamId].attack*$.rimX-t.pos.x,o=-t.pos.z,a=Math.hypot(s,o),l=this._nearestOpponent(t),c=l?l.dist:9,h=t.ai;if(a<3.25){t._wantVx=0,t._wantVz=0,this.startDunk(t);return}if(h.handleThink-=e,h.handleThink<=0){h.handleThink=this.conf.aiReact*(.65+Math.random()*.55);const _=c>1.75,g=t.teamId==="HOU"?this.conf.shootProb:.56;if(a>3.6&&a<8.9&&_&&Math.random()<g){this._startAICharge(t);return}if(this.shotClock<2.6&&a<8.8){this._startAICharge(t);return}const p=this._pickPassMate(t);if(p&&Math.random()<.34){const x=this._nearestOpponent(p);if(!x||x.dist>1.6||this.shotClock<2.4){this.doPass(t,p);return}}h.driveSide=t.pos.z>=0?Math.random()<.7?-1:1:Math.random()<.7?1:-1}let u=s/(a||1),f=o/(a||1);for(const _ of this.teams[Wi(t.teamId)]){const g=t.pos.x-_.pos.x,p=t.pos.z-_.pos.z,x=Math.hypot(g,p);if(x<2.4&&x>.01){const M=(2.4-x)/2.4*1.9;u+=g/x*M,f+=p/x*M}}c<2.3&&(f+=h.driveSide*.5),Math.abs(t.pos.z)>6.1&&(f-=Math.sign(t.pos.z)*.9),Math.abs(t.pos.x)>$.playerMaxX-.4&&(u-=Math.sign(t.pos.x)*.9);const d=Math.hypot(u,f)||1,m=(t.teamId==="HOU"?this.conf.aiSpeed:4.95)+.15;t._wantVx=u/d*m,t._wantVz=f/d*m,t.faceDir(u,f)}_deadSteer(t){if(this.deadFormation)for(const e of this.players){const n=this.deadFormation.get(e);if(n){if(e.state==="celebrate"){e._wantVx=0,e._wantVz=0;continue}this._steerTo(e,n.x,n.z,5.8,t,!0)}}}_integratePlayers(t){for(const n of this.players){if(n.state==="dunk"&&n._dunk){n.vel.set(0,0,0);continue}const i=["shoot","steal","stumble","celebrate"].includes(n.state);if(i)n.vel.multiplyScalar(Math.exp(-t*18));else{const s=1-Math.exp(-t*12);n.vel.x+=((n._wantVx||0)-n.vel.x)*s,n.vel.z+=((n._wantVz||0)-n.vel.z)*s}!i&&n!==this.ctrl&&!n._dunk&&Math.hypot(n.vel.x,n.vel.z)>.5&&n.faceDir(n.vel.x,n.vel.z),n.pos.x+=n.vel.x*t,n.pos.z+=n.vel.z*t,n.pos.x=le(n.pos.x,-12.2,$.playerMaxX),n.pos.z=le(n.pos.z,-7,$.playerMaxZ)}const e=this.players.length;for(let n=0;n<e;n++){const i=this.players[n];if(!(i.state==="dunk"||i._dunk))for(let s=n+1;s<e;s++){const o=this.players[s];if(o.state==="dunk"||o._dunk)continue;let a=o.pos.x-i.pos.x,l=o.pos.z-i.pos.z,c=Math.hypot(a,l);const h=.78;if(c<h){c<.001&&(a=Math.random()-.5,l=Math.random()-.5,c=Math.hypot(a,l)||1);const u=(h-c)*.5;i.pos.x-=a/c*u,i.pos.z-=l/c*u,o.pos.x+=a/c*u,o.pos.z+=l/c*u}}}for(const n of this.players)n.pos.x=le(n.pos.x,-12.2,$.playerMaxX),n.pos.z=le(n.pos.z,-7,$.playerMaxZ)}_updateHeldBall(t){const e=this.ball;if(e.state!=="held")return;const n=e.holder;if(!n||n.state==="dunk")return;const i=Math.sin(n.facing),s=Math.cos(n.facing);if(n.state==="shoot")e.pos.set(n.pos.x+i*.26,1.95+n.jumpY,n.pos.z+s*.26);else if(n.charging){const o=Math.min(n.charge,1.05);e.pos.set(n.pos.x+i*.32,1+o*.36+n.jumpY,n.pos.z+s*.32)}else{const o=Math.hypot(n.vel.x,n.vel.z),a=7.4+o*1.05;n.dribblePhase+=t*a;const l=Math.sin(n.dribblePhase),c=Math.abs(l),h=e.radius+c*(.9+Math.min(o,7)*.04),u=.3,f=.32;e.pos.set(n.pos.x+s*u+i*f,h,n.pos.z-i*u+s*f),n._dribPrev>0&&l<=0&&this.audio.bounce(.3+Math.min(o,7)*.05),n._dribPrev=l,n.dribbleAmp=.85+Math.min(o,7)*.04}e.sync()}_onBallEvent(t,e){switch(t){case"bounce":this.phase!=="menu"&&this.audio.bounce(.25+(e.power||.5)*.4);break;case"rim":this.audio.rim(e.power||.6),this.shake=Math.max(this.shake,.05),this.phase==="live"&&this._shotInFlight&&(this.shotClock=$.shotClock);break;case"backboard":this.audio.backboard(e.power||.6),this.shake=Math.max(this.shake,.05),this.phase==="live"&&this._shotInFlight&&(this.shotClock=$.shotClock);break;case"score":this._handleScore(e);break;case"outOfBounds":this._handleOutOfBounds();break;case"passReached":this._handlePassReached(e);break;case"shotReached":e&&e.team&&e.make===!1&&(this._makeStreak[e.team]=0);break}}_endHot(t,e=!1){this.hot[t]&&(this.hot[t]=!1,e||this.ui.toast("火热结束",1200))}_onPossessionChange(t,e){t&&t!==e&&(this._makeStreak[t]=0,this._endHot(t))}_startHotIfPending(t){!this._hotPending[t]||this.hot[t]||(this._hotPending[t]=!1,this.hot[t]=!0,t==="BOS"?this.ui.banner("手感火热！","PNE 绿区扩大，继续得分","hot"):this.ui.banner("FOX 起势了！","对手连中，注意防守","hot"),this.hype=Math.min(1,this.hype+.3))}_handlePassReached(t){if(this.phase!=="live")return;const e=this.ball;if(e.state!=="loose")return;const n=t.receiver;if(!n)return;if(Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z)<pe.closeBonus&&!e.outOfBounds&&(e.attach(n),n.playAction("receive",.2),this.audio.catchBall(),this._oobTo=null,this.possTeam!==n.teamId)){const s=this.possTeam;this.possTeam=n.teamId,this.shotClock=$.shotClock,this._onPossessionChange(s,n.teamId),this._startHotIfPending(n.teamId)}}_checkPassIntercept(){const t=this.ball;if(t.state!=="pass"||!t.flight||t._intercepted)return;const e=t.flight.receiver?t.flight.receiver.teamId:null;if(e&&!(t.pos.y<.35||t.pos.y>2.1))for(const n of this.players){if(n.teamId===e||n.state==="stumble"||n.state==="dunk")continue;if(Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<.62){t._intercepted=!0,t.detach(),t.state="held",t.flight=null,t.attach(n),t.scoredOn=0,t.outOfBounds=!1,n.playAction("receive",.2),this.audio.catchBall(),this.audio.steal(),this.stats[n.teamId].stl++;const s=this.possTeam;this.possTeam=n.teamId,s!==n.teamId&&this._onPossessionChange(s,n.teamId),this.shotClock=$.shotClock,this._shotInFlight=!1,this._oobTo=null,this.fx.ring(n.pos.x,.05,n.pos.z,n.teamId==="BOS"?3997583:16738890,.3,1.8,.4),this.fx.afterimage(n.root,9169407,{life:.18,opacity:.35}),this.ui.banner("抢断！",n.teamId==="BOS"?"拦截成功！":"传球被断了！","steal"),this.hype=Math.min(1,this.hype+.4),this._startHotIfPending(n.teamId),this.cancelAllCharges(n);return}}}_updatePickup(){const t=this.ball;if(t.state!=="loose"||t.outOfBounds||t.scoredOn||t.pos.y>1.55)return;let e=null,n=1e9;for(const s of this.players){if(s._noPickup>0||s.state==="stumble"||s._dunk||s.state==="steal"&&s._stealCooldown>0&&s!==this.ctrl)continue;const o=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z),a=s===this.ctrl?.82:.72;o<a&&o<n&&(n=o,e=s)}if(!e)return;const i=this._shotInFlight;if(t.attach(e),e.playAction("receive",.18),this.audio.catchBall(),this._oobTo=null,this.possTeam!==e.teamId){const s=this.possTeam;this.possTeam=e.teamId,this.shotClock=$.shotClock,this._onPossessionChange(s,e.teamId),this._startHotIfPending(e.teamId)}i&&(this.shotClock=$.shotClock,this._shotInFlight=!1),this.fx.ring(e.pos.x,.05,e.pos.z,e.teamId==="BOS"?3997583:16738890,.3,1.5,.35)}_handleScore(t){if(this.phase==="over"||this.phase==="break"||this.phase==="menu")return;const e=t.meta||this.ball.lastShotMeta,n=t.hoopDir,i=n>0?"BOS":"HOU";if(e&&e.team&&e.team!==i)return;const s=i,o=e&&e.team===s&&e.points?e.points:2,a=this.quarter>=5,l=this._buzzerPending||this.clock<=0,c=this.stats[s];c.fgm++,c.pts+=o,o===3&&c.tpm++,this.scores[s]+=o;const h=e&&e.shooter&&e.shooter.teamId===s?e.shooter:null;h&&(h.points=(h.points||0)+o,h.fgm=(h.fgm||0)+1),this._makeStreak[s]=(this._makeStreak[s]||0)+1,this._makeStreak[s]>=2&&(this._makeStreak[s]=0,this.hot[s]||(this._hotPending[s]=!0));const u=this.arena.hoops[n>0?"right":"left"];u.onScore(1),this.audio.swish(),this.fx.scoreFX(o,u.rimPos.x,u.rimPos.y,u.rimPos.z,{team:s,isDunk:!!(e&&e.isDunk),source:e&&e.shooter?e.shooter.root:null}),this.hype=1,this.ui.bumpTeam(s);const f=this._project(u.rimPos.x,u.rimPos.y+.75,u.rimPos.z);let d,m,_="";if(a?(d="金球制胜！",m=`${s} 险胜`,_="buzzer"):l?(d="绝杀！",m=`${s} +${o} · 压哨命中`,_="buzzer"):e&&e.isDunk?(s==="HOU"?(d="被隔扣了！",_="dunk"):e.powerDunk?(d="暴扣！",_="slam"):(d="扣篮！",_="dunk"),m=`${s} +2`):o===3?(d="三分命中！",m=`${s} +3`,_="three"):(d="得分！",m=`${s} +2`),this.ui.banner(d,m,_),this.ui.popup(`+${o}`,f.x,f.y,`${s.toLowerCase()} ${o===3?"three":""}`),e&&e.isDunk){this._slowmoT=.15;const g=e.shooter?e.shooter.pos.x:u.rimPos.x;this._camKick={t:0,dur:.58,x:le(g,-12.2,$.playerMaxX),power:!!e.powerDunk},this.shake=Math.max(this.shake,.35)}else this.shake=Math.max(this.shake,o===3?.2:.12);if(this.phase==="live"){const g=l||a||this.clock<=0;this.startDeadBall({nextTeam:Wi(s),delay:$.deadBallSeconds,endAfter:g})}else this.phase==="dead"&&(this.deadNextTeam=Wi(s),(a||this.clock<=0||this._endAfterDead)&&(this._endAfterDead=!0))}_handleOutOfBounds(){if(this.phase!=="live")return;const t=this._oobTo||this.possTeam;this.possTeam===t?this._makeStreak[this.possTeam]=0:this._onPossessionChange(this.possTeam,t),this.audio.whistle(),this.ui.toast("出界！",1200),this.startDeadBall({nextTeam:t,delay:$.deadBallSeconds})}_turnover(t,e=$.deadBallSeconds){this.phase==="live"&&(this._makeStreak[this.possTeam]=0,this.audio.whistle(),this.ui.toast(t,1200),this.startDeadBall({nextTeam:Wi(this.possTeam),delay:e}))}startDeadBall({nextTeam:t,delay:e=$.deadBallSeconds,endAfter:n=!1}){this.phase==="live"&&(this.phase="dead",this._manualCtrl=null,this.deadTimer=e,this.deadNextTeam=t,this.deadFormation=this._computeFormation(t),this.cancelAllCharges(),this._shootBuffer=0,this._buzzerPending=!1,this.buzzerWait=0,this.ball.lastShotMeta=null,this._shotInFlight=!1,this._oobTo=null,this._endAfterDead=this._endAfterDead||n||this.clock<=0,this._endHot("BOS"),this._endHot("HOU"))}_finalizeInbound(t){this.phase="live",this.possTeam=t,this.shotClock=$.shotClock,this._placeFormation(t),this.ball.outOfBounds=!1,this.ball.scoredOn=0,this.ball._intercepted=!1,this.ball.flight=null,this.ball.attach(this.teams[t][0]),this.cancelAllCharges(),this._shotInFlight=!1,this._buzzerPending=!1,this.buzzerWait=0,this._buzzerAlreadySounded=!1,this._endAfterDead=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this.ball.lastShotMeta=null,this.deadFormation=null,this._updateControl(),this._startHotIfPending(t),this.hype=Math.max(this.hype*.8,.15)}_quarterEnd(){if(this.phase==="break"||this.phase==="over")return;this.phase="break",this.cancelAllCharges(),this._buzzerPending=!1,this.buzzerWait=0,this._shootBuffer=0,this._endAfterDead=!1,this._oobTo=null,this.ball.lastShotMeta=null,this._shotInFlight=!1,this._endHot("BOS"),this._endHot("HOU"),this._buzzerAlreadySounded||this.audio.buzzer(),this._buzzerAlreadySounded=!1,this.hype=.9;const t=this.quarter,e=this.scores.BOS===this.scores.HOU;if(t<$.quarters){this._breakNextQuarter=t+1,this._nextPossTeam=t%2===0?"BOS":"HOU",this.breakTimer=$.breakSeconds,this.ui.showBreak(`第 ${t} 节结束`,`PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`,"下一节即将开始…");return}if(t===$.quarters&&e){this._breakNextQuarter=5,this._nextPossTeam="BOS",this.breakTimer=$.breakSeconds,this.ui.showBreak("金球加时！",`PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`,"先得分者胜 · 20 秒上限");return}this._finishGame()}_startNextQuarterPeriod(){this.phase==="break"&&(this.quarter=this._breakNextQuarter,this.quarter>1&&this._hint&&(this._hint.done3=!0),this.clock=this.quarter===5?$.overtimeSeconds:$.quarterSeconds,this.shotClock=$.shotClock,this.buzzerWait=0,this._buzzerPending=!1,this._buzzerAlreadySounded=!1,this._endAfterDead=!1,this._oobTo=null,this._ctrlCooldown=0,this._shootBuffer=0,this._slowmoT=0,this._camKick=null,this.hot={BOS:!1,HOU:!1},this._hotPending={BOS:!1,HOU:!1},this._makeStreak={BOS:0,HOU:0},this.deadFormation=null,this.cancelAllCharges(),this.possTeam=this._nextPossTeam,this._placeFormation(this._nextPossTeam),this.ball.outOfBounds=!1,this.ball.scoredOn=0,this.ball._intercepted=!1,this.ball.flight=null,this.ball.lastShotMeta=null,this._shotInFlight=!1,this.ball.attach(this.teams[this._nextPossTeam][0]),this.phase="live",this._updateControl(),this.ui.showScreen(null),this.ui.hideTransient(),this.audio.whistle(),this.hype=.5,this.camFocus=0,this.quarter===5?this.ui.banner("金球加时！","先得分者胜 · 20 秒上限",""):this.ui.banner(`第 ${this.quarter} 节`,"开球！",""))}_finishGame(){if(this.phase==="over")return;this.phase="over",this.cancelAllCharges(),this._buzzerPending=!1,this.buzzerWait=0,this._slowmoT=0,this._camKick=null,this._shootBuffer=0,this.deadFormation=null,this._endHot("BOS",!0),this._endHot("HOU",!0),this._buzzerAlreadySounded||this.audio.buzzer(),this._buzzerAlreadySounded=!1,this.audio.roar(.8),this.ui.setPauseButtonVisible(!1),this.ui.setTouchVisible(!1),this.ui.hideTransient(),this._setHint(null),this._refreshShootMode();const t=this.scores.BOS,e=this.scores.HOU,n=t===e,i=t>e;if(!n){i?this.record.wins++:this.record.losses++;try{Eu("bounce-record",JSON.stringify(this.record))}catch{}}this.ui.updateRecord(this.record);const s=n?"平局收场":i?"胜利！":"惜败…",o=this.quarter>=5?"OVERTIME · FINAL":"FINAL";this._mvp=this._computeMvp(),this.ui.showGameOver({title:s,kicker:o,scores:this.scores,stats:this.stats,userWin:i,tie:n,mvp:this._mvp})}_computeMvp(){let t=null;for(const e of this.players){const n=e.points||0,i=e.fgm||0;(!t||n>t.pts||n===t.pts&&i>t.fgm)&&(t={p:e,pts:n,fgm:i})}return t?{team:t.p.teamId,number:t.p.number,points:t.pts}:null}_buzzerStillLive(){const t=this.ball;if(t.state==="shot"||t.state==="pass")return!0;for(const e of this.players)if(e._dunk&&!e._dunk.resolved)return!0;return!!(this._shotInFlight&&t.state==="loose"&&t.pos.y>.6)}_onBuzzer(){if(this.phase!=="live"||this._buzzerPending)return;this.cancelAllCharges(),this._shootBuffer=0,this._buzzerAlreadySounded=!0,this.audio.buzzer(),this.hype=1;const t=this.ball,e=this.players.some(i=>i._dunk&&!i._dunk.resolved),n=this._shotInFlight&&t.state==="loose";t.state==="shot"||t.state==="pass"||e||n?(this._buzzerPending=!0,this.buzzerWait=2.4,(t.state==="shot"||e||n)&&this.ui.banner("压哨出手！","","buzzer")):this._quarterEnd()}_deadEndPeriod(){this.quarter>=5?this._finishGame():this._quarterEnd()}_updateGame(t,e=t){this._now=performance.now(),this._ctrlCooldown>0&&(this._ctrlCooldown=Math.max(0,this._ctrlCooldown-e)),this._shootBuffer>0&&(this._shootBuffer=Math.max(0,this._shootBuffer-e));const n=this.input.consumeEvents();for(const i of n){if(i.type==="pause"){if(["live","dead","break"].includes(this.phase)&&(this.togglePause(),this.paused))return;continue}if(this.phase!=="live"||this.clock<=0||this._buzzerPending){i.type==="shootUp"&&(this._shootBuffer=0);continue}if(this._handleAction(i),this.phase!=="live")break}if(!this.paused){if(this.phase==="live"&&this.clock>0&&(this.clock-=t,this.clock<=0&&(this.clock=0,this._onBuzzer())),this.phase==="live"&&!this._buzzerPending&&this.clock>0&&(this.shotClock-=t,this.shotClock<=0&&(this.shotClock=0,this.ball.state==="shot"||this._shotInFlight&&this.ball.state==="loose"&&this.ball.pos.y>.6||this._turnover("进攻超时！",$.deadBallSeconds))),this.phase==="live"){for(const i of this.players)i._wantVx=0,i._wantVz=0;this._updateUserMovement(t),this._updateCharges(t),this.phase==="live"&&this._updateAI(t),this._integratePlayers(t)}else if(this.phase==="dead")this.deadTimer-=e,this._deadSteer(t),this._integratePlayers(t),this.deadTimer<=0&&(this._endAfterDead||this.clock<=0?(this._endAfterDead=!1,this._deadEndPeriod()):this._finalizeInbound(this.deadNextTeam));else if(this.phase==="break"){this.breakTimer-=e;for(const i of this.players)i._wantVx=0,i._wantVz=0;this._integratePlayers(t),this.breakTimer<=0&&this._startNextQuarterPeriod()}else if(this.phase==="over"){for(const i of this.players)i._wantVx=0,i._wantVz=0;this._integratePlayers(t)}if(this._updateDunks(t),this._updateHeldBall(t),this.ball.update(t),this.phase==="live"&&(this._checkPassIntercept(),this._updatePickup()),this._updateControl(),this.phase==="live"&&this._buzzerPending&&(this.buzzerWait-=e,(!this._buzzerStillLive()||this.buzzerWait<=0)&&(this._buzzerPending=!1,this.buzzerWait=0,this._quarterEnd())),!(this.phase==="live"&&this._shootBuffer>0&&this.clock>0&&!this._buzzerPending&&this.ctrl&&this.ball.state==="held"&&this.ball.holder===this.ctrl&&!this.ctrl.charging&&(this._shootBuffer=0,this._beginShotOrDunk(this.ctrl),this.phase!=="live"))){for(const i of this.players){if(i._noPickup>0&&(i._noPickup-=t),i._stealCooldown>0&&(i._stealCooldown-=t),i.state==="shoot"&&i.actionDur>0){const s=le(1-i.actionT/i.actionDur,0,1);i.jumpY=Math.sin(Math.min(s/.92,1)*Math.PI)*.3}else if(i._contestT>0){i._contestT-=t;const s=le(1-i._contestT/.42,0,1);i.jumpY=Math.sin(s*Math.PI)*.44}else i._dunk||(i.jumpY=0);i.update(t)}this.arena.update(t,this.hype),this.fx.update(t),this._updateTrails(t),this._decay(t),this._updateHints(t),this._updateCamera(e),this._updateUI(t)}}}_updateTrails(t){for(const e of this.players){const n=Math.hypot(e.vel.x,e.vel.z),i=e.state==="dunk"&&e._dunk&&e._dunk.t<e._dunk.dur*.8,s=n>6.15||e===this.ctrl&&this.input.isSprinting()&&n>5.8;if(i||s){const o=`${e.teamId}${e.index}`;this.fx.ribbon(o,e.pos.x,.95+e.jumpY*.6,e.pos.z,e.teamId,{width:i?1.15:.9})}}(this.ball.state==="shot"||this.ball.state==="pass")&&Math.random()<t*45&&this.fx.trail(this.ball.pos.x,this.ball.pos.y,this.ball.pos.z,this.ball.state==="shot"?16756810:16773280,.36,.22)}_decay(t){this.hype+=(.1-this.hype)*(1-Math.exp(-t*.7)),this.shake*=Math.exp(-t*7.5),Math.abs(this.hype-this._lastAudioHype)>.035&&(this._lastAudioHype=this.hype,this.audio.setHype(this.hype))}_updateCamera(t,e=!1){if(this.phase!=="menu"){const x=le(this.ball.pos.x*.6,-5.5,5.5),M=e?1:1-Math.exp(-t*4.5);this.camFocus+=(x-this.camFocus)*M}const n=le(this.camFocus,-5.5,5.5),i=this.camera.aspect||1.7,s=Math.tan(Ha.degToRad(this.camera.fov)/2),o=s*i,a=i<1.35?24.5:23;let l=Math.max(a/2/o,12.8/2/s);this.phase==="menu"&&(l*=1.02);let c=0,h=this._camKick;h&&(e||(h.t+=t),h.t>=h.dur?(this._camKick=null,h=null):h.t<.18?c=this._easeInOut(h.t/.18):c=1-this._easeInOut((h.t-.18)/.4));let u=n;if(h&&c>0){l/=1+.12*c;const x=le(h.x*.6,-5.5,5.5);u=n+(x-n)*c*.6}const f=Ha.degToRad(22),d=1.6,m=-1;let _=u*.95,g=d+Math.sin(f)*l,p=m+Math.cos(f)*l;if(this.shake>.003){const x=this.shake;_+=(Math.random()-.5)*x*1,g+=(Math.random()-.5)*x*.8,p+=(Math.random()-.5)*x*.6}this.camera.position.set(_,g,p),this.camera.lookAt(u,d,m),this.camera.near=.5,this.camera.far=280,this.camera.updateProjectionMatrix()}_project(t,e,n){return this._proj.set(t,e,n).project(this.camera),{x:this._proj.x*50+50,y:-this._proj.y*50+50}}_updateUI(t){const e=["","1st","2nd","3rd","4th","OT"];this.ui.updateHud({bos:this.scores.BOS,hou:this.scores.HOU,clock:this.clock,quarterLabel:e[this.quarter]||"1st",shotClock:this.shotClock,possTeam:this.possTeam,clockLow:this.phase==="live"&&this.clock>0&&this.clock<=5,shotLow:this.phase==="live"&&this.shotClock<=4});const n=this.ctrl;if(this.phase==="live"&&n&&n.charging&&n.humanCharge&&this.ball.holder===n){const s=this._project(n.pos.x,2.45+n.jumpY,n.pos.z),o=this._sweetWindow(n.teamId,!0);this.ui.updateMeter({visible:!0,value:n.charge,xPct:s.x+5.2,yPct:s.y-2,sweetMin:o.min,sweetMax:o.max})}else this.ui.updateMeter({visible:!1});this._refreshShootMode()}}const ea=new Wu,Ps=new Xu,Lr=new bv,na=document.getElementById("game");function ny(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}let ze=null;async function iy(){var r,t;if(await _x(["bounce-record","bounce-quality"]),ny())try{ze=new ey({canvas:na,input:ea,audio:Ps,ui:Lr})}catch(e){console.error("[BOUNCE] WebGL init failed",e),ze=null}ze?(qi.init(ze),Lr.bind(ze,Ps,ea),ea.onAnyKey=()=>Ps.init(),window.__game=ze,window.__quality=qi,na.addEventListener("webglcontextlost",e=>{e.preventDefault();try{["live","dead","break"].includes(ze.phase)&&!ze.paused&&ze.togglePause()}catch{}Lr.toast("画面渲染中断，正在恢复…",2500)},!1),na.addEventListener("webglcontextrestored",()=>{try{ze.resize()}catch{}Lr.toast("画面已恢复",1600)},!1),window.addEventListener("keydown",e=>{(e.code==="Escape"||e.code==="KeyP")&&setTimeout(()=>{!ze.paused&&["live","dead","break"].includes(ze.phase)&&Ps.wake()},0)}),document.addEventListener("visibilitychange",()=>{document.hidden?["live","dead","break"].includes(ze.phase)&&!ze.paused&&ze.togglePause():Ps.resume()}),ze.startLoop()):((r=document.getElementById("overlay-title"))==null||r.classList.add("hidden"),(t=document.getElementById("webgl-fallback"))==null||t.classList.remove("hidden"),document.body.classList.add("no-webgl"))}iy();
