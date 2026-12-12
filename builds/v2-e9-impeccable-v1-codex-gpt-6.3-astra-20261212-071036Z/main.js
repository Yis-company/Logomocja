var fe={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var fa=([e,t,a])=>{let o=document.createElementNS("http://www.w3.org/2000/svg",e);if(Object.keys(t).forEach((f)=>{o.setAttribute(f,String(t[f]))}),a?.length)a.forEach((f)=>{let u=fa(f);o.appendChild(u)});return o},la=(e,t={})=>{let o={...fe,...t};return fa(["svg",o,e])};var sa=(...e)=>{let t=new Set;for(let a of e){if(typeof a!=="string")continue;for(let o of a.split(/\s+/))if(o)t.add(o)}return[...t].join(" ")};var ua=(e)=>{if(e==null||typeof e!=="object")return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};var da=(e)=>{let t="",a=!1;for(let o of e){if(o==="-"||o==="_"||o<=" "){a=t.length>0;continue}if(t.length===0)t+=o.toLowerCase();else t+=a?o.toUpperCase():o;a=!1}return t};var pa=(e)=>{let t=da(e);return t.charAt(0).toUpperCase()+t.slice(1)};var Ta=(e)=>Array.from(e.attributes).reduce((t,a)=>(t[a.name]=a.value,t),{}),ma=(e)=>{if(typeof e==="string")return e.split(" ").filter(Boolean);if(!e||!e.class)return[];if(e.class&&typeof e.class==="string")return e.class.split(" ").filter(Boolean);if(e.class&&Array.isArray(e.class))return e.class.filter(Boolean);return[]},ye=(e,{nameAttr:t,icons:a,attrs:o})=>{let f=e.getAttribute(t);if(f==null)return;let u=pa(f),x=a[u];if(!x)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let w=Ta(e),z=ua(w)?{}:{"aria-hidden":"true"},c={...fe,"data-lucide":f,...z,...o,...w},m=ma(w),d=ma(o),b=sa("lucide",`lucide-${f}`,...m,...d);if(b)Object.assign(c,{class:b});let l=la(x,c);return e.parentNode?.replaceChild(l,e)};var Pe=[["path",{d:"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"}],["rect",{x:"14",y:"2",width:"8",height:"8",rx:"1"}]];var ze=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var be=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Le=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var Ae=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var Me=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];var Y=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];var Be=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];var De=[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]];var Fe=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var Te=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var qe=[["path",{d:"M5 12h14"}]];var Re=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var ve=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var He=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Ue=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Oe=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var je=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Ee=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];var le=[["path",{d:"m7 11 2-2-2-2"}],["path",{d:"M11 13h4"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}]];var We=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];var Ge=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];var Ve=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var se=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Ie=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];var Ne=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Xe=({icons:e={},nameAttr:t="data-lucide",attrs:a={},root:o=document,inTemplates:f}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof o>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(o.querySelectorAll(`[${t}]`)).forEach((x)=>ye(x,{nameAttr:t,icons:e,attrs:a})),f)Array.from(o.querySelectorAll("template")).forEach((w)=>Xe({icons:e,nameAttr:t,attrs:a,root:w.content,inTemplates:f}));if(t==="data-lucide"){let x=o.querySelectorAll("[icon-name]");if(x.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(x).forEach((w)=>ye(w,{nameAttr:"icon-name",icons:e,attrs:a}))}};var Ke=["np naprzod naprzód fd forward","ws wstecz bk back","pw prawo rt right","lw lewo lt left","pod podnies podnieś pu penup","opu opusc opuść pd pendown","kolor color","grubosc grubość width","powtorz powtórz repeat","niech let","jeśli jesli if","jeżeli jezeli ifelse","stop","dom home","czyść czysc cs clearscreen","gora góra pitchup","dol dół pitchdown","pp przechylprawo rr rollright","pl przechyllewo rl rollleft","nrpowt repcount","oto to","już juz end"],ue=new Map(Ke.flatMap((e)=>e.split(" ").map((t)=>[t,e.split(" ")[0]]))),de=/^[\p{L}_][\p{L}\d_]*$/u,ia=/^(?:\d+\.?\d*|\.\d+)$/,Ze=/;[^\n]*|"[^"\n]*"?|ma:|:?[\p{L}_][\p{L}\d_]*|[\d.]+[\p{L}\d_.]*|<=|>=|<>|[^\s]/giu;function na(e){return e.startsWith(";")?"comment":ue.has(e.toLowerCase())||e.toLowerCase()==="ma:"?"keyword":ia.test(e)?"number":e.startsWith('"')?"string":de.test(e.replace(/^:/,""))?"name":"symbol"}function g(e,t){throw{line:e.line,column:e.column,message:t}}function qa(e,t){let a=[],o=0;for(let[m,d]of e.split(`
`).entries())for(let b of d.matchAll(Ze)){let l=b[0].toLowerCase();if(l.startsWith(";"))break;let C={s:l,k:ue.get(l),line:m+1,column:b.index+1,binary:/^[+*/-]$/.test(l)&&/\s/.test(d[b.index-1]??" ")===/\s/.test(d[b.index+1]??" ")};if(a.push(C)>1e4)g(C,"Limit 10 000 tokenów.");if(l==="["&&++o>32)g(C,"Maksymalnie 32 poziomy nawiasów.");if(l==="]"&&--o<0)g(C,"Nadmiarowy nawias ].");if(C.k==="oto"&&o)g(C,"Definicja wewnątrz bloku.")}let f={body:[],params:[]},u=f,x=new Map;function w(m){if(!de.test(m.s)||m.k||["nan","infinity"].includes(m.s))g(m,"Oczekiwano poprawnej nazwy.");return m.s}for(let m=0;m<a.length;m++){let d=a[m];if(d.k==="oto"){if(u!==f||a[m-1]?.line===d.line)g(d,"Definicję zacznij w osobnym wierszu.");let b=()=>a[m+1]?.line===d.line?a[++m]:null,l=b()||g(d,"Brak nazwy procedury."),C=w(l);if(x.has(C))g(l,"Powtórzona nazwa procedury.");u={body:[],params:[],t:d},x.set(C,u);let s=b(),L=s?.s==="ma:";if(L)s=b()||g(s,"Brak parametru.");while(s){if(!L&&!s.s.startsWith(":"))g(s,"Przed parametrami wpisz ma: lub użyj :nazwa.");let O=w(L?s:{...s,s:s.s.slice(1),k:ue.get(s.s.slice(1))});if(u.params.includes(O))g(s,"Powtórzony parametr.");if(u.params.push(O),s=b(),L&&s){if(s.s!==",")g(s,"Brak przecinka.");s=b()||g(s,"Brak parametru.")}}}else if(d.k==="już"){if(u===f||a[m-1]?.line===d.line||a[m+1]?.line===d.line)g(d,"Koniec procedury musi być w osobnym wierszu.");u.end=d,u=f}else u.body.push(d)}if(u!==f)g(u.t,"Brak już na końcu procedury.");function z(m){let d=new Set(m.params);return m.body.forEach((b,l)=>{if(b.k==="niech"&&m.body[l+1])d.add(m.body[l+1].s)}),d}let c=z(f);for(let m of[f,...x.values()]){let C=function(s,L){let O=[];while(l<d.length&&d[l].s!=="]"){let P=function(){let h=d[l]||i(),T=[],D=[],H=!0,q=0,W=!1,X=(p)=>p==="("?0:p.length===2?3:"*/".includes(p)?2:1;while(l<d.length){let p=d[l],n=p.s,y=n.replace(/^:/,"");if(H){if(n==="+"||n==="-"){D.push("u"+n),l++;continue}if(n==="("){q++,D.push(n),l++;continue}if(ia.test(n))T.push(Number(n));else if(p.k==="nrpowt"){if(!s)g(p,"nrpowt działa tylko w bloku powtorz.");W=!0,T.push({rep:!0})}else if(de.test(y)&&!ue.has(y)&&(b.has(y)||c.has(y)))W=!0,T.push({v:y});else g(p,de.test(y)&&!p.k?"Nieznana zmienna: "+y+".":"Oczekiwano liczby lub wyrażenia.");H=!1}else if(n===")"&&q){while(D.at(-1)!=="(")T.push(D.pop());D.pop(),q--}else if(p.binary){while(D.length&&X(D.at(-1))>=X(n))T.push(D.pop());D.push(n),H=!0}else break;l++}if(H)g(d[l]||d[l-1],"Brak wartości po operatorze.");if(q)g(d[l]||h,"Brak nawiasu ).");T.push(...D.reverse());let A={start:h,out:T,dynamic:W};return r.args.push(A),A},B=function(h=s){if(d[l]?.s!=="[")g(d[l]||R,"Brak bloku [ … ].");return C(h,d[l++])},R=d[l++],S=R.k,j=x.get(R.s),r={t:R,k:S,proc:j,args:[]},i=()=>g(d[l]||m.end||R,"Brak argumentu polecenia "+R.s+".");if(j)for(let h of j.params)P();else if(S==="niech"){let h=d[l++]||g(R,"Brak nazwy zmiennej.");if(r.id=w(h),x.has(r.id))g(h,"Nazwa należy do procedury.");P()}else if(S==="kolor"){let h=d[l++]||g(R,"Brak koloru.");if(!/^"#[0-9a-f]{6}"$/.test(h.s))g(h,'Wpisz kolor w formacie "#16866a".');r.color=h.s.slice(1,-1)}else if(S==="jeśli"||S==="jeżeli"){if(P(),!["<",">","=","<=",">=","<>"].includes(d[l]?.s))g(d[l]||R,"Brak porównania.");if(r.op=d[l++].s,P(),r.yes=B(),S==="jeżeli")r.no=B()}else if(["np","ws","pw","lw","grubosc","powtorz","gora","dol","pp","pl"].includes(S)){if(t==="2d"&&["gora","dol","pp","pl"].includes(S))g(R,"To polecenie wymaga trybu 3D.");let h=P();if(!h.dynamic&&(S==="grubosc"||S==="powtorz")){let T;try{T=ca(h)}catch{}if(T!==void 0)xa(S,h,T)}if(S==="powtorz")r.yes=B(!0)}else if(!["stop","dom","czyść","opu","pod"].includes(S))g(R,"Oczekiwano polecenia. Nie rozpoznano: "+R.s+".");O.push(r)}if(L){if(!d[l])g(L,"Brak nawiasu ].");l++}return O},d=m.body,b=z(m),l=0;m.code=C(!1)}return f.code}function xa(e,t,a){if(e==="grubosc"&&(!Number.isInteger(a)||a<1||a>12))g(t.start,"Grubość musi być liczbą całkowitą od 1 do 12.");if(e==="powtorz"&&(!Number.isInteger(a)||a<0||a>1e4))g(t.start,"Liczba powtórzeń musi być całkowita od 0 do 10 000.")}function ca(e,t,a,o){let f=[];for(let u of e.out){let x;if(typeof u==="number")x=u;else if(typeof u==="object"){if(x=u.rep?o:t.get(u.v)??a.get(u.v),x===void 0)g(e.start,"Zmienna "+u.v+" nie ma jeszcze wartości.")}else{let w=f.pop(),z=u.length===1?f.pop():0;if(u==="/"&&w===0)g(e.start,"Dzielenie przez zero.");x=u==="*"?z*w:u==="/"?z/w:u.endsWith("-")?z-w:z+w}if(!Number.isFinite(x))g(e.start,"Wynik nie jest liczbą skończoną.");f.push(x)}return f[0]}var ha=()=>({f:[0,1,0],u:[0,0,1],r:[1,0,0]});function pe(){return{...ha(),p:[0,0,0],down:!0,color:"#16866a",width:3,segments:[],error:null}}function _(e,t){let a=pe(),o=new Map,f=0;function u(c){if(++f>1e4)g(c,"Przekroczono limit 10 000 operacji.")}function*x(c,m=o,d=0,b=0){for(let l of c){let{t:C,k:s,proc:L,args:O}=l;u(C);let R=O.map((r)=>ca(r,m,o,d)),[S,j]=R;if(xa(s,O[0],S),(L||s==="powtorz")&&b>=32)g(C,"Limit 32 aktywnych wywołań i pętli.");if(s==="stop")return yield C,!0;if(L){yield C,yield*x(L.code,new Map(L.params.map((r,i)=>[r,R[i]])),0,b+1),u(C);continue}if(s==="powtorz"){yield C;for(let r=1;r<=S;r++){if(yield*x(l.yes,m,r,b+1))return!0;u(C)}continue}if(l.op){let r={"<":S<j,">":S>j,"=":S===j,"<>":S!==j,"<=":S<=j,">=":S>=j}[l.op]?l.yes:l.no;if(yield C,r){if(yield*x(r,m,d,b))return!0;u(C)}continue}if(s==="niech")m.set(l.id,S);else if(s==="pod"||s==="opu")a.down=s==="opu";else if(s==="kolor")a.color=l.color;else if(s==="grubosc")a.width=S;else if(s==="czyść")a.segments=[];else if(["np","ws","dom"].includes(s)){let r=s==="dom"?[0,0,0]:a.p.map((i,P)=>i+a.f[P]*(s==="np"?S:-S));if(r.some((i)=>Math.abs(i)>1e5))g(C,"Współrzędna poza zakresem ±100 000.");if(a.down&&r.some((i,P)=>i!==a.p[P])){if(a.segments.length>=1e4)g(C,"Limit 10 000 odcinków.");a.segments.push({from:a.p,to:r,color:a.color,width:a.width})}if(a.p=r,s==="dom")Object.assign(a,ha())}else{let[r,i]=["pw","lw"].includes(s)?"fr":["pp","pl"].includes(s)?"ur":"fu",P=S%360*Math.PI/180*(["lw","pl","dol"].includes(s)?-1:1),B=Math.cos(P),h=Math.sin(P);if(S%90===0)B=Math.round(B),h=Math.round(h);let T=a[r],D=a[i];a[r]=T.map((H,q)=>B*H+h*D[q]),a[i]=D.map((H,q)=>B*H-h*T[q])}yield C}}let w;try{if(e.length>50000){let c=e.slice(0,50000).split(`
`);g({line:c.length,column:c.at(-1).length+1},"Limit 50 000 znaków.")}w=x(qa(e,t))}catch(c){a.error=c}function z(){try{return w?.next().value}catch(c){a.error=c,w=null}}return{s:a,step:z,finish(){while(z());return a}}}function Z(e,t="2d"){let{segments:a,error:o}=_(e,t).finish();return{segments:a,error:o}}var ga=`; Kolorowy kwiat
grubosc 3

