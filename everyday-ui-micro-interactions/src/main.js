/* pictures made for this concept: initials avatars and drawn artwork */
const IMG={"face1":new URL("assets/face1.jpg",document.baseURI).href,"face2":new URL("assets/face2.jpg",document.baseURI).href,"face3":new URL("assets/face3.jpg",document.baseURI).href,"face4":new URL("assets/face4.jpg",document.baseURI).href,"face5":new URL("assets/face5.jpg",document.baseURI).href,"face6":new URL("assets/face6.jpg",document.baseURI).href,"mYtL05HFNG8":new URL("assets/cover.jpg",document.baseURI).href,"hfMcoaogHNI":new URL("assets/lake.jpg",document.baseURI).href,"watch":new URL("assets/watch.jpg",document.baseURI).href};
const ICN={"play": "\n  <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />\n\n", "pause": "\n  <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />\n  <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />\n\n", "skip-back": "\n  <path d=\"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z\" />\n  <path d=\"M3 20V4\" />\n\n", "skip-forward": "\n  <path d=\"M21 4v16\" />\n  <path d=\"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z\" />\n\n", "heart": "\n  <path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />\n\n", "send": "\n  <path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" />\n  <path d=\"M20.7 3.3 9.34 14.66\" />\n\n", "chevron-left": "\n  <path d=\"m15 18-6-6 6-6\" />\n\n", "chevron-right": "\n  <path d=\"m9 18 6-6-6-6\" />\n\n", "check": "\n  <path d=\"M20 6 9 17l-5-5\" />\n\n", "upload": "\n  <path d=\"M12 3v12\" />\n  <path d=\"m17 8-5-5-5 5\" />\n  <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />\n\n", "plus": "\n  <path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />\n\n", "minus": "\n  <path d=\"M5 12h14\" />\n\n", "bell": "\n  <path d=\"M10.268 21a2 2 0 0 0 3.464 0\" />\n  <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />\n\n", "credit-card": "\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" />\n  <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" />\n  <path d=\"M6 14h2\" />\n\n", "map-pin": "\n  <path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" />\n  <circle cx=\"12\" cy=\"10\" r=\"3\" />\n\n", "star": "\n  <path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />\n\n", "image": "\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" />\n  <circle cx=\"9\" cy=\"9\" r=\"2\" />\n  <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />\n\n", "x": "\n  <path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />\n\n", "lock": "\n  <rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" />\n  <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />\n\n", "shield-check": "\n  <path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />\n  <path d=\"m9 12 2 2 4-4\" />\n\n", "moon": "\n  <path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />\n\n", "map": "\n  <path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" />\n  <path d=\"M15 5.764v15\" />\n  <path d=\"M9 3.236v15\" />\n\n", "car": "\n  <path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" />\n  <circle cx=\"7\" cy=\"17\" r=\"2\" />\n  <path d=\"M9 17h6\" />\n  <circle cx=\"17\" cy=\"17\" r=\"2\" />\n\n"};
/* Everyday UI — natural micro-interactions with a camera and a cursor. render(t), loop L */
const L=26,BLUE='#2f5bff',INK='#111113';
const $=s=>document.querySelector(s),Q=s=>[...document.querySelectorAll(s)],W=$('#world');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=cl(x);const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const sv=(n,s=18,w=1.8,col='currentColor')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICN[n]}</svg>`;
const P=k=>`url(${IMG[k]})`;
const COLX=i=>98+i*316;
function card(id,col,y,h,html){const d=document.createElement('div');d.className='card';d.id=id;d.style.cssText=`left:${COLX(col)}px;top:${y}px;height:${h}px`;d.innerHTML=html;W.appendChild(d);return d}
const fill=(x)=>`<i class="a" style="${x}"></i>`;

/* ===== Column A ===== */
card('pl',0,100,236,`<i class="a" style="left:20px;top:20px;width:56px;height:56px;border-radius:14px;background:${P('mYtL05HFNG8')} center/cover"></i>
<div class="a" style="left:88px;top:24px"><div class="t15" style="font-weight:500">Night Drive</div><div class="t13 g" style="margin-top:2px">Kito Mare</div></div>
<span class="a g" style="right:20px;top:36px">${sv('heart',20)}</span>
<div class="a" style="left:20px;right:20px;top:110px;height:4px;border-radius:2px;background:#eeeef0"><i id="plf" class="a" style="left:0;top:0;bottom:0;border-radius:2px;background:${INK}"></i><i id="plk" class="a" style="top:-5px;width:14px;height:14px;margin-left:-7px;border-radius:7px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 2px 6px rgba(0,0,0,.15)"></i></div>
<div class="a mono t11 g" style="left:20px;top:124px" id="plt">1:04</div><div class="a mono t11 g" style="right:20px;top:124px">3:42</div>
<div class="a" style="left:0;right:0;top:160px;display:flex;align-items:center;justify-content:center;gap:28px">${sv('skip-back',22,1.8,INK)}<div id="plb" style="width:56px;height:56px;border-radius:28px;background:${INK};display:flex;align-items:center;justify-content:center;position:relative"><span id="plpl" class="a" style="left:19px;top:18px">${sv('play',20,2,'#fff')}</span><span id="plpa" class="a" style="left:18px;top:18px;opacity:0">${sv('pause',20,2,'#fff')}</span></div>${sv('skip-forward',22,1.8,INK)}</div>`);
card('tb',0,356,64,`<div class="a" style="left:6px;right:6px;top:6px;bottom:6px"><i id="tbk" class="a" style="top:0;height:52px;border-radius:18px;background:${INK}"></i>
${['Inbox','Unread','Mentions'].map((s,i)=>`<span class="a tbl t13" style="left:${i*94.67}px;width:94.67px;top:0;height:52px;display:flex;align-items:center;justify-content:center;font-weight:500">${s}</span>`).join('')}</div>`);
card('up',0,440,268,`<div class="a" style="left:20px;top:20px"><div class="t15" style="font-weight:500">Profile photo</div><div class="t13 g" style="margin-top:2px" id="upc">Drop an image here</div></div>
<div id="upz" class="a" style="left:92px;top:76px;width:112px;height:112px;border-radius:56px;border:1.5px dashed #c9c9cf;display:flex;align-items:center;justify-content:center;color:#a0a0a6">${sv('upload',22,1.8)}</div>
<i id="upimg" class="a av" style="left:96px;top:80px;width:104px;height:104px;background-image:${P('face5')};opacity:0"></i>
<svg class="a" style="left:88px;top:72px;transform:rotate(-90deg)" width="120" height="120" viewBox="0 0 120 120"><circle id="upr" cx="60" cy="60" r="58" fill="none" stroke="${BLUE}" stroke-width="3" stroke-linecap="round"/></svg>
<div id="upchip" class="a" style="left:20px;top:206px;height:40px;padding:0 12px 0 6px;border-radius:12px;background:#f4f4f6;display:flex;align-items:center;gap:8px;z-index:3"><i class="av" style="width:28px;height:28px;border-radius:8px;background-image:${P('face5')}"></i><span class="t13">artwork.jpg</span><span class="mono t11 g">2.4 MB</span></div>
<div id="upsave" class="a btn" style="right:20px;top:208px;height:36px;padding:0 16px;background:${INK};color:#fff;opacity:0">Save</div>`);
card('rt',0,728,252,`<div class="a" style="left:20px;top:20px;display:flex;gap:12px;align-items:center"><i class="av" style="width:44px;height:44px;background-image:${P('face4')}"></i><div><div class="t15" style="font-weight:500">How was your ride?</div><div class="t13 g">Daniel · Grey sedan</div></div></div>
<div class="a" style="left:20px;top:88px;display:flex;gap:8px">${[0,1,2,3,4].map(i=>`<span class="st" style="display:flex">${sv('star',32,1.6)}</span>`).join('')}</div>
<div class="a" style="left:20px;top:140px;display:flex;gap:6px">${['Clean car','Great music','Safe'].map(s=>`<span class="tag t13" style="height:30px;padding:0 12px;border-radius:15px;background:#f4f4f6;display:flex;align-items:center">${s}</span>`).join('')}</div>
<div id="rts" class="a btn" style="left:20px;right:20px;bottom:20px;height:44px;background:#f0f0f2;color:#a0a0a6">Submit</div>`);

/* ===== Column B ===== */
card('ch',1,100,300,`<div class="a" style="left:16px;right:16px;top:16px;display:flex;align-items:center;gap:10px;padding-bottom:14px;border-bottom:1px solid #f0f0f2"><i class="av" style="width:36px;height:36px;background-image:${P('face3')}"></i><div><div class="t15" style="font-weight:500">Ana Lebedeva</div><div class="t11 g" id="chs">online</div></div></div>
<div class="a t13" style="left:16px;top:84px;max-width:200px;padding:10px 14px;border-radius:18px 18px 18px 6px;background:#f2f2f4">Are we still on for 7?</div>
<div id="chout" class="a t13" style="right:16px;top:132px;padding:10px 14px;border-radius:18px 18px 6px 18px;background:${BLUE};color:#fff;opacity:0">Yes! Booked a table 🍝</div>
<div id="chdots" class="a" style="left:16px;top:184px;height:36px;padding:0 14px;border-radius:18px;background:#f2f2f4;display:flex;align-items:center;gap:4px;opacity:0">${[0,1,2].map(()=>'<i class="cd" style="width:6px;height:6px;border-radius:3px;background:#9a9aa0"></i>').join('')}</div>
<div class="a" style="left:12px;right:12px;bottom:12px;height:48px;border-radius:24px;background:#f4f4f6;display:flex;align-items:center;padding:0 6px 0 16px"><span id="chin" class="t13" style="flex:1;white-space:nowrap;overflow:hidden"></span><span id="chph" class="a t13 g" style="left:16px">Message</span><div id="chsend" style="width:36px;height:36px;border-radius:18px;background:#d8d8de;display:flex;align-items:center;justify-content:center">${sv('send',16,2,'#fff')}</div></div>`);
card('iv',1,420,160,`<div class="a" style="left:20px;top:20px"><div class="t15" style="font-weight:500">Share project</div><div class="t13 g" id="ivc">4 people have access</div></div>
<div class="a" style="left:20px;top:84px;height:40px;display:flex;align-items:center">${['face1','face2','face6'].map((f,i)=>`<i class="av" style="width:40px;height:40px;margin-left:${i?-10:0}px;background-image:${P(f)};box-shadow:0 0 0 3px #fff"></i>`).join('')}<i id="ivnew" class="av" style="width:0;height:40px;margin-left:-10px;background-image:${P('face5')};box-shadow:0 0 0 3px #fff"></i><span id="ivn" class="mono t11" style="margin-left:-10px;width:40px;height:40px;border-radius:20px;background:#f2f2f4;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px #fff">+1</span></div>
<div id="ivb" class="a btn" style="right:20px;top:86px;height:36px;padding:0 14px;background:${INK};color:#fff;gap:6px"><span id="ivbi">${sv('plus',16,2,'#fff')}</span><span id="ivbt">Invite</span></div>`);
card('ot',1,600,200,`<div class="a" style="left:20px;top:20px"><div class="t15" style="font-weight:500">Enter code</div><div class="t13 g">Sent to +7 ••• 42</div></div>
<div class="a" style="left:20px;right:20px;top:84px;display:flex;justify-content:space-between">${[0,1,2,3].map(i=>`<div class="ob" style="width:56px;height:60px;border-radius:14px;background:#f4f4f6;display:flex;align-items:center;justify-content:center;font-size:26px;position:relative"><span class="od"></span><i class="oc a" style="width:2px;height:24px;background:${BLUE};left:27px;top:18px;opacity:0"></i></div>`).join('')}</div>
<div id="otok" class="a t13" style="left:20px;bottom:18px;display:flex;align-items:center;gap:6px;color:#1a9a5a;opacity:0">${sv('shield-check',16,2)} Verified</div><div id="otre" class="a t13 g" style="left:20px;bottom:18px">Resend in 0:24</div>`);
card('sp',1,820,160,`<div class="a" style="left:20px;top:20px"><div class="t15" style="font-weight:500">Guests</div><div class="t13 g">Max 6 per table</div></div>
<div class="a" style="left:20px;right:20px;bottom:20px;height:56px;border-radius:18px;background:#f4f4f6;display:flex;align-items:center;justify-content:space-between;padding:0 6px">
<div id="spm" style="width:44px;height:44px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 2px rgba(0,0,0,.06)">${sv('minus',18,2,INK)}</div><div style="position:relative;width:60px;height:40px;overflow:hidden"><div id="spv" class="a" style="left:0;right:0;top:0">${[1,2,3,4,5].map(n=>`<div style="height:40px;display:flex;align-items:center;justify-content:center;font-size:22px">${n}</div>`).join('')}</div></div><div id="spp" style="width:44px;height:44px;border-radius:14px;background:${INK};display:flex;align-items:center;justify-content:center">${sv('plus',18,2,'#fff')}</div></div>`);

/* ===== Column C ===== */
let days='';const OFF=4;for(let i=0;i<35;i++){const d=i-OFF+1;days+=`<span class="cday t13" data-d="${d}" style="height:30px;display:flex;align-items:center;justify-content:center;position:relative;z-index:1">${d>=1&&d<=31?d:''}</span>`}
card('ca',2,100,300,`<div class="a" style="left:20px;right:20px;top:18px;display:flex;align-items:center;justify-content:space-between"><b class="t15" style="font-weight:500">January 2027</b><span style="display:flex;gap:10px" class="g">${sv('chevron-left',18)}${sv('chevron-right',18)}</span></div>
<div class="a mono t11 g" style="left:16px;right:16px;top:52px;display:grid;grid-template-columns:repeat(7,1fr);text-align:center">${'MTWTFSS'.split('').map(c=>`<span>${c}</span>`).join('')}</div>
<div class="a" style="left:16px;right:16px;top:72px"><i id="carng" class="a" style="height:30px;border-radius:15px;background:rgba(47,91,255,.12);opacity:0"></i><i id="caa" class="a" style="width:30px;height:30px;border-radius:15px;background:${INK};opacity:0"></i><i id="cab" class="a" style="width:30px;height:30px;border-radius:15px;background:${INK};opacity:0"></i>
<div style="display:grid;grid-template-columns:repeat(7,1fr);row-gap:6px">${days}</div></div>
<div class="a t13" style="left:20px;bottom:16px" id="caf"><span class="g">Select your dates</span></div>`);
const NOTE=[['face3','Ana Lebedeva','sent you a photo','now'],['bell','Payment received','$240 from Mark','2m'],['car','Daniel is 2 min away','Grey sedan · 485 KZ','5m']];
card('nt',2,420,220,`<div class="a" style="left:20px;top:18px;display:flex;align-items:center;justify-content:space-between;right:20px"><b class="t15" style="font-weight:500">Notifications</b><span class="mono t11" style="background:${BLUE};color:#fff;padding:2px 8px;border-radius:10px">3</span></div>
${NOTE.map((n,i)=>`<div class="ntc a" style="left:14px;right:14px;height:60px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.05),0 6px 16px -8px rgba(0,0,0,.18);display:flex;align-items:center;gap:10px;padding:0 12px;z-index:${3-i}">${i===0?`<i class="av" style="width:34px;height:34px;flex:none;background-image:${P(n[0])}"></i>`:`<span style="width:34px;height:34px;border-radius:17px;background:#f2f2f4;display:flex;align-items:center;justify-content:center;flex:none">${sv(n[0],16,1.8,INK)}</span>`}<div style="flex:1;min-width:0"><div class="t13" style="font-weight:500;white-space:nowrap">${n[1]}</div><div class="t11 g" style="white-space:nowrap">${n[2]}</div></div><span class="mono t11 g">${n[3]}</span></div>`).join('')}`);
card('se',2,660,180,`${[['Notifications',1],['Dark mode',0],['Location',1]].map((r,i)=>`<div class="a" style="left:20px;right:20px;top:${14+i*52}px;height:52px;display:flex;align-items:center;justify-content:space-between;${i<2?'border-bottom:1px solid #f2f2f4':''}"><span class="t15">${r[0]}</span><div class="sw" data-on="${r[1]}" style="width:48px;height:28px;border-radius:14px;position:relative"><i class="swk a" style="left:3px;top:3px;width:22px;height:22px;border-radius:11px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.2)"></i></div></div>`).join('')}`);
card('lk',2,860,120,`<i class="a" style="left:14px;top:14px;width:92px;height:92px;border-radius:16px;background:${P('hfMcoaogHNI')} center/cover"></i><div class="a" style="left:120px;top:22px"><div class="t15" style="font-weight:500">Lake weekend</div><div class="t13 g">Banff · 12 photos</div></div>
<div class="a" style="left:120px;bottom:18px;display:flex;align-items:center;gap:8px"><span id="lkh" style="position:relative;display:flex;color:${INK}">${sv('heart',22,1.8)}</span><span class="t13" style="height:18px;overflow:hidden;position:relative;width:40px"><span id="lkv" class="a" style="left:0;top:0;line-height:18px">128<br>129</span></span></div>
<div id="lkbu" class="a" style="left:0;top:0;pointer-events:none"></div>`);

/* ===== Column D ===== */
const HIST=Array.from({length:24},(_,i)=>.25+.75*Math.exp(-Math.pow((i-9)/5.5,2))+.15*Math.sin(i*1.3));
card('pr',3,100,220,`<div class="a" style="left:20px;top:20px"><div class="t15" style="font-weight:500">Price range</div><div class="t13 g" id="prv">$40 – $180</div></div>
<div class="a" style="left:20px;right:20px;top:84px;height:64px;display:flex;align-items:flex-end;justify-content:space-between">${HIST.map(h=>`<i class="hb" style="width:8px;height:${Math.round(cl(h,0,1)*64)}px;border-radius:3px;background:#e6e6ea"></i>`).join('')}</div>
<div class="a" style="left:20px;right:20px;top:166px;height:4px;border-radius:2px;background:#ececf0"><i id="prr" class="a" style="top:0;bottom:0;background:${INK};border-radius:2px"></i>
<i id="prh1" class="a" style="top:-10px;width:24px;height:24px;margin-left:-12px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 2px 6px rgba(0,0,0,.18)"></i><i id="prh2" class="a" style="top:-10px;width:24px;height:24px;margin-left:-12px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 2px 6px rgba(0,0,0,.18)"></i></div>
<div class="a mono t11 g" style="left:20px;bottom:16px">$0</div><div class="a mono t11 g" style="right:20px;bottom:16px">$400+</div>`);
card('stry',3,340,120,`<div class="a" style="left:16px;right:16px;top:16px;display:flex;justify-content:space-between">${[['face1','Mia'],['face2','Leo'],['face3','Ana'],['face6','Tom']].map((s,i)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><div style="width:60px;height:60px;position:relative"><svg class="a sring" style="left:0;top:0" width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="none" stroke="${i<2?'url(#sg)':'#dcdce0'}" stroke-width="2.5" stroke-dasharray="${i===0?'10 4.66':'none'}"/></svg><i class="a av" style="left:5px;top:5px;width:50px;height:50px;background-image:${P(s[0])}"></i></div><span class="t11">${s[1]}</span></div>`).join('')}</div>
<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="#9b6bff"/></linearGradient></defs></svg>`);
card('pw',3,480,200,`<div class="a" style="left:20px;top:20px"><div class="t15" style="font-weight:500">Create password</div></div>
<div class="a" style="left:20px;right:20px;top:56px;height:48px;border-radius:14px;background:#f4f4f6;display:flex;align-items:center;padding:0 14px;gap:10px"><span class="g">${sv('lock',16,1.8)}</span><span id="pwd" style="letter-spacing:3px;font-size:18px;flex:1"></span></div>
<div class="a" style="left:20px;right:20px;top:118px;display:flex;gap:6px">${[0,1,2,3].map(()=>'<i class="pws" style="flex:1;height:4px;border-radius:2px;background:#ececf0"></i>').join('')}</div>
<div class="a t13" style="left:20px;top:136px" id="pwl"><span class="g">Use 8+ characters</span></div>
<div class="a" style="left:20px;right:20px;bottom:16px;display:flex;gap:14px" class="t11">${['8+ chars','A number','A symbol'].map(s=>`<span class="pwr t11 g" style="display:flex;align-items:center;gap:4px"><i style="width:14px;height:14px;border-radius:7px;border:1.5px solid #d0d0d6;display:inline-block"></i>${s}</span>`).join('')}</div>`);
card('co',3,700,280,`<div class="a" style="left:16px;right:16px;top:16px;display:flex;gap:12px;align-items:center"><i style="width:64px;height:64px;border-radius:14px;background:${P('watch')} center/cover;flex:none"></i><div style="flex:1"><div class="t15" style="font-weight:500">Pulse Watch S2</div><div class="t13 g">Silver · 1 pc</div></div><b class="t15" style="font-weight:500">$249</b></div>
<div class="a t13" style="left:20px;right:20px;top:106px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between"><span class="g">Subtotal</span><span>$249.00</span></div><div style="display:flex;justify-content:space-between"><span class="g">Shipping</span><span>Free</span></div><div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid #f0f0f2"><span>Total</span><b style="font-weight:500">$249.00</b></div></div>
<div id="cob" class="a btn" style="left:16px;right:16px;bottom:16px;height:52px;background:${INK};color:#fff;font-size:15px;overflow:hidden"><span id="coA" class="a" style="display:flex;align-items:center;gap:8px">${sv('credit-card',18,1.8,'#fff')} Pay $249.00</span><svg id="coS" class="a" width="22" height="22" viewBox="0 0 22 22" style="opacity:0"><circle cx="11" cy="11" r="9" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="2.4"/><circle cx="11" cy="11" r="9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="14 60"/></svg><span id="coB" class="a" style="display:flex;align-items:center;gap:8px;opacity:0">${sv('check',18,2.4,'#fff')} Paid</span></div>`);

/* ===== geometry helpers ===== */
const wpos=(el,fx=.5,fy=.5)=>{let x=0,y=0,e=el;while(e&&e!==W){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return[x+el.offsetWidth*fx,y+el.offsetHeight*fy]};
const box=(ids)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ids.forEach(id=>{const e=document.getElementById(id);x0=Math.min(x0,e.offsetLeft);y0=Math.min(y0,e.offsetTop);x1=Math.max(x1,e.offsetLeft+e.offsetWidth);y1=Math.max(y1,e.offsetTop+e.offsetHeight)});return{cx:(x0+x1)/2,cy:(y0+y1)/2,w:x1-x0,h:y1-y0}};
const shot=(ids,pad=1.18)=>{const b=box(ids);const z=Math.min(1440/(b.w*pad),1080/(b.h*pad),2.1);return[b.cx,b.cy,z]};
const OV=[720,540,1];
const S1=shot(['pl','ch']),S2=shot(['ca','pr']),S3=shot(['up','iv','ot']),S4=shot(['se','lk','co','pw'],1.12);
const CAM=[[0,OV],[1.9,OV],[2.8,S1],[6.6,S1],[7.5,S2],[11.0,S2],[11.9,S3],[16.9,S3],[17.8,S4],[22.0,S4],[23.3,OV],[26,OV]];
function camAt(t){let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const[t0,a]=CAM[i],[t1,b]=CAM[i+1];const k=eio(seg(t,t0,t1));const z=Math.exp(Math.log(a[2])+(Math.log(b[2])-Math.log(a[2]))*k);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,z]}
const toScreen=(t,[x,y])=>{const[cx,cy,z]=camAt(t);return[(x-cx)*z+720,(y-cy)*z+540]};

