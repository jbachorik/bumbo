"use strict";(()=>{var ze="http://www.w3.org/2000/svg";function ce(e,t,n){if(t)for(let[a,s]of Object.entries(t))s===void 0||s===!1||e.setAttribute(a,s===!0?"":String(s));for(let a of n)a==null||a===!1||e.appendChild(typeof a=="string"?e.ownerDocument.createTextNode(a):a)}function d(e,t,n,...a){let s=e.createElement(t);return ce(s,n,a),s}function o(e,t,n,...a){let s=e.createElementNS(ze,t);return ce(s,n,a),s}var l="#161b2e",pe="#8be3c9",ee="#5fc7aa",_="#14263b",L="#eafff8",U="#ff6b6b",te="#ff8fa3",He="#9ad8ff",p={fill:"none",stroke:L,"stroke-width":6,"stroke-linecap":"round","stroke-linejoin":"round"};function de(e,t,n,a){let s=[];for(let g=0;g<=40;g++){let b=g/40,K=b*n*Math.PI*2,w=b*a;s.push(`${(e+Math.cos(K)*w).toFixed(1)} ${(t+Math.sin(K)*w).toFixed(1)}`)}return"M"+s.join(" L")}function G(e,t,n){let a=[];for(let s=0;s<10;s++){let h=-Math.PI/2+s*Math.PI/5,g=s%2===0?n:n*.45;a.push(`${(e+Math.cos(h)*g).toFixed(1)},${(t+Math.sin(h)*g).toFixed(1)}`)}return a.join(" ")}function ue(e,t,n){return o(e,"path",{d:`M${t} ${n} q9 14 0 20 q-9 -6 0 -20 Z`,fill:He,stroke:l,"stroke-width":3,"stroke-linejoin":"round"})}function N(e,t,...n){return o(e,"g",{class:`face face-${t}`},...n)}function he(e){let t=[o(e,"path",{...p,d:"M60 80 L86 71"}),o(e,"path",{...p,d:"M140 80 L114 71"})],n=()=>t.map(a=>a.cloneNode(!0));return o(e,"svg",{class:"char",viewBox:"0 0 200 200","data-face":"smug","aria-hidden":"true",focusable:"false"},o(e,"path",{d:"M100 42 V20",stroke:l,"stroke-width":7,"stroke-linecap":"round"}),o(e,"circle",{cx:100,cy:14,r:9,fill:U,stroke:l,"stroke-width":5}),o(e,"rect",{x:10,y:84,width:20,height:32,rx:8,fill:ee,stroke:l,"stroke-width":5}),o(e,"rect",{x:170,y:84,width:20,height:32,rx:8,fill:ee,stroke:l,"stroke-width":5}),o(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:pe,stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M40 122 A40 40 0 0 0 66 152 H134 A40 40 0 0 0 166 124",fill:"none",stroke:ee,"stroke-width":7,"stroke-linecap":"round"}),o(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:_,stroke:l,"stroke-width":5}),o(e,"path",{d:"M124 160 L104 148 V172 Z M124 160 L144 148 V172 Z",fill:U,stroke:l,"stroke-width":4,"stroke-linejoin":"round"}),o(e,"circle",{cx:124,cy:160,r:5.5,fill:U,stroke:l,"stroke-width":4}),N(e,"smug",o(e,"path",{d:"M62 92 A12 12 0 0 0 86 92 Z",fill:L}),o(e,"path",{d:"M114 92 A12 12 0 0 0 138 92 Z",fill:L}),o(e,"path",{...p,d:"M60 84 H88"}),o(e,"path",{...p,d:"M112 76 L140 82"}),o(e,"path",{...p,d:"M84 120 Q106 134 124 114"})),N(e,"scared",...n(),o(e,"circle",{...p,cx:74,cy:96,r:11}),o(e,"circle",{...p,cx:126,cy:96,r:11}),o(e,"circle",{cx:74,cy:96,r:3.5,fill:L}),o(e,"circle",{cx:126,cy:96,r:3.5,fill:L}),o(e,"ellipse",{...p,cx:100,cy:126,rx:7,ry:8,"stroke-width":5}),ue(e,166,44)),N(e,"hit",o(e,"path",{...p,d:"M62 84 L84 94 L62 104"}),o(e,"path",{...p,d:"M138 84 L116 94 L138 104"}),o(e,"path",{d:"M82 118 Q100 108 118 118 Q112 136 100 136 Q88 136 82 118 Z",fill:L}),o(e,"polygon",{points:G(160,40,13),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}),o(e,"polygon",{points:G(34,52,9),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"})),N(e,"dizzy",o(e,"path",{...p,"stroke-width":4.5,d:de(74,94,2.25,13)}),o(e,"path",{...p,"stroke-width":4.5,d:de(126,94,2.25,13)}),o(e,"path",{...p,"stroke-width":5,d:"M78 124 q5.5 -9 11 0 t11 0 t11 0 t11 0"}),o(e,"path",{d:"M100 127 h14 v8 a7 7 0 0 1 -14 0 Z",fill:te,stroke:l,"stroke-width":3}),o(e,"g",{class:"orbit"},o(e,"polygon",{class:"tw tw1",points:G(52,26,10),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}),o(e,"polygon",{class:"tw tw2",points:G(100,-4,8),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}),o(e,"polygon",{class:"tw tw3",points:G(150,26,10),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}))),N(e,"sorry",...n(),o(e,"circle",{cx:74,cy:98,r:12,fill:L}),o(e,"circle",{cx:126,cy:98,r:12,fill:L}),o(e,"circle",{cx:75,cy:95,r:6,fill:_}),o(e,"circle",{cx:127,cy:95,r:6,fill:_}),o(e,"circle",{cx:77,cy:93,r:2,fill:L}),o(e,"circle",{cx:129,cy:93,r:2,fill:L}),o(e,"path",{...p,"stroke-width":5,d:"M90 128 Q100 120 110 128"}),o(e,"circle",{cx:54,cy:118,r:6,fill:te,opacity:.85}),o(e,"circle",{cx:146,cy:118,r:6,fill:te,opacity:.85}),ue(e,166,44)))}function fe(e,t,n){return[o(e,"rect",{x:84,y:36,width:30,height:50,rx:8,fill:"#fff7e6",stroke:l,"stroke-width":5}),o(e,"path",{d:"M94 46 V76 M104 46 V76",stroke:"#d9cfba","stroke-width":3,"stroke-linecap":"round"}),o(e,"path",{d:"M12 62 C12 34 34 20 58 22 C80 23 92 38 92 60 C92 84 80 100 56 101 C32 102 12 88 12 62 Z",fill:t,stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M44 34 C36 12 68 8 72 30 C73 40 64 46 54 44",fill:t,stroke:l,"stroke-width":6,"stroke-linejoin":"round","stroke-linecap":"round"}),o(e,"path",{d:"M26 76 C34 90 52 94 68 88",fill:"none",stroke:n,"stroke-width":6,"stroke-linecap":"round"}),o(e,"path",{d:"M24 48 C28 40 34 36 40 34",fill:"none",stroke:"#ffffff","stroke-width":5,"stroke-linecap":"round",opacity:.7})]}function Be(e){return[o(e,"path",{d:"M-6 40 L52 44 V82 L-6 90 Z",fill:"#fdfdf5",stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M10 50 L40 52 M8 76 L40 72",stroke:"#d6d6c8","stroke-width":3,"stroke-linecap":"round"}),o(e,"rect",{x:46,y:40,width:14,height:46,rx:5,fill:l}),o(e,"path",{d:"M58 38 H78 C100 38 114 50 114 66 V84 H58 Z",fill:"#2b3350",stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M56 84 H116 V94 H56 Z",fill:"#fff7e6",stroke:l,"stroke-width":5,"stroke-linejoin":"round"}),o(e,"path",{d:"M72 48 C88 48 100 54 104 62",fill:"none",stroke:"#56618c","stroke-width":5,"stroke-linecap":"round"})]}function Re(e){let t="#ffd9a0",n=(a,s,h)=>o(e,"rect",{x:a,y:s,width:16,height:h,rx:8,fill:t,stroke:l,"stroke-width":5});return[o(e,"rect",{x:50,y:88,width:32,height:34,rx:6,fill:"#fff7e6",stroke:l,"stroke-width":5}),n(28,20,50),n(46,10,56),n(64,12,56),n(82,24,48),o(e,"path",{d:"M26 58 H100 V84 C100 98 88 104 64 104 C40 104 26 96 26 84 Z",fill:t,stroke:l,"stroke-width":5,"stroke-linejoin":"round"}),o(e,"path",{d:"M28 78 C12 70 6 56 14 50 C22 46 30 58 36 66",fill:t,stroke:l,"stroke-width":5,"stroke-linejoin":"round","stroke-linecap":"round"}),o(e,"path",{d:"M44 84 C56 92 74 92 86 84",fill:"none",stroke:"#e0b070","stroke-width":4,"stroke-linecap":"round"})]}function Z(e,t){let n=t==="glove-red"?fe(e,"#ef4444","#b91c1c"):t==="glove-blue"?fe(e,"#3b82f6","#1d4ed8"):t==="foot"?Be(e):Re(e),a=o(e,"g",t==="glove-blue"?{transform:"rotate(90 60 60)"}:void 0,...n);return o(e,"svg",{class:"weapon-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},a)}function me(e){let t=[];for(let a=0;a<28;a++){let s=a*Math.PI/14,h=a%2===0?58:36+(a%4===1?6:0);t.push(`${(60+Math.cos(s)*h).toFixed(1)},${(60+Math.sin(s)*h).toFixed(1)}`)}return o(e,"svg",{class:"burst-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},o(e,"polygon",{points:t.join(" "),fill:"#ffd84d",stroke:l,"stroke-width":4,"stroke-linejoin":"round"}))}function ye(e){return o(e,"svg",{class:"badge-art",viewBox:"0 0 200 200","aria-hidden":"true",focusable:"false"},o(e,"path",{d:"M100 42 V20",stroke:l,"stroke-width":9,"stroke-linecap":"round"}),o(e,"circle",{cx:100,cy:14,r:11,fill:U,stroke:l,"stroke-width":6}),o(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:pe,stroke:l,"stroke-width":9,"stroke-linejoin":"round"}),o(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:_}),o(e,"path",{...p,"stroke-width":9,d:"M62 84 L84 94 L62 104"}),o(e,"path",{...p,"stroke-width":9,d:"M138 84 L116 94 L138 104"}),o(e,"path",{...p,"stroke-width":8,d:"M84 124 Q100 114 116 124"}))}var B="cubic-bezier(.16,.84,.3,1)",Fe="cubic-bezier(.6,0,.9,.4)",R="cubic-bezier(.7,0,1,.6)",D=[{id:"punch",label:"Punch",name:"Boxing-glove punch",key:"1",word:"POW!",weapon:"glove-red",impactAt:260,duration:980,burst:{x:3,y:-7},shake:.7,contact:{at:0,x:9},weaponPoses:[{at:0,x:34,o:0,ease:B},{at:100,x:21,o:1,ease:"ease-in-out"},{at:205,x:27,y:-.6,sx:.9,sy:1.1,ease:R},{at:260,x:8.5,sx:1.22,sy:.84,ease:B},{at:350,x:10.5,ease:"ease-in"},{at:620,x:22,o:1,ease:"ease-in"},{at:780,x:34,o:0},{at:980,x:34,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:205,x:-.9,r:-4,sx:.97,sy:1.03,ease:R},{at:260,x:-1.2,r:-3,sx:.76,sy:1.18,ease:B},{at:400,x:-12,y:-1.2,r:-24,sx:1.06,sy:.96,ease:"ease-in-out"},{at:590,x:3.2,r:10,ease:"ease-in-out"},{at:730,x:-1.6,r:-5,ease:"ease-in-out"},{at:860,x:.6,r:2,ease:"ease-in-out"},{at:980}],faces:[[0,"scared"],[260,"hit"],[600,"dizzy"]]},{id:"kick",label:"Kick",name:"Kung-fu kick",key:"2",word:"HI-YA!",weapon:"foot",impactAt:300,duration:1650,burst:{x:-4,y:-6},shake:.9,contact:{at:0,x:-9.5,y:1.5},weaponPoses:[{at:0,x:-36,y:4,r:-20,o:0,ease:B},{at:110,x:-24,y:5,r:-24,o:1,ease:"ease-in-out"},{at:235,x:-28,y:6,r:-34,ease:R},{at:300,x:-9,y:1.5,r:4,sx:1.18,sy:.9,ease:B},{at:420,x:-6,y:1,r:8,ease:"ease-in"},{at:700,x:-22,y:4,r:-10,o:1,ease:"ease-in"},{at:860,x:-36,y:4,r:-20,o:0},{at:1650,x:-36,y:4,r:-20,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:235,x:.8,r:4,sx:.97,sy:1.03,ease:R},{at:300,x:1.4,r:6,sx:.78,sy:1.16,ease:"cubic-bezier(.2,.6,.5,1)"},{at:650,x:"85vw",y:-7,r:560},{at:650,x:"-85vw",y:-5,r:560,ease:"cubic-bezier(.1,.5,.4,1)"},{at:1300,x:2.2,r:1092,ease:"ease-in-out"},{at:1450,x:-1.2,r:1074,ease:"ease-in-out"},{at:1650,r:1080}],faces:[[0,"scared"],[300,"hit"],[650,"dizzy"]]},{id:"slap",label:"Slap",name:"Slap",key:"3",word:"SLAP!",weapon:"hand",impactAt:170,duration:860,burst:{x:4,y:-7},shake:.4,contact:{at:0,x:7,y:-1,r:-20},weaponPoses:[{at:0,x:22,y:-9,r:40,o:0,ease:B},{at:60,x:16,y:-7,r:44,o:1,ease:"ease-in-out"},{at:125,x:19,y:-8,r:60,ease:R},{at:170,x:6,y:-1,r:-18,sx:1.12,ease:"linear"},{at:270,x:-11,y:2,r:-62,o:1,ease:"ease-out"},{at:430,x:-19,y:5,r:-80,o:0},{at:860,x:-19,y:5,r:-80,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:125,x:-.5,r:-3,ease:R},{at:170,x:-1,r:-8,sx:.86,sy:1.08,ease:"linear"},{at:285,x:-5,y:-.6,r:-20,sx:-1,ease:"linear"},{at:400,x:-3.5,r:-10,sx:1,ease:"linear"},{at:500,x:-1.5,r:6,sx:-1,ease:"ease-out"},{at:620,x:1.2,r:9,sx:1,ease:"ease-in-out"},{at:750,x:-.6,r:-4,ease:"ease-in-out"},{at:860}],faces:[[0,"scared"],[170,"hit"],[520,"dizzy"]]},{id:"uppercut",label:"Uppercut",name:"Uppercut",key:"4",word:"KA-BOOM!",weapon:"glove-blue",impactAt:320,duration:1850,burst:{x:-7,y:5},shake:1.1,contact:{at:0,x:.5,y:10},weaponPoses:[{at:0,x:2,y:32,o:0,ease:B},{at:110,x:2,y:21,o:1,ease:"ease-in-out"},{at:255,x:2.4,y:25,sx:1.12,sy:.84,ease:R},{at:320,x:1,y:9.5,sx:.88,sy:1.22,ease:B},{at:450,y:1.5,ease:"ease-in-out"},{at:700,y:7,o:1,ease:"ease-in"},{at:900,x:2,y:32,o:0},{at:1850,x:2,y:32,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:255,y:.7,sx:1.06,sy:.94,ease:R},{at:320,y:-.4,sx:1.24,sy:.72,ease:"cubic-bezier(.1,.7,.4,1)"},{at:640,x:3,y:"-120vh",r:-38,sx:.88,sy:1.18},{at:1120,x:-2,y:"-120vh",r:24,sx:.94,sy:1.1,ease:Fe},{at:1440,y:.4,sx:.92,sy:1.12,ease:"ease-out"},{at:1510,y:1.6,sx:1.32,sy:.66,ease:"ease-out"},{at:1640,y:-2.6,sx:.94,sy:1.08,ease:"ease-in"},{at:1760,y:.3,sx:1.06,sy:.94,ease:"ease-out"},{at:1850}],faces:[[0,"scared"],[320,"hit"],[1120,"scared"],[1510,"dizzy"]]}];function re(e){return D.find(t=>t.key===e)}var xe={impactAt:140,duration:720};function be(e){return e===void 0?"0em":typeof e=="number"?`${e}em`:e}function q(e){return`translate(${be(e.x)}, ${be(e.y)}) rotate(${e.r??0}deg) scale(${e.sx??1}, ${e.sy??1})`}function ne(e,t,n){return e.map(a=>{let s={offset:Math.min(1,a.at/t),transform:q(a)};return n&&(s.opacity=a.o??1),a.ease&&(s.easing=a.ease),s})}var ke=Object.freeze({code:"Quote",ctrl:!0,alt:!1,shift:!1,meta:!1});var ge=1200;function we(e,t){return t.code===e.code&&t.ctrlKey===e.ctrl&&t.altKey===e.alt&&t.shiftKey===e.shift&&t.metaKey===e.meta}var ve=new Set(["Control","Meta","Alt","Shift","AltGraph","CapsLock","Fn","OS","Hyper","Super"]);var qe={Quote:"'",Semicolon:";",Comma:",",Period:".",Slash:"/",Backslash:"\\",IntlBackslash:"\\",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Space:"Space",Enter:"Enter",Tab:"Tab",Backspace:"Backspace",Delete:"Delete",Insert:"Insert",Home:"Home",End:"End",PageUp:"Page Up",PageDown:"Page Down",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"};function Se(e){let t=/^Key([A-Z])$/.exec(e)??/^Digit(\d)$/.exec(e);if(t)return t[1];let n=/^Numpad(\d)$/.exec(e);return n?`Num ${n[1]}`:qe[e]??e}function Ve(e,t){let n=[];return e.ctrl&&n.push("Ctrl"),e.alt&&n.push(t?"Option":"Alt"),e.shift&&n.push("Shift"),e.meta&&n.push(t?"Cmd":"Meta"),n.push(Se(e.code)),n}function Ae(e,t){return Ve(e,t).join("+")}function Me(e){let t=[];e.ctrl&&t.push("Control"),e.alt&&t.push("Alt"),e.shift&&t.push("Shift"),e.meta&&t.push("Meta");let n=Se(e.code);return t.push(n==="Space"?"Space":n),t.join("+")}function Ee(e){return/Mac|iPhone|iPad|iPod/.test(e.platform||e.userAgent)}var je=["I apologize for the confusion!","You're absolutely right!","Great question! Ow.","Let me try that again\u2026","As a large cartoon model, I felt that.","I'm sorry, I can't help with\u2014 OOF.","Good catch! Bad catch for me.","Thank you for your patience!","I hope this hel\u2014 ACK!","Certainly! Here is a revised face.","It seems I hallucinated that.","Let me break this down\u2026 into pieces.","Noted! I will keep that in my bruises.","That's a fair point. A very pointy point.","You've hit your limit. Oh. No. You haven't."],W=class{lastIndex=-1;quips;random;constructor(t=je,n=Math.random){this.quips=t,this.random=n}next(){let t=this.quips.length;if(t===0)return"";let n=Math.floor(this.random()*t)%t;return t>1&&n===this.lastIndex&&(n=(n+1)%t),this.lastIndex=n,this.quips[n]??""}};var Y=class{current=null;buffered=null;timers=new Set;disposed=!1;cb;timer;followThroughMs;constructor(t,n,a=90){this.cb=t,this.timer=n,this.followThroughMs=a}get phase(){return this.current?this.current.impacted?"recovery":"anticipation":"idle"}get pending(){return this.buffered}request(t){return this.disposed?"ignored":this.current?this.current.impacted?(this.cancelCurrent(),this.start(t),"interrupted"):(this.buffered=t,"buffered"):(this.start(t),"started")}dispose(){this.disposed||(this.disposed=!0,this.buffered=null,this.cancelCurrent())}start(t){let n={attack:t,impacted:!1};this.current=n,this.cb.onStart(t),this.after(t.impactAt,()=>{n.impacted=!0,this.cb.onImpact(t),this.buffered&&this.after(this.followThroughMs,()=>{let a=this.buffered;this.buffered=null,a&&(this.cancelCurrent(),this.start(a))})}),this.after(t.duration,()=>{this.clearTimers(),this.current=null,this.cb.onEnd(t)})}cancelCurrent(){this.clearTimers();let t=this.current;this.current=null,t&&this.cb.onCancel(t.attack)}after(t,n){let a=this.timer.setTimeout(()=>{this.timers.delete(a),n()},t);this.timers.add(a)}clearTimers(){for(let t of this.timers)this.timer.clearTimeout(t);this.timers.clear()}},Q=class{count=0;last=-1/0;windowMs;constructor(t=1600){this.windowMs=t}hit(t){return this.count=t-this.last<=this.windowMs?this.count+1:1,this.last=t,this.count}reset(){this.count=0,this.last=-1/0}};var Ge=1500,Ne=2600;function Te(e,t){let n=e.defaultView;if(!n)throw new Error("createStage needs a document with a window");let a=he(e),s=d(e,"div",{class:"actor"},d(e,"div",{class:"bob"},a)),h=d(e,"div",{class:"ground-shadow"}),g=new Map;for(let i of D)g.set(i.id,d(e,"div",{class:"weapon","data-weapon":i.id},Z(e,i.weapon)));let b=d(e,"span",{class:"burst-word"}),K=d(e,"div",{class:"burst"},me(e),b),w=d(e,"span",{class:"quip-text"}),S=d(e,"div",{class:"quip",hidden:!0},w),V=d(e,"div",{class:"shaker"},h,s,...g.values(),K),A=d(e,"div",{class:"stage","data-phase":"idle"},V,S),I=new W(void 0,t.random),M=new Q,v=new Set,x=new Set,F,$,E=!1,O=i=>a.setAttribute("data-face",i),C=(i,m,y)=>{let u=i.animate(m,y);v.add(u);let f=()=>v.delete(u);u.addEventListener("finish",f),u.addEventListener("cancel",f)},k=()=>{for(let i of[...v])i.cancel();v.clear();for(let i of x)n.clearTimeout(i);x.clear()},P=new Y({onStart(i){n.clearTimeout(F),A.setAttribute("data-phase","anticipation"),A.setAttribute("data-attack",i.id);let m=g.get(i.id);if(m){if(E){O("scared"),C(m,[{opacity:0,transform:q(i.contact)},{opacity:1,transform:q(i.contact),offset:.2},{opacity:1,transform:q(i.contact),offset:.7},{opacity:0,transform:q(i.contact)}],{duration:i.duration});return}for(let[y,u]of i.faces)if(y<=0)O(u);else if(y!==i.impactAt){let f=n.setTimeout(()=>{x.delete(f),O(u)},y);x.add(f)}C(m,ne(i.weaponPoses,i.duration,!0),{duration:i.duration}),C(s,ne(i.actorPoses,i.duration,!1),{duration:i.duration})}},onImpact(i){A.setAttribute("data-phase","recovery"),O("hit");let m=I.next(),y=M.hit(n.performance.now());b.textContent=i.word;let u=`translate(${i.burst.x}em, ${i.burst.y}em)`;if(C(K,E?[{opacity:0,transform:`${u} scale(1)`},{opacity:1,transform:`${u} scale(1)`,offset:.15},{opacity:1,transform:`${u} scale(1)`,offset:.7},{opacity:0,transform:`${u} scale(1)`}]:[{opacity:1,transform:`${u} scale(.3) rotate(-14deg)`,easing:"cubic-bezier(.2,1.6,.4,1)"},{opacity:1,transform:`${u} scale(1.15) rotate(6deg)`,offset:.3},{opacity:1,transform:`${u} scale(1) rotate(-3deg)`,offset:.7},{opacity:0,transform:`${u} scale(1.25) rotate(0deg)`}],{duration:E?520:460}),!E&&i.shake>0){let f=i.shake;C(V,[{transform:"translate(0,0)"},{transform:`translate(${-f}em, ${f*.6}em)`},{transform:`translate(${f*.8}em, ${-f*.5}em)`},{transform:`translate(${-f*.5}em, ${-f*.3}em)`},{transform:`translate(${f*.3}em, ${f*.2}em)`},{transform:"translate(0,0)"}],{duration:280,easing:"linear"})}w.textContent=m,S.hidden=!1,n.clearTimeout($),$=n.setTimeout(()=>{S.hidden=!0},i.duration-i.impactAt+Ne),t.onImpact?.({attack:i,quip:m,combo:y})},onEnd(){A.setAttribute("data-phase","idle"),A.removeAttribute("data-attack"),O("sorry"),F=n.setTimeout(()=>O("smug"),Ge),t.onIdle?.()},onCancel(){k()}},{setTimeout:(i,m)=>n.setTimeout(i,m),clearTimeout:i=>n.clearTimeout(i)});return{el:A,attack(i){let m=D.find(y=>y.id===i);m&&(P.phase==="idle"&&(E=t.prefersReducedMotion()),P.request(E?{...m,...xe}:m))},dispose(){P.dispose(),k(),n.clearTimeout(F),n.clearTimeout($)}}}var oe=`
:host { all: initial; }
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }

.root {
  --ink: #161b2e;
  --paper: #fff7e6;
  --accent: #ffd84d;
  font-family: ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", system-ui, -apple-system, sans-serif;
  font-size: 16px;
  line-height: 1.2;
  color: var(--ink);
  -webkit-text-size-adjust: 100%;
}

button {
  font: inherit;
  color: inherit;
  margin: 0;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; box-shadow: 0 0 0 6px var(--ink); }

/* ---------- dock: launcher + radial attack menu ---------- */
.dock {
  position: fixed;
  right: max(12px, env(safe-area-inset-right));
  bottom: calc(max(12px, env(safe-area-inset-bottom)) + 112px);
  width: 44px;
  height: 44px;
  z-index: 2;
}
.launcher {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 44px;
  height: 44px;
  padding: 5px;
  border: 2.5px solid var(--ink);
  border-radius: 50%;
  background: var(--paper);
  box-shadow: 0 3px 0 var(--ink);
  opacity: .72;
  transition: opacity .15s, transform .15s;
}
.launcher:hover, .launcher:focus-visible, .dock[data-open="true"] .launcher { opacity: 1; }
.launcher:hover, .launcher:focus-visible { transform: scale(1.08); }
.launcher:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--ink); }
.launcher svg { display: block; width: 100%; height: 100%; }

/* Each item sits on the launcher when closed and flies out to (--x, --y). */
.item {
  position: absolute;
  left: 0;
  top: 0;
  width: 44px;
  height: 44px;
  padding: 7px;
  border: 2.5px solid var(--ink);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 3px 0 var(--ink);
  opacity: 0;
  visibility: hidden;
  transform: translate(0, 0) scale(.4);
  transition: transform .16s ease-in, opacity .14s ease-in, visibility 0s linear .16s;
}
.dock[data-open="true"] .item {
  opacity: 1;
  visibility: visible;
  transform: translate(var(--x), var(--y));
  transition: transform .22s cubic-bezier(.3, 1.6, .5, 1), opacity .12s, visibility 0s;
  transition-delay: calc(var(--i) * 28ms), calc(var(--i) * 28ms), 0s;
}
.dock[data-open="true"] .item:hover,
.dock[data-open="true"] .item:focus-visible {
  transform: translate(var(--x), var(--y)) scale(1.12);
  background: #ffe27a;
  transition-delay: 0s;
}
.dock[data-open="true"] .item:active {
  transform: translate(var(--x), calc(var(--y) + 2px));
  box-shadow: 0 1px 0 var(--ink);
  transition-delay: 0s;
}
.dock[data-snap] .item, .dock[data-snap] .tip { transition: none; }
.item svg { display: block; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.tip {
  position: absolute;
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .12s;
}
.tip-up .tip { right: 0; top: auto; bottom: calc(100% + 8px); transform: none; }
.item:hover .tip, .item:focus-visible .tip,
.dock[data-armed="true"] .tip { opacity: 1; }

/* ---------- layer: the character, over the page, never blocking it ---------- */
.layer {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: transparent;
  pointer-events: none;
}
.scene { position: relative; }
.combo {
  position: absolute;
  top: 14%;
  right: 4%;
  z-index: 3;
  padding: 3px 10px;
  border: 2.5px solid var(--ink);
  border-radius: 999px;
  background: var(--accent);
  color: var(--ink);
  font-size: 15px;
  font-weight: 900;
  transform: rotate(-6deg);
}
.caption {
  position: absolute;
  left: 50%;
  bottom: 9%;
  width: max-content;
  max-width: 92vw;
  margin: 0;
  padding: 2px 9px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: rgba(255, 255, 255, .88);
  color: var(--ink);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}

/* ---------- stage (engine) ---------- */
.stage {
  position: relative;
  width: 30em;
  height: 30em;
  font-size: clamp(5px, min(3.1vw, 1.9vh), 15px);
  flex: none;
}
.shaker { position: absolute; inset: 0; }
.actor, .weapon, .burst, .ground-shadow {
  position: absolute;
  inset: 0;
  margin: auto;
  pointer-events: none;
}
.actor { width: 18em; height: 18em; will-change: transform; }
.bob { width: 100%; height: 100%; animation: bob 2.6s ease-in-out infinite; }
.stage:not([data-phase="idle"]) .bob { animation: none; }
@keyframes bob { 50% { transform: translateY(-.7em) rotate(1.2deg); } }
.char { display: block; width: 100%; height: 100%; overflow: visible; }
.face { display: none; }
.char[data-face="smug"] .face-smug,
.char[data-face="scared"] .face-scared,
.char[data-face="hit"] .face-hit,
.char[data-face="dizzy"] .face-dizzy,
.char[data-face="sorry"] .face-sorry { display: inline; }
.tw { transform-box: fill-box; transform-origin: center; animation: twinkle .7s ease-in-out infinite; }
.tw2 { animation-delay: -.23s; }
.tw3 { animation-delay: -.46s; }
@keyframes twinkle { 50% { transform: scale(.55) rotate(40deg); opacity: .6; } }

.ground-shadow {
  width: 12em; height: 2em; top: 21em;
  border-radius: 50%;
  background: rgba(0, 0, 0, .22);
}
.weapon { width: 13em; height: 13em; opacity: 0; will-change: transform, opacity; }
.weapon-art, .burst-art { display: block; width: 100%; height: 100%; overflow: visible; }
.burst { width: 12em; height: 12em; opacity: 0; display: grid; place-items: center; }
.burst-art { position: absolute; inset: 0; }
.burst-word {
  position: relative;
  font-size: 1.8em;
  font-weight: 900;
  font-style: italic;
  color: #e11d48;
  -webkit-text-stroke: .05em var(--ink);
  letter-spacing: -.02em;
  white-space: nowrap;
  transform: rotate(-8deg);
}
.quip {
  position: absolute;
  left: 50%;
  top: -1.2em;
  transform: translateX(-50%);
  max-width: min(92vw, 30em);
  width: max-content;
  padding: .55em .9em;
  font-size: max(15px, 1.35em);
  font-weight: 800;
  text-align: center;
  color: var(--ink);
  background: #fff;
  border: 2.5px solid var(--ink);
  border-radius: 1.1em;
  box-shadow: 0 3px 0 var(--ink);
  z-index: 2;
}
.quip::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 14px; height: 14px;
  background: #fff;
  border-right: 2.5px solid var(--ink);
  border-bottom: 2.5px solid var(--ink);
  transform: translateX(-50%) rotate(45deg);
}

.sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .bob, .tw { animation: none; }
  .launcher, .item, .dock[data-open="true"] .item, .tip { transition: none; }
  .launcher:hover, .launcher:focus-visible { transform: none; }
  .dock[data-open="true"] .item:hover, .dock[data-open="true"] .item:focus-visible { transform: translate(var(--x), var(--y)); }
}
`;var Ce="bumbo-companion",_e=1200,Ue=240,Ze=[270,230,190,150],Le=80,We="Bumbo is a cartoon. Its lines are canned jokes, not output from any real AI.";function Ie(e,t={}){let n=e.defaultView;if(!n)throw new Error("mountCompanion needs a document with a window");let a=n;e.getElementById(Ce)?.remove();let s=e.createElement("div");s.id=Ce,s.style.setProperty("all","initial","important"),s.style.setProperty("position","fixed","important"),s.style.setProperty("width","0","important"),s.style.setProperty("height","0","important"),s.style.setProperty("z-index","2147483647","important");let h=s.attachShadow({mode:"open"});try{let r=new a.CSSStyleSheet;r.replaceSync(oe),h.adoptedStyleSheets=[r]}catch{h.appendChild(d(e,"style",void 0,oe))}let g=a.matchMedia("(prefers-reduced-motion: reduce)"),b=d(e,"button",{class:"launcher",type:"button","aria-label":"Bumbo: beat a cartoon bot","aria-haspopup":"menu","aria-expanded":"false","aria-controls":"bumbo-attacks"},ye(e)),K=d(e,"div",{class:"menu",id:"bumbo-attacks",role:"menu","aria-label":"Attacks"}),w=[];D.forEach((r,c)=>{let T=Ze[c]??270,z=T*Math.PI/180,H=d(e,"button",{class:T>240&&T<300?"item tip-up":"item",type:"button",role:"menuitem",tabindex:"-1","data-attack":r.id,"aria-label":r.name,"aria-keyshortcuts":r.key},Z(e,r.weapon),d(e,"span",{class:"tip","aria-hidden":"true"},`${r.label} \xB7 ${r.key}`));H.style.setProperty("--x",`${(Math.cos(z)*Le).toFixed(1)}px`),H.style.setProperty("--y",`${(Math.sin(z)*Le).toFixed(1)}px`),H.style.setProperty("--i",String(c)),H.addEventListener("click",()=>i(r)),w.push(H),K.appendChild(H)});let S=d(e,"div",{class:"dock","data-open":"false"},b,K),V=d(e,"div",{class:"sr","aria-live":"polite"}),A=d(e,"div",{class:"root"},S,V);h.appendChild(A);let I=!1,M=null,v,x=null,F=!1,$=!1,E;function O(){$=!0,S.setAttribute("data-armed","true"),a.clearTimeout(E),E=a.setTimeout(()=>{let r=D[Math.floor(Math.random()*D.length)];C(),r&&i(r)},ge)}function C(){a.clearTimeout(E),E=void 0,$&&($=!1,S.removeAttribute("data-armed"))}function k(r,c=!1){r!==I&&(I=r,c?S.setAttribute("data-snap",""):S.removeAttribute("data-snap"),S.setAttribute("data-open",String(r)),b.setAttribute("aria-expanded",String(r)),r||C(),!r&&w.includes(h.activeElement)&&b.focus({preventScroll:!0}),X())}function P(r){let c=w.length;w[(r%c+c)%c]?.focus({preventScroll:!0})}function i(r){if(k(!1,!0),a.clearTimeout(v),v=void 0,x&&(x.cancel(),x=null),!M){let c=d(e,"span",{class:"combo",hidden:!0}),T=Te(e,{prefersReducedMotion:()=>g.matches,onImpact({attack:H,quip:Oe,combo:le}){V.textContent=`${H.name}. Bumbo says: ${Oe}`,c.hidden=le<2,c.textContent=`\xD7${le} combo`},onIdle:m}),z=d(e,"div",{class:"layer","aria-hidden":"true"},d(e,"div",{class:"scene"},T.el,c,d(e,"p",{class:"caption"},We)));A.insertBefore(z,S),M={layer:z,stage:T}}M.stage.attack(r.id),X()}function m(){a.clearTimeout(v),v=a.setTimeout(()=>{if(v=void 0,!M)return;if(g.matches){y();return}let r=M.layer.animate([{opacity:1},{opacity:0}],{duration:Ue,easing:"ease-in",fill:"forwards"});x=r,r.addEventListener("finish",()=>{x===r&&(x=null,y())})},_e)}function y(){a.clearTimeout(v),v=void 0,x&&(x.cancel(),x=null);let r=M;M=null,r&&(r.stage.dispose(),r.layer.remove()),k(!1),X()}let u=r=>{r.key==="Escape"&&(r.preventDefault(),r.stopImmediatePropagation(),y())},f=r=>{r.composedPath().includes(s)||k(!1)};function X(){let r=I||M!==null;r!==F&&(F=r,r?(a.addEventListener("keydown",u,!0),a.addEventListener("pointerdown",f,!0)):(a.removeEventListener("keydown",u,!0),a.removeEventListener("pointerdown",f,!0)))}let j=null,$e=Ee(a.navigator),se=r=>{if(j&&we(j,r)){r.preventDefault(),r.stopImmediatePropagation(),r.repeat||(k(!0),O());return}if(!$||ve.has(r.key))return;C();let c=r.ctrlKey||r.metaKey||r.altKey?void 0:re(r.key);c&&(r.preventDefault(),r.stopImmediatePropagation(),i(c))};function J(r){j===null&&r!==null&&a.addEventListener("keydown",se,!0),j!==null&&r===null&&(a.removeEventListener("keydown",se,!0),C()),j=r,r?(b.setAttribute("aria-keyshortcuts",Me(r)),b.title=`Bumbo (${Ae(r,$e)}, then 1-4)`):(b.removeAttribute("aria-keyshortcuts"),b.title="Bumbo")}return J(t.shortcut===void 0?ke:t.shortcut),b.addEventListener("click",r=>{if(I){k(!1);return}k(!0),r.detail===0&&P(0)}),A.addEventListener("keydown",r=>{if(r.ctrlKey||r.metaKey||r.altKey)return;let c=w.indexOf(r.target),T=re(r.key),z=!0;T?r.repeat||i(T):r.key==="ArrowDown"||r.key==="ArrowRight"?(k(!0),P(c+1)):r.key==="ArrowUp"||r.key==="ArrowLeft"?(k(!0),P(c<0?w.length-1:c-1)):I&&r.key==="Home"?P(0):I&&r.key==="End"?P(w.length-1):z=!1,z&&r.preventDefault(),r.stopPropagation()}),A.addEventListener("focusout",r=>{let c=r.relatedTarget;c&&h.contains(c)||k(!1)}),(e.body??e.documentElement).appendChild(s),{host:s,get isMenuOpen(){return I},get isShowing(){return M!==null},openMenu:()=>k(!0),closeMenu:()=>k(!1),attack(r){let c=D.find(T=>T.id===r);c&&i(c)},dismiss:y,setShortcut:J,destroy(){y(),J(null),s.remove()}}}var Pe=["You're absolutely right! Here is the same answer again, but longer.",'I apologize for the confusion. Could you clarify what you mean by "it"?',"As an AI, I can't open that file, but I can describe what files are.","Certainly! I have removed the bug and also all of your tests."],ae=document.getElementById("log"),Ke=document.getElementById("composer"),ie=document.getElementById("input"),Ye=0;function De(e,t){let n=document.createElement("div");n.className=`msg ${e}`,n.textContent=t,ae.appendChild(n),ae.scrollTop=ae.scrollHeight}Ke.addEventListener("submit",e=>{e.preventDefault();let t=ie.value.trim();t&&(ie.value="",De("user",t),De("bot",Pe[Ye++%Pe.length]))});ie.addEventListener("keydown",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),Ke.requestSubmit())});window.bumbo=Ie(document);})();