powtorz 24 [
  jeśli nrpowt = 1  [kolor "#ff633f"]
  jeśli nrpowt = 5  [kolor "#ffad16"]
  jeśli nrpowt = 9  [kolor "#23b578"]
  jeśli nrpowt = 13 [kolor "#119de5"]
  jeśli nrpowt = 17 [kolor "#8353ed"]
  jeśli nrpowt = 21 [kolor "#ee4792"]

  powtorz 2 [
    powtorz 12 [np 12 pw 5]
    pw 120
  ]
  pw 15
]`,me=[["Kwadrat",`; Cztery boki, cztery skręty.
kolor "#16866a"
grubosc 3
powtorz 4 [
  np 120
  pw 90
]`],["Gwiazda",`; Sekret gwiazdy? Kąt 144 stopni.
kolor "#c1763d"
grubosc 3
powtorz 5 [
  np 180
  pw 144
]`],["Rozeta",`; Obróć kwadrat i zobacz, co powstanie.
kolor "#16866a"
grubosc 2
powtorz 12 [
  powtorz 4 [
    np 100
    pw 90
  ]
  pw 30
]`],["Spirala",`; Każdy bok jest dłuższy od poprzedniego, kolory na zmianę.
grubosc 2
niech zmiana 1
powtorz 90 [
  jeżeli zmiana > 0 [kolor "#16866a"] [kolor "#c1763d"]
  niech zmiana -zmiana
  np nrpowt * 2.5
  pw 89
]`],["Wielokąty",`; Jedna procedura, wiele figur: kąt liczy się sam.
oto wielokąt ma: boki, bok
  powtorz boki [np bok pw 360 / boki]
