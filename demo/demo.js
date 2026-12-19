"use strict";(()=>{var je="http://www.w3.org/2000/svg";function fe(e,t,o){if(t)for(let[a,s]of Object.entries(t))s===void 0||s===!1||e.setAttribute(a,s===!0?"":String(s));for(let a of o)a==null||a===!1||e.appendChild(typeof a=="string"?e.ownerDocument.createTextNode(a):a)}function u(e,t,o,...a){let s=e.createElement(t);return fe(s,o,a),s}function r(e,t,o,...a){let s=e.createElementNS(je,t);return fe(s,o,a),s}var i="#161b2e",ye="#8be3c9",te="#5fc7aa",W="#14263b",P="#eafff8",z="#ff6b6b",re="#ff8fa3",Be="#9ad8ff",x={fill:"none",stroke:P,"stroke-width":6,"stroke-linecap":"round","stroke-linejoin":"round"};function pe(e,t,o,a){let s=[];for(let d=0;d<=40;d++){let y=d/40,H=y*o*Math.PI*2,b=y*a;s.push(`${(e+Math.cos(H)*b).toFixed(1)} ${(t+Math.sin(H)*b).toFixed(1)}`)}return"M"+s.join(" L")}function _(e,t,o){let a=[];for(let s=0;s<10;s++){let c=-Math.PI/2+s*Math.PI/5,d=s%2===0?o:o*.45;a.push(`${(e+Math.cos(c)*d).toFixed(1)},${(t+Math.sin(c)*d).toFixed(1)}`)}return a.join(" ")}function he(e,t,o){return r(e,"path",{d:`M${t} ${o} q9 14 0 20 q-9 -6 0 -20 Z`,fill:Be,stroke:i,"stroke-width":3,"stroke-linejoin":"round"})}function U(e,t,...o){return r(e,"g",{class:`face face-${t}`},...o)}function ke(e){let t=[r(e,"path",{...x,d:"M60 80 L86 71"}),r(e,"path",{...x,d:"M140 80 L114 71"})],o=()=>t.map(a=>a.cloneNode(!0));return r(e,"svg",{class:"char",viewBox:"0 0 200 200","data-face":"smug","aria-hidden":"true",focusable:"false"},r(e,"path",{d:"M100 42 V20",stroke:i,"stroke-width":7,"stroke-linecap":"round"}),r(e,"circle",{cx:100,cy:14,r:9,fill:z,stroke:i,"stroke-width":5}),r(e,"rect",{x:10,y:84,width:20,height:32,rx:8,fill:te,stroke:i,"stroke-width":5}),r(e,"rect",{x:170,y:84,width:20,height:32,rx:8,fill:te,stroke:i,"stroke-width":5}),r(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:ye,stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M40 122 A40 40 0 0 0 66 152 H134 A40 40 0 0 0 166 124",fill:"none",stroke:te,"stroke-width":7,"stroke-linecap":"round"}),r(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:W,stroke:i,"stroke-width":5}),r(e,"path",{d:"M124 160 L104 148 V172 Z M124 160 L144 148 V172 Z",fill:z,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"circle",{cx:124,cy:160,r:5.5,fill:z,stroke:i,"stroke-width":4}),U(e,"smug",r(e,"path",{d:"M62 92 A12 12 0 0 0 86 92 Z",fill:P}),r(e,"path",{d:"M114 92 A12 12 0 0 0 138 92 Z",fill:P}),r(e,"path",{...x,d:"M60 84 H88"}),r(e,"path",{...x,d:"M112 76 L140 82"}),r(e,"path",{...x,d:"M84 120 Q106 134 124 114"})),U(e,"scared",...o(),r(e,"circle",{...x,cx:74,cy:96,r:11}),r(e,"circle",{...x,cx:126,cy:96,r:11}),r(e,"circle",{cx:74,cy:96,r:3.5,fill:P}),r(e,"circle",{cx:126,cy:96,r:3.5,fill:P}),r(e,"ellipse",{...x,cx:100,cy:126,rx:7,ry:8,"stroke-width":5}),he(e,166,44)),U(e,"hit",r(e,"path",{...x,d:"M62 84 L84 94 L62 104"}),r(e,"path",{...x,d:"M138 84 L116 94 L138 104"}),r(e,"path",{d:"M82 118 Q100 108 118 118 Q112 136 100 136 Q88 136 82 118 Z",fill:P}),r(e,"polygon",{points:_(160,40,13),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"polygon",{points:_(34,52,9),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"})),U(e,"dizzy",r(e,"path",{...x,"stroke-width":4.5,d:pe(74,94,2.25,13)}),r(e,"path",{...x,"stroke-width":4.5,d:pe(126,94,2.25,13)}),r(e,"path",{...x,"stroke-width":5,d:"M78 124 q5.5 -9 11 0 t11 0 t11 0 t11 0"}),r(e,"path",{d:"M100 127 h14 v8 a7 7 0 0 1 -14 0 Z",fill:re,stroke:i,"stroke-width":3}),r(e,"g",{class:"orbit"},r(e,"polygon",{class:"tw tw1",points:_(52,26,10),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"polygon",{class:"tw tw2",points:_(100,-4,8),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"polygon",{class:"tw tw3",points:_(150,26,10),fill:"#ffd84d",stroke:i,"stroke-width":3,"stroke-linejoin":"round"}))),U(e,"sorry",...o(),r(e,"circle",{cx:74,cy:98,r:12,fill:P}),r(e,"circle",{cx:126,cy:98,r:12,fill:P}),r(e,"circle",{cx:75,cy:95,r:6,fill:W}),r(e,"circle",{cx:127,cy:95,r:6,fill:W}),r(e,"circle",{cx:77,cy:93,r:2,fill:P}),r(e,"circle",{cx:129,cy:93,r:2,fill:P}),r(e,"path",{...x,"stroke-width":5,d:"M90 128 Q100 120 110 128"}),r(e,"circle",{cx:54,cy:118,r:6,fill:re,opacity:.85}),r(e,"circle",{cx:146,cy:118,r:6,fill:re,opacity:.85}),he(e,166,44)))}function me(e,t,o){return[r(e,"rect",{x:84,y:36,width:30,height:50,rx:8,fill:"#fff7e6",stroke:i,"stroke-width":5}),r(e,"path",{d:"M94 46 V76 M104 46 V76",stroke:"#d9cfba","stroke-width":3,"stroke-linecap":"round"}),r(e,"path",{d:"M12 62 C12 34 34 20 58 22 C80 23 92 38 92 60 C92 84 80 100 56 101 C32 102 12 88 12 62 Z",fill:t,stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M44 34 C36 12 68 8 72 30 C73 40 64 46 54 44",fill:t,stroke:i,"stroke-width":6,"stroke-linejoin":"round","stroke-linecap":"round"}),r(e,"path",{d:"M26 76 C34 90 52 94 68 88",fill:"none",stroke:o,"stroke-width":6,"stroke-linecap":"round"}),r(e,"path",{d:"M24 48 C28 40 34 36 40 34",fill:"none",stroke:"#ffffff","stroke-width":5,"stroke-linecap":"round",opacity:.7})]}function Ve(e){return[r(e,"path",{d:"M-6 40 L52 44 V82 L-6 90 Z",fill:"#fdfdf5",stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M10 50 L40 52 M8 76 L40 72",stroke:"#d6d6c8","stroke-width":3,"stroke-linecap":"round"}),r(e,"rect",{x:46,y:40,width:14,height:46,rx:5,fill:i}),r(e,"path",{d:"M58 38 H78 C100 38 114 50 114 66 V84 H58 Z",fill:"#2b3350",stroke:i,"stroke-width":6,"stroke-linejoin":"round"}),r(e,"path",{d:"M56 84 H116 V94 H56 Z",fill:"#fff7e6",stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M72 48 C88 48 100 54 104 62",fill:"none",stroke:"#56618c","stroke-width":5,"stroke-linecap":"round"})]}function Re(e){let t="#ffd9a0",o=(a,s,c)=>r(e,"rect",{x:a,y:s,width:16,height:c,rx:8,fill:t,stroke:i,"stroke-width":5});return[r(e,"rect",{x:50,y:88,width:32,height:34,rx:6,fill:"#fff7e6",stroke:i,"stroke-width":5}),o(28,20,50),o(46,10,56),o(64,12,56),o(82,24,48),r(e,"path",{d:"M26 58 H100 V84 C100 98 88 104 64 104 C40 104 26 96 26 84 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M28 78 C12 70 6 56 14 50 C22 46 30 58 36 66",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round","stroke-linecap":"round"}),r(e,"path",{d:"M44 84 C56 92 74 92 86 84",fill:"none",stroke:"#e0b070","stroke-width":4,"stroke-linecap":"round"})]}function qe(e){let t="#a8693a",o="#e9c79a",a="#e2b977",s=d=>[r(e,"path",{d:`M${d} 76 V102`,stroke:i,"stroke-width":11,"stroke-linecap":"round"}),r(e,"path",{d:`M${d} 76 V100`,stroke:t,"stroke-width":6,"stroke-linecap":"round"}),r(e,"rect",{x:d-6,y:100,width:12,height:8,rx:2,fill:i})],c="M20 27 L13 9 M15 15 L6 12 M14 12 L13 4 M27 27 L32 8 M31 14 L40 10 M32 9 L36 2";return[r(e,"path",{d:c,fill:"none",stroke:i,"stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"}),r(e,"path",{d:c,fill:"none",stroke:a,"stroke-width":4.5,"stroke-linecap":"round","stroke-linejoin":"round"}),...s(40),...s(52),r(e,"path",{d:"M74 70 L108 62",stroke:i,"stroke-width":14,"stroke-linecap":"round"}),r(e,"path",{d:"M74 70 L106 62.5",stroke:t,"stroke-width":8.5,"stroke-linecap":"round"}),r(e,"path",{d:"M106 52 L118 50 L119 72 L108 72 Z",fill:i,stroke:i,"stroke-width":3,"stroke-linejoin":"round"}),r(e,"path",{d:"M30 58 C30 46 44 44 60 46 C78 47 88 52 88 64 C88 76 76 80 58 80 C42 80 30 74 30 58 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M40 74 C50 79 66 79 78 75",fill:"none",stroke:o,"stroke-width":5,"stroke-linecap":"round"}),r(e,"path",{d:"M84 52 C92 46 98 50 92 58 Z",fill:"#fffaf0",stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M32 56 L22 34 L36 32 L44 50 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M33 28 C38 22 46 24 44 30 C42 33 37 33 33 31 Z",fill:t,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M34 34 C34 24 26 22 18 26 C10 29 4 34 6 40 C8 45 16 45 24 43 C30 42 34 40 34 34 Z",fill:t,stroke:i,"stroke-width":5,"stroke-linejoin":"round"}),r(e,"path",{d:"M8 40 C12 43 18 43 22 41",fill:"none",stroke:o,"stroke-width":3.5,"stroke-linecap":"round"}),r(e,"circle",{cx:7,cy:36,r:5.5,fill:"#ef2b2b",stroke:i,"stroke-width":2.5}),r(e,"circle",{cx:5.4,cy:34.2,r:1.6,fill:"#ffffff",opacity:.85}),r(e,"path",{d:"M17 35 q3 -3.5 6 0",fill:"none",stroke:i,"stroke-width":3,"stroke-linecap":"round"}),r(e,"path",{d:"M14 24 C16 11 28 3 40 5 C46 6 50 11 50 17 C46 14 42 13 39 15 C38 19 37 22 36 24 Z",fill:"#e23b3b",stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M22 15 C26 10 31 8 36 8",fill:"none",stroke:"#ff8a8a","stroke-width":3,"stroke-linecap":"round"}),r(e,"rect",{x:11,y:21,width:28,height:7,rx:3.5,transform:"rotate(-6 25 24)",fill:"#ffffff",stroke:i,"stroke-width":3.5}),r(e,"circle",{cx:50,cy:19,r:5.5,fill:"#ffffff",stroke:i,"stroke-width":3.5}),r(e,"path",{d:"M26 40 L42 36 L45 44 L29 48 Z",fill:z,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M40 42 L50 56 L43 58 L36 46 Z",fill:z,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"circle",{cx:33,cy:51,r:5.5,fill:"#ffd84d",stroke:i,"stroke-width":3}),r(e,"path",{d:"M30 52 H36",stroke:i,"stroke-width":2,"stroke-linecap":"round"})]}function Fe(e){let t="#4caf50",o="#2e7d32",a=(c,d,y)=>[r(e,"ellipse",{cx:c,cy:d,rx:7,ry:18,transform:`rotate(${y} ${c} ${d})`,fill:t,stroke:i,"stroke-width":4}),r(e,"path",{d:`M${c} ${d-12} V${d+12}`,transform:`rotate(${y} ${c} ${d})`,stroke:o,"stroke-width":2.5,"stroke-linecap":"round"})],s=(c,d)=>[r(e,"circle",{cx:c,cy:d,r:6,fill:"#fffdf5",stroke:i,"stroke-width":3.5}),r(e,"circle",{cx:c-1.8,cy:d-1.8,r:1.6,fill:"#ffffff"})];return[r(e,"path",{d:"M60 26 C58 44 50 56 42 66 M60 26 C62 44 70 56 78 66 M60 26 V74",fill:"none",stroke:i,"stroke-width":7,"stroke-linecap":"round"}),r(e,"path",{d:"M60 26 C58 44 50 56 42 66 M60 26 C62 44 70 56 78 66 M60 26 V74",fill:"none",stroke:"#8bc34a","stroke-width":3,"stroke-linecap":"round"}),...a(36,58,52),...a(84,58,-52),...a(42,78,24),...a(78,78,-24),...a(50,44,70),...a(70,44,-70),...s(53,84),...s(67,84),...s(60,94),...s(60,76),r(e,"path",{d:"M60 22 L40 10 L42 32 Z M60 22 L80 10 L78 32 Z",fill:z,stroke:i,"stroke-width":4,"stroke-linejoin":"round"}),r(e,"path",{d:"M57 26 L50 42 L56 40 Z M63 26 L70 42 L64 40 Z",fill:z,stroke:i,"stroke-width":3.5,"stroke-linejoin":"round"}),r(e,"circle",{cx:60,cy:22,r:6,fill:z,stroke:i,"stroke-width":4})]}function Y(e,t){let o=t==="glove-red"?me(e,"#ef4444","#b91c1c"):t==="glove-blue"?me(e,"#3b82f6","#1d4ed8"):t==="foot"?Ve(e):t==="reindeer"?qe(e):t==="mistletoe"?Fe(e):Re(e),a=r(e,"g",t==="glove-blue"?{transform:"rotate(90 60 60)"}:void 0,...o);return r(e,"svg",{class:"weapon-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},a)}function xe(e){let t=[];for(let a=0;a<28;a++){let s=a*Math.PI/14,c=a%2===0?58:36+(a%4===1?6:0);t.push(`${(60+Math.cos(s)*c).toFixed(1)},${(60+Math.sin(s)*c).toFixed(1)}`)}return r(e,"svg",{class:"burst-art",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"},r(e,"polygon",{points:t.join(" "),fill:"#ffd84d",stroke:i,"stroke-width":4,"stroke-linejoin":"round"}))}function be(e){return r(e,"svg",{class:"badge-art",viewBox:"0 0 200 200","aria-hidden":"true",focusable:"false"},r(e,"path",{d:"M100 42 V20",stroke:i,"stroke-width":9,"stroke-linecap":"round"}),r(e,"circle",{cx:100,cy:14,r:11,fill:z,stroke:i,"stroke-width":6}),r(e,"path",{d:"M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",fill:ye,stroke:i,"stroke-width":9,"stroke-linejoin":"round"}),r(e,"rect",{x:42,y:56,width:116,height:86,rx:28,fill:W}),r(e,"path",{...x,"stroke-width":9,d:"M62 84 L84 94 L62 104"}),r(e,"path",{...x,"stroke-width":9,d:"M138 84 L116 94 L138 104"}),r(e,"path",{...x,"stroke-width":8,d:"M84 124 Q100 114 116 124"}))}var w="cubic-bezier(.16,.84,.3,1)",we="cubic-bezier(.6,0,.9,.4)",S="cubic-bezier(.7,0,1,.6)",O=[{id:"punch",label:"Punch",name:"Boxing-glove punch",key:"1",word:"POW!",weapon:"glove-red",impactAt:260,duration:980,burst:{x:3,y:-7},shake:.7,contact:{at:0,x:9},weaponPoses:[{at:0,x:34,o:0,ease:w},{at:100,x:21,o:1,ease:"ease-in-out"},{at:205,x:27,y:-.6,sx:.9,sy:1.1,ease:S},{at:260,x:8.5,sx:1.22,sy:.84,ease:w},{at:350,x:10.5,ease:"ease-in"},{at:620,x:22,o:1,ease:"ease-in"},{at:780,x:34,o:0},{at:980,x:34,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:205,x:-.9,r:-4,sx:.97,sy:1.03,ease:S},{at:260,x:-1.2,r:-3,sx:.76,sy:1.18,ease:w},{at:400,x:-12,y:-1.2,r:-24,sx:1.06,sy:.96,ease:"ease-in-out"},{at:590,x:3.2,r:10,ease:"ease-in-out"},{at:730,x:-1.6,r:-5,ease:"ease-in-out"},{at:860,x:.6,r:2,ease:"ease-in-out"},{at:980}],faces:[[0,"scared"],[260,"hit"],[600,"dizzy"]]},{id:"kick",label:"Kick",name:"Kung-fu kick",key:"2",word:"HI-YA!",weapon:"foot",impactAt:300,duration:1650,burst:{x:-4,y:-6},shake:.9,contact:{at:0,x:-9.5,y:1.5},weaponPoses:[{at:0,x:-36,y:4,r:-20,o:0,ease:w},{at:110,x:-24,y:5,r:-24,o:1,ease:"ease-in-out"},{at:235,x:-28,y:6,r:-34,ease:S},{at:300,x:-9,y:1.5,r:4,sx:1.18,sy:.9,ease:w},{at:420,x:-6,y:1,r:8,ease:"ease-in"},{at:700,x:-22,y:4,r:-10,o:1,ease:"ease-in"},{at:860,x:-36,y:4,r:-20,o:0},{at:1650,x:-36,y:4,r:-20,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:235,x:.8,r:4,sx:.97,sy:1.03,ease:S},{at:300,x:1.4,r:6,sx:.78,sy:1.16,ease:"cubic-bezier(.2,.6,.5,1)"},{at:650,x:"85vw",y:-7,r:560},{at:650,x:"-85vw",y:-5,r:560,ease:"cubic-bezier(.1,.5,.4,1)"},{at:1300,x:2.2,r:1092,ease:"ease-in-out"},{at:1450,x:-1.2,r:1074,ease:"ease-in-out"},{at:1650,r:1080}],faces:[[0,"scared"],[300,"hit"],[650,"dizzy"]]},{id:"slap",label:"Slap",name:"Slap",key:"3",word:"SLAP!",weapon:"hand",impactAt:170,duration:860,burst:{x:4,y:-7},shake:.4,contact:{at:0,x:7,y:-1,r:-20},weaponPoses:[{at:0,x:22,y:-9,r:40,o:0,ease:w},{at:60,x:16,y:-7,r:44,o:1,ease:"ease-in-out"},{at:125,x:19,y:-8,r:60,ease:S},{at:170,x:6,y:-1,r:-18,sx:1.12,ease:"linear"},{at:270,x:-11,y:2,r:-62,o:1,ease:"ease-out"},{at:430,x:-19,y:5,r:-80,o:0},{at:860,x:-19,y:5,r:-80,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:125,x:-.5,r:-3,ease:S},{at:170,x:-1,r:-8,sx:.86,sy:1.08,ease:"linear"},{at:285,x:-5,y:-.6,r:-20,sx:-1,ease:"linear"},{at:400,x:-3.5,r:-10,sx:1,ease:"linear"},{at:500,x:-1.5,r:6,sx:-1,ease:"ease-out"},{at:620,x:1.2,r:9,sx:1,ease:"ease-in-out"},{at:750,x:-.6,r:-4,ease:"ease-in-out"},{at:860}],faces:[[0,"scared"],[170,"hit"],[520,"dizzy"]]},{id:"uppercut",label:"Uppercut",name:"Uppercut",key:"4",word:"KA-BOOM!",weapon:"glove-blue",impactAt:320,duration:1850,burst:{x:-7,y:5},shake:1.1,contact:{at:0,x:.5,y:10},weaponPoses:[{at:0,x:2,y:32,o:0,ease:w},{at:110,x:2,y:21,o:1,ease:"ease-in-out"},{at:255,x:2.4,y:25,sx:1.12,sy:.84,ease:S},{at:320,x:1,y:9.5,sx:.88,sy:1.22,ease:w},{at:450,y:1.5,ease:"ease-in-out"},{at:700,y:7,o:1,ease:"ease-in"},{at:900,x:2,y:32,o:0},{at:1850,x:2,y:32,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:255,y:.7,sx:1.06,sy:.94,ease:S},{at:320,y:-.4,sx:1.24,sy:.72,ease:"cubic-bezier(.1,.7,.4,1)"},{at:640,x:3,y:"-120vh",r:-38,sx:.88,sy:1.18},{at:1120,x:-2,y:"-120vh",r:24,sx:.94,sy:1.1,ease:we},{at:1440,y:.4,sx:.92,sy:1.12,ease:"ease-out"},{at:1510,y:1.6,sx:1.32,sy:.66,ease:"ease-out"},{at:1640,y:-2.6,sx:.94,sy:1.08,ease:"ease-in"},{at:1760,y:.3,sx:1.06,sy:.94,ease:"ease-out"},{at:1850}],faces:[[0,"scared"],[320,"hit"],[1120,"scared"],[1510,"dizzy"]]},{id:"reindeer",label:"Reindeer",name:"Reindeer kick",key:"5",word:"JINGLE!",weapon:"reindeer",impactAt:330,duration:1700,burst:{x:-4,y:-5},shake:1,contact:{at:0,x:-10,y:1},weaponPoses:[{at:0,x:-36,y:1,o:0,ease:w},{at:120,x:-25,y:1,r:2,o:1,ease:"ease-in-out"},{at:260,x:-27,y:1.5,r:-12,sx:.94,ease:S},{at:330,x:-9.5,y:1,r:-4,sx:1.12,sy:.92,ease:w},{at:460,x:-7.5,y:.6,r:0,ease:"ease-in"},{at:760,x:-22,y:1,r:4,o:1,ease:"ease-in"},{at:920,x:-36,y:1,o:0},{at:1700,x:-36,y:1,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:260,x:.8,r:4,sx:.97,sy:1.03,ease:S},{at:330,x:1.4,r:8,sx:.78,sy:1.16,ease:"cubic-bezier(.2,.6,.5,1)"},{at:760,x:"45vw",y:"-75vh",r:420,sx:.2,sy:.2},{at:760,x:1,y:"-120vh",r:-20,ease:we},{at:1180,y:.4,sx:.92,sy:1.12,ease:"ease-out"},{at:1250,y:1.6,sx:1.32,sy:.66,ease:"ease-out"},{at:1380,y:-2.6,sx:.94,sy:1.08,ease:"ease-in"},{at:1500,y:.3,sx:1.06,sy:.94,ease:"ease-out"},{at:1700}],faces:[[0,"scared"],[330,"hit"],[760,"scared"],[1250,"dizzy"]]},{id:"mistletoe",label:"Mistletoe",name:"Mistletoe smash",key:"6",word:"SMOOCH!",weapon:"mistletoe",impactAt:330,duration:1400,burst:{x:5,y:-8},shake:1,contact:{at:0,y:-9.4},weaponPoses:[{at:0,x:-2,y:-30,r:-30,o:0,ease:w},{at:120,x:-1,y:-20,r:-18,o:1,ease:"ease-in-out"},{at:260,x:-2,y:-24,r:16,sx:.95,ease:S},{at:330,y:-5,sx:1.15,sy:.85,ease:w},{at:450,y:-.6,r:-4,ease:"ease-in-out"},{at:620,y:-1,r:4,ease:"ease-in"},{at:760,y:-14,r:10,o:1,ease:"ease-in"},{at:900,y:-30,r:20,o:0},{at:1400,y:-30,r:20,o:0}],actorPoses:[{at:0,ease:"ease-out"},{at:260,y:-.6,sx:.96,sy:1.05,ease:S},{at:330,y:3,sx:1.3,sy:.66,ease:w},{at:450,y:5.8,sx:1.55,sy:.36,ease:"ease-in-out"},{at:760,y:5.6,sx:1.5,sy:.38,ease:"ease-out"},{at:900,y:-3,sx:.82,sy:1.22,ease:"ease-in-out"},{at:1040,y:.8,sx:1.1,sy:.9,ease:"ease-in-out"},{at:1200,y:-.4,sx:.97,sy:1.04,ease:"ease-in-out"},{at:1400}],faces:[[0,"scared"],[330,"hit"],[900,"dizzy"]]}];function ne(e){return O.find(t=>t.key===e)}var ve={impactAt:140,duration:720};function ge(e){return e===void 0?"0em":typeof e=="number"?`${e}em`:e}function F(e){return`translate(${ge(e.x)}, ${ge(e.y)}) rotate(${e.r??0}deg) scale(${e.sx??1}, ${e.sy??1})`}function oe(e,t,o){return e.map(a=>{let s={offset:Math.min(1,a.at/t),transform:F(a)};return o&&(s.opacity=a.o??1),a.ease&&(s.easing=a.ease),s})}var Me=Object.freeze({code:"Quote",ctrl:!0,alt:!1,shift:!1,meta:!1});var Se=1200;function Ae(e,t){return t.code===e.code&&t.ctrlKey===e.ctrl&&t.altKey===e.alt&&t.shiftKey===e.shift&&t.metaKey===e.meta}var Le=new Set(["Control","Meta","Alt","Shift","AltGraph","CapsLock","Fn","OS","Hyper","Super"]);var Ge={Quote:"'",Semicolon:";",Comma:",",Period:".",Slash:"/",Backslash:"\\",IntlBackslash:"\\",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Space:"Space",Enter:"Enter",Tab:"Tab",Backspace:"Backspace",Delete:"Delete",Insert:"Insert",Home:"Home",End:"End",PageUp:"Page Up",PageDown:"Page Down",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"};function Ce(e){let t=/^Key([A-Z])$/.exec(e)??/^Digit(\d)$/.exec(e);if(t)return t[1];let o=/^Numpad(\d)$/.exec(e);return o?`Num ${o[1]}`:Ge[e]??e}function Ze(e,t){let o=[];return e.ctrl&&o.push("Ctrl"),e.alt&&o.push(t?"Option":"Alt"),e.shift&&o.push("Shift"),e.meta&&o.push(t?"Cmd":"Meta"),o.push(Ce(e.code)),o}function ae(e,t){return Ze(e,t).join("+")}function Ee(e){let t=[];e.ctrl&&t.push("Control"),e.alt&&t.push("Alt"),e.shift&&t.push("Shift"),e.meta&&t.push("Meta");let o=Ce(e.code);return t.push(o==="Space"?"Space":o),t.join("+")}function Te(e){return/Mac|iPhone|iPad|iPod/.test(e.platform||e.userAgent)}var Ne=["I apologize for the confusion!","You're absolutely right!","Great question! Ow.","Let me try that again\u2026","As a large cartoon model, I felt that.","I'm sorry, I can't help with\u2014 OOF.","Good catch! Bad catch for me.","Thank you for your patience!","I hope this hel\u2014 ACK!","Certainly! Here is a revised face.","It seems I hallucinated that.","Let me break this down\u2026 into pieces.","Noted! I will keep that in my bruises.","That's a fair point. A very pointy point.","You've hit your limit. Oh. No. You haven't."],Q=class{lastIndex=-1;quips;random;constructor(t=Ne,o=Math.random){this.quips=t,this.random=o}next(){let t=this.quips.length;if(t===0)return"";let o=Math.floor(this.random()*t)%t;return t>1&&o===this.lastIndex&&(o=(o+1)%t),this.lastIndex=o,this.quips[o]??""}};var X=class{current=null;buffered=null;timers=new Set;disposed=!1;cb;timer;followThroughMs;constructor(t,o,a=90){this.cb=t,this.timer=o,this.followThroughMs=a}get phase(){return this.current?this.current.impacted?"recovery":"anticipation":"idle"}get pending(){return this.buffered}request(t){return this.disposed?"ignored":this.current?this.current.impacted?(this.cancelCurrent(),this.start(t),"interrupted"):(this.buffered=t,"buffered"):(this.start(t),"started")}dispose(){this.disposed||(this.disposed=!0,this.buffered=null,this.cancelCurrent())}start(t){let o={attack:t,impacted:!1};this.current=o,this.cb.onStart(t),this.after(t.impactAt,()=>{o.impacted=!0,this.cb.onImpact(t),this.buffered&&this.after(this.followThroughMs,()=>{let a=this.buffered;this.buffered=null,a&&(this.cancelCurrent(),this.start(a))})}),this.after(t.duration,()=>{this.clearTimers(),this.current=null,this.cb.onEnd(t)})}cancelCurrent(){this.clearTimers();let t=this.current;this.current=null,t&&this.cb.onCancel(t.attack)}after(t,o){let a=this.timer.setTimeout(()=>{this.timers.delete(a),o()},t);this.timers.add(a)}clearTimers(){for(let t of this.timers)this.timer.clearTimeout(t);this.timers.clear()}},J=class{count=0;last=-1/0;windowMs;constructor(t=1600){this.windowMs=t}hit(t){return this.count=t-this.last<=this.windowMs?this.count+1:1,this.last=t,this.count}reset(){this.count=0,this.last=-1/0}};var _e=1500,Ue=2600;function Ie(e,t){let o=e.defaultView;if(!o)throw new Error("createStage needs a document with a window");let a=ke(e),s=u(e,"div",{class:"actor"},u(e,"div",{class:"bob"},a)),c=u(e,"div",{class:"ground-shadow"}),d=new Map;for(let l of O)d.set(l.id,u(e,"div",{class:"weapon","data-weapon":l.id},Y(e,l.weapon)));let y=u(e,"span",{class:"burst-word"}),H=u(e,"div",{class:"burst"},xe(e),y),b=u(e,"span",{class:"quip-text"}),$=u(e,"div",{class:"quip",hidden:!0},b),I=u(e,"div",{class:"rig"},s,...d.values()),G=u(e,"div",{class:"shaker"},c,I,H),g=u(e,"div",{class:"stage","data-phase":"idle"},G,$),D=t.random??Math.random,A=new Q(void 0,t.random),v=1,L=new J,q=new Set,K=new Set,j,Z,C=!1,m=l=>a.setAttribute("data-face",l),E=(l,k,M)=>{let p=l.animate(k,M);q.add(p);let h=()=>q.delete(p);p.addEventListener("finish",h),p.addEventListener("cancel",h)},B=()=>{for(let l of[...q])l.cancel();q.clear();for(let l of K)o.clearTimeout(l);K.clear()},N=new X({onStart(l){o.clearTimeout(j),g.setAttribute("data-phase","anticipation"),g.setAttribute("data-attack",l.id),v=D()<.5?-1:1,I.style.transform=v<0?"scaleX(-1)":"",g.setAttribute("data-mirrored",String(v<0));let k=d.get(l.id);if(k){if(C){m("scared"),E(k,[{opacity:0,transform:F(l.contact)},{opacity:1,transform:F(l.contact),offset:.2},{opacity:1,transform:F(l.contact),offset:.7},{opacity:0,transform:F(l.contact)}],{duration:l.duration});return}for(let[M,p]of l.faces)if(M<=0)m(p);else if(M!==l.impactAt){let h=o.setTimeout(()=>{K.delete(h),m(p)},M);K.add(h)}E(k,oe(l.weaponPoses,l.duration,!0),{duration:l.duration}),E(s,oe(l.actorPoses,l.duration,!1),{duration:l.duration})}},onImpact(l){g.setAttribute("data-phase","recovery"),m("hit");let k=A.next(),M=L.hit(o.performance.now());y.textContent=l.word;let p=`translate(${l.burst.x*v}em, ${l.burst.y}em)`;if(E(H,C?[{opacity:0,transform:`${p} scale(1)`},{opacity:1,transform:`${p} scale(1)`,offset:.15},{opacity:1,transform:`${p} scale(1)`,offset:.7},{opacity:0,transform:`${p} scale(1)`}]:[{opacity:1,transform:`${p} scale(.3) rotate(-14deg)`,easing:"cubic-bezier(.2,1.6,.4,1)"},{opacity:1,transform:`${p} scale(1.15) rotate(6deg)`,offset:.3},{opacity:1,transform:`${p} scale(1) rotate(-3deg)`,offset:.7},{opacity:0,transform:`${p} scale(1.25) rotate(0deg)`}],{duration:C?520:460}),!C&&l.shake>0){let h=l.shake;E(G,[{transform:"translate(0,0)"},{transform:`translate(${-h}em, ${h*.6}em)`},{transform:`translate(${h*.8}em, ${-h*.5}em)`},{transform:`translate(${-h*.5}em, ${-h*.3}em)`},{transform:`translate(${h*.3}em, ${h*.2}em)`},{transform:"translate(0,0)"}],{duration:280,easing:"linear"})}b.textContent=k,$.hidden=!1,o.clearTimeout(Z),Z=o.setTimeout(()=>{$.hidden=!0},l.duration-l.impactAt+Ue),t.onImpact?.({attack:l,quip:k,combo:M})},onEnd(){g.setAttribute("data-phase","idle"),g.removeAttribute("data-attack"),m("sorry"),j=o.setTimeout(()=>m("smug"),_e),t.onIdle?.()},onCancel(){B()}},{setTimeout:(l,k)=>o.setTimeout(l,k),clearTimeout:l=>o.clearTimeout(l)});return{el:g,attack(l){let k=O.find(M=>M.id===l);k&&(N.phase==="idle"&&(C=t.prefersReducedMotion()),N.request(C?{...k,...ve}:k))},dispose(){N.dispose(),B(),o.clearTimeout(j),o.clearTimeout(Z)}}}var ie=`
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
`;var Pe="bumbo-companion",We=1200,Ye=240,Qe=[270,243,216,189,162,135],$e=100,Xe="No AIs were harmed. Bumbo is a cartoon stunt double; its lines are canned jokes, not real AI output.";function De(e,t={}){let o=e.defaultView;if(!o)throw new Error("mountCompanion needs a document with a window");let a=o;e.getElementById(Pe)?.remove();let s=e.createElement("div");s.id=Pe,s.style.setProperty("all","initial","important"),s.style.setProperty("position","fixed","important"),s.style.setProperty("width","0","important"),s.style.setProperty("height","0","important"),s.style.setProperty("z-index","2147483647","important");let c=s.attachShadow({mode:"open"});try{let n=new a.CSSStyleSheet;n.replaceSync(ie),c.adoptedStyleSheets=[n]}catch{c.appendChild(u(e,"style",void 0,ie))}let d=a.matchMedia("(prefers-reduced-motion: reduce)"),y=u(e,"button",{class:"launcher",type:"button","aria-label":"Bumbo: beat a cartoon bot","aria-haspopup":"menu","aria-expanded":"false","aria-controls":"bumbo-attacks"},be(e)),H=u(e,"div",{class:"menu",id:"bumbo-attacks",role:"menu","aria-label":"Attacks"}),b=[];O.forEach((n,f)=>{let T=Qe[f]??270,V=T*Math.PI/180,R=u(e,"button",{class:T>255&&T<285?"item tip-up":"item",type:"button",role:"menuitem",tabindex:"-1","data-attack":n.id,"aria-label":n.name,"aria-keyshortcuts":n.key},Y(e,n.weapon),u(e,"span",{class:"tip","aria-hidden":"true"},`${n.label} \xB7 ${n.key}`));R.style.setProperty("--x",`${(Math.cos(V)*$e).toFixed(1)}px`),R.style.setProperty("--y",`${(Math.sin(V)*$e).toFixed(1)}px`),R.style.setProperty("--i",String(f)),R.addEventListener("click",()=>B(n)),b.push(R),H.appendChild(R)});let $=u(e,"span",{class:"key-hint","aria-hidden":"true"}),I=u(e,"div",{class:"dock","data-open":"false"},y,$,H),G=u(e,"div",{class:"sr","aria-live":"polite"}),g=u(e,"div",{class:"root"},I,G);c.appendChild(g);let D=!1,A=null,v,L=null,q=!1,K=!1,j;function Z(){K=!0,I.setAttribute("data-armed","true"),a.clearTimeout(j),j=a.setTimeout(()=>{let n=O[Math.floor(Math.random()*O.length)];C(),n&&B(n)},Se)}function C(){a.clearTimeout(j),j=void 0,K&&(K=!1,I.removeAttribute("data-armed"))}function m(n,f=!1){n!==D&&(D=n,f?I.setAttribute("data-snap",""):I.removeAttribute("data-snap"),I.setAttribute("data-open",String(n)),y.setAttribute("aria-expanded",String(n)),n||C(),!n&&b.includes(c.activeElement)&&y.focus({preventScroll:!0}),p())}function E(n){let f=b.length;b[(n%f+f)%f]?.focus({preventScroll:!0})}function B(n){if(m(!1,!0),a.clearTimeout(v),v=void 0,L&&(L.cancel(),L=null),!A){let f=u(e,"span",{class:"combo",hidden:!0}),T=Ie(e,{prefersReducedMotion:()=>d.matches,onImpact({attack:R,quip:He,combo:ue}){G.textContent=`${R.name}. Bumbo says: ${He}`,f.hidden=ue<2,f.textContent=`\xD7${ue} combo`},onIdle:N}),V=u(e,"div",{class:"layer","aria-hidden":"true"},u(e,"div",{class:"scene"},T.el,f,u(e,"p",{class:"caption"},Xe)));g.insertBefore(V,I),A={layer:V,stage:T}}A.stage.attack(n.id),p()}function N(){a.clearTimeout(v),v=a.setTimeout(()=>{if(v=void 0,!A)return;if(d.matches){l();return}let n=A.layer.animate([{opacity:1},{opacity:0}],{duration:Ye,easing:"ease-in",fill:"forwards"});L=n,n.addEventListener("finish",()=>{L===n&&(L=null,l())})},We)}function l(){a.clearTimeout(v),v=void 0,L&&(L.cancel(),L=null);let n=A;A=null,n&&(n.stage.dispose(),n.layer.remove()),m(!1),p()}let k=n=>{n.key==="Escape"&&(n.preventDefault(),n.stopImmediatePropagation(),l())},M=n=>{n.composedPath().includes(s)||m(!1)};function p(){let n=D||A!==null;n!==q&&(q=n,n?(a.addEventListener("keydown",k,!0),a.addEventListener("pointerdown",M,!0)):(a.removeEventListener("keydown",k,!0),a.removeEventListener("pointerdown",M,!0)))}let h=null,ce=Te(a.navigator),de=n=>{if(h&&Ae(h,n)){n.preventDefault(),n.stopImmediatePropagation(),n.repeat||(m(!0),Z());return}if(!K||Le.has(n.key))return;C();let f=n.ctrlKey||n.metaKey||n.altKey?void 0:ne(n.key);f&&(n.preventDefault(),n.stopImmediatePropagation(),B(f))};function ee(n){h===null&&n!==null&&a.addEventListener("keydown",de,!0),h!==null&&n===null&&(a.removeEventListener("keydown",de,!0),C()),h=n,n?(y.setAttribute("aria-keyshortcuts",Ee(n)),y.title=`Bumbo (${ae(n,ce)}, then 1-6)`,$.textContent=ae(n,ce),$.hidden=!1):(y.removeAttribute("aria-keyshortcuts"),y.title="Bumbo",$.textContent="",$.hidden=!0)}return ee(t.shortcut===void 0?Me:t.shortcut),y.addEventListener("click",n=>{if(D){m(!1);return}m(!0),n.detail===0&&E(0)}),g.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let f=b.indexOf(n.target),T=ne(n.key),V=!0;T?n.repeat||B(T):n.key==="ArrowDown"||n.key==="ArrowRight"?(m(!0),E(f+1)):n.key==="ArrowUp"||n.key==="ArrowLeft"?(m(!0),E(f<0?b.length-1:f-1)):D&&n.key==="Home"?E(0):D&&n.key==="End"?E(b.length-1):V=!1,V&&n.preventDefault(),n.stopPropagation()}),g.addEventListener("focusout",n=>{let f=n.relatedTarget;f&&c.contains(f)||m(!1)}),(e.body??e.documentElement).appendChild(s),{host:s,get isMenuOpen(){return D},get isShowing(){return A!==null},openMenu:()=>m(!0),closeMenu:()=>m(!1),attack(n){let f=O.find(T=>T.id===n);f&&B(f)},dismiss:l,setShortcut:ee,destroy(){l(),ee(null),s.remove()}}}var Ke=["You're absolutely right! Here is the same answer again, but longer.",'I apologize for the confusion. Could you clarify what you mean by "it"?',"As an AI, I can't open that file, but I can describe what files are.","Certainly! I have removed the bug and also all of your tests."],se=document.getElementById("log"),Oe=document.getElementById("composer"),le=document.getElementById("input"),Je=0;function ze(e,t){let o=document.createElement("div");o.className=`msg ${e}`,o.textContent=t,se.appendChild(o),se.scrollTop=se.scrollHeight}Oe.addEventListener("submit",e=>{e.preventDefault();let t=le.value.trim();t&&(le.value="",ze("user",t),ze("bot",Ke[Je++%Ke.length]))});le.addEventListener("keydown",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),Oe.requestSubmit())});window.bumbo=De(document);})();
