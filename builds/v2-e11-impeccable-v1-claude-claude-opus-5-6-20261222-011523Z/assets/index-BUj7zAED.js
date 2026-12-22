(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{id:`trojkat`,name:`Trójkąt`,mode:`2d`,level:`łatwe`,task:`Narysuj trójkąt równoboczny o boku 120. Pierwszy bok prowadzi prosto w górę, a wnętrze jest po prawej stronie żółwia.`,hint:`Żółw skręca o kąt zewnętrzny. Trzy takie skręty dają razem 360 stopni.`,starter:`; Trójkąt równoboczny, bok 120.
np 120
`,solution:`powtorz 3 [np 120 pw 120]`},{id:`schodki`,name:`Schodki`,mode:`2d`,level:`łatwe`,task:`Narysuj pięć schodków w prawo i w górę. Każdy ma 30 wysokości i 30 szerokości. Zacznij od kroku w górę.`,hint:`Jeden schodek to dwa ruchy i dwa skręty: raz w prawo, raz w lewo. Resztę zrobi powtorz.`,starter:`; Pięć schodków, każdy 30 na 30.
`,solution:`powtorz 5 [np 30 pw 90 np 30 lw 90]`},{id:`sciezka`,name:`Ścieżka na mapie`,mode:`2d`,level:`łatwe`,task:`Narysuj prosto w górę linię przerywaną: osiem kresek po 15, a między nimi przerwy po 10.`,hint:`pod podnosi pisak, opu go opuszcza. Z podniesionym pisakiem żółw idzie bez śladu.`,starter:`; Osiem kresek po 15, przerwy po 10.
`,solution:`powtorz 8 [np 15 pod np 10 opu]`},{id:`domek`,name:`Domek`,mode:`2d`,level:`średnie`,task:`Narysuj kwadrat o boku 100 z lewym dolnym rogiem w początku układu. Na jego górnym boku postaw dach: trójkąt równoboczny o boku 100.`,hint:`Po narysowaniu kwadratu wróć na lewy górny róg. Lewa ściana dachu odchyla się od pionu o 30 stopni.`,starter:`; Ściany, a potem dach.
powtorz 4 [np 100 pw 90]
`,solution:`powtorz 4 [np 100 pw 90] np 100 pw 30 powtorz 3 [np 100 pw 120]`},{id:`kwadraty`,name:`Rosnące kwadraty`,mode:`2d`,level:`średnie`,task:`Narysuj sześć kwadratów o wspólnym lewym dolnym rogu. Boki mają długość 20, 40, 60, 80, 100 i 120.`,hint:`nrpowt podaje numer powtórzenia. Zapisz długość boku w zmiennej, zanim zaczniesz wewnętrzne powtórzenie.`,starter:`; Sześć kwadratów z jednego rogu.
powtorz 6 [
  niech bok nrpowt * 20
]
`,solution:`powtorz 6 [niech bok nrpowt * 20 powtorz 4 [np bok pw 90]]`},{id:`sierpinski`,name:`Trójkąt Sierpińskiego`,mode:`2d`,level:`trudne`,task:`Narysuj trójkąt Sierpińskiego o boku 240. Podziel go trzy razy, tak żeby najmniejsze trójkąty miały bok 30. Zacznij od boku skierowanego w górę, z wnętrzem po prawej.`,hint:`Procedura rysuje trzy razy samą siebie z połową boku. Po każdej kopii żółw przechodzi cały bok i skręca o 120 stopni.`,starter:`; Procedura, która wywołuje samą siebie.
oto trojkat ma: bok
  powtorz 3 [np bok pw 120]
już

trojkat 240
`,solution:`oto s ma: bok, poziom
  jeśli poziom = 0 [powtorz 3 [np bok pw 120] stop]
  powtorz 3 [s bok / 2 poziom - 1 pod np bok opu pw 120]
już
s 240 3`},{id:`naroznik`,name:`Narożnik pokoju`,mode:`3d`,level:`łatwe`,task:`Z początku układu poprowadź trzy krawędzie po 100: do przodu, w prawo i w górę.`,hint:`Po każdej krawędzi wróć poleceniem ws 100 albo dom. W górę celuje się poleceniem gora 90.`,starter:`; Trzy krawędzie z jednego punktu.
np 100 ws 100
`,solution:`np 100 ws 100 pw 90 np 100 ws 100 lw 90 gora 90 np 100`},{id:`brama`,name:`Trzy bramy`,mode:`3d`,level:`średnie`,task:`Ustaw trzy bramy, jedną za drugą, co 60 do przodu. Każda stoi pionowo i składa się z lewego słupka 80, poprzeczki 60 w prawo i prawego słupka 80. Nie rysuj linii na ziemi.`,hint:`Postaw żółwia poleceniem gora 90 i rysuj jak na ścianie. Skręty pw prowadzą go wtedy po pionowej płaszczyźnie.`,starter:`; Jedna brama, a potem dwie następne.
gora 90
np 80
`,solution:`powtorz 3 [gora 90 np 80 pw 90 np 60 pw 90 np 80 pod pw 90 np 60 pw 90 dol 90 np 60 opu]`}],t=6e3,n=e=>Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1],e.to[2]-e.from[2]);function r(e,t){let n=[t.to[0]-t.from[0],t.to[1]-t.from[1],t.to[2]-t.from[2]],r=[e[0]-t.from[0],e[1]-t.from[1],e[2]-t.from[2]],i=n[0]**2+n[1]**2+n[2]**2,a=i?Math.max(0,Math.min(1,(n[0]*r[0]+n[1]*r[1]+n[2]*r[2])/i)):0;return(r[0]-n[0]*a)**2+(r[1]-n[1]*a)**2+(r[2]-n[2]*a)**2}function i(e,i){let a=e.reduce((e,t)=>e+n(t),0),o=Math.max(1,a/t),s=0,c=0,l=null,u=1;for(let t of e){let e=Math.max(1,Math.ceil(n(t)/o));for(let n=0;n<=e;n++){let a=n/e,o=[0,1,2].map(e=>t.from[e]+(t.to[e]-t.from[e])*a);s++;let d=1/0;for(let e of i)if((d=Math.min(d,r(o,e)))<=1)break;d<=1||(c++,d>u&&(u=d,l=o))}}return{share:s?c/s:0,at:l}}function a(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let{from:r,to:i}of e)for(let e of[r,i])for(let r=0;r<3;r++)t[r]=Math.min(t[r],e[r]),n[r]=Math.max(n[r],e[r]);return{min:t,max:n}}var o=(e,t)=>!i(e,t).at&&!i(t,e).at,s=(e,t)=>`(${e.slice(0,t?3:2).map(e=>Math.round(e)+0).join(`, `)})`,c=e=>`${Math.max(1,Math.round(e*100))}%`;function l(e,t,n,r=!1){if(n)return{pass:!1,reason:`Program zatrzymał błąd w wierszu ${n.line}: ${n.message}`};if(!t.length)return{pass:!1,reason:`Program niczego nie narysował. Użyj np, żeby poprowadzić linię.`};let l=i(e,t),u=i(t,e);if(!l.at&&!u.at)return{pass:!0,reason:`Rysunek zgadza się ze wzorem.`};let d=a(e),f=a(t),p=d.min.map((e,t)=>e-f.min[t]);if(o(t.map(e=>({...e,from:e.from.map((e,t)=>e+p[t]),to:e.to.map((e,t)=>e+p[t])})),e))return{pass:!1,reason:`Kształt jest dobry, ale stoi w złym miejscu. Przesuń go o ${s(p,r)}.`};let m=e=>Math.hypot(...e.max.map((t,n)=>t-e.min[n])),h=m(d)/m(f),g=t.map(e=>({...e,from:e.from.map((e,t)=>(e-f.min[t])*h+d.min[t]),to:e.to.map((e,t)=>(e-f.min[t])*h+d.min[t])}));return Number.isFinite(h)&&o(g,e)?{pass:!1,reason:`Kształt jest dobry, ale ma zły rozmiar. Jest ${h>1?`za mały`:`za duży`}.`}:l.at&&u.at?{pass:!1,reason:`Brakuje ${c(l.share)} wzoru, na przykład przy ${s(l.at,r)}. Rysunek wychodzi też poza wzór przy ${s(u.at,r)}.`}:l.at?{pass:!1,reason:`Brakuje ${c(l.share)} wzoru, na przykład przy ${s(l.at,r)}.`}:{pass:!1,reason:`Wzór jest kompletny, ale masz zbędną linię przy ${s(u.at,r)}.`}}var u=[{id:`kwadrat`,name:`Kwadrat`,mode:`2d`,about:`Cztery kroki do pierwszego rysunku.`,source:`; Cztery boki, cztery skręty.
kolor "#16866a"
grubosc 3
powtorz 4 [
  np 120
  pw 90
]
`},{id:`gwiazda`,name:`Gwiazda`,mode:`2d`,about:`Mała zmiana kąta, wielka różnica.`,source:`; Sekret gwiazdy? Kąt 144 stopni.
kolor "#c1763d"
grubosc 3
powtorz 5 [
  np 180
  pw 144
]
`},{id:`rozeta`,name:`Rozeta`,mode:`2d`,about:`Jeden kwadrat. Wiele możliwości.`,source:`; Obróć kwadrat i zobacz, co powstanie.
kolor "#16866a"
grubosc 2
powtorz 12 [
  powtorz 4 [
    np 100
    pw 90
  ]
  pw 30
]
`},{id:`spirala`,name:`Spirala`,mode:`2d`,about:`Licznik powtórzeń i zmienna zmieniają kolor.`,source:`; Każdy bok jest dłuższy od poprzedniego, kolory na zmianę.
grubosc 2
niech zmiana 1
powtorz 90 [
  jeżeli zmiana > 0 [kolor "#16866a"] [kolor "#c1763d"]
  niech zmiana -zmiana
  np nrpowt * 2.5
  pw 89
]
`},{id:`wielokaty`,name:`Wielokąty`,mode:`2d`,about:`Procedura liczy kąt z liczby boków.`,source:`; Jedna procedura, wiele figur: kąt liczy się sam.
oto wielokąt ma: boki, bok
  powtorz boki [np bok pw 360 / boki]
już

grubosc 2
niech n 3
powtorz 7 [
  wielokąt n 60
  niech n n + 1
  pw 360 / 7
]
`},{id:`drzewo`,name:`Drzewo`,mode:`2d`,about:`Gałąź rysuje dwie mniejsze gałęzie.`,source:`; Rekurencja: gałąź rysuje dwie mniejsze gałęzie.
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
gałąź 90
`},{id:`sniezynka`,name:`Śnieżynka`,mode:`2d`,about:`Krzywa Kocha z czterech poziomów.`,source:`; Krzywa Kocha: każdy odcinek dzieli się na cztery.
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
]
`},{id:`schody`,name:`Schody`,mode:`3d`,about:`Pierwszy krok w trzeci wymiar.`,source:`; Żółw wspina się w przestrzeni.
kolor "#16866a"
grubosc 4
powtorz 6 [
  np 35
  gora 90
  np 20
  dol 90
]
`},{id:`szescian`,name:`Sześcian`,mode:`3d`,about:`Zbuduj bryłę z prostych poleceń.`,source:`; Dwa kwadraty połączone krawędziami.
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
]
`},{id:`pierscien`,name:`Pierścień`,mode:`3d`,about:`Okrąg przechylony w przestrzeni.`,source:`; Okrąg przechylony o 30 stopni.
kolor "#a478c0"
grubosc 3
gora 30
powtorz 36 [np 12 pw 10]
`},{id:`kula`,name:`Kula`,mode:`3d`,about:`Okręgi obrócone wokół kierunku żółwia.`,source:`; Dwanaście okręgów, każdy przechylony o 15 stopni.
grubosc 2
niech zmiana 1
powtorz 12 [
  jeżeli zmiana > 0 [kolor "#16866a"] [kolor "#2b6fb3"]
  niech zmiana -zmiana
  powtorz 36 [np 10 gora 10]
  pp 15
]
`},{id:`helisa`,name:`Helisa`,mode:`3d`,about:`Spirala wznosi się obrót po obrocie.`,source:`; Spirala wznosi się ku górze.
kolor "#c1763d"
grubosc 3
powtorz 120 [
  np 10
  pw 15
  gora 90 np 1.5 dol 90
]
`},{id:`drzewo3d`,name:`Drzewo 3D`,mode:`3d`,about:`Gałęzie obracają się wokół pnia.`,source:`; Drzewo w przestrzeni: gałęzie obracają się wokół pnia.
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
gałąź 70
`}],d=class extends Error{line;column;constructor(e,t){super(e),this.line=t.line,this.column=t.column}},f={chars:5e4,tokens:1e4,nesting:32,frames:32,operations:1e4,segments:1e4,coordinate:1e5,repeat:1e4,width:12},p=/[\p{L}_][\p{L}\p{M}\p{N}_]*/uy,m=/[\p{L}\p{M}\p{N}_.]+/uy,h=/^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)$/,g=/\s/,_=e=>e.normalize(`NFC`).toLowerCase();function v(e){let t=[],n=[],r=0,i=1,a=0,o=!0,s=0,c=(e,n,c={})=>{t.push({type:e,text:n,name:``,value:0,line:i,column:r-a+1,offset:r,wsBefore:o,wsAfter:!0,firstOnLine:i!==s,lastOnLine:!0,...c}),s=i,r+=n.length,o=!1},l=(t,n)=>(t.lastIndex=n,t.exec(e)?.[0]??``);for(;r<e.length;){let s=e[r];if(s===`
`||s===`\r`){r+=s===`\r`&&e[r+1]===`
`?2:1,i++,a=r,o=!0;continue}if(g.test(s)){r++,o=!0;continue}if(s===`;`){let t=r;for(;r<e.length&&e[r]!==`
`&&e[r]!==`\r`;)r++;n.push({offset:t,length:r-t}),o=!0;continue}if(`[](),`.includes(s)){c(s,s);continue}if(`+-*/`.includes(s)){c(`op`,s);continue}if(`<>=`.includes(s)){let t=e.slice(r,r+2);c(`cmp`,t===`<=`||t===`>=`||t===`<>`?t:s);continue}if(s===`"`){let t=/^"[^"\r\n]*"/.exec(e.slice(r,r+300))?.[0];t?c(`str`,t):c(`bad`,/^"[^\s\]"]*/.exec(e.slice(r,r+300))[0],{problem:`Kolor nie ma zamykającego cudzysłowu. Napisz go tak: "#16866a".`});continue}if(/[0-9.]/.test(s)){let e=l(m,r);h.test(e)?c(`num`,e,{value:Number(e)}):c(`bad`,e,{problem:`„${e}” nie jest poprawną liczbą. Liczby zapisuj tak: 80, 12.5 albo .5.`});continue}if(s===`:`){let e=l(p,r+1);e?c(`ref`,`:`+e,{name:_(e)}):c(`bad`,`:`,{problem:`Po dwukropku brakuje nazwy, na przykład :bok.`});continue}let u=l(p,r);if(u){let n=_(u),a=t[t.length-2],o=a?.type===`word`&&(a.name===`oto`||a.name===`to`)&&a.firstOnLine&&a.line===i;n===`ma`&&e[r+u.length]===`:`&&o?c(`ma`,u+`:`):c(`word`,u,{name:n});continue}let d=String.fromCodePoint(e.codePointAt(r));c(`bad`,d,{problem:/[„”“‟«»']/.test(d)?`Znak ${d} nie zaczyna koloru. Użyj prostego cudzysłowu: "#16866a".`:/[−–—]/.test(d)?`Znak ${d} to nie minus. Użyj zwykłego łącznika -.`:d===`#`?`Kolor musi być w cudzysłowie: "#16866a".`:`Nieznany znak „${d}”. Usuń go.`})}for(let e=0;e<t.length-1;e++){let n=t[e+1];t[e].wsAfter=n.wsBefore,t[e].lastOnLine=n.line!==t[e].line}return{tokens:t,comments:n}}var y=new Map(Object.entries({forward:[`np`,`naprzod`,`naprzód`,`fd`,`forward`],back:[`ws`,`wstecz`,`bk`,`back`],right:[`pw`,`prawo`,`rt`,`right`],left:[`lw`,`lewo`,`lt`,`left`],penup:[`pod`,`podnies`,`podnieś`,`pu`,`penup`],pendown:[`opu`,`opusc`,`opuść`,`pd`,`pendown`],color:[`kolor`,`color`],width:[`grubosc`,`grubość`,`width`],repeat:[`powtorz`,`powtórz`,`repeat`],let:[`niech`,`let`],if:[`jeśli`,`jesli`,`if`],ifelse:[`jeżeli`,`jezeli`,`ifelse`],stop:[`stop`],home:[`dom`,`home`],clear:[`czyść`,`czysc`,`cs`,`clearscreen`],pitchup:[`gora`,`góra`,`pitchup`],pitchdown:[`dol`,`dół`,`pitchdown`],rollright:[`pp`,`przechylprawo`,`rr`,`rollright`],rollleft:[`pl`,`przechyllewo`,`rl`,`rollleft`]}).flatMap(([e,t])=>t.map(t=>[t,e]))),b=new Set([`oto`,`to`]),x=new Set([`już`,`juz`,`end`]),ee=new Set([`nrpowt`,`repcount`]),S=e=>y.has(e)||b.has(e)||x.has(e)||ee.has(e);function te(e,t,n,r){if(e===1)return`${e} ${t}`;let i=e%10,a=e%100;return`${e} ${i>=2&&i<=4&&(a<12||a>14)?n:r}`}function ne(e,t,n){let r=[],i=t=>{throw new d(t,e.start)};for(let a of e.code){let e;if(a.k===`num`)e=a.value;else if(a.k===`var`)e=t(a.name,a.text);else if(a.k===`count`)e=n();else if(a.k===`neg`)e=-r.pop();else{let t=r.pop(),n=r.pop();a.op===`/`&&t===0&&i(`Nie można dzielić przez zero.`),e=a.op===`+`?n+t:a.op===`-`?n-t:a.op===`*`?n*t:n/t}Number.isFinite(e)||i(`Wynik jest zbyt dużą liczbą.`),r.push(e)}return r[0]}function re(e,t){if(!Number.isInteger(e)||e<1||e>f.width)throw new d(`Grubość musi być liczbą całkowitą od 1 do 12, a wynosi ${C(e)}.`,t)}function ie(e,t){if(!Number.isInteger(e)||e<0||e>f.repeat)throw new d(`Liczba powtórzeń musi być całkowita, od 0 do 10000, a wynosi ${C(e)}.`,t)}var C=e=>String(Math.round(e*1e6)/1e6);function ae(e,t){if(e.length>f.chars)throw new d(`Program jest za długi. Limit to 50 000 znaków.`,function(e,t){let n=e.slice(0,t).split(/\r\n|\r|\n/);return{line:n.length,column:n[n.length-1].length+1}}(e,f.chars));let{tokens:n}=v(e);if(n.length>f.tokens)throw new d(`Program ma za dużo elementów. Limit to 10 000.`,n[f.tokens]);let r=0,i=new Set,a=new Map,o=(e,t)=>e?.type===`word`&&t.has(e.name),s=(e,t)=>{throw new d(e,t)},c=(e,t)=>{let i=n[r];return i?i.type===`bad`?s(i.problem,i):s(`Tu powinno być: ${e}, a jest „${i.text}”.`,i):s(`Po „${t.text}” brakuje: ${e}. Program kończy się za wcześnie.`,t)};function l(e){let t=n[e],r=e=>n[e]?.line===t.line?n[e]:void 0,i=r(e+1),a={name:``,tok:t,params:[],body:[],locals:new Set,problem:null},o=e+2,c=()=>{if(!i)return s(`Po „${t.text}” brakuje nazwy procedury.`,t);if(i.type===`bad`)return s(i.problem,i);if(i.type!==`word`)return s(`„${i.text}” nie może być nazwą procedury.`,i);if(S(i.name))return s(`„${i.text}” to słowo języka. Wybierz inną nazwę procedury.`,i);let e=e=>{S(e.name)&&s(`„${e.text}” to słowo języka. Wybierz inną nazwę parametru.`,e),a.params.includes(e.name)&&s(`Parametr „${e.text}” powtarza się.`,e),a.params.push(e.name)},n=r(o);if(n?.type===`ma`){let t=n;for(;;){o++;let n=r(o);if(!n)return s(`Po „${t.text}” brakuje nazwy parametru.`,t);if(n.type===`bad`)return s(n.problem,n);if(n.type!==`word`)return s(`Tu powinna być nazwa parametru, a jest „${n.text}”.`,n);e(n),o++;let i=r(o);if(i?.type!==`,`)break;t=i}}else for(let t=r(o);t?.type===`ref`;t=r(++o))e(t);let c=r(o);c&&(c.type===`bad`&&s(c.problem,c),s(a.params.length&&c.type===`word`?`Parametry rozdziel przecinkami. Treść procedury zacznij w nowym wierszu.`:`Po nagłówku procedury nie może stać „${c.text}”. Treść zacznij w nowym wierszu.`,c))};i?.type===`word`&&(a.name=i.name,a.tok=i);try{c()}catch(e){a.problem=e}return{entry:a,next:o}}{let e=null;for(let t=0;t<n.length;t++){let r=n[t];r.type===`word`&&(b.has(r.name)&&r.firstOnLine?(e=l(t).entry,e.name&&!a.has(e.name)&&a.set(e.name,e)):x.has(r.name)?e=null:y.get(r.name)===`let`&&n[t+1]?.type===`word`&&(e?e.locals:i).add(n[t+1].name))}}function u(e,t){return i.has(e.name)||t.proc?.params.includes(e.name)||t.proc?.locals.has(e.name)||s(`Nieznana nazwa „${e.text}”. Nadaj jej wartość, na przykład: niech ${e.name} 10.`,e),{k:`var`,name:e.name,text:e.text}}function p(e,t,i){let a=n[r],l=[],d=[],f=0,p=!0,m=!0,h=()=>{let e=d.pop();l.push(e.k===`neg`?{k:`neg`}:{k:`bin`,op:e.op})};for(;;){let a=n[r];if(p){if(!a)return c(l.length||d.length?`wartość`:i,t);if(a.type===`num`)l.push({k:`num`,value:a.value}),p=!1;else if(a.type===`ref`)l.push(u(a,e)),p=m=!1;else if(o(a,ee))e.inRepeat||s(`„${a.text}” działa tylko wewnątrz nawiasów polecenia powtorz.`,a),l.push({k:`count`}),p=m=!1;else if(a.type===`word`&&!S(a.name))l.push(u(a,e)),p=m=!1;else if(a.type===`op`&&(a.text===`-`||a.text===`+`))a.text===`-`&&d.push({k:`neg`,op:`-`,prec:3,tok:a});else if(a.type===`(`)d.push({k:`(`,op:`(`,prec:0,tok:a}),f++;else return c(l.length||d.length?`wartość`:i,t);r++}else if(a?.type===`)`&&f){for(;d[d.length-1].k!==`(`;)h();d.pop(),f--,r++}else if(a?.type===`op`){if(a.wsBefore&&!a.wsAfter&&!f)break;a.wsBefore!==a.wsAfter&&s(`Znak „${a.text}” musi mieć odstęp po obu stronach albo po żadnej.`,a);let e=a.text===`*`||a.text===`/`?2:1;for(;d.length&&d[d.length-1].prec>=e;)h();d.push({k:`bin`,op:a.text,prec:e,tok:a}),p=!0,r++}else{if(f){let e=[...d].reverse().find(e=>e.k===`(`).tok;(!a||a.type===`]`||a.type===`[`||a.type===`word`&&S(a.name))&&s(`Ten nawias „(” nie jest zamknięty. Dopisz „)”.`,e),a.type===`bad`&&s(a.problem,a),s(`Tu powinien być znak działania albo „)”, a jest „${a.text}”.`,a)}break}}for(;d.length;)h();return{start:a,code:l,literal:m}}function m(e,t){if(!e.literal)return;let n;try{n=ne(e,()=>0,()=>0)}catch{return}t(n,e.start)}function h(e,t,i){let a=n[r];if(a?.type!==`[`)return c(`nawias „[”`,t);e.depth+1>f.nesting&&s(`Za dużo nawiasów kwadratowych w sobie. Limit to 32.`,a),r++;let l=[],u={...e,depth:e.depth+1,inRepeat:i};for(;;){let e=n[r];if(!e||o(e,x)&&e.firstOnLine)return s(`Ten nawias „[” nie jest zamknięty. Dopisz „]”.`,a);if(e.type===`]`)return r++,l;l.push(g(u,l[l.length-1]))}}function g(e,o){let l=n[r];if(l.type===`bad`)return s(l.problem,l);if(l.type===`]`)return s(`Ten nawias „]” nie ma pary. Usuń go albo dopisz „[”.`,l);if(l.type===`)`)return s(`Ten nawias „)” nie ma pary. Usuń go albo dopisz „(”.`,l);if(l.type===`[`)return s(`Nawias „[” może stać tylko po poleceniach powtorz, jeśli i jeżeli.`,l);if(l.type!==`word`){if(l.type===`op`&&l.wsBefore&&!l.wsAfter&&o&&`arg`in o)return s(`Znak „${l.text}” musi mieć odstęp po obu stronach albo po żadnej.`,l);if(o?.op===`call`){let e=a.get(o.name).params.length;return s(`Procedura „${o.tok.text}” przyjmuje ${te(e,`argument`,`argumenty`,`argumentów`)}. „${l.text}” jest zbędne.`,l)}return s(`Tu powinno być polecenie, a jest „${l.text}”.`,l)}if(b.has(l.name))return s(e.depth||e.proc?`Procedury nie można definiować wewnątrz innej procedury ani w nawiasach.`:`Definicja procedury („${l.text}”) musi zaczynać się na początku wiersza.`,l);if(x.has(l.name))return s(e.depth||e.proc?`„${l.text}” musi stać samo w osobnym wierszu.`:`„${l.text}” kończy procedurę, ale żadna nie jest otwarta.`,l);if(ee.has(l.name))return s(`„${l.text}” to wartość, nie polecenie. Użyj jej na przykład tak: np nrpowt * 2.`,l);let u=y.get(l.name);if(r++,!u){let t=a.get(l.name);if(!t){let t=i.has(l.name)||e.proc?.params.includes(l.name)||e.proc?.locals.has(l.name);return s(t?`„${l.text}” to nazwa wartości, nie polecenie.`:`Nieznane polecenie „${l.text}”. Sprawdź pisownię albo zdefiniuj procedurę o tej nazwie.`,l)}if(t.problem)throw t.problem;let o=[];return t.params.forEach((t,i)=>{let a=n[r];i&&a&&!a.wsBefore&&a.type!==`]`&&a.type!==`)`&&s(`Argumenty procedury rozdziel odstępem.`,a),o.push(p(e,l,`argument „${t}” procedury „${l.text}”`))}),{op:`call`,tok:l,name:l.name,args:o}}switch(u){case`penup`:case`pendown`:case`stop`:case`home`:case`clear`:return{op:u,tok:l};case`pitchup`:case`pitchdown`:case`rollright`:case`rollleft`:return t===`2d`&&s(`„${l.text}” działa tylko w trybie 3D. Przełącz tryb albo usuń to polecenie.`,l),{op:u,tok:l,arg:p(e,l,`kąt`)};case`forward`:case`back`:return{op:u,tok:l,arg:p(e,l,`odległość`)};case`right`:case`left`:return{op:u,tok:l,arg:p(e,l,`kąt`)};case`width`:{let t=p(e,l,`grubość od 1 do 12`);return m(t,re),{op:u,tok:l,arg:t}}case`color`:{let e=n[r];return e?.type===`str`?(/^"#[0-9a-f]{6}"$/i.test(e.text)||s(`${e.text} nie jest kolorem. Napisz # i sześć cyfr szesnastkowych, na przykład "#16866a".`,e),r++,{op:u,tok:l,color:e.text.slice(1,-1).toLowerCase()}):c(`kolor w cudzysłowie, na przykład "#16866a"`,l)}case`let`:{let t=n[r];return t?.type===`word`?(S(t.name)&&s(`„${t.text}” to słowo języka. Wybierz inną nazwę zmiennej.`,t),a.has(t.name)&&!e.proc?.params.includes(t.name)&&s(`„${t.text}” to nazwa procedury. Wybierz inną nazwę zmiennej.`,t),r++,{op:u,tok:l,name:t.name,arg:p(e,l,`wartość zmiennej „${t.text}”`)}):c(`nazwa zmiennej`,l)}case`repeat`:{let t=p(e,l,`liczba powtórzeń`);return m(t,ie),{op:u,tok:l,arg:t,body:h(e,l,!0)}}case`if`:case`ifelse`:return _(u,e,l)}}function _(e,t,i){let a=p(t,i,`warunek, na przykład bok > 10`),o=n[r];if(o?.type!==`cmp`)return c(`porównanie (<, >, =, <=, >= albo <>)`,i);r++;let s=p(t,i,`wartość do porównania`),l=h(t,i,t.inRepeat),u=e===`ifelse`?h(t,i,t.inRepeat):null;return{op:e,tok:i,left:a,cmp:o.text,right:s,body:l,other:u}}let C=[],ae={proc:null,inRepeat:!1,depth:0};for(;r<n.length;){let e=n[r];if(!(o(e,b)&&e.firstOnLine)){C.push(g(ae,C[C.length-1]));continue}let{entry:t,next:i}=l(r);if(t.problem)throw t.problem;let c=a.get(t.name);c.tok!==t.tok&&s(`Procedura „${t.tok.text}” jest już zdefiniowana.`,t.tok),r=i;let u={proc:c,inRepeat:!1,depth:0};for(;;){let t=n[r];if(!t)return s(`Procedura „${c.tok.text}” nie ma zakończenia. Dopisz „już” w osobnym wierszu.`,e);if(o(t,x)&&t.firstOnLine){r++,t.lastOnLine||s(`„${t.text}” musi stać samo w wierszu. Przenieś „${n[r].text}” niżej.`,n[r]);break}c.body.push(g(u,c.body[c.body.length-1]))}}return{body:C,procedures:a}}var oe=()=>({position:[0,0,0],heading:[0,1,0],right:[1,0,0],up:[0,0,1],penDown:!0,color:`#16866a`,width:3}),se=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],ce=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],le=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ue=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]};function de(e){let t=(e%360+360)%360;if(t===0)return[0,1];if(t===90)return[1,0];if(t===180)return[0,-1];if(t===270)return[-1,0];let n=t*Math.PI/180;return[Math.sin(n),Math.cos(n)]}function et(e,t,n){let[r,i]=de(n);return[[e[0]*i+t[0]*r,e[1]*i+t[1]*r,e[2]*i+t[2]*r],[t[0]*i-e[0]*r,t[1]*i-e[1]*r,t[2]*i-e[2]*r]]}var tt={"<":(e,t)=>e<t,">":(e,t)=>e>t,"=":(e,t)=>e===t,"<=":(e,t)=>e<=t,">=":(e,t)=>e>=t,"<>":(e,t)=>e!==t};function nt(e,t){let n=oe(),r=[],i=[],a=(e,t,a=!1)=>({segments:r.slice(t),error:e,drawn:r,steps:i,start:n,parseError:a}),o=e=>{if(!(e instanceof d))throw e;return{message:e.message,line:e.line,column:e.column}},s;try{s=ae(e,t)}catch(e){return a(o(e),0,!0)}let c=n,l=0,u=0,p=0,m=new Map,h=e=>{if(++u>f.operations)throw new d(`Program wykonuje za dużo operacji. Limit to 10 000.`,e)},g=e=>{if(++p>f.frames)throw new d(`Za dużo zagnieżdżonych wywołań i powtórzeń. Limit to 32. Sprawdź, czy procedura ma warunek ze stop.`,e)},_=e=>{i.push({line:e.line,column:e.column,pose:c,first:l,last:r.length})},v=(e,t,n)=>ne(e,(n,r)=>{let i=t?.get(n)??m.get(n);if(i===void 0)throw new d(`Zmienna „${r}” nie ma jeszcze wartości.`,e.start);return i},()=>n),y=(e,t)=>{let n=c.position;if(e.some(e=>!(Math.abs(e)<=f.coordinate+1e-6)))throw new d(`Żółw wychodzi poza obszar rysunku. Współrzędne muszą mieścić się w zakresie ±100 000.`,t);if(e=[e[0]+0,e[1]+0,e[2]+0],n[0]!==e[0]||n[1]!==e[1]||n[2]!==e[2]){if(c.penDown){if(r.length-l>=f.segments)throw new d(`Rysunek ma za dużo odcinków. Limit to 10 000.`,t);r.push({from:[...n],to:[...e],color:c.color,width:c.width})}c={...c,position:e}}},b=(e,t)=>{let n=ue(e),r=ue(se(t,n,-ce(t,n)));c={...c,heading:n,up:r,right:le(n,r)}};function x(e,t,n){for(let i of e){let{tok:e}=i;switch(h(e),i.op){case`forward`:case`back`:{let r=v(i.arg,t,n);y(se(c.position,c.heading,i.op===`forward`?r:-r),e);break}case`right`:case`left`:{let e=v(i.arg,t,n);b(et(c.heading,c.right,i.op===`right`?e:-e)[0],c.up);break}case`pitchup`:case`pitchdown`:{let e=v(i.arg,t,n),[r,a]=et(c.heading,c.up,i.op===`pitchup`?e:-e);b(r,a);break}case`rollright`:case`rollleft`:{let e=v(i.arg,t,n);b(c.heading,et(c.up,c.right,i.op===`rollright`?e:-e)[0]);break}case`penup`:c={...c,penDown:!1};break;case`pendown`:c={...c,penDown:!0};break;case`color`:c={...c,color:i.color};break;case`width`:{let e=v(i.arg,t,n);re(e,i.arg.start),c={...c,width:e};break}case`home`:{Math.hypot(...c.position)>1e-9&&y([0,0,0],e);let t=oe();c={...c,position:t.position,heading:t.heading,right:t.right,up:t.up};break}case`clear`:l=r.length;break;case`let`:(t??m).set(i.name,v(i.arg,t,n));break;case`stop`:return _(e),!0;case`if`:case`ifelse`:{let r=tt[i.cmp](v(i.left,t,n),v(i.right,t,n));_(e);let a=r?i.body:i.other;if(a){if(x(a,t,n))return!0;h(e)}continue}case`repeat`:{let r=v(i.arg,t,n);if(ie(r,i.arg.start),_(e),r>0){g(e);for(let n=1;n<=r;n++){if(x(i.body,t,n))return p--,!0;h(e)}p--}continue}case`call`:{let r=s.procedures.get(i.name),a=new Map;i.args.forEach((e,i)=>a.set(r.params[i],v(e,t,n))),_(e),g(e),x(r.body,a,0)||h(e),p--;continue}}_(e)}return!1}try{x(s.body,null,0)}catch(e){return a(o(e),l)}return a(null,l)}function w(e,t){let{segments:n,error:r}=nt(e,t);return{segments:n,error:r}}var T=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function E(e,t=document){let n=t.querySelector(e);if(!n)throw Error(`Brak elementu ${e}`);return n}var rt=e=>/^.*?[^0-9]\.(?=\s|$)/.exec(e)?.[0]??e;function it(e,t=null){let{tokens:n,comments:r}=v(e),i=[...n.map(e=>({from:e.offset,to:e.offset+e.text.length,cls:e.type===`num`?`num`:e.type===`str`?`str`:e.type===`bad`?`bad`:e.type===`op`||e.type===`cmp`||e.type===`,`?`op`:e.type===`ref`?`name`:e.type===`ma`?`cmd`:e.type===`word`?ee.has(e.name)?`num`:S(e.name)?`cmd`:`name`:`br`,hit:!!t&&e.line===t.line&&e.column===t.column})),...r.map(e=>({from:e.offset,to:e.offset+e.length,cls:`com`,hit:!1}))].sort((e,t)=>e.from-t.from),a=``,o=0;for(let t of i)a+=T(e.slice(o,t.from)),a+=`<span class="t-${t.cls}${t.hit?` t-err`:``}">${T(e.slice(t.from,t.to))}</span>`,o=t.to;if(a+=T(e.slice(o)),t){let e=a.split(`
`),n=t.line-1;e[n]!==void 0&&(e[n]+=`<span class="lens">${T(rt(t.message))}</span>`),a=e.join(`
`)}return a+`
`}var at=class{area;code;numbers;layer;band;mark=null;lines=0;active=0;onEdit=()=>{};constructor(e){e.innerHTML=`
      <div class="ed-gutter" aria-hidden="true"><div class="ed-roll"><div class="ed-numbers"></div><span class="blaze ed-blaze" hidden></span></div></div>
      <div class="ed-body">
        <div class="ed-under" aria-hidden="true"><div class="ed-roll"><div class="ed-band" hidden></div><pre class="ed-code"></pre></div></div>
        <textarea class="ed-area" id="program" aria-label="Program" aria-describedby="problem" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea>
      </div>`,this.area=E(`textarea`,e),this.code=E(`.ed-code`,e),this.numbers=E(`.ed-numbers`,e),this.layer=e,this.band=E(`.ed-band`,e);let t=[...e.querySelectorAll(`.ed-roll`)];this.area.addEventListener(`scroll`,()=>{let{scrollLeft:e,scrollTop:n}=this.area;t[0].style.transform=`translateY(${-n}px)`,t[1].style.transform=`translate(${-e}px, ${-n}px)`},{passive:!0}),this.area.addEventListener(`input`,()=>{this.mark=null,this.setActive(0),this.paint(),this.onEdit()}),this.area.addEventListener(`keydown`,e=>{if(e.key!==`Enter`||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;let t=this.area.value.slice(0,this.area.selectionStart),n=t.slice(t.lastIndexOf(`
`)+1),r=n.replace(/;.*$/,``).trimEnd(),i=/^[ \t]*/.exec(n)[0]+(/\[$/.test(r)||/^\s*(oto|to)\s/i.test(r)?`  `:``);i&&(e.preventDefault(),document.execCommand(`insertText`,!1,`
`+i)||(this.area.setRangeText(`
`+i,this.area.selectionStart,this.area.selectionEnd,`end`),this.area.dispatchEvent(new Event(`input`))))})}get value(){return this.area.value}set value(e){this.area.value=e,this.area.scrollTo(0,0),this.area.setSelectionRange(0,0),this.mark=null,this.setActive(0),this.paint()}setError(e,t=!1){e!==this.mark&&(this.mark=e,this.paint()),this.area.setAttribute(`aria-invalid`,String(!!e)),e&&t&&this.reveal(e.line)}setActive(e,t=``){let n=E(`.ed-blaze`,this.layer);if(this.band.hidden=n.hidden=!e,!e){this.active=0;return}if(n.style.setProperty(`--blaze`,t),e===this.active)return;this.active=e;let r=`translateY(calc(${e-1} * var(--lh)))`;this.band.style.transform=n.style.transform=r,this.reveal(e)}goTo(e,t){let n=this.area.value,r=0;for(let t=1;t<e;t++)r=n.indexOf(`
`,r)+1;this.area.focus(),this.area.setSelectionRange(r+t-1,r+t-1),this.reveal(e)}reveal(e){let t=parseFloat(getComputedStyle(this.area).lineHeight),n=(e-1)*t,{scrollTop:r,clientHeight:i}=this.area;(n<r+t||n>r+i-3*t)&&(this.area.scrollTop=Math.max(0,n-i/2+t))}paint(){let e=this.area.value;this.code.innerHTML=it(e,this.mark);let t=e.split(`
`).length;t!==this.lines&&(this.lines=t,this.numbers.innerHTML=Array.from({length:t},(e,t)=>`<span>${t+1}</span>`).join(``)),this.numbers.querySelector(`.has-error`)?.classList.remove(`has-error`),this.mark&&this.numbers.children[this.mark.line-1]?.classList.add(`has-error`)}},ot={play:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,pause:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-pause"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="3" width="5" height="18" rx="1" />
  <rect x="5" y="3" width="5" height="18" rx="1" />
</svg>
`,step:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-step-forward"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
  <path d="M3 4v16" />
</svg>
`,reset:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,zoomIn:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-zoom-in"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="11" x2="11" y1="8" y2="14" />
  <line x1="8" x2="14" y1="11" y2="11" />
</svg>
`,zoomOut:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-zoom-out"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="8" x2="14" y1="11" y2="11" />
</svg>
`,fit:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-maximize"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
</svg>
`,camera:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-rotate-3d"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15.194 13.707 3.814 1.86-1.86 3.814" />
  <path d="M16.472 7.528A5 10 0 1 0 13 21.798" />
  <path d="M21.798 11A10 5 0 1 0 19 15.57" />
</svg>
`,sheet:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-contrast"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 18a6 6 0 0 0 0-12z" />
</svg>
`,system:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`,light:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,dark:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,link:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="m9 15 6-6" />
</svg>
`,file:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,image:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-image-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
  <path d="m14 19 3 3v-5.5" />
  <path d="m17 22 3-3" />
  <circle cx="9" cy="9" r="2" />
</svg>
`,down:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,close:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,back:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`,next:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-arrow-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
`,shapes:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-shapes"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
  <rect x="3" y="14" width="7" height="7" rx="1" />
  <circle cx="17.5" cy="17.5" r="3.5" />
</svg>
`,keyboard:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-keyboard"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 8h.01" />
  <path d="M12 12h.01" />
  <path d="M14 8h.01" />
  <path d="M16 12h.01" />
  <path d="M18 8h.01" />
  <path d="M6 8h.01" />
  <path d="M7 16h10" />
  <path d="M8 12h.01" />
  <rect width="20" height="16" x="2" y="4" rx="2" />
</svg>
`,alert:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-circle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="12" x2="12" y1="8" y2="12" />
  <line x1="12" x2="12.01" y1="16" y2="16" />
</svg>
`,check:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`},D=e=>ot[e].replace(/<!--.*?-->\s*/s,``).replace(`<svg`,`<svg aria-hidden="true"`).replace(/class="[^"]*"/,`class="icon"`).replace(/\s*\n\s*/g,` `).trim(),st=[{label:`bardzo wolno`,step:800,cap:1/0},{label:`wolno`,step:350,cap:1/0},{label:`spacer`,step:150,cap:12e3},{label:`szybko`,step:60,cap:5e3},{label:`bardzo szybko`,step:20,cap:2e3},{label:`od razu`,step:0,cap:0}],ct=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],lt=(e,t,n)=>{let r=ct(e,t,n),i=Math.hypot(...r);return i<.05?t:[r[0]/i,r[1]/i,r[2]/i]},ut=class{trace=null;state=`idle`;tempo=st[2];at=0;raf=0;clock=0;onFrame=()=>{};onState=()=>{};load(e){this.halt(),this.trace=e,this.at=0,this.state=`idle`,this.emit()}get total(){return this.trace?.steps.length??0}play(){if(this.trace){if(this.tempo.step===0)return this.finish();this.set(`running`),this.clock=performance.now(),cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(this.tick)}}pause(){this.state===`running`&&(this.halt(),this.at=Math.ceil(this.at),this.emit(),this.set(`paused`))}step(){if(this.trace){if(this.halt(),this.at=Math.min(this.total,Math.floor(this.at)+1),this.at>=this.total)return this.finish();this.emit(),this.set(`paused`)}}finish(){this.halt(),this.at=this.total,this.emit(),this.set(`done`)}halt(){cancelAnimationFrame(this.raf)}abandon(){this.halt(),this.at=Math.ceil(this.at),this.emit(),this.set(`idle`)}set(e){this.state=e,this.onState(e)}tick=e=>{let t=Math.min(this.tempo.step,this.tempo.cap/Math.max(1,this.total));if(this.at+=t>0?Math.min(250,Math.max(0,e-this.clock))/t:this.total,this.clock=e,this.at>=this.total)return this.finish();this.emit(),this.raf=requestAnimationFrame(this.tick)};emit(){let{trace:e}=this;if(!e)return;let{steps:t,start:n,drawn:r}=e,i=Math.min(t.length,Math.floor(this.at)),a=this.at-i,o=t[i-1],s=o?.pose??n,c={drawn:r,first:o?.first??0,last:o?.last??0},l=t[i];if(!l||a<=0)return this.onFrame({...c,partial:null,pose:s},o??null,i);let u=l.pose,d={...s,position:ct(s.position,u.position,a),heading:lt(s.heading,u.heading,a),up:lt(s.up,u.up,a),right:lt(s.right,u.right,a)},f=l.last>c.last?r[l.last-1]:null;this.onFrame({...c,partial:f&&{...f,to:d.position},pose:d},l,i+1)}},dt=4e5,en=e=>{let t=``;for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)},tn=e=>Uint8Array.from(atob(e.replace(/-/g,`+`).replace(/_/g,`/`)),e=>e.charCodeAt(0));async function nn(e,t){let n=new Blob([e]).stream().pipeThrough(t).getReader(),r=[],i=0;for(;;){let{done:e,value:t}=await n.read();if(e)break;if((i+=t.length)>dt)throw n.cancel(),Error(`za duży program`);r.push(t)}let a=new Uint8Array(i),o=0;for(let e of r)a.set(e,o),o+=e.length;return a}async function rn(e,t){let n=new TextEncoder().encode(e);if(typeof CompressionStream<`u`)try{let e=await nn(n,new CompressionStream(`deflate-raw`));if(e.length<n.length)return`#/${t}/z${en(e)}`}catch{}return`#/${t}/u${en(n)}`}async function an(e){let t=tn(e.slice(1)),n=e[0]===`z`?await nn(t,new DecompressionStream(`deflate-raw`)):t;if(e[0]!==`z`&&e[0]!==`u`)throw Error(`nieznany zapis`);return new TextDecoder(`utf-8`,{fatal:!0}).decode(n)}function on(e,t){let n=document.createElement(`a`);n.href=URL.createObjectURL(e),n.download=t,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4)}var sn=`logomocja.`,cn=new Map;function O(e){if(cn.has(e))return cn.get(e);try{return localStorage.getItem(sn+e)}catch{return null}}function k(e,t){try{localStorage.setItem(sn+e,t),cn.delete(e)}catch{cn.set(e,t)}}function ln(e,t,n){try{let r=JSON.parse(O(e)??`null`);return t(r)?r:n}catch{return n}}var un=e=>Array.isArray(e)&&e.every(e=>e&&(e.mode===`2d`||e.mode===`3d`)&&typeof e.source==`string`&&typeof e.when==`number`),dn=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`),er=()=>ln(`saved`,un,[]);function tr(e,t){let n=er().filter(n=>n.source!==t||n.mode!==e);k(`saved`,JSON.stringify([{mode:e,source:t,when:Date.now()},...n].slice(0,5)))}var nr=()=>new Set(ln(`solved`,dn,[]));function rr(e,t,n=!1){let r=e=>t?[e[0]*.86+e[1]*.51,-(e[2]*.83+(e[1]*.86-e[0]*.51)*.55)]:[e[0],-e[1]],i=e.flatMap(e=>[r(e.from),r(e.to)]);if(!i.length)return`<svg class="thumb" viewBox="0 0 100 100" aria-hidden="true"></svg>`;let a=i.map(e=>e[0]),o=i.map(e=>e[1]),s=[Math.min(...a),Math.min(...o)],c=[Math.max(...a),Math.max(...o)],l=84/Math.max(c[0]-s[0],c[1]-s[1],1),u=([e,t])=>`${(50+(e-(s[0]+c[0])/2)*l).toFixed(1)} ${(50+(t-(s[1]+c[1])/2)*l).toFixed(1)}`,d=[];for(let t of e){let e=n?``:`stroke="${t.color}" stroke-width="${Math.max(1,t.width*.6)}"`,i=u(r(t.from)),a=u(r(t.to)),o=d[d.length-1];o?.style===e?(o.d+=o.end===i?`L${a}`:`M${i}L${a}`,o.end=a):d.push({style:e,d:`M${i}L${a}`,end:a})}return`<svg class="thumb${n?` thumb-plain`:``}" viewBox="0 0 100 100" aria-hidden="true">${d.map(e=>`<path ${e.style} d="${e.d}"/>`).join(``)}</svg>`}var ir={light:{paper:`#fafcfa`,ink:`#16261f`,grid:`#e2eae5`,gridMajor:`#c6d5cc`,label:`#5b6d64`,ghost:`#c9d5ce`},dark:{paper:`#111d18`,ink:`#e4eee8`,grid:`#1b2b24`,gridMajor:`#2c4338`,label:`#91a69b`,ghost:`#33473e`}},A={top:62,bottom:48},ar=`12px "JetBrains Mono Variable", ui-monospace, monospace`,or=class{canvas;touched=!1;ctx;sheet=ir.light;frame=null;ghost=null;scale=2;cx=0;cy=0;w=1;h=1;queued=!1;constructor(e){this.canvas=e,this.ctx=e.getContext(`2d`),this.listen()}show(e){this.frame=e,this.queue()}setGhost(e){this.ghost=e,this.queue()}setSheet(e){this.sheet=e,this.queue()}resize(){let e=this.canvas.getBoundingClientRect();if(!e.width||!e.height)return;let t=window.devicePixelRatio||1;this.w=e.width,this.h=e.height,this.canvas.width=Math.round(e.width*t),this.canvas.height=Math.round(e.height*t),this.render()}fit(e){if(this.touched=!1,!e.length){this.scale=2,this.cx=this.cy=0,this.queue();return}let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let{from:a,to:o}of e)t=Math.min(t,a[0],o[0]),n=Math.max(n,a[0],o[0]),r=Math.min(r,a[1],o[1]),i=Math.max(i,a[1],o[1]);let a=Math.min(40,this.w*.1),o=Math.max(60,this.h-A.top-A.bottom);this.scale=Math.min(5,(this.w-2*a)/Math.max(n-t,1e-6),o/Math.max(i-r,1e-6)),this.cx=(t+n)/2,this.cy=(r+i)/2+(A.top-A.bottom)/2/this.scale,this.queue()}zoom(e,t=this.w/2,n=this.h/2){let r=Math.min(400,Math.max(.002,this.scale*e)),i=this.cx+(t-this.w/2)/this.scale,a=this.cy-(n-this.h/2)/this.scale;this.scale=r,this.cx=i-(t-this.w/2)/r,this.cy=a+(n-this.h/2)/r,this.touched=!0,this.queue()}pan(e,t){this.cx-=e/this.scale,this.cy+=t/this.scale,this.touched=!0,this.queue()}queue(){this.queued||(this.queued=!0,requestAnimationFrame(()=>{this.queued=!1,this.render()}))}render(){let{ctx:e}=this,t=window.devicePixelRatio||1;e.setTransform(t,0,0,t,0,0),e.fillStyle=this.sheet.paper,e.fillRect(0,0,this.w,this.h),this.grid();let n=e=>this.w/2+(e-this.cx)*this.scale,r=e=>this.h/2-(e-this.cy)*this.scale;this.ghost&&sr(e,this.ghost,0,this.ghost.length,n,r,{color:this.sheet.ghost,width:7});let i=this.frame;i&&(sr(e,i.drawn,i.first,i.last,n,r),i.partial&&sr(e,[i.partial],0,1,n,r),cr(e,i.pose,n(i.pose.position[0]),r(i.pose.position[1]),this.sheet))}grid(){let{ctx:e,scale:t,w:n,h:r,sheet:i}=this,a=1,o=22/t,s=10**Math.floor(Math.log10(o));for(let e of[1,2,5,10])if(s*e>=o){a=s*e;break}let c=this.cx-n/2/t,l=this.cy-r/2/t,u=e=>Math.round((e-c)*t)+.5,d=e=>Math.round(r-(e-l)*t)+.5,f=o=>{e.beginPath();for(let i=Math.ceil(c/a);i*a<=c+n/t;i++)i%5==0===o&&(e.moveTo(u(i*a),0),e.lineTo(u(i*a),r));for(let i=Math.ceil(l/a);i*a<=l+r/t;i++)i%5==0===o&&(e.moveTo(0,d(i*a)),e.lineTo(n,d(i*a)));e.lineWidth=1,e.strokeStyle=o?i.gridMajor:i.grid,e.stroke()};f(!1),f(!0);let p=u(0),m=d(0);e.strokeStyle=i.label,e.beginPath(),e.moveTo(p,0),e.lineTo(p,r),e.moveTo(0,m),e.lineTo(n,m),e.stroke(),e.beginPath(),e.arc(p,m,6,0,Math.PI*2),e.stroke(),e.font=ar,e.fillStyle=i.label;let h=a*5,g=e=>String(Math.round(e*1e3)/1e3).replace(`-`,`−`),_=Math.min(r-8,Math.max(16,m+16)),v=Math.min(n-44,Math.max(6,p+6));e.textAlign=`center`;for(let r=Math.ceil(c/h);r*h<=c+n/t;r++)r&&u(r*h)>20&&u(r*h)<n-20&&e.fillText(g(r*h),u(r*h),_);e.textAlign=`left`;for(let n=Math.ceil(l/h);n*h<=l+r/t;n++)n&&d(n*h)>16&&d(n*h)<r-22&&e.fillText(g(n*h),v,d(n*h)+4);e.fillText(`0`,p+9,m+16)}picture(){let e=this.frame;if(!e||e.last<=e.first)return null;let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a=e.first;a<e.last;a++)for(let o of[e.drawn[a].from,e.drawn[a].to])t=Math.min(t,o[0]),n=Math.max(n,o[0]),r=Math.min(r,o[1]),i=Math.max(i,o[1]);let a=1480/Math.max(n-t,i-r,1e-6),o=document.createElement(`canvas`);o.width=Math.max(200,Math.ceil((n-t)*a+120)),o.height=Math.max(200,Math.ceil((i-r)*a+120));let s=o.getContext(`2d`);return s.fillStyle=this.sheet.paper,s.fillRect(0,0,o.width,o.height),sr(s,e.drawn,e.first,e.last,e=>o.width/2+(e-(t+n)/2)*a,e=>o.height/2-(e-(r+i)/2)*a,{zoom:2}),o}listen(){let e=this.canvas,t=new Map,n=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}};e.addEventListener(`pointerdown`,r=>{e.setPointerCapture(r.pointerId),t.set(r.pointerId,n(r))}),e.addEventListener(`pointermove`,e=>{let r=t.get(e.pointerId);if(!r)return;let i=n(e),a=[...t].find(([t])=>t!==e.pointerId)?.[1];if(a){let e=Math.hypot(r.x-a.x,r.y-a.y),t=Math.hypot(i.x-a.x,i.y-a.y);this.pan((i.x-r.x)/2,(i.y-r.y)/2),e>5&&this.zoom(t/e,(i.x+a.x)/2,(i.y+a.y)/2)}else this.pan(i.x-r.x,i.y-r.y);t.set(e.pointerId,i)});let r=e=>t.delete(e.pointerId);e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=n(e);this.zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?30:1)))*.0022),t.x,t.y)},{passive:!1}),e.addEventListener(`keydown`,e=>{let t={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[e.key];!t||e.ctrlKey||e.metaKey||e.altKey||(e.preventDefault(),this.pan(...t))})}};function sr(e,t,n,r,i,a,o={}){e.save(),e.lineCap=e.lineJoin=`round`;for(let s=n;s<r;){let n=t[s];e.strokeStyle=o.color??n.color,e.lineWidth=o.width??n.width*(o.zoom??1),e.beginPath();let c=null;for(;s<r;s++){let r=t[s];if(!o.color&&(r.color!==n.color||r.width!==n.width))break;c&&c.to[0]===r.from[0]&&c.to[1]===r.from[1]||e.moveTo(i(r.from[0]),a(r.from[1])),e.lineTo(i(r.to[0]),a(r.to[1])),c=r}e.stroke()}e.restore()}function cr(e,t,n,r,i){e.save(),e.translate(n,r),e.rotate(Math.atan2(t.heading[0],t.heading[1])),e.lineWidth=1.5,e.lineJoin=`round`,e.strokeStyle=i.ink,e.fillStyle=i.paper;let a=(t,n,r,i,a=0)=>{e.beginPath(),e.ellipse(t,n,r,i,a,0,Math.PI*2),e.fill(),e.stroke()};for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])a(e*8.5,t*7.5,3,4.6,e*t*-.75);a(0,-14.5,3.8,5),t.penDown&&(e.fillStyle=t.color),a(0,0,9,11),e.strokeStyle=t.penDown?i.paper:i.ink,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-5),e.lineTo(4,-2),e.lineTo(4,3),e.lineTo(0,6),e.lineTo(-4,3),e.lineTo(-4,-2),e.closePath(),e.stroke(),e.restore()}var j=(e,t,n,r,i,a=`2d`)=>({names:e,english:t,arg:n,text:r,sample:{code:i,mode:a}}),lr=e=>({code:e,mode:`2d`}),ur=[{id:`start`,title:`Od czego zacząć`,body:`
      <p>Program to lista poleceń dla żółwia. Żółw stoi na początku układu, patrzy w górę kartki i ma opuszczony pisak. Gdy idzie, zostawia linię.</p>
      <p>Wielkość liter nie ma znaczenia. Polskie litery możesz pominąć tam, gdzie język zna oba zapisy: <code>powtórz</code> i <code>powtorz</code> znaczą to samo. Każde polecenie ma też nazwę angielską.</p>
      <p>Polecenia oddzielaj odstępem albo nowym wierszem. Po średniku zaczyna się komentarz, który trwa do końca wiersza.</p>`,samples:[lr(`; To jest komentarz.
np 100 pw 120
np 100 pw 120
np 100`)]},{id:`ruch`,title:`Ruch i skręty`,body:`<p>Odległość podajesz w krokach, a kąt w stopniach. Liczba ujemna odwraca kierunek: <code>np -10</code> cofa, <code>pw -90</code> skręca w lewo.</p>`,commands:[j(`np, naprzod, naprzód`,`fd, forward`,`odległość`,`Idź do przodu.`,`np 80`),j(`ws, wstecz`,`bk, back`,`odległość`,`Cofnij się, nie zmieniając kierunku.`,`np 80 ws 40 pw 90 np 40`),j(`pw, prawo`,`rt, right`,`kąt`,`Skręć w prawo.`,`np 60 pw 45 np 60`),j(`lw, lewo`,`lt, left`,`kąt`,`Skręć w lewo.`,`np 60 lw 45 np 60`),j(`dom`,`home`,``,`Wróć na początek układu i ustaw się jak na starcie. Opuszczony pisak rysuje drogę powrotną. Pisak, kolor i grubość zostają bez zmian.`,`np 80 pw 90 np 80 dom`)]},{id:`pisak`,title:`Pisak, kolor i grubość`,body:`<p>Na starcie pisak jest opuszczony, ma kolor <code>"#16866a"</code> i grubość 3. Każde z tych ustawień trwa do następnej zmiany.</p>
      <p>Kolor to sześć cyfr szesnastkowych po znaku #, w prostym cudzysłowie: po dwie na czerwień, zieleń i błękit.</p>`,commands:[j(`pod, podnies, podnieś`,`pu, penup`,``,`Podnieś pisak. Żółw idzie bez śladu.`,`np 30 pod np 30 opu np 30`),j(`opu, opusc, opuść`,`pd, pendown`,``,`Opuść pisak.`,`pod np 40 opu pw 90 np 60`),j(`kolor`,`color`,`kolor w cudzysłowie`,`Zmień kolor pisaka.`,`kolor "#c1763d" np 60
kolor "#2b6fb3" pw 90 np 60`),j(`grubosc, grubość`,`width`,`liczba całkowita od 1 do 12`,`Zmień grubość linii.`,`grubosc 1 np 50
grubosc 10 np 50`),j(`czyść, czysc`,`cs, clearscreen`,``,`Usuń wszystko, co narysowano. Żółw zostaje na miejscu z tymi samymi ustawieniami.`,`np 80 czyść
pw 90 np 80`)]},{id:`powtorzenia`,title:`Powtórzenia`,body:`<p>Polecenia w nawiasach kwadratowych wykonają się tyle razy, ile podasz: od 0 do 10 000. W nawiasach mogą stać kolejne powtórzenia, warunki i wywołania procedur.</p>
      <p><code>nrpowt</code> (angielskie <code>repcount</code>) to numer bieżącego powtórzenia, liczony od 1. Dotyczy najbliższego powtórzenia, w którego nawiasach stoi. Poza nimi jest błędem.</p>`,commands:[j(`powtorz, powtórz`,`repeat`,`liczba [ polecenia ]`,`Powtórz polecenia z nawiasu.`,`powtorz 6 [np 50 pw 60]`),j(`nrpowt`,`repcount`,``,`Numer powtórzenia. To wartość, więc stoi w miejscu liczby.`,`powtorz 20 [
  np nrpowt * 5
  pw 90
]`)]},{id:`wyrazenia`,title:`Wyrażenia`,body:`<p>Tam, gdzie polecenie przyjmuje liczbę, możesz wpisać działanie. Liczby zapisuj z kropką: <code>80</code>, <code>12.5</code>, <code>.5</code>.</p>
      <ul>
        <li>Działania: <code>+</code> <code>-</code> <code>*</code> <code>/</code>. Mnożenie i dzielenie mają pierwszeństwo, a równe działania liczą się od lewej. Kolejność zmienisz nawiasami okrągłymi.</li>
        <li>Znak działania ma odstęp po obu stronach albo po żadnej. <code>np 10 - 5</code> i <code>np 10-5</code> dają 5. Zapis <code>np 10 -5</code> jest błędem, bo <code>-5</code> wygląda jak osobna liczba.</li>
        <li>Minus przed wartością zmienia jej znak: <code>np -bok</code>, <code>np -(3 - 5)</code>.</li>
        <li>Dzielenie przez zero zatrzymuje program.</li>
      </ul>`,samples:[lr(`np 20 + 3 * 10
pw 360 / 4
np (20 + 30) * 2`)]},{id:`zmienne`,title:`Zmienne`,body:`<p>Zmienna przechowuje liczbę pod nazwą. Nazwa zaczyna się od litery i może zawierać litery, cyfry oraz znak podkreślenia. Nie może być słowem języka ani nazwą procedury.</p>
      <ul>
        <li><code>niech</code> poza procedurami tworzy zmienną globalną, widoczną wszędzie.</li>
        <li><code>niech</code> w procedurze tworzy zmienną lokalną. Zasłania ona globalną o tej samej nazwie i znika po zakończeniu wywołania.</li>
        <li>Nazwa, której nigdzie nie ustawiasz, jest błędem jeszcze przed startem programu.</li>
        <li>Odczyt zmiennej, zanim dostanie wartość, zatrzymuje program.</li>
      </ul>`,commands:[j(`niech`,`let`,`nazwa wartość`,`Nadaj zmiennej wartość albo ją zmień.`,`niech bok 10
powtorz 12 [
  np bok pw 60
  niech bok bok + 6
]`)]},{id:`warunki`,title:`Warunki`,body:`<p>Warunek porównuje dwa wyrażenia znakiem <code>&lt;</code> <code>&gt;</code> <code>=</code> <code>&lt;=</code> <code>&gt;=</code> albo <code>&lt;&gt;</code> (różne). Porównania są dokładne, więc <code>0.1 + 0.2 = 0.3</code> nie zachodzi. Tak komputer zapisuje ułamki.</p>`,commands:[j(`jeśli, jesli`,`if`,`warunek [ polecenia ]`,`Wykonaj polecenia, gdy warunek zachodzi.`,`powtorz 8 [
  np 30 pw 45
  jeśli nrpowt = 4 [np 60]
]`),j(`jeżeli, jezeli`,`ifelse`,`warunek [ tak ] [ nie ]`,`Wykonaj pierwszy nawias, gdy warunek zachodzi, a drugi, gdy nie.`,`powtorz 10 [
  jeżeli nrpowt > 5 [kolor "#c1763d"] [kolor "#2b6fb3"]
  np 40 pw 36
]`)]},{id:`procedury`,title:`Procedury`,body:`<p>Procedura to własne polecenie. Zaczyna się słowem <code>oto</code> (<code>to</code>) na początku wiersza, a kończy słowem <code>już</code> (<code>juz</code>, <code>end</code>) w osobnym wierszu. Parametry wypisz po <code>ma:</code>, oddzielone przecinkami.</p>
      <ul>
        <li>Wywołując procedurę, podaj tyle wartości, ile ma parametrów, oddzielonych odstępem. Każda może być działaniem: <code>kwadrat 40 * 2 90</code>.</li>
        <li>Działa też starszy zapis: <code>oto kwadrat :bok :kąt</code>, a w treści <code>:bok</code> zamiast <code>bok</code>.</li>
        <li>Definicja może stać przed wywołaniem albo po nim, ale nie wewnątrz nawiasów ani innej procedury. Nazwa może być zdefiniowana raz.</li>
        <li>Procedura może wywołać samą siebie. Potrzebuje wtedy warunku ze <code>stop</code>.</li>
        <li>Procedury nie zwracają wartości.</li>
      </ul>`,commands:[j(`oto … już`,`to … end`,`nazwa ma: parametry`,`Zdefiniuj procedurę.`,`oto kwadrat ma: bok, kąt
  powtorz 4 [np bok pw kąt]
już

kwadrat 80 90`),j(`stop`,`stop`,``,`Zakończ bieżącą procedurę, także z wnętrza powtórzenia lub warunku. Poza procedurą kończy program.`,`oto spirala ma: bok
  jeśli bok > 120 [stop]
  np bok pw 90
  spirala bok + 5
już

spirala 5`)]},{id:`przestrzen`,title:`Przestrzeń 3D`,body:`<p>W trybie 3D żółw może pochylać się i przechylać. Oś X biegnie w prawo, Y do przodu, a Z w górę. Zwykłe polecenia rysują w obu trybach to samo.</p>
      <p>Skręty w prawo i w lewo liczą się zawsze względem grzbietu żółwia. W trybie 2D poniższe polecenia są błędem.</p>`,commands:[j(`gora, góra`,`pitchup`,`kąt`,`Unieś nos.`,`np 50 gora 90 np 50`,`3d`),j(`dol, dół`,`pitchdown`,`kąt`,`Opuść nos.`,`gora 90 np 60 dol 90 np 60`,`3d`),j(`pp, przechylprawo`,`rr, rollright`,`kąt`,`Przechyl się na prawy bok. Kierunek marszu się nie zmienia.`,`np 50 pp 90
pw 90 np 50`,`3d`),j(`pl, przechyllewo`,`rl, rollleft`,`kąt`,`Przechyl się na lewy bok.`,`np 50 pl 90
pw 90 np 50`,`3d`)]},{id:`bledy`,title:`Błędy`,body:`<p>Każdy błąd ma numer wiersza i kolumny. Kliknij komunikat pod edytorem, żeby przejść do tego miejsca.</p>
      <ul>
        <li>Błąd zapisu, na przykład nieznane polecenie albo brak nawiasu, wykrywany jest przed startem. Nic się wtedy nie rysuje.</li>
        <li>Błąd wykonania, na przykład dzielenie przez zero, zatrzymuje żółwia. To, co narysował, zostaje.</li>
      </ul>`},{id:`limity`,title:`Limity`,body:`<p>Limity chronią przeglądarkę przed programem bez końca. Przekroczenie limitu to błąd.</p>
      <table class="limits"><tbody>
        <tr><th scope="row">Długość programu</th><td>50 000 znaków</td></tr>
        <tr><th scope="row">Elementy programu (słowa, liczby, znaki, nawiasy, przecinki)</th><td>10 000</td></tr>
        <tr><th scope="row">Nawiasy kwadratowe jeden w drugim</th><td>32</td></tr>
        <tr><th scope="row">Trwające naraz wywołania procedur i powtórzenia</th><td>32</td></tr>
        <tr><th scope="row">Wykonane operacje</th><td>10 000</td></tr>
        <tr><th scope="row">Odcinki na rysunku</th><td>10 000</td></tr>
        <tr><th scope="row">Współrzędne</th><td>od −100 000 do 100 000</td></tr>
        <tr><th scope="row">Liczba powtórzeń w jednym poleceniu</th><td>od 0 do 10 000</td></tr>
        <tr><th scope="row">Grubość linii</th><td>od 1 do 12</td></tr>
      </tbody></table>
      <p>Operacją jest każde polecenie, <code>niech</code>, warunek, powtórzenie i wywołanie. Dolicza się po jednej za koniec każdego obiegu powtórzenia, każdego wykonanego nawiasu warunku i każdej procedury.</p>`},{id:`skroty`,title:`Skróty klawiszowe`,body:`<table class="limits"><tbody>
        <tr><th scope="row">Uruchom program od początku</th><td><kbd>Ctrl</kbd> + <kbd>Enter</kbd> lub <kbd>⌘</kbd> + <kbd>Enter</kbd></td></tr>
        <tr><th scope="row">Wykonaj jeden krok</th><td><kbd>F8</kbd></td></tr>
        <tr><th scope="row">Pauza i wznowienie</th><td><kbd>F9</kbd></td></tr>
        <tr><th scope="row">Od nowa: wyczyść rysunek</th><td><kbd>F10</kbd></td></tr>
        <tr><th scope="row">Przesuń kartkę (2D) lub obróć kamerę (3D), gdy rysunek jest wybrany</th><td>strzałki</td></tr>
        <tr><th scope="row">Przesuń kamerę (3D)</th><td><kbd>Shift</kbd> + strzałki</td></tr>
        <tr><th scope="row">Przybliż, oddal, dopasuj, gdy rysunek jest wybrany</th><td><kbd>+</kbd> <kbd>-</kbd> <kbd>0</kbd></td></tr>
      </tbody></table>`}];function dr(e,t){let n=[],r=e=>(n.push(e),`<div class="sample"><pre><code>${it(e.code).trimEnd()}</code></pre>${rr(w(e.code,e.mode).segments,e.mode===`3d`)}<button type="button" class="btn" data-sample="${n.length-1}">${D(`play`)}Otwórz w pracowni</button></div>`),i=e=>e.split(`, `).map(e=>`<code>${T(e)}</code>`).join(` `);e.innerHTML=`
    <nav class="toc" aria-label="Spis treści"><ul>${ur.map(e=>`<li><a href="#/jezyk/${e.id}">${T(e.title)}</a></li>`).join(``)}</ul></nav>
    <article>
      <h1>Opis języka</h1>
      <p class="lead">Wszystkie polecenia żółwia, zasady zapisu i limity. Każdy przykład możesz otworzyć w pracowni i zmienić.</p>
      ${ur.map(e=>`
        <section id="opis-${e.id}"><h2>${T(e.title)}</h2>${e.body}
          ${(e.commands??[]).map(e=>`
            <div class="command"><div class="said">
              <h3>${i(e.names)}</h3>
              <p class="also">${e.arg?`<span>Po nazwie: ${T(e.arg)}</span>`:`<span>Bez argumentu</span>`}<span>Po angielsku: ${i(e.english)}</span></p>
              <p>${T(e.text)}</p></div>${r(e.sample)}</div>`).join(``)}
          ${(e.samples??[]).map(r).join(``)}
        </section>`).join(``)}
    </article>`,e.addEventListener(`click`,e=>{let r=e.target.closest(`[data-sample]`)?.dataset.sample;r&&t(n[Number(r)])})}var ei=`modulepreload`,ti=function(e){return`/Logomocja/builds/v2-e11-impeccable-v1-claude-claude-opus-5-6-20261222-011523Z/`+e},ni={},ri={},ii=function(e){return e.pathname.endsWith(`.css`)},ai=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},oi=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ti(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ii(i);return ai(ni,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ri[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ei,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ri[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ri[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};for(let e of document.querySelectorAll(`[data-icon]`))e.insertAdjacentHTML(`afterbegin`,D(e.dataset.icon));var M=new at(E(`#editor`)),N=new ut,si=new or(E(`#plane`)),ci=matchMedia(`(prefers-reduced-motion: reduce)`),P=O(`mode`)===`3d`?`3d`:`2d`,F=null,I=`work`,L=null,li=`program`,R=null,ui=null,z=``;function di(){return ui??=oi(async()=>{let{View3D:e}=await import(`./view3d-DDLzCBEh.js`);return{View3D:e}},[]).then(({View3D:e})=>{let t=new e(E(`#space`));return t.onLost=()=>{z=`Przeglądarka odebrała tej karcie dostęp do karty graficznej. Odśwież stronę, żeby wrócić do 3D.`,R=null,ta()},R=t,Q(),t}).catch(e=>(console.warn(`Widok 3D jest niedostępny:`,e),z=`Ta przeglądarka nie udostępnia WebGL, którego potrzebuje widok 3D. Włącz akcelerację sprzętową albo użyj innej przeglądarki.`,ta(),null))}var B=()=>P===`3d`?R:si,ea=()=>F?w(F.solution,F.mode).segments:null;function ta(){let e=P===`3d`&&!!z;E(`#plane`).hidden=P===`3d`,E(`#space`).hidden=P===`2d`||e,E(`#camera`).hidden=P===`2d`;let t=E(`#no3d`);t.hidden=!e,e&&(t.innerHTML=`<h2>Widok 3D jest wyłączony</h2><p>${T(z)}</p><p>Rysowanie w 2D działa bez zmian.</p>${F?``:`<button type="button" class="btn">Przejdź do 2D</button>`}`,t.querySelector(`button`)?.addEventListener(`click`,()=>ro(`2d`)))}async function na(){ta(),P===`3d`&&!R&&!z&&await di();let e=B();return e&&(e.setGhost(ea()),e.resize()),e}var V=(e=!1)=>{let t=N.trace;B()?.fit([...t?N.state===`done`?t.segments:t.drawn:[],...ea()??[]],e)};N.onFrame=(e,t,n)=>{B()?.show(e),M.setActive(t&&(N.state===`running`||n<N.total)?t.line:0,e.pose.color);let r=e=>(Math.round(e*10)/10+0).toFixed(1).replace(/\.0$/,``).replace(`-`,`−`),[i,a,o]=e.pose.position,[s,c,l]=e.pose.heading,u=(Math.round(Math.atan2(s,c)*1800/Math.PI)/10+360)%360,d=P===`2d`?`x ${r(i)}  y ${r(a)}  kurs ${r(u)}°`:`x ${r(i)}  y ${r(a)}  z ${r(o)}  wznios ${r(Math.asin(Math.max(-1,Math.min(1,l)))*180/Math.PI)}°`;E(`#status`).textContent=`${N.total?`krok ${n}/${N.total}  `:``}${d}${e.pose.penDown?``:`  pisak w górze`}`},N.onState=e=>{let t=E(`#pause`);if(t.disabled=e!==`running`&&e!==`paused`,t.innerHTML=`${D(e===`paused`?`play`:`pause`)}${e===`paused`?`Wznów`:`Pauza`}`,t.title=`${e===`paused`?`Wznów`:`Pauza`} (F9)`,e!==`done`)return;M.setActive(0);let n=N.trace;H(n.error,!0),n.error||ra(`Program zakończony. Na rysunku: ${te(n.segments.length,`odcinek`,`odcinki`,`odcinków`)}.`)};var ra=e=>{E(`#live`).textContent=e};function H(e,t=!1){M.setError(e,t);let n=E(`#problem`);n.classList.toggle(`is-error`,!!e),e?(n.innerHTML=`${D(`alert`)}<button type="button">Wiersz ${e.line}, kolumna ${e.column}</button><span>${T(e.message)}</span>`,E(`button`,n).addEventListener(`click`,()=>M.goTo(e.line,e.column)),t&&ra(`Błąd. Wiersz ${e.line}, kolumna ${e.column}. ${e.message}`)):n.textContent=``}function U(){clearTimeout(da),L=M.value;let e=nt(L,P);return H(null),N.load(e),e.parseError?(N.finish(),!1):(B()?.touched||V(),!0)}function W(){U()&&N.play()}function ia(){(L===M.value&&N.state!==`done`&&N.trace||U())&&N.step()}function aa(){N.state===`running`?N.pause():N.state===`paused`&&N.play()}function oa(){L=null,H(null),N.load(nt(``,P)),N.onState(`idle`),V(),ra(`Rysunek wyczyszczony. Żółw stoi na początku.`)}E(`#run`).addEventListener(`click`,W),E(`#step`).addEventListener(`click`,ia),E(`#pause`).addEventListener(`click`,aa),E(`#reset`).addEventListener(`click`,oa),window.addEventListener(`keydown`,e=>{if(I!==`work`)return;if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),e.repeat||W();return}if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;let t={F8:ia,F9:aa,F10:oa};t[e.key]&&(e.preventDefault(),t[e.key]())});var G=E(`#tempo`),sa=e=>{G.value=String(e),N.tempo=st[e],E(`#tempo-name`).textContent=N.tempo.label,G.setAttribute(`aria-valuetext`,N.tempo.label)};{let e=Number(O(`tempo`)??NaN);sa(st[e]?e:ci.matches?5:2)}G.addEventListener(`input`,()=>{sa(Number(G.value)),k(`tempo`,G.value)});var K=()=>F?`task.${F.id}`:`draft.${P}`,ca=e=>u.find(t=>t.id===(e===`2d`?`rozeta`:`schody`)).source,la=()=>k(K(),M.value),ua=t=>{let n=t.trim();return!!n&&![...u.map(e=>e.source),...e.map(e=>e.starter)].some(e=>e.trim()===n)},da=0;M.onEdit=()=>{la(),/^#\/[23]d\//.test(location.hash)&&history.replaceState(null,``,`#/`),(N.state===`running`||N.state===`paused`)&&(N.abandon(),M.setActive(0),E(`#status`).textContent=`Program zmieniony. Uruchom go od nowa.`),L=null,H(null),rs(null),clearTimeout(da),da=window.setTimeout(()=>{try{ae(M.value,P)}catch(e){e instanceof d&&H(e)}},900)};async function eo(e,t,n){F&&=null;let r=O(`draft.${t}`)??``,i=r!==e&&ua(r);return i&&tr(t,r),P=t,k(`mode`,P),k(`draft.${P}`,e),li=n,ao(),M.value=e,L=null,await na(),i}async function to(e,t,n,r){(I!==`work`||F||location.hash!==`#/`)&&(history.pushState(null,``,`#/`),$(`work`));let i=await eo(e,t,n);B()?.fit([]),W(),q(`Wczytano: ${r}.${i?` Poprzedni szkic jest zachowany.`:``}`,i?{text:`Przywróć szkic`,act:()=>no(0)}:void 0)}function no(e){let t=er()[e];t&&to(t.source,t.mode,`program`,`zachowany szkic`)}async function ro(e){(e!==P||F)&&(N.halt(),la(),P=e,k(`mode`,P),/^#\/[23]d\//.test(location.hash)&&history.replaceState(null,``,`#/`),await io())}async function io(e=!1){ao(),M.value=O(K())??(F?F.starter:ca(P)),li=F?.id??`program`,L=null,H(null);let t=K();if(await na(),t===K()){if(B()?.fit([]),e)return W();U()&&N.finish()}}for(let e of document.querySelectorAll(`[data-mode]`))e.addEventListener(`click`,()=>void ro(e.dataset.mode));function ao(){for(let e of document.querySelectorAll(`[data-mode]`))e.setAttribute(`aria-pressed`,String(e.dataset.mode===P));E(`#free-bar`).hidden=!!F,E(`#task`).hidden=!F,E(`#work-title`).hidden=!!F}var oo=0;function q(e,t){let n=E(`#toast`);n.innerHTML=`<span>${T(e)}</span>${t?`<button type="button" class="act">${T(t.text)}</button>`:``}<button type="button" class="close" aria-label="Zamknij">${D(`close`)}</button>`,n.hidden=!1,clearTimeout(oo);let r=()=>{n.hidden=!0};t||(oo=window.setTimeout(r,5e3)),E(`.close`,n).addEventListener(`click`,r),t&&E(`.act`,n).addEventListener(`click`,()=>{r(),t.act()})}var so=document.querySelectorAll(`[popover]`);for(let e of so){let t=E(`[popovertarget="${e.id}"]`);e.addEventListener(`beforetoggle`,n=>{if(n.newState!==`open`)return;e.id===`examples`?lo():uo();let r=t.getBoundingClientRect();e.style.top=`${r.bottom+6}px`,e.style.maxHeight=`${innerHeight-r.bottom-18}px`,e.style.left=`${Math.max(8,Math.min(r.left,innerWidth-8-Math.min(innerWidth-16,e.id===`examples`?620:300)))}px`})}var co=e=>E(`#${e}`).hidePopover();function lo(){let e=(e,t)=>`<h2>${t}</h2><ul>${u.filter(t=>t.mode===e).map(t=>`<li><button type="button" data-example="${t.id}">${rr(w(t.source,e).segments,e===`3d`)}<span><b>${T(t.name)}</b><small>${T(t.about)}</small></span></button></li>`).join(``)}</ul>`;E(`#examples`).innerHTML=e(`2d`,`Na płaszczyźnie`)+e(`3d`,`W przestrzeni`)}E(`#examples`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-example]`)?.dataset.example,n=u.find(e=>e.id===t);n&&(co(`examples`),to(n.source,n.mode,n.id,n.name))});function uo(){let e=er();E(`#file`).innerHTML=`
    <ul class="menu">
      <li><button type="button" data-do="new">Nowy program</button></li>
      <li><button type="button" data-do="open">Otwórz plik .logo</button></li>
      <li><button type="button" data-do="save">Pobierz jako .logo</button></li>
      <li><button type="button" data-do="png">Pobierz rysunek PNG</button></li>
    </ul>
    <h2>Zachowane szkice</h2>
    ${e.length?`<ul class="menu">${e.map((e,t)=>`<li><button type="button" data-saved="${t}"><span class="cut">${T(e.source.split(`
`).find(e=>e.trim()).trim())}</span><small>${e.mode.toUpperCase()}, ${new Date(e.when).toLocaleString(`pl`,{day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`})}</small></button></li>`).join(``)}</ul>`:`<p class="note">Trafi tu szkic, który zastąpisz przykładem, plikiem albo linkiem.</p>`}
    <h2>Skróty</h2>
    <dl class="keys"><dt>Uruchom</dt><dd><kbd>Ctrl</kbd> <kbd>Enter</kbd></dd><dt>Krok</dt><dd><kbd>F8</kbd></dd><dt>Pauza, wznów</dt><dd><kbd>F9</kbd></dd><dt>Od nowa</dt><dd><kbd>F10</kbd></dd></dl>`}var J=E(`#open-file`);E(`#file`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-do], [data-saved]`);if(t){if(co(`file`),t.dataset.saved)return no(Number(t.dataset.saved));t.dataset.do===`open`&&J.click(),t.dataset.do===`save`&&on(new Blob([M.value],{type:`text/plain;charset=utf-8`}),`${li}.logo`),t.dataset.do===`png`&&es(),t.dataset.do===`new`&&eo(``,P,`program`).then(e=>{oa(),E(`#program`).focus(),e&&q(`Nowy program. Poprzedni szkic jest zachowany.`,{text:`Przywróć szkic`,act:()=>no(0)})})}}),J.addEventListener(`change`,async()=>{let e=J.files?.[0];if(J.value=``,e){if(e.size>4e5)return q(`Ten plik jest za duży. Program może mieć do 50 000 znaków.`);try{let t=new TextDecoder(`utf-8`,{fatal:!0}).decode(await e.arrayBuffer()).replace(/\r\n?/g,`
`);await to(t,P===`2d`&&w(t,`2d`).error&&!w(t,`3d`).error?`3d`:P,e.name.replace(/\.[^.]*$/,``)||`program`,e.name)}catch{q(`Nie udało się odczytać pliku. Zapisz go jako tekst UTF-8 i spróbuj ponownie.`)}}});function es(){let e=B()?.picture();if(!e)return q(`Kartka jest pusta. Najpierw uruchom program, który coś rysuje.`);e.toBlob(e=>e?on(e,`${li}.png`):q(`Nie udało się zapisać obrazu. Spróbuj mniejszego okna.`),`image/png`)}E(`#share`).addEventListener(`click`,async()=>{let e=await rn(M.value,P);history.replaceState(null,``,e);try{await navigator.clipboard.writeText(location.href),q(`Link do programu skopiowany.`)}catch{q(`Link do programu jest w pasku adresu. Skopiuj go stamtąd.`)}}),E(`#zoom-in`).addEventListener(`click`,()=>B()?.zoom(1.3)),E(`#zoom-out`).addEventListener(`click`,()=>B()?.zoom(1/1.3)),E(`#fit`).addEventListener(`click`,()=>V(!0)),E(`#camera`).addEventListener(`click`,()=>V()),E(`#png`).addEventListener(`click`,es),E(`#sheet`).addEventListener(`keydown`,e=>{if(!(!(e.target instanceof HTMLCanvasElement)||e.ctrlKey||e.metaKey||e.altKey)){if(e.key===`+`||e.key===`=`)B()?.zoom(1.3);else if(e.key===`-`)B()?.zoom(1/1.3);else if(e.key===`0`)V(!0);else return;e.preventDefault()}});var Y=matchMedia(`(prefers-color-scheme: dark)`),X=[`light`,`dark`].find(e=>e===O(`theme`))??`system`,Z=O(`paper`)===`1`,ts=()=>X===`system`?Y.matches:X===`dark`;function Q(){let e=ir[ts()===Z?`light`:`dark`];E(`#sheet`).dataset.paper=ts()===Z?`light`:`dark`,E(`#paper`).setAttribute(`aria-pressed`,String(Z)),si.setSheet(e),R?.setSheet(e)}function ns(){let e={system:`systemowy`,light:`jasny`,dark:`ciemny`};X===`system`?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=X;let t=E(`#theme`);t.innerHTML=D(X),t.title=`Motyw: ${e[X]}`,t.setAttribute(`aria-label`,`Motyw: ${e[X]}. Zmień`),Q()}E(`#theme`).addEventListener(`click`,()=>{X=X===`system`?Y.matches?`light`:`dark`:X===(Y.matches?`light`:`dark`)?Y.matches?`dark`:`light`:`system`,k(`theme`,X),ns()}),E(`#paper`).addEventListener(`click`,()=>{Z=!Z,k(`paper`,Z?`1`:`0`),Q()}),Y.addEventListener(`change`,ns);function rs(e){let t=document.querySelector(`#verdict`);t&&(t.className=e?e.pass?`pass`:`fail`:``,t.innerHTML=e?`${e.pass?`<span class="blaze" aria-hidden="true"></span>`:D(`alert`)}<span><b>${e.pass?`Zaliczone.`:`Jeszcze nie.`}</b> ${T(e.reason)}</span>`:``)}function is(){let t=F,n=e[e.indexOf(t)+1];E(`#task`).innerHTML=`
    <div class="task-top"><a class="btn quiet" href="#/zadania">${D(`back`)}Zadania</a>${n?`<a class="btn quiet" href="#/zadania/${n.id}">Następne${D(`next`)}</a>`:``}</div>
    <h1>${T(t.name)} <small>${t.mode.toUpperCase()}</small></h1>
    <p>${T(t.task)}</p>
    <details><summary>Podpowiedź</summary><p>${T(t.hint)}</p></details>
    <div class="task-do"><button type="button" class="btn" id="check">${D(`check`)}Sprawdź rysunek</button><button type="button" class="btn quiet" id="restart">Przywróć początek</button></div>
    <div id="verdict" role="status"></div>`,E(`#check`).addEventListener(`click`,()=>{U()&&N.finish();let{segments:e,error:n}=N.trace,r=l(ea(),e,n,t.mode===`3d`);r.pass&&function(e){k(`solved`,JSON.stringify([...nr().add(e)]))}(t.id),rs(r),V()}),E(`#restart`).addEventListener(`click`,()=>{ua(M.value)&&tr(P,M.value),k(K(),t.starter),rs(null),io(),q(`Program zadania zaczyna się od nowa. Twoja wersja jest w menu Program w pracowni.`)})}function as(){let t=nr(),n=e.filter(e=>t.has(e.id)).length;E(`#tasks`).innerHTML=`
    <h1>Zadania</h1>
    <p class="lead">Napisz program, który narysuje to samo co wzór. Liczy się kształt i miejsce. Kolor, grubość i kolejność kresek są dowolne.</p>
    <p class="score">Zaliczone: <b>${n}</b> z ${e.length}. Postęp jest zapisany w tej przeglądarce.</p>
    <ol class="tasks">${e.map(e=>`
      <li><a href="#/zadania/${e.id}">${rr(w(e.solution,e.mode).segments,e.mode===`3d`,!0)}
        <span class="what"><b>${T(e.name)}</b><span>${T(e.task)}</span></span>
        <span class="meta">${e.mode.toUpperCase()}, ${e.level}</span>
        <span class="mark${t.has(e.id)?` done`:``}"><span class="blaze" aria-hidden="true"></span>${t.has(e.id)?`Zaliczone`:`Do zrobienia`}</span></a></li>`).join(``)}</ol>`}function $(e){let t=e!==I;I=e;for(let t of[`work`,`tasks`,`reference`])E(`#${t}`).hidden=t!==e;let n=e===`work`&&F?`tasks`:e;for(let e of document.querySelectorAll(`[data-nav]`))e.dataset.nav===n?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`);document.title={work:F?`${F.name}, zadanie`:`Logomocja: rysowanie żółwiem w 2D i 3D`,tasks:`Zadania`,reference:`Opis języka`}[e]+(e===`work`&&!F?``:` | Logomocja`),document.body.dataset.page=e,t&&scrollTo(0,0)}var os=!0;async function ss(){let t=os;os=!1;let n=location.hash,[,r=``,i=``]=n.split(`/`);if(I===`work`&&N.state===`running`&&N.pause(),t||(E(`#toast`).hidden=!0),r===`jezyk`){$(`reference`);let e=E(`#reference`);e.innerHTML||dr(e,e=>void to(e.code+`
`,e.mode,`przyklad`,`przykład z opisu języka`)),i&&document.getElementById(`opis-${i}`)?.scrollIntoView();return}let a=r===`zadania`?e.find(e=>e.id===i):void 0;if(r===`zadania`&&!a){$(`tasks`),as();return}if(a)return F=a,P=a.mode,$(`work`),is(),io();let o=!!F;F=null,o&&(P=O(`mode`)===`3d`?`3d`:`2d`);let s=I===`work`&&!o&&!t;if($(`work`),(r===`2d`||r===`3d`)&&i)try{let e=(await an(i)).replace(/\r\n?/g,`
`);if(location.hash!==n)return;let t=await eo(e,r,`program`);B()?.fit([]),W(),t&&q(`Otwarto program z linku. Poprzedni szkic jest zachowany.`,{text:`Przywróć szkic`,act:()=>no(0)});return}catch{history.replaceState(null,``,`#/`),q(`Ten link jest uszkodzony. Poproś o nowy albo sprawdź, czy skopiował się cały.`)}s||await io(t&&O(`draft.2d`)===null&&O(`draft.3d`)===null)}window.addEventListener(`hashchange`,()=>void ss()),new ResizeObserver(()=>{let e=B();I===`work`&&e&&(e.resize(),e.touched||V())}).observe(E(`#sheet`)),E(`.skip`).addEventListener(`click`,e=>{e.preventDefault(),E(`#tresc`).focus()});function cs(e){if(e===`2d`||e===`3d`)return e;throw TypeError(`Tryb musi być równy "2d" albo "3d".`)}var ls=()=>new Promise(e=>{let t=setTimeout(e,500);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(t),e()}))});window.logomocja={version:`1.0.0`,run:(e,t)=>w(String(e),cs(t)),async open(e,t){let n=String(e),r=cs(t);return await us,N.halt(),location.hash!==`#/`&&history.pushState(null,``,`#/`),F=null,$(`work`),E(`#toast`).hidden=!0,await eo(n,r,`program`),U()&&N.finish(),V(),B()?.render(),await document.fonts.ready,await ls(),w(n,r)}},ns(),document.fonts.addEventListener(`loadingdone`,Q);var us=ss();export{ir as n,A as t};