/* targets (world coords) */
const T_play=wpos($('#plb')),T_send=wpos($('#chsend'));
const dayEl=d=>Q('.cday').find(e=>+e.dataset.d===d);
const T_d12=wpos(dayEl(12)),T_d16=wpos(dayEl(16));
const prTrack=$('#prr').parentElement;const prX=v=>{const[x0,y0]=wpos(prTrack,0,.5);return[x0+prTrack.offsetWidth*v/400,y0]};
const T_chip=wpos($('#upchip'),.3,.5),T_zone=wpos($('#upz'));
const T_inv=wpos($('#ivb'));
const sws=Q('.sw');const T_dark=wpos(sws[1]);const T_like=wpos($('#lkh'));const T_pay=wpos($('#cob'));
const OUT=[1500,1180];
/* cursor keyframes: [time, worldPoint|screenPoint('s'), pressed] */
const CK=[[0,'s',OUT],[2.6,'s',[1100,900]],[3.1,'w',T_play],[3.5,'w',T_play],[4.3,'w',[T_send[0]-40,T_send[1]-6]],[5.2,'w',T_send],[5.6,'w',T_send],[6.4,'w',[T_send[0]+30,T_send[1]+30]],
 [7.7,'w',T_d12],[8.0,'w',T_d12],[9.2,'w',T_d16],[9.5,'w',[T_d16[0]+20,T_d16[1]+24]],[10.0,'w',prX(180)],[10.2,'w',prX(180)],[10.9,'w',prX(260)],[11.3,'w',[prX(260)[0]+20,prX(260)[1]+30]],
 [12.3,'w',T_chip],[12.6,'w',T_chip],[13.5,'w',T_zone],[14.1,'w',[T_zone[0]+60,T_zone[1]+50]],[14.8,'w',T_inv],[15.1,'w',T_inv],[16.4,'w',[T_inv[0]-40,T_inv[1]+120]],
 [18.2,'w',T_dark],[18.5,'w',T_dark],[19.3,'w',T_like],[19.6,'w',T_like],[20.4,'w',T_pay],[20.7,'w',T_pay],[21.8,'w',[T_pay[0]+60,T_pay[1]+40]],[23.0,'s',OUT],[26,'s',OUT]];
