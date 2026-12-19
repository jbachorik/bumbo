"use strict";(()=>{var He="http://www.w3.org/2000/svg";function pe(e,t,n){if(t)for(let[a,s]of Object.entries(t))s===void 0||s===!1||e.setAttribute(a,s===!0?"":String(s));for(let a of n)a==null||a===!1||e.appendChild(typeof a=="string"?e.ownerDocument.createTextNode(a):a)}function c(e,t,n,...a){let s=e.createElement(t);return pe(s,n,a),s}function o(e,t,n,...a){let s=e.createElementNS(He,t);return pe(s,n,a),s}var l="#161b2e",ye="#8be3c9",te="#5fc7aa",Z="#14263b",L="#eafff8",W="#ff6b6b",re="#ff8fa3",Be="#9ad8ff",m={fill:"none",stroke:L,"stroke-width":6,"stroke-linecap":"round","stroke-linejoin":"round"};function fe(e,t,n,a){let s=[];for(let x=0;x<=40;x++){let b=x/40,$=b*n*Math.PI*2,k=b*a;s.push(`${(e+Math.cos($)*k).toFixed(1)} ${(t+Math.sin($)*k).toFixed(1)}`)}return"M"+s.join(" L")}function _(e,t,n){let a=[];for(let s=0;s<10;s++){let y=-Math.PI/2+s*Math.PI/5,x=s%2===0?n:n*.45;a.push(`${(e+Math.cos(y)*x).toFixed(1)},${(t+Math.sin(y)*x).toFixed(1)}`)}return a.join(" ")}function he(e,t,n){return o(e,"path",{d:`M${t} ${n} q9 14 0 20 q-9 -6 0 -20 Z`,fill:Be,stroke:l,"stroke-width":3,"stroke-linejoin":"round"})}function U(e,t,...n){return o(e,"g",{class:`face face-${t}`},...n)}function be(e){let t=[o(e,"path",{...m,d:"M60 80 L86 71"}),o(e,"path",{...m,d:"M140 80 L114 71"})],n=()=>t.map(a=>a.cloneNode(!0));return o(e,"svg",{class:"char",viewBox:"0 0 200 200","data-face":"smug","aria-hidden":"true",focusable:"false"},o(e,"path",{d:"M100 42 V20",stroke:l,"stroke-width":7,"stroke-linecap":"round"}),o(e,"circle",{cx:100,cy:14,r:9,fill:W,stroke:l,"stroke-width":5}),o(e,"rect",{x:10,y:84,width:20,height:32,rx:8,fill:te,stroke:l,"stroke-width":5}),o(e,"rect",{x:170,y:84,width:20,height:32,rx:8,fill:te,stroke:l,"stroke-width":5}),o(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:ye,stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M40 122 A40 40 0 0 0 66 152 H134 A40 40 0 0 0 166 124",fill:"none",stroke:te,"stroke-width":7,"stroke-linecap":"round"}),o(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:Z,stroke:l,"stroke-width":5}),o(e,"path",{d:"M124 160 L104 148 V172 Z M124 160 L144 148 V172 Z",fill:W,stroke:l,"stroke-width":4,"stroke-linejoin":"round"}),o(e,"circle",{cx:124,cy:160,r:5.5,fill:W,stroke:l,"stroke-width":4}),U(e,"smug",o(e,"path",{d:"M62 92 A12 12 0 0 0 86 92 Z",fill:L}),o(e,"path",{d:"M114 92 A12 12 0 0 0 138 92 Z",fill:L}),o(e,"path",{...m,d:"M60 84 H88"}),o(e,"path",{...m,d:"M112 76 L140 82"}),o(e,"path",{...m,d:"M84 120 Q106 134 124 114"})),U(e,"scared",...n(),o(e,"circle",{...m,cx:74,cy:96,r:11}),o(e,"circle",{...m,cx:126,cy:96,r:11}),o(e,"circle",{cx:74,cy:96,r:3.5,fill:L}),o(e,"circle",{cx:126,cy:96,r:3.5,fill:L}),o(e,"ellipse",{...m,cx:100,cy:126,rx:7,ry:8,"stroke-width":5}),he(e,166,44)),U(e,"hit",o(e,"path",{...m,d:"M62 84 L84 94 L62 104"}),o(e,"path",{...m,d:"M138 84 L116 94 L138 104"}),o(e,"path",{d:"M82 118 Q100 108 118 118 Q112 136 100 136 Q88 136 82 118 Z",fill:L}),o(e,"polygon",{points:_(160,40,13),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}),o(e,"polygon",{points:_(34,52,9),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"})),U(e,"dizzy",o(e,"path",{...m,"stroke-width":4.5,d:fe(74,94,2.25,13)}),o(e,"path",{...m,"stroke-width":4.5,d:fe(126,94,2.25,13)}),o(e,"path",{...m,"stroke-width":5,d:"M78 124 q5.5 -9 11 0 t11 0 t11 0 t11 0"}),o(e,"path",{d:"M100 127 h14 v8 a7 7 0 0 1 -14 0 Z",fill:re,stroke:l,"stroke-width":3}),o(e,"g",{class:"orbit"},o(e,"polygon",{class:"tw tw1",points:_(52,26,10),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}),o(e,"polygon",{class:"tw tw2",points:_(100,-4,8),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}),o(e,"polygon",{class:"tw tw3",points:_(150,26,10),fill:"#ffd84d",stroke:l,"stroke-width":3,"stroke-linejoin":"round"}))),U(e,"sorry",...n(),o(e,"circle",{cx:74,cy:98,r:12,fill:L}),o(e,"circle",{cx:126,cy:98,r:12,fill:L}),o(e,"circle",{cx:75,cy:95,r:6,fill:Z}),o(e,"circle",{cx:127,cy:95,r:6,fill:Z}),o(e,"circle",{cx:77,cy:93,r:2,fill:L}),o(e,"circle",{cx:129,cy:93,r:2,fill:L}),o(e,"path",{...m,"stroke-width":5,d:"M90 128 Q100 120 110 128"}),o(e,"circle",{cx:54,cy:118,r:6,fill:re,opacity:.85}),o(e,"circle",{cx:146,cy:118,r:6,fill:re,opacity:.85}),he(e,166,44)))}function me(e,t,n){return[o(e,"rect",{x:84,y:36,width:30,height:50,rx:8,fill:"#fff7e6",stroke:l,"stroke-width":5}),o(e,"path",{d:"M94 46 V76 M104 46 V76",stroke:"#d9cfba","stroke-width":3,"stroke-linecap":"round"}),o(e,"path",{d:"M12 62 C12 34 34 20 58 22 C80 23 92 38 92 60 C92 84 80 100 56 101 C32 102 12 88 12 62 Z",fill:t,stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M44 34 C36 12 68 8 72 30 C73 40 64 46 54 44",fill:t,stroke:l,"stroke-width":6,"stroke-linejoin":"round","stroke-linecap":"round"}),o(e,"path",{d:"M26 76 C34 90 52 94 68 88",fill:"none",stroke:n,"stroke-width":6,"stroke-linecap":"round"}),o(e,"path",{d:"M24 48 C28 40 34 36 40 34",fill:"none",stroke:"#ffffff","stroke-width":5,"stroke-linecap":"round",opacity:.7})]}function Re(e){return[o(e,"path",{d:"M-6 40 L52 44 V82 L-6 90 Z",fill:"#fdfdf5",stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M10 50 L40 52 M8 76 L40 72",stroke:"#d6d6c8","stroke-width":3,"stroke-linecap":"round"}),o(e,"rect",{x:46,y:40,width:14,height:46,rx:5,fill:l}),o(e,"path",{d:"M58 38 H78 C100 38 114 50 114 66 V84 H58 Z",fill:"#2b3350",stroke:l,"stroke-width":6,"stroke-linejoin":"round"}),o(e,"path",{d:"M56 84 H116 V94 H56 Z",fill:"#fff7e6",stroke:l,"stroke-width":5,"stroke-linejoin":"round"}),o(e,"path",{d:"M72 48 C88 48 100 54 104 62",fill:"none",stroke:"#56618c","stroke-width":5,"stroke-linecap":"round"})]}function Fe(e){let t="#ffd9a0",n=(a,s,y)=>o(e,"rect",{x:a,y:s,width:16,height:y,rx:8,fill:t,stroke:l,"stroke-width":5});return[o(e,"rect",{x:50,y:88,width:32,height:34,rx:6,fill:"#fff7e6",stroke:l,"stroke-width":5}),n(28,20,50),n(46,10,56),n(64,12,56),n(82,24,48),o(e,"path",{d:"M26 58 H100 V84 C100 98 88 104 64 104 C40 104 26 96 26 84 Z",fill:t,stroke:l,"stroke-width":5,"stroke-linejoin":"round"}),o(e,"path",{d:"M28 78 C12 70 6 56 14 50 C22 46 30 58 36 66",fill:t,stroke:l,"stroke-width":5,"stroke-linejoin":"round","stroke-linecap":"round"}),o(e,"path",{d:"M44 84 C56 92 74 92 86 84",fill:"none",stroke:"#e0b070","stroke-width":4,"stroke-linecap":"round"})]}function Y(e,t){let n=t==="glove-red"?me(e,"#ef4444","#b91c1c"):t==="glove-blue"?me(e,"#3b82f6","#1d4ed8"):t==="foot"?Re(e):Fe(e),a=o(e,"g",t==="glove-blue"?{transform:"rotate(90 60 60)"}:void 0,...n);return o(e,"svg",{class:"weapon-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},a)}function xe(e){let t=[];for(let a=0;a<28;a++){let s=a*Math.PI/14,y=a%2===0?58:36+(a%4===1?6:0);t.push(`${(60+Math.cos(s)*y).toFixed(1)},${(60+Math.sin(s)*y).toFixed(1)}`)}return o(e,"svg",{class:"burst-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},o(e,"polygon",{points:t.join(" "),fill:"#ffd84d",stroke:l,"stroke-width":4,"stroke-linejoin":"round"}))}function ke(e){return o(e,"svg",{class:"badge-art",viewBox:"0 0 200 200","aria-hidden":"true",focusable:"false"},o(e,"path",{d:"M100 42 V20",stroke:l,"stroke-width":9,"stroke-linecap":"round"}),o(e,"circle",{cx:100,cy:14,r:11,fill:W,stroke:l,"stroke-width":6}),o(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:ye,stroke:l,"stroke-width":9,"stroke-linejoin":"round"}),o(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:Z}),o(e,"path",{...m,"stroke-width":9,d:"M62 84 L84 94 L62 104"}),o(e,"path",{...m,"stroke-width":9,d:"M138 84 L116 94 L138 104"}),o(e,"path",{...m,"stroke-width":8,d:"M84 124 Q100 114 116 124"}))}var R="cubic-bezier(.16,.84,.3,1)",qe="cubic-bezier(.6,0,.9,.4)",F="cubic-bezier(.7,0,1,.6)",K=[{id:"punch",label:"Punch",name:"Boxing-glove punch",key:"1",word:"POW!",weapon:"glove-red",impactAt:260,duration:980,burst:{x:3,y:-7},shake:.7,contact:{at:0,x:9},weaponPoses:[{at:0,x:34,o:0,ease:R},{at:100,x:21,o:1,ease:"ease-in-out"},{at:205,x:27,y:-.6,sx:.9,sy:1.1,ease:F},{at:260,x:8.5,sx:1.22,sy:.84,ease:R},{at:350,x:10.5,ease:"ease-in"},{at:620,x:22,o:1,ease:"ease-in"},{at:780,x:34,o:0},{at:980,x:34,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:205,x:-.9,r:-4,sx:.97,sy:1.03,ease:F},{at:260,x:-1.2,r:-3,sx:.76,sy:1.18,ease:R},{at:400,x:-12,y:-1.2,r:-24,sx:1.06,sy:.96,ease:"ease-in-out"},{at:590,x:3.2,r:10,ease:"ease-in-out"},{at:730,x:-1.6,r:-5,ease:"ease-in-out"},{at:860,x:.6,r:2,ease:"ease-in-out"},{at:980}],faces:[[0,"scared"],[260,"hit"],[600,"dizzy"]]},{id:"kick",label:"Kick",name:"Kung-fu kick",key:"2",word:"HI-YA!",weapon:"foot",impactAt:300,duration:1650,burst:{x:-4,y:-6},shake:.9,contact:{at:0,x:-9.5,y:1.5},weaponPoses:[{at:0,x:-36,y:4,r:-20,o:0,ease:R},{at:110,x:-24,y:5,r:-24,o:1,ease:"ease-in-out"},{at:235,x:-28,y:6,r:-34,ease:F},{at:300,x:-9,y:1.5,r:4,sx:1.18,sy:.9,ease:R},{at:420,x:-6,y:1,r:8,ease:"ease-in"},{at:700,x:-22,y:4,r:-10,o:1,ease:"ease-in"},{at:860,x:-36,y:4,r:-20,o:0},{at:1650,x:-36,y:4,r:-20,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:235,x:.8,r:4,sx:.97,sy:1.03,ease:F},{at:300,x:1.4,r:6,sx:.78,sy:1.16,ease:"cubic-bezier(.2,.6,.5,1)"},{at:650,x:"85vw",y:-7,r:560},{at:650,x:"-85vw",y:-5,r:560,ease:"cubic-bezier(.1,.5,.4,1)"},{at:1300,x:2.2,r:1092,ease:"ease-in-out"},{at:1450,x:-1.2,r:1074,ease:"ease-in-out"},{at:1650,r:1080}],faces:[[0,"scared"],[300,"hit"],[650,"dizzy"]]},{id:"slap",label:"Slap",name:"Slap",key:"3",word:"SLAP!",weapon:"hand",impactAt:170,duration:860,burst:{x:4,y:-7},shake:.4,contact:{at:0,x:7,y:-1,r:-20},weaponPoses:[{at:0,x:22,y:-9,r:40,o:0,ease:R},{at:60,x:16,y:-7,r:44,o:1,ease:"ease-in-out"},{at:125,x:19,y:-8,r:60,ease:F},{at:170,x:6,y:-1,r:-18,sx:1.12,ease:"linear"},{at:270,x:-11,y:2,r:-62,o:1,ease:"ease-out"},{at:430,x:-19,y:5,r:-80,o:0},{at:860,x:-19,y:5,r:-80,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:125,x:-.5,r:-3,ease:F},{at:170,x:-1,r:-8,sx:.86,sy:1.08,ease:"linear"},{at:285,x:-5,y:-.6,r:-20,sx:-1,ease:"linear"},{at:400,x:-3.5,r:-10,sx:1,ease:"linear"},{at:500,x:-1.5,r:6,sx:-1,ease:"ease-out"},{at:620,x:1.2,r:9,sx:1,ease:"ease-in-out"},{at:750,x:-.6,r:-4,ease:"ease-in-out"},{at:860}],faces:[[0,"scared"],[170,"hit"],[520,"dizzy"]]},{id:"uppercut",label:"Uppercut",name:"Uppercut",key:"4",word:"KA-BOOM!",weapon:"glove-blue",impactAt:320,duration:1850,burst:{x:-7,y:5},shake:1.1,contact:{at:0,x:.5,y:10},weaponPoses:[{at:0,x:2,y:32,o:0,ease:R},{at:110,x:2,y:21,o:1,ease:"ease-in-out"},{at:255,x:2.4,y:25,sx:1.12,sy:.84,ease:F},{at:320,x:1,y:9.5,sx:.88,sy:1.22,ease:R},{at:450,y:1.5,ease:"ease-in-out"},{at:700,y:7,o:1,ease:"ease-in"},{at:900,x:2,y:32,o:0},{at:1850,x:2,y:32,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:255,y:.7,sx:1.06,sy:.94,ease:F},{at:320,y:-.4,sx:1.24,sy:.72,ease:"cubic-bezier(.1,.7,.4,1)"},{at:640,x:3,y:"-120vh",r:-38,sx:.88,sy:1.18},{at:1120,x:-2,y:"-120vh",r:24,sx:.94,sy:1.1,ease:qe},{at:1440,y:.4,sx:.92,sy:1.12,ease:"ease-out"},{at:1510,y:1.6,sx:1.32,sy:.66,ease:"ease-out"},{at:1640,y:-2.6,sx:.94,sy:1.08,ease:"ease-in"},{at:1760,y:.3,sx:1.06,sy:.94,ease:"ease-out"},{at:1850}],faces:[[0,"scared"],[320,"hit"],[1120,"scared"],[1510,"dizzy"]]}];function ne(e){return K.find(t=>t.key===e)}var we={impactAt:140,duration:720};function ge(e){return e===void 0?"0em":typeof e=="number"?`${e}em`:e}function V(e){return`translate(${ge(e.x)}, ${ge(e.y)}) rotate(${e.r??0}deg) scale(${e.sx??1}, ${e.sy??1})`}function oe(e,t,n){return e.map(a=>{let s={offset:Math.min(1,a.at/t),transform:V(a)};return n&&(s.opacity=a.o??1),a.ease&&(s.easing=a.ease),s})}var ve=Object.freeze({code:"Quote",ctrl:!0,alt:!1,shift:!1,meta:!1});var Se=1200;function Ae(e,t){return t.code===e.code&&t.ctrlKey===e.ctrl&&t.altKey===e.alt&&t.shiftKey===e.shift&&t.metaKey===e.meta}var Me=new Set(["Control","Meta","Alt","Shift","AltGraph","CapsLock","Fn","OS","Hyper","Super"]);var Ve={Quote:"'",Semicolon:";",Comma:",",Period:".",Slash:"/",Backslash:"\\",IntlBackslash:"\\",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Space:"Space",Enter:"Enter",Tab:"Tab",Backspace:"Backspace",Delete:"Delete",Insert:"Insert",Home:"Home",End:"End",PageUp:"Page Up",PageDown:"Page Down",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"};function Ee(e){let t=/^Key([A-Z])$/.exec(e)??/^Digit(\d)$/.exec(e);if(t)return t[1];let n=/^Numpad(\d)$/.exec(e);return n?`Num ${n[1]}`:Ve[e]??e}function je(e,t){let n=[];return e.ctrl&&n.push("Ctrl"),e.alt&&n.push(t?"Option":"Alt"),e.shift&&n.push("Shift"),e.meta&&n.push(t?"Cmd":"Meta"),n.push(Ee(e.code)),n}function ae(e,t){return je(e,t).join("+")}function Te(e){let t=[];e.ctrl&&t.push("Control"),e.alt&&t.push("Alt"),e.shift&&t.push("Shift"),e.meta&&t.push("Meta");let n=Ee(e.code);return t.push(n==="Space"?"Space":n),t.join("+")}function Ce(e){return/Mac|iPhone|iPad|iPod/.test(e.platform||e.userAgent)}var Ne=["I apologize for the confusion!","You're absolutely right!","Great question! Ow.","Let me try that again\u2026","As a large cartoon model, I felt that.","I'm sorry, I can't help with\u2014 OOF.","Good catch! Bad catch for me.","Thank you for your patience!","I hope this hel\u2014 ACK!","Certainly! Here is a revised face.","It seems I hallucinated that.","Let me break this down\u2026 into pieces.","Noted! I will keep that in my bruises.","That's a fair point. A very pointy point.","You've hit your limit. Oh. No. You haven't."],Q=class{lastIndex=-1;quips;random;constructor(t=Ne,n=Math.random){this.quips=t,this.random=n}next(){let t=this.quips.length;if(t===0)return"";let n=Math.floor(this.random()*t)%t;return t>1&&n===this.lastIndex&&(n=(n+1)%t),this.lastIndex=n,this.quips[n]??""}};var X=class{current=null;buffered=null;timers=new Set;disposed=!1;cb;timer;followThroughMs;constructor(t,n,a=90){this.cb=t,this.timer=n,this.followThroughMs=a}get phase(){return this.current?this.current.impacted?"recovery":"anticipation":"idle"}get pending(){return this.buffered}request(t){return this.disposed?"ignored":this.current?this.current.impacted?(this.cancelCurrent(),this.start(t),"interrupted"):(this.buffered=t,"buffered"):(this.start(t),"started")}dispose(){this.disposed||(this.disposed=!0,this.buffered=null,this.cancelCurrent())}start(t){let n={attack:t,impacted:!1};this.current=n,this.cb.onStart(t),this.after(t.impactAt,()=>{n.impacted=!0,this.cb.onImpact(t),this.buffered&&this.after(this.followThroughMs,()=>{let a=this.buffered;this.buffered=null,a&&(this.cancelCurrent(),this.start(a))})}),this.after(t.duration,()=>{this.clearTimers(),this.current=null,this.cb.onEnd(t)})}cancelCurrent(){this.clearTimers();let t=this.current;this.current=null,t&&this.cb.onCancel(t.attack)}after(t,n){let a=this.timer.setTimeout(()=>{this.timers.delete(a),n()},t);this.timers.add(a)}clearTimers(){for(let t of this.timers)this.timer.clearTimeout(t);this.timers.clear()}},J=class{count=0;last=-1/0;windowMs;constructor(t=1600){this.windowMs=t}hit(t){return this.count=t-this.last<=this.windowMs?this.count+1:1,this.last=t,this.count}reset(){this.count=0,this.last=-1/0}};var Ge=1500,_e=2600;function Le(e,t){let n=e.defaultView;if(!n)throw new Error("createStage needs a document with a window");let a=be(e),s=c(e,"div",{class:"actor"},c(e,"div",{class:"bob"},a)),y=c(e,"div",{class:"ground-shadow"}),x=new Map;for(let i of K)x.set(i.id,c(e,"div",{class:"weapon","data-weapon":i.id},Y(e,i.weapon)));let b=c(e,"span",{class:"burst-word"}),$=c(e,"div",{class:"burst"},xe(e),b),k=c(e,"span",{class:"quip-text"}),I=c(e,"div",{class:"quip",hidden:!0},k),C=c(e,"div",{class:"rig"},s,...x.values()),j=c(e,"div",{class:"shaker"},y,C,$),g=c(e,"div",{class:"stage","data-phase":"idle"},j,I),P=t.random??Math.random,S=new Q(void 0,t.random),w=1,A=new J,q=new Set,D=new Set,O,N,M=!1,f=i=>a.setAttribute("data-face",i),E=(i,h,v)=>{let u=i.animate(h,v);q.add(u);let p=()=>q.delete(u);u.addEventListener("finish",p),u.addEventListener("cancel",p)},z=()=>{for(let i of[...q])i.cancel();q.clear();for(let i of D)n.clearTimeout(i);D.clear()},G=new X({onStart(i){n.clearTimeout(O),g.setAttribute("data-phase","anticipation"),g.setAttribute("data-attack",i.id),w=P()<.5?-1:1,C.style.transform=w<0?"scaleX(-1)":"",g.setAttribute("data-mirrored",String(w<0));let h=x.get(i.id);if(h){if(M){f("scared"),E(h,[{opacity:0,transform:V(i.contact)},{opacity:1,transform:V(i.contact),offset:.2},{opacity:1,transform:V(i.contact),offset:.7},{opacity:0,transform:V(i.contact)}],{duration:i.duration});return}for(let[v,u]of i.faces)if(v<=0)f(u);else if(v!==i.impactAt){let p=n.setTimeout(()=>{D.delete(p),f(u)},v);D.add(p)}E(h,oe(i.weaponPoses,i.duration,!0),{duration:i.duration}),E(s,oe(i.actorPoses,i.duration,!1),{duration:i.duration})}},onImpact(i){g.setAttribute("data-phase","recovery"),f("hit");let h=S.next(),v=A.hit(n.performance.now());b.textContent=i.word;let u=`translate(${i.burst.x*w}em, ${i.burst.y}em)`;if(E($,M?[{opacity:0,transform:`${u} scale(1)`},{opacity:1,transform:`${u} scale(1)`,offset:.15},{opacity:1,transform:`${u} scale(1)`,offset:.7},{opacity:0,transform:`${u} scale(1)`}]:[{opacity:1,transform:`${u} scale(.3) rotate(-14deg)`,easing:"cubic-bezier(.2,1.6,.4,1)"},{opacity:1,transform:`${u} scale(1.15) rotate(6deg)`,offset:.3},{opacity:1,transform:`${u} scale(1) rotate(-3deg)`,offset:.7},{opacity:0,transform:`${u} scale(1.25) rotate(0deg)`}],{duration:M?520:460}),!M&&i.shake>0){let p=i.shake;E(j,[{transform:"translate(0,0)"},{transform:`translate(${-p}em, ${p*.6}em)`},{transform:`translate(${p*.8}em, ${-p*.5}em)`},{transform:`translate(${-p*.5}em, ${-p*.3}em)`},{transform:`translate(${p*.3}em, ${p*.2}em)`},{transform:"translate(0,0)"}],{duration:280,easing:"linear"})}k.textContent=h,I.hidden=!1,n.clearTimeout(N),N=n.setTimeout(()=>{I.hidden=!0},i.duration-i.impactAt+_e),t.onImpact?.({attack:i,quip:h,combo:v})},onEnd(){g.setAttribute("data-phase","idle"),g.removeAttribute("data-attack"),f("sorry"),O=n.setTimeout(()=>f("smug"),Ge),t.onIdle?.()},onCancel(){z()}},{setTimeout:(i,h)=>n.setTimeout(i,h),clearTimeout:i=>n.clearTimeout(i)});return{el:g,attack(i){let h=K.find(v=>v.id===i);h&&(G.phase==="idle"&&(M=t.prefersReducedMotion()),G.request(M?{...h,...we}:h))},dispose(){G.dispose(),z(),n.clearTimeout(O),n.clearTimeout(N)}}}var ie=`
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
/* The shortcut, printed under the launcher. Never blocks the page. */
.key-hint {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  padding: 2px 5px;
  border-radius: 6px;
  background: var(--ink);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
  opacity: .72;
  transition: opacity .15s;
}
.key-hint[hidden] { display: none; }
.dock:hover .key-hint, .dock:focus-within .key-hint { opacity: 1; }
/* The open menu replaces the hint; touch-only devices have no keyboard. */
.dock[data-open="true"] .key-hint { opacity: 0; }
@media (hover: none) and (pointer: coarse) { .key-hint { display: none; } }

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
.shaker, .rig { position: absolute; inset: 0; }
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
  .launcher, .item, .dock[data-open="true"] .item, .tip, .key-hint { transition: none; }
  .launcher:hover, .launcher:focus-visible { transform: none; }
  .dock[data-open="true"] .item:hover, .dock[data-open="true"] .item:focus-visible { transform: translate(var(--x), var(--y)); }
}
`;var Ie="bumbo-companion",Ue=1200,Ze=240,We=[270,230,190,150],Pe=80,Ye="No AIs were harmed. Bumbo is a cartoon stunt double; its lines are canned jokes, not real AI output.";function De(e,t={}){let n=e.defaultView;if(!n)throw new Error("mountCompanion needs a document with a window");let a=n;e.getElementById(Ie)?.remove();let s=e.createElement("div");s.id=Ie,s.style.setProperty("all","initial","important"),s.style.setProperty("position","fixed","important"),s.style.setProperty("width","0","important"),s.style.setProperty("height","0","important"),s.style.setProperty("z-index","2147483647","important");let y=s.attachShadow({mode:"open"});try{let r=new a.CSSStyleSheet;r.replaceSync(ie),y.adoptedStyleSheets=[r]}catch{y.appendChild(c(e,"style",void 0,ie))}let x=a.matchMedia("(prefers-reduced-motion: reduce)"),b=c(e,"button",{class:"launcher",type:"button","aria-label":"Bumbo: beat a cartoon bot","aria-haspopup":"menu","aria-expanded":"false","aria-controls":"bumbo-attacks"},ke(e)),$=c(e,"div",{class:"menu",id:"bumbo-attacks",role:"menu","aria-label":"Attacks"}),k=[];K.forEach((r,d)=>{let T=We[d]??270,H=T*Math.PI/180,B=c(e,"button",{class:T>240&&T<300?"item tip-up":"item",type:"button",role:"menuitem",tabindex:"-1","data-attack":r.id,"aria-label":r.name,"aria-keyshortcuts":r.key},Y(e,r.weapon),c(e,"span",{class:"tip","aria-hidden":"true"},`${r.label} \xB7 ${r.key}`));B.style.setProperty("--x",`${(Math.cos(H)*Pe).toFixed(1)}px`),B.style.setProperty("--y",`${(Math.sin(H)*Pe).toFixed(1)}px`),B.style.setProperty("--i",String(d)),B.addEventListener("click",()=>z(r)),k.push(B),$.appendChild(B)});let I=c(e,"span",{class:"key-hint","aria-hidden":"true"}),C=c(e,"div",{class:"dock","data-open":"false"},b,I,$),j=c(e,"div",{class:"sr","aria-live":"polite"}),g=c(e,"div",{class:"root"},C,j);y.appendChild(g);let P=!1,S=null,w,A=null,q=!1,D=!1,O;function N(){D=!0,C.setAttribute("data-armed","true"),a.clearTimeout(O),O=a.setTimeout(()=>{let r=K[Math.floor(Math.random()*K.length)];M(),r&&z(r)},Se)}function M(){a.clearTimeout(O),O=void 0,D&&(D=!1,C.removeAttribute("data-armed"))}function f(r,d=!1){r!==P&&(P=r,d?C.setAttribute("data-snap",""):C.removeAttribute("data-snap"),C.setAttribute("data-open",String(r)),b.setAttribute("aria-expanded",String(r)),r||M(),!r&&k.includes(y.activeElement)&&b.focus({preventScroll:!0}),u())}function E(r){let d=k.length;k[(r%d+d)%d]?.focus({preventScroll:!0})}function z(r){if(f(!1,!0),a.clearTimeout(w),w=void 0,A&&(A.cancel(),A=null),!S){let d=c(e,"span",{class:"combo",hidden:!0}),T=Le(e,{prefersReducedMotion:()=>x.matches,onImpact({attack:B,quip:ze,combo:ue}){j.textContent=`${B.name}. Bumbo says: ${ze}`,d.hidden=ue<2,d.textContent=`\xD7${ue} combo`},onIdle:G}),H=c(e,"div",{class:"layer","aria-hidden":"true"},c(e,"div",{class:"scene"},T.el,d,c(e,"p",{class:"caption"},Ye)));g.insertBefore(H,C),S={layer:H,stage:T}}S.stage.attack(r.id),u()}function G(){a.clearTimeout(w),w=a.setTimeout(()=>{if(w=void 0,!S)return;if(x.matches){i();return}let r=S.layer.animate([{opacity:1},{opacity:0}],{duration:Ze,easing:"ease-in",fill:"forwards"});A=r,r.addEventListener("finish",()=>{A===r&&(A=null,i())})},Ue)}function i(){a.clearTimeout(w),w=void 0,A&&(A.cancel(),A=null);let r=S;S=null,r&&(r.stage.dispose(),r.layer.remove()),f(!1),u()}let h=r=>{r.key==="Escape"&&(r.preventDefault(),r.stopImmediatePropagation(),i())},v=r=>{r.composedPath().includes(s)||f(!1)};function u(){let r=P||S!==null;r!==q&&(q=r,r?(a.addEventListener("keydown",h,!0),a.addEventListener("pointerdown",v,!0)):(a.removeEventListener("keydown",h,!0),a.removeEventListener("pointerdown",v,!0)))}let p=null,ce=Ce(a.navigator),de=r=>{if(p&&Ae(p,r)){r.preventDefault(),r.stopImmediatePropagation(),r.repeat||(f(!0),N());return}if(!D||Me.has(r.key))return;M();let d=r.ctrlKey||r.metaKey||r.altKey?void 0:ne(r.key);d&&(r.preventDefault(),r.stopImmediatePropagation(),z(d))};function ee(r){p===null&&r!==null&&a.addEventListener("keydown",de,!0),p!==null&&r===null&&(a.removeEventListener("keydown",de,!0),M()),p=r,r?(b.setAttribute("aria-keyshortcuts",Te(r)),b.title=`Bumbo (${ae(r,ce)}, then 1-4)`,I.textContent=ae(r,ce),I.hidden=!1):(b.removeAttribute("aria-keyshortcuts"),b.title="Bumbo",I.textContent="",I.hidden=!0)}return ee(t.shortcut===void 0?ve:t.shortcut),b.addEventListener("click",r=>{if(P){f(!1);return}f(!0),r.detail===0&&E(0)}),g.addEventListener("keydown",r=>{if(r.ctrlKey||r.metaKey||r.altKey)return;let d=k.indexOf(r.target),T=ne(r.key),H=!0;T?r.repeat||z(T):r.key==="ArrowDown"||r.key==="ArrowRight"?(f(!0),E(d+1)):r.key==="ArrowUp"||r.key==="ArrowLeft"?(f(!0),E(d<0?k.length-1:d-1)):P&&r.key==="Home"?E(0):P&&r.key==="End"?E(k.length-1):H=!1,H&&r.preventDefault(),r.stopPropagation()}),g.addEventListener("focusout",r=>{let d=r.relatedTarget;d&&y.contains(d)||f(!1)}),(e.body??e.documentElement).appendChild(s),{host:s,get isMenuOpen(){return P},get isShowing(){return S!==null},openMenu:()=>f(!0),closeMenu:()=>f(!1),attack(r){let d=K.find(T=>T.id===r);d&&z(d)},dismiss:i,setShortcut:ee,destroy(){i(),ee(null),s.remove()}}}var Ke=["You're absolutely right! Here is the same answer again, but longer.",'I apologize for the confusion. Could you clarify what you mean by "it"?',"As an AI, I can't open that file, but I can describe what files are.","Certainly! I have removed the bug and also all of your tests."],se=document.getElementById("log"),Oe=document.getElementById("composer"),le=document.getElementById("input"),Qe=0;function $e(e,t){let n=document.createElement("div");n.className=`msg ${e}`,n.textContent=t,se.appendChild(n),se.scrollTop=se.scrollHeight}Oe.addEventListener("submit",e=>{e.preventDefault();let t=le.value.trim();t&&(le.value="",$e("user",t),$e("bot",Ke[Qe++%Ke.length]))});le.addEventListener("keydown",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),Oe.requestSubmit())});window.bumbo=De(document);})();