już

grubosc 2
niech n 3
powtorz 7 [
  wielokąt n 60
  niech n n + 1
  pw 360 / 7
]`],["Drzewo",`; Rekurencja: gałąź rysuje dwie mniejsze gałęzie.
oto gałąź ma: dł
  jeśli dł < 6 [stop]
  jeżeli dł > 30 [kolor "#6b4f2a" grubosc 3] [kolor "#2f8f4e" grubosc 1]
  np dł
  lw 25
  gałąź dł * 0.7
  pw 50
  gałąź dł * 0.7
  lw 25
  pod ws dł opu
już

pod ws 120 opu
gałąź 90`],["Śnieżynka",`; Krzywa Kocha: każdy odcinek dzieli się na cztery.
oto koch ma: dł, poziom
  jeśli poziom = 0 [np dł stop]
  koch dł / 3 poziom - 1
  lw 60
  koch dł / 3 poziom - 1
  pw 120
  koch dł / 3 poziom - 1
  lw 60
  koch dł / 3 poziom - 1
już

kolor "#2b6fb3"
grubosc 1
pod pw 90 ws 135 lw 90 np 80 opu
powtorz 3 [
  koch 270 4
  pw 120
]`],["Schody",`; Żółw wspina się w przestrzeni.
kolor "#16866a"
grubosc 4
powtorz 6 [
  np 35
  gora 90
  np 20
  dol 90
]`],["Sześcian",`; Dwa kwadraty połączone krawędziami.
kolor "#16866a"
grubosc 3
powtorz 4 [np 100 pw 90]
gora 90 np 100 dol 90
powtorz 4 [np 100 pw 90]
powtorz 4 [
  np 100
  dol 90 np 100
  pod ws 100 opu
  gora 90 pw 90
]`],["Pierścień",`; Okrąg przechylony o 30 stopni.
kolor "#a478c0"
grubosc 3
gora 30
powtorz 36 [np 12 pw 10]`],["Kula",`; Dwanaście okręgów, każdy przechylony o 15 stopni.
grubosc 2
niech zmiana 1
powtorz 12 [
  jeżeli zmiana > 0 [kolor "#16866a"] [kolor "#2b6fb3"]
  niech zmiana -zmiana
  powtorz 36 [np 10 gora 10]
  pp 15
]`],["Helisa",`; Spirala wznosi się ku górze.
kolor "#c1763d"
grubosc 3
powtorz 120 [
  np 10
  pw 15
  gora 90 np 1.5 dol 90
]`],["Drzewo 3D",`; Drzewo w przestrzeni: gałęzie obracają się wokół pnia.
oto gałąź ma: dł
  jeśli dł < 8 [stop]
  jeżeli dł > 30 [kolor "#6b4f2a" grubosc 3] [kolor "#2f8f4e" grubosc 1]
  np dł
  powtorz 3 [
    gora 35
    gałąź dł * 0.6
    dol 35
    pp 120
  ]
  pod ws dł opu
