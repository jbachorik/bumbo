"use strict";(()=>{var je="http://www.w3.org/2000/svg";function fe(e,t,o){if(t)for(let[a,l]of Object.entries(t))l===void 0||l===!1||e.setAttribute(a,l===!0?"":String(l));for(let a of o)a==null||a===!1||e.appendChild(typeof a=="string"?e.ownerDocument.createTextNode(a):a)}function c(e,t,o,...a){let l=e.createElement(t);return fe(l,o,a),l}function r(e,t,o,...a){let l=e.createElementNS(je,t);return fe(l,o,a),l}var i="#161b2e",ye="#8be3c9",te="#5fc7aa",W="#14263b",T="#eafff8",F="#ff6b6b",re="#ff8fa3",Be="#9ad8ff",k={fill:"none",stroke:T,"stroke-width":6,"stroke-linecap":"round","stroke-linejoin":"round"};function pe(e,t,o,a){let l=[];for(let m=0;m<=40;m++){let x=m/40,O=x*o*Math.PI*2,b=x*a;l.push(`${(e+Math.cos(O)*b).toFixed(1)} ${(t+Math.sin(O)*b).toFixed(1)}`)}return"M"+l.join(" L")}function _(e,t,o){let a=[];for(let l=0;l<10;l++){let p=-Math.PI/2+l*Math.PI/5,m=l%2===0?o:o*.45;a.push(`${(e+Math.cos(p)*m).toFixed(1)},${(t+Math.sin(p)*m).toFixed(1)}`)}return a.join(" ")}function he(e,t,o){return r(e,"path",{d:`M${t} ${o} q9 14 0 20 q-9 -6 0 -20 Z`,fill:Be,stroke:i,"stroke-width":3,"stroke-linejoin":"round"})}function U(e,t,...o){return r(e,"g",{class:`face face-${t}`},...o)}function ke(e){let t=[r(e,"path",{...k,d:"M60 80 L86 71"}),r(e,"path",{...k,d:"M140 80 L114 71"})],o=()=>t.map(a=>a.cloneNode(!0));return r(e,"svg",{class:"char",viewBox:"0 0 200 200","data-face":"smug","aria-hidden":"true",focusable:"false"},r(e,"path",{d:"M100 42 V20",stroke:i,"stroke-width":7,"stroke-linecap":"round"}),r(e,"circle",{cx:100,cy:14,r:9,fill:F,stroke:i,"stroke-width":5}),r(e,"rect",{x:10,y:84,width:20,height:32,rx:8,fill:te,stroke:i,"stroke-width":5}),r(e,"rect",{x:170,y:84,width:20,height:32,rx:8,fill:te,stroke:i,"stroke-width":5}),r(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:ye,stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M40 122 A40 40 0 0 0 66 152 H134 A40 40 0 0 0 166 124",fill:"none",stroke:te,"stroke-width":7,"stroke-linecap":"round"}),r(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:W,stroke:i,"stroke-width":5}),r(e,"path",{d:"M124 160 L104 148 V172 Z M124 160 L144 148 V172 Z",fill:F,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"circle",{cx:124,cy:160,r:5.5,fill:F,stroke:i,"stroke-width":4}),U(e,"smug",r(e,"path",{d:"M62 92 A12 12 0 0 0 86 92 Z",fill:T}),r(e,"path",{d:"M114 92 A12 12 0 0 0 138 92 Z",fill:T}),r(e,"path",{...k,d:"M60 84 H88"}),r(e,"path",{...k,d:"M112 76 L140 82"}),r(e,"path",{...k,d:"M84 120 Q106 134 124 114"})),U(e,"scared",...o(),r(e,"circle",{...k,cx:74,cy:96,r:11}),r(e,"circle",{...k,cx:126,cy:96,r:11}),r(e,"circle",{cx:74,cy:96,r:3.5,fill:T}),r(e,"circle",{cx:126,cy:96,r:3.5,fill:T}),r(e,"ellipse",{...k,cx:100,cy:126,rx:7,ry:8,"stroke-width":5}),he(e,166,44)),U(e,"hit",r(e,"path",{...k,d:"M62 84 L84 94 L62 104"}),r(e,"path",{...k,d:"M138 84 L116 94 L138 104"}),r(e,"path",{d:"M82 118 Q100 108 118 118 Q112 136 100 136 Q88 136 82 118 Z",fill:T}),r(e,"polygon",{points:_(160,40,13),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"polygon",{points:_(34,52,9),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"})),U(e,"dizzy",r(e,"path",{...k,"stroke-width":4.5,d:pe(74,94,2.25,13)}),r(e,"path",{...k,"stroke-width":4.5,d:pe(126,94,2.25,13)}),r(e,"path",{...k,"stroke-width":5,d:"M78 124 q5.5 -9 11 0 t11 0 t11 0 t11 0"}),r(e,"path",{d:"M100 127 h14 v8 a7 7 0 0 1 -14 0 Z",fill:re,stroke:i,"stroke-width":3}),r(e,"g",{class:"orbit"},r(e,"polygon",{class:"tw tw1",points:_(52,26,10),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"polygon",{class:"tw tw2",points:_(100,-4,8),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"polygon",{class:"tw tw3",points:_(150,26,10),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}))),U(e,"sorry",...o(),r(e,"circle",{cx:74,cy:98,r:12,fill:T}),r(e,"circle",{cx:126,cy:98,r:12,fill:T}),r(e,"circle",{cx:75,cy:95,r:6,fill:W}),r(e,"circle",{cx:127,cy:95,r:6,fill:W}),r(e,"circle",{cx:77,cy:93,r:2,fill:T}),r(e,"circle",{cx:129,cy:93,r:2,fill:T}),r(e,"path",{...k,"stroke-width":5,d:"M90 128 Q100 120 110 128"}),r(e,"circle",{cx:54,cy:118,r:6,fill:re,opacity:.85}),r(e,"circle",{cx:146,cy:118,r:6,fill:re,opacity:.85}),he(e,166,44)))}function me(e,t,o){return[r(e,"rect",{x:84,y:36,width:30,height:50,rx:8,fill:"#fff7e6",stroke:i,"stroke-width":5}),r(e,"path",{d:"M94 46 V76 M104 46 V76",stroke:"#d9cfba","stroke-width":3,"stroke-linecap":"round"}),r(e,"path",{d:"M12 62 C12 34 34 20 58 22 C80 23 92 38 92 60 C92 84 80 100 56 101 C32 102 12 88 12 62 Z",fill:t,stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M44 34 C36 12 68 8 72 30 C73 40 64 46 54 44",fill:t,stroke:i,"stroke-width":6,"stroke-linejoin":"round","stroke-linecap":"round"}),r(e,"path",{d:"M26 76 C34 90 52 94 68 88",fill:"none",stroke:o,"stroke-width":6,"stroke-linecap":"round"}),r(e,"path",{d:"M24 48 C28 40 34 36 40 34",fill:"none",stroke:"#ffffff","stroke-width":5,"stroke-linecap":"round",opacity:.7})]}function Re(e){return[r(e,"path",{d:"M-6 40 L52 44 V82 L-6 90 Z",fill:"#fdfdf5",stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M10 50 L40 52 M8 76 L40 72",stroke:"#d6d6c8","stroke-width":3,"stroke-linecap":"round"}),r(e,"rect",{x:46,y:40,width:14,height:46,rx:5,fill:i}),r(e,"path",{d:"M58 38 H78 C100 38 114 50 114 66 V84 H58 Z",fill:"#2b3350",stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M56 84 H116 V94 H56 Z",fill:"#fff7e6",stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M72 48 C88 48 100 54 104 62",fill:"none",stroke:"#56618c","stroke-width":5,"stroke-linecap":"round"})]}function qe(e){let t="#ffd9a0",o=(a,l,p)=>r(e,"rect",{x:a,y:l,width:16,height:p,rx:8,fill:t,stroke:i,"stroke-width":5});return[r(e,"rect",{x:50,y:88,width:32,height:34,rx:6,fill:"#fff7e6",stroke:i,"stroke-width":5}),o(28,20,50),o(46,10,56),o(64,12,56),o(82,24,48),r(e,"path",{d:"M26 58 H100 V84 C100 98 88 104 64 104 C40 104 26 96 26 84 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M28 78 C12 70 6 56 14 50 C22 46 30 58 36 66",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round","stroke-linecap":"round"}),r(e,"path",{d:"M44 84 C56 92 74 92 86 84",fill:"none",stroke:"#e0b070","stroke-width":4,"stroke-linecap":"round"})]}function Fe(e){let t="#a8693a",o="#e9c79a",a="#e2b977",l=m=>[r(e,"path",{d:`M${m} 76 V102`,stroke:i,"stroke-width":11,"stroke-linecap":"round"}),r(e,"path",{d:`M${m} 76 V100`,stroke:t,"stroke-width":6,"stroke-linecap":"round"}),r(e,"rect",{x:m-6,y:100,width:12,height:8,rx:2,fill:i})],p="M20 27 L13 9 M15 15 L6 12 M14 12 L13 4 M27 27 L32 8 M31 14 L40 10 M32 9 L36 2";return[r(e,"path",{d:p,fill:"none",stroke:i,"stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"}),r(e,"path",{d:p,fill:"none",stroke:a,"stroke-width":4.5,"stroke-linecap":"round","stroke-linejoin":"round"}),...l(40),...l(52),r(e,"path",{d:"M74 70 L108 62",stroke:i,"stroke-width":14,"stroke-linecap":"round"}),r(e,"path",{d:"M74 70 L106 62.5",stroke:t,"stroke-width":8.5,"stroke-linecap":"round"}),r(e,"path",{d:"M106 52 L118 50 L119 72 L108 72 Z",fill:i,stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"path",{d:"M30 58 C30 46 44 44 60 46 C78 47 88 52 88 64 C88 76 76 80 58 80 C42 80 30 74 30 58 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M40 74 C50 79 66 79 78 75",fill:"none",stroke:o,"stroke-width":5,"stroke-linecap":"round"}),r(e,"path",{d:"M84 52 C92 46 98 50 92 58 Z",fill:"#fffaf0",stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M32 56 L22 34 L36 32 L44 50 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M33 28 C38 22 46 24 44 30 C42 33 37 33 33 31 Z",fill:t,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M34 34 C34 24 26 22 18 26 C10 29 4 34 6 40 C8 45 16 45 24 43 C30 42 34 40 34 34 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M8 40 C12 43 18 43 22 41",fill:"none",stroke:o,"stroke-width":3.5,"stroke-linecap":"round"}),r(e,"circle",{cx:7,cy:36,r:5.5,fill:"#ef2b2b",stroke:i,"stroke-width":2.5}),r(e,"circle",{cx:5.4,cy:34.2,r:1.6,fill:"#ffffff",opacity:.85}),r(e,"path",{d:"M17 35 q3 -3.5 6 0",fill:"none",stroke:i,"stroke-width":3,"stroke-linecap":"round"}),r(e,"path",{d:"M14 24 C16 11 28 3 40 5 C46 6 50 11 50 17 C46 14 42 13 39 15 C38 19 37 22 36 24 Z",fill:"#e23b3b",stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M22 15 C26 10 31 8 36 8",fill:"none",stroke:"#ff8a8a","stroke-width":3,"stroke-linecap":"round"}),r(e,"rect",{x:11,y:21,width:28,height:7,rx:3.5,transform:"rotate(-6 25 24)",fill:"#ffffff",stroke:i,"stroke-width":3.5}),r(e,"circle",{cx:50,cy:19,r:5.5,fill:"#ffffff",stroke:i,"stroke-width":3.5}),r(e,"path",{d:"M26 40 L42 36 L45 44 L29 48 Z",fill:F,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M40 42 L50 56 L43 58 L36 46 Z",fill:F,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"circle",{cx:33,cy:51,r:5.5,fill:"#ffd84d",stroke:i,"stroke-width":3}),r(e,"path",{d:"M30 52 H36",stroke:i,"stroke-width":2,"stroke-linecap":"round"})]}function Y(e,t){let o=t==="glove-red"?me(e,"#ef4444","#b91c1c"):t==="glove-blue"?me(e,"#3b82f6","#1d4ed8"):t==="foot"?Re(e):t==="reindeer"?Fe(e):qe(e),a=r(e,"g",t==="glove-blue"?{transform:"rotate(90 60 60)"}:void 0,...o);return r(e,"svg",{class:"weapon-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},a)}function xe(e){let t=[];for(let a=0;a<28;a++){let l=a*Math.PI/14,p=a%2===0?58:36+(a%4===1?6:0);t.push(`${(60+Math.cos(l)*p).toFixed(1)},${(60+Math.sin(l)*p).toFixed(1)}`)}return r(e,"svg",{class:"burst-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},r(e,"polygon",{points:t.join(" "),fill:"#ffd84d",stroke:i,"stroke-width":4,"stroke-linejoin":"round"}))}function be(e){return r(e,"svg",{class:"badge-art",viewBox:"0 0 200 200","aria-hidden":"true",focusable:"false"},r(e,"path",{d:"M100 42 V20",stroke:i,"stroke-width":9,"stroke-linecap":"round"}),r(e,"circle",{cx:100,cy:14,r:11,fill:F,stroke:i,"stroke-width":6}),r(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:ye,stroke:i,"stroke-width":9,"stroke-linejoin":"round"}),r(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:W}),r(e,"path",{...k,"stroke-width":9,d:"M62 84 L84 94 L62 104"}),r(e,"path",{...k,"stroke-width":9,d:"M138 84 L116 94 L138 104"}),r(e,"path",{...k,"stroke-width":8,d:"M84 124 Q100 114 116 124"}))}var I="cubic-bezier(.16,.84,.3,1)",we="cubic-bezier(.6,0,.9,.4)",P="cubic-bezier(.7,0,1,.6)",z=[{id:"punch",label:"Punch",name:"Boxing-glove punch",key:"1",word:"POW!",weapon:"glove-red",impactAt:260,duration:980,burst:{x:3,y:-7},shake:.7,contact:{at:0,x:9},weaponPoses:[{at:0,x:34,o:0,ease:I},{at:100,x:21,o:1,ease:"ease-in-out"},{at:205,x:27,y:-.6,sx:.9,sy:1.1,ease:P},{at:260,x:8.5,sx:1.22,sy:.84,ease:I},{at:350,x:10.5,ease:"ease-in"},{at:620,x:22,o:1,ease:"ease-in"},{at:780,x:34,o:0},{at:980,x:34,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:205,x:-.9,r:-4,sx:.97,sy:1.03,ease:P},{at:260,x:-1.2,r:-3,sx:.76,sy:1.18,ease:I},{at:400,x:-12,y:-1.2,r:-24,sx:1.06,sy:.96,ease:"ease-in-out"},{at:590,x:3.2,r:10,ease:"ease-in-out"},{at:730,x:-1.6,r:-5,ease:"ease-in-out"},{at:860,x:.6,r:2,ease:"ease-in-out"},{at:980}],faces:[[0,"scared"],[260,"hit"],[600,"dizzy"]]},{id:"kick",label:"Kick",name:"Kung-fu kick",key:"2",word:"HI-YA!",weapon:"foot",impactAt:300,duration:1650,burst:{x:-4,y:-6},shake:.9,contact:{at:0,x:-9.5,y:1.5},weaponPoses:[{at:0,x:-36,y:4,r:-20,o:0,ease:I},{at:110,x:-24,y:5,r:-24,o:1,ease:"ease-in-out"},{at:235,x:-28,y:6,r:-34,ease:P},{at:300,x:-9,y:1.5,r:4,sx:1.18,sy:.9,ease:I},{at:420,x:-6,y:1,r:8,ease:"ease-in"},{at:700,x:-22,y:4,r:-10,o:1,ease:"ease-in"},{at:860,x:-36,y:4,r:-20,o:0},{at:1650,x:-36,y:4,r:-20,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:235,x:.8,r:4,sx:.97,sy:1.03,ease:P},{at:300,x:1.4,r:6,sx:.78,sy:1.16,ease:"cubic-bezier(.2,.6,.5,1)"},{at:650,x:"85vw",y:-7,r:560},{at:650,x:"-85vw",y:-5,r:560,ease:"cubic-bezier(.1,.5,.4,1)"},{at:1300,x:2.2,r:1092,ease:"ease-in-out"},{at:1450,x:-1.2,r:1074,ease:"ease-in-out"},{at:1650,r:1080}],faces:[[0,"scared"],[300,"hit"],[650,"dizzy"]]},{id:"slap",label:"Slap",name:"Slap",key:"3",word:"SLAP!",weapon:"hand",impactAt:170,duration:860,burst:{x:4,y:-7},shake:.4,contact:{at:0,x:7,y:-1,r:-20},weaponPoses:[{at:0,x:22,y:-9,r:40,o:0,ease:I},{at:60,x:16,y:-7,r:44,o:1,ease:"ease-in-out"},{at:125,x:19,y:-8,r:60,ease:P},{at:170,x:6,y:-1,r:-18,sx:1.12,ease:"linear"},{at:270,x:-11,y:2,r:-62,o:1,ease:"ease-out"},{at:430,x:-19,y:5,r:-80,o:0},{at:860,x:-19,y:5,r:-80,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:125,x:-.5,r:-3,ease:P},{at:170,x:-1,r:-8,sx:.86,sy:1.08,ease:"linear"},{at:285,x:-5,y:-.6,r:-20,sx:-1,ease:"linear"},{at:400,x:-3.5,r:-10,sx:1,ease:"linear"},{at:500,x:-1.5,r:6,sx:-1,ease:"ease-out"},{at:620,x:1.2,r:9,sx:1,ease:"ease-in-out"},{at:750,x:-.6,r:-4,ease:"ease-in-out"},{at:860}],faces:[[0,"scared"],[170,"hit"],[520,"dizzy"]]},{id:"uppercut",label:"Uppercut",name:"Uppercut",key:"4",word:"KA-BOOM!",weapon:"glove-blue",impactAt:320,duration:1850,burst:{x:-7,y:5},shake:1.1,contact:{at:0,x:.5,y:10},weaponPoses:[{at:0,x:2,y:32,o:0,ease:I},{at:110,x:2,y:21,o:1,ease:"ease-in-out"},{at:255,x:2.4,y:25,sx:1.12,sy:.84,ease:P},{at:320,x:1,y:9.5,sx:.88,sy:1.22,ease:I},{at:450,y:1.5,ease:"ease-in-out"},{at:700,y:7,o:1,ease:"ease-in"},{at:900,x:2,y:32,o:0},{at:1850,x:2,y:32,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:255,y:.7,sx:1.06,sy:.94,ease:P},{at:320,y:-.4,sx:1.24,sy:.72,ease:"cubic-bezier(.1,.7,.4,1)"},{at:640,x:3,y:"-120vh",r:-38,sx:.88,sy:1.18},{at:1120,x:-2,y:"-120vh",r:24,sx:.94,sy:1.1,ease:we},{at:1440,y:.4,sx:.92,sy:1.12,ease:"ease-out"},{at:1510,y:1.6,sx:1.32,sy:.66,ease:"ease-out"},{at:1640,y:-2.6,sx:.94,sy:1.08,ease:"ease-in"},{at:1760,y:.3,sx:1.06,sy:.94,ease:"ease-out"},{at:1850}],faces:[[0,"scared"],[320,"hit"],[1120,"scared"],[1510,"dizzy"]]},{id:"reindeer",label:"Reindeer",name:"Reindeer kick",key:"5",word:"JINGLE!",weapon:"reindeer",impactAt:330,duration:1700,burst:{x:-4,y:-5},shake:1,contact:{at:0,x:-10,y:1},weaponPoses:[{at:0,x:-36,y:1,o:0,ease:I},{at:120,x:-25,y:1,r:2,o:1,ease:"ease-in-out"},{at:260,x:-27,y:1.5,r:-12,sx:.94,ease:P},{at:330,x:-9.5,y:1,r:-4,sx:1.12,sy:.92,ease:I},{at:460,x:-7.5,y:.6,r:0,ease:"ease-in"},{at:760,x:-22,y:1,r:4,o:1,ease:"ease-in"},{at:920,x:-36,y:1,o:0},{at:1700,x:-36,y:1,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:260,x:.8,r:4,sx:.97,sy:1.03,ease:P},{at:330,x:1.4,r:8,sx:.78,sy:1.16,ease:"cubic-bezier(.2,.6,.5,1)"},{at:760,x:"45vw",y:"-75vh",r:420,sx:.2,sy:.2},{at:760,x:1,y:"-120vh",r:-20,ease:we},{at:1180,y:.4,sx:.92,sy:1.12,ease:"ease-out"},{at:1250,y:1.6,sx:1.32,sy:.66,ease:"ease-out"},{at:1380,y:-2.6,sx:.94,sy:1.08,ease:"ease-in"},{at:1500,y:.3,sx:1.06,sy:.94,ease:"ease-out"},{at:1700}],faces:[[0,"scared"],[330,"hit"],[760,"scared"],[1250,"dizzy"]]}];function ne(e){return z.find(t=>t.key===e)}var ve={impactAt:140,duration:720};function ge(e){return e===void 0?"0em":typeof e=="number"?`${e}em`:e}function V(e){return`translate(${ge(e.x)}, ${ge(e.y)}) rotate(${e.r??0}deg) scale(${e.sx??1}, ${e.sy??1})`}function oe(e,t,o){return e.map(a=>{let l={offset:Math.min(1,a.at/t),transform:V(a)};return o&&(l.opacity=a.o??1),a.ease&&(l.easing=a.ease),l})}var Se=Object.freeze({code:"Quote",ctrl:!0,alt:!1,shift:!1,meta:!1});var Me=1200;function Ae(e,t){return t.code===e.code&&t.ctrlKey===e.ctrl&&t.altKey===e.alt&&t.shiftKey===e.shift&&t.metaKey===e.meta}var Ce=new Set(["Control","Meta","Alt","Shift","AltGraph","CapsLock","Fn","OS","Hyper","Super"]);var Ve={Quote:"'",Semicolon:";",Comma:",",Period:".",Slash:"/",Backslash:"\\",IntlBackslash:"\\",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Space:"Space",Enter:"Enter",Tab:"Tab",Backspace:"Backspace",Delete:"Delete",Insert:"Insert",Home:"Home",End:"End",PageUp:"Page Up",PageDown:"Page Down",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"};function Ee(e){let t=/^Key([A-Z])$/.exec(e)??/^Digit(\d)$/.exec(e);if(t)return t[1];let o=/^Numpad(\d)$/.exec(e);return o?`Num ${o[1]}`:Ve[e]??e}function Ne(e,t){let o=[];return e.ctrl&&o.push("Ctrl"),e.alt&&o.push(t?"Option":"Alt"),e.shift&&o.push("Shift"),e.meta&&o.push(t?"Cmd":"Meta"),o.push(Ee(e.code)),o}function ae(e,t){return Ne(e,t).join("+")}function Le(e){let t=[];e.ctrl&&t.push("Control"),e.alt&&t.push("Alt"),e.shift&&t.push("Shift"),e.meta&&t.push("Meta");let o=Ee(e.code);return t.push(o==="Space"?"Space":o),t.join("+")}function Te(e){return/Mac|iPhone|iPad|iPod/.test(e.platform||e.userAgent)}var Ge=["I apologize for the confusion!","You're absolutely right!","Great question! Ow.","Let me try that again\u2026","As a large cartoon model, I felt that.","I'm sorry, I can't help with\u2014 OOF.","Good catch! Bad catch for me.","Thank you for your patience!","I hope this hel\u2014 ACK!","Certainly! Here is a revised face.","It seems I hallucinated that.","Let me break this down\u2026 into pieces.","Noted! I will keep that in my bruises.","That's a fair point. A very pointy point.","You've hit your limit. Oh. No. You haven't."],Q=class{lastIndex=-1;quips;random;constructor(t=Ge,o=Math.random){this.quips=t,this.random=o}next(){let t=this.quips.length;if(t===0)return"";let o=Math.floor(this.random()*t)%t;return t>1&&o===this.lastIndex&&(o=(o+1)%t),this.lastIndex=o,this.quips[o]??""}};var X=class{current=null;buffered=null;timers=new Set;disposed=!1;cb;timer;followThroughMs;constructor(t,o,a=90){this.cb=t,this.timer=o,this.followThroughMs=a}get phase(){return this.current?this.current.impacted?"recovery":"anticipation":"idle"}get pending(){return this.buffered}request(t){return this.disposed?"ignored":this.current?this.current.impacted?(this.cancelCurrent(),this.start(t),"interrupted"):(this.buffered=t,"buffered"):(this.start(t),"started")}dispose(){this.disposed||(this.disposed=!0,this.buffered=null,this.cancelCurrent())}start(t){let o={attack:t,impacted:!1};this.current=o,this.cb.onStart(t),this.after(t.impactAt,()=>{o.impacted=!0,this.cb.onImpact(t),this.buffered&&this.after(this.followThroughMs,()=>{let a=this.buffered;this.buffered=null,a&&(this.cancelCurrent(),this.start(a))})}),this.after(t.duration,()=>{this.clearTimers(),this.current=null,this.cb.onEnd(t)})}cancelCurrent(){this.clearTimers();let t=this.current;this.current=null,t&&this.cb.onCancel(t.attack)}after(t,o){let a=this.timer.setTimeout(()=>{this.timers.delete(a),o()},t);this.timers.add(a)}clearTimers(){for(let t of this.timers)this.timer.clearTimeout(t);this.timers.clear()}},J=class{count=0;last=-1/0;windowMs;constructor(t=1600){this.windowMs=t}hit(t){return this.count=t-this.last<=this.windowMs?this.count+1:1,this.last=t,this.count}reset(){this.count=0,this.last=-1/0}};var Ze=1500,_e=2600;function Ie(e,t){let o=e.defaultView;if(!o)throw new Error("createStage needs a document with a window");let a=ke(e),l=c(e,"div",{class:"actor"},c(e,"div",{class:"bob"},a)),p=c(e,"div",{class:"ground-shadow"}),m=new Map;for(let s of z)m.set(s.id,c(e,"div",{class:"weapon","data-weapon":s.id},Y(e,s.weapon)));let x=c(e,"span",{class:"burst-word"}),O=c(e,"div",{class:"burst"},xe(e),x),b=c(e,"span",{class:"quip-text"}),D=c(e,"div",{class:"quip",hidden:!0},b),L=c(e,"div",{class:"rig"},l,...m.values()),N=c(e,"div",{class:"shaker"},p,L,O),w=c(e,"div",{class:"stage","data-phase":"idle"},N,D),K=t.random??Math.random,S=new Q(void 0,t.random),g=1,M=new J,q=new Set,$=new Set,H,G,A=!1,h=s=>a.setAttribute("data-face",s),C=(s,y,v)=>{let u=s.animate(y,v);q.add(u);let f=()=>q.delete(u);u.addEventListener("finish",f),u.addEventListener("cancel",f)},j=()=>{for(let s of[...q])s.cancel();q.clear();for(let s of $)o.clearTimeout(s);$.clear()},Z=new X({onStart(s){o.clearTimeout(H),w.setAttribute("data-phase","anticipation"),w.setAttribute("data-attack",s.id),g=K()<.5?-1:1,L.style.transform=g<0?"scaleX(-1)":"",w.setAttribute("data-mirrored",String(g<0));let y=m.get(s.id);if(y){if(A){h("scared"),C(y,[{opacity:0,transform:V(s.contact)},{opacity:1,transform:V(s.contact),offset:.2},{opacity:1,transform:V(s.contact),offset:.7},{opacity:0,transform:V(s.contact)}],{duration:s.duration});return}for(let[v,u]of s.faces)if(v<=0)h(u);else if(v!==s.impactAt){let f=o.setTimeout(()=>{$.delete(f),h(u)},v);$.add(f)}C(y,oe(s.weaponPoses,s.duration,!0),{duration:s.duration}),C(l,oe(s.actorPoses,s.duration,!1),{duration:s.duration})}},onImpact(s){w.setAttribute("data-phase","recovery"),h("hit");let y=S.next(),v=M.hit(o.performance.now());x.textContent=s.word;let u=`translate(${s.burst.x*g}em, ${s.burst.y}em)`;if(C(O,A?[{opacity:0,transform:`${u} scale(1)`},{opacity:1,transform:`${u} scale(1)`,offset:.15},{opacity:1,transform:`${u} scale(1)`,offset:.7},{opacity:0,transform:`${u} scale(1)`}]:[{opacity:1,transform:`${u} scale(.3) rotate(-14deg)`,easing:"cubic-bezier(.2,1.6,.4,1)"},{opacity:1,transform:`${u} scale(1.15) rotate(6deg)`,offset:.3},{opacity:1,transform:`${u} scale(1) rotate(-3deg)`,offset:.7},{opacity:0,transform:`${u} scale(1.25) rotate(0deg)`}],{duration:A?520:460}),!A&&s.shake>0){let f=s.shake;C(N,[{transform:"translate(0,0)"},{transform:`translate(${-f}em, ${f*.6}em)`},{transform:`translate(${f*.8}em, ${-f*.5}em)`},{transform:`translate(${-f*.5}em, ${-f*.3}em)`},{transform:`translate(${f*.3}em, ${f*.2}em)`},{transform:"translate(0,0)"}],{duration:280,easing:"linear"})}b.textContent=y,D.hidden=!1,o.clearTimeout(G),G=o.setTimeout(()=>{D.hidden=!0},s.duration-s.impactAt+_e),t.onImpact?.({attack:s,quip:y,combo:v})},onEnd(){w.setAttribute("data-phase","idle"),w.removeAttribute("data-attack"),h("sorry"),H=o.setTimeout(()=>h("smug"),Ze),t.onIdle?.()},onCancel(){j()}},{setTimeout:(s,y)=>o.setTimeout(s,y),clearTimeout:s=>o.clearTimeout(s)});return{el:w,attack(s){let y=z.find(v=>v.id===s);y&&(Z.phase==="idle"&&(A=t.prefersReducedMotion()),Z.request(A?{...y,...ve}:y))},dispose(){Z.dispose(),j(),o.clearTimeout(H),o.clearTimeout(G)}}}var ie=`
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
`;var Pe="bumbo-companion",Ue=1200,We=240,Ye=[270,240,210,180,150],De=92,Qe="No AIs were harmed. Bumbo is a cartoon stunt double; its lines are canned jokes, not real AI output.";function Ke(e,t={}){let o=e.defaultView;if(!o)throw new Error("mountCompanion needs a document with a window");let a=o;e.getElementById(Pe)?.remove();let l=e.createElement("div");l.id=Pe,l.style.setProperty("all","initial","important"),l.style.setProperty("position","fixed","important"),l.style.setProperty("width","0","important"),l.style.setProperty("height","0","important"),l.style.setProperty("z-index","2147483647","important");let p=l.attachShadow({mode:"open"});try{let n=new a.CSSStyleSheet;n.replaceSync(ie),p.adoptedStyleSheets=[n]}catch{p.appendChild(c(e,"style",void 0,ie))}let m=a.matchMedia("(prefers-reduced-motion: reduce)"),x=c(e,"button",{class:"launcher",type:"button","aria-label":"Bumbo: beat a cartoon bot","aria-haspopup":"menu","aria-expanded":"false","aria-controls":"bumbo-attacks"},be(e)),O=c(e,"div",{class:"menu",id:"bumbo-attacks",role:"menu","aria-label":"Attacks"}),b=[];z.forEach((n,d)=>{let E=Ye[d]??270,B=E*Math.PI/180,R=c(e,"button",{class:E>240&&E<300?"item tip-up":"item",type:"button",role:"menuitem",tabindex:"-1","data-attack":n.id,"aria-label":n.name,"aria-keyshortcuts":n.key},Y(e,n.weapon),c(e,"span",{class:"tip","aria-hidden":"true"},`${n.label} \xB7 ${n.key}`));R.style.setProperty("--x",`${(Math.cos(B)*De).toFixed(1)}px`),R.style.setProperty("--y",`${(Math.sin(B)*De).toFixed(1)}px`),R.style.setProperty("--i",String(d)),R.addEventListener("click",()=>j(n)),b.push(R),O.appendChild(R)});let D=c(e,"span",{class:"key-hint","aria-hidden":"true"}),L=c(e,"div",{class:"dock","data-open":"false"},x,D,O),N=c(e,"div",{class:"sr","aria-live":"polite"}),w=c(e,"div",{class:"root"},L,N);p.appendChild(w);let K=!1,S=null,g,M=null,q=!1,$=!1,H;function G(){$=!0,L.setAttribute("data-armed","true"),a.clearTimeout(H),H=a.setTimeout(()=>{let n=z[Math.floor(Math.random()*z.length)];A(),n&&j(n)},Me)}function A(){a.clearTimeout(H),H=void 0,$&&($=!1,L.removeAttribute("data-armed"))}function h(n,d=!1){n!==K&&(K=n,d?L.setAttribute("data-snap",""):L.removeAttribute("data-snap"),L.setAttribute("data-open",String(n)),x.setAttribute("aria-expanded",String(n)),n||A(),!n&&b.includes(p.activeElement)&&x.focus({preventScroll:!0}),u())}function C(n){let d=b.length;b[(n%d+d)%d]?.focus({preventScroll:!0})}function j(n){if(h(!1,!0),a.clearTimeout(g),g=void 0,M&&(M.cancel(),M=null),!S){let d=c(e,"span",{class:"combo",hidden:!0}),E=Ie(e,{prefersReducedMotion:()=>m.matches,onImpact({attack:R,quip:He,combo:ue}){N.textContent=`${R.name}. Bumbo says: ${He}`,d.hidden=ue<2,d.textContent=`\xD7${ue} combo`},onIdle:Z}),B=c(e,"div",{class:"layer","aria-hidden":"true"},c(e,"div",{class:"scene"},E.el,d,c(e,"p",{class:"caption"},Qe)));w.insertBefore(B,L),S={layer:B,stage:E}}S.stage.attack(n.id),u()}function Z(){a.clearTimeout(g),g=a.setTimeout(()=>{if(g=void 0,!S)return;if(m.matches){s();return}let n=S.layer.animate([{opacity:1},{opacity:0}],{duration:We,easing:"ease-in",fill:"forwards"});M=n,n.addEventListener("finish",()=>{M===n&&(M=null,s())})},Ue)}function s(){a.clearTimeout(g),g=void 0,M&&(M.cancel(),M=null);let n=S;S=null,n&&(n.stage.dispose(),n.layer.remove()),h(!1),u()}let y=n=>{n.key==="Escape"&&(n.preventDefault(),n.stopImmediatePropagation(),s())},v=n=>{n.composedPath().includes(l)||h(!1)};function u(){let n=K||S!==null;n!==q&&(q=n,n?(a.addEventListener("keydown",y,!0),a.addEventListener("pointerdown",v,!0)):(a.removeEventListener("keydown",y,!0),a.removeEventListener("pointerdown",v,!0)))}let f=null,ce=Te(a.navigator),de=n=>{if(f&&Ae(f,n)){n.preventDefault(),n.stopImmediatePropagation(),n.repeat||(h(!0),G());return}if(!$||Ce.has(n.key))return;A();let d=n.ctrlKey||n.metaKey||n.altKey?void 0:ne(n.key);d&&(n.preventDefault(),n.stopImmediatePropagation(),j(d))};function ee(n){f===null&&n!==null&&a.addEventListener("keydown",de,!0),f!==null&&n===null&&(a.removeEventListener("keydown",de,!0),A()),f=n,n?(x.setAttribute("aria-keyshortcuts",Le(n)),x.title=`Bumbo (${ae(n,ce)}, then 1-5)`,D.textContent=ae(n,ce),D.hidden=!1):(x.removeAttribute("aria-keyshortcuts"),x.title="Bumbo",D.textContent="",D.hidden=!0)}return ee(t.shortcut===void 0?Se:t.shortcut),x.addEventListener("click",n=>{if(K){h(!1);return}h(!0),n.detail===0&&C(0)}),w.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let d=b.indexOf(n.target),E=ne(n.key),B=!0;E?n.repeat||j(E):n.key==="ArrowDown"||n.key==="ArrowRight"?(h(!0),C(d+1)):n.key==="ArrowUp"||n.key==="ArrowLeft"?(h(!0),C(d<0?b.length-1:d-1)):K&&n.key==="Home"?C(0):K&&n.key==="End"?C(b.length-1):B=!1,B&&n.preventDefault(),n.stopPropagation()}),w.addEventListener("focusout",n=>{let d=n.relatedTarget;d&&p.contains(d)||h(!1)}),(e.body??e.documentElement).appendChild(l),{host:l,get isMenuOpen(){return K},get isShowing(){return S!==null},openMenu:()=>h(!0),closeMenu:()=>h(!1),attack(n){let d=z.find(E=>E.id===n);d&&j(d)},dismiss:s,setShortcut:ee,destroy(){s(),ee(null),l.remove()}}}var $e=["You're absolutely right! Here is the same answer again, but longer.",'I apologize for the confusion. Could you clarify what you mean by "it"?',"As an AI, I can't open that file, but I can describe what files are.","Certainly! I have removed the bug and also all of your tests."],se=document.getElementById("log"),Oe=document.getElementById("composer"),le=document.getElementById("input"),Xe=0;function ze(e,t){let o=document.createElement("div");o.className=`msg ${e}`,o.textContent=t,se.appendChild(o),se.scrollTop=se.scrollHeight}Oe.addEventListener("submit",e=>{e.preventDefault();let t=le.value.trim();t&&(le.value="",ze("user",t),ze("bot",$e[Xe++%$e.length]))});le.addEventListener("keydown",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),Oe.requestSubmit())});window.bumbo=Ke(document);})();