const PRESS=[[3.45,.2],[5.55,.2],[7.95,1.3],[10.15,.8],[12.55,1.0],[15.05,.2],[18.45,.2],[19.55,.2],[20.65,.2]];
function cursorAt(t){let i=0;while(i<CK.length-2&&t>CK[i+1][0])i++;const[t0,ka,pa]=CK[i],[t1,kb,pb]=CK[i+1];const A=ka==='w'?toScreen(t,pa):pa,B=kb==='w'?toScreen(t,pb):pb;const k=eio(seg(t,t0,t1));return[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k]}

/* ===== refs ===== */
const cards=Q('.card');
const tbl=Q('.tbl'),sts=Q('.st'),tags=Q('.tag'),cds=Q('.cd'),obs=Q('.ob'),cdays=Q('.cday'),ntc=Q('.ntc'),hbs=Q('.hb'),pws=Q('.pws'),pwr=Q('.pwr'),srings=Q('.sring');
const rs=t=>eio(seg(t,23.6,24.8));/* reset factor during the end overview */
const lerp=(a,b,k)=>a+(b-a)*k;
function render(T){const t=((T%L)+L)%L;const R=rs(t);const live=1-R;
  const[cx,cy,z]=camAt(t);W.style.transform=`translate(${(720-cx*z).toFixed(2)}px,${(540-cy*z).toFixed(2)}px) scale(${z.toFixed(4)})`;
  cards.forEach((c,i)=>{const k=eo(seg(t,.1+i*.05,.7+i*.05));c.style.opacity=k.toFixed(3);c.style.transform=`translateY(${((1-k)*18).toFixed(1)}px)`});
  /* player */
  {const playing=t>3.5&&t<23.6;const p=(64+(playing?Math.max(0,t-3.5):0)*1.6)/222;const pp=lerp(p,64/222,R);$('#plf').style.width=(pp*100).toFixed(2)+'%';$('#plk').style.left=(pp*100).toFixed(2)+'%';
   const s=Math.round(pp*222);$('#plt').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');const k=eio(seg(t,3.5,3.7))*live;$('#plpl').style.opacity=(1-k).toFixed(3);$('#plpa').style.opacity=k.toFixed(3);
   $('#plb').style.transform=`scale(${(1-.08*Math.sin(Math.PI*seg(t,3.4,3.65))).toFixed(3)})`;}
  /* tabs idle: switch every 2.5s */
  {const q=t%7.5;const k=q/2.5;const i0=Math.floor(k)%3,i1=(i0+1)%3;const f=eio(seg(k-Math.floor(k),.7,1));const w=94.67;const x0=i0*w,x1=i1*w;let x=x0+(x1-x0)*f;if(i1===0)x=x0*(1-f);
   $('#tbk').style.left=x.toFixed(1)+'px';$('#tbk').style.width=w.toFixed(1)+'px';const act=f<.5?i0:i1;tbl.forEach((e,i)=>e.style.color=i===act?'#fff':'#8a8a90');}
  /* upload */
  {const [ccx,ccy]=cursorAt(t);const drag=seg(t,12.6,13.5);const dragging=t>12.6&&t<13.55;const chip=$('#upchip');
   const base=wpos(chip,0,0);const tgt=[wpos($('#upz'))[0]-60,wpos($('#upz'))[1]-20];let dx=0,dy=0,sc=1,op=1;
   if(t>=12.6){const k=eio(drag);dx=(tgt[0]-base[0])*k*.55+0;dy=(tgt[1]-base[1])*k;sc=1-.15*k}
   if(t>13.5){op=1-eo(seg(t,13.5,13.75))}
   const ret=eo(seg(t,23.9,24.6));if(t>23.6){dx=0;dy=0;sc=1;op=ret}
   chip.style.transform=`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${sc.toFixed(3)})`;chip.style.opacity=op.toFixed(3);chip.style.boxShadow=dragging?'0 12px 24px -8px rgba(0,0,0,.3)':'none';
   const hov=seg(t,13.0,13.4)*(1-seg(t,13.5,13.7));$('#upz').style.borderColor=hov>.3?BLUE:'#c9c9cf';$('#upz').style.background=`rgba(47,91,255,${(hov*.06).toFixed(3)})`;
   const prog=eio(seg(t,13.6,14.6))*live;const C=2*Math.PI*58;$('#upr').style.strokeDasharray=C;$('#upr').style.strokeDashoffset=(C*(1-prog)).toFixed(2);$('#upr').style.opacity=(prog>0&&prog<1?1:prog>=1?1-eo(seg(t,14.7,15.1)):0).toFixed(3);
   const im=eo(seg(t,14.5,14.9))*live;$('#upimg').style.opacity=im.toFixed(3);$('#upimg').style.transform=`scale(${(.85+.15*back(seg(t,14.5,15))).toFixed(3)})`;$('#upz').style.opacity=(1-im).toFixed(3);
   $('#upc').textContent=t>14.6&&t<24.2?'Looks great':'Drop an image here';$('#upsave').style.opacity=(eo(seg(t,14.8,15.2))*live).toFixed(3);}
  /* rating: idle cycle when not shot — stars fill sequence every 6.5s */
  {const q=t%6.5;const n=Math.min(5,Math.floor(seg(q,.6,2.2)*5.99));const done=q>2.4&&q<6.0;sts.forEach((s,i)=>{const on=i<n||(done);s.style.color=on?'#ffb400':'#d6d6dc';s.querySelector('svg').setAttribute('fill',on?'#ffb400':'none');s.style.transform=`scale(${(i===n-1&&q<2.4?1.15:1).toFixed(2)})`});
   tags.forEach((g,i)=>{const sel=q>2.6+i*.35&&q<6.0&&i<2;g.style.background=sel?INK:'#f4f4f6';g.style.color=sel?'#fff':INK});$('#rts').style.background=done?BLUE:'#f0f0f2';$('#rts').style.color=done?'#fff':'#a0a0a6';}
  /* chat */
  {const msg='Yes! Booked a table 🍝';const typ=seg(t,4.0,5.1);const sent=t>5.6&&t<24.2;const n=sent?0:Math.floor(typ*msg.length);$('#chin').textContent=t>5.6?'':msg.slice(0,n);$('#chph').style.opacity=n>0&&!(t>5.6)?0:1;
   $('#chsend').style.background=n>0&&t<5.6?BLUE:'#d8d8de';$('#chsend').style.transform=`scale(${(1-.12*Math.sin(Math.PI*seg(t,5.5,5.75))).toFixed(3)})`;
   const o=eo(seg(t,5.6,5.95))*live;const out=$('#chout');out.style.opacity=o.toFixed(3);out.style.transform=`translateY(${((1-o)*14).toFixed(1)}px) scale(${(.9+.1*o).toFixed(3)})`;out.style.transformOrigin='100% 100%';
   const d=eo(seg(t,6.2,6.5))*live;$('#chdots').style.opacity=d.toFixed(3);cds.forEach((c,i)=>c.style.transform=`translateY(${(-3*Math.max(0,Math.sin(t*7-i*.8))).toFixed(2)}px)`);$('#chs').textContent=d>.5?'typing…':'online';}
  /* invite */
  {const k=back(seg(t,15.1,15.5))*live;const nw=$('#ivnew');nw.style.width=(cl(k,0,1.2)*40).toFixed(1)+'px';nw.style.opacity=cl(k*2,0,1);nw.style.transform=`scale(${(.5+.5*k).toFixed(3)})`;
   const added=t>15.2&&t<24.2;$('#ivn').textContent='+1';$('#ivc').textContent=added?'5 people have access':'4 people have access';$('#ivbt').textContent=added?'Sent':'Invite';$('#ivb').style.background=added?BLUE:INK;
   $('#ivb').style.transform=`scale(${(1-.08*Math.sin(Math.PI*seg(t,15.0,15.25))).toFixed(3)})`;}
  /* OTP: types itself in shot 3 */
  {const code='4829';const n=Math.floor(seg(t,15.6,16.6)*4.999)*live;const ok=eo(seg(t,16.7,17.0))*live;obs.forEach((b,i)=>{const v=i<n;b.querySelector('.od').textContent=v?code[i]:'';const cur=i===Math.min(3,n)&&t>15.3&&n<4&&live>.5;b.querySelector('.oc').style.opacity=cur&&(t*2%1<.6)?1:0;
    b.style.boxShadow=ok>.5?`inset 0 0 0 1.5px #1a9a5a`:cur?`inset 0 0 0 1.5px ${BLUE}`:'none';b.style.background=ok>.5?'rgba(26,154,90,.06)':'#f4f4f6';b.style.transform=`translateY(${(i<n?-3*Math.sin(Math.PI*cl((t-15.6-i*.25)/.2)):0).toFixed(2)}px)`});
   $('#otok').style.opacity=ok.toFixed(3);$('#otre').style.opacity=(1-ok).toFixed(3);$('#otre').textContent='Resend in 0:'+String(Math.max(0,24-Math.floor(t))).padStart(2,'0');}
  /* stepper idle: + every 2s, 2→4 then back */
  {const q=t%8;const v=q<2?2:q<4?3:q<6?4:q<7?3:2;const nv=q<2?2+eio(seg(q,1.7,2))*1:q<4?3+eio(seg(q,3.7,4)):q<6?4-eio(seg(q,5.7,6)):q<7?3-eio(seg(q,6.7,7)):2;$('#spv').style.transform=`translateY(${(-(nv-1)*40).toFixed(2)}px)`;
   const pz=(a)=>1-.1*Math.sin(Math.PI*seg(q,a,a+.2));$('#spp').style.transform=`scale(${Math.min(pz(1.65),pz(3.65)).toFixed(3)})`;$('#spm').style.transform=`scale(${Math.min(pz(5.65),pz(6.65)).toFixed(3)})`;}
  /* calendar range drag */
  {const[ccx,ccy]=cursorAt(t);let a=0,b=0;if(t>7.95){a=12;const k=seg(t,8.0,9.2);b=Math.round(12+4*eio(k))}if(t>23.6){a=0;b=0}
   const el=dayEl(12),grid=el.parentElement;const show=a?1:0;const ea=a?dayEl(a):null,eb=b?dayEl(b):null;
   if(ea&&eb){$('#caa').style.left=(ea.offsetLeft+ea.offsetWidth/2-15)+'px';$('#caa').style.top=ea.offsetTop+'px';$('#cab').style.left=(eb.offsetLeft+eb.offsetWidth/2-15)+'px';$('#cab').style.top=eb.offsetTop+'px';
    $('#carng').style.left=(ea.offsetLeft+ea.offsetWidth/2-15)+'px';$('#carng').style.width=(eb.offsetLeft-ea.offsetLeft+30)+'px';$('#carng').style.top=ea.offsetTop+'px'}
   const vis=show*(1-R);['#caa','#cab','#carng'].forEach(s=>$(s).style.opacity=vis);cdays.forEach(e=>{const d=+e.dataset.d;e.style.color=(d===a||d===b)&&vis>.5?'#fff':(d>a&&d<b&&vis>.5)?BLUE:INK});
   $('#caf').innerHTML=a&&b>a&&vis>.5?`<b style="font-weight:500">${a} – ${b} Jan</b> <span class="g">· ${b-a} nights</span>`:'<span class="g">Select your dates</span>';}
  /* notifications: expand on a loop (idle) */
  {const q=t%7;const ex=eio(seg(q,1.0,1.6))*(1-eio(seg(q,5.0,5.6)));ntc.forEach((n,i)=>{const y=lerp(60+i*10,56+i*52,ex);const s=lerp(1-i*.05,1,ex);n.style.top=y.toFixed(1)+'px';n.style.transform=`scale(${s.toFixed(3)})`;n.style.opacity=i===0?1:lerp(i===1?.9:.7,1,ex)});}
  /* settings switches */
  {sws.forEach((s,i)=>{let on=+s.dataset.on;if(i===1)on=eio(seg(t,18.5,18.75))*live;s.style.background=on>.5?INK:'#e2e2e6';s.querySelector('.swk').style.transform=`translateX(${(on*20).toFixed(2)}px)`})}
  /* like */
  {const k=seg(t,19.6,20.1);const on=t>19.6&&t<24.2;const h=$('#lkh');h.style.color=on?'#ff3b5c':INK;h.querySelector('svg').setAttribute('fill',on?'#ff3b5c':'none');h.style.transform=`scale(${(1+.4*Math.sin(Math.PI*cl(k*1.4))*(t>19.6?1:0)).toFixed(3)})`;
   $('#lkv').style.transform=`translateY(${(on?-18*eio(seg(t,19.65,19.9)):-18*(1-eio(seg(t,24.2,24.5)))*(t>24.2?1:0)).toFixed(2)}px)`;
   let bu='';if(k>0&&k<1){const[hx,hy]=wpos(h);const c=$('#lk');const ox=hx-c.offsetLeft,oy=hy-c.offsetTop;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const r=8+22*eo(k);bu+=`<i class="a" style="left:${(ox+Math.cos(a)*r-3).toFixed(1)}px;top:${(oy+Math.sin(a)*r-3).toFixed(1)}px;width:6px;height:6px;border-radius:3px;background:${i%2?'#ff3b5c':BLUE};opacity:${(1-k).toFixed(2)}"></i>`}}$('#lkbu').innerHTML=bu;}
  /* price range */
  {let hi=180;if(t>10.15)hi=lerp(180,260,eio(seg(t,10.2,10.9)));hi=lerp(hi,180,R);const lo=40;$('#prh1').style.left=(lo/4)+'%';$('#prh2').style.left=(hi/4).toFixed(2)+'%';$('#prr').style.left=(lo/4)+'%';$('#prr').style.width=((hi-lo)/4).toFixed(2)+'%';
   $('#prv').textContent=`$${lo} – $${Math.round(hi/5)*5}`;hbs.forEach((b,i)=>{const v=(i+.5)/24*400;b.style.background=v>=lo&&v<=hi?INK:'#e6e6ea'});$('#prh2').style.transform=`scale(${(t>10.15&&t<10.95?1.12:1)})`;}
  /* stories: first ring spins */
  {srings[0].style.transform=`rotate(${(t*40)%360}deg)`;srings[0].style.transformOrigin='30px 30px';}
  /* password: types itself in shot 4 */
  {const n=Math.floor(seg(t,18.2,20.2)*10)*live;$('#pwd').textContent='•'.repeat(n);const str=n<1?0:n<4?1:n<7?2:n<9?3:4;const col=['#ececf0','#ff5a5a','#ffb020','#9bd34a','#1a9a5a'][str];
   pws.forEach((s,i)=>s.style.background=i<str?col:'#ececf0');$('#pwl').innerHTML=str===0?'<span class="g">Use 8+ characters</span>':`<span style="color:${col}">${['','Weak','Fair','Good','Strong'][str]}</span>`;
   const rules=[n>=8,n>=5,n>=9];pwr.forEach((r,i)=>{const ii=r.querySelector('i');ii.style.background=rules[i]?'#1a9a5a':'transparent';ii.style.borderColor=rules[i]?'#1a9a5a':'#d0d0d6';r.style.color=rules[i]?INK:'#8a8a90'});}
  /* checkout */
  {const pr=Math.sin(Math.PI*seg(t,20.6,20.85));$('#cob').style.transform=`scale(${(1-.04*pr).toFixed(3)})`;const sp=eo(seg(t,20.8,21.0))*(1-eo(seg(t,21.9,22.1)));const ok=eo(seg(t,22.0,22.3))*live;const a=(1-eo(seg(t,20.75,20.95)))*(t<22?1:0)+(t>24.2?eo(seg(t,24.2,24.6)):0);
   $('#coA').style.opacity=cl(a).toFixed(3);$('#coS').style.opacity=sp.toFixed(3);$('#coS').style.transform=`rotate(${(t*540)%360}deg)`;$('#coB').style.opacity=ok.toFixed(3);$('#coB').style.transform=`scale(${(.7+.3*back(seg(t,22,22.4))).toFixed(3)})`;$('#cob').style.background=ok>.5?'#1a9a5a':INK;}
  /* cursor */
  {const[x,y]=cursorAt(t);let p=1;PRESS.forEach(([a,d])=>{if(t>a-.08&&t<a+d+.12){const k=Math.min(seg(t,a-.08,a),1-seg(t,a+d,a+d+.12));p=Math.min(p,1-.15*k)}});
   $('#cur').style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${p.toFixed(3)})`;}
}
window.__render=render;
const QQ=new URLSearchParams(location.search),qq=QQ.has('rec')?'rec':QQ.get('t');
if(qq&&qq!=='rec')render(+qq);else if(qq!=='rec'){const s0=performance.now();const lp=n=>{render((n-s0)/1000);requestAnimationFrame(lp)};requestAnimationFrame(lp)}
const fit=()=>{const s=Math.min(innerWidth/1440,innerHeight/1080);$('#stage').style.transform=`translate(-50%,-50%) scale(${s})`};addEventListener('resize',fit);fit();

document.fonts.ready.then(()=>{window.ready=true});