już

gora 90
gałąź 70`],["Kolorowy kwiat",`; Kolorowy kwiat
grubosc 3

powtorz 24 [
  jeśli nrpowt = 1  [kolor "#ff633f"]
  jeśli nrpowt = 5  [kolor "#ffad16"]
  jeśli nrpowt = 9  [kolor "#23b578"]
  jeśli nrpowt = 13 [kolor "#119de5"]
  jeśli nrpowt = 17 [kolor "#8353ed"]
  jeśli nrpowt = 21 [kolor "#ee4792"]

  powtorz 2 [
    powtorz 12 [np 12 pw 5]
    pw 120
  ]
  pw 15
]`]].map(([e,t],a)=>({title:e,source:t,mode:a>=7&&a<13?"3d":"2d",id:e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f ]/g,"").replace("ł","l")}));var Ra=["      ####      ","     #gggg#     ","     #kggk#     ","  ## #gggg# ##  "," #gg######gggg# "," #g#llggggll#g# "," ##lg#dddd#gl## ","  #g#dddddd#g#  ","  #g#ddggdd#g#  ","  #g#dddddd#g#  "," ##lg#dddd#gl## "," #g#llggggll#g# "," #gg########gg# ","  ##   ##   ##  "];function Je(e){let t={"#":"#172019",k:"#112316",g:"#71da59",l:"#bcf26c",d:"#24964f"};Ra.forEach((a,o)=>[...a].forEach((f,u)=>{if(f!==" ")e.fillStyle=t[f],e.fillRect(u-8,o-7,1,1)}))}function wa(e,t){let a=e.getContext("2d"),o,f,u=0.62,x=0.49,w=0,z=0,c=1,m=!0,d=!0,b=[0,0,0],l=()=>t().mode==="3d";function C([r,i,P]){if(!l())return[r,-i,P];let B=-r*Math.sin(u)+i*Math.cos(u);return[r*Math.cos(u)+i*Math.sin(u),-B*Math.sin(x)-P*Math.cos(x),-B*Math.cos(x)+P*Math.sin(x)]}function s(r=!1){if(r)u=0.62,x=0.49;w=z=0,d=!0;let i=[1/0,1/0,1/0],P=i.map((n)=>-n);function B(n){n.forEach((y,G)=>{i[G]=Math.min(i[G],y),P[G]=Math.max(P[G],y)})}let h=t().s;B(h.p);for(let n of h.segments)B(n.from),B(n.to);b=i.map((n,y)=>(n+P[y])/2);let T=C(b),D=1/0,H=1/0,q=-1/0,W=-1/0;function X(n){let[y,G]=C(n);D=Math.min(D,y),q=Math.max(q,y),H=Math.min(H,G),W=Math.max(W,G)}X(h.p);for(let n of h.segments)X(n.from),X(n.to);let A=(q-D)/2,p=(W-H)/2;c=!A&&!p?1:Math.min(6,o*0.39/A,f*0.36/p,Math.max(28,f/2-54)/p),w=(T[0]-(q+D)/2)*c,z=(T[1]-(H+W)/2)*c,L()}function L(r=!1){let{s:i,dark:P}=t(),B=C(b),h=(A)=>{let[p,n,y]=C(A);return[o/2+w+(p-B[0])*c,f/2+z+(n-B[1])*c,y]},T=h([0,0,0]);a.fillStyle=P?"#202322":"#fffefa",a.fillRect(0,0,o,f);function D(A,p,n,y=1){a.beginPath(),a.moveTo(A[0],A[1]),a.lineTo(p[0],p[1]),a.lineWidth=y,a.strokeStyle=n,a.stroke()}if(a.lineCap="round",!r){let A=P?"#434842":"#d6d6cb";if(!l()&&m){let p=22*c;while(p<16)p*=2;while(p>30)p/=2;a.fillStyle=A,a.beginPath();for(let n=T[0]%p;n<o;n+=p)for(let y=T[1]%p;y<f;y+=p)a.moveTo(n+1,y),a.arc(n,y,1,0,Math.PI*2);a.fill()}if(l()){let p=25;while(p*c<20)p*=2;while(p*c>40)p/=2;let n=p*22;if(m)for(let y=-22;y<=22;y++)D(h([y*p,-n,0]),h([y*p,n,0]),A,0.7),D(h([-n,y*p,0]),h([n,y*p,0]),A,0.7);["#d9574d","#229965","#4786e0"].forEach((y,G)=>{let oa=[0,0,0];oa[G]=Math.min(o,f)*0.32/c;let Se=h(oa);D(T,Se,y,1.7),a.fillStyle=y,a.font="bold 14px sans-serif",a.fillText("XYZ"[G],Se[0]+5,Se[1]-5)})}else{let[p,n]=T;D([p-7,n],[p+7,n],"#86887c",1.5),D([p,n-7],[p,n+7],"#86887c",1.5)}}let H=i.segments.map((A)=>[h(A.from),h(A.to),A.color,A.width]);if(l())H.sort((A,p)=>A[0][2]+A[1][2]-p[0][2]-p[1][2]);for(let A of H)D(...A);if(r)return;let q=h(i.p),[W,X]=C(i.f);if(a.save(),a.translate(Math.round(q[0]),Math.round(q[1])),a.rotate(Math.atan2(W,-X)),a.scale(2,2),Je(a),a.restore(),l())for(let[A,p]of[[i.f,"#17b550"],[i.u,"#446fff"],[i.r,"#ef4624"]]){let[n,y]=C(A);D(q,[q[0]+n*27,q[1]+y*27],p,3)}document.querySelector("#zoom").textContent=+(100*c).toFixed(c<0.01?2:0)+"%",document.querySelector("#coords").textContent=i.p.slice(0,l()?3:2).map((A,p)=>"XYZ"[p]+": "+Number(A.toFixed(1))).join("   ")}function O(r,i=0,P=0){d=!1;let B=Math.max(0.00001,Math.min(100,c*r))/c;w=(w-i)*B+i,z=(z-P)*B+P,c*=B,L()}function R(r,i,P){if(d=!1,l()&&!P)u+=r*0.009,x=Math.max(-1.56,Math.min(1.56,x+i*0.009));else w+=r,z+=i;L()}let S=new Map;e.onpointerdown=(r)=>{e.setPointerCapture(r.pointerId),S.set(r.pointerId,r)},e.onlostpointercapture=(r)=>S.delete(r.pointerId),e.onpointermove=(r)=>{let i=S.get(r.pointerId);if(!i)return;S.set(r.pointerId,r);let P=[...S.values()].find((B)=>B!==r);if(P){let B=(h)=>Math.max(1,Math.hypot(h.clientX-P.clientX,h.clientY-P.clientY));O(B(r)/B(i))}R((r.clientX-i.clientX)/S.size,(r.clientY-i.clientY)/S.size,P||r.shiftKey||r.buttons===2)},e.oncontextmenu=(r)=>r.preventDefault(),e.onwheel=(r)=>{r.preventDefault(),O(Math.exp(-r.deltaY*0.0015),r.offsetX-o/2,r.offsetY-f/2)},e.onkeydown=(r)=>{let i=r.key;if(i.startsWith("Arrow"))r.preventDefault(),R((i==="ArrowLeft"?-1:i==="ArrowRight"?1:0)*20,(i==="ArrowUp"?-1:i==="ArrowDown"?1:0)*20,r.shiftKey)};function j(){o=e.clientWidth,f=e.clientHeight;let r=Math.max(2,devicePixelRatio);if(e.width=o*r,e.height=f*r,a.scale(r,r),d)s();else L()}return new ResizeObserver(j).observe(e),j(),{fit:s,draw:L,zoom:O,actual(){O(1/c)},toggle(){return m=!m,L(),m},png(){L(!0);let r=e.toDataURL();return L(),r}}}var va=[["Idź naprzód o podaną odległość.","np 80"],["Cofnij się.","ws 20"],["Skręć w prawo o podany kąt w stopniach.","pw 90"],["Skręć w lewo.","lw 45"],["Podnieś pisak, żeby poruszać się bez rysowania.","pod np 30"],["Opuść pisak.","opu np 40"],["Wybierz kolor pisaka. Podaj sześć cyfr szesnastkowych w cudzysłowie.",'kolor "#16866a"'],["Ustaw grubość pisaka na liczbę całkowitą od 1 do 12.","grubość 4"],["Powtórz blok od 0 do 10 000 razy. Liczba musi być całkowita.","powtórz 4 [np 80 pw 90]"],["Przypisz wartość zmiennej.","niech bok 50 np bok"],["Wykonaj blok, gdy warunek jest prawdziwy.","jeśli 2 < 5 [np 20]"],["Wybierz pierwszy blok dla prawdy, drugi dla fałszu.","jeżeli 3 = 4 [pw 90] [lw 90]"],["Zakończ bieżące wywołanie procedury lub cały program poza procedurą.","np 50 stop np 30"],["Wróć do początku i przywróć orientację. Opuszczony pisak rysuje drogę powrotną.","np 40 pw 90 np 20 dom"],["Usuń tylko rysunek. Pozycja, kierunek i pisak pozostają bez zmian.","np 20 czyść np 10"],["3D · Unieś głowę o podany kąt.","góra 45 np 50"],["3D · Skieruj głowę w dół.","dół 30 np 80"],["3D · Obróć grzbiet w prawo wokół kierunku marszu.","pp 90 góra 30 np 70"],["3D · Obróć grzbiet w lewo.","pl 45 pw 90 np 80"],["Numer bieżącego obiegu od 1. Tej wartości używaj tylko wewnątrz zapisanego bloku pętli. Liczy się najbliższa pętla w kodzie tej samej procedury.","powtorz 8 [np nrpowt * 5 pw 90]"],["Rozpocznij definicję procedury w nowym wierszu.",`oto bok ma: długość
  np długość
już
bok 30`],["Zakończ definicję w osobnym wierszu.",`oto krok
  np 20
już
krok`]],Ca=`<h3>Pierwsze kroki</h3>
Żółw startuje w punkcie (0, 0, 0), patrzy wzdłuż +Y i rysuje zieloną linię o grubości 3. Oś X biegnie w prawo, a Z wychodzi z kartki. Odstępy oddzielają polecenia. Wielkość liter nie ma znaczenia. Średnik zaczyna komentarz do końca wiersza.
<code>np 80 pw 90 np 40 ; zakręt</code>
<h3>Wyrażenia i warunki</h3>
Liczby zapisuj dziesiętnie z kropką, np. 12.5 lub .5. Nawiasy zmieniają kolejność działań. Mnożenie i dzielenie mają pierwszeństwo przed dodawaniem i odejmowaniem. Przy równym priorytecie licz od lewej. Po obu stronach operatora zostaw odstęp albo pomiń oba odstępy. Znaki + i − przed wartością można łączyć. Porównuj dokładnie za pomocą &lt; &gt; = &lt;= &gt;= &lt;&gt; (różne).
<code>np -(2 - 7) * 4
jeśli 10/2 &lt;&gt; 3 [pw 60]</code>
<h3>Zmienne i procedury</h3>
Nazwy twórz z liter, cyfr i podkreśleń, bez cyfry na początku i bez słów zastrzeżonych. Zmienna nie może mieć nazwy procedury. Nadaj wartość przed odczytem. Poza procedurą zmienne są globalne. W procedurze przypisanie tworzy lub zmienia lokalną wartość, która zasłania globalną do końca wywołania. Parametry też można zmieniać.
<p>Definicje umieszczaj poza blokami, przed lub po wywołaniu, każdą tylko raz. Po nazwie procedury wpisz ma: i parametry rozdzielone przecinkami albo użyj zapisu :bok :kąt. Przy wywołaniu podaj po jednym wyrażeniu na parametr, oddzielając je spacjami. Procedury mogą wywoływać siebie i nie zwracają wartości.</p>
<code>oto schodek ma: bok, kąt
  np :bok pw kąt np bok lw kąt
już
powtórz 3 [schodek 10 * 2 90]</code>
<h3>Polecenia i warianty nazw</h3>
${va.map(([e,t],a)=>"<section><b>"+Ke[a].split(" ").join(" · ")+"</b><br>"+e+"<code>"+t+"</code></section>").join("")}
<h3>Limity</h3>
50 000 znaków, 10 000 tokenów (także operatory, przecinki i nawiasy), 32 poziomy bloków, 32 aktywne pętle i wywołania łącznie, 10 000 zachowanych odcinków. Każda współrzędna od −100 000 do 100 000.
<p>Limit 10 000 operacji obejmuje każde polecenie, w tym przypisanie, warunek, pętlę i wywołanie, oraz zakończenie obiegu, bloku warunkowego lub wywołania. Wyrażenia nie kosztują operacji. Błąd składni zatrzyma program przed startem. Błąd w trakcie pracy, np. dzielenie przez zero, zachowa dotychczasowy rysunek.</p>`,ka=`<p>Ctrl / ⌘ + Enter — uruchom od początku<br>F8 — wykonaj krok<br>F9 — wstrzymaj lub wznów<br>Shift + F8 — resetuj<br>Esc — zamknij okno lub zmniejsz obszar rysunku</p>
<h3>Widok</h3>Przeciągaj lub użyj strzałek po ustawieniu fokusu na rysunku. W 3D obracasz w ten sposób kamerę. Przytrzymaj Shift albo przeciągnij dwoma palcami, aby ją przesunąć. Powiększaj kółkiem myszy lub rozsuń palce. Przycisk z procentami ustawia skalę 100%.
<p>W 3D zielona linia żółwia wskazuje kierunek ruchu, niebieska grzbiet, a czerwona prawy bok.</p>`;var k=(e)=>document.querySelector(e),F=(e,t)=>k("#"+e).onclick=t;function ya(){document.querySelectorAll("button[data-icon]").forEach((e)=>{let t=document.createElement("i");t.dataset.icon=e.dataset.icon.replace("share-2","share2"),delete e.dataset.icon,e.prepend(t)}),Xe({nameAttr:"data-icon",icons:{Blocks:Pe,Trophy:Ie,BookOpen:ze,Moon:Re,Sun:Ve,Share2:Ee,SquareTerminal:le,FolderOpen:Ae,Download:Le,Trash2:se,Play:He,Pause:ve,StepForward:Ge,RotateCcw:Oe,Gauge:Me,Square:We,Box:be,Grid3x3:Y,ImageDown:Be,Maximize:Fe,Minimize:Te,Minus:qe,Plus:Ue,Scan:je,Keyboard:De,X:Ne}})}document.querySelectorAll("button[title]").forEach((e)=>e.ariaLabel=e.title);ya();var Qe=k("#logo").getContext("2d");Qe.translate(24,21);Qe.scale(3,3);Je(Qe);var M=k("#source"),ae=k("#syntax"),Pa=k("#gutter"),N=k("dialog"),Sa=k("article"),ee=k("#task");function he(e,t){try{return localStorage.getItem("logo:"+e)??t}catch{return t}}function xe(e,t){try{localStorage.setItem("logo:"+e,t)}catch{k("#status").textContent="Zapis lokalny niedostępny"}}var v=he("mode","2d"),U=pe(),J=!1,V,ge,I=!1,K,te=null,E=wa(k("#drawing"),()=>({mode:v,s:U,dark:J}));function Ye(e,t,a){let o=k("#"+e);o.innerHTML='<i data-icon="'+t+'"></i>',o.title=o.ariaLabel=a,ya()}var za=matchMedia("(prefers-color-scheme:dark)");function $e(){J=he("theme",za.matches?"dark":"light")==="dark",document.documentElement.classList.toggle("dark",J),Ye("theme",J?"sun":"moon",J?"Jasny motyw":"Ciemny motyw"),E.draw()}$e();za.onchange=$e;F("theme",()=>{xe("theme",J?"light":"dark"),$e()});function we(e,t){k("#heading").textContent=e,Sa.innerHTML=t,N.showModal(),Sa.scrollTop=0}F("close",()=>N.close());N.onclick=(e)=>{if(e.target===N){let t=N.getBoundingClientRect();if(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)N.close()}};F("keys",()=>we("Skróty klawiszowe",ka));F("guide",()=>we("Polecenia Logo",Ca));var ie=(e)=>e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function _e(){ae.scrollTop=Pa.scrollTop=M.scrollTop,ae.scrollLeft=M.scrollLeft}M.onscroll=_e;function Ce(){let e=U.error,t=M.value.split(`
`);if(Pa.textContent=t.map((a,o)=>o+1).join(`
`),ae.innerHTML=t.map((a,o)=>{let f=e?.line===o+1?e.column-1:-1,u="",x=0;function w(z,c){let m=a.slice(z,c);if(f>=z&&f<c)return ie(a.slice(z,f))+"<mark>"+ie(a[f])+"</mark>"+ie(a.slice(f+1,c));return ie(m)}for(let z of a.matchAll(Ze)){let c=z.index,m=c+z[0].length;u+=w(x,c)+'<span class="'+na(z[0])+'">'+w(c,m)+"</span>",x=m}return"<div>"+(u+w(x,a.length)+(f>=a.length?"<mark> </mark>":"")||" ")+"</div>"}).join(""),k("#msg").hidden=!e,k("#msg").textContent=e?"Wiersz "+e.line+", kolumna "+e.column+" · "+e.message:"",M.setAttribute("aria-invalid",!!e),e)ba(e.line,!0);_e()}function ba(e,t=!1){if(K?.classList.remove("active"),K=ae.children[e-1],!K)return;K.classList.add("active");let a=K.offsetTop;if(a<M.scrollTop||a+K.offsetHeight>M.scrollTop+M.clientHeight)M.scrollTop=a-M.clientHeight/2;if(t){let o=ae.querySelector("mark");if(o)M.scrollLeft=o.offsetLeft-M.clientWidth/2}_e()}function re(e){k("#status").textContent=U.error?"Błąd programu":e,k("#status").classList.toggle("bad",!!U.error),k("#pause").disabled=!V,k("#step").disabled=!!V&&!I,k("#play").disabled=!!V&&!I;let t=I?"Wznów":"Pauza";if(k("#pause").title!==t)Ye("pause",I?"play":"pause",t)}function oe(){clearTimeout(ge),V=null,I=!1,K?.classList.remove("active")}function ea(){oe(),U=pe(),Ce(),re("Gotowy"),E.fit(!0)}function La(){xe(v,M.value),xe("mode",v)}M.oninput=()=>{oe(),U.error=null,Ce(),re("Zmieniono kod"),La(),k("#verdict")?.replaceChildren()};function aa(){oe(),Ce(),re("Gotowy"),E.fit()}function Aa(){oe(),U=_(M.value,v).finish(),aa()}var Ha=[0.125,0.25,0.5,1,2,4,16];function ne(){return Ha[k("#speed").value]}k("#speed").oninput=()=>k("#rate").value=String(ne()).replace(".",",")+"×";function ta(e=!1){let t;for(let a=0;a<(e?1:Math.max(1,ne()*2));a++)if(t=V.step(),!t){aa();return}if(ba(t.line),E.draw(),!e)ge=setTimeout(()=>ta(),Math.max(16,ne()<1?40/ne():18))}function ce(e=!1){if(clearTimeout(ge),!e||!V){if(oe(),V=_(M.value,v),U=V.s,Ce(),U.error){aa();return}U=_(M.value,v).finish(),E.fit(),U=V.s}I=e,re(e?"Wstrzymano":"Rysowanie"),ta(e)}function Ma(){if(!V)return;if(I=!I,clearTimeout(ge),re(I?"Wstrzymano":"Rysowanie"),!I)ta()}F("play",()=>ce());F("step",()=>ce(!0));F("pause",Ma);F("reset",ea);document.onkeydown=(e)=>{if(N.open)return;if(e.key==="Escape"&&k("#board").classList.contains("big"))k("#full").click();else if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))ce();else if(e.key==="F8")e.shiftKey?ea():ce(!0);else if(e.key==="F9")Ma();else return;e.preventDefault()};function ke(e){return he(e,e==="2d"?ga:me[8].source)}function Q(e,t,a=!0){if(te=null,ee.hidden=!0,ee.replaceChildren(),v=t,M.value=e,M.scrollTop=M.scrollLeft=0,k("#flat").setAttribute("aria-pressed",v==="2d"),k("#space").setAttribute("aria-pressed",v==="3d"),a)La();Aa(),E.fit(!0)}function ra(e,t){let a=t===v?M.value:ke(t);if(a!==e&&a&&!me.some((o)=>o.source===a)&&!confirm("Zastąpić zapisany szkic "+t.toUpperCase()+"? Aby go zachować, anuluj i pobierz plik .logo."))return!1;return N.close(),Q(e,t),!0}F("flat",()=>{if(v!=="2d")Q(ke("2d"),"2d")});F("space",()=>{if(v!=="3d")Q(ke("3d"),"3d")});F("erase",()=>{if(!M.value||confirm("Usunąć cały kod z edytora?"))M.value="",M.oninput(),ea(),M.focus()});F("plus",()=>E.zoom(1.25));F("minus",()=>E.zoom(0.8));F("zoom",E.actual);F("fit",()=>E.fit(!0));F("grid",()=>k("#grid").setAttribute("aria-pressed",E.toggle()));F("full",()=>{let e=k("#board").classList.toggle("big");Ye("full",e?"minimize":"maximize",e?"Zmniejsz obszar rysunku":"Powiększ obszar rysunku");for(let t of document.querySelectorAll("header,#panel,footer"))t.inert=e});function Ba(e,t){let a=document.createElement("a");a.download="Logomocja-"+v+"."+t,a.href=e,a.click()}F("png",()=>Ba(E.png(),"png"));F("save",()=>{let e=URL.createObjectURL(new Blob([M.value],{type:"text/plain;charset=utf-8"}));Ba(e,"logo"),setTimeout(()=>URL.revokeObjectURL(e),2000)});F("files",()=>k("#file").click());k("#file").onchange=async(e)=>{let t=e.target.files[0];if(!t)return;e.target.value="";let a=await t.text();ra(a,t.name.endsWith("-3d.logo")?"3d":t.name.endsWith("-2d.logo")?"2d":v==="2d"&&Z(a,"2d").error&&!Z(a,"3d").error?"3d":v)};F("share",()=>{we("Udostępnij program",'<p>Link zawiera kod i tryb rysowania. Osoba, która go otworzy, zobaczy gotowy rysunek.</p><input aria-label="Link do programu" readonly><button class="primary">Kopiuj link</button>');let e=k("article input");e.value=location.href.split("#")[0]+"#"+v+"="+encodeURIComponent(M.value),k("article button").onclick=async(t)=>{let a=t.currentTarget;e.select();try{await navigator.clipboard.writeText(e.value),a.textContent="Skopiowano"}catch{a.textContent=document.execCommand("copy")?"Skopiowano":"Skopiuj zaznaczony link"}}});var Ua=[["Odcinek","Narysuj odcinek o długości 100 w górę.","np 100"],["Kąt prosty","Idź 80 w górę, potem 60 w prawo.","np 80 pw 90 np 60"],["Kwadrat","Bok 100. Zacznij w lewym dolnym rogu.","powtorz 4 [np 100 pw 90]"],["Trójkąt","Trójkąt równoboczny o boku 90. Zacznij w górę i skręcaj w prawo.","powtorz 3 [np 90 pw 120]"],["Schodki","Trzy stopnie. Każdy po 40 w górę i 40 w prawo.","powtorz 3 [np 40 pw 90 np 40 lw 90]"],["Sześciokąt","Bok 60. Zacznij w górę i skręcaj w prawo.","powtorz 6 [np 60 pw 60]"]].map(([e,t,a],o)=>({title:e,desc:t,source:a,id:o,mode:"2d"}));function Oa(){Aa();let e=U.segments,t=Z(te.source).segments,a=(f,u)=>f.every((x,w)=>Math.abs(x-u[w])<0.5),o=e.length===t.length&&t.every((f)=>e.some((u)=>a(f.from,u.from)&&a(f.to,u.to)||a(f.from,u.to)&&a(f.to,u.from)));if(k("#verdict").textContent=U.error?"Popraw błąd w kodzie.":o?"Brawo! Rysunek zgodny ze wzorem.":e.length!==t.length?"Liczba odcinków: "+e.length+". Potrzeba "+t.length+".":"Sprawdź położenie i długość odcinków.",k("#verdict").scrollIntoView({block:"nearest"}),!U.error&&o)xe("done"+te.id,"1")}function ja(e){if(!ra("","2d"))return;te=e,ee.hidden=!1,ee.innerHTML="<b>"+e.title+"</b> · "+e.desc+' <button id="check">Sprawdź</button><button id="exit">Zakończ</button><div id="verdict" role="status"></div>',F("check",Oa),F("exit",()=>{te=null,ee.hidden=!0}),M.focus()}function Da(e){we(e?"Wyzwania":"Przykłady",(e?"<p>Rysuj od punktu startowego. Każdy bok narysuj jednym odcinkiem. Kolor i kolejność są dowolne.</p>":"")+'<div class="list"></div>');for(let t of e?Ua:me){let a=document.createElement("button");a.className="item",a.id="entry-"+t.id,a.textContent=t.title+" · "+(e?he("done"+t.id)?"Ukończono":"Zadanie "+(t.id+1):t.mode.toUpperCase());let o=document.createElement("canvas");o.width=300,o.height=180,a.prepend(o);let f=o.getContext("2d"),u=Z(t.source,t.mode).segments,x=([s,L,O])=>t.mode==="3d"?[s*0.8-L*0.6,s*0.3+L*0.4-O*0.87]:[s,-L],w=u.flatMap((s)=>[x(s.from),x(s.to)]),z=w.map((s)=>s[0]),c=w.map((s)=>s[1]),m=Math.min(...z),d=Math.min(...c),b=Math.max(...z)-m,l=Math.max(...c)-d,C=Math.min(260/b,155/l);f.translate(150-(m+b/2)*C,90-(d+l/2)*C);for(let s of u)f.beginPath(),f.moveTo(...x(s.from).map((L)=>L*C)),f.lineTo(...x(s.to).map((L)=>L*C)),f.strokeStyle=s.color,f.lineWidth=s.width+1,f.stroke();if(e)f.fillStyle="#ff7644",f.beginPath(),f.arc(0,0,6,0,Math.PI*2),f.fill();a.onclick=()=>e?ja(t):ra(t.source,t.mode),k(".list").append(a)}}F("challenges",()=>Da(!0));F("examples",()=>Da(!1));function Fa(){let e=location.hash.match(/^#([23]d)=(.*)$/);if(e)try{Q(decodeURIComponent(e[2]),e[1],!1),history.replaceState(null,"",location.href.split("#")[0]);return}catch{}Q(ke(v),v)}Fa();window.onhashchange=Fa;window.logomocja={version:"1.0.0",run:Z,async open(e,t){return N.close(),Q(e,t),await document.fonts.ready,await new Promise((a)=>requestAnimationFrame(()=>requestAnimationFrame(a))),{segments:U.segments,error:U.error}}};
