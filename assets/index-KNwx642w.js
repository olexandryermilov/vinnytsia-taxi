(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function qh(i){const t="https://api-production-c9871c0d.up.railway.app/api/events".replace(/events$/,"leaderboard");function e(v){const M=document.querySelector(v);if(!M)throw Error(v);return M}const n=e("#ranking"),s=e("#nick"),r=e("#sort"),a=e("#scores"),c=e("#participation"),o="taxi.ranking.v1";let l=crypto.randomUUID(),h="",f=[];try{const v=JSON.parse(localStorage.getItem(o)??"null");v&&(l=v.driver,h=typeof v.nick=="string"?v.nick:"",s.value=h,f=Array.isArray(v.pending)?v.pending:[])}catch{}function u(){try{localStorage.setItem(o,JSON.stringify({driver:l,nick:h,pending:f}))}catch{c.textContent="Не вдалося зберегти профіль"}}function d(){c.textContent=t?i.assisted?"Зміна з читами поза рейтингом":h?h+" · "+(f.length?"Очікують надсилання · "+f.length:"Участь увімкнена"):"Участь вимкнена":"Рейтинг доступний в онлайн-версії"}let p=!1;async function x(){if(!(!t||!h||p)){p=!0;try{for(;f.length;){const v=f[0],M=await fetch(t,{method:"POST",body:JSON.stringify({driver:l,...v}),keepalive:!0});if(!M.ok&&M.status!==400)break;f[0]===v&&f.shift(),u()}}catch{}finally{p=!1,d()}}}let m=0;async function g(){if(d(),!t||!n.open)return;const v=++m;a.textContent="Завантажую…";try{await x();const M=await fetch(t+"?sort="+r.value,{cache:"no-store"});if(!M.ok)throw Error();const S=await M.json();if(v!==m)return;a.textContent=S.length?"":"Поки немає поїздок",S.forEach((T,y)=>{const _=document.createElement("div");for(const b of[y+1+". "+T.name,T.earned+" ₴",T.trips+" рейс."]){const C=document.createElement("span");C.textContent=b,_.append(C)}a.append(_)})}catch{v===m&&(a.textContent="Рейтинг тимчасово недоступний")}}return n.ontoggle=g,r.onchange=g,e("#profile").onsubmit=v=>{v.preventDefault();const M=s.value.trim();if(M&&!/^[-\p{L}\p{N} _'’]{2,20}$/u.test(M)){c.textContent="Введіть 2–20 літер або цифр";return}h=M,h||(f=[]),u(),g()},window.addEventListener("online",x),x(),{show:g,paid(){t&&h&&!i.assisted&&i.paid&&(f.push({ride:i.rideId,amount:i.fare+i.bonus,name:h}),u(),x())}}}const Rn={maxSpeed:26,speedLossAtFullDamage:17,acceleration:10,accelerationLossAtFullDamage:6,counterAcceleration:22,settleRate:16,brake:32,coast:6,steering:1.95,steeringLossAtFullDamage:.85},Yh=4,Ii={road:1,cobblestone:.86,unpaved:.58,yard:.7,roadside:.64,offroad:.38},qe={baseFare:45,farePerMeter:.16,pickupBonus:.1,rideBonus:.15,bonusSeconds:12,bonusMetersPerSecond:10,repairPerDamagePoint:2,farDistrictChance:.25,paintPrices:[0,80,130,180,230,300,350,400],upgradeCost:[350,250,300],upgradeFactor:[.18,.25,.15],kioskRange:18},Rs={gameSecondsPerRealSecond:15,maxFrameSeconds:.08,hudIntervalMs:90,autosaveMs:15e3,maxPixelRatio:1.6},ia={traceSeconds:30,traceHz:5},No=[["Вишенька",-4160,655,-4400,1300],["Центр",-96,159,-200,-650],["Замостя",1796,-936,2500,-1150],["Вокзал",2810,-638,3700,-370],["Старе місто",1142,1493,1300,1500],["П’ятничани",-580,-1742,-1450,-2200],["Поділля",-1839,1653,-1900,1690],["Академічний",-3505,3146,-3505,3146],["Сабарів",-1377,4072,-1377,4072],["Тяжилів",4990,-1758,4990,-1758],["Корея",-1974,-1147,-2400,-920],["Пирогово",-5615,1903,-5615,2120],["Малі хутори",3490,2322,3800,2530],["Барський",-5760,-258,-5760,-400],["Київська",346,-2379,600,-3080],["Електромережа",-2869,2311,-2650,2340]];function Ba(i){let t=1250,e="";for(const[n,s,r]of No){const a=Math.hypot(i.x-s,i.z-r);a<t&&(t=a,e=n)}return e}class Zh{items=[];get size(){return this.items.length}push(t,e){const n=this.items;let s=n.length;for(;s;){const r=s-1>>1;if(n[r][0]<=t)break;n[s]=n[r],s=r}n[s]=[t,e]}pop(){const t=this.items,e=t[0][1],n=t.pop();let s=0;for(;t.length;){let r=2*s+1;if(r>=t.length||(r+1<t.length&&t[r+1][0]<t[r][0]&&r++,t[r][0]>=n[0]))break;t[s]=t[r],s=r}return t.length&&(t[s]=n),e}}const Us=-26.5;function Ul(i){const t=new Map;for(const e of i)for(let n=1;n<e.length;n++){const s=e[n-1],r=e[n];for(let a=Math.floor(Math.min(s[1],r[1])/20);a<=Math.floor(Math.max(s[1],r[1])/20);a++)t.has(a)||t.set(a,[]),t.get(a)?.push([s,r])}return(e,n)=>{let s=!1;for(const[[r,a],[c,o]]of t.get(Math.floor(n/20))??[])a>n!=o>n&&e<r+(n-a)*(c-r)/(o-a)&&(s=!s);return s}}function Jh(i,t,e,n){for(const s of i){const[r,a]=s[0],[c,o]=s[s.length-1],l=((t-r)*(c-r)+(e-a)*(o-a))/((c-r)**2+(o-a)**2);if(l<-.25||l>1.25)continue;const h=Math.abs((t-r)*(o-a)-(e-a)*(c-r))/Math.hypot(c-r,o-a),f=Math.max(0,Math.min(1,(18-h)/5,(l+.25)*4,(1.25-l)*4));if(f>0)return n+(-20-n)*f}return n}const Fl={taxi:"Таксі",car:"Легковики",tram:"Трамваї",trolleybus:"Тролейбуси",bus:"Автобуси"},Tr=[{name:"Заводський",cost:qe.paintPrices[0],color:0},{name:"М’ята",cost:qe.paintPrices[1],color:2537880},{name:"Вишня",cost:qe.paintPrices[2],color:11805509},{name:"Лагуна",cost:qe.paintPrices[3],color:1207245},{name:"Аметист",cost:qe.paintPrices[4],color:8736974},{name:"Графіт",cost:qe.paintPrices[5],color:3159875},{name:"Швейцарський",cost:qe.paintPrices[6],color:1396887},{name:"Чеський",cost:qe.paintPrices[7],color:13185837}];class Zr{owned=[];selected={taxi:0,car:0,tram:0,trolleybus:0,bus:0};color(t,e){return Tr[this.selected[t]].color||e}price(t,e){return this.owned.includes(t+e)?0:Tr[e].cost}equip(t,e,n){const s=this.price(e,n);return t.cash<s?!1:(t.cash-=s,s&&this.owned.push(e+n),this.selected[e]=n,!0)}static load(t){const e=new Zr;if(!t||!Array.isArray(t.owned))return e;for(const n of Object.keys(Fl))for(let s=1;s<Tr.length;s++)t.owned.includes(n+s)&&(e.owned.push(n+s),t.selected?.[n]===s&&(e.selected[n]=s));return e}}function Kh(i,t){const e=document.querySelector("#category"),n=document.querySelector("#paints");if(!e||!n)throw Error("Shop unavailable");for(const[r,a]of Object.entries(Fl))e.add(new Option(a,r));const s=()=>{const r=e.value;n.replaceChildren();const a=document.createElement("small");a.textContent="Баланс · "+i.cash+" ₴",n.append(a),Tr.forEach(({name:c,color:o},l)=>{if(l>=6&&(r==="taxi"||r==="car"))return;const h=i.paint.price(r,l),f=i.paint.selected[r]===l,u=document.createElement("button"),d=document.createElement("i");d.style.background=l?"#"+o.toString(16).padStart(6,"0"):"linear-gradient(120deg,#ffcc19 50%, #206ac0 50%)",l>=6&&(d.style.background="linear-gradient("+(l===6?"#fff":"#ffdeb0")+" 50%, #"+o.toString(16)+" 50%)");const p=document.createElement("b");p.textContent=f?"Обрано":h?"Купити · "+h+" ₴":"Одягнути",u.disabled=f||h>i.cash,u.classList.toggle("selected",f),u.append(d,c,p),u.onclick=()=>{i.paint.equip(i,r,l)&&(t(),s())},n.append(u)})};return e.onchange=s,s}const $h=2.48;function Qh(i,t){const e=+($h*(t?1:1.5)).toFixed(2);return Number.isFinite(i)?Math.max(i,e):e}const jh=(i,t,e=100)=>Math.floor(i/e)*1e4+Math.floor(t/e);class di{cells=new Map;add(t,e,n,s=e,r=n,a=0){for(let c=Math.floor((Math.min(e,s)-a)/100);c<=Math.floor((Math.max(e,s)+a)/100);c++)for(let o=Math.floor((Math.min(n,r)-a)/100);o<=Math.floor((Math.max(n,r)+a)/100);o++){const l=c*1e4+o;this.cells.has(l)||this.cells.set(l,[]),this.cells.get(l)?.push(t)}}at(t,e){return this.cells.get(jh(t,e))??[]}}function tu(i,t,e){let n=!1;for(let s=0;s<i.length;s++){const[r,a]=i[s],[c,o]=i[(s+1)%i.length],l=c-r,h=o-a;a>e!=o>e&&t<r+l*(e-a)/h&&(n=!n);const f=Math.max(0,Math.min(1,((t-r)*l+(e-a)*h)/(l*l+h*h||1)));if((t-r-f*l)**2+(e-a-f*h)**2<1.38**2)return!0}return n}function eu(i){const t=Ul(i.banks??[]),e=new di;for(const[,n]of i.buildings){const s=n.map(a=>a[0]),r=n.map(a=>a[1]);e.add(n,Math.min(...s),Math.min(...r),Math.max(...s),Math.max(...r),2)}return(n,s)=>{if(n<-8e3||n>7e3||s<-6e3||s>6500||e.at(n,s).some(r=>tu(r,n,s)))return!0;if(i.banks?.length&&s>=-5757&&s<4926)return t(n,s);for(const r of i.water)for(let a=1;a<r.length;a++){const[c,o]=r[a-1],[l,h]=r[a];if(Math.abs(s-o)>Math.abs(h-o)+65||Math.abs(n-c)>Math.abs(l-c)+65)continue;const f=Math.max(0,Math.min(1,((n-c)*(l-c)+(s-o)*(h-o))/((l-c)**2+(h-o)**2||1)));if((c+(l-c)*f-n)**2+(o+(h-o)*f-s)**2<64**2)return!0}return!1}}function sa(i,t){const e=new di;for(const n of i)for(let s=1;s<n.length;s++){const r=n[s-1],a=n[s];e.add([r,a],...r,...a,t)}return e}function ra(i,t,e){let n=1/0;for(const[[s,r],[a,c]]of i.at(t,e)){const o=a-s,l=c-r,h=Math.max(0,Math.min(1,((t-s)*o+(e-r)*l)/(o*o+l*l||1)));n=Math.min(n,(t-s-h*o)**2+(e-r-h*l)**2)}return Math.sqrt(n)}function pi(i,t){const e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>(i.half+t.half+1)**2)return;let s=1/0,r=0,a=0;const c=Math.cos(i.yaw),o=Math.sin(i.yaw),l=Math.cos(t.yaw),h=Math.sin(t.yaw),f=Math.abs(c*l+o*h),u=Math.abs(o*l-c*h);function d(p,x,m){const g=e*p+n*x,v=m-Math.abs(g);return v<=0?!1:(v<s&&(s=v,r=g<0?-p:p,a=g<0?-x:x),!0)}if(d(c,o,i.side+t.side*f+t.half*u)&&d(-o,c,i.half+t.half*f+t.side*u)&&d(l,h,t.side+i.side*f+i.half*u)&&d(-h,l,t.half+i.half*f+i.side*u))return{x:r,z:a,depth:s}}function nu(i,t){const e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>(i.half+1)**2)return;const s=Math.cos(i.yaw),r=Math.sin(i.yaw);let a=e*s+n*r,c=n*s-e*r;a-=Math.max(-i.side,Math.min(i.side,a)),c-=Math.max(-i.half,Math.min(i.half,c));const o=Math.hypot(a,c);if(!(o>=t.radius))return o?{x:(a*s-c*r)/o,z:(a*r+c*s)/o,depth:t.radius-o}:{x:0,z:0,depth:t.radius}}class Ol extends di{insert(t,e,n){this.add({x:t,z:e,radius:n},t,e,t,e,4)}}class iu{fixed=new Ol;chunks=new Map;vehicles=()=>[];hit(t,e){for(const n of this.vehicles()){if(n===e)continue;const s=pi(t,n);if(s)return{...s,other:n}}for(const n of[this.fixed,...this.chunks.values()])for(const s of n.at(t.x,t.z)){const r=nu(t,s);if(r)return{...r,other:s}}}}class zl{x=0;z=0;spin=0;dents=[];mass=1;reset(){this.x=this.z=this.spin=0}get drift(){return Math.hypot(this.x,this.z)+3*Math.abs(this.spin)}decay(t){const e=Math.exp(-3.8*t);this.x*=e,this.z*=e,this.spin*=e,this.drift<.06&&this.reset()}}function hc(i,t){return((i.speed??0)*Math.sin(i.yaw)+(i.crash?.x??0))*t.x+(-(i.speed??0)*Math.cos(i.yaw)+(i.crash?.z??0))*t.z}function uc(i,t,e,n,s){const r=i.crash;if(!r)return;const a=Math.cos(i.yaw),c=Math.sin(i.yaw),o=e.x*a+e.z*c,l=e.z*a-e.x*c,h=Math.abs(o)>Math.abs(l),f=(m,g)=>Math.max(-g,Math.min(m,g)),u=h?-Math.sign(o)*i.side:f((t.x-i.x)*a+(t.z-i.z)*c,i.side*.85),d=h?f((t.z-i.z)*a-(t.x-i.x)*c,i.half*.85):-Math.sign(l)*i.half,p=n/r.mass;r.x+=p*e.x,r.z+=p*e.z,r.spin=f(r.spin+(u*l-d*o)*p*.085,2.4);const x=Math.min(.52,(s-2.5)*.026);if(x>0){const m=r.dents.find(g=>g.side===h&&Math.hypot(g.x-u,g.z-d)<.7);m?m.depth=Math.min(.56,m.depth+x):r.dents.length<16&&r.dents.push({x:u,z:d,side:h,depth:x})}}function Uo(i,t,e){const n="yaw"in t,s=(n?hc(t,e):0)-hc(i,e);if(s<2)return;const r=i.crash?.mass??1,a=n&&t.crash?1/t.crash.mass:0,c=1.28*s/(1/r+a);uc(i,t,e,c*.28,s),n&&a&&uc(t,i,{x:-e.x,z:-e.z},c,s)}const Jt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);class Es{curb;links=[];incoming=[];x;z;name;constructor(t,e,n){this.x=t,this.z=e,this.name=n}}function ji(i){return i.slice(1).reduce((t,e,n)=>t+Jt(e,i[n]),0)}class fc{x=-372;z=42;yaw=1.816;crash=new zl;half=2.36;side=1.06;obstacles=new iu;speed=0;trips=0;cash=0;localBuildings=[];garages=[];kiosks=[];get kiosk(){return this.kiosks.find(t=>Jt(this,t)<=qe.kioskRange||this.detour===t&&Jt(this,this.near(t))<=5)}dev=!1;assisted=!1;rideId=crypto.randomUUID();upgrades=[!1,!1,!1];upgrade(t){const e=qe.upgradeCost[t];return!this.garage||!this.parked||!e||this.upgrades[t]||this.cash<e?!1:(this.upgrades[t]=!0,this.cash-=e,!0)}detour;get destination(){return this.detour??this.target}get damage(){return Math.min(100,Math.ceil(this.crash.dents.reduce((t,e)=>t+e.depth,0)*44))}get repairCost(){return this.damage*qe.repairPerDamagePoint}get garage(){return this.garages.find(t=>Jt(this,t)<=12)}get parked(){return Math.abs(this.speed)<.25&&this.crash.drift<.15}toggleGarage(){if(this.detour){this.detour=void 0;return}this.damage&&(this.detour=this.garages.reduce((t,e)=>Jt(this,t)<Jt(this,e)?t:e))}repair(){const t=this.repairCost;return!this.garage||!this.parked||!t||this.cash<t?!1:(this.cash-=t,this.fixCar(),!0)}clock=8*3600;paint=new Zr;tickClock(t){this.clock=(this.clock+t*Rs.gameSecondsPerRealSecond)%86400}get timeLabel(){return[Math.floor(this.clock/3600),Math.floor(this.clock/60)%60].map(t=>String(t).padStart(2,"0")).join(":")}cheat(t){return t.trim().toUpperCase()==="DEV"?(this.assisted=!0,this.dev=!this.dev,!0):t.trim().toUpperCase()!=="FIX"?!1:(this.assisted=!0,this.fixCar(),!0)}fixCar(){this.crash.dents.length=0,this.crash.reset(),this.speed=0,this.detour=void 0}fare=0;paid=!1;bonus=0;seconds=0;get availableBonus(){return this.seconds>0?Math.round(this.fare*(this.phase==="pickup"?qe.pickupBonus:qe.rideBonus)):0}startClock(){this.seconds=Math.ceil(qe.bonusSeconds+ji(this.path(this,this.target))/qe.bonusMetersPerSecond)}phase="offer";timer=0;from;to;roads=[];stops=[];index=new di;blocked;candidates=[];railIndex;yardIndex;crossings;rails(t,e){return ra(this.railIndex,t,e)}yard(t,e){return ra(this.yardIndex,t,e)}cameraMode=1;steer=0;water;bridges;onBridge(t,e){return ra(this.bridges,t,e)<.1}mapTracks;constructor(t){this.kiosks=t.buildings.filter(o=>o[2].name==="Преса").map(([,o])=>new Es(o.reduce((l,h)=>l+h[0],0)/o.length,o.reduce((l,h)=>l+h[1],0)/o.length,"Преса")),this.mapTracks=t.tracks,this.water=Ul(t.banks??[]),this.bridges=sa(t.bridges??[],20),this.railIndex=sa(t.tracks,8),this.yardIndex=sa(t.yards??[],4),this.crossings=t.transit?[...t.transit.crossings,...t.transit.signals]:[],this.blocked=eu(t);const e=new Map;function n(o,l){const h=String(o);return e.has(h)||e.set(h,new Es(...o,l)),e.get(h)}for(const[o,l,h,f,u,d,p,x]of t.roads){const m=n(o,h),g=n(l,h);m.links.push(g),g.incoming.push(m),p||(g.links.push(m),m.incoming.push(g)),this.roads.push([m,g,h,Qh(f,p),u,d,p,x])}const s=this.near(this).a,r=new Set([s]);for(const o of r)for(const l of[...o.links,...o.incoming])r.add(l);const a=new Set([s]),c=new Set([s]);for(const o of a)for(const l of o.links)a.add(l);for(const o of c)for(const l of o.incoming)c.add(l);this.roads=this.roads.filter(([o])=>r.has(o)),this.roads.forEach(([o,l],h)=>{this.index.add(h,o.x,o.z,l.x,l.z,260)}),this.stops=[...a].filter(o=>c.has(o)&&o.name!=="Проїзд"),this.candidates=this.roads.filter(([o,l,h,f])=>h!=="Проїзд"&&!h.includes("міст")&&!this.onBridge((o.x+l.x)/2,(o.z+l.z)/2)&&f>=5&&Jt(o,l)>=38&&c.has(o)&&a.has(o)&&c.has(l)&&a.has(l)),this.garages=[[-177,90],[-1729,846],[-4681,808],[2568,-609],[1501,1997],[213,-2402],[4271,456],[-3592,-2695],[2175,-1647],[-5900,1150],[-3500,1350],[-2700,-700],[-950,-1550],[-4800,-850],[-1100,2700],[350,3550],[3250,2100],[900,-4100],[3900,-2250],[5500,-850],[1200,-620]].map(([o,l])=>{const h={x:o,z:l};return this.stops.reduce((f,u)=>Jt(f,h)<Jt(u,h)?f:u)}),this.from=this.pickupAt(this,!0),this.to=s,this.offer(!0)}randomStart(t=!1){const e=Math.floor(Math.random()*this.candidates.length);for(let n=0;n<this.candidates.length;n++){const s=this.candidates[(n+e)%this.candidates.length];if(Jt(s[0],s[1])<92||s[3]<5.5)continue;const r=this.makeBay(s,!s[6]&&Math.random()<.5);if(!r?.curb)continue;const{ux:a,uz:c}=r.curb,o=r.x-a*34,l=r.z-c*34;if([0,5,12,20,28,34].some(f=>{const u={x:o+f*a,z:l+f*c};return this.near(u).a!==s[0]||this.blocked(u.x,u.z)||this.rails(u.x,u.z)<2.9}))continue;const h=Math.atan2(a,-c);if(!(t&&(Math.hypot(o-this.x,l-this.z)<500||this.obstacles.hit({x:o,z:l,yaw:h,side:this.side,half:this.half}))))return this.x=o,this.z=l,this.yaw=h,t?(this.speed=0,this.crash.reset(),this):(this.from=r,this.offer(!0),this)}return this}clearance(t,e){let n=1/0;for(const s of this.index.at(t,e)){const[r,a,,c]=this.roads[s],o=a.x-r.x,l=a.z-r.z,h=Math.max(0,Math.min(1,((t-r.x)*o+(e-r.z)*l)/(o*o+l*l)));n=Math.min(n,Math.sqrt((t-r.x-o*h)**2+(e-r.z-l*h)**2)-c/2)}return n}get grip(){if(this.dev)return 1;const t=this.near(this);return t.d<=t.width/2||this.clearance(this.x,this.z)<=0?["sand","ground","dirt","unpaved","gravel"].includes(t.surface)?Ii.unpaved:["cobblestone","sett","paving_stones"].includes(t.surface)?Ii.cobblestone:Ii.road:this.yard(this.x,this.z)<2?Ii.yard:t.d<=t.width/2+2.8?Ii.roadside:Ii.offroad}near(t,e){const n=e===void 0?0:Math.sin(e),s=e===void 0?0:-Math.cos(e);let r=1/0,a=0,c=0,o=0;const l=this.index.at(t.x,t.z);for(const v of l.length?l:this.roads.keys()){const[M,S]=this.roads[v],T=S.x-M.x,y=S.z-M.z,_=Math.min(1,Math.max(0,((t.x-M.x)*T+(t.z-M.z)*y)/(T*T+y*y))),b=M.x+_*T,C=M.z+_*y,A=(b-t.x)**2+(C-t.z)**2+(e===void 0?0:4*(n*y-s*T)**2/(T*T+y*y));(A<r||Math.abs(A-r)<1e-4&&this.roads[a][2]==="Проїзд"&&this.roads[v][2]!=="Проїзд")&&(r=A,a=v,c=b,o=C)}const[h,f,u,d,p,x,m,g]=this.roads[a];return{a:h,b:f,name:u,width:d,source:p,surface:x,oneWay:m,lanes:g,x:c,z:o,d:e===void 0?Math.sqrt(r):Math.hypot(c-t.x,o-t.z)}}path(t,e){if(this.kiosks.includes(e)){const d=this.near(e);return[...this.path(t,d.oneWay||Jt(d.a,e)<Jt(d.b,e)?d.a:d.b),{x:d.x,z:d.z}]}if(e.curb){const{start:d,end:p,ux:x,uz:m}=e.curb,g=this.near(t),v=(e.x-t.x)*x+(e.z-t.z)*m;return Jt(t,e)<8||(g.a===d&&g.b===p||g.b===d&&g.a===p)&&v>=0?[t,e]:[...this.path(t,d),e]}const n=this.near(t),{a:s,b:r,oneWay:a}=n,c=a&&Jt(n,s)>.05?[r]:[s,r],o=new Map(c.map(d=>[d,Jt(n,d)])),l=new Zh,h=new Map,f=(d,p)=>l.push(p+Jt(d,e),[d,p]);for(const d of c)f(d,o.get(d));for(;l.size;){const[d,p]=l.pop();if(!(p>o.get(d))){if(d===e)break;for(const x of d.links){const m=p+Jt(d,x);m<(o.get(x)??1/0)&&(o.set(x,m),h.set(x,d),f(x,m))}}}const u=[];for(let d=e;d;d=h.get(d))u.unshift(d);return n.d>.2?[t,{x:n.x,z:n.z},...u]:[t,...u]}offer(t=!1){this.rideId=crypto.randomUUID(),this.paid=!1;const e=s=>s[Math.floor(Math.random()*s.length)];t||(this.from=this.pickupAt(this));const n=!t&&Math.random()<qe.farDistrictChance?e(No.filter(([,s,r])=>Math.hypot(s-this.from.x,r-this.from.z)>1200)):void 0;this.to=this.dropoff(this.from,n?.[0]),this.fare=qe.baseFare+Math.round(ji(this.path(this.from,this.to))*qe.farePerMeter),this.bonus=0,this.seconds=0,this.phase="offer"}makeBay([t,e,n,s],r){const a=r?e:t,c=r?t:e,o=Jt(t,e),l=(c.x-a.x)/o,h=(c.z-a.z)/o,f=s/2-1.25,u=(t.x+e.x)/2-h*f,d=(t.z+e.z)/2+l*f,p=new Es(u,d,n);if(!(this.blocked(u-h*2.7,d+l*2.7)||this.clearance(u-h*2.7,d+l*2.7)<.6||this.crossings.some(([x,m])=>(u-x)**2+(d-m)**2<144))&&![-5,0,5].some(x=>{const m={x:u+x*l,z:d+x*h},g=this.near(m);return g.a!==t||g.b!==e||this.rails(m.x,m.z)<2.9||this.yard(m.x,m.z)<3||this.blocked(m.x,m.z)}))return p.curb={start:a,end:c,ux:l,uz:h,offset:f},p}pickupAt(t,e=!1){const n=this.candidates.filter(([r,a,c])=>{const o=Math.hypot((r.x+a.x)/2-t.x,(r.z+a.z)/2-t.z);return e?c==="Соборна вулиця"&&r.x>t.x&&o<160:o>=55&&o<550});e&&n.sort((r,a)=>Jt(r[0],t)-Jt(a[0],t));const s=e?0:Math.floor(Math.random()*n.length);for(let r=0;r<n.length;r++){const a=n[(r+s)%n.length],c=!a[6]&&Jt(a[1],t)<Jt(a[0],t),o=this.makeBay(a,c);if(o&&(!this.from||Jt(o,this.from)>10))return o}return this.dropoff(new Es(t.x,t.z,""))}dropoff(t,e,n=!1){const s=this.candidates.filter(([a,c,o])=>{const l={x:(a.x+c.x)/2,z:(a.z+c.z)/2};return o!==t.name&&Jt(t,l)>200&&(e?Ba(l)===e:n||Jt(t,l)<800)}),r=Math.floor(Math.random()*s.length);for(let a=0;a<s.length;a++){const[c,o,l,h,,,f]=s[(r+a)%s.length],u=!f&&Jt(o,t)<Jt(c,t);for(const d of f?[!1]:[u,!u]){const p=this.makeBay([c,o,l,h],d);if(p&&Jt(p,t)>180&&(!e||Ba(p)===e))return p}}if(e)return this.dropoff(t);if(!n)return this.dropoff(t,void 0,!0);throw Error("No suitable curb")}transfer;get inBay(){const t=this.target.curb;if(!t)return Jt(this,this.target)<10;const e=this.x-this.target.x,n=this.z-this.target.z;return Math.abs(e*t.ux+n*t.uz)<=4.5&&Math.abs(e*t.uz-n*t.ux)<=1.1}get target(){return this.phase==="ride"?this.to:this.from}get ready(){return!this.transfer&&this.inBay&&this.parked}action(t=!1){if(!this.transfer){if(this.phase==="offer")this.paid=!1,this.phase=t?"idle":"pickup",this.timer=3,t||this.startClock();else if(this.phase!=="idle"&&this.ready){const e=this.target.curb;if(!e)return;const n=e.ux*Math.sin(this.yaw)-e.uz*Math.cos(this.yaw)>=0?1:-1,s=this.target.x-e.uz*2.7,r=this.target.z+e.ux*2.7,a=this.x+n*1.6*Math.cos(this.yaw)-.93*Math.sin(this.yaw),c=this.z+n*1.6*Math.sin(this.yaw)+.93*Math.cos(this.yaw),o=Math.max(.65,Math.hypot(s-a,r-c)/1.85);this.transfer={elapsed:0,walk:o,side:n},this.speed=0,this.crash.reset()}}}finishTransfer(){this.transfer=void 0,this.bonus+=this.availableBonus,this.phase==="pickup"?(this.phase="ride",this.startClock()):(this.cash+=this.fare+this.bonus,this.paid=!0,this.seconds=0,this.trips++,this.phase="idle",this.timer=4)}step(t,e,n,s){if(this.steer=n,this.transfer){this.transfer.elapsed+=t,this.transfer.elapsed>=this.transfer.walk+1.6&&this.finishTransfer();return}this.seconds=Math.max(0,this.seconds-t),this.phase==="idle"&&(this.timer-=t,this.timer<=0&&this.offer());const r=this.damage/100,a=this.grip,c=p=>this.upgrades[p]?1+qe.upgradeFactor[p]:1,o=Rn.maxSpeed*c(0)-Rn.speedLossAtFullDamage*r,l=o*a,h=(Rn.acceleration*c(1)-Rn.accelerationLossAtFullDamage*r)*a,f=this.speed;if(this.speed=s||!e?Math.sign(f)*Math.max(0,Math.abs(f)-t*(s?Rn.brake*c(2):Rn.coast)):Math.max(Math.min(-9*a,f+t*Rn.settleRate),Math.min(Math.min(o,Math.max(l,f-t*Rn.settleRate)),f+e*t*(e*f<0?Rn.counterAcceleration:h))),!this.speed&&!this.crash.drift)return;const u=n*(Rn.steering-Rn.steeringLossAtFullDamage*r)*Math.max(-1,Math.min(1,this.speed/4)),d=Math.max(1,Math.ceil(t*(this.crash.drift+Math.abs(this.speed)+3*Math.abs(u))/.12));for(let p=0;p<d&&(this.speed||this.crash.drift);p++)this.move(t/d,u+this.crash.spin),this.crash.decay(t/d)}move(t,e){const{x:n,z:s,half:r,side:a}=this,c={x:n,z:s,half:r,side:a,yaw:this.yaw+e*t};e&&this.obstacles.hit(c)&&(c.yaw=this.yaw),this.yaw=c.yaw;const o=this.speed*t;let l=Math.sin(this.yaw)*o+this.crash.x*t,h=-Math.cos(this.yaw)*o+this.crash.z*t;const f=(d,p)=>{if(c.x=d,c.z=p,this.obstacles.hit(c))return!1;const x=this.near(c);return x.d<x.width/2-1||!this.blocked(d,p)};c.x=n+l,c.z=s+h;const u=this.obstacles.hit(c);if(u){const d=Math.min(0,l*u.x+h*u.z),p=Math.abs(d)/(Math.hypot(l,h)||1),x=Math.min(0,this.crash.x*u.x+this.crash.z*u.z);Uo(this,u.other,u),this.crash.x-=x*u.x,this.crash.z-=x*u.z,l-=d*u.x,h-=d*u.z,this.speed=p>.86?0:this.speed*(1-p*p),f(n+l,s+h)?(this.x+=l,this.z+=h):this.speed=0;return}f(n+l,s+h)?(this.x+=l,this.z+=h):(f(n+l,s)?this.x+=l:f(n,s+h)&&(this.z+=h),this.speed*=.42)}}const aa="vinnytsia-taxi.shift.v1";function Di(i){return{x:i.x,z:i.z}}function ka(i){const{x:t,z:e,yaw:n,trips:s,cash:r,fare:a,phase:c,bonus:o,seconds:l,timer:h,from:f,to:u}=i,d=u.curb;if(!d)throw Error("Missing drop-off");return{version:1,rideId:i.rideId,assisted:i.assisted,dev:i.dev,upgrades:i.upgrades,kiosk:i.kiosks.indexOf(i.detour),paid:i.paid,paint:i.paint,clock:i.clock,saved:Date.now(),x:t,z:e,yaw:n,trips:s,cash:r,fare:a,phase:c,bonus:o,seconds:l,timer:h,from:{...Di(f),start:f.curb&&Di(f.curb.start),end:f.curb&&Di(f.curb.end)},to:{...Di(u),name:u.name,start:Di(d.start),end:Di(d.end)},garage:i.detour?i.garages.indexOf(i.detour):-1,dents:i.crash.dents.map(p=>({...p}))}}function su(i,t){try{const e=JSON.parse(t),{x:n,z:s,yaw:r,trips:a,cash:c,fare:o,phase:l,bonus:h,seconds:f,timer:u,from:d,to:p,garage:x,dents:m}=e,g=e.clock===void 0?28800:e.clock;if(!Number.isFinite(g)||g<0||g>=86400||e.version!==1||![n,s,r,a,c,o,h,f,u,p.x,p.z,e.saved].every(Number.isFinite)||n<-8e3||n>7e3||s<-6e3||s>6500||![c,a,o,h].every(I=>Number.isSafeInteger(I)&&I>=0)||!["offer","pickup","ride","idle"].includes(l)||!Array.isArray(m)||m.length>16||m.some(I=>![I.x,I.z,I.depth].every(Number.isFinite)||I.depth<0||I.depth>.56||typeof I.side!="boolean")||!Number.isInteger(x)||x<-1||x>=i.garages.length)return!1;const v=(I,N)=>I.x===N.x&&I.z===N.z;let M;if(d.start&&d.end){const I=d.start,N=d.end,B=i.candidates.find(([X,Z,,,,,H])=>v(X,I)&&v(Z,N)||!H&&v(Z,I)&&v(X,N));if(!B||(M=i.makeBay(B,v(B[1],I)),!M||!Number.isFinite(d.x)||!Number.isFinite(d.z)||Math.hypot(M.x-d.x,M.z-d.z)>6))return!1}else i.stops.some(I=>v(I,d))&&(M=i.pickupAt(d));const S=i.candidates.find(([I,N,B,,,,X])=>B===p.name&&(v(I,p.start)&&v(N,p.end)||!X&&v(N,p.start)&&v(I,p.end)));if(!M||!S)return!1;const[T,y]=v(S[0],p.start)?[S[0],S[1]]:[S[1],S[0]],_=Math.hypot(y.x-T.x,y.z-T.z),b=(y.x-T.x)/_,C=(y.z-T.z)/_,A=S[3]/2-1.25,D=new Es((T.x+y.x)/2-C*A,(T.z+y.z)/2+b*A,p.name);return Math.hypot(D.x-p.x,D.z-p.z)>6?!1:(D.curb={start:T,end:y,ux:b,uz:C,offset:A},Object.assign(i,{rideId:typeof e.rideId=="string"?e.rideId:crypto.randomUUID(),assisted:!!e.assisted||!!e.dev,dev:!!e.dev,upgrades:[0,1,2].map(I=>e.upgrades?.[I]===!0),paid:l==="idle"&&e.paid===!0&&a>0,paint:Zr.load(e.paint),clock:g,x:n,z:s,yaw:r,trips:a,cash:c,fare:o,phase:l,bonus:h,seconds:f,timer:u,from:M,to:D,detour:i.garages[x]??i.kiosks[e.kiosk],speed:0,transfer:void 0}),i.crash.reset(),i.crash.dents=m,!0)}catch{return!1}}class ru{route=[];target;edge;next=0;notice=0;update(t,e,n=!1){if(!t.detour&&t.phase==="idle")return this.target=void 0,this.route=[],this.notice=0,this.route;const{a:s,b:r,x:a,z:c,d:o}=t.near(t),l=this.target!==t.destination;if(!l&&!n&&e<this.next)return this.route;const h=this.edge?.includes(s)&&this.edge.includes(r),f=this.route.some((u,d)=>u===s&&this.route[d+1]===r||u===r&&this.route[d+1]===s);if(!l&&!n&&!h&&!f&&Jt(t,t.destination)>10&&(this.notice=e+2200),(l||n)&&(this.notice=0),!h||l||n)this.route=t.path(t,t.destination),this.edge=[s,r];else{const u=this.route.filter(p=>"links"in p),d=this.route[0];Jt(d,t)>12||e>=this.recheck?(this.route=t.path(t,t.destination),this.recheck=e+1600):this.route=o>.2?[{x:t.x,z:t.z},{x:a,z:c},...u]:[{x:t.x,z:t.z},...u]}return this.target=t.destination,this.next=e+450,this.route}recheck=0}function Bl(i){const t=i.near({x:-895,z:-541});return i.path({x:-384.8,z:-433.5},t.b).map(({x:e,z:n})=>[e,n])}function dc(i,t,e){const n=new Map;function s([h,f]){const u=h+","+f;let d=n.get(u);return d||(d={x:h,z:f,incoming:[],cost:1/0},n.set(u,d)),d}function r(h,f){let u=s(h[0]);for(const d of h.slice(1)){const p=s(d);if(u===p)continue;const x=Jt(u,p);p.incoming.push([u,x]),u.incoming.push([p,x*f]),u=p}}const a=Bl(i);if(e)for(const h of i.mapTracks)r(h,8);else r(a,6);for(const h of t.routes)h.kind===(e?"tram":"trolleybus")&&r(h.path,6);const c=e?{x:-2500,z:70}:s(a.at(-1)),o=[...n.values()].reduce((h,f)=>Jt(h,c)<Jt(f,c)?h:f),l=[o];o.cost=0;for(const h of l)for(const[f,u]of h.incoming)f.cost>h.cost+u&&(f.cost=h.cost+u,f.next=h,l.push(f));return h=>{let f=n.get(h.x+","+h.z);const u=[];if(!f||!Number.isFinite(f.cost))return u;for(;f;)u.push(f),f=f.next;return u}}function au(i){return["5","10"].includes(i)?18:["1","6","6а","6a"].includes(i.toLowerCase())?90:48}function kl(i,t,e){return i.oneWay&&i.lanes>1?i.width*(.5-((e?0:t%i.lanes)+.5)/i.lanes):i.width<=4.2?0:i.width/2-(e?1.52:1.28)}function Ga(i,t){const e=t*(i.width/2+.63),n=t*1.9;return{x:i.x+Math.cos(i.yaw)*e-Math.sin(i.yaw)*n,z:i.z+Math.sin(i.yaw)*e+Math.cos(i.yaw)*n}}const Fo=(i,t)=>(i+t.offset)%32,ou=i=>i<16?"green":i<19?"yellow":"red";function cu(i,t){const e=Fo(t,i),n=(Math.min(1,Math.max(0,(e-20)/10))-.5)*(i.width+2),s=Math.floor((t+i.offset)/32)%2?1:-1;return{x:i.x+Math.cos(i.yaw)*n*s,z:i.z+Math.sin(i.yaw)*n*s,yaw:i.yaw+s*Math.PI/2,moving:e>=20&&e<30}}function $i(i,t){return Math.atan2(t.x-i.x,i.z-t.z)}class oa{points=[];length=0;at=[];stops=[];constructor(t,e=[]){for(const n of t){const s=this.points.at(-1),r=s?Jt(s,n):0;s&&r<.1||(this.points.push(n),this.length+=r,this.at.push(this.length))}for(const[n,s]of e){const{s:r,d:a}=this.project({x:n,z:s});a<15&&!this.stops.some(c=>Math.abs(r-c)<32)&&this.stops.push(r)}}project(t){let e=0,n=1/0;for(let s=1;s<this.points.length;s++){const r=this.points[s-1],a=this.points[s],c=this.at[s]-this.at[s-1],o=Math.max(0,Math.min(1,((t.x-r.x)*(a.x-r.x)+(t.z-r.z)*(a.z-r.z))/(c*c))),l=Math.hypot(r.x+(a.x-r.x)*o-t.x,r.z+(a.z-r.z)*o-t.z);l<n&&(e=this.at[s-1]+o*c,n=l)}return{s:e,d:n}}sample(t){t=Math.min(this.length,Math.max(0,t));let e=1;for(;e<this.at.length-1&&t>this.at[e];)e++;const n=this.points[e-1],s=this.points[e],r=(t-this.at[e-1])/(this.at[e]-this.at[e-1]);return{x:n.x+(s.x-n.x)*r,z:n.z+(s.z-n.z)*r}}}class Zs{returning=!1;crash=new zl;offset={x:0,z:0,yaw:0};skid(t,e){const{crash:n,offset:s}=this;if(!n.drift&&!s.x&&!s.z&&!s.yaw)return;const r=Math.max(1,Math.ceil(e*(n.drift+8)/.11)),a=e/r;for(let c=0;c<r;c++){const o=n.drift>.8?0:Math.min(1,a*2.2),l=a*n.x-s.x*o,h=a*n.z-s.z*o,f=a*n.spin-s.yaw*o,u={x:this.x+l,z:this.z+h,yaw:this.yaw+f,half:this.half,side:this.side},d=t.obstacles.hit(u,this);if(d||t.blocked(u.x,u.z)&&t.near(u).d>4){d&&n.drift>2&&Uo(this,d.other,d),n.reset();break}this.x+=l,this.z+=h,this.yaw+=f,s.x+=l,s.z+=h,s.yaw+=f,n.decay(a)}}x=0;z=0;yaw=0;speed=0;wait=0;lane=0;lateral=0;half;side;track;s;line;id;constructor(t,e,n,s){this.track=t,this.s=e,this.id=n,this.line=s,this.crash.mass=s?.kind==="tram"?35:s?12:1,this.side=s?1.29:1,this.half=s?s.kind==="tram"?7.09:5.79:2.06}place(t,e=!1,n=1/60){const{track:s,s:r,half:a}=this,c=s.sample(r),o=$i(s.sample(r-a),s.sample(r+a)),l=o-(this.yaw-this.offset.yaw);if(this.yaw=e||this.line?o:this.yaw-this.offset.yaw+Math.max(-1.6*n,Math.min(1.6*n,Math.atan2(Math.sin(l),Math.cos(l)))),this.line?.kind!=="tram"){const h=t.near(c,o),u=kl(h,this.id,!!this.line)-this.lane,d=Math.min(1.55,this.speed*.25),p=Math.max(-d,Math.min(d,u*2));this.lateral=e?0:this.lateral+(p-this.lateral)*(1-Math.exp(-n*5)),this.lane+=e?u:Math.max(-d,Math.min(d,this.lateral))*n}this.x=c.x+Math.cos(this.yaw)*this.lane,this.z=c.z+Math.sin(this.yaw)*this.lane}}class lu{fleet=[];night=!1;network;syncService(t=!1){const e=this.g.clock<18e3;if(e===this.night&&!t)return;if(this.night=e,t||!e){if(this.vehicles=this.vehicles.filter(a=>!a.line),!e)for(const{line:a,track:c,s:o,id:l}of this.fleet){const h=new Zs(c,o,l,a);h.place(this.g,!0),Jt(this.g,h)>18&&!this.vehicles.some(f=>pi(f,h))&&this.vehicles.push(h)}return}const n=dc(this.g,this.network,!0),s=dc(this.g,this.network,!1),r=this.g.near({x:-895,z:-541}).b;for(const a of this.vehicles){if(!a.line)continue;const c=a.track.sample(a.s),o=a.track.at.findIndex(u=>u>a.s),l=a.track.points[o<0?a.track.points.length-1:o],h=a.line.kind==="bus"?this.g.path(l,r):a.line.kind==="tram"?n(l):s(l);a.returning=!0;const f=new oa([c,...h]);f.length>0&&(a.track=f,a.s=0),a.wait=0}}platforms=[];stopIndex=new di;addPlatform(t,e,n){const s=this.g,r=$i(t.sample(e-5),t.sample(e+5)),a=Math.sin(r),c=-Math.cos(r),o=t.sample(e),l=n.kind==="tram",h=s.near(o,r);if(!l&&h.d>20||s.onBridge(o.x,o.z))return;const f=(n.kind==="tram"?"Т":n.kind==="bus"?"А":"Тр")+n.ref,u=l||h.d>h.width/2?o:h;for(const d of l?[3.25,4,5,6,7,8,9,10,11,12,2.55]:[h.width/2+1.6,h.width/2+2.6,h.width/2+3.6,4,6,9,12,14]){const p=u.x-c*d,x=u.z+a*d,m=this.stopIndex.at(p,x).find(g=>Jt(g,{x:p,z:x})<10&&Math.abs((g.x-p)*c-(g.z-x)*a)<1.2&&(g.x-o.x)*-c+(g.z-o.z)*a>1.5&&Math.cos(g.yaw-r)>.5);if(m)return m.refs.add(f),m;for(const g of[!0,!1])for(const v of[0,4,-4,8,-8,12,-12]){const M={x:p+a*v,z:x+c*v,yaw:r,full:g,refs:new Set([f])};if(!((M.x-o.x)*-c+(M.z-o.z)*a<1.6||this.stopIndex.at(M.x,M.z).some(S=>Jt(S,M)<(g?6:3.4)))&&!(g?[-2.4,-1,0,1,2.4]:[0]).some(S=>{const T=M.x+S*a,y=M.z+S*c;return s.clearance(T,y)<(g?1.2:.5)||s.rails(T,y)<(g?3:2.45)||s.yard(T,y)<3||s.water(T,y)||s.blocked(T,y)||this.lights.some(_=>Jt(_,{x:T,z:y})<_.width/2+2)})){if(l){const S=t.sample(Math.max(0,Math.min(t.length,e+v)));if((M.x-S.x)*-c+(M.z-S.z)*a<(g?2.8:2.45))continue}return this.platforms.push(M),this.stopIndex.add(M,M.x,M.z,M.x,M.z,24),M}}}}time=0;vehicles=[];lights=[];signals=new di;sidewalks=new di;g;seed=57;random(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}constructor(t,e){this.network=e,this.g=t,t.obstacles.vehicles=()=>this.vehicles;for(const[n,s]of[[-306.28,56.93],...e.signals,...e.crossings]){const r=t.near({x:n,z:s});if(r.d>5||this.signals.at(n,s).some(o=>Jt(o,{x:n,z:s})<42))continue;let a={x:r.x,z:r.z,yaw:$i(r.a,r.b),width:r.width,offset:Math.abs(Math.floor(n/100))%15},c=!1;for(const o of[0,4,-4,7,-7,10,-10,13,-13,16,-16,20,-20]){const l=t.near({x:r.x+Math.sin(a.yaw)*o,z:r.z-Math.cos(a.yaw)*o});if(l.d>2||t.onBridge(l.x,l.z))continue;const h={...a,x:l.x,z:l.z,width:l.width,yaw:$i(l.a,l.b)};if([-1,1].every(f=>{const u=Ga(h,f),d=f*(h.width/2+1);return t.clearance(h.x+Math.cos(h.yaw)*d,h.z+Math.sin(h.yaw)*d)>.3&&t.clearance(u.x,u.z)>.3&&!t.blocked(u.x,u.z)&&t.rails(u.x,u.z)>2.35&&t.yard(u.x,u.z)>2&&!t.water(u.x,u.z)})){a=h,c=!0;break}}if(c){this.lights.push(a);for(const o of[-1,1]){const l=Ga(a,o);t.rails(l.x,l.z)>2.35&&t.obstacles.fixed.insert(l.x,l.z,.11)}this.signals.add(a,a.x,a.z,a.x,a.z,65)}}for(const[n,s,r,a]of t.roads){if(r.includes("міст")||t.onBridge((n.x+s.x)/2,(n.z+s.z)/2))continue;const c=Jt(n,s);for(let o=12;o<c-8;o+=16+this.random()*30){const l={x:n.x+(s.x-n.x)*o/c,z:n.z+(s.z-n.z)*o/c,width:a,yaw:$i(n,s),offset:this.random()*32};this.sidewalks.add(l,l.x,l.z,l.x,l.z,140)}}for(const n of[...e.routes].sort((s,r)=>Number([2024176,2003642].includes(r.id))-Number([2024176,2003642].includes(s.id)))){const s=new oa(n.path.map(([c,o])=>({x:c,z:o})),n.stops);s.stops.sort((c,o)=>c-o),s.stops=s.stops.map(c=>{for(const o of[0,8,-8,16,-16,24,-24,32,-32,40,-40,48,-48,56,-56]){const l=Math.max(.1,Math.min(s.length,c+o)),h=this.addPlatform(s,l,n);if(!h)continue;const f=s.project(h).s;return Math.abs(f-l)<=12?Math.max(.1,f):l}return Math.max(.1,c)}).sort((c,o)=>c-o).filter((c,o,l)=>!o||c-l[o-1]>12);const r=Math.ceil(s.length/(n.kind==="tram"?1800:n.kind==="bus"?2400:au(n.ref)*60/15*7.5)),a=n.id===2003642?s.project({x:-339,z:46}).s:n.id===2024176?s.project({x:-256,z:65}).s:this.random()*s.length;for(let c=0;c<r;c++){const o=new Zs(s,(a+c*s.length/r)%s.length,this.vehicles.length,n);o.place(t,!0),!this.vehicles.some(l=>Jt(l,o)<18)&&Jt(t,o)>18&&this.vehicles.push(o)}}for(const{line:n,track:s,s:r,id:a}of this.vehicles)n&&this.fleet.push({line:n,track:s,s:r,id:a});this.fill()}fill(){const t=this.g,e=t.index.at(t.x,t.z);if(e.length)for(let n=0;n<32&&this.vehicles.filter(s=>!s.line).length<26;n++){const[s,r,,,,,a]=t.roads[e[Math.floor(this.random()*e.length)]],c=this.random()>.5||a?[s,r]:[r,s];for(let h=0;h<20;h++){const f=c.at(-1),u=c[c.length-2],d=f.links.filter(p=>p!==u&&(f.x-u.x)*(p.x-f.x)+(f.z-u.z)*(p.z-f.z)>-.65*Jt(u,f)*Jt(p,f));if(!d.length)break;c.push(d[Math.floor(this.random()*d.length)])}const o=new oa(c);if(o.length<55)continue;const l=new Zs(o,this.random()*Math.min(110,o.length*.45),Math.floor(this.random()*1e4));l.place(t,!0),!(Jt(l,t)<45||this.vehicles.some(h=>Jt(h,l)<15))&&this.vehicles.push(l)}}step(t){this.syncService();const e=Math.ceil(t/.05);for(let n=0;n<e;n++)this.advance(t/e)}advance(t){this.time+=t;const e=[...this.vehicles,this.g],n=new di;for(const s of e)n.add(s,s.x,s.z,s.x,s.z,52);for(const s of this.vehicles){if(s.skid(this.g,t),s.crash.drift>.8)continue;if(s.wait>0){s.wait-=t;continue}let r=s.line?10:9+s.id%5;const a=Math.sin(s.yaw),c=-Math.cos(s.yaw),o=x=>(x.x-s.x)*a+(x.z-s.z)*c,l=x=>Math.abs((x.x-s.x)*c-(x.z-s.z)*a);for(const x of this.signals.at(s.x,s.z)){const m=o(x)-s.half-2.5;m>=-.05&&m<30&&l(x)<x.width/2+1&&Fo(this.time,x)>=16&&(r=Math.min(r,Math.max(0,m*1.6)))}const h=[];for(const x of n.at(s.x,s.z)){if(x===s||Math.abs(x.x-s.x)>48||Math.abs(x.z-s.z)>48)continue;h.push(x);const m=o(x);if(m<=0||l(x)>=s.side+x.side+.12)continue;const g=Math.cos(s.yaw-x.yaw);if(Math.abs(g)<.75&&x!==this.g)continue;const v=m-s.half-x.half-1.25;r=Math.min(r,Math.max(0,Math.min(v*1.4,Math.sqrt(Math.max(0,8*v)))))}if(s.line?.kind!=="tram"&&h.length){for(const x of h){if(!(x instanceof Zs)||x.line?.kind!=="tram"||Jt(x,s)>36)continue;const m=Math.sin(x.yaw),g=-Math.cos(x.yaw),v=(s.x-x.x)*m+(s.z-x.z)*g;if(v<-x.half-s.half-1)continue;const M=Math.abs(a*g-c*m)>.32,S=x.half+s.half+1;if(M&&v>-S&&v<S+Math.max(3,x.speed*2.6)){const T=(s.x-x.x)*g-(s.z-x.z)*m,y=-T/(a*g-c*m);if(y>0&&y<20&&Math.abs(T)>x.side+s.half+.3){const _=Math.abs(T)-x.side-s.half-1;r=Math.min(r,Math.max(0,_*1.4))}}}if(!s.line&&r>0)for(let x=1;x<=12;x+=2){const m=s.track.sample(s.s+x),g=$i(s.track.sample(s.s+x-s.half),s.track.sample(s.s+x+s.half)),v={x:m.x+Math.cos(g)*s.lane,z:m.z+Math.sin(g)*s.lane,yaw:g,half:s.half+.45,side:s.side+.13};if(h.some(M=>o(M)>0&&M!==this.g&&pi(v,M))){r=Math.min(r,Math.max(0,(x-1)*1.25));break}}}for(const x of s.track.stops)x>s.s&&(r=Math.min(r,Math.max(.7,(x-s.s)*1.3)));s.speed=Math.min(r,s.speed+t*(s.line?2.3:3.6));const f={s:s.s,x:s.x,z:s.z,yaw:s.yaw,lane:s.lane,lateral:s.lateral};s.s+=s.speed*t;const u=s.track.stops.find(x=>x>f.s&&x<=s.s);u!==void 0&&(s.s=u);const d=u===void 0&&!!s.line&&!s.returning&&s.s>=s.track.length;d&&(s.s=0),s.place(this.g,d,t),d||(s.x+=s.offset.x,s.z+=s.offset.z,s.yaw+=s.offset.yaw);const p=d?e.some(x=>x!==s&&pi(s,x)):hu(s,f,h);p?(Object.assign(s,f),typeof p=="object"&&p.other===this.g&&Uo(s,p.other,p),s.speed=0):d?s.offset={x:0,z:0,yaw:0}:u!==void 0&&(s.wait=Yh,s.speed=0)}this.vehicles=this.vehicles.filter(s=>s.line?!s.returning||s.s<s.track.length:s.s<s.track.length&&Jt(s,this.g)<340),Math.floor(this.time*2)!==Math.floor((this.time-t)*2)&&this.fill()}}function hu(i,t,e){if(!e.length)return!1;const n=i.yaw-t.yaw,s=Math.atan2(Math.sin(n),Math.cos(n)),r=Math.max(1,Math.ceil((Jt(i,t)+(i.half+1)*Math.abs(s))/.35)),a={...t,half:i.half,side:i.side};for(let c=1;c<=r;c++){const o=c/r;a.x=t.x+(i.x-t.x)*o,a.z=t.z+(i.z-t.z)*o,a.yaw=t.yaw+s*o;for(const l of e){const h=pi(a,l);if(h)return{...h,other:l}}}return!1}const Gl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Hl=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{t[s]!=null&&n.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Hl(s);n.appendChild(r)}),n},uu=(i,t={})=>{const n={...Gl,...t};return Hl(["svg",n,i])};const fu=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const pc=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const du=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const pu=i=>{const t=du(i);return t.charAt(0).toUpperCase()+t.slice(1)};const mu=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),mc=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],gc=(i,{nameAttr:t,icons:e,attrs:n})=>{const s=i.getAttribute(t);if(s==null)return;const r=pu(s),a=e[r];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const c=mu(i),o=pc(c)||pc(n)?{}:{"aria-hidden":"true"},l={...Gl,"data-lucide":s,...o,...n,...c},h=mc(c),f=mc(n),u=fu("lucide",`lucide-${s}`,...h,...f);u&&Object.assign(l,{class:u});const d=uu(a,l);return i.parentNode?.replaceChild(d,i)};const gu=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const xu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const _u=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];const vu=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];const Mu=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];const Su=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const yu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Vl=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:s}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(a=>gc(a,{nameAttr:t,icons:i,attrs:e})),s&&Array.from(n.querySelectorAll("template")).forEach(c=>Vl({icons:i,nameAttr:t,attrs:e,root:c.content,inTemplates:s})),t==="data-lucide"){const a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(c=>gc(c,{nameAttr:"icon-name",icons:i,attrs:e})))}};const Oo="188",bu=0,xc=1,Eu=2,Cs=1,wu=2,ws=3,wi=0,xn=1,Dn=2,ts=0,Ps=1,_c=2,vc=3,Mc=4,Tu=5,Qi=100,Au=101,Ru=102,Cu=103,Pu=104,Lu=200,Iu=201,Du=202,Nu=203,Wl=204,Xl=205,Uu=206,Fu=207,Ou=208,zu=209,Bu=210,ku=211,Gu=212,Hu=213,Vu=214,Ha=0,Va=1,Wa=2,Fs=3,Xa=4,qa=5,Ya=6,Za=7,ql=0,Wu=1,Xu=2,si=0,Yl=1,Zl=2,Jl=3,Kl=4,$l=5,Ql=6,jl=7,th=300,mi=301,Ti=302,Ar=303,Rr=304,Nr=1e3,ei=1001,Ja=1002,Ye=1003,ca=1004,Sc=1005,gn=1006,qu=1007,ns=1008,yn=1009,eh=1010,nh=1011,Os=1012,zo=1013,Vn=1014,bn=1015,Wn=1016,Bo=1017,ko=1018,is=1020,ih=35902,sh=35899,rh=1021,ah=1022,Gn=1023,ai=1026,jn=1027,Go=1028,Ho=1029,Ai=1030,Vo=1031,Wo=1033,Cr=33776,Pr=33777,Lr=33778,Ir=33779,Ka=35840,$a=35841,Qa=35842,ja=35843,to=36196,eo=37492,no=37496,io=37488,so=37489,Ur=37490,ro=37491,ao=37808,oo=37809,co=37810,lo=37811,ho=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,xo=37818,_o=37819,vo=37820,Mo=37821,So=36492,yo=36494,bo=36495,Eo=36283,wo=36284,Fr=36285,To=36286,Yu=3200,Ao=0,Zu=1,fi="",Ke="srgb",Or="srgb-linear",zr="linear",Fe="srgb",la=7680,Ju=519,Ku=512,$u=513,Qu=514,oh=515,ju=516,tf=517,ch=518,lh=519,hh=35044,yc="300 es",Nn=2e3,zs=2001;function ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){const i=Br("canvas");return i.style.display="block",i}const bc={};function kr(...i){const t="THREE."+i.shift();console.log(t,...i)}function uh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=uh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Pe(...i){i=uh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){const t=i.join(" ");t in bc||(bc[t]=!0,ie(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const rf={[Ha]:Ha,[Wa]:Ya,[Xa]:Xa,[Fs]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:Fs};class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Ls=Math.PI/180,ss=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Xo(i,t){return(i%t+t)%t}function af(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function of(i,t,e){return i!==t?(e-i)/(t-i):0}function Is(i,t,e){return(1-e)*i+e*t}function cf(i,t,e,n){return Is(i,t,1-Math.exp(-e*n))}function lf(i,t=1){return t-Math.abs(Xo(i,t*2)-t)}function hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function uf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ff(i,t){return i+Math.floor(Math.random()*(t-i+1))}function df(i,t){return i+Math.random()*(t-i)}function pf(i){return i*(.5-Math.random())}function mf(i){i!==void 0&&(Ec=i);let t=Ec+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gf(i){return i*Ls}function xf(i){return i*ss}function _f(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Gr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mf(i,t,e,n,s){const r=Math.cos,a=Math.sin,c=r(e/2),o=a(e/2),l=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(c*h,o*f,o*u,c*l);break;case"YZY":i.set(o*u,c*h,o*f,c*l);break;case"ZXZ":i.set(o*f,o*u,c*h,c*l);break;case"XZX":i.set(c*h,o*p,o*d,c*l);break;case"YXY":i.set(o*d,c*h,o*p,c*l);break;case"ZYZ":i.set(o*p,o*d,c*h,c*l);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Jr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Jr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const wc={DEG2RAD:Ls,RAD2DEG:ss,generateUUID:oi,clamp:Me,euclideanModulo:Xo,mapLinear:af,inverseLerp:of,lerp:Is,damp:cf,pingpong:lf,smoothstep:hf,smootherstep:uf,randInt:ff,randFloat:df,randFloatSpread:pf,seededRandom:mf,degToRad:gf,radToDeg:xf,isPowerOfTwo:_f,ceilPowerOfTwo:vf,floorPowerOfTwo:Gr,setQuaternionFromProperEuler:Mf,normalize:Yo,denormalize:qo},rc=class rc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rc.prototype.isVector2=!0;let xt=rc;class cs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,c){let o=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||o!==u||l!==d||h!==p){let m=o*u+l*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-c;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,c=Math.sin(c*v)/M,o=o*g+u*c,l=l*g+d*c,h=h*g+p*c,f=f*g+x*c}else{o=o*g+u*c,l=l*g+d*c,h=h*g+p*c,f=f*g+x*c;const v=1/Math.sqrt(o*o+l*l+h*h+f*f);o*=v,l*=v,h*=v,f*=v}}t[e]=o,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const c=n[s],o=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=c*p+h*f+o*d-l*u,t[e+1]=o*p+h*u+l*f-c*d,t[e+2]=l*p+h*d+c*u-o*f,t[e+3]=h*p-c*f-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,o=Math.sin,l=c(n/2),h=c(s/2),f=c(r/2),u=o(n/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],c=e[5],o=e[9],l=e[2],h=e[6],f=e[10],u=n+c+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>c&&n>f){const d=2*Math.sqrt(1+n-c-f);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(c>f){const d=2*Math.sqrt(1+c-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{const d=2*Math.sqrt(1+f-n-c);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,c=e._x,o=e._y,l=e._z,h=e._w;return this._x=n*h+a*c+s*l-r*o,this._y=s*h+a*o+r*c-n*l,this._z=r*h+a*l+n*o-s*c,this._w=a*h-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-e;if(c<.9995){const l=Math.acos(c),h=Math.sin(l);o=Math.sin(o*l)/h,e=Math.sin(e*l)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ac=class ac{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,c=t.z,o=t.w,l=2*(a*s-c*n),h=2*(c*e-r*s),f=2*(r*n-a*e);return this.x=e+o*l+a*f-c*h,this.y=n+o*h+c*l-r*f,this.z=s+o*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,c=e.y,o=e.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ac.prototype.isVector3=!0;let z=ac;const ha=new z,Tc=new cs,oc=class oc{constructor(t,e,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,o,l)}set(t,e,n,s,r,a,c,o,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=c,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],S=s[7],T=s[2],y=s[5],_=s[8];return r[0]=a*x+c*v+o*T,r[3]=a*m+c*M+o*y,r[6]=a*g+c*S+o*_,r[1]=l*x+h*v+f*T,r[4]=l*m+h*M+f*y,r[7]=l*g+h*S+f*_,r[2]=u*x+d*v+p*T,r[5]=u*m+d*M+p*y,r[8]=u*g+d*S+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8];return e*a*h-e*c*l-n*r*h+n*c*o+s*r*l-s*a*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8],f=h*a-c*l,u=c*o-h*r,d=l*r-a*o,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(c*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-c*e)*x,t[6]=d*x,t[7]=(n*o-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,c){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+t,-s*l,s*o,-s*(-l*a+o*c)+c+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ua.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};oc.prototype.isMatrix3=!0;let oe=oc;const ua=new oe,Ac=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){const i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}const Ae=Sf();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class yf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=Br("canvas")),Ni.width=t.width,Ni.height=t.height;const s=Ni.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bf=0;class Zo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(fa(s[a].image)):r.push(fa(s[a]))}else r=fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let Ef=0;const da=new z;class un extends Pi{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=ei,s=ei,r=gn,a=ns,c=Gn,o=yn,l=un.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=oi(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=th;un.DEFAULT_ANISOTROPY=1;const cc=class cc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Me(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,l=o[0],h=o[4],f=o[8],u=o[1],d=o[5],p=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,S=(d+1)/2,T=(g+1)/2,y=(h+u)/4,_=(f+x)/4,b=(p+m)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=_/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cc.prototype.isVector4=!0;let Ve=cc;class wf extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=t,o.height=e,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends wf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fh extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tf extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Yr=class Yr{constructor(t,e,n,s,r,a,c,o,l,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,o,l,h,f,u,d,p,x,m)}set(t,e,n,s,r,a,c,o,l,h,f,u,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=c,g[13]=o,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),a=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,p=c*h,x=c*f;e[0]=o*h,e[4]=-o*f,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-c*o,e[2]=x-u*l,e[6]=p+d*l,e[10]=a*o}else if(t.order==="YXZ"){const u=o*h,d=o*f,p=l*h,x=l*f;e[0]=u+x*c,e[4]=p*c-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-c,e[2]=d*c-p,e[6]=x+u*c,e[10]=a*o}else if(t.order==="ZXY"){const u=o*h,d=o*f,p=l*h,x=l*f;e[0]=u-x*c,e[4]=-a*f,e[8]=p+d*c,e[1]=d+p*c,e[5]=a*h,e[9]=x-u*c,e[2]=-a*l,e[6]=c,e[10]=a*o}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=c*h,x=c*f;e[0]=o*h,e[4]=p*l-d,e[8]=u*l+x,e[1]=o*f,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=c*o,e[10]=a*o}else if(t.order==="YZX"){const u=a*o,d=a*l,p=c*o,x=c*l;e[0]=o*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-c*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){const u=a*o,d=a*l,p=c*o,x=c*l;e[0]=o*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=c*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Af,t,Rf)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),ci.crossVectors(n,vn),ci.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),ci.crossVectors(n,vn)),ci.normalize(),Js.crossVectors(vn,ci),s[0]=ci.x,s[4]=Js.x,s[8]=vn.x,s[1]=ci.y,s[5]=Js.y,s[9]=vn.y,s[2]=ci.z,s[6]=Js.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],S=n[11],T=n[15],y=s[0],_=s[4],b=s[8],C=s[12],A=s[1],D=s[5],I=s[9],N=s[13],B=s[2],X=s[6],Z=s[10],H=s[14],Q=s[3],Y=s[7],U=s[11],q=s[15];return r[0]=a*y+c*A+o*B+l*Q,r[4]=a*_+c*D+o*X+l*Y,r[8]=a*b+c*I+o*Z+l*U,r[12]=a*C+c*N+o*H+l*q,r[1]=h*y+f*A+u*B+d*Q,r[5]=h*_+f*D+u*X+d*Y,r[9]=h*b+f*I+u*Z+d*U,r[13]=h*C+f*N+u*H+d*q,r[2]=p*y+x*A+m*B+g*Q,r[6]=p*_+x*D+m*X+g*Y,r[10]=p*b+x*I+m*Z+g*U,r[14]=p*C+x*N+m*H+g*q,r[3]=v*y+M*A+S*B+T*Q,r[7]=v*_+M*D+S*X+T*Y,r[11]=v*b+M*I+S*Z+T*U,r[15]=v*C+M*N+S*H+T*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],c=t[5],o=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=o*d-l*u,M=c*d-l*f,S=c*u-o*f,T=a*d-l*h,y=a*u-o*h,_=a*f-c*h;return e*(x*v-m*M+g*S)-n*(p*v-m*T+g*y)+s*(p*M-x*T+g*_)-r*(p*S-x*y+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],c=t[9],o=t[2],l=t[6],h=t[10];return e*(a*h-c*l)-n*(r*h-c*o)+s*(r*l-a*o)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*c-n*a,M=e*o-s*a,S=e*l-r*a,T=n*o-s*c,y=n*l-r*c,_=s*l-r*o,b=h*x-f*p,C=h*m-u*p,A=h*g-d*p,D=f*m-u*x,I=f*g-d*x,N=u*g-d*m,B=v*N-M*I+S*D+T*A-y*C+_*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/B;return t[0]=(c*N-o*I+l*D)*X,t[1]=(s*I-n*N-r*D)*X,t[2]=(x*_-m*y+g*T)*X,t[3]=(u*y-f*_-d*T)*X,t[4]=(o*A-a*N-l*C)*X,t[5]=(e*N-s*A+r*C)*X,t[6]=(m*S-p*_-g*M)*X,t[7]=(h*_-u*S+d*M)*X,t[8]=(a*I-c*A+l*b)*X,t[9]=(n*A-e*I-r*b)*X,t[10]=(p*y-x*S+g*v)*X,t[11]=(f*S-h*y-d*v)*X,t[12]=(c*C-a*D-o*b)*X,t[13]=(e*D-n*C+s*b)*X,t[14]=(x*M-p*T-m*v)*X,t[15]=(h*T-f*M+u*v)*X,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,c=t.y,o=t.z,l=r*a,h=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,h*c+n,h*o-s*a,0,l*o-s*c,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,c=e._z,o=e._w,l=r+r,h=a+a,f=c+c,u=r*l,d=r*h,p=r*f,x=a*h,m=a*f,g=c*f,v=o*l,M=o*h,S=o*f,T=n.x,y=n.y,_=n.z;return s[0]=(1-(x+g))*T,s[1]=(d+S)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(u+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+M)*_,s[9]=(m-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length();const c=Ui.set(s[4],s[5],s[6]).length(),o=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);const l=1/a,h=1/c,f=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=a,n.y=c,n.z=o,this}makePerspective(t,e,n,s,r,a,c=Nn,o=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(c===Nn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(c===zs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,c=Nn,o=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,x;if(o)p=1/(a-r),x=a/(a-r);else if(c===Nn)p=-2/(a-r),x=-(a+r)/(a-r);else if(c===zs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yr.prototype.isMatrix4=!0;let Oe=Yr;const Ui=new z,Cn=new Oe,Af=new z(0,0,0),Rf=new z(1,1,1),ci=new z,Js=new z,vn=new z,Cc=new Oe,Pc=new cs;class gi{constructor(t=0,e=0,n=0,s=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cf=0;const Lc=new z,Fi=new cs,Yn=new Oe,Ks=new z,fs=new z,Pf=new z,Lf=new cs,Ic=new z(1,0,0),Dc=new z(0,1,0),Nc=new z(0,0,1),Uc={type:"added"},If={type:"removed"},Oi={type:"childadded",child:null},pa={type:"childremoved",child:null};let ma=!0,ga=!0;class Qe extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new z,e=new gi,n=new cs,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new oe}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=ma,this.matrixWorldAutoUpdate=ga,this.matrixWorldNeedsUpdate=!1,this.layers=new dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(fs,Ks,this.up):Yn.lookAt(Ks,fs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const o=c.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){const f=o[l];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(t.materials,this.material[o]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const o=this.animations[c];s.animations.push(r(t.animations,o))}}if(e){const c=a(t.geometries),o=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(c){const o=[];for(const l in c){const h=c[l];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ma}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ma=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ga}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ga=t}}Qe.DEFAULT_UP=new z(0,1,0);class tn extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Df={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const c=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},vi={h:0,s:0,l:0};function _a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class re{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Xo(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_a(a,r,t+1/3),this.g=_a(a,r,t),this.b=_a(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Ae.workingToColorSpace(ln.copy(this),t),Math.round(Me(ln.r*255,0,255))*65536+Math.round(Me(ln.g*255,0,255))*256+Math.round(Me(ln.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),c=Math.min(n,s,r);let o,l;const h=(c+a)/2;if(c===a)o=0,l=0;else{const f=a-c;switch(l=h<=.5?f/(a+c):f/(2-a-c),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return t.h=o,t.s=l,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ke){Ae.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(vi),Pn.s===0&&(Pn.h=vi.h),vi.s===0&&(vi.h=Pn.h);const n=Is(Pn.h,vi.h,e),s=Is(Pn.s,vi.s,e),r=Is(Pn.l,vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new re;re.NAMES=ph;class Jo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new Jo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fc extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ln=new z,Zn=new z,va=new z,Jn=new z,zi=new z,Bi=new z,Oc=new z,Ma=new z,Sa=new z,ya=new z,ba=new Ve,Ea=new Ve,wa=new Ve;class ti{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),Zn.subVectors(n,e),va.subVectors(t,e);const a=Ln.dot(Ln),c=Ln.dot(Zn),o=Ln.dot(va),l=Zn.dot(Zn),h=Zn.dot(va),f=a*l-c*c;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*o-c*h)*u,p=(a*h-c*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,c,o){return this.getBarycoord(t,e,n,s,Jn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Jn.x),o.addScaledVector(a,Jn.y),o.addScaledVector(c,Jn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return ba.setScalar(0),Ea.setScalar(0),wa.setScalar(0),ba.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),wa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ba,r.x),a.addScaledVector(Ea,r.y),a.addScaledVector(wa,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),Zn.subVectors(t,e),Ln.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Ln.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ti.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,c;zi.subVectors(s,n),Bi.subVectors(r,n),Ma.subVectors(t,n);const o=zi.dot(Ma),l=Bi.dot(Ma);if(o<=0&&l<=0)return e.copy(n);Sa.subVectors(t,s);const h=zi.dot(Sa),f=Bi.dot(Sa);if(h>=0&&f<=h)return e.copy(s);const u=o*f-h*l;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(zi,a);ya.subVectors(t,r);const d=zi.dot(ya),p=Bi.dot(ya);if(p>=0&&d<=p)return e.copy(r);const x=d*l-o*p;if(x<=0&&l>=0&&p<=0)return c=l/(l-p),e.copy(n).addScaledVector(Bi,c);const m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Oc.subVectors(r,s),c=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Oc,c);const g=1/(m+x+u);return a=x*g,c=u*g,e.copy(n).addScaledVector(zi,a).addScaledVector(Bi,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Li{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ds),Qs.subVectors(this.max,ds),ki.subVectors(t.a,ds),Gi.subVectors(t.b,ds),Hi.subVectors(t.c,ds),!Ta(Nf,ki,Gi,Hi,Qs)))return!1;li.subVectors(Gi,ki),hi.subVectors(Hi,Gi),Mi.subVectors(ki,Hi);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Mi.z,Mi.y,li.z,0,-li.x,hi.z,0,-hi.x,Mi.z,0,-Mi.x,-li.y,li.x,0,-hi.y,hi.x,0,-Mi.y,Mi.x,0];return Ta(e,ki,Gi,Hi,Qs)?(js.crossVectors(li,hi),e=[js.x,js.y,js.z],Ta(e,ki,Gi,Hi,Qs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new z,new z,new z,new z,new z,new z,new z,new z],In=new z,$s=new Li,ki=new z,Gi=new z,Hi=new z,li=new z,hi=new z,Mi=new z,ds=new z,Qs=new z,js=new z,Si=new z,Nf=[1,0,0,0,1,0,0,0,1];function Ta(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const c=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),o=t.dot(Si),l=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(o,l,h),Math.min(o,l,h))>c)return!1}return!0}const Je=new z,tr=new xt;let Uf=0;class Tn extends Pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?Jr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yo(t,this.array)}}class mh extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gh extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ie extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ff=new Li,ps=new z,Aa=new z;class qs{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Aa)),this.expandByPoint(ps.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Of=0;const En=new Oe,Ra=new Qe,Vi=new z,Mn=new Li,ms=new Li,On=new z,er=new z,nr=new z;class an extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ef(t)?gh:mh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,Mn.min),nr.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(er),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const c=e[r];ms.setFromBufferAttribute(c),this.morphTargetsRelative?(er.addVectors(Mn.min,ms.min),nr.addVectors(Mn.max,ms.max),Mn.expandByPoint(er),Mn.expandByPoint(nr)):(Mn.expandByPoint(ms.min),Mn.expandByPoint(ms.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,a=e.length;r<a;r++){const c=e[r],o=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)On.fromBufferAttribute(c,l),o&&(Vi.fromBufferAttribute(t,l),On.add(Vi)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const c=[],o=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new z,o[C]=new z;const h=new z,f=new z,u=new z,d=new xt,p=new xt,x=new xt,m=new z,g=new z;function v(C,A,D){l[C]=l[A]=l[D]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),f.sub(h),u.sub(h),p.sub(d),x.sub(d);const I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),c[C].add(m),c[A].add(m),c[D].add(m),o[C].add(g),o[A].add(g),o[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){const D=M[C],I=D.start,N=D.count;for(let B=I,X=Math.min(t.count,I+N);B<X;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new z,T=new z,y=new z,_=new z;function b(C){y.fromBufferAttribute(s,C),_.copy(y);const A=c[C];S.copy(A),S.sub(y.multiplyScalar(y.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),T.crossVectors(_,A);const I=T.dot(o[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,I)}for(let C=0,A=n.count;C<A;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new z,r=new z,a=new z,c=new z,o=new z,l=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),c.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),c.add(h),o.add(h),l.add(h),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(c,o){const l=c.array,h=c.itemSize,f=c.normalized,u=new l.constructor(o.length*h);let d=0,p=0;for(let x=0,m=o.length;x<m;x++){c.isInterleavedBufferAttribute?d=o[x]*c.data.stride+c.offset:d=o[x]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Tn(u,h,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,n=this.index.array,s=this.attributes;for(const c in s){const o=s[c],l=t(o,n);e.setAttribute(c,l)}const r=this.morphAttributes;for(const c in r){const o=[],l=r[c];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);o.push(d)}e.morphAttributes[c]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,o=a.length;c<o;c++){const l=a[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const l in o)o[l]!==void 0&&(t[l]=o[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const l=n[o];t.data.attributes[o]=l.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const l=this.morphAttributes[o],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hh,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=zc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=zc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function zc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const dn=new z;class Hr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yo(t,this.data.array)}}const Ca=new z,Bf=new z,kf=new oe;class Qn{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ca.subVectors(n,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ca),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kf.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Gf=0;class ls extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ps,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const c in r){const o=r[c];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xh extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const gs=new z,Xi=new z,qi=new z,Yi=new xt,xs=new xt,_h=new Oe,ir=new z,_s=new z,sr=new z,Bc=new xt,Pa=new xt,kc=new xt;class Hf extends Qe{constructor(t=new xh){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zf(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Hr(n,3,0,!1)),Wi.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),_h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;rr(ir.set(-.5,-.5,0),qi,a,Xi,s,r),rr(_s.set(.5,-.5,0),qi,a,Xi,s,r),rr(sr.set(.5,.5,0),qi,a,Xi,s,r),Bc.set(0,0),Pa.set(1,0),kc.set(1,1);let c=t.ray.intersectTriangle(ir,_s,sr,!1,gs);if(c===null&&(rr(_s.set(-.5,.5,0),qi,a,Xi,s,r),Pa.set(0,1),c=t.ray.intersectTriangle(ir,sr,_s,!1,gs),c===null))return;const o=t.ray.origin.distanceTo(gs);o<t.near||o>t.far||e.push({distance:o,point:gs.clone(),uv:ti.getInterpolation(gs,ir,_s,sr,Bc,Pa,kc,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function rr(i,t,e,n,s,r){Yi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xs.x=r*Yi.x-s*Yi.y,xs.y=s*Yi.x+r*Yi.y):xs.copy(Yi),i.copy(t),i.x+=xs.x,i.y+=xs.y,i.applyMatrix4(_h)}const $n=new z,La=new z,ar=new z,or=new z;class Vf{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){La.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),or.copy(this.origin).sub(La);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ar),c=or.dot(this.direction),o=-or.dot(ar),l=or.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*o-c,u=a*c-o,p=r*h,f>=0)if(u>=-p)if(u<=p){const x=1/h;f*=x,u*=x,d=f*(f+a*u+2*c)+u*(a*f+u+2*o)+l}else u=r,f=Math.max(0,-(a*u+c)),d=-f*f+u*(u+2*o)+l;else u=-r,f=Math.max(0,-(a*u+c)),d=-f*f+u*(u+2*o)+l;else u<=-p?(f=Math.max(0,-(-a*r+c)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(f=Math.max(0,-(a*r+c)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+c)),d=-f*f+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(La).addScaledVector(ar,u),d}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,c,o;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(c=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(c=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,c=this.direction,o=c.x,l=c.y,h=c.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(o),T=Math.abs(l),y=Math.abs(h);let _,b,C,A,D,I,N,B,X,Z,H,Q;if(S>=T&&S>=y?(C=o,I=f,X=p,Q=g,o>=0?(_=l,b=h,A=u,D=d,N=x,B=m,Z=v,H=M):(_=h,b=l,A=d,D=u,N=m,B=x,Z=M,H=v)):T>=y?(C=l,I=u,X=x,Q=v,l>=0?(_=h,b=o,A=d,D=f,N=m,B=p,Z=M,H=g):(_=o,b=h,A=f,D=d,N=p,B=m,Z=g,H=M)):(C=h,I=d,X=m,Q=M,h>=0?(_=o,b=l,A=f,D=u,N=p,B=x,Z=g,H=v):(_=l,b=o,A=u,D=f,N=x,B=p,Z=v,H=g)),C===0)return null;const Y=_/C,U=b/C,q=1/C,it=A-Y*I,at=D-U*I,G=N-Y*X,lt=B-U*X,gt=Z-Y*Q,Lt=H-U*Q,pt=gt*lt-Lt*G,Gt=it*Lt-at*gt,ge=G*at-lt*it;if(s){if(pt<0||Gt<0||ge<0)return null}else if((pt<0||Gt<0||ge<0)&&(pt>0||Gt>0||ge>0))return null;const Kt=pt+Gt+ge;if(Kt===0)return null;const le=q*(pt*I+Gt*X+ge*Q);return(Kt>0?le<0:le>0)?null:this.at(le/Kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gc=new Oe,yi=new Vf,cr=new qs,Hc=new z,lr=new z,hr=new z,ur=new z,Vc=new z,Wc=new z,Xc=new z,fr=new xt,dr=new xt,pr=new xt,Ia=new Ve,mr=new Ve,qc=new z,gr=new z;class he extends Qe{constructor(t=new an,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],c=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){mr.setScalar(0);for(let l=0,h=a.length;l<h;l++){const f=o[l];f!==0&&(Ia.fromBufferAttribute(a[l],e),c?mr.addScaledVector(Ia,f):mr.addScaledVector(Ia.sub(n),f))}n.add(mr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(cr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(cr,Hc)===null||yi.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,T=M;S<T;S+=3){const y=c.getX(S),_=c.getX(S+1),b=c.getX(S+2);s=xr(this,g,t,n,l,h,f,y,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=c.getX(m),M=c.getX(m+1),S=c.getX(m+2);s=xr(this,a,t,n,l,h,f,v,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,T=M;S<T;S+=3){const y=S,_=S+1,b=S+2;s=xr(this,g,t,n,l,h,f,y,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=m,M=m+1,S=m+2;s=xr(this,a,t,n,l,h,f,v,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Wf(i,t,e,n,s,r,a,c){let o;if(t.side===xn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,t.side===wi,c),o===null)return null;gr.copy(c),gr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(gr);return l<e.near||l>e.far?null:{distance:l,point:gr.clone(),object:i}}function xr(i,t,e,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,lr),i.getVertexAttribute("position",o,hr),i.getVertexAttribute("position",l,ur);const h=Wf(i,t,e,n,lr,hr,ur,qc);if(h){const f=new z;ti.getBarycoord(qc,lr,hr,ur,f),s&&(i.getVertexAttribute("uv",c,fr),i.getVertexAttribute("uv",o,dr),i.getVertexAttribute("uv",l,pr),h.uv=new xt().addScaledVector(fr,f.x).addScaledVector(dr,f.y).addScaledVector(pr,f.z)),r&&(i.getVertexAttribute("uv1",c,fr),i.getVertexAttribute("uv1",o,dr),i.getVertexAttribute("uv1",l,pr),h.uv1=new xt().addScaledVector(fr,f.x).addScaledVector(dr,f.y).addScaledVector(pr,f.z)),a&&(i.getVertexAttribute("normal",c,Vc),i.getVertexAttribute("normal",o,Wc),i.getVertexAttribute("normal",l,Xc),h.normal=new z().addScaledVector(Vc,f.x).addScaledVector(Wc,f.y).addScaledVector(Xc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:c,b:o,c:l,normal:new z,materialIndex:0};ti.getNormal(lr,hr,ur,u.normal),h.face=u,h.barycoord=f}return h}class vh extends un{constructor(t=null,e=1,n=1,s,r,a,c,o,l=Ye,h=Ye,f,u){super(null,a,c,o,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yc extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new Oe,Zc=new Oe,_r=[],Jc=new Li,Xf=new Oe,vs=new he,Ms=new qs;class Bs extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Jc.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Jc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Ms.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Zc.multiplyMatrices(n,Zi),vs.matrixWorld=Zc,vs.raycast(t,_r);for(let a=0,c=_r.length;a<c;a++){const o=_r[a];o.instanceId=r,o.object=this,e.push(o)}_r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vh(new Float32Array(s*this.count),s,this.count,Go,bn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const c=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const bi=new qs,qf=new xt(.5,.5),vr=new z;class ks{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const s=this.planes,r=t.elements,a=r[0],c=r[1],o=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,g-p,T-v).normalize(),s[1].setComponents(l+a,d+h,g+p,T+v).normalize(),s[2].setComponents(l+c,d+f,g+x,T+M).normalize(),s[3].setComponents(l-c,d-f,g-x,T-M).normalize(),n)s[4].setComponents(o,u,m,S).normalize(),s[5].setComponents(l-o,d-u,g-m,T-S).normalize();else if(s[4].setComponents(l-o,d-u,g-m,T-S).normalize(),e===Nn)s[5].setComponents(l+o,d+u,g+m,T+S).normalize();else if(e===zs)s[5].setComponents(o,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=qf.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kc=new Oe;class Ko{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ks),n[s].setFromProjectionMatrix(Kc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ks),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ko().copy(this)}}class Mh extends un{constructor(t=[],e=mi,n,s,r,a,c,o,l,h){super(t,e,n,s,r,a,c,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xi extends un{constructor(t,e,n,s,r,a,c,o,l){super(t,e,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends un{constructor(t,e,n=Vn,s,r,a,c=Ye,o=Ye,l,h=ai,f=1){if(h!==ai&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,c,o,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Sh extends rs{constructor(t,e=Vn,n=mi,s,r,a=Ye,c=Ye,o,l=ai){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,c,o,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class yh extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ze extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function p(x,m,g,v,M,S,T,y,_,b,C){const A=S/_,D=T/b,I=S/2,N=T/2,B=y/2,X=_+1,Z=b+1;let H=0,Q=0;const Y=new z;for(let U=0;U<Z;U++){const q=U*D-N;for(let it=0;it<X;it++){const at=it*A-I;Y[x]=at*v,Y[m]=q*M,Y[g]=B,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=y>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(it/_),f.push(1-U/b),H+=1}}for(let U=0;U<b;U++)for(let q=0;q<_;q++){const it=u+q+X*U,at=u+q+X*(U+1),G=u+(q+1)+X*(U+1),lt=u+(q+1)+X*U;o.push(it,at,lt),o.push(at,G,lt),Q+=6}c.addGroup(d,Q,C),d+=Q,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Kr extends an{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],c=[],o=[],l=new z,h=new xt;a.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Un extends an{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const x=[],m=n/2;let g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2));function v(){const S=new z,T=new z;let y=0;const _=(e-t)/n;for(let b=0;b<=r;b++){const C=[],A=b/r,D=A*(e-t)+t;for(let I=0;I<=s;I++){const N=I/s,B=N*o+c,X=Math.sin(B),Z=Math.cos(B);T.x=D*X,T.y=-A*n+m,T.z=D*Z,f.push(T.x,T.y,T.z),S.set(X,_,Z).normalize(),u.push(S.x,S.y,S.z),d.push(N,1-A),C.push(p++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){const A=x[C][b],D=x[C+1][b],I=x[C+1][b+1],N=x[C][b+1];(t>0||C!==0)&&(h.push(A,D,N),y+=3),(e>0||C!==r-1)&&(h.push(D,I,N),y+=3)}l.addGroup(g,y,0),g+=y}function M(S){const T=p,y=new xt,_=new z;let b=0;const C=S===!0?t:e,A=S===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;const D=p;for(let I=0;I<=s;I++){const B=I/s*o+c,X=Math.cos(B),Z=Math.sin(B);_.x=C*Z,_.y=m*A,_.z=C*X,f.push(_.x,_.y,_.z),u.push(0,A,0),y.x=X*.5+.5,y.y=Z*.5*A+.5,d.push(y.x,y.y),p++}for(let I=0;I<s;I++){const N=T+I,B=D+I;S===!0?h.push(B,B+1,N):h.push(B+1,B,N),b+=3}l.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $r extends an{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];c(s),l(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(v){const M=new z,S=new z,T=new z;for(let y=0;y<e.length;y+=3)d(e[y+0],M),d(e[y+1],S),d(e[y+2],T),o(M,S,T,v)}function o(v,M,S,T){const y=T+1,_=[];for(let b=0;b<=y;b++){_[b]=[];const C=v.clone().lerp(S,b/y),A=M.clone().lerp(S,b/y),D=y-b;for(let I=0;I<=D;I++)I===0&&b===y?_[b][I]=C:_[b][I]=C.clone().lerp(A,I/D)}for(let b=0;b<y;b++)for(let C=0;C<2*(y-b)-1;C++){const A=Math.floor(C/2);C%2===0?(u(_[b][A+1]),u(_[b+1][A]),u(_[b][A])):(u(_[b][A+1]),u(_[b+1][A+1]),u(_[b+1][A]))}}function l(v){const M=new z;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){const v=new z;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const S=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(S,1-T)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){const M=a[v+0],S=a[v+2],T=a[v+4],y=Math.max(M,S,T),_=Math.min(M,S,T);y>.9&&_<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){const S=v*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function p(){const v=new z,M=new z,S=new z,T=new z,y=new xt,_=new xt,b=new xt;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),y.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),T.copy(v).add(M).add(S).divideScalar(3);const D=m(T);x(y,A+0,v,D),x(_,A+2,M,D),x(b,A+4,S,D)}}function x(v,M,S,T){T<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.vertices,t.indices,t.radius,t.detail)}}class Qr extends $r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qr(t.radius,t.detail)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let c=0,o=r-1,l;for(;c<=o;)if(s=Math.floor(c+(o-c)/2),l=n[s]-a,l<0)c=s+1;else if(l>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),c=this.getPoint(r),o=e||(a.isVector2?new xt:new z);return o.copy(c).sub(a).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new z,s=[],r=[],a=[],c=new z,o=new Oe;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),c.crossVectors(s[d-1],s[d]),c.length()>Number.EPSILON){c.normalize();const p=Math.acos(Me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(c,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class $o extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=o}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const c=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yf extends $o{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qo(){let i=0,t=0,e=0,n=0;function s(r,a,c,o){i=r,t=c,e=-3*r+3*a-2*c-o,n=2*r-2*a+c+o}return{initCatmullRom:function(r,a,c,o,l){s(a,c,l*(c-r),l*(o-a))},initNonuniformCatmullRom:function(r,a,c,o,l,h,f){let u=(a-r)/l-(c-r)/(l+h)+(c-a)/h,d=(c-a)/h-(o-a)/(h+f)+(o-c)/f;u*=h,d*=h,s(a,c,u,d)},calc:function(r){const a=r*r,c=a*r;return i+t*r+e*a+n*c}}}const $c=new z,Qc=new z,Da=new Qo,Na=new Qo,Ua=new Qo;class Zf extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let c=Math.floor(a),o=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:o===0&&c===r-1&&(c=r-2,o=1);let l,h;this.closed||c>0?l=s[(c-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),l=Qc);const f=s[c%r],u=s[(c+1)%r];if(this.closed||c+2<r?h=s[(c+2)%r]:($c.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$c),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Da.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,m),Na.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,m),Ua.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Na.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Ua.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Da.calc(o),Na.calc(o),Ua.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,c=i*i,o=i*c;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*c+r*i+e}function Jf(i,t){const e=1-i;return e*e*t}function Kf(i,t){return 2*(1-i)*i*t}function $f(i,t){return i*i*t}function Ds(i,t,e,n){return Jf(i,t)+Kf(i,e)+$f(i,n)}function Qf(i,t){const e=1-i;return e*e*e*t}function jf(i,t){const e=1-i;return 3*e*e*i*t}function td(i,t){return 3*(1-i)*i*i*t}function ed(i,t){return i*i*i*t}function Ns(i,t,e,n,s){return Qf(i,t)+jf(i,e)+td(i,n)+ed(i,s)}class bh extends Xn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Ns(t,s.x,r.x,a.x,c.x),Ns(t,s.y,r.y,a.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nd extends Xn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){const n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Ns(t,s.x,r.x,a.x,c.x),Ns(t,s.y,r.y,a.y,c.y),Ns(t,s.z,r.z,a.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eh extends Xn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class id extends Xn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Xn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sd extends Xn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y),Ds(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),c=r-a,o=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(jc(c,o.x,l.x,h.x,f.x),jc(c,o.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var Ro=Object.freeze({__proto__:null,ArcCurve:Yf,CatmullRomCurve3:Zf,CubicBezierCurve:bh,CubicBezierCurve3:nd,EllipseCurve:$o,LineCurve:Eh,LineCurve3:id,QuadraticBezierCurve:wh,QuadraticBezierCurve3:sd,SplineCurve:Th});class rd extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,c=this.curves[r],o=c.getLength(),l=o===0?0:1-a/o;return c.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(c);for(let l=0;l<o.length;l++){const h=o[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ro[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Co extends rd{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Eh(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new wh(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const c=new bh(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Th(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const c=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+c,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,c,o){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,c,o),this}absellipse(t,e,n,s,r,a,c,o){const l=new $o(t,e,n,s,r,a,c,o);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gs extends Co{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Co().fromJSON(s))}return this}}function ad(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ah(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let c,o,l;if(n&&(r=ud(i,t,r,e)),i.length>80*e){c=i[0],o=i[1];let h=c,f=o;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<c&&(c=d),p<o&&(o=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-c,f-o),l=l!==0?32767/l:0}return Hs(r,a,e,c,o,l,0),a}function Ah(i,t,e,n,s){let r;if(s===yd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=tl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=tl(a/n|0,i[a],i[a+1],r);return r&&as(r,r.next)&&(Ws(r),r=r.next),r}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(as(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&gd(i,n,s,r);let c=i;for(;i.prev!==i.next;){const o=i.prev,l=i.next;if(r?cd(i,n,s,r):od(i)){t.push(o.i,i.i,l.i),Ws(i),i=l.next,c=l.next;continue}if(i=l,i===c){a?a===1?(i=ld(Ri(i),t),Hs(i,t,e,n,s,r,2)):a===2&&hd(i,t,e,n,s,r):Hs(Ri(i),t,e,n,s,r,1);break}}}function od(i){const t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,c=t.y,o=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(c,o,l),u=Math.max(s,r,a),d=Math.max(c,o,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ts(s,c,r,o,a,l,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;const c=s.x,o=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(c,o,l),p=Math.min(h,f,u),x=Math.max(c,o,l),m=Math.max(h,f,u),g=Po(d,p,t,e,n),v=Po(x,m,t,e,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ts(c,h,o,f,l,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Ts(c,h,o,f,l,u,S.x,S.y)&&Xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ts(c,h,o,f,l,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Ts(c,h,o,f,l,u,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ld(i,t){let e=i;do{const n=e.prev,s=e.next.next;!as(n,s)&&Ch(n,e,e.next,s)&&Vs(n,s)&&Vs(s,n)&&(t.push(n.i,e.i,s.i),Ws(e),Ws(e.next),e=i=s),e=e.next}while(e!==i);return Ri(e)}function hd(i,t,e,n,s,r){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&vd(a,c)){let o=Ph(a,c);a=Ri(a,a.next),o=Ri(o,o.next),Hs(a,t,e,n,s,r,0),Hs(o,t,e,n,s,r,0);return}c=c.next}a=a.next}while(a!==i)}function ud(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const c=t[r]*n,o=r<a-1?t[r+1]*n:i.length,l=Ah(i,c,o,n,!1);l===l.next&&(l.steiner=!0),s.push(_d(l))}s.sort(fd);for(let r=0;r<s.length;r++)e=dd(s[r],e);return e}function fd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dd(i,t){const e=pd(i,t);if(!e)return t;const n=Ph(e,i);return Ri(n,n.next),Ri(e,e.next)}function pd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(as(i,e))return e;do{if(as(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const c=a,o=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&Rh(s<l?n:r,s,o,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Vs(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&md(a,e)))&&(a=e,h=f)}e=e.next}while(e!==c);return a}function md(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function gd(i,t,e,n){let s=i;do s.z===0&&(s.z=Po(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xd(s)}function xd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,c=0;for(let l=0;l<e&&(c++,a=a.nextZ,!!a);l++);let o=e;for(;c>0||o>0&&a;)c!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,c--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Po(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _d(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rh(i,t,e,n,s,r,a,c){return(s-a)*(t-c)>=(i-a)*(r-c)&&(i-a)*(n-c)>=(e-a)*(t-c)&&(e-a)*(r-c)>=(s-a)*(n-c)}function Ts(i,t,e,n,s,r,a,c){return!(i===a&&t===c)&&Rh(i,t,e,n,s,r,a,c)}function vd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Md(i,t)&&(Vs(i,t)&&Vs(t,i)&&Sd(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||as(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function Ch(i,t,e,n){const s=Sr(Xe(i,t,e)),r=Sr(Xe(i,t,n)),a=Sr(Xe(e,n,i)),c=Sr(Xe(e,n,t));return!!(s!==r&&a!==c||s===0&&Mr(i,e,t)||r===0&&Mr(i,n,t)||a===0&&Mr(e,i,n)||c===0&&Mr(e,t,n))}function Mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sr(i){return i>0?1:i<0?-1:0}function Md(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vs(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Sd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ph(i,t){const e=Lo(i.i,i.x,i.y),n=Lo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tl(i,t,e,n){const s=Lo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class bd{static triangulate(t,e,n=2){return ad(t,e,n)}}class ii{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ii.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];el(t),nl(n,t);let a=t.length;e.forEach(el);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,nl(n,e[o]);const c=bd.triangulate(n,s);for(let o=0;o<c.length;o+=3)r.push(c.slice(o,o+3));return r}}function el(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class jo extends an{constructor(t=new Gs([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let c=0,o=t.length;c<o;c++){const l=t[c];a(l)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function a(c){const o=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ed;let M,S=!1,T,y,_,b;if(g){M=g.getSpacedPoints(h),S=!0,u=!1;const ct=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,ct),y=new z,_=new z,b=new z}u||(m=0,d=0,p=0,x=0);const C=c.extractPoints(l);let A=C.shape;const D=C.holes;!ii.isClockWise(A)&&(A=A.reverse());for(let ct=0,_t=D.length;ct<_t;ct++){const vt=D[ct];ii.isClockWise(vt)&&(D[ct]=vt.reverse())}function N(ct){const vt=10000000000000001e-36;let Dt=ct[0];for(let Tt=1;Tt<=ct.length;Tt++){const se=Tt%ct.length,qt=ct[se],Yt=qt.x-Dt.x,ue=qt.y-Dt.y,be=Yt*Yt+ue*ue,O=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Re=vt*O*O;if(be<=Re){ct.splice(se,1),Tt--;continue}Dt=qt}}N(A),D.forEach(N);const B=D.length,X=A;for(let ct=0;ct<B;ct++){const _t=D[ct];A=A.concat(_t)}function Z(ct,_t,vt){return _t||Pe("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(_t,vt)}const H=A.length;function Q(ct,_t,vt){let Dt,Tt,se;const qt=ct.x-_t.x,Yt=ct.y-_t.y,ue=vt.x-ct.x,be=vt.y-ct.y,O=qt*qt+Yt*Yt,Re=qt*be-Yt*ue;if(Math.abs(Re)>Number.EPSILON){const de=Math.sqrt(O),De=Math.sqrt(ue*ue+be*be),Rt=_t.x-Yt/de,ke=_t.y+qt/de,Qt=vt.x-be/De,jt=vt.y+ue/De,R=((Qt-Rt)*be-(jt-ke)*ue)/(qt*be-Yt*ue);Dt=Rt+qt*R-ct.x,Tt=ke+Yt*R-ct.y;const w=Dt*Dt+Tt*Tt;if(w<=2)return new xt(Dt,Tt);se=Math.sqrt(w/2)}else{let de=!1;qt>Number.EPSILON?ue>Number.EPSILON&&(de=!0):qt<-Number.EPSILON?ue<-Number.EPSILON&&(de=!0):Math.sign(Yt)===Math.sign(be)&&(de=!0),de?(Dt=-Yt,Tt=qt,se=Math.sqrt(O)):(Dt=qt,Tt=Yt,se=Math.sqrt(O/2))}return new xt(Dt/se,Tt/se)}const Y=[];for(let ct=0,_t=X.length,vt=_t-1,Dt=ct+1;ct<_t;ct++,vt++,Dt++)vt===_t&&(vt=0),Dt===_t&&(Dt=0),Y[ct]=Q(X[ct],X[vt],X[Dt]);const U=[];let q,it=Y.concat();for(let ct=0,_t=B;ct<_t;ct++){const vt=D[ct];q=[];for(let Dt=0,Tt=vt.length,se=Tt-1,qt=Dt+1;Dt<Tt;Dt++,se++,qt++)se===Tt&&(se=0),qt===Tt&&(qt=0),q[Dt]=Q(vt[Dt],vt[se],vt[qt]);U.push(q),it=it.concat(q)}let at;if(m===0)at=ii.triangulateShape(X,D);else{const ct=[],_t=[];for(let vt=0;vt<m;vt++){const Dt=vt/m,Tt=d*Math.cos(Dt*Math.PI/2),se=p*Math.sin(Dt*Math.PI/2)+x;for(let qt=0,Yt=X.length;qt<Yt;qt++){const ue=Z(X[qt],Y[qt],se);Gt(ue.x,ue.y,-Tt),Dt===0&&ct.push(ue)}for(let qt=0,Yt=B;qt<Yt;qt++){const ue=D[qt];q=U[qt];const be=[];for(let O=0,Re=ue.length;O<Re;O++){const de=Z(ue[O],q[O],se);Gt(de.x,de.y,-Tt),Dt===0&&be.push(de)}Dt===0&&_t.push(be)}}at=ii.triangulateShape(ct,_t)}const G=at.length,lt=p+x;for(let ct=0;ct<H;ct++){const _t=u?Z(A[ct],it[ct],lt):A[ct];S?(_.copy(T.normals[0]).multiplyScalar(_t.x),y.copy(T.binormals[0]).multiplyScalar(_t.y),b.copy(M[0]).add(_).add(y),Gt(b.x,b.y,b.z)):Gt(_t.x,_t.y,0)}for(let ct=1;ct<=h;ct++)for(let _t=0;_t<H;_t++){const vt=u?Z(A[_t],it[_t],lt):A[_t];S?(_.copy(T.normals[ct]).multiplyScalar(vt.x),y.copy(T.binormals[ct]).multiplyScalar(vt.y),b.copy(M[ct]).add(_).add(y),Gt(b.x,b.y,b.z)):Gt(vt.x,vt.y,f/h*ct)}for(let ct=m-1;ct>=0;ct--){const _t=ct/m,vt=d*Math.cos(_t*Math.PI/2),Dt=p*Math.sin(_t*Math.PI/2)+x;for(let Tt=0,se=X.length;Tt<se;Tt++){const qt=Z(X[Tt],Y[Tt],Dt);Gt(qt.x,qt.y,f+vt)}for(let Tt=0,se=D.length;Tt<se;Tt++){const qt=D[Tt];q=U[Tt];for(let Yt=0,ue=qt.length;Yt<ue;Yt++){const be=Z(qt[Yt],q[Yt],Dt);S?Gt(be.x,be.y+M[h-1].y,M[h-1].x+vt):Gt(be.x,be.y,f+vt)}}}gt(),Lt();function gt(){const ct=s.length/3;if(u){let _t=0,vt=H*_t;for(let Dt=0;Dt<G;Dt++){const Tt=at[Dt];ge(Tt[2]+vt,Tt[1]+vt,Tt[0]+vt)}_t=h+m*2,vt=H*_t;for(let Dt=0;Dt<G;Dt++){const Tt=at[Dt];ge(Tt[0]+vt,Tt[1]+vt,Tt[2]+vt)}}else{for(let _t=0;_t<G;_t++){const vt=at[_t];ge(vt[2],vt[1],vt[0])}for(let _t=0;_t<G;_t++){const vt=at[_t];ge(vt[0]+H*h,vt[1]+H*h,vt[2]+H*h)}}n.addGroup(ct,s.length/3-ct,0)}function Lt(){const ct=s.length/3;let _t=0;pt(X,_t),_t+=X.length;for(let vt=0,Dt=D.length;vt<Dt;vt++){const Tt=D[vt];pt(Tt,_t),_t+=Tt.length}n.addGroup(ct,s.length/3-ct,1)}function pt(ct,_t){let vt=ct.length;for(;--vt>=0;){const Dt=vt;let Tt=vt-1;Tt<0&&(Tt=ct.length-1);for(let se=0,qt=h+m*2;se<qt;se++){const Yt=H*se,ue=H*(se+1),be=_t+Dt+Yt,O=_t+Tt+Yt,Re=_t+Tt+ue,de=_t+Dt+ue;Kt(be,O,Re,de)}}}function Gt(ct,_t,vt){o.push(ct),o.push(_t),o.push(vt)}function ge(ct,_t,vt){le(ct),le(_t),le(vt);const Dt=s.length/3,Tt=v.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);ye(Tt[0]),ye(Tt[1]),ye(Tt[2])}function Kt(ct,_t,vt,Dt){le(ct),le(_t),le(Dt),le(_t),le(vt),le(Dt);const Tt=s.length/3,se=v.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);ye(se[0]),ye(se[1]),ye(se[3]),ye(se[1]),ye(se[2]),ye(se[3])}function le(ct){s.push(o[ct*3+0]),s.push(o[ct*3+1]),s.push(o[ct*3+2])}function ye(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const c=e[t.shapes[r]];n.push(c)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ro[s.type]().fromJSON(s)),new jo(n,t.options)}}const Ed={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],c=t[n*3],o=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(c,o),new xt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],c=t[e*3+1],o=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(c-h)<Math.abs(a-l)?[new xt(a,1-o),new xt(l,1-f),new xt(u,1-p),new xt(x,1-g)]:[new xt(c,1-o),new xt(h,1-f),new xt(d,1-p),new xt(m,1-g)]}};function wd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class tc extends $r{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tc(t.radius,t.detail)}}class qn extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,c=Math.floor(n),o=Math.floor(s),l=c+1,h=o+1,f=t/c,u=e/o,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*u-a;for(let M=0;M<l;M++){const S=M*f-r;p.push(S,-v,0),x.push(0,0,1),m.push(M/c),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let v=0;v<c;v++){const M=v+l*g,S=v+l*(g+1),T=v+1+l*(g+1),y=v+1+l*g;d.push(M,S,y),d.push(S,T,y)}this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xs extends an{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const c=[],o=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new z,p=new xt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,M=v,S=v+n+1,T=v+n+2,y=v+1;c.push(M,S,y),c.push(S,T,y)}}this.setIndex(c),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Vr extends an{constructor(t=new Gs([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let c=0,o=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(c,o,h),c+=o,o=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(a,2));function l(h){const f=s.length/3,u=h.extractPoints(e);let d=u.shape;const p=u.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];ii.isClockWise(v)===!0&&(p[m]=v.reverse())}const x=ii.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){const v=x[m],M=v[0]+f,S=v[1]+f,T=v[2]+f;n.push(M,S,T),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Td(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Vr(n,t.curveSegments)}}function Td(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ys extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(a+c,Math.PI);let l=0;const h=[],f=new z,u=new z,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],M=g/n,S=a+M*c,T=t*Math.cos(S),y=Math.sqrt(t*t-T*T);let _=0;g===0&&a===0?_=.5/e:g===n&&o===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const C=b/e,A=s+C*r;f.x=-y*Math.cos(A),f.y=T,f.z=y*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(C+_,1-M),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const M=h[g][v+1],S=h[g][v],T=h[g+1][v],y=h[g+1][v+1];(g!==0||a>0)&&d.push(M,S,y),(g!==n-1||o<Math.PI)&&d.push(S,T,y)}this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jr extends an{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],h=[],f=[],u=new z,d=new z,p=new z;for(let x=0;x<=n;x++){const m=a+x/n*c;for(let g=0;g<=s;g++){const v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,S=(s+1)*x+m;o.push(g,v,S),o.push(v,M,S)}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(il(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(il(s[0])){const r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=os(i[e]);for(const s in n)t[s]=n[s]}return t}function il(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ad(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const Rd={clone:os,merge:pn};var Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ld extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $e extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Id extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dd extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ta extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Nd extends ta{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Fa=new Oe,sl=new z,rl=new z;class ec{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;sl.setFromMatrixPosition(t.matrixWorld),e.position.copy(sl),rl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),e.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yr=new z,br=new cs,zn=new z;class Ih extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yr,br,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,br,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(yr,br,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,br,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ui=new z,al=new xt,ol=new xt;class Sn extends Ih{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,al,ol),e.subVectors(ol,al)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}const c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ud extends ec{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ss*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Fd extends ta{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ud}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Od extends ec{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class zd extends ta{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Od}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Dh extends Ih{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,c=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=h*this.view.offsetY,o=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bd extends ec{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kd extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ji=-90,Ki=1;class nc extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(Ji,Ki,t,e);s.layers=this.layers,this.add(s);const r=new Sn(Ji,Ki,t,e);r.layers=this.layers,this.add(r);const a=new Sn(Ji,Ki,t,e);a.layers=this.layers,this.add(a);const c=new Sn(Ji,Ki,t,e);c.layers=this.layers,this.add(c);const o=new Sn(Ji,Ki,t,e);o.layers=this.layers,this.add(o);const l=new Sn(Ji,Ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,c,o]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,c,o,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Gd extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function cl(i,t,e,n){const s=Hd(n);switch(e){case rh:return i*t;case Go:return i*t/s.components*s.byteLength;case Ho:return i*t/s.components*s.byteLength;case Ai:return i*t*2/s.components*s.byteLength;case Vo:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Wo:return i*t*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case ja:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case to:case eo:case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case Ur:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case So:case yo:case bo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eo:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fr:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hd(i){switch(i){case yn:case eh:return{byteLength:1,components:1};case Os:case nh:case Wn:return{byteLength:2,components:1};case Bo:case ko:return{byteLength:2,components:4};case Vn:case zo:case bn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);function Nh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vd(i){const t=new WeakMap;function e(o,l){const h=o.array,f=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const f=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){const x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){const m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:a,update:c}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Gp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$m=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,o0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,h0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u0=`#define PHONG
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
}`,f0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,x0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,M0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,S0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:qd,alphamap_pars_fragment:Yd,alphatest_fragment:Zd,alphatest_pars_fragment:Jd,aomap_fragment:Kd,aomap_pars_fragment:$d,batching_pars_vertex:Qd,batching_vertex:jd,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:cp,color_fragment:lp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:fp,common:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:_p,colorspace_fragment:vp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:yp,envmap_pars_fragment:bp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Up,envmap_vertex:wp,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:zp,lights_phong_pars_fragment:Bp,lights_physical_fragment:kp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Hp,lights_fragment_maps:Vp,lights_fragment_end:Wp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Jp,map_fragment:Kp,map_pars_fragment:$p,map_particle_fragment:Qp,map_particle_pars_fragment:jp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:cm,normal_pars_fragment:lm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:_m,premultiplied_alpha_fragment:vm,project_vertex:Mm,dithering_fragment:Sm,dithering_pars_fragment:ym,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Im,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:zm,uv_pars_fragment:Bm,uv_pars_vertex:km,uv_vertex:Gm,worldpos_vertex:Hm,background_vert:Vm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Zm,depth_vert:Jm,depth_frag:Km,distance_vert:$m,distance_frag:Qm,equirect_vert:jm,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:c0,meshnormal_vert:l0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:_0,shadow_vert:v0,shadow_frag:M0,sprite_vert:S0,sprite_frag:y0};class ic extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ts});r.uniforms.tEquirect.value=e;const a=new he(s,r),c=e.minFilter;return e.minFilter===ns&&(e.minFilter=gn),new nc(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Uh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new nc(1,10,null),this._boxMesh=new he(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ll(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Wr(i,t,e){return new ic(i,{minFilter:ns,generateMipmaps:t,type:Wn,colorSpace:Or,depthBuffer:e})}function hs(i,t,e){return new _i({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:xn,blending:ts,depthTest:!1,depthWrite:!1})}function ll(i){return hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hl(i){return hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const b0=256,ul=256,E0=512;class w0{constructor(t){this._cubeMapGenerator=new Uh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Gr(6/r),16),b0),c=Math.min(2*a,ul),o=2/c,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wr(a,!1,!1),n.texture.minFilter=gn);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=T0());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/c),u.sourceSize.value=c,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===mi||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gr(s),ul),E0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function T0(){return hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Nt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},kn={basic:{uniforms:pn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:pn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:pn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:pn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:pn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:pn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:pn([Nt.points,Nt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:pn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:pn([Nt.common,Nt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:pn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:pn([Nt.sprite,Nt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:pn([Nt.common,Nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:pn([Nt.lights,Nt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};kn.physical={uniforms:pn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Er={r:0,b:0,g:0},A0=new Oe,Fh=new oe;Fh.set(-1,0,0,0,1,0,0,0,1);function R0(i,t,e,n,s,r){const a=new re(0);let c=s===!0?0:1,o,l,h=null,f=0,u=null,d=new WeakMap,p=null;function x(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){const _=y.mapping;(_===mi||_===Ti||_===Ar||_===Rr)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(T):y=t.get(y)}return y}function m(T){const y=T.background;let _=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));const b=T.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){const C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new w0(i)),_.renderTarget=p.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(T){let y=!1;const _=x(T);_===null?M(a,c):_&&_.isColor&&(M(_,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,y){const _=x(y);_&&_.isCubeTexture?(l===void 0&&(l=new he(new Ze(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:os(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fh),l.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Fe,(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new he(new qn(2,2),new _i({name:"BackgroundMaterial",uniforms:os(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function M(T,y){T.getRGB(Er,Lh(i)),e.buffers.color.setClear(Er.r,Er.g,Er.b,y,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,M(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,M(a,c)},render:g,addToRenderList:v,dispose:S}}function C0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function c(D,I,N,B,X){let Z=!1;const H=f(D,B,N,I);r!==H&&(r=H,l(r.object)),Z=d(D,B,N,X),Z&&p(D,B,N,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(D,I,N,B),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function o(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,I,N,B){const X=B.wireframe===!0;let Z=n[I.id];Z===void 0&&(Z={},n[I.id]=Z);const H=D.isInstancedMesh===!0?D.id:0;let Q=Z[H];Q===void 0&&(Q={},Z[H]=Q);let Y=Q[N.id];Y===void 0&&(Y={},Q[N.id]=Y);let U=Y[X];return U===void 0&&(U=u(o()),Y[X]=U),U}function u(D){const I=[],N=[],B=[];for(let X=0;X<e;X++)I[X]=0,N[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,I,N,B){const X=r.attributes,Z=I.attributes;let H=0;const Q=N.getAttributes();for(const Y in Q)if(Q[Y].location>=0){const q=X[Y];let it=Z[Y];if(it===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),q===void 0||q.attribute!==it||it&&q.data!==it.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(D,I,N,B){const X={},Z=I.attributes;let H=0;const Q=N.getAttributes();for(const Y in Q)if(Q[Y].location>=0){let q=Z[Y];q===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));const it={};it.attribute=q,q&&q.data&&(it.data=q.data),X[Y]=it,H++}r.attributes=X,r.attributesNum=H,r.index=B}function x(){const D=r.newAttributes;for(let I=0,N=D.length;I<N;I++)D[I]=0}function m(D){g(D,0)}function g(D,I){const N=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;N[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),X[D]!==I&&(i.vertexAttribDivisor(D,I),X[D]=I)}function v(){const D=r.newAttributes,I=r.enabledAttributes;for(let N=0,B=I.length;N<B;N++)I[N]!==D[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function M(D,I,N,B,X,Z,H){H===!0?i.vertexAttribIPointer(D,I,N,X,Z):i.vertexAttribPointer(D,I,N,B,X,Z)}function S(D,I,N,B){x();const X=B.attributes,Z=N.getAttributes(),H=I.defaultAttributeValues;for(const Q in Z){const Y=Z[Q];if(Y.location>=0){let U=X[Q];if(U===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(U=D.instanceColor)),U!==void 0){const q=U.normalized,it=U.itemSize,at=t.get(U);if(at===void 0)continue;const G=at.buffer,lt=at.type,gt=at.bytesPerElement,Lt=lt===i.INT||lt===i.UNSIGNED_INT||U.gpuType===zo;if(U.isInterleavedBufferAttribute){const pt=U.data,Gt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ge=U.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Kt=0;Kt<Y.locationSize;Kt++)g(Y.location+Kt,pt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Kt=0;Kt<Y.locationSize;Kt++)m(Y.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Kt=0;Kt<Y.locationSize;Kt++)M(Y.location+Kt,it/Y.locationSize,lt,q,Gt*gt,(ge+it/Y.locationSize*Kt)*gt,Lt)}else{if(U.isInstancedBufferAttribute){for(let pt=0;pt<Y.locationSize;pt++)g(Y.location+pt,U.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pt=0;pt<Y.locationSize;pt++)m(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let pt=0;pt<Y.locationSize;pt++)M(Y.location+pt,it/Y.locationSize,lt,q,it*gt,it/Y.locationSize*pt*gt,Lt)}}else if(H!==void 0){const q=H[Q];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(Y.location,q);break;case 3:i.vertexAttrib3fv(Y.location,q);break;case 4:i.vertexAttrib4fv(Y.location,q);break;default:i.vertexAttrib1fv(Y.location,q)}}}}v()}function T(){C();for(const D in n){const I=n[D];for(const N in I){const B=I[N];for(const X in B){const Z=B[X];for(const H in Z)h(Z[H].object),delete Z[H];delete B[X]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;const I=n[D.id];for(const N in I){const B=I[N];for(const X in B){const Z=B[X];for(const H in Z)h(Z[H].object),delete Z[H];delete B[X]}}delete n[D.id]}function _(D){for(const I in n){const N=n[I];for(const B in N){const X=N[B];if(X[D.id]===void 0)continue;const Z=X[D.id];for(const H in Z)h(Z[H].object),delete Z[H];delete X[D.id]}}}function b(D){for(const I in n){const N=n[I],B=D.isInstancedMesh===!0?D.id:0,X=N[B];if(X!==void 0){for(const Z in X){const H=X[Z];for(const Q in H)h(H[Q].object),delete H[Q];delete X[Z]}delete N[B],Object.keys(N).length===0&&delete n[I]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function P0(i,t,e){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),e.update(l,n,1)}function a(o,l,h){h!==0&&(i.drawArraysInstanced(n,o,l,h),e.update(l,n,h))}function c(o,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function L0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Gn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(_){const b=_===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==yn&&_!==bn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=o(l);h!==l&&(ie("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:y}}function I0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Qn,c=new oe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,M=v*4;let S=g.clippingState||null;o.value=S,S=h(p,u,M,d);for(let T=0;T!==M;++T)S[T]=e[T];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=o.value,p!==!0||m===null){const g=d+x*4,v=u.matrixWorldInverse;c.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,S=d;M!==x;++M,S+=4)a.copy(f[M]).applyMatrix4(v,c),a.normal.toArray(m,S),m[S+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const fl=256,D0=3,N0=20,Oh=256,zh=16,U0=3,F0=new z,O0=new re;class Xr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:c=F0}=r,o=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(O0));const m=new nc(n,s,h);return m.position.copy(c),m.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fl,Gr(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Ti?this._setSize(t.image.length===0?fl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Wr(t,!1,!1),n=Math.log2(t)-D0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=B0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zh);for(let a=0;a<=n;a++){const c=Xr.lodToRoughness(a,n);if(a>n-U0)r.roughness.value=c,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const o=c>0?Math.log2(e)+.5*Math.log2(6/(Oh*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function z0(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function B0(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function k0(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function G0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Ar||d===Rr)if(t.has(u)){const p=t.get(u).texture;return c(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const x=new ic(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),c(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===Ar||d===Rr,x=d===mi||d===Ti;if(p||x){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Xr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return p&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new Xr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function c(u,d){return d===Ar?u.mapping=mi:d===Rr&&(u.mapping=Ti),u}function o(u){let d=0;const p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function H0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function V0(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function c(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",c),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",c),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.count:m.count-1,M=m.count>=65535?gh:mh,S=new M(Math.ceil(v/3)*6,1),T=S.array;if(x!==null){const _=x.array;g=x.version;for(let b=0,C=0;b<v;b+=3){const A=_[b+0],D=_[b+1],I=_[b+2];T[C++]=A,T[C++]=D,T[C++]=D,T[C++]=I,T[C++]=I,T[C++]=A}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){const C=_+0,A=_+1,D=_+2;T[b++]=C,T[b++]=A,T[b++]=A,T[b++]=D,T[b++]=D,T[b++]=C}}S.version=g;const y=r.get(p);y&&t.remove(y),r.set(p,S)}function u(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&o(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function W0(i,t,e){let n;function s(f){n=f}let r,a;function c(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function X0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,t,e){const n=new WeakMap,s=new Ve;function r(a,c,o){const l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(c);if(u===void 0||u.count!==f){let C=function(){_.dispose(),n.delete(c),c.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const d=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],v=c.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let S=c.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*T*4*f),_=new fh(y,S,T,f);_.type=bn,_.needsUpdate=!0;const b=M*4;for(let A=0;A<f;A++){const D=m[A],I=g[A],N=v[A],B=S*T*4*A;for(let X=0;X<D.count;X++){const Z=X*b;d===!0&&(s.fromBufferAttribute(D,X),y[B+Z+0]=s.x,y[B+Z+1]=s.y,y[B+Z+2]=s.z,y[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(I,X),y[B+Z+4]=s.x,y[B+Z+5]=s.y,y[B+Z+6]=s.z,y[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(N,X),y[B+Z+8]=s.x,y[B+Z+9]=s.y,y[B+Z+10]=s.z,y[B+Z+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new xt(S,T)},n.set(c,u),c.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const p=c.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Y0(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function c(){r=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:c}}const Z0={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[Ql]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function J0(i,t,e,n,s,r){const a=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,o=null,l=null;const h=new an;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));const f=new Ld({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new he(h,f),d=new Dh(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,M=[],S=!1,T=performance.now();this.setSize=function(y,_){a.setSize(y,_),c!==null&&c.setSize(y,_),o!==null&&o.setSize(y,_);for(let b=0;b<M.length;b++){const C=M[b];C.setSize&&C.setSize(y,_)}},this.setEffects=function(y){M=y,S=M.length>0&&M[0].isRenderPass===!0;const _=a.width,b=a.height;M.length>0&&c===null&&(c=new Hn(_,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),o=new Hn(_,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new rs(_,b),r===!0&&(l.format=jn,l.type=is)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){const D=M[A];D.setSize&&D.setSize(_,b),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(y,_){if(m||y.toneMapping===si&&M.length===0)return!1;if(v=_,_!==null){const b=_.width,C=_.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return S===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=si,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=g,m=!0;const _=performance.now(),b=(_-T)/1e3;T=_;let C=a,A=c;for(let D=0;D<M.length;D++){const I=M[D];I.enabled!==!1&&(I.render(y,A,C,b),I.needsSwap!==!1&&(C=A,A=A===c?o:c))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},Ae.getTransfer(p)===Fe&&(f.defines.SRGB_TRANSFER="");const D=Z0[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Bh=new un,kh=new rs(1,1),Gh=new Sh(1),Hh=new fh,Vh=new Tf,Wh=new Mh,dl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),xl=new Float32Array(4);function us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dl[s];if(r===void 0&&(r=new Float32Array(s),dl[s]=r),t!==0){n.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,i[a].toArray(r,c)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ea(i,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;xl.set(n),i.uniformMatrix2fv(this.addr,!1,xl),nn(e,n)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;gl.set(n),i.uniformMatrix3fv(this.addr,!1,gl),nn(e,n)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ml.set(n),i.uniformMatrix4fv(this.addr,!1,ml),nn(e,n)}}function ig(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function og(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function na(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=na(kh):r=Bh,e.setTexture2D(t||r,s)}function fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vh,s)}function dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=na(Gh):r=Wh,e.setTextureCube(t||r,s)}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function mg(i){switch(i){case 5126:return K0;case 35664:return $0;case 35665:return Q0;case 35666:return j0;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return cg;case 36295:return lg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,t){i.uniform1fv(this.addr,t)}function xg(i,t){const e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function _g(i,t){const e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function vg(i,t){const e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Mg(i,t){const e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sg(i,t){const e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){const e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function wg(i,t){i.uniform3iv(this.addr,t)}function Tg(i,t){i.uniform4iv(this.addr,t)}function Ag(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Cg(i,t){i.uniform3uiv(this.addr,t)}function Pg(i,t){i.uniform4uiv(this.addr,t)}function Lg(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=na(kh):a=Bh;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,r[c])}function Ig(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vh,r[a])}function Dg(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=na(Gh):a=Wh;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,r[c])}function Ng(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hh,r[a])}function Ug(i){switch(i){case 5126:return gg;case 35664:return xg;case 35665:return _g;case 35666:return vg;case 35674:return Mg;case 35675:return Sg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return Eg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}class Fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const c=s[r];c.setValue(t,e[c.id],n)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function _l(i,t){i.seq.push(t),i.map[t.id]=t}function Bg(i,t,e){const n=i.name,s=n.length;for(Oa.lastIndex=0;;){const r=Oa.exec(n),a=Oa.lastIndex;let c=r[1];const o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){_l(e,l===void 0?new Fg(c,i,t):new Og(c,i,t));break}else{let f=e.map[c];f===void 0&&(f=new zg(c),_l(e,f)),e=f}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const c=t.getActiveUniform(e,a),o=t.getUniformLocation(e,c.name);Bg(c,o,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const c=e[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function vl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const kg=37297;let Gg=0;function Hg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const c=a+1;n.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return n.join(`
`)}const Ml=new oe;function Vg(i){Ae._getMatrix(Ml,Ae.workingColorSpace,i);const t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hg(i.getShaderSource(t),c)}else return r}function Wg(i,t){const e=Vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Xg={[Yl]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[Kl]:"ACESFilmic",[Ql]:"AgX",[jl]:"Neutral",[$l]:"Custom"};function qg(i,t){const e=Xg[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wr=new z;function Yg(){Ae.getLuminanceCoefficients(wr);const i=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function Jg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:c}}return e}function As(i){return i!==""}function yl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(i){return i.replace($g,Qg)}function Qg(i,t){const e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Io(e)}const jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function El(i){return i.replace(jg,tx)}function tx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const ex={[Cs]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function nx(i){return ex[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ix={[Ti]:"ENVMAP_MODE_REFRACTION"};function sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ix[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rx={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Wu]:"ENVMAP_BLENDING_MIX",[Xu]:"ENVMAP_BLENDING_ADD"};function ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rx[i.combine]||"ENVMAP_BLENDING_NONE"}function ox(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,c=e.fragmentShader;const o=nx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sx(e),f=ax(e),u=Zg(e),d=Jg(r),p=s.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(As).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(As).join(`
`),m.length>0&&(m+=`
`)):(x=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),m=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?me.tonemapping_pars_fragment:"",e.toneMapping!==si?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),a=Io(a),a=yl(a,e),a=bl(a,e),c=Io(c),c=yl(c,e),c=bl(c,e),a=El(a),c=El(c),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+a,M=g+m+c,S=vl(s,s.VERTEX_SHADER,v),T=vl(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(T)||"",B=D.trim(),X=I.trim(),Z=N.trim();let H=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{const Y=Sl(s,S,"vertex"),U=Sl(s,T,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+Y+`
`+U)}else B!==""?ie("WebGLProgram: Program Info Log:",B):(X===""||Z==="")&&(Q=!1);Q&&(A.diagnostics={runnable:H,programLog:B,vertexShader:{log:X,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(T),_=new Dr(s,p),b=Kg(s,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,kg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}let cx=0;class lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hx(t),e.set(t,n)),n}}class hx{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function ux(i){return i===Ai||i===Ur||i===Fr}function fx(i,t,e,n,s,r){const a=new dh,c=new lx,o=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return o.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,A,D,I){const N=A.fog,B=D.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||X,Z),Q=u[_.type];let Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const U=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,q=U!==void 0?U.length:0;let it=0;B.morphAttributes.position!==void 0&&(it=1),B.morphAttributes.normal!==void 0&&(it=2),B.morphAttributes.color!==void 0&&(it=3);let at,G,lt,gt;if(Q){const K=kn[Q];at=K.vertexShader,G=K.fragmentShader}else{at=_.vertexShader,G=_.fragmentShader;const K=c.getVertexShaderStage(_),Et=c.getFragmentShaderStage(_);c.update(_,K,Et),lt=K.id,gt=Et.id}const Lt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Gt=D.isInstancedMesh===!0,ge=D.isBatchedMesh===!0,Kt=!!_.map,le=!!_.matcap,ye=!!H,ct=ye&&H.isPMREMTexture===!0,_t=!!_.aoMap,vt=!!_.lightMap,Dt=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,se=!!_.displacementMap,qt=!!_.emissiveMap,Yt=!!_.metalnessMap,ue=!!_.roughnessMap,be=_.anisotropy>0,O=_.clearcoat>0,Re=_.diffuseRoughness>0,de=_.dispersion>0,De=_.retroreflectivity>0,Rt=_.iridescence>0,ke=_.sheen>0,Qt=_.transmission>0,jt=be&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,w=O&&!!_.clearcoatNormalMap,W=O&&!!_.clearcoatRoughnessMap,ft=Re&&!!_.diffuseRoughnessMap,rt=Rt&&!!_.iridescenceMap,At=Rt&&!!_.iridescenceThicknessMap,bt=ke&&!!_.sheenColorMap,j=ke&&!!_.sheenRoughnessMap,nt=!!_.specularMap,Ct=!!_.specularColorMap,Ut=!!_.specularIntensityMap,L=Qt&&!!_.transmissionMap,$=Qt&&!!_.thicknessMap,ut=!!_.gradientMap,Mt=!!_.alphaMap,Pt=_.alphaTest>0,It=!!_.alphaHash,$t=!!_.extensions;let ht=si;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ht=i.toneMapping);const J=ct?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,tt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:at,fragmentShader:G,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:gt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:ge,batchingColor:ge&&D._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&D.instanceColor!==null,instancingMorph:Gt&&D.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Kt,matcap:le,envMap:ye,envMapMode:ye&&H.mapping,envMapPMREM:ct,envMapMaxLod:ct?J.length-1:null,envMapSize:ct?J[0].width:null,aoMap:_t,lightMap:vt,bumpMap:Dt,normalMap:Tt,displacementMap:se,emissiveMap:qt,normalMapObjectSpace:Tt&&_.normalMapType===Zu,normalMapTangentSpace:Tt&&_.normalMapType===Ao,packedNormalMap:Tt&&_.normalMapType===Ao&&ux(_.normalMap.format),metalnessMap:Yt,roughnessMap:ue,anisotropy:be,anisotropyMap:jt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Re,diffuseRoughnessMap:ft,dispersion:de,retroreflection:De,iridescence:Rt,iridescenceMap:rt,iridescenceThicknessMap:At,sheen:ke,sheenColorMap:bt,sheenRoughnessMap:j,specularMap:nt,specularColorMap:Ct,specularIntensityMap:Ut,transmission:Qt,transmissionMap:L,thicknessMap:$,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Ps&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Pt,alphaHash:It,combine:_.combine,mapUv:Kt&&d(_.map.channel),aoMapUv:_t&&d(_.aoMap.channel),lightMapUv:vt&&d(_.lightMap.channel),bumpMapUv:Dt&&d(_.bumpMap.channel),normalMapUv:Tt&&d(_.normalMap.channel),displacementMapUv:se&&d(_.displacementMap.channel),emissiveMapUv:qt&&d(_.emissiveMap.channel),metalnessMapUv:Yt&&d(_.metalnessMap.channel),roughnessMapUv:ue&&d(_.roughnessMap.channel),anisotropyMapUv:jt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:At&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:Ct&&d(_.specularColorMap.channel),specularIntensityMapUv:Ut&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:Mt&&d(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Tt||be),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Kt||Mt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:it,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(K=>K.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Kt&&_.map.isVideoTexture===!0&&Ae.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:qt&&_.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=o.has(1),tt.vertexUv2s=o.has(2),tt.vertexUv3s=o.has(3),o.clear(),tt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=u[_.type];let C;if(b){const A=kn[b];C=Rd.clone(A.uniforms)}else C=_.uniforms;return C}function M(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new ox(i,b,_,s),l.push(C),h.set(b,C)),C}function S(_){if(--_.usedTimes===0){const b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){c.remove(_)}function y(){c.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:y}}function dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Tl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Al(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function c(u,d,p,x,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function o(u,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const M=c(u,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(u,d,p,x,m,g){const v=c(u,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||px),n.length>1&&n.sort(d||Tl),s.length>1&&s.sort(d||Tl)}function f(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:h}}function mx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Al,i.set(n,[a])):s>=r.length?(a=new Al,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new re};break;case"SpotLight":e={position:new z,direction:new z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function xx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let _x=0;function vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mx(i){const t=new gx,e=xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Oe,a=new Oe;function c(l){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,v=0,M=0,S=0,T=0,y=0,_=0,b=0,C=0;l.sort(vx);for(let D=0,I=l.length;D<I;D++){const N=l[D],B=N.color,X=N.intensity,Z=N.distance;let H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ai?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*X,f+=B.g*X,u+=B.b*X;else if(N.isSunLight){const Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,U=e.get(N);U.shadowIntensity=Y.intensity,U.shadowBias=Y.bias,U.shadowNormalBias=Y.normalBias,U.shadowRadius=Y.radius,U.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=H;const q=Y.getViewportCount();for(let it=0;it<q;it++)n.sunShadowMatrix[x+it]=Y.getMatrix(it),n.sunShadowCascade[x+it]=Y._cascadeData[it];x+=q,p++}n.sun[d]=Q,d++}else if(N.isDirectionalLight){const Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,U=e.get(N);U.shadowIntensity=Y.intensity,U.shadowBias=Y.bias,U.shadowNormalBias=Y.normalBias,U.shadowRadius=Y.radius,U.shadowMapSize=Y.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=Q,m++}else if(N.isSpotLight){const Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(B).multiplyScalar(X),Q.distance=Z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[v]=Q;const Y=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,Y.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[v]=Y.matrix,N.castShadow){const U=e.get(N);U.shadowIntensity=Y.intensity,U.shadowBias=Y.bias,U.shadowNormalBias=Y.normalBias,U.shadowRadius=Y.radius,U.shadowMapSize=Y.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=H,_++}v++}else if(N.isRectAreaLight){const Q=t.get(N);Q.color.copy(B).multiplyScalar(X),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=Q,M++}else if(N.isPointLight){const Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){const Y=N.shadow,U=e.get(N);U.shadowIntensity=Y.intensity,U.shadowBias=Y.bias,U.shadowNormalBias=Y.normalBias,U.shadowRadius=Y.radius,U.shadowMapSize=Y.mapSize,U.shadowCameraNear=Y.camera.near,U.shadowCameraFar=Y.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=Q,g++}else if(N.isHemisphereLight){const Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(X),Q.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[S]=Q,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=b,n.version=_x++)}function o(l,h){let f=0,u=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){const S=l[v];if(S.isSunLight){const T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),f++}else if(S.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(S.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:c,setupView:o,state:n}}function Rl(i){const t=new Mx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function c(f){n.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Sx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let c;return a===void 0?(c=new Rl(i),t.set(s,[c])):r>=a.length?(c=new Rl(i),a.push(c)):c=a[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}const yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ex=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],wx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Cl=new Oe,Ss=new z,za=new z;function Tx(i,t,e){let n=new ks;const s=new xt,r=new xt,a=new Ve,c=new Id,o=new Dd,l={},h=e.maxTextureSize,f={[wi]:xn,[xn]:wi,[Dn]:Dn},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:yx,fragmentShader:bx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new an;p.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new he(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let g=this.type;this.render=function(y,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===wu&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);const C=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=g!==this.type;N&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(X=>X.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,X=y.length;B<X;B++){const Z=y[B],H=Z.shadow;if(H===void 0){ie("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ws){if(Z.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Hn(s.x,s.y,{format:Ai,type:Wn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new rs(s.x,s.y,bn),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=ai,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ye,H.map.depthTexture.magFilter=Ye}else Z.isPointLight?(H.map=new ic(s.x),H.map.depthTexture=new Sh(s.x,Vn)):(H.map=new Hn(s.x,s.y),H.map.depthTexture=new rs(s.x,s.y,Vn)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=ai,this.type===Cs?(H.map.depthTexture.compareFunction=Y?ch:oh,H.map.depthTexture.minFilter=gn,H.map.depthTexture.magFilter=gn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ye,H.map.depthTexture.magFilter=Ye);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const U=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,b);const q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let it=0;it<U;it++){const at=H.getCamera(it);if(Z.isPointLight){const G=H.camera,lt=H.matrix,gt=Z.distance||G.far;gt!==G.far&&(G.far=gt,G.updateProjectionMatrix()),Ss.setFromMatrixPosition(Z.matrixWorld),G.position.copy(Ss),za.copy(G.position),za.add(Ex[it]),G.up.copy(wx[it]),G.lookAt(za),G.updateMatrixWorld(),lt.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Cl.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Cl,G.coordinateSystem,G.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,it),i.clear();else{it===0&&(i.setRenderTarget(H.map),i.clear());const G=H.getViewport(it);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}n=H.getFrustum(it),S(_,b,at,Z,q,this.type)}H.isPointLightShadow!==!0&&this.type===ws&&v(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,D)};function v(y,_){const b=t.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Hn(s.x,s.y,{format:Ai,type:Wn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function M(y,_,b,C){let A=null;const D=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)A=D;else if(A=b.isPointLight===!0?o:c,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=A.uuid,N=_.uuid;let B=l[I];B===void 0&&(B={},l[I]=B);let X=B[N];X===void 0&&(X=A.clone(),B[N]=X,_.addEventListener("dispose",T)),A=X}if(A.visible=_.visible,A.wireframe=_.wireframe,C===ws?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=i.properties.get(A);I.light=b}return A}function S(y,_,b,C,A,D){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===ws)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const B=t.update(y),X=y.material;if(Array.isArray(X)){const Z=B.groups;for(let H=0,Q=Z.length;H<Q;H++){const Y=Z[H],U=X[Y.materialIndex];if(U&&U.visible){const q=M(y,U,C,D);y.onBeforeShadow(i,y,_,b,B,q,Y),i.renderBufferDirect(b,null,B,q,y,Y),y.onAfterShadow(i,y,_,b,B,q,Y)}}}else if(X.visible){const Z=M(y,X,C,D);y.onBeforeShadow(i,y,_,b,B,Z,null),i.renderBufferDirect(b,null,B,Z,y,null),y.onAfterShadow(i,y,_,b,B,Z,null)}}const N=y.children;for(let B=0,X=N.length;B<X;B++)S(N[B],_,b,C,A,D)}function T(y){y.target.removeEventListener("dispose",T);for(const b in l){const C=l[b],A=y.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Ax(i,t){function e(){let L=!1;const $=new Ve;let ut=null;const Mt=new Ve(0,0,0,0);return{setMask:function(Pt){ut!==Pt&&!L&&(i.colorMask(Pt,Pt,Pt,Pt),ut=Pt)},setLocked:function(Pt){L=Pt},setClear:function(Pt,It,$t,ht,J){J===!0&&(Pt*=ht,It*=ht,$t*=ht),$.set(Pt,It,$t,ht),Mt.equals($)===!1&&(i.clearColor(Pt,It,$t,ht),Mt.copy($))},reset:function(){L=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,ut=null,Mt=null,Pt=null;return{setReversed:function(It){if($!==It){const $t=t.get("EXT_clip_control");It?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),$=It;const ht=Pt;Pt=null,this.setClear(ht)}},getReversed:function(){return $},setTest:function(It){It?pt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(It){ut!==It&&!L&&(i.depthMask(It),ut=It)},setFunc:function(It){if($&&(It=rf[It]),Mt!==It){switch(It){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=It}},setLocked:function(It){L=It},setClear:function(It){Pt!==It&&(Pt=It,$&&(It=1-It),i.clearDepth(It))},reset:function(){L=!1,ut=null,Mt=null,Pt=null,$=!1}}}function s(){let L=!1,$=null,ut=null,Mt=null,Pt=null,It=null,$t=null,ht=null,J=null;return{setTest:function(tt){L||(tt?pt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(tt){$!==tt&&!L&&(i.stencilMask(tt),$=tt)},setFunc:function(tt,K,Et){(ut!==tt||Mt!==K||Pt!==Et)&&(i.stencilFunc(tt,K,Et),ut=tt,Mt=K,Pt=Et)},setOp:function(tt,K,Et){(It!==tt||$t!==K||ht!==Et)&&(i.stencilOp(tt,K,Et),It=tt,$t=K,ht=Et)},setLocked:function(tt){L=tt},setClear:function(tt){J!==tt&&(i.clearStencil(tt),J=tt)},reset:function(){L=!1,$=null,ut=null,Mt=null,Pt=null,It=null,$t=null,ht=null,J=null}}}const r=new e,a=new n,c=new s;let o={};const l=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,S=null,T=null,y=null,_=null,b=new re(0,0,0),C=0,A=!1,D=null,I=null,N=null,B=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=Q>=2);let U=null,q={};const it=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),G=new Ve().fromArray(it),lt=new Ve().fromArray(at);function gt(L,$,ut,Mt){const Pt=new Uint8Array(4),It=i.createTexture();i.bindTexture(L,It),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<ut;$t++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D($+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return It}const Lt={};Lt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Fs),Tt(!1),se(xc),pt(i.CULL_FACE),vt(ts);function pt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Gt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function ge(L,$){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[L]===$?!1:(i.bindFramebuffer(L,$),u[L]=$,!0)}function Kt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function le(L,$){let ut=p,Mt=!1;if(L){ut=d.get($),ut===void 0&&(ut=[],d.set($,ut));const Pt=L.textures;if(ut.length!==Pt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let It=0,$t=Pt.length;It<$t;It++)ut[It]=i.COLOR_ATTACHMENT0+It;ut.length=Pt.length,Mt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ut)}function ye(L){return x!==L?(i.useProgram(L),x=L,!0):!1}const ct={[Qi]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};ct[Cu]=i.MIN,ct[Pu]=i.MAX;const _t={[Lu]:i.ZERO,[Iu]:i.ONE,[Du]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Ou]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Fu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Gu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(L,$,ut,Mt,Pt,It,$t,ht,J,tt){if(L===ts){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),L!==Tu){if(L!==g||tt!==A){if((v!==Qi||T!==Qi)&&(i.blendEquation(i.FUNC_ADD),v=Qi,T=Qi),tt)switch(L){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",L);break}else switch(L){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",L);break}M=null,S=null,y=null,_=null,b.set(0,0,0),C=0,g=L,A=tt}return}Pt=Pt||$,It=It||ut,$t=$t||Mt,($!==v||Pt!==T)&&(i.blendEquationSeparate(ct[$],ct[Pt]),v=$,T=Pt),(ut!==M||Mt!==S||It!==y||$t!==_)&&(i.blendFuncSeparate(_t[ut],_t[Mt],_t[It],_t[$t]),M=ut,S=Mt,y=It,_=$t),(ht.equals(b)===!1||J!==C)&&(i.blendColor(ht.r,ht.g,ht.b,J),b.copy(ht),C=J),g=L,A=!1}function Dt(L,$){L.side===Dn?Gt(i.CULL_FACE):pt(i.CULL_FACE);let ut=L.side===xn;$&&(ut=!ut),Tt(ut),L.blending===Ps&&L.transparent===!1?vt(ts):vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const Mt=L.stencilWrite;c.setTest(Mt),Mt&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function se(L){L!==bu?(pt(i.CULL_FACE),L!==I&&(L===xc?i.cullFace(i.BACK):L===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),I=L}function qt(L){L!==N&&(H&&i.lineWidth(L),N=L)}function Yt(L,$,ut){L?(pt(i.POLYGON_OFFSET_FILL),(B!==$||X!==ut)&&(B=$,X=ut,a.getReversed()&&($=-$,ut=-ut),i.polygonOffset($,ut))):Gt(i.POLYGON_OFFSET_FILL)}function ue(L){L?pt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function be(L){L===void 0&&(L=i.TEXTURE0+Z-1),U!==L&&(i.activeTexture(L),U=L)}function O(L,$,ut){ut===void 0&&(U===null?ut=i.TEXTURE0+Z-1:ut=U);let Mt=q[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},q[ut]=Mt),(Mt.type!==L||Mt.texture!==$)&&(U!==ut&&(i.activeTexture(ut),U=ut),i.bindTexture(L,$||Lt[L]),Mt.type=L,Mt.texture=$)}function Re(){const L=q[U];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function ke(){try{i.texSubImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function ft(){try{i.texImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function rt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function At(L,$){f[L]!==$&&(i.pixelStorei(L,$),f[L]=$)}function bt(L){G.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),G.copy(L))}function j(L){lt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function nt(L,$){let ut=l.get($);ut===void 0&&(ut=new WeakMap,l.set($,ut));let Mt=ut.get(L);Mt===void 0&&(Mt=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,Mt,Mt),ut.set(L,Mt))}function Ct(L,$,ut){const Pt=l.get($).get(L);o[Pt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,ut),o[Pt]=ut)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},U=null,q={},u={},o={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,S=null,T=null,y=null,_=null,b=new re(0,0,0),C=0,A=!1,D=null,I=null,N=null,B=null,X=null,G.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:pt,disable:Gt,bindFramebuffer:ge,getBoundFramebuffer:Kt,drawBuffers:le,useProgram:ye,setBlending:vt,setMaterial:Dt,setFlipSided:Tt,setCullFace:se,setLineWidth:qt,setPolygonOffset:Yt,setScissorTest:ue,activeTexture:be,bindTexture:O,unbindTexture:Re,compressedTexImage2D:de,compressedTexImage3D:De,texImage2D:W,texImage3D:ft,pixelStorei:At,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:Ct,texStorage2D:R,texStorage3D:w,texSubImage2D:Rt,texSubImage3D:ke,compressedTexSubImage2D:Qt,compressedTexSubImage3D:jt,scissor:bt,viewport:j,reset:Ut}}function Rx(i,t,e,n,s,r,a){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):Br("canvas")}function v(R,w,W){let ft=1;const rt=jt(R);if((rt.width>W||rt.height>W)&&(ft=W/Math.max(rt.width,rt.height)),ft<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const At=Math.floor(ft*rt.width),bt=Math.floor(ft*rt.height);u===void 0&&(u=g(At,bt));const j=w?g(At,bt):u;return j.width=At,j.height=bt,j.getContext("2d").drawImage(R,0,0,At,bt),ie("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+At+"x"+bt+")."),j}else return"data"in R&&ie("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function M(R){return R.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,w,W,ft,rt,At=!1){if(R!==null){if(i[R]!==void 0)return i[R];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let bt;ft&&(bt=t.get("EXT_texture_norm16"),bt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&bt&&(j=bt.R16_EXT),W===i.SHORT&&bt&&(j=bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),w===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&bt&&(j=bt.RG16_EXT),W===i.SHORT&&bt&&(j=bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&bt&&(j=bt.RGB16_EXT),W===i.SHORT&&bt&&(j=bt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){const nt=At?zr:Ae.getTransfer(rt);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=nt===Fe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&bt&&(j=bt.RGBA16_EXT),W===i.SHORT&&bt&&(j=bt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,w){let W;return R?w===null||w===Vn||w===is?W=i.DEPTH24_STENCIL8:w===bn?W=i.DEPTH32F_STENCIL8:w===Os&&(W=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vn||w===is?W=i.DEPTH_COMPONENT24:w===bn?W=i.DEPTH_COMPONENT32F:w===Os&&(W=i.DEPTH_COMPONENT16),W}function b(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function A(R){const w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function D(R){N(R.target)}function I(R){B(R.target)}function N(R){R.removeEventListener("dispose",D),A(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function B(R){R.removeEventListener("dispose",I),A(R),Q(R)}function X(){for(const R of p){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):N(w))}p.clear(),f.clear()}function Z(R){const w=n.get(R);if(w.__webglInit===void 0)return;const W=R.source,ft=d.get(W);if(ft){const rt=ft[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&H(R),Object.keys(ft).length===0&&d.delete(W)}n.remove(R)}function H(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const W=R.source,ft=d.get(W);delete ft[w.__cacheKey],a.memory.textures--}function Q(R){const w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&N(W),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let At=0;At<w.__webglFramebuffer[rt].length;At++)i.deleteFramebuffer(w.__webglFramebuffer[rt][At]);else i.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[rt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ft=R.textures;for(let rt=0,At=ft.length;rt<At;rt++){const bt=n.get(ft[rt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ft[rt])}n.remove(R)}let Y=0;function U(){Y=0}function q(){return Y}function it(R){Y=R}function at(){const R=Y;return R>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function G(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function lt(R,w){const W=n.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const ft=R.image;if(ft===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function gt(R,w){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){vt(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function Lt(R,w){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){vt(W,R,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function pt(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Dt(W,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}const Gt={[Nr]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},ge={[Ye]:i.NEAREST,[ca]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[qu]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},Kt={[Ku]:i.NEVER,[lh]:i.ALWAYS,[$u]:i.LESS,[oh]:i.LEQUAL,[Qu]:i.EQUAL,[ch]:i.GEQUAL,[ju]:i.GREATER,[tf]:i.NOTEQUAL};function le(R,w){let W=w.magFilter,ft=w.minFilter;if(w.type===bn&&w.format!==ai&&w.format!==jn&&t.has("OES_texture_float_linear")===!1&&((W!==Ye||ft!==Ye&&ft!==ca)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ye,ft=ft!==Ye&&ft!==gn&&w.mipmaps.length>0?ca:Ye),i.texParameteri(R,i.TEXTURE_WRAP_S,Gt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Gt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Gt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[ft]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Kt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ye||w.minFilter!==Sc&&w.minFilter!==ns||w.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ye(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D),C(w));const ft=w.source;let rt=d.get(ft);rt===void 0&&(rt={},d.set(ft,rt));const At=G(w);if(At!==R.__cacheKey){rt[At]===void 0&&(rt[At]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[At].usedTimes++;const bt=rt[R.__cacheKey];bt!==void 0&&(rt[R.__cacheKey].usedTimes--,bt.usedTimes===0&&H(w)),R.__cacheKey=At,R.__webglTexture=rt[At].texture}return W}function ct(R,w,W){return Math.floor(Math.floor(R/W)/w)}function _t(R,w,W,ft){const At=R.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,ft,w.data);else{At.sort((Ut,L)=>Ut.start-L.start);let bt=0;for(let Ut=1;Ut<At.length;Ut++){const L=At[bt],$=At[Ut],ut=L.start+L.count,Mt=ct($.start,w.width,4),Pt=ct(L.start,w.width,4);$.start<=ut+1&&Mt===Pt&&ct($.start+$.count-1,w.width,4)===Mt?L.count=Math.max(L.count,$.start+$.count-L.start):(++bt,At[bt]=$)}At.length=bt+1;const j=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ut=0,L=At.length;Ut<L;Ut++){const $=At[Ut],ut=Math.floor($.start/4),Mt=Math.ceil($.count/4),Pt=ut%w.width,It=Math.floor(ut/w.width),$t=Mt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Pt,It,$t,ht,W,ft,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function vt(R,w,W){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);const rt=ye(R,w),At=w.source;e.bindTexture(ft,R.__webglTexture,i.TEXTURE0+W);const bt=n.get(At);if(At.version!==bt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ht=Ae.getPrimaries(Ae.workingColorSpace),J=w.colorSpace===fi?null:Ae.getPrimaries(w.colorSpace),tt=w.colorSpace===fi||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=v(w.image,!1,s.maxTextureSize);nt=Qt(w,nt);const Ct=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type);let L=y(w.internalFormat,Ct,Ut,w.normalized,w.colorSpace,w.isVideoTexture);le(ft,w);let $;const ut=w.mipmaps,Mt=w.isVideoTexture!==!0,Pt=bt.__version===void 0||rt===!0,It=At.dataReady,$t=b(w,nt);if(w.isDepthTexture)L=_(w.format===jn,w.type),Pt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,L,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,L,nt.width,nt.height,0,Ct,Ut,null));else if(w.isDataTexture)if(ut.length>0){Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,$t,L,ut[0].width,ut[0].height);for(let ht=0,J=ut.length;ht<J;ht++)$=ut[ht],Mt?It&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,$.width,$.height,Ct,Ut,$.data):e.texImage2D(i.TEXTURE_2D,ht,L,$.width,$.height,0,Ct,Ut,$.data);w.generateMipmaps=!1}else Mt?(Pt&&e.texStorage2D(i.TEXTURE_2D,$t,L,nt.width,nt.height),It&&_t(w,nt,Ct,Ut)):e.texImage2D(i.TEXTURE_2D,0,L,nt.width,nt.height,0,Ct,Ut,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Mt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,L,ut[0].width,ut[0].height,nt.depth);for(let ht=0,J=ut.length;ht<J;ht++)if($=ut[ht],w.format!==Gn)if(Ct!==null)if(Mt){if(It)if(w.layerUpdates.size>0){const tt=cl($.width,$.height,w.format,w.type);for(const K of w.layerUpdates){const Et=$.data.subarray(K*tt/$.data.BYTES_PER_ELEMENT,(K+1)*tt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,K,$.width,$.height,1,Ct,Et)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,nt.depth,Ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,L,$.width,$.height,nt.depth,0,$.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,nt.depth,Ct,Ut,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,L,$.width,$.height,nt.depth,0,Ct,Ut,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,$t,L,ut[0].width,ut[0].height);for(let ht=0,J=ut.length;ht<J;ht++)$=ut[ht],w.format!==Gn?Ct!==null?Mt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,$.width,$.height,Ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,L,$.width,$.height,0,$.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?It&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,$.width,$.height,Ct,Ut,$.data):e.texImage2D(i.TEXTURE_2D,ht,L,$.width,$.height,0,Ct,Ut,$.data)}else if(w.isDataArrayTexture)if(Mt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,L,nt.width,nt.height,nt.depth),It)if(w.layerUpdates.size>0){const ht=cl(nt.width,nt.height,w.format,w.type);for(const J of w.layerUpdates){const tt=nt.data.subarray(J*ht/nt.data.BYTES_PER_ELEMENT,(J+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,Ct,Ut,tt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Ct,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,nt.width,nt.height,nt.depth,0,Ct,Ut,nt.data);else if(w.isData3DTexture)Mt?(Pt&&e.texStorage3D(i.TEXTURE_3D,$t,L,nt.width,nt.height,nt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Ct,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,L,nt.width,nt.height,nt.depth,0,Ct,Ut,nt.data);else if(w.isFramebufferTexture){if(Pt)if(Mt)e.texStorage2D(i.TEXTURE_2D,$t,L,nt.width,nt.height);else{let ht=nt.width,J=nt.height;for(let tt=0;tt<$t;tt++)e.texImage2D(i.TEXTURE_2D,tt,L,ht,J,0,Ct,Ut,null),ht>>=1,J>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ht){ht.appendChild(nt),f.add(w),ht.onpaint=Et=>{const Ft=Et.changedElements;for(const Ot of f)Ft.includes(Ot.image)&&(Ot.needsUpdate=!0)},ht.requestPaint();return}let J;try{J=ht.getElementImageDefaultSize(nt)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;ht.requestPaint();return}const tt=Math.ceil(J.width),K=Math.ceil(J.height);if(tt===0||K===0)return;(Pt||R.__width!==tt||R.__height!==K)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,tt,K,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=tt,R.__height=K),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:tt,height:K}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(Mt&&Pt){const ht=jt(ut[0]);e.texStorage2D(i.TEXTURE_2D,$t,L,ht.width,ht.height)}for(let ht=0,J=ut.length;ht<J;ht++)$=ut[ht],Mt?It&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Ct,Ut,$):e.texImage2D(i.TEXTURE_2D,ht,L,Ct,Ut,$);w.generateMipmaps=!1}else if(Mt){if(Pt){const ht=jt(nt);e.texStorage2D(i.TEXTURE_2D,$t,L,ht.width,ht.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,L,Ct,Ut,nt);M(w)&&w.mipmapsAutoUpdate===!0&&S(ft),bt.__version=At.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Dt(R,w,W){if(w.image.length!==6)return;const ft=ye(R,w),rt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const At=n.get(rt);if(rt.version!==At.__version||ft===!0){e.activeTexture(i.TEXTURE0+W);const bt=Ae.getPrimaries(Ae.workingColorSpace),j=w.colorSpace===fi?null:Ae.getPrimaries(w.colorSpace),nt=w.colorSpace===fi||bt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const Ct=w.isCompressedTexture||w.image[0].isCompressedTexture,Ut=w.image[0]&&w.image[0].isDataTexture,L=[];for(let K=0;K<6;K++)!Ct&&!Ut?L[K]=v(w.image[K],!0,s.maxCubemapSize):L[K]=Ut?w.image[K].image:w.image[K],L[K]=Qt(w,L[K]);const $=L[0],ut=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type);let Pt=y(w.internalFormat,ut,Mt,w.normalized,w.colorSpace);const It=w.isVideoTexture!==!0,$t=At.__version===void 0||ft===!0,ht=rt.dataReady;let J=b(w,$);le(i.TEXTURE_CUBE_MAP,w);let tt;if(w.isDepthTexture){if(Pt=_(w.format===jn,w.type),$t)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,$.width,$.height);else for(let K=0;K<6;K++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Pt,$.width,$.height,0,ut,Mt,null)}else if(Ct){It&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,J,Pt,$.width,$.height);for(let K=0;K<6;K++){tt=L[K].mipmaps;for(let Et=0;Et<tt.length;Et++){const Ft=tt[Et];w.format!==Gn?ut!==null?It?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et,0,0,Ft.width,Ft.height,ut,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et,Pt,Ft.width,Ft.height,0,Ft.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et,0,0,Ft.width,Ft.height,ut,Mt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et,Pt,Ft.width,Ft.height,0,ut,Mt,Ft.data)}}}else{if(tt=w.mipmaps,It&&$t){tt.length>0&&J++;const K=jt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,J,Pt,K.width,K.height)}for(let K=0;K<6;K++)if(Ut){It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,L[K].width,L[K].height,ut,Mt,L[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Pt,L[K].width,L[K].height,0,ut,Mt,L[K].data);for(let Et=0;Et<tt.length;Et++){const Ot=tt[Et].image[K].image;It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et+1,0,0,Ot.width,Ot.height,ut,Mt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et+1,Pt,Ot.width,Ot.height,0,ut,Mt,Ot.data)}}else{It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ut,Mt,L[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Pt,ut,Mt,L[K]);for(let Et=0;Et<tt.length;Et++){const Ft=tt[Et];It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et+1,0,0,ut,Mt,Ft.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Et+1,Pt,ut,Mt,Ft.image[K])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),At.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Tt(R,w,W,ft,rt,At){const bt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),nt=y(W.internalFormat,bt,j,W.normalized,W.colorSpace),Ct=n.get(w),Ut=n.get(W);if(Ut.__renderTarget=w,!Ct.__hasExternalTextures){const L=Math.max(1,w.width>>At),$=Math.max(1,w.height>>At);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,At,nt,L,$,w.depth,0,bt,j,null):e.texImage2D(rt,At,nt,L,$,0,bt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Rt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,rt,Ut.__webglTexture,0,De(w)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,rt,Ut.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(R,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const ft=w.depthTexture,rt=ft&&ft.isDepthTexture?ft.type:null,At=_(w.stencilBuffer,rt),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(w),At,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(w),At,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,At,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,R)}else{const ft=w.textures;for(let rt=0;rt<ft.length;rt++){const At=ft[rt],bt=r.convert(At.format,At.colorSpace),j=r.convert(At.type),nt=y(At.internalFormat,bt,j,At.normalized,At.colorSpace);Rt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(w),nt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(w),nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(R,w,W){const ft=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const rt=n.get(w.depthTexture);rt.__renderTarget=w;const At=ft?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||At.width!==w.width||At.height!==w.height)&&(At.width=w.width,At.height=w.height,w.depthTexture.needsUpdate=!0),ft?pt(w.depthTexture,0):lt(w.depthTexture,0);const bt=rt.__webglTexture,j=De(w),nt=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Ct=w.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ai)Rt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,nt,bt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,nt,bt,0);else if(w.depthTexture.format===jn)Rt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,nt,bt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,nt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(R){const w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ft=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){const rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",rt)};ft.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=ft}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ft=0;ft<6;ft++)qt(w.__webglFramebuffer[ft],R,ft);else R.texture.mipmaps.length>0?qt(w.__webglFramebuffer[0],R,0):qt(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),se(w.__webglDepthbuffer[ft],R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,At)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),se(w.__webglDepthbuffer,R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,w,W){const ft=n.get(R);w!==void 0&&Tt(ft.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Yt(R)}function be(R){const w=R.texture,W=n.get(R),ft=n.get(w);R.addEventListener("dispose",I),C(R);const rt=R.textures,At=R.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,a.memory.textures++),At){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let nt=0;nt<w.mipmaps.length;nt++)W.__webglFramebuffer[j][nt]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(bt)for(let j=0,nt=rt.length;j<nt;j++){const Ct=n.get(rt[j]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Rt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<rt.length;j++){const nt=rt[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);const Ct=r.convert(nt.format,nt.colorSpace),Ut=r.convert(nt.type),L=y(nt.internalFormat,Ct,Ut,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),$=De(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),se(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Tt(W.__webglFramebuffer[j][nt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt);else Tt(W.__webglFramebuffer[j],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let j=0,nt=rt.length;j<nt;j++){const Ct=rt[j],Ut=n.get(Ct);let L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ut.__webglTexture),le(L,Ct),Tt(W.__webglFramebuffer,R,Ct,i.COLOR_ATTACHMENT0+j,L,0),M(Ct)&&S(L)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ft.__webglTexture),le(j,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Tt(W.__webglFramebuffer[nt],R,w,i.COLOR_ATTACHMENT0,j,nt);else Tt(W.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,j,0);M(w)?S(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Yt(R)}function O(R){const w=R.textures;for(let W=0,ft=w.length;W<ft;W++){const rt=w[W];if(M(rt)&&rt.mipmapsAutoUpdate===!0){const At=T(R),bt=n.get(rt).__webglTexture;e.bindTexture(At,bt),S(At),e.unbindTexture()}}}const Re=[];function de(R){if(R.samples>0){if(Rt(R)===!1){const w=R.textures,W=R.width,ft=R.height;let rt=i.COLOR_BUFFER_BIT;const At=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(R),j=w.length>1;if(j)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Ct]);const Ut=n.get(w[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,W,ft,0,0,W,ft,rt,i.NEAREST),o===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Re.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Ct]);const Ut=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function De(R){return Math.min(s.maxSamples,R.samples)}function Rt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ke(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Qt(R,w){const W=R.colorSpace,ft=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Or&&W!==fi&&(Ae.getTransfer(W)===Fe?(ft!==Gn||rt!==yn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",W)),w}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=U,this.getTextureUnits=q,this.setTextureUnits=it,this.setTexture2D=lt,this.setTexture2DArray=gt,this.setTexture3D=Lt,this.setTextureCube=pt,this.rebindTextures=ue,this.setupRenderTarget=be,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Rt,this.dispose=X}function Cx(i,t){function e(n,s=fi){let r;const a=Ae.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Gn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===Cr||n===Pr||n===Lr||n===Ir)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===$a||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===Ur||n===ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===to||n===eo)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===io)return r.COMPRESSED_R11_EAC;if(n===so)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ao||n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ao)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===yo||n===bo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===wo||n===Fr||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`;class Ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:Px,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dx extends Pi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,c="local-floor",o=1,l=null,h=null,f=null,u=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new Ix,g={},v=e.getContextAttributes();let M=null,S=null;const T=[],y=[],_=new xt;let b=null,C=null;const A=new Sn;A.viewport=new Ve;const D=new Sn;D.viewport=new Ve;const I=[A,D],N=new Gd;let B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let lt=T[G];return lt===void 0&&(lt=new xa,T[G]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(G){let lt=T[G];return lt===void 0&&(lt=new xa,T[G]=lt),lt.getGripSpace()},this.getHand=function(G){let lt=T[G];return lt===void 0&&(lt=new xa,T[G]=lt),lt.getHandSpace()};function Z(G){const lt=y.indexOf(G.inputSource);if(lt===-1)return;const gt=T[lt];gt!==void 0&&(gt.update(G.inputSource,G.frame,l||a),gt.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let G=0;G<T.length;G++){const lt=y[G];lt!==null&&(y[G]=null,T[G].disconnect(lt))}B=null,X=null,m.reset();for(const G in g)delete g[G];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,S=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),C!==null){const G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){c=G,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Lt=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=v.stencil?jn:ai,Lt=v.stencil?is:Vn);const Gt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Hn(u.textureWidth,u.textureHeight,{format:Gn,type:yn,depthTexture:new rs(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Hn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(G){for(let lt=0;lt<G.removed.length;lt++){const gt=G.removed[lt],Lt=y.indexOf(gt);Lt>=0&&(y[Lt]=null,T[Lt].disconnect(gt))}for(let lt=0;lt<G.added.length;lt++){const gt=G.added[lt];let Lt=y.indexOf(gt);if(Lt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=y.length){y.push(gt),Lt=Gt;break}else if(y[Gt]===null){y[Gt]=gt,Lt=Gt;break}if(Lt===-1)break}const pt=T[Lt];pt&&pt.connect(gt)}}function Y(G,lt){lt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(lt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let lt=G.near,gt=G.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),N.near=D.near=A.near=lt,N.far=D.far=A.far=gt,(B!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,X=N.far),N.layers.mask=G.layers.mask|6,A.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const Lt=G.parent,pt=N.cameras;Y(N,Lt);for(let Gt=0;Gt<pt.length;Gt++)Y(pt[Gt],Lt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),U(G,N,Lt)};function U(G,lt,gt){gt===null?G.matrix.copy(lt.matrixWorld):(G.matrix.copy(gt.matrixWorld),G.matrix.invert(),G.matrix.multiply(lt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(lt.projectionMatrix),G.projectionMatrixInverse.copy(lt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ss*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(G){o=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(G){return g[G]};let q=null;function it(G,lt){if(h=lt.getViewerPose(l||a),p=lt,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Lt=!1;gt.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let Kt=0;Kt<gt.length;Kt++){const le=gt[Kt];let ye=null;if(d!==null)ye=d.getViewport(le);else{const _t=f.getViewSubImage(u,le);ye=_t.viewport,Kt===0&&(t.setRenderTargetTextures(S,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(S))}let ct=I[Kt];ct===void 0&&(ct=new Sn,ct.layers.enable(Kt),ct.viewport=new Ve,I[Kt]=ct),ct.matrix.fromArray(le.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(le.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ye.x,ye.y,ye.width,ye.height),Kt===0&&(N.matrix.copy(ct.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(ct)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const Kt=f.getDepthInformation(gt[0]);Kt&&Kt.isValid&&Kt.texture&&m.init(Kt,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Kt=0;Kt<gt.length;Kt++){const le=gt[Kt].camera;if(le){let ye=g[le];ye||(ye=new yh,g[le]=ye);const ct=f.getCameraImage(le);ye.sourceTexture=ct}}}}for(let gt=0;gt<T.length;gt++){const Lt=y[gt],pt=T[gt];Lt!==null&&pt!==void 0&&pt.update(Lt,lt,l||a)}q&&q(G,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}const at=new Nh;at.setAnimationLoop(it),this.setAnimationLoop=function(G){q=G},this.dispose=function(){}}}const Nx=new Oe,Xh=new oe;Xh.set(-1,0,0,0,1,0,0,0,1);function Ux(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Lh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&c(m,g)):g.isPointsMaterial?o(m,g,v,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),M=v.envMap,S=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function c(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fx(i,t,e,n){let s={},r={};function a(v,M){const S=M.program;n.uniformBlockBinding(v,S,s[v.id])}function c(v,M){let S=s[v.id];S===void 0&&(p(v),S=o(v),s[v.id]=S,v.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(v,T);const y=t.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function o(v){const M=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){const M=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,_=S.length;y<_;y++){const b=S[y];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],y,C,T);else h(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,S,T){if(u(v,M,S,T)===!0){const y=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){const A=_[C],D=x(A,!0);f(A,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function u(v,M,S,T){const y=v.value,_=M+"_"+S;if(Array.isArray(y)){T[_]===void 0&&(T[_]=[]);const b=T[_];let C=!1;for(let A=0;A<y.length;A++)d(y[A],b,A)===!0&&(C=!0);return C}return d(y,T,_)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{const T=M[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let S=0;const T=16;for(let _=0,b=M.length;_<b;_++){const C=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,D=C.length;A<D;A++){const I=C[A],N=Array.isArray(I.value)?I.value:[I.value],B=Array.isArray(M[_])||Array.isArray(I.value);let X=S;for(let H=0,Q=N.length;H<Q;H++){const Y=N[H],U=x(Y,B),q=S%T,it=q%U.boundary,at=q+it;S+=it,at!==0&&T-at<U.storage&&(S+=T-at),H===0&&(X=S),S+=U.storage}const Z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Z((S-X)/Float32Array.BYTES_PER_ELEMENT),I.__offset=X}}const y=S%T;return y>0&&(S+=T-y),v.__size=S,v.__cache={},this}function x(v,M){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){const M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:c,dispose:g}}const Ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bn=null;function zx(){return Bn===null&&(Bn=new vh(Ox,16,16,Ai,Wn),Bn.name="DFG_LUT",Bn.minFilter=gn,Bn.magFilter=gn,Bn.wrapS=ei,Bn.wrapT=ei,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}class Bx{constructor(t={}){const{canvas:e=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=d,m=new Set([Wo,Vo,Ho]),g=new Set([yn,Vn,Os,is,Bo,ko]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,y=null;const _=[],b=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,I=null,N=null,B=null,X=null;this._outputColorSpace=Ke;let Z=0,H=0,Q=null,Y=-1,U=null;const q=new Ve,it=new Ve;let at=null;const G=new re(0);let lt=0,gt=e.width,Lt=e.height,pt=1,Gt=null,ge=null;const Kt=new Ve(0,0,gt,Lt),le=new Ve(0,0,gt,Lt);let ye=!1;const ct=new ks,_t=new Ko;let vt=!1,Dt=!1;const Tt=new Oe,se=new z,qt=new Ve,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function be(){return Q===null?pt:1}let O=n;function Re(E,P){return e.getContext(E,P)}let de,De,Rt,ke,Qt,jt,R,w,W,ft,rt,At,bt,j,nt,Ct,Ut,L,$,ut,Mt,Pt,It;try{const E={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",tt,!1),e.addEventListener("webglcontextcreationerror",K,!1),O===null){const P="webgl2";if(O=Re(P,E),O===null)throw Re(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",K,!1),Pe("WebGLRenderer: "+E.message),E}function $t(){de=new H0(O),de.init(),Mt=new Cx(O,de),De=new L0(O,de,t,Mt),Rt=new Ax(O,de),De.reversedDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),N=O.createFramebuffer(),B=O.createFramebuffer(),X=O.createFramebuffer(),ke=new X0(O),Qt=new dx,jt=new Rx(O,de,Rt,Qt,De,Mt,ke),R=new G0(A),w=new Vd(O),Pt=new C0(O,w),W=new V0(O,w,ke,Pt),ft=new Y0(O,W,w,Pt,ke),L=new q0(O,De,jt),nt=new I0(Qt),rt=new fx(A,R,de,De,Pt,nt),At=new Ux(A,Qt),bt=new mx,j=new Sx(de),Ut=new R0(A,R,Rt,ft,p,o),Ct=new Tx(A,ft,De),It=new Fx(O,ke,De,Rt),$=new P0(O,de,ke),ut=new W0(O,de,ke),ke.programs=rt.programs,A.capabilities=De,A.extensions=de,A.properties=Qt,A.renderLists=bt,A.shadowMap=Ct,A.state=Rt,A.info=ke}x!==yn&&(C=new J0(x,e.width,e.height,c,s,r));const ht=new Dx(A,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(E){E===void 0||E===pt||(pt=E,this.setSize(gt,Lt,!1))},this.getSize=function(E){return E.set(gt,Lt)},this.setSize=function(E,P,V=!0){if(ht.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=E,Lt=P,e.width=Math.floor(E*pt),e.height=Math.floor(P*pt),V===!0&&(e.style.width=E+"px",e.style.height=P+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,P)},this.getDrawingBufferSize=function(E){return E.set(gt*pt,Lt*pt).floor()},this.setDrawingBufferSize=function(E,P,V){gt=E,Lt=P,pt=V,e.width=Math.floor(E*V),e.height=Math.floor(P*V),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,P)},this.setEffects=function(E){if(x===yn){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let P=0;P<E.length;P++)if(E[P].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(Kt)},this.setViewport=function(E,P,V,F){E.isVector4?Kt.set(E.x,E.y,E.z,E.w):Kt.set(E,P,V,F),Rt.viewport(q.copy(Kt).multiplyScalar(be()).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,P,V,F){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,P,V,F),Rt.scissor(it.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){Rt.setScissorTest(ye=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,P=!0,V=!0){let F=0;if(E){let k=!1;if(Q!==null){const et=Q.texture.format;k=m.has(et)}if(k){const et=Q.texture.type,mt=g.has(et),St=Ut.getClearColor(),ot=Ut.getClearAlpha(),st=St.r,Vt=St.g,ee=St.b;mt?(v[0]=st,v[1]=Vt,v[2]=ee,v[3]=ot,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=st,M[1]=Vt,M[2]=ee,M[3]=ot,O.clearBufferiv(O.COLOR,0,M))}else F|=O.COLOR_BUFFER_BIT}P&&(F|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&O.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",K,!1),C!==null&&C.dispose(),Ut.dispose(),bt.dispose(),j.dispose(),jt.dispose(),Qt.dispose(),R.dispose(),ft.dispose(),W.dispose(),Pt.dispose(),It.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ue),ht.removeEventListener("sessionend",Ee),We.stop()};function J(E){E.preventDefault(),kr("WebGLRenderer: Context Lost."),D=!0}function tt(){kr("WebGLRenderer: Context Restored."),D=!1;const E=ke.autoReset,P=Ct.enabled,V=Ct.autoUpdate,F=Ct.needsUpdate,k=Ct.type;$t(),ke.autoReset=E,Ct.enabled=P,Ct.autoUpdate=V,Ct.needsUpdate=F,Ct.type=k}function K(E){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Et(E){const P=E.target;P.removeEventListener("dispose",Et),Ft(P)}function Ft(E){Ot(E),Qt.remove(E)}function Ot(E){const P=Qt.get(E).programs;P!==void 0&&(P.forEach(function(V){rt.releaseProgram(V)}),(E.isShaderMaterial||E.isNodeMaterial)&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,P,V,F,k,et){P===null&&(P=Yt);const mt=k.isMesh&&k.matrixWorld.determinantAffine()<0,St=pe(E,P,V,F,k);Rt.setMaterial(F,mt);let ot=V.index,st=1;if(F.wireframe===!0){if(ot=W.getWireframeAttribute(V),ot===void 0)return;st=2}const Vt=V.drawRange,ee=V.attributes.position;let zt=Vt.start*st,ne=(Vt.start+Vt.count)*st;et!==null&&(zt=Math.max(zt,et.start*st),ne=Math.min(ne,(et.start+et.count)*st)),ot!==null?(zt=Math.max(zt,0),ne=Math.min(ne,ot.count)):ee!=null&&(zt=Math.max(zt,0),ne=Math.min(ne,ee.count));const ae=ne-zt;if(ae<0||ae===1/0)return;Pt.setup(k,F,St,V,ot);let _e,Ce=$;if(ot!==null&&(_e=w.get(ot),Ce=ut,Ce.setIndex(_e)),k.isMesh)F.wireframe===!0?(Rt.setLineWidth(F.wireframeLinewidth*be()),Ce.setMode(O.LINES)):Ce.setMode(O.TRIANGLES);else if(k.isLine){let Be=F.linewidth;Be===void 0&&(Be=1),Rt.setLineWidth(Be*be()),k.isLineSegments?Ce.setMode(O.LINES):k.isLineLoop?Ce.setMode(O.LINE_LOOP):Ce.setMode(O.LINE_STRIP)}else k.isPoints?Ce.setMode(O.POINTS):k.isSprite&&Ce.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Be=k._multiDrawStarts,dt=k._multiDrawCounts,kt=k._multiDrawCount,Zt=ot?w.get(ot).bytesPerElement:1,ve=Qt.get(F).currentProgram.getUniforms();for(let Ne=0;Ne<kt;Ne++)ve.setValue(O,"_gl_DrawID",Ne),Ce.render(Be[Ne]/Zt,dt[Ne])}else if(k.isInstancedMesh)Ce.renderInstances(zt,ae,k.count);else if(V.isInstancedBufferGeometry){const Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,dt=Math.min(V.instanceCount,Be);Ce.renderInstances(zt,ae,dt)}else Ce.render(zt,ae)};function fe(E,P,V,F){I!==null&&E.isNodeMaterial&&I.setObject(F,E),vt===!0&&nt.setState(E,V,!1),E.transparent===!0&&E.side===Dn&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Xt(E,P,F),E.side=wi,E.needsUpdate=!0,Xt(E,P,F),E.side=Dn):Xt(E,P,F)}this.compile=function(E,P,V=null){V===null&&(V=E),I!==null&&I.renderStart(E,P,V),y=j.get(V),y.init(P),b.push(y),V.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),E!==V&&E.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),Dt=this.localClippingEnabled,vt=nt.init(this.clippingPlanes,Dt),vt===!0&&nt.setGlobalState(this.clippingPlanes,P),I!==null&&Ct.render(y.state.shadowsArray,V,P);const F=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const et=k.material;if(et)if(Array.isArray(et))for(let mt=0;mt<et.length;mt++){const St=et[mt];fe(St,V,P,k),F.add(St)}else fe(et,V,P,k),F.add(et)}),y=b.pop(),I!==null&&I.renderEnd(),F},this.compileAsync=function(E,P,V=null){const F=this.compile(E,P,V);return new Promise(k=>{function et(){if(F.forEach(function(mt){const ot=Qt.get(mt).currentProgram;(ot===void 0||ot.isReady())&&F.delete(mt)}),F.size===0){k(E);return}setTimeout(et,10)}de.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let xe=null;function Se(E){xe&&xe(E)}function Ue(){We.stop()}function Ee(){We.start()}const We=new Nh;We.setAnimationLoop(Se),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(E){xe=E,ht.setAnimationLoop(E),E===null?We.stop():We.start()},ht.addEventListener("sessionstart",Ue),ht.addEventListener("sessionend",Ee),this.render=function(E,P){if(P!==void 0&&P.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(E,P);const V=ht.enabled===!0&&ht.isPresenting===!0,F=C!==null&&(Q===null||V)&&C.begin(A,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(P),P=ht.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,P,Q),y=j.get(E,b.length),y.init(P),y.state.textureUnits=jt.getTextureUnits(),b.push(y),Tt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?_t.setFromArrayCamera(P):ct.setFromProjectionMatrix(Tt,Nn,P.reversedDepth),Dt=this.localClippingEnabled,vt=nt.init(this.clippingPlanes,Dt),T=bt.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const mt=A.xr.getDepthSensingMesh();mt!==null&&on(mt,P,-1/0,A.sortObjects)}on(E,P,0,A.sortObjects),T.finish(),I!==null&&I.updateLights(y.state.lightsArray),A.sortObjects===!0&&T.sort(Gt,ge),ue=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ue&&Ut.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),vt===!0&&nt.beginShadows();const k=y.state.shadowsArray;if(Ct.render(k,E,P),vt===!0&&nt.endShadows(),(F&&C.hasRenderPass())===!1){const mt=T.opaque,St=T.transmissive;if(y.setupLights(),P.isArrayCamera){const ot=P.cameras;if(St.length>0)for(let st=0,Vt=ot.length;st<Vt;st++){const ee=ot[st];mn(mt,St,E,ee)}ue&&Ut.render(E);for(let st=0,Vt=ot.length;st<Vt;st++){const ee=ot[st];fn(T,E,ee,ee.viewport)}}else St.length>0&&mn(mt,St,E,P),ue&&Ut.render(E),fn(T,E,P)}Q!==null&&H===0&&(jt.updateMultisampleRenderTarget(Q),jt.updateRenderTargetMipmap(Q)),F&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,P),Pt.resetDefaultState(),Y=-1,U=null,b.pop(),b.length>0?(y=b[b.length-1],jt.setTextureUnits(y.state.textureUnits),vt===!0&&nt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,I!==null&&I.renderEnd()};function on(E,P,V,F){if(E.visible===!1)return;if(E.layers.test(P.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(P);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){const mt=P.isArrayCamera?_t:ct;if(!E.frustumCulled||E.intersectsFrustum(mt)){F&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);const St=ft.update(E),ot=E.material;ot.visible&&T.push(E,St,ot,V,qt.z,null,P)}}else if(E.isMesh||E.isLine||E.isPoints){const mt=P.isArrayCamera?_t:ct;if(!E.frustumCulled||E.intersectsFrustum(mt)){const St=ft.update(E),ot=E.material;if(F&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),qt.copy(St.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(ot)){const st=St.groups;for(let Vt=0,ee=st.length;Vt<ee;Vt++){const zt=st[Vt],ne=ot[zt.materialIndex];ne&&ne.visible&&T.push(E,St,ne,V,qt.z,zt,P)}}else ot.visible&&T.push(E,St,ot,V,qt.z,null,P)}}}const et=E.children;for(let mt=0,St=et.length;mt<St;mt++)on(et[mt],P,V,F)}function fn(E,P,V,F){const{opaque:k,transmissive:et,transparent:mt}=E;y.setupLightsView(V),vt===!0&&nt.setGlobalState(A.clippingPlanes,V),F&&Rt.viewport(q.copy(F)),k.length>0&&Wt(k,P,V),et.length>0&&Wt(et,P,V),mt.length>0&&Wt(mt,P,V),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function mn(E,P,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[F.id]===void 0){const zt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[F.id]=new Hn(1,1,{generateMipmaps:!0,type:zt?Wn:yn,minFilter:ns,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}const et=y.state.transmissionRenderTarget[F.id],mt=F.viewport||q;et.setSize(mt.z*A.transmissionResolutionScale,mt.w*A.transmissionResolutionScale);const St=A.getRenderTarget(),ot=A.getActiveCubeFace(),st=A.getActiveMipmapLevel();A.setRenderTarget(et),A.getClearColor(G),lt=A.getClearAlpha(),lt<1&&A.setClearColor(16777215,.5),A.clear(),ue&&Ut.render(V);const Vt=A.toneMapping;A.toneMapping=si;const ee=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),y.setupLightsView(F),vt===!0&&nt.setGlobalState(A.clippingPlanes,F),Wt(E,V,F),jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et),de.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ne=0,ae=P.length;ne<ae;ne++){const _e=P[ne],{object:Ce,geometry:Be,material:dt,group:kt}=_e;if(dt.side===Dn&&Ce.layers.test(F.layers)){const Zt=dt.side;dt.side=xn,dt.needsUpdate=!0,Ht(Ce,V,F,Be,dt,kt),dt.side=Zt,dt.needsUpdate=!0,zt=!0}}zt===!0&&(jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et))}A.setRenderTarget(St,ot,st),A.setClearColor(G,lt),ee!==void 0&&(F.viewport=ee),A.toneMapping=Vt}function Wt(E,P,V){const F=P.isScene===!0?P.overrideMaterial:null;for(let k=0,et=E.length;k<et;k++){const mt=E[k],{object:St,geometry:ot,group:st}=mt;let Vt=mt.material;Vt.allowOverride===!0&&F!==null&&(Vt=F),St.layers.test(V.layers)&&Ht(St,P,V,ot,Vt,st)}}function Ht(E,P,V,F,k,et){I!==null&&k.isNodeMaterial&&I.setObject(E,k),E.onBeforeRender(A,P,V,F,k,et),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(A,P,V,F,E,et),k.transparent===!0&&k.side===Dn&&k.forceSinglePass===!1?(k.side=xn,k.needsUpdate=!0,A.renderBufferDirect(V,P,F,k,E,et),k.side=wi,k.needsUpdate=!0,A.renderBufferDirect(V,P,F,k,E,et),k.side=Dn):A.renderBufferDirect(V,P,F,k,E,et),E.onAfterRender(A,P,V,F,k,et)}function Bt(E){let P=0;for(const V of E)V.texture!==null&&P++;return P}function Xt(E,P,V){P.isScene!==!0&&(P=Yt);const F=Qt.get(E),k=y.state.lights,et=y.state.shadowsArray,mt=k.state.version,St=rt.getParameters(E,k.state,et,P,V,y.state.lightProbeGridArray),ot=rt.getProgramCacheKey(St);let st=F.programs;F.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;const Vt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;F.envMap=R.get(E.envMap||F.environment,Vt),F.envMapRotation=F.environment!==null&&E.envMap===null?P.environmentRotation:E.envMapRotation,st===void 0&&(E.addEventListener("dispose",Et),st=new Map,F.programs=st,F.programVariants=new Map);let ee=st.get(ot);if(ee!==void 0){if(F.currentProgram===ee&&F.lightsStateVersion===mt)return Le(E,St),ee}else St.uniforms=rt.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,V,St),E.onBeforeCompile(St,A),ee=rt.acquireProgram(St,ot),st.set(ot,ee),F.uniforms=St.uniforms;const zt=F.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=nt.uniform),Le(E,St),F.needsLights=te(E),F.lightsStateVersion=mt,F.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.sunLights.value=k.state.sun,zt.sunLightShadows.value=k.state.sunShadow,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.sunShadowMatrix.value=k.state.sunShadowMatrix,zt.sunShadowCascade.value=k.state.sunShadowCascade,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),F.numLightProbeGrids=Bt(y.state.lightProbeGridArray),F.currentProgram=ee,F.uniformsList=null,ee}function ze(E,P,V,F,k){const et=Qt.get(E),mt=et.currentProgram.id+","+F+","+k;let St=et.programVariants.get(mt);return St===void 0?(St=Xt(E,P,V),et.programVariants.set(mt,St)):(et.currentProgram=St,et.uniformsList=null,et.outputColorSpace=F,et.toneMapping=k),St}function we(E){if(E.uniformsList===null){const P=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(P.seq,E.uniforms)}return E.uniformsList}function Le(E,P){const V=Qt.get(E);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function pe(E,P,V,F,k){P.isScene!==!0&&(P=Yt),jt.resetTextureUnits();const et=P.fog,mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,St=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ae.workingColorSpace,ot=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,st=R.get(F.envMap||mt,ot),Vt=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ee=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),zt=!!V.morphAttributes.position,ne=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let _e=si;F.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_e=A.toneMapping);const Ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Be=Ce!==void 0?Ce.length:0,dt=Qt.get(F),kt=y.state.lights;if(vt===!0&&(Dt===!0||E!==U)){const He=E===U&&F.id===Y;nt.setState(F,E,He)}let Zt=!1,ve=!1;F.version===dt.__version?dt.needsLights&&dt.lightsStateVersion!==kt.state.version||k.isBatchedMesh&&dt.batching===!1||!k.isBatchedMesh&&dt.batching===!0||k.isBatchedMesh&&dt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&dt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&dt.instancing===!1||!k.isInstancedMesh&&dt.instancing===!0||k.isSkinnedMesh&&dt.skinning===!1||!k.isSkinnedMesh&&dt.skinning===!0||k.isInstancedMesh&&dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&dt.instancingMorph===!1&&k.morphTexture!==null||dt.envMap!==st||F.fog===!0&&dt.fog!==et||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==nt.numPlanes||dt.numIntersection!==nt.numIntersection)||dt.vertexAlphas!==Vt||dt.vertexTangents!==ee||dt.morphTargets!==zt||dt.morphNormals!==ne||dt.morphColors!==ae||dt.morphTargetsCount!==Be||dt.numLightProbeGrids!==Bt(y.state.lightProbeGridArray)?Zt=!0:(dt.outputColorSpace!==St||dt.toneMapping!==_e)&&(ve=!0):(Zt=!0,dt.__version=F.version);let Ne=dt.currentProgram;(Zt===!0||ve===!0)&&(Ne=ve===!0?ze(F,P,k,St,_e):Xt(F,P,k),I&&F.isNodeMaterial&&I.onUpdateProgram(F,Ne,dt));let Ge=!1,sn=!1,_n=!1;const Te=Ne.getUniforms(),rn=dt.uniforms;if(Rt.useProgram(Ne.program)&&(Ge=!0,sn=!0,_n=!0),F.id!==Y&&(Y=F.id,sn=!0),Ge||U!==E){Rt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(O,"projectionMatrix",E.projectionMatrix),Te.setValue(O,"viewMatrix",E.matrixWorldInverse);const je=Te.map.cameraPosition;je!==void 0&&je.setValue(O,se.setFromMatrixPosition(E.matrixWorld)),De.logarithmicDepthBuffer&&Te.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Te.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,sn=!0,_n=!0)}if(dt.needsLights&&(kt.state.sunShadowMap.length>0&&Te.setValue(O,"sunShadowMap",kt.state.sunShadowMap,jt),kt.state.directionalShadowMap.length>0&&Te.setValue(O,"directionalShadowMap",kt.state.directionalShadowMap,jt),kt.state.spotShadowMap.length>0&&Te.setValue(O,"spotShadowMap",kt.state.spotShadowMap,jt),kt.state.pointShadowMap.length>0&&Te.setValue(O,"pointShadowMap",kt.state.pointShadowMap,jt)),k.isSkinnedMesh){Te.setOptional(O,k,"bindMatrix"),Te.setOptional(O,k,"bindMatrixInverse");const He=k.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Te.setValue(O,"boneTexture",He.boneTexture,jt))}k.isBatchedMesh&&(Te.setOptional(O,k,"batchingTexture"),Te.setValue(O,"batchingTexture",k._matricesTexture,jt),Te.setOptional(O,k,"batchingIdTexture"),Te.setValue(O,"batchingIdTexture",k._indirectTexture,jt),Te.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&Te.setValue(O,"batchingColorTexture",k._colorsTexture,jt));const An=V.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&L.update(k,V,Ne),(sn||dt.receiveShadow!==k.receiveShadow)&&(dt.receiveShadow=k.receiveShadow,Te.setValue(O,"receiveShadow",k.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(rn.envMapIntensity.value=P.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=zx()),sn){if(Te.setValue(O,"toneMappingExposure",A.toneMappingExposure),dt.needsLights&&yt(rn,_n),et&&F.fog===!0&&At.refreshFogUniforms(rn,et),At.refreshMaterialUniforms(rn,F,pt,Lt,y.state.transmissionRenderTarget[E.id]),dt.needsLights&&dt.numLightProbeGrids>0){const He=S;let je=0;for(const Fn of y.state.lightProbeGridArray)Fn.texture!==null&&(He.textures[je]=Fn.texture,He.min[je]=Fn.boundingBox.min,He.max[je]=Fn.boundingBox.max,He.resolution[je]=Fn.resolution,He.intensity[je]=Fn.intensity,je++);for(const Fn in He)He[Fn].length=je;rn.probesSH.value=He.textures,rn.probesMin.value=He.min,rn.probesMax.value=He.max,rn.probesResolution.value=He.resolution,rn.probesIntensity.value=He.intensity}Dr.upload(O,we(dt),rn,jt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Dr.upload(O,we(dt),rn,jt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Te.setValue(O,"center",k.center),Te.setValue(O,"modelViewMatrix",k.modelViewMatrix),Te.setValue(O,"normalMatrix",k.normalMatrix),Te.setValue(O,"modelMatrix",k.matrixWorld),F.uniformsGroups!==void 0){const He=F.uniformsGroups;for(let je=0,Fn=He.length;je<Fn;je++){const lc=He[je];It.update(lc,Ne),It.bind(lc,Ne)}}return Ne}function yt(E,P){E.ambientLightColor.needsUpdate=P,E.sunLights.needsUpdate=P,E.sunLightShadows.needsUpdate=P,E.directionalLights.needsUpdate=P,E.directionalLightShadows.needsUpdate=P,E.pointLights.needsUpdate=P,E.pointLightShadows.needsUpdate=P,E.spotLights.needsUpdate=P,E.spotLightShadows.needsUpdate=P,E.rectAreaLights.needsUpdate=P,E.hemisphereLights.needsUpdate=P}function te(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,P,V){const F=Qt.get(E);F.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Qt.get(E.texture).__webglTexture=P,Qt.get(E.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,P){const V=Qt.get(E);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(E,P=0,V=0){Q=E,Z=P,H=V;let F=null,k=!1,et=!1;if(E){const St=Qt.get(E);if(St.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(O.FRAMEBUFFER,St.__webglFramebuffer),q.copy(E.viewport),it.copy(E.scissor),at=E.scissorTest,Rt.viewport(q),Rt.scissor(it),Rt.setScissorTest(at),Y=-1;return}else if(St.__webglFramebuffer===void 0)jt.setupRenderTarget(E);else if(St.__hasExternalTextures)jt.rebindTextures(E,Qt.get(E.texture).__webglTexture,Qt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Vt=E.depthTexture;if(St.__boundDepthTexture!==Vt){if(Vt!==null&&Qt.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(E)}}const ot=E.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(et=!0);const st=Qt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(st[P])?F=st[P][V]:F=st[P],k=!0):E.samples>0&&jt.useMultisampledRTT(E)===!1?F=Qt.get(E).__webglMultisampledFramebuffer:Array.isArray(st)?F=st[V]:F=st,q.copy(E.viewport),it.copy(E.scissor),at=E.scissorTest}else q.copy(Kt).multiplyScalar(pt).round(),it.copy(le).multiplyScalar(pt).round(),at=ye;if(V!==0&&(F=N),Rt.bindFramebuffer(O.FRAMEBUFFER,F)&&Rt.drawBuffers(E,F),Rt.viewport(q),Rt.scissor(it),Rt.setScissorTest(at),k){const St=Qt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,St.__webglTexture,V)}else if(et){const St=P;for(let ot=0;ot<E.textures.length;ot++){const st=Qt.get(E.textures[ot]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ot,st.__webglTexture,V,St)}}else if(E!==null&&V!==0){const St=Qt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,V)}Y=-1};function ce(E){const P=Qt.get(E);return(P.__readFormat!==E.format||P.__readType!==E.type)&&(P.__readFormat=E.format,P.__readType=E.type,P.__formatReadable=De.textureFormatReadable(E.format),P.__typeReadable=De.textureTypeReadable(E.type)),P}this.readRenderTargetPixels=function(E,P,V,F,k,et,mt,St=0){if(!(E&&E.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=Qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(ot=ot[mt]),Array.isArray(ot)&&(ot=ot[0]),ot){const st=Rt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,ot);try{const Vt=E.textures[St],ee=Vt.format,zt=Vt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);const ne=ce(Vt);if(ne.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=E.width-F&&V>=0&&V<=E.height-k&&O.readPixels(P,V,F,k,Mt.convert(ee),Mt.convert(zt),et)}finally{Rt.bindFramebuffer(O.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(E,P,V,F,k,et,mt,St=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=Qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(ot=ot[mt]),Array.isArray(ot)&&(ot=ot[0]),ot)if(P>=0&&P<=E.width-F&&V>=0&&V<=E.height-k){const st=Rt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,ot);const Vt=E.textures[St],ee=Vt.format,zt=Vt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);const ne=ce(Vt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,et.byteLength,O.STREAM_READ),O.readPixels(P,V,F,k,Mt.convert(ee),Mt.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(O.READ_FRAMEBUFFER,st);const _e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sf(O,_e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,et),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ae),O.deleteSync(_e),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,P=null,V=0){const F=Math.pow(2,-V),k=Math.floor(E.image.width*F),et=Math.floor(E.image.height*F),mt=P!==null?P.x:0,St=P!==null?P.y:0;jt.setTexture2D(E,0),Rt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,mt,St,k,et),Rt.unbindTexture()},this.copyTextureToTexture=function(E,P,V=null,F=null,k=0,et=0){let mt,St,ot,st,Vt,ee,zt,ne,ae;const _e=E.isCompressedTexture?E.mipmaps[et]:E.image;if(V!==null)mt=V.max.x-V.min.x,St=V.max.y-V.min.y,ot=V.isBox3?V.max.z-V.min.z:1,st=V.min.x,Vt=V.min.y,ee=V.isBox3?V.min.z:0;else{const Te=Math.pow(2,-k);mt=Math.floor(E.width*Te),St=Math.floor(E.height*Te),E.isDataArrayTexture?ot=_e.depth:E.isData3DTexture?ot=Math.floor(_e.depth*Te):ot=1,st=0,Vt=0,ee=0}F!==null?(zt=F.x,ne=F.y,ae=F.z):(zt=0,ne=0,ae=0);const Ce=Mt.convert(P.format),Be=Mt.convert(P.type);let dt;P.isData3DTexture?(jt.setTexture3D(P,0),dt=O.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(jt.setTexture2DArray(P,0),dt=O.TEXTURE_2D_ARRAY):(jt.setTexture2D(P,0),dt=O.TEXTURE_2D),Rt.activeTexture(O.TEXTURE0),Rt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,P.flipY),Rt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Rt.pixelStorei(O.UNPACK_ALIGNMENT,P.unpackAlignment);const kt=Rt.getParameter(O.UNPACK_ROW_LENGTH),Zt=Rt.getParameter(O.UNPACK_IMAGE_HEIGHT),ve=Rt.getParameter(O.UNPACK_SKIP_PIXELS),Ne=Rt.getParameter(O.UNPACK_SKIP_ROWS),Ge=Rt.getParameter(O.UNPACK_SKIP_IMAGES);Rt.pixelStorei(O.UNPACK_ROW_LENGTH,_e.width),Rt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e.height),Rt.pixelStorei(O.UNPACK_SKIP_PIXELS,st),Rt.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),Rt.pixelStorei(O.UNPACK_SKIP_IMAGES,ee);const sn=E.isDataArrayTexture||E.isData3DTexture,_n=P.isDataArrayTexture||P.isData3DTexture;if(E.isDepthTexture){const Te=Qt.get(E),rn=Qt.get(P),An=Qt.get(Te.__renderTarget),He=Qt.get(rn.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,An.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let je=0;je<ot;je++)sn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.get(E).__webglTexture,k,ee+je),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.get(P).__webglTexture,et,ae+je)),O.blitFramebuffer(st,Vt,st+mt,Vt+St,zt,ne,zt+mt,ne+St,O.DEPTH_BUFFER_BIT,O.NEAREST);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Qt.has(E)){const Te=Qt.get(E),rn=Qt.get(P);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,B),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let An=0;An<ot;An++)sn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.__webglTexture,k,ee+An):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,k),_n?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,et,ae+An):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,et),k!==0?O.blitFramebuffer(st,Vt,st+mt,Vt+St,zt,ne,zt+mt,ne+St,O.COLOR_BUFFER_BIT,O.NEAREST):_n?O.copyTexSubImage3D(dt,et,zt,ne,ae+An,st,Vt,mt,St):O.copyTexSubImage2D(dt,et,zt,ne,st,Vt,mt,St);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _n?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(dt,et,zt,ne,ae,mt,St,ot,Ce,Be,_e.data):P.isCompressedArrayTexture?O.compressedTexSubImage3D(dt,et,zt,ne,ae,_e.width,_e.height,ot,Ce,_e.data):O.texSubImage3D(dt,et,zt,ne,ae,mt,St,ot,Ce,Be,_e):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,et,zt,ne,mt,St,Ce,Be,_e.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,et,zt,ne,_e.width,_e.height,Ce,_e.data):O.texSubImage2D(O.TEXTURE_2D,et,zt,ne,mt,St,Ce,Be,_e);Rt.pixelStorei(O.UNPACK_ROW_LENGTH,kt),Rt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Zt),Rt.pixelStorei(O.UNPACK_SKIP_PIXELS,ve),Rt.pixelStorei(O.UNPACK_SKIP_ROWS,Ne),Rt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ge),et===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&O.generateMipmap(dt),Rt.unbindTexture()},this.initRenderTarget=function(E){Qt.get(E).__webglFramebuffer===void 0&&jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?jt.setTextureCube(E,0):E.isData3DTexture?jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?jt.setTexture2DArray(E,0):jt.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){Z=0,H=0,Q=null,Rt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}function kx(i,t,e){const n=[];for(const s of i.tracks){let r=12;for(let a=1;a<s.length;a++){const[c,o]=s[a-1],[l,h]=s[a],f=l-c,u=h-o,d=Math.hypot(f,u);if(!d)continue;const p=Math.atan2(f,u);for(const x of[-.5,.5]){const m=c+f/2+u/d*x,g=o+u/2-f/d*x;t(m,.033,g,.174,.022,d+.04,2631466,p),t(m,.048,g,.075,.011,d+.04,11318458,p)}for(t(c+f/2,5.95,o+u/2,.037,.04,d,2631979,p);r<d;r+=34){const x=c+f*r/d,m=o+u*r/d;if(n.some(([M,S])=>Math.hypot(x-M,m-S)<20))continue;n.push([x,m]);const g=[];for(const M of[-1,1]){let T=M*8+(f>0?1.7:-1.7),y=x+u/d*T,_=m-f/d*T;if(e)for(let b=0;b<24;b++){const C=e({x:y,z:_});if(C.d>=C.width/2+.5)break;T+=M*.75,y=x+u/d*T,_=m-f/d*T}if(g.push(T),e){const b=e({x:y,z:_});if(b.d<b.width/2+.5)continue}t(y,3.32,_,.16,6.65,.16,4674391,p),t(y,.71,_,.3,1.42,.3,3753547,p)}const v=(g[0]+g[1])/2;t(x+u/d*v,6.03,m-f/d*v,g[1]-g[0]+.6,.035,.04,2697770,p)}r-=d}}}function Gx(i,t){const[e,n]=t.reduce(([p,x],[m,g])=>[p+m/t.length,x+g/t.length],[0,0]),s=new tn;s.position.set(e,0,n),s.rotation.y=-.23,i.add(s);const r=10766636,a=16177313,c=3162442;function o(p,x,m,g,v,M=8){const S=new he(new Un(g,m,x,M),new $e({color:v}));S.position.y=p+x/2,S.rotation.y=Math.PI/M,S.castShadow=!0,s.add(S)}o(0,2,5.3,5.3,7955027),o(2,12,5,4.2,r),o(14,1,4.2,5.2,a),o(15,3,5.2,5.2,r),o(18,1,5.45,3.7,c),o(19,3,3.65,3.65,r),o(22,2.4,4,2,c),o(24.4,1.6,2,0,c),o(25,2,.07,.07,c);for(const p of[2,6,10,14,15,17.8,21.8])o(p,.22,p>18?3.9:p>=15?5.4:5.35-p*.063,p>18?3.9:p>=15?5.4:5.35-p*.063,a);const l=document.createElement("canvas");l.width=l.height=256;const h=l.getContext("2d");h.fillStyle="#ffedcd",h.fillRect(0,0,256,256),h.translate(128,128),h.fillStyle="#292928";for(let p=0;p<12;p++)h.fillRect(-5,-119,10,22),h.rotate(Math.PI/6);const f=new xi(l),u=h.getImageData(0,0,256,256);let d=-1;s.userData.tick=p=>{const x=Math.floor(p/60);d!==x&&(d=x,h.putImageData(u,0,0),h.save(),h.rotate(x*Math.PI/360),h.fillRect(-6,-76,12,86),h.restore(),h.save(),h.rotate(x*Math.PI/30),h.fillRect(-5,-96,10,108),h.restore(),f.needsUpdate=!0)},s.userData.tick(0),f.colorSpace=Ke;for(let p=0;p<4;p++){const x=new tn;x.rotation.y=p*Math.PI/2,s.add(x);const m=new he(new Kr(1.32,32),new $e({map:f}));m.position.set(0,20.44,3.42),x.add(m);for(const g of[4,8,12,16.5])for(const v of[-1,1]){const M=new he(new Ze(.61,1.74,.35),new $e({color:c}));M.position.set(v*.78,g,g>14?4.8:4.79-g*.061),x.add(M)}}}function Ci(i,t,e,n,s,r,a){const c=document.createElement("canvas");c.width=512,c.height=96;const o=c.getContext("2d");o.fillStyle="#233939",o.fillRect(0,0,512,96),o.strokeStyle="#e7cb8f",o.lineWidth=3,o.strokeRect(5,5,502,86),o.font="bold 54px Georgia",o.textAlign="center",o.fillStyle="#ffedc5",o.fillText(t,256,67,474);const l=new xi(c);l.colorSpace=Ke,l.anisotropy=8;const h=new he(new qn(a,.77),new $e({map:l}));h.position.set(e,s,n),h.rotation.y=r,i.add(h)}function Hx(i,t){const e=new tn;i.add(e),e.position.set(-75,t,97);function n(s,r,a,c,o){const l=new he(new Un(c,a,r,16),new $e({color:o}));l.castShadow=!0,l.position.y=s+r/2,e.add(l)}n(-t,t+1,2.52,2.52,16770748);for(let s=1;s<=6;s++){n(-t+s*t/6,.27,2.95,2.95,16774105);for(let r=0;r<10;r++){const a=r*Math.PI/5,c=new he(new Ze(.91,1.98,.1),new $e({color:4278357}));c.position.set(2.49*Math.sin(a),-t+(s-.48)*t/6,2.49*Math.cos(a)),c.rotation.y=a,e.add(c)}}n(.8,.54,3.06,3.14,16774879),n(1.34,2,2.98,2.6,4215387),n(3.34,1.65,2.6,1.4,4215387),n(4.99,.64,1.4,.36,4215387),n(5.63,2,.14,.02,12950345)}function Vx(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#484443",t.fillRect(0,0,512,512);for(let n=0;n<32;n++)for(let s=-1;s<16;s++){const r=105+Math.floor(24*Math.sin(n*53+s*19));t.fillStyle="rgb("+r+","+(r-1)+","+(r-2)+")",t.beginPath(),t.roundRect(s*32+n%2*16,n*16,31,15,2),t.fill()}const e=new xi(i);return e.colorSpace=Ke,e.wrapS=e.wrapT=Nr,e.anisotropy=8,new $e({map:e})}function Wx(i,t,e,n){const{x:s,z:r,r:a,w:c,name:o,kind:l}=e,h=Math.cos(a),f=Math.sin(a),u=l==="food",d=l==="hall"||l==="rail",p=l==="factory",x=u?o==="McDonald’s"?16763136:12010289:p?9840435:d?16377537:l==="feride"?14860144:3691890,m=u?3.35:Math.min(n,d?9:6.4);function g(v,M,S,T,y,_,b){t(s+h*v+f*S,M,r-f*v+h*S,T,y,_,b,a)}g(0,m/2,.27,c,m,.34,2180695);for(let v=-2;v<=2;v++)g(v*c/5,m*.47,.49,c*.18,m*.83,.14,6787483),g(v*c/5,m*.44,.57,.07,m*.87,.08,12044749);if(g(0,m-.24,.67,c+.3,.45,1.05,x),u)for(let v=0;v<11;v++)g((v-5)*c/11,2.77,.91,c/11,.24,.89,v%2?16772548:x);else if(d){for(const v of[-.46,-.31,.31,.46])g(v*c,m/2,.88,.58,m,.58,x),g(v*c,m-.85,.88,.82,.4,.82,x);for(let v=0;v<6;v++)g(0,m+.17+v*.33,.56,c*(1-v*.15),.34,1,x)}else if(p)for(let v=0;v<2;v++)g(v*3-2,n+3,-4,1.45,7,1.45,10899505),g(v*3-2,n+5.8,-4,1.5,.68,1.5,15982018);Ci(i,o,s+f*1.25,r+h*1.25,m+.05,a,c)}const Xx=new Un(.28,.5,1,13),Pl=new Qr(.5);function qx(i,t,e,n,s,r){for(const[a,c,o,l,h]of s){if(!r(a,c))continue;const f=(d,p,x,m,g,v,M=16775647)=>n(a+d*Math.cos(o)+p*Math.sin(o),x,c-d*Math.sin(o)+p*Math.cos(o),m,g,v,M,o);f(0,0,-.17,l+2,.04,h+2,5280850),f(0,0,-.11,l,.04,.16);const u=Math.min(l*.38,7);for(const d of[-1,1]){f(d*l/2,0,-.11,.16,.04,h),f(0,d*h/2,-.11,l,.04,.17),f(0,d*h*.36,-.11,l*.55,.04,.18);for(const p of[-1,1])f(p*l*.275,d*h*.43,-.11,.18,.04,h*.14),f(p*u/2,d*h/2,1.1,.12,2.2,.12);f(0,d*h/2,2.2,u,.12,.12);for(let p=-2;p<=2;p++){const x=a+d*(l/2+2)*Math.cos(o)+p*2*Math.sin(o),m=c-d*(l/2+2)*Math.sin(o)+p*2*Math.cos(o);t.clearance(x,m)>2&&t.yard(x,m)>2&&!t.blocked(x,m)&&n(x,.36,m,.87,.72,1.97,p%2?2652581:15318069,o)}}}if(r(3017,-2308))for(let a=0;a<9;a++){const c=a*2.4;n(3017+Math.sin(c)*a*8,6,-2308+Math.cos(c)*a*6,151-a*6,43-a*2,132-a*4,a%2?16118503:14276816,c,Xx)}if(r(985,145)){for(let a=0;a<170;a++){const c=885+a*79%215,o=50+a*43%174;t.water(c,o)||Math.hypot(c-985,o-145)<15||(n(c,2,o,.45,4,.45,7361080),n(c,5,o,6,6+a%4,6,a%2?5273908:7508802,a,Pl))}Ci(i,"ОСТРІВ КЕМПА",985,145,e(985,145)+2,Math.PI,12)}for(const[a,c,o]of[[1367,-382,"М. Коцюбинський"],[1892,-840,"М. Коцюбинський"],[-937,208,"М. Пирогов"],[463,114,"Т. Шевченко"],[-3621,28,"МіГ-15"]]){if(!r(a,c))continue;const l=a===-3621,h=4609099;if(n(a,.32,c,4.6,.64,4.6,7632249),n(a,1.55,c,2.35,2.5,2.35,8218723),Ci(i,o,a,c+1.2,e(a,c)+1.55,0,2.3),l){const f=new tn;f.position.set(a,e(a,c)+4.8,c),f.rotation.set(.28,.92,-.13,"YXZ"),i.add(f);const u=(d,p,x,m,g,v=0)=>{const M=new he(d,new $e({color:p,flatShading:!0}));return M.position.set(x,m,g),M.rotation.y=v,M.castShadow=!0,f.add(M),M};n(a,3.32,c,1.15,1.95,1.15,9674663),u(new Un(.56,1,7.8,14).rotateX(Math.PI/2),11715280,0,0,.7),u(new Un(1,.69,2.1,14).rotateX(Math.PI/2),14476778,0,0,-4.25),u(new Kr(.55,16).rotateY(Math.PI),2504261,0,0,-5.31),u(new Ys(1,12,8),2506581,0,.78,-1.98).scale.set(.64,.74,1.64);for(const d of[-1,1]){const p=new Gs;p.moveTo(0,-2),p.lineTo(5.5*d,1.5),p.lineTo(5.5*d,2.7),p.lineTo(0,1),p.closePath(),u(new jo(p,{depth:.23,bevelEnabled:!1}).rotateX(Math.PI/2),14279147,0,.13,0),u(new Ze(2.7,.16,1.25),11846866,1.19*d,1.39,4.2,-d*.44);for(const[x,m]of[[1.94,1340093],[1.68,16764704]])u(new Ze(.04,.25,1.01),m,.115*d,x,4.4)}u(new Ze(.21,2.66,1.53).rotateX(.37),13292506,0,1.1,4.14)}else n(a,3.89,c,1.35,2.32,.93,h),n(a,4.65,c,2,.61,1,h),n(a,5.63,c,1.1,1.35,1.14,h,0,Pl),n(a,5.57,c+.55,.18,.27,.25,h)}if(r(-1002,44))for(let a=-3;a<=3;a++){const c=-1002+a*7,o=50-a*4;t.clearance(c,o)<3||t.yard(c,o)<3||t.rails(c,o)<4||t.blocked(c,o)||(n(c,.28,o,3.8,.55,.72,8411449,.55),n(c,.76,o+.33,3.8,.5,.13,10581844,.55))}}function Yx(i,t){const e=new Ze,n=[0,1].map(o=>{const l=new tn;i.add(l);const h=(f,u,d,p,x,m=0)=>{const g=new he(e,new $e({color:x}));g.position.set(0,f,m),g.scale.set(u,d,p),l.add(g)};h(.36,5,1.5,21,o?2321568:10825778),h(1.3,5.25,.42,21,16776414),h(2.4,4.3,2,16,16250346),h(2.67,4.36,1,16.1,2510954);for(let f=-7;f<=7;f+=2)h(2.67,4.42,1.1,.18,16777215,f);return h(3.55,5,.25,18,16643278),h(4.4,3,1.5,4,16775132,5),h(4.6,3.1,.65,4.1,3231846,5),h(5.2,3.6,.24,5,2321568,5),h(5,.18,4,.18,3683381),l}),s=new Bs(new Un(.08,.35,1,6),new hn({vertexColors:!1}),51);s.frustumCulled=!1,i.add(s);const r=new Qe,a=new re;let c=0;return o=>{c+=o;for(const[l,h]of n.entries()){const f=c*.032+l*Math.PI;h.position.set(846+18*Math.cos(f),Us+.1*Math.sin(c*2),194+153*Math.sin(f)),h.rotation.y=Math.atan2(-18*Math.sin(f),153*Math.cos(f)),h.visible=Math.hypot(t.x-h.position.x,t.z-h.position.z)<550}if(s.visible=Math.hypot(t.x-1140,t.z-130)<580,!!s.visible){for(let l=-25;l<=25;l++){const h=2+(.53+.47*Math.sin(c*1.85+l*.42))*(9+25*Math.exp(-l*l/30));r.position.set(1142+l*.58,Us+h/2,132+l*1.53),r.scale.set(1,h,1),r.updateMatrix(),s.setMatrixAt(l+25,r.matrix),s.setColorAt(l+25,a.setHSL((.54+.14*Math.sin(l*.27+c)+.07*c)%1,.74,.72))}s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}}const Zx=[{key:"-1005.06,51.27,-1017.62,52.5,-1019.05,37.91",kind:"food",name:"Подільські млинці",x:-1012.14,z:27.5,r:-3.0447,w:6,edge:11},{key:"-670.69,-51.8,-656.09,-51.97,-656.19,-59.97",kind:"food",name:"Гриль-бар · Ганок",x:-659.99,z:-51.92,r:.0116,w:6,edge:0},{key:"-4144.61,654.02,-4138.3,655.59,-4138.73,657.3",kind:"food",name:"Спорт паб",x:-4167.82,z:747.06,r:-1.8152,w:6,edge:5},{key:"-999,51.66,-966.39,100.83,-1010.55,126.68",kind:"food",name:"Пивні традиції",x:-1024.65,z:67.46,r:-2.5895,w:6,edge:7},{key:"-489.9,35.16,-463.28,42.21,-463.91,44.57",kind:"food",name:"Хотдог · Супутник",x:-469.61,z:40.53,r:2.8827,w:6,edge:0},{key:"155.75,164.8,157.4,168.32,162.8,166.4",kind:"food",name:"Солодка мрія",x:170.71,z:214.64,r:-1.1083,w:6,edge:5},{key:"73.86,185.3,75.51,180.43,77.04,178.64",kind:"food",name:"McDonald’s",x:65.16,z:169.49,r:2.8494,w:6,edge:8},{key:"-1118.48,427.59,-1116.54,425.46,-1108.92,421.4",kind:"feride",name:"FERIDE PLAZA",x:-1103.87,z:417.15,r:-2.4424,w:13,edge:2},{key:"-1450.95,206.06,-1449.64,219.32,-1448.76,228.25",kind:"book",name:"Книжка",x:-1437.68,z:232.84,r:.0777,w:13,edge:3},{key:"-4204.14,886.58,-4172.34,765.06,-4153.5,770.43",kind:"mall",name:"Магігранд",x:-4199.7,z:869.63,r:-1.8267,w:13,edge:0},{key:"1616.06,-1595.15,1617.42,-1570.43,1557.59,-1567.17",kind:"hall",name:"Палац мистецтв · Зоря",x:1609.47,z:-1594.79,r:-3.0875,w:13,edge:3},{key:"1677.2,-702.61,1669.83,-702.17,1670.04,-698.59",kind:"hall",name:"РАЦС",x:1677.59,z:-696.02,r:1.63,w:13,edge:12},{key:"2941.84,-564.15,2934.66,-567.82,2934.22,-568.04",kind:"rail",name:"ВІННИЦЯ",x:2946.43,z:-609.4,r:-2.0484,w:13,edge:9},{key:"966.99,-369.02,944.57,-329.87,938.4,-332.41",kind:"station",name:"Центральний автовокзал",x:941.72,z:-338.11,r:-2.0984,w:13,edge:2},{key:"-4842.89,-362.92,-4844.35,-360,-4848.38,-352.01",kind:"station",name:"Західний автовокзал",x:-4823.44,z:-354.92,r:2.6312,w:13,edge:15},{key:"4742.3,-1135.45,4759.45,-1142.89,4751.59,-1160.65",kind:"station",name:"Східний автовокзал",x:4741.76,z:-1156.05,r:-2.7036,w:13,edge:2},{key:"1186.63,358.51,1184.77,351.53,1215.13,344.83",kind:"factory",name:"ROSHEN",x:1216.08,z:348.7,r:1.8123,w:7.4,edge:2},{key:"2051.23,-2936.06,2019.84,-2936.06,2019.84,-2933.46",kind:"factory",name:"ROSHEN",x:1984.05,z:-2975.38,r:3.1416,w:13,edge:11},{key:"2096.81,-3154.34,2118.18,-3154.54,2118.25,-3147.45",kind:"factory",name:"ROSHEN",x:2118.21,z:-3151.09,r:1.5807,w:6.7,edge:1},{key:"2020.62,3093.9,2050.78,3149.2,2097.25,3124.09",kind:"mall",name:"OLD TOWN",x:2029.85,z:3088.91,r:-2.6461,w:13,edge:3},{key:"-3201.71,3302.42,-3197.41,3290,-3240.37,3275.89",kind:"mall",name:"Artfox Shopping Center",x:-3205.72,z:3287.27,r:-.3173,w:13,edge:1},{key:"-1066.13,91.83,-1058.76,87.08,-1043.65,77.33",kind:"mall",name:"Вінницький універмаг",x:-1053.21,z:83.5,r:-2.5686,w:13,edge:1},{key:"-23.96,-9.04,-23.33,-11.84,-24.74,-12.23",kind:"mall",name:"Магіцентр · Sky Park",x:.27,z:40.65,r:-.2203,w:13,edge:20},{key:"95.12,25.25,116.54,29.99,133.73,40.38",kind:"mall",name:"Скайпарк",x:138.21,z:122.9,r:.341,w:8.4,edge:9},{key:"1396.91,-499.13,1400.59,-501.56,1404.89,-495.13",kind:"mall",name:"ТЦ ПетроЦентр",x:1423.49,z:-489.84,r:-2.5553,w:13,edge:3},{key:"-3158.73,692.05,-3156.08,726.51,-3143.19,725.54",kind:"mall",name:"Мегамолл",x:-3173.82,z:676.88,r:-1.4937,w:13,edge:37},{key:"-3033.87,755.21,-3029.86,809.32,-3078.51,812.88",kind:"mall",name:"Торговий центр",x:-3082.4,z:760.32,r:-1.4969,w:13,edge:2},{key:"-4267.59,801.87,-4244.35,807.91,-4253.65,843.31",kind:"mall",name:"ТРЦ Small",x:-4247.48,z:819.81,r:1.3139,w:13,edge:1},{key:"-322.32,-55.43,-310.02,-52.63,-296.86,-49.64",kind:"mall",name:"Інтер Шик",x:-278.52,z:-37.88,r:1.3853,w:10,edge:6},{key:"-1293.92,601.65,-1301.89,592.24,-1297.2,588.31",kind:"mall",name:"ТЦ Бастілія",x:-1288.52,z:593.94,r:-2.4469,w:5.4,edge:3},{key:"-3421.52,-27.58,-3330.45,-27.01,-3330.49,-20.65",kind:"mall",name:"Пассаж",x:-3444.07,z:-29.51,r:3.1358,w:6.5,edge:25},{key:"-5286.23,614.39,-5244.86,625.57,-5235.26,621.62",kind:"mall",name:'ТЦ "Вишенька"',x:-5229.01,z:644.55,r:-.7842,w:5.3,edge:20},{key:"2828.01,-1814.51,2832.16,-1815.47,2837.04,-1816.61",kind:"mall",name:"Віват",x:2823.56,z:-1789.55,r:-1.3404,w:13,edge:5},{key:"1982.27,-558.9,1983.21,-544.12,1984.69,-520.72",kind:"mall",name:"4 Сезона",x:1990.61,z:-521.09,r:-3.0794,w:11.7,edge:2},{key:"2018.63,-673.72,2019.47,-658.63,2025.28,-658.95",kind:"mall",name:"ТЦ Жовтень",x:2044.71,z:-636.64,r:1.6255,w:5.3,edge:10},{key:"2661.01,-738.61,2665.16,-738.36,2670.53,-738.03",kind:"mall",name:"ТЦ Квартал",x:2615.84,z:-672.18,r:-1.616,w:13,edge:18},{key:"-1573.31,1008.07,-1576.03,1005.46,-1578.89,1002.56",kind:"mall",name:"Омега",x:-1577.39,z:1004.08,r:-.7923,w:3.7,edge:1},{key:"-5431.56,658.28,-5398.29,668.01,-5357.19,680.02",kind:"mall",name:"ТЦ Plaza Park",x:-5365.22,z:677.67,r:2.8573,w:13,edge:1},{key:"2271.47,-564.26,2271.1,-569.3,2258.63,-569",kind:"mall",name:"ТЦ Алі-Баба",x:2252.75,z:-556.43,r:-1.5281,w:13,edge:3},{key:"-1398.28,1023.28,-1392.24,1025.45,-1368.47,1001",kind:"mall",name:"Подольський Край",x:-1363.07,z:1004.79,r:2.5294,w:13,edge:2},{key:"2636.79,-583.34,2636.15,-559.91,2616.76,-560.45",kind:"mall",name:'ТЦ "Арена"',x:2612.95,z:-581.17,r:-1.3743,w:4,edge:5},{key:"-1411.91,693.77,-1410.64,689.73,-1407.27,684.96",kind:"mall",name:"ТРЦ Анастасія",x:-1369.32,z:700.47,r:.7141,w:13,edge:21},{key:"-2572.66,1689.29,-2570.13,1691.2,-2569.43,1690.27",kind:"mall",name:"АТОМ",x:-2563.68,z:1694.58,r:2.4984,w:13,edge:2},{key:"-1418.99,1588.41,-1415.51,1590.76,-1411.64,1592.32",kind:"mall",name:"Поділля City",x:-1392.9,z:1588.77,r:.0729,w:13,edge:5},{key:"-1334.86,615.65,-1315.66,638.03,-1313.709,636.376",kind:"mall",name:"Торговий центр",x:-1321.12,z:631.67,r:2.2799,w:13,edge:0},{key:"-1573.14,823.68,-1560.32,812.44,-1548.87,825.35",kind:"mall",name:"ТЦ Ізумруд",x:-1573.43,z:827.17,r:-1.6529,w:6.8,edge:4},{key:"303.86,45.83,310.28,66.39,282.36,75.03",kind:"mall",name:'ТЦ "Хмара"',x:293.86,z:71.47,r:.3001,w:13,edge:1},{key:"-308.84,-194.7,-301.69,-227,-310.04,-228.83",kind:"mall",name:'ТЦ "Караван"',x:-315.87,z:-196.24,r:-.2154,w:13,edge:4},{key:"-3250.64,2978.69,-3223.72,2995.16,-3219.46,2996.86",kind:"mall",name:"ТЦ Barbara",x:-3235.52,z:3025,r:-.5512,w:13,edge:11},{key:"2819.57,-638.57,2824.57,-672.16,2827.99,-696.75",kind:"mall",name:"Smile City",x:2821.24,z:-649.79,r:-1.7186,w:13,edge:0},{key:"2020.62,3093.9,2050.78,3149.2,2097.25,3124.09",kind:"mall",name:"Торговий центр",x:2048.9,z:3078.61,r:-2.6461,w:13,edge:3}],Jx=[[-2716,313,.0305,16,28,43258585],[-2817,-13,-1.5921,12,28,46256005],[-3918,719,-.0222,34,42,46954078],[-3408,810,.0065,56,103,48285155],[-3796,1227,3.1408,16,36,67026475],[-782,-143,-.0428,12,21,68742044],[-4048,728,.9808,28,49,69974647],[-4529,275,2.8863,57,81,70107827],[-4737,396,-.2582,13,29,70219413],[-1624,1302,-2.5464,59,93,96566335],[601,-763,-1.0515,15,39,118901415],[2557,-1181,-.0321,72,111,132528338],[828,-1150,-1.0227,40,81,150733416],[384,-1300,2.0846,22,37,157933998],[-1161,2486,-.9433,62,95,236635814],[197,1476,-1.9037,15,30,236694841],[128,1570,2.031,30,51,236694843],[-1040,2426,-1.4958,21,41,236708370],[42,-838,.3649,21,45,298772735],[-3362,1489,1.553,19,28,309395115],[-1064,931,.616,19,31,317379011],[906,-943,.5178,15,28,318929167],[494,-1236,-1.2766,17,25,366080224],[-2466,992,-3.0163,13,21,378621447],[1784,-838,-1.5445,20,47,392274752],[1369,-124,1.4832,21,25,435644760],[-4668,1067,-.214,22,40,454867004],[5021,-1232,-2.0903,25,47,493404965],[4799,-1450,1.0411,20,35,493404974],[669,-1295,-1.5464,19,46,504153040],[-3385,2887,-.5597,20,32,508472634],[-7037,5081,-2.9116,59,100,514703257],[1621,-1188,-1.4847,20,40,531254985],[-1557,1826,2.2544,11,25,534535576],[-4371,362,-1.8304,29,46,537442155],[-4325,520,2.9154,22,43,537442252],[1644,-16,-1.5864,13,25,539239378],[-2326,90,1.6255,17,30,546266522],[-2220,-112,-.1523,65,106,548340950],[3705,-233,.9073,12,21,560090830],[2471,-1120,1.6449,16,35,562995789],[2436,-1117,1.6449,16,35,562995790],[2045,6724,-1.3498,50,89,588587202],[3912,-271,-1.6267,16,27,675462567],[-5015,-7,-1.8648,47,71,685422383],[-3264,1518,.0088,15,29,752932685],[-3555,1507,-.0185,15,39,754195074],[-4188,183,2.8345,37,51,807856365],[-4149,195,2.8686,35,52,807856366],[-3909,824,-1.6989,14,32,813703611],[-3857,776,1.5635,27,54,813703612],[-3519,583,-1.5862,15,50,816109221],[3729,1059,1.337,18,33,821083111],[1821,-1418,1.606,14,28,831182984],[2153,-1078,.0602,17,30,832039440],[2413,-1636,1.6127,18,31,832045318],[1641,-834,-3.114,10,28,832049412],[-6129,2575,-2.337,11,21,844584265],[1437,913,-1.5454,19,30,871159673],[2786,-4255,-2.8127,71,111,895807801],[292,-1418,.4953,22,38,896443441],[-1938,2195,.7169,43,50,928231833],[6589,2796,2.6447,58,93,928302718],[334,-3726,-.0449,13,27,949903577],[-1441,7126,.7253,20,41,1075277449],[-1934,2050,-.8535,19,41,1086075723],[-1895,2011,.6772,12,24,1086075724],[5381,-1839,1.3386,28,60,1090548355],[1553,-1154,-2.978,39,52,1150876673],[3164,-282,1.0805,31,52,1153267363],[3342,-2,1.4537,25,61,1153280342],[3809,147,1.4827,16,28,1160931231],[-612,-184,1.4843,20,39,1182175178],[3753,2180,1.5278,23,41,1182175181],[-1884,738,-3.0766,31,62,1182175185],[-4086,1502,-.0075,23,41,1182175187],[-3832,382,1.5689,50,113,1182175190],[-5229,335,2.8903,51,85,1182175192],[-5863,1946,-1.8488,24,43,1182175193],[2588,668,1.016,24,35,1184427355],[2368,-1126,-3.1345,13,19,1189969333],[-3295,-232,-2.6329,10,23,1204101651],[-3728,611,-3.129,19,43,1204365656],[5171,-5962,1.2058,64,80,1208746145],[1749,53,1.3177,14,29,1212502674],[4486,-193,2.9633,11,22,1212684129],[1082,-246,-1.9306,12,24,1213265895],[1200,-321,2.1329,13,31,1213265897],[172,-2957,3.1359,34,58,1255234504],[-3707,423,-.0122,18,32,1256611881],[3940,-3243,1.7113,23,42,1262948335],[-976,-1431,-1.7006,14,33,1289835995],[-317,1021,2.6783,19,48,1292947803],[4577,-746,1.748,17,32,1365961515],[224,-1987,-1.0879,11,24,1366554300],[344,-2057,1.9567,17,54,1366554301],[267,-1700,-1.0497,14,25,1366554302],[-5055,2663,2.3822,63,100,1370715546],[2497,-1625,-1.5267,23,40,1372374919],[-5578,1983,2.9819,23,32,1376455407],[1867,-292,.0486,23,35,1382958594],[-2091,1284,-1.5071,10,26,1389256470],[-847,-2963,3.0339,15,26,1435057742],[-1673,-2607,-.0312,14,31,1435057743],[-2259,-640,-.496,22,54,1448355286],[2687,-499,-.3805,12,25,1489922332],[5404,5894,1.2292,35,44,1493669020],[-7586,-2850,.4548,20,39,1499828780],[-2940,2003,1.2395,20,43,1501361981],[6471,1527,1.173,17,29,1501825579],[113,-8038,1.3413,15,26,1512638171],[732,-1053,2.1085,17,34,1518058344],[-2439,2075,2.3065,17,23,1526810016],[-1119,1676,-2.4,13,24,1527896188],[-5570,-2171,1.5662,63,87,1564661817],[-2152,-948,1.1401,14,31,1582025504]],Ll={fronts:Zx,fields:Jx};function Kx(i){const t=new tn;i.add(t);const e=new Ze;function n(x,m,g,v,M,S,T){const y=new he(e,new hn({color:T}));return y.position.set(x,m,g),y.scale.set(v,M,S),t.add(y),y}const s=1515819;n(0,-.52,-.72,2.4,.36,.32,s);const r=n(.23,-.52,-1.62,1.96,.14,1.05,15707921);n(0,-.35,-.65,2.5,.025,.12,3490642);for(const x of[-1,1])n(x*.91,0,-.91,.068,1.6,.12,s).rotation.z=x*.19;const a=new tn;t.add(a),a.position.set(-.04,-.31,-.49);const c=new he(new jr(.144,.014,10,40),new hn({color:725530}));a.add(c);const o=new he(e,new hn({color:4279380}));o.scale.set(.28,.023,.02),a.add(o);const l=new he(e,new hn({color:s}));l.scale.set(.09,.07,.036),a.add(l);const h=document.createElement("canvas");h.width=256,h.height=96;const f=h.getContext("2d"),u=new xi(h);u.colorSpace=Ke;const d=new he(new qn(.2,.075),new hn({map:u}));d.position.set(-.055,-.294,-.669),t.add(d);let p=-1;return(x,m,g,v)=>{if(r.material.color.setHex(v),t.visible=x,!x)return;a.rotation.z+=(-g*.8-a.rotation.z)*.26;const M=Math.round(Math.abs(m)*3.6);M!==p&&(p=M,f.fillStyle="#101b28",f.fillRect(0,0,256,96),f.fillStyle="#ffcc25",f.fillRect(6,84,Math.min(244,M*2.5),6),f.font="bold 60px Arial",f.textAlign="right",f.fillStyle="#fff",f.fillText(String(M),148,68),f.font="bold 23px Arial",f.fillText("км/год",230,66),u.needsUpdate=!0)}}function $x(i,t,e,n){const s=new tn;i.add(s);const r=e.reduce((v,M)=>v+M[0],0)/e.length,a=e.reduce((v,M)=>v+M[1],0)/e.length,c=t.near({x:r,z:a});s.position.set(r,n,a),s.rotation.y=Math.atan2(c.x-r,c.z-a);const o=Math.max(...e.map(([v,M])=>Math.hypot(v-r,M-a)));s.scale.setScalar(Math.min(1.13,Math.max(.83,o/1.94)));const l=4335141,h=6962469,f=13804882,u=new Ze;function d(v,M,S,T,y,_,b){const C=new he(u,new $e({color:b}));C.scale.set(T,y,_),C.position.set(v,M,S),C.castShadow=!0,s.add(C)}d(0,1.34,0,2.95,3.04,2.36,f),d(0,1.35,1.18,2.66,2.83,.12,l);for(const v of[.12,.76,2.87])d(0,v,0,3.08,v===2.87?.49:.26,2.49,l);for(const v of[-1,0,1])if(d(v*.86,1.4,1.27,.81,2.42,.09,h),d(v*.86,1.43,1.32,.69,2.24,.04,v===0?7574694:11258068),d(v*.86,.74,1.35,.8,.075,.04,h),v!==0)for(let M=0;M<4;M++)for(let S=0;S<3;S++){const T=v*.86+(S-1)*.21,y=.49+M*.48;d(T,y,1.36,.196,.32,.022,[14443075,15516518,4555689,4355685,15855069][(M*2+S+v+1)%5]),d(T,y+.094,1.38,.16,.045,.02,16774879)}d(-.29,1.26,1.39,.045,.38,.085,f);const p=document.createElement("canvas");p.width=768,p.height=180;const x=p.getContext("2d");x.beginPath(),x.moveTo(6,174),x.lineTo(6,43),x.lineTo(133,43),x.quadraticCurveTo(384,-27,635,43),x.lineTo(762,43),x.lineTo(762,174),x.closePath(),x.fillStyle="#fffbef",x.fill(),x.strokeStyle="#381f21",x.lineWidth=7,x.stroke(),x.fillStyle="#351d20",x.textAlign="center",x.font="bold 141px Georgia",x.fillText("ПРЕСА",384,151);const m=new xi(p);m.colorSpace=Ke;const g=new he(new qn(2.84,.74),new hn({map:m,alphaTest:.5}));g.position.set(0,2.99,1.36),s.add(g)}function Qx(i,t,e,n){const{x:s,z:r,yaw:a,full:c}=t,o=Math.PI/2-a,l=(d,p,x,m,g,v,M)=>n(s+d*Math.cos(o)+p*Math.sin(o),x,r-d*Math.sin(o)+p*Math.cos(o),m,g,v,M,o),h=1595531,f=3228240;if(c){l(0,0,2.86,5.1,.2,2.04,h),l(0,.72,1.35,4.6,2.42,.09,7379625),l(0,.64,1.42,4.58,.1,.07,16763715);for(const d of[-1,1])l(2.24*d,.68,1.4,.13,2.8,.14,f),l(1.25*d,.23,.26,.12,.52,.52,f);l(0,.21,.56,3.55,.14,.56,11169865),l(0,.46,.9,3.55,.4,.1,11959889)}else l(0,0,1.45,.14,2.9,.14,f);const u=c?-1.03:-.1;Ci(i,[...t.refs].join(" · "),s+u*Math.sin(o),r+u*Math.cos(o),e(s,r)+2.56,o+Math.PI,c?4.7:2.4)}function jx(i,t,e){const n=new Set,s=new Set;for(const r of[...i.transit?.routes??[],{kind:"trolleybus",path:Bl(t)}]){if(r.kind!=="trolleybus")continue;const a=r.path,c=a.map(([o,l],h)=>{const f=a[Math.max(0,h-1)],u=a[Math.min(a.length-1,h+1)],d=Math.atan2(u[0]-f[0],u[1]-f[1]),p=kl(t.near({x:o,z:l},Math.PI-d),0,!0);return[-.46,.46].map(x=>[o-Math.cos(d)*(p+x),l+Math.sin(d)*(p+x)])});for(let o=1;o<a.length;o++){const l=a[o-1]+"|"+a[o];if(!n.has(l)){n.add(l);for(const h of[0,1]){const[f,u]=c[o-1][h],[d,p]=c[o][h],x=Math.hypot(d-f,p-u);if(x<.05||x>300)continue;const m=Math.atan2(d-f,p-u);if(e((f+d)/2,5.99,(u+p)/2,.043,.043,x+.035,3488066,m),!h)for(let g=0;g<Math.ceil(x/36);g++){const v=(g+.5)/Math.ceil(x/36),M=f+(d-f)*v,S=u+(p-u)*v,T=Math.round(M/29)+":"+Math.round(S/29);if(!s.has(T))for(let y=3;y<9;y+=.6){const _=M-Math.cos(m)*y,b=S+Math.sin(m)*y;if(!(t.clearance(_,b)<.8||t.yard(_,b)<2.6||t.rails(_,b)<3||t.blocked(_,b))){s.add(T),e(_,3.18,b,.15,6.36,.15,4740449),e((_+M)/2,6.09,(b+S)/2,.085,.085,y+.4,4278610,m+Math.PI/2);break}}}}}}}}function t1(i,t,e,n,s){for(const[o,l,h,f,u]of[[1463,-1047,.115,68,108],[-1060,-335,-.243,61,98],[-4348,250,.14,67,105]]){let d=function(x,m,g,v,M=-.14,S=16775389){const[T,y]=p(x,m);s(T,M,y,g,v,S,h)};const p=(x,m)=>[o+x*Math.cos(h)+m*Math.sin(h),l-x*Math.sin(h)+m*Math.cos(h)];d(0,0,f+19,u+19,-.25,12283221);for(let x=0;x<10;x++)d(0,u*((x+.5)/10-.5),f,u/10+.04,-.2,x%2?6068563:6922587);d(0,0,f,.22);for(let x=0;x<32;x++){const m=x*Math.PI/16,[g,v]=p(Math.cos(m)*9,Math.sin(m)*9);s(g,-.13,v,.2,1.9,16777215,h-m)}for(const x of[-1,1]){d(x*f/2,0,.2,u),d(0,x*u/2,f,.2),d(0,x*(u/2-16),39,.2);for(const v of[-1,1]){d(v*19.5,x*(u/2-8),.2,16);const[M,S]=p(v*3.65,x*u/2);n(M,1.2,S,.14,2.4,.14,16777215,h)}const[m,g]=p(0,x*u/2);n(m,2.4,g,7.44,.14,.14,16777215,h);for(let v=0;v<6;v++)for(let M=-4;M<=4;M++){const[S,T]=p(x*(f/2+10+v),M*8);if(t.clearance(S,T)<2||t.yard(S,T)<3)continue;const y=.55+v*.48;n(S,y/2,T,1,y,7.94,9540504,h),n(S,y,T,.65,.36,7.6,(M+v)%4?3635117:16173133,h)}}}for(const[o,l,h,f,u]of[[-1002,44,90,54,.57],[-863,-47,62,54,0],[-10,174,70,69,-.12],[459,93,42,37,.1],[651,-8,45,36,0],[-377,-512,45,38,0]]){s(o,-.18,l,h,f,12825249,u);for(let d=-2;d<=2;d++)s(o+Math.cos(u)*d*7,-.16,l-Math.sin(u)*d*7,.45,f,14931391,u);for(const d of[-1,1])for(const p of[-1,1]){const x=o+d*h*.32,m=l+p*f*.32;t.clearance(x,m)<4||t.yard(x,m)<3||t.blocked(x,m)||(n(x,.29,m,3.2,.58,1.6,13024688,u),n(x,.76,m,2.9,.45,1.4,6522187,u))}}Ci(i,"УНІВЕРМАГ",-1020,75,e(-1020,75)+10,Math.PI+.57,15);const r=-863,a=-49,c=e(r,a);for(const o of[-1,1]){const l=new he(new jr(11,.73,8,48,Math.PI),new $e({color:16774620}));l.position.set(r,c+1.6,a+o*1.35),i.add(l);for(const h of[-1,1])n(r+h*11,1,a+o*1.35,1.8,2.6,1.8,14734525),t.obstacles.fixed.insert(r+h*11,a+o*1.35,1)}for(let o=1;o<12;o++){const l=o*Math.PI/12;n(r+11*Math.cos(l),1.6+11*Math.sin(l),a,.46,.46,2.8,16773079)}for(const o of[-1,1])n(r+14*o,8,a,.32,16,.32,15199721);Ci(i,"ЦЕНТРАЛЬНИЙ ПАРК",r,a+2.1,c+11.9,0,9)}function Ei(i){const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)}function e1(i,t,e,n){const s=new tn,r=new tn,a=new tn;i.add(s),s.add(a),t.add(r);const c=new Ze;r.name="rear-door";for(let M=1;M<=7;M++)o(r,0,.9+(M+7)%2*.119,M*.12-.04,.126,.12,.12,1448740);function o(M,S,T,y,_,b,C,A){const D=new he(c,new $e({color:A,roughness:.72}));return D.scale.set(_,b,C),D.position.set(S,T,y),M.add(D),D.castShadow=!0,D}const l=15114349,h=1485207,f=4729897,u=1648184;a.position.y=.87,o(a,0,.26,0,.47,.65,.31,h),o(a,0,.72,0,.32,.36,.32,l),o(a,0,.91,.01,.36,.13,.36,f),o(a,0,.77,.13,.36,.24,.14,f),o(a,0,.56,0,.45,.12,.38,16759842),o(a,-.12,.41,-.185,.105,.27,.055,16759842),o(a,0,.21,.205,.36,.44,.17,u),o(a,0,.14,.3,.28,.18,.05,4214903);const d=[-1,1].map(M=>{const S=new tn,T=new tn;return a.add(S),s.add(T),S.position.set(M*.29,.49,0),T.position.set(M*.116,.88,0),o(S,0,-.25,0,.15,.56,.18,h),o(S,0,-.58,0,.135,.15,.14,l),o(T,0,-.38,0,.185,.8,.21,u),o(T,0,-.81,-.045,.195,.14,.31,16183516),o(a,M*.075,.74,-.165,.038,.045,.02,u),{side:M,arm:S,leg:T}}),p=16758272,x=o(r,0,.74,.54,.11,.73,1.08,p);o(r,0,1.35,.54,.055,.5,1.04,3163989);const m=o(r,0,1.62,.54,.08,.075,1.1,p);for(const M of[.03,1.05])o(r,0,1.34,M,.08,.55,.055,u);o(r,0,.98,.89,.16,.065,.22,u);const g=new he(new tc(.21),new hn({color:16764708}));i.add(g);let v=0;return M=>{v+=M;const S=e.transfer,T=e.phase==="pickup"||e.phase==="offer",y=e.target,_=y.curb;if(g.visible=r.visible=s.visible=!1,!_||!T&&!S||Math.hypot(e.x-y.x,e.z-y.z)>145)return 0;const b=y.x-_.uz*2.7,C=y.z+_.ux*2.7;let A=b,D=C,I=Math.atan2(_.uz,_.ux),N=0,B=0,X=0,Z=0;if(!S)X=2.55+.28*Math.sin(v*5),g.visible=!0,g.position.set(A,n(A,D)+2.5+.09*Math.sin(v*3),D),g.rotation.y=v*2;else{const{elapsed:H,walk:Q,side:Y}=S;m.material.color.setHex(e.paint.color("taxi",p)),x.material.color.copy(m.material.color);const U=Q+1.6,q=T?H:U-H,it=Ei((q-Q+.12)/.5)*(1-Ei((q-Q-1.08)/.52));r.visible=it>.01,r.position.set(1.05*Y,0,.04),r.rotation.y=Y*it*1.12,Z=Y*Ei(H/.55)*Ei((U-H)/.55);const at=Ei(q/Q),G=Ei((q-Q-.4)/.7),lt=Y*(1.64-G*1.16),gt=1.02-.36*G,Lt=e.x+Math.cos(e.yaw)*lt-Math.sin(e.yaw)*gt-b,pt=e.z+Math.sin(e.yaw)*lt+Math.cos(e.yaw)*gt-C;if(A=b+Lt*at,D=C+pt*at,I=q<Q?Math.atan2(Lt,-pt)+(T?0:Math.PI):e.yaw-Y*Math.PI/2,B=Math.sin(q*9)*.54*Math.sin(Math.PI*at),N=Ei((q-Q-.2)/.66),G>=.99)return Z}s.visible=!0,s.position.set(A,n(A,D)+.06+.05*Math.abs(B)-N*.48,D),s.rotation.y=-I,a.rotation.x=-N*.54;for(const{side:H,arm:Q,leg:Y}of d)Y.rotation.x=B*H+N*.85,Q.rotation.x=-B*H+N*.85,Q.rotation.z=H*(H===1?X:.08);return Z}}function n1(i,t,e,n){const s=new Bs(new Ze,new $e({roughness:.72}),16e3);s.frustumCulled=!1,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=new Bs(new Ys(.5,8,6),new hn,900);r.frustumCulled=!1,i.add(r);const a=new Qe,c=new Qe,o=new Oe,l=new re,h=new Map;function f(v,M=!0){const{x:S,z:T,yaw:y}=v,_=Math.sin(y),b=-Math.cos(y);a.position.set(S,n(S,T)+.044,T),a.rotation.set(M?Math.atan((n(S+_,T+b)-n(S-_,T-b))/2):0,-y,M?Math.atan((n(S-b,T+_)-n(S+b,T-_))/2):0,"YXZ"),a.updateMatrix()}function u(v,M,S,T,y,_,b,C=0,A=s){A.count>=A.instanceMatrix.count||(c.position.set(v,M,S),c.scale.set(T,y,_),c.rotation.x=C,c.updateMatrix(),o.multiplyMatrices(a.matrix,c.matrix),A.setMatrixAt(A.count,o),A.setColorAt(A.count++,l.setHex(b)))}const d=1976626,p=2376021,x=16774109;function m(v,M,S){f(v,!1);const T=S?Math.sin(e.time*7+M)*.55:0,y=[9780283,2582657,4290130,13203756,7818370,15582848][Math.abs(Math.floor(M))%6];u(0,1.08,0,.45,.65,.29,y),u(0,1.59,0,.29,.34,.28,14259559),u(0,1.76,.02,.31,.14,.31,M%2>1?9593149:4796715);for(const _ of[-1,1]){const b=T*_;u(_*.118,.45,-Math.sin(b)*.36,.17,.77,.2,2570579,-b),u(_*.118,.1,-Math.sin(b)*.69-.04,.18,.16,.28,d),u(_*.282,1.07,Math.sin(b)*.27,.13,.61,.16,y,b),u(_*.282,.76,Math.sin(b)*.52,.12,.16,.13,14787196)}}function g(v,M){if(!h.has(v)){const S=document.createElement("canvas");S.width=512,S.height=96;const T=S.getContext("2d");T.fillStyle="#101615",T.fillRect(0,0,512,96),T.font="bold 62px Arial",T.fillStyle="#ffcc57",T.textAlign="center",T.fillText(M,256,70,494);const y=new xi(S);y.colorSpace=Ke;const _=new he(new qn(2.07,.39),new hn({map:y}));_.matrixAutoUpdate=!1,i.add(_),h.set(v,_)}return h.get(v)}return v=>{e.step(Math.min(v,.08)),s.count=r.count=0;for(const M of h.values())M.visible=!1;for(const M of e.lights){if(Jt(t,M)>155)continue;const S=Fo(e.time,M);f(M);for(const y of[-1,1]){const _=Ga(M,y);if(t.rails(_.x,_.z)<=2.35)continue;const b=y*(M.width/2+.63);u(b,1.78,y*1.9,.105,3.55,.105,d),u(b,3.24,y*1.9,.49,1.34,.38,1384230);for(const[C,A]of["green","yellow","red"].entries())u(b,2.84+C*.4,y*2.1,.31,.31,.14,ou(S)===A?[3538823,16763682,16721432][C]:3752516,0,r);u(b,2.13,y*1.9,.3,.44,.28,1519675),u(b-y*.16,2.13,y*1.9,.11,.26,.12,S>=20&&S<30?3604361:16721946,0,r)}const T=cu(M,e.time);(T.moving||t.rails(T.x,T.z)>1.8)&&m(T,M.offset,T.moving)}for(const M of e.sidewalks.at(t.x,t.z)){if(Jt(t,M)>125)continue;const S=M.offset>16?1:-1,T=(e.time*1.22+M.offset)%32,y=8-Math.abs(16-T),_=S*(M.width/2+1.32),b=M.x+Math.sin(M.yaw)*y+Math.cos(M.yaw)*_,C=M.z-Math.cos(M.yaw)*y+Math.sin(M.yaw)*_;!t.blocked(b,C)&&t.clearance(b,C)>.25&&t.rails(b,C)>1.8&&m({x:b,z:C,yaw:M.yaw+(T>16?Math.PI:0)},M.offset,!0)}for(const M of e.vehicles){if(Jt(M,t)>205)continue;f(M);const S=M.line?.kind==="tram",T=M.line?.kind==="tram"?7:M.line?5.7:2;if(M.line){const y=t.paint.color(M.line.kind,S?1532588:M.line.kind==="bus"?3578182:15116579),_=t.paint.selected[M.line.kind],b=_===6?16777215:_===7?16768688:M.line.kind==="bus"?16765980:x;u(0,1.69,0,2.39,2.76,T*2,b),u(0,.82,0,2.42,1.04,T*2+.02,y),u(0,1.95,0,2.43,1.27,T*2+.04,p),u(0,1.28,0,2.45,.09,T*2+.07,_>=6||M.line.kind==="bus"?b:S?16764732:1343909),u(0,3.09,0,2.4,.15,T*2+.05,_>=6||M.line.kind==="bus"?b:y),u(0,3.3,1,1.74,.34,4,8621718);for(let C=-T+.1;C<=T;C+=1.36)u(0,1.97,C,2.46,1.32,.09,b);for(const C of[-T+1.2,0,T-1.3]){u(1.235,1.49,C,.055,2.32,1.21,d);for(const A of[-1,1])u(1.27,1.71,C+A*(M.wait>0?.86:.302),.035,1.68,.51,5467772)}for(const C of[-1,1]){u(C*.93,.77,-T-.03,.36,.19,.09,16770725),u(C*.93,.77,T+.03,.28,.22,.07,16266017),u(0,1.94,C*T,.08,1.32,.09,d),M.line.kind==="trolleybus"?u(C*.46,4.58,3.08,.085,.085,6.42,3488066,-.44):S&&(u(C*.48,4.02,.16,.065,.09,2.59,3357509,-.5),u(C*.48,5.3,.16,.065,.09,2.59,3357509,.5));const A=g(M.id*2+(C>0?1:0)+(M.returning?1e4:0),M.returning?"У ДЕПО":M.line.ref+"  "+M.line.to.toUpperCase());A.visible=!0,c.position.set(0,2.82,C*(T+.055)),c.scale.setScalar(1),c.rotation.set(0,C<0?Math.PI:0,0),c.updateMatrix(),A.matrix.multiplyMatrices(a.matrix,c.matrix),A.matrixWorldNeedsUpdate=!0}S&&u(0,5.94,-1,1.77,.09,.21,d)}else{const y=t.paint.color("car",[8229786,13055271,2704771,16578540,2639166,8074301,5264744][M.id%7]);let _=0,b=0,C=0,A=0;for(const I of M.crash.dents)I.side?I.x<0?C=Math.max(C,I.depth):A=Math.max(A,I.depth):I.z<0?_=Math.max(_,I.depth):b=Math.max(b,I.depth);const D=(C-A)*.27;u(D,.72,(_-b)*.35,1.85-(C+A)*.54,.78,4-(_+b)*.7,y);for(const I of M.crash.dents){const N=I.side?Math.sign(I.x)*(.93-(I.x>0?A:C)*.54):I.x,B=I.side?I.z:Math.sign(I.z)*(2.01-(I.z>0?b:_)*.7);u(N,.8,B,I.side?.04:.58,I.depth*.65,I.side?.61:.04,3487289,.12)}u(0,1.32,.16,1.67,.66,2.42,p),u(0,1.68,.16,1.69,.13,2.3,y),u(0,1.34,.18,1.7,.67,.12,d);for(const I of[-1,1])u(I*.62,.84,-2+_*.7,.44,.21,.08,16773324),u(I*.62,.84,2-b*.7,.48,.21,.08,15282716),u(0,.52,I*(2-(I>0?b:_)*.7),.47,.12,.05,x)}for(const y of[-1,1])for(const _ of[-1,1])u(y*(M.line?1.09:.86),.36,_*T*.67,.24,.71,.83,1514275)}for(const M of[s,r])M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0)}}function i1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},c=i[0].morphTargetsRelative,o=new an;o.morphTargetsRelative=c;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}o.setIndex(f)}for(const h in r){const f=Il(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);const p=Il(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function Il(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),c=new Tn(a,e,n);let o=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=o/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const x=h.getComponent(u,p);c.setComponent(u+f,p,x)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(c.gpuType=s),c}const s1=new Float64Array(1);new Int32Array(s1.buffer);function r1(i,t=[]){const e=i.length,n=i[0].length,s=i.map((a,c)=>a.map((o,l)=>!l||!c||l===n-1||c===e-1?o:(4*o+2*(a[l-1]+a[l+1]+i[c-1][l]+i[c+1][l])+i[c-1][l-1]+i[c-1][l+1]+i[c+1][l-1]+i[c+1][l+1])/16));function r(a){return[(1-a)**3,4-6*a*a+3*a**3,1+3*a+3*a*a-3*a**3,a**3]}return(a,c)=>{const o=Math.max(1,Math.min(n-3,412+a*3600/73e3)),l=Math.max(1,Math.min(e-3,217.6+c*3600/111200)),h=Math.floor(o),f=Math.floor(l),u=r(o-h),d=r(l-f);let p=0;for(let g=0;g<4;g++)for(let v=0;v<4;v++)p+=s[f+g-1][h+v-1]*u[v]*d[g]/36;if(a>870&&a<1110&&c>37&&c<236&&(p=Math.max(p,260+Us+1.3)),t.length)return Jh(t,a,c,p-260);const x=Math.abs(c+35.58+(a-747.4)*.345),m=Math.min(1,(a-690)/65,(988-a)/55,(44-x)/30);return(m>0?p+(240-p)*m:p)-260}}function a1(i,t,e){const n=new Map,s=new $e({vertexColors:!0,roughness:.95});function r(c,o,l,h,f,u,d,p=!1,x){const m=u===9544555&&[-100,-50,0,50,100].some(b=>[-100,-50,0,50,100].some(C=>e(c+b,l+C))),g=h>40?m?3:8:2.5,v=p?new Xs(0,h/2,24,Math.ceil(h/5)):new qn(h,f,Math.ceil(h/g),Math.ceil(f/g));v.rotateX(-Math.PI/2),v.rotateY(d),v.translate(c,o,l);const M=v.attributes.position,S=v.attributes.uv,T=new Float32Array(M.count*3),y=new re(u);for(let b=0;b<M.count;b++){const C=M.getX(b),A=M.getZ(b),D=u===9544555&&e(C,A);M.setY(b,D?Us-2:o+t(C,A)),y.toArray(T,3*b),x&&S.setXY(b,S.getX(b)*h/4,S.getY(b)*f/4)}if(v.computeVertexNormals(),x){const b=new he(v,x);b.receiveShadow=!0,i.add(b);return}v.setAttribute("color",new Tn(T,3));const _=Math.floor(c/130)+","+Math.floor(l/130);n.has(_)||n.set(_,[]),n.get(_)?.push(v)}function a(){for(const c of n.values()){const o=new he(i1(c),s);o.receiveShadow=!0,i.add(o)}n.clear()}return{surface:r,finish:a}}const o1={8:15126430,25:14270374,34:12112839,35:14721651,36:15327689,37:14064006,38:11452115,43:15124631,44:14725223,48:16770748,50:10864354,52:12050899,53:15387557,56:15710868,58:12288869,62:16117211,66:14791841,67:13287843,68:14986356,69:15320966,70:15582839,71:12101783,73:16770492,75:13031626,76:15719870,79:14866115,80:13535593,81:15062711,87:15125635,95:14863244},Dl=new Un(.47,.52,1,12),Do=new Un(.5,.5,1,20);Do.rotateZ(Math.PI/2);function c1(i,t,e,n,s,r,a,c,o){const l=Math.hypot(n-t,s-e),h=Math.atan2(n-t,s-e),f=16773590,u=["70","68","73","67","8","87"].includes(i),d=["75","52","34"].includes(i)?2446164:["56","58","37","25"].includes(i)?9189682:3425368;function p(x,m,g,v,M,S,T,y=0){o(t+(n-t)*x+Math.cos(h)*y,m,e+(s-e)*x-Math.sin(h)*y,M,v,g,S,h,T)}if(p(.5,r+.26,l+.35,.2,.7,5857384),p(.5,r-.24,l+.3,.1,1.12,f),u)for(let x=0;x<c;x++){const m=x/c;p(m,r*.46,.65,r*.88,.65,f,Dl,.31),p(m,r*.46,.65,r*.88,.65,f,Dl,-.31),p(m,r*.88,.92,.32,1.55,f),p(m,.51,.89,1,1.55,f)}else if(l>5)for(let x=0;x<c;x++){const m=(x+.5)/c;if(x===Math.floor(c/2))p(m,1.5,1.85,3,.68,4798510),p(m,2.1,1.55,1.25,.72,2571085),p(m,1.5,.075,2.98,.76,13739630),p(m,.14,2.15,.28,1.6,10391682);else{p(m,3.04,2.73,.19,1.79,d);for(const g of[-1,1])p(m,2.93,2.75,.22,.11,d,void 0,g*.88)}["75","80","38","48","50","56"].includes(i)&&(p(m,a+a*.52+.89,1.75,1.61,.46,f,Do),p(m,a+a*.52+.91,1.39,1.29,.49,4544107,Do))}}const ys=new z;function wn(i,t,e,n,s,r){const a=2*Math.PI*s/4,c=Math.max(r-2*s,0),o=Math.PI/4;ys.copy(t),ys[n]=0,ys.normalize();const l=.5*a/(a+c),h=1-ys.angleTo(i)/o;return Math.sign(ys[e])===1?h*l:c/(a+c)+l+l*(1-h)}class sc extends Ze{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const o=new z,l=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new z,m=.5/a;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(o.fromArray(f,g),l.copy(o),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=h.x*Math.sign(o.x)+l.x*r,f[g+1]=h.y*Math.sign(o.y)+l.y*r,f[g+2]=h.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[v+0]=wn(x,l,"z","y",r,n),d[v+1]=1-wn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-wn(x,l,"z","y",r,n),d[v+1]=1-wn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-wn(x,l,"x","z",r,t),d[v+1]=wn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-wn(x,l,"x","z",r,t),d[v+1]=1-wn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-wn(x,l,"x","y",r,t),d[v+1]=1-wn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=wn(x,l,"x","y",r,t),d[v+1]=1-wn(x,l,"y","x",r,e);break}}static fromJSON(t){return new sc(t.width,t.height,t.depth,t.segments,t.radius)}}const qr={};function l1(i,t,e){const n=new Bx({antialias:!0});qr.canvas=n.domElement,qr.info=()=>n.info.render,document.body.prepend(n.domElement),n.shadowMap.enabled=!0,n.shadowMap.type=Cs;const s=new Fc,r=new Sn(57,1,.08,360);s.add(r);const a=Kx(r),c=new re(10083327),o=c.clone(),l=new re(1055026),h=new re(16751202),f=new re(13166068),u=new re(1977159);s.background=c,s.fog=new Jo(13166068,.0065);const d=new Nd(16775935,14015466,1.76);s.add(d);const p=s.fog,x=new Map;for(const J of Ll.fronts)x.has(J.key)||x.set(J.key,[]),x.get(J.key)?.push(J);const m=Yx(s,t),g=new $e({emissive:16765554}),v=Array.from({length:3},()=>new zd(16762484,0,15,1.4));s.add(...v);const M=new kd(16772304,2.25);s.add(M,M.target),M.castShadow=!0,Object.assign(M.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:220}),M.shadow.mapSize.set(1024,1024),M.shadow.normalBias=.035,M.shadow.bias=-2e-4;function S(){n.setPixelRatio(Math.min(Rs.maxPixelRatio,devicePixelRatio)),n.setSize(innerWidth,innerHeight),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()}S(),window.addEventListener("resize",S);const T=new Ze,y=new Qr(1),_=new Un(.5,.5,1,24),b=new $e({roughness:.88,flatShading:!0});let C=728;function A(){return C=C*16807%2147483647,C/2147483647}function D(J){return J[Math.floor(A()*J.length)]}const I=new Qe,N=new Map;if(!i.heights)throw Error("Missing terrain");const B=r1(i.heights,i.bridges),X=n1(s,t,e,B),Z=Vx(),H=i.banks.map(J=>J.map(([tt,K])=>new xt(tt,-K))),Q=new Gs(H[0]);for(const J of H.slice(1))Q.holes.push(new Co(J));const Y=new _i({uniforms:{time:{value:0},day:{value:1},mist:{value:p.color}},side:Dn,vertexShader:`varying vec3 worldPos;
    void main(){worldPos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);}`,fragmentShader:`varying vec3 worldPos;uniform float time,day;uniform vec3 mist;
    void main(){
      vec2 p=worldPos.xz;
      float d=distance(cameraPosition,worldPos);
      float t=time*.8;
      float wave=sin(p.y*3.+t+sin(p.x*.62+t))+sin(p.y*4.8-t+sin(p.x*.46))*0.6;
      float glint=smoothstep(1.3,1.55,wave)*.36;
      vec3 color=mix(vec3(.024,.23,.32),vec3(.16,.51,.57),.48+.18*wave)+glint;
      gl_FragColor=vec4(mix(color*(.1+.9*day),mist,1.-exp(-.000038*d*d)),1.);
      #include <colorspace_fragment>
    }`}),U=new he(new Vr(Q),Y);U.rotation.x=-Math.PI/2,U.position.y=Us,s.add(U);const q=new Map,it=new Map,at=new Map,G=200,lt=(J,tt)=>Math.floor(J/G)*1e4+Math.floor(tt/G),gt=new Map;for(const J of i.yards??[])for(let tt=1;tt<J.length;tt++){const K=J[tt-1],Et=J[tt],Ft=lt((K[0]+Et[0])/2,(K[1]+Et[1])/2);gt.has(Ft)||gt.set(Ft,[]),gt.get(Ft)?.push([K,Et])}for(const J of i.buildings){const tt=lt(...J[1][0]);q.has(tt)||q.set(tt,[]);const K=q.get(tt),[Et,Ft]=J[1][0];let Ot=Math.abs(Math.round(Et*157+Ft*193))%6;K.length&&it.get(K[K.length-1][1])===Ot&&(Ot=(Ot+1)%6),it.set(J[1],Ot),K.push(J)}for(const J of t.roads){const[tt,K]=J,Et=lt((tt.x+K.x)/2,(tt.z+K.z)/2);at.has(Et)||at.set(Et,[]),at.get(Et)?.push(J)}const Lt=new Map;function pt(...J){const tt=lt(J[0],J[2]);Lt.has(tt)||Lt.set(tt,[]),Lt.get(tt)?.push(J)}jx(i,t,pt);const Gt=new Map;for(const J of e.platforms){const tt=lt(J.x,J.z);Gt.has(tt)||Gt.set(tt,[]),Gt.get(tt)?.push(J)}kx(i,pt,J=>({width:0,d:t.rails(J.x,J.z)<2.4?0:t.clearance(J.x,J.z)}));const ge=new Map;function Kt(J,tt,K=!1,Et=!0){const Ft=new Fc,Ot=J*1e4+tt,fe=K?t.obstacles.fixed:new Ol;K||t.obstacles.chunks.set(Ot,fe),Ft.userData.detailed=Et,Ft.userData.lamps=[],C=728+Math.abs(Ot);const{surface:xe,finish:Se}=a1(Ft,B,t.water);let Ue;function Ee(Wt,Ht,Bt,Xt,ze,we,Le,pe=0,yt=T){if(Ue===void 0&&Xt<=.5&&we<=.5&&ze>=1&&Ht-ze/2<=.3&&fe.insert(Wt,Bt,Math.max(Xt,we)*.58+.04),Ue===void 0&&Le!==4897752&&Ht<.1&&ze<.2){xe(Wt,Ht+ze/2,Bt,Xt,we,Le,pe,yt===_);return}const te=Le===16774866?"lamps":[Math.floor(Wt/90),Math.floor(Bt/90),yt.id].join();if(Le===16774866&&Ft.userData.lamps.push(new z(Wt,B(Wt,Bt)+Ht-.3,Bt)),N.has(te)||N.set(te,{geo:yt,items:[]}),I.position.set(Wt,Ht+(Ue??(Le===4897752?-25.6:B(Wt,Bt))),Bt),I.rotation.set(0,pe,0,"YXZ"),Ue===void 0&&Ht>5&&ze<.1){const ce=Math.sin(pe)*we/2,E=Math.cos(pe)*we/2,P=B(Wt-ce,Bt-E),V=B(Wt+ce,Bt+E);I.position.y=Ht+(P+V)/2,I.rotation.x=-Math.atan2(V-P,we),we=Math.hypot(we,V-P)}I.scale.set(Xt,ze,we),I.updateMatrix(),N.get(te)?.items.push([I.matrix.clone(),Le])}if(K||xe((J+.5)*G,-.38,(tt+.5)*G,G,G,9544555,0),!K)for(const[[Wt,Ht],[Bt,Xt]]of gt.get(Ot)??[]){const ze=Math.hypot(Bt-Wt,Xt-Ht);ze>.1&&xe((Wt+Bt)/2,-.019,(Ht+Xt)/2,3.8,ze+1.6,9670795,Math.atan2(Bt-Wt,Xt-Ht))}const We=5462373,on=14077890,fn=16775647;if(K){t1(Ft,t,B,Ee,xe);for(const Wt of i.walks)for(let Ht=1;Ht<Wt.length;Ht++){const[Bt,Xt]=Wt[Ht-1],[ze,we]=Wt[Ht];Ee((Bt+ze)/2,-.134,(Xt+we)/2,3.8,.09,Math.hypot(ze-Bt,we-Xt)+1,13286822,Math.atan2(ze-Bt,we-Xt))}Ee(-26,-.12,-103,32,.08,32,13286822,0,_);for(let Wt=0;Wt<24;Wt++){const Ht=Wt*Math.PI/12,Bt=-26+32*Math.sin(Ht),Xt=-103+32*Math.cos(Ht);t.rails(Bt,Xt)<5||t.yard(Bt,Xt)<3||t.clearance(Bt,Xt)<1.2||Math.sin(Ht)>.2||(Ee(Bt,2,Xt,.49,4,.49,7819836),Ee(Bt,6,Xt,3.25,4,3.25,6525258,Ht,y))}}if(!K)for(const Wt of Lt.get(Ot)??[])Ee(...Wt);if(!K)for(const Wt of Gt.get(Ot)??[])Qx(Ft,Wt,B,Ee);for(const[Wt,Ht,Bt,Xt,,ze,we,Le]of K?[]:at.get(Ot)??[]){let pe=function(F,k,et,mt,St,ot,st,Vt=T){Ee(Wt.x+te*F+ce*k,et,Wt.z+ce*F-te*k,mt,St,ot,st,E,Vt)};const yt=Jt(Wt,Ht),te=(Ht.x-Wt.x)/yt,ce=(Ht.z-Wt.z)/yt,E=Math.atan2(te,ce);for(const[F,k,et]of[[Xt+5.6,-.085,on],[Xt,-.045,We]]){pe(yt/2,0,k,F,.1,yt,et);for(const mt of[0,yt])pe(mt,0,k,F,.1,F,et,_)}const P=Bt==="Соборна вулиця";if(P){(ze==="sett"||!ze&&Wt.x<410)&&xe((Wt.x+Ht.x)/2,.014,(Wt.z+Ht.z)/2,Xt,yt+.02,16777215,E,!1,Z);for(const F of[-1,1])pe(yt/2,F*(Xt/2+3.8),-.067,7.6,.1,yt+.1,12629672),pe(yt/2,F*(Xt/2+.06),.018,.23,.17,yt,9735812)}if(we&&Bt==="Пирогова вулиця"&&ce>0&&yt>6)for(let F=3;F<yt;F+=6){const k=Wt.x+te*F,et=Wt.z+ce*F,mt=t.near({x:k+ce*(Xt+2),z:et-te*(Xt+2)}),ot=(mt.x-k)*ce-(mt.z-et)*te-(Xt+mt.width)/2;if(!mt.oneWay||mt.name!==Bt||ot<.65||ot>10||(mt.b.x-mt.a.x)*te+(mt.b.z-mt.a.z)*ce>=0)continue;const st=(Xt+ot)/2,Vt={x:k+ce*st,z:et-te*st},ee=t.near(Vt);if(t.rails(Vt.x,Vt.z)<4||t.yard(Vt.x,Vt.z)<3||ee.d<ee.width/2+.28)continue;const zt=Math.min(6,yt-F+3);pe(F,st,.024,ot-.16,.07,zt,7771475);for(const ne of[-1,1])pe(F,st+ne*(ot/2-.08),.053,.15,.09,zt,12236197);F%12===3?(pe(F,st,2,.32,4,.32,7819836),pe(F,st,4.5,1.67,2.4,1.8,5473353,y)):pe(F,st,.55,Math.min(.62,ot*.46),.64,1.32,6985276,y)}const V=Le||(we?1:Xt>6?2:1);if(!P){for(let F=1;F<V;F++){const k=Xt*(F/V-.5);if(!we&&V>=4&&F*2===V)for(const et of[-1,1])pe(yt/2,k+et*.15,.021,.12,.015,yt,fn);else for(let et=4;et<yt-2;et+=6)pe(et,k,.016,.14,.014,2.9,fn)}if(we&&yt>=10)for(let F=6;F<yt-3;F+=38)for(let k=0;k<V;k++){const et=Xt*((k+.5)/V-.5);pe(F,et,.027,.19,.014,3,fn);for(const mt of[-1,1]){const St=et+mt*.34;Ee(Wt.x+te*(F+1)+ce*St,.028,Wt.z+ce*(F+1)-te*St,.2,.014,1.34,fn,E-mt*.58)}}}for(const F of[-1,1]){if(!P&&yt>14&&pe(yt/2,F*(Xt/2-.38),.018,.12,.02,yt-5,fn),t.onBridge((Wt.x+Ht.x)/2,(Wt.z+Ht.z)/2)){if(F===1){pe(yt/2,0,-.64,Xt+5.4,1.08,yt+.2,9673888);for(let et=18;et<yt;et+=36){pe(et,0,-4.7,Xt*.76,8,2.1,9014926),pe(et,0,-1.45,Xt+3,.7,3,10791074);for(const mt of[-1,1])pe(et,mt*(Xt/2+1.85),4.1,.19,8.2,.19,3162445),pe(et,mt*(Xt/2+.7),8.15,2.6,.18,.38,4806502)}}const k=F*(Xt/2+2.35);pe(yt/2,k,-.45,.49,1.35,yt,10921376);for(const et of[.4,1.2])pe(yt/2,k,et,.13,.1,yt,3491928);for(let et=0;et<yt;et+=.8)pe(et,k,.73,.067,1,.067,4412517);continue}for(let k=7;k<yt-4;k+=10+A()*6){const et=Wt.x+te*k+ce*F*(Xt/2+1.6),mt=Wt.z+ce*k-te*F*(Xt/2+1.6);if(Math.abs(k-yt/2)<3&&yt>=38||t.clearance(et,mt)<1.2||t.water(et,mt)||e.stopIndex.at(et,mt).some(ot=>Math.hypot(et-ot.x,mt-ot.z)<4))continue;const St=t.near({x:et,z:mt});if(!(t.rails(et,mt)<5||t.yard(et,mt)<3||St.d<St.width/2+.9)&&!(P&&A()<.48)&&!(Math.hypot(et+863,mt+46)<19))if(A()<.42){const ot=et-ce*F,st=mt+te*F;if(t.clearance(ot,st)<.45||t.yard(ot,st)<2||t.rails(ot,st)<3||t.blocked(ot,st))continue;pe(k,F*(Xt/2+.6),3,.14,6,.14,3752010),pe(k,F*(Xt/2-.2),6,1.8,.12,.13,3752010),pe(k,F*(Xt/2-1.1),5.91,1,.18,.46,16774866)}else{const ot=4+A()*3;Ee(et,ot*.31,mt,.4,ot*.62,.4,7819836);const st=D([5281606,7058490,8632896,4363608,10144067]);Ee(et,ot*.82,mt,2.25,ot*.48,2.15,st,k,y),Ee(et+1.15,ot*.74,mt+.5,1.63,ot*.32,1.57,st,k,y)}}}}if(K)for(const Wt of e.lights)for(let Ht=-Math.floor(Wt.width/2-.5);Ht<=Wt.width/2-.5;Ht++)xe(Wt.x+Math.cos(Wt.yaw)*Ht,.064,Wt.z+Math.sin(Wt.yaw)*Ht,.54,2.7,fn,-Wt.yaw);K||qx(Ft,t,B,Ee,Ll.fields,(Wt,Ht)=>lt(Wt,Ht)===Ot),Se();const mn={48:16770748,70:14861977,75:14993045,73:15981228,68:15984592,72:14138784,24:9018536,50:15916455};for(const[Wt,Ht,Bt]of K?[]:q.get(Ot)??[]){C=1+Math.abs(Math.round(Ht[0][0]*113+Ht[0][1]*307));const Xt=Ft.children.length,ze=Ht.map(([ot,st])=>B(ot,st));Ue=ze.reduce((ot,st)=>ot+st,0)/ze.length;const we=Math.max(1,Ue-Math.min(...ze)+1);if(Bt.name==="Преса"){$x(Ft,t,Ht,Ue);continue}if(Bt.name==="Водонапірна вежа"){Gx(Ft,Ht),Ft.userData.tick=Ft.children[Xt].userData.tick,Ft.children[Xt].position.y+=Ue;continue}const Le=Bt.wing?"70":Bt.address??"",pe=!!Le&&Le!=="24",yt=Le?0:it.get(Ht)??0,te=[16642517,16179910,4215654,15855338,9328706,4348245][yt],ce=Math.min(16,Wt||(Bt.height?Math.max(1,Math.round(Bt.height/3.5)):pe?3:["garage","garages","shed","house"].includes(Bt.kind)?1:D([2,3,3,4]))),E={73:15.8,70:16,68:10.8},P=Bt.height||E[Le]||ce*(pe?4.1:3.4);if(Bt.address==="70"){const ot=new he(new Ys(9,32,12,0,Math.PI*2,0,Math.PI/2),new $e({color:5662582}));ot.scale.y=.39,ot.position.set(-309,P,24),ot.castShadow=!0,Ft.add(ot)}const V=P/ce,F=o1[Le]??(Bt.color?new re(Bt.color).getHex():mn[Le]??(Bt.material==="brick"?11565152:[0,12350549,12635088,11322803,15056004,15458252][yt]||D([13943976,14997439,14663829,16116695,13745068,14600350])));Le==="48"&&Hx(Ft,P);const k=new Vr(new Gs(Ht.map(([ot,st])=>new xt(ot,-st))));k.rotateX(-Math.PI/2);const et=new he(k,new $e({color:Bt.roof||7763832,side:Dn}));et.position.y=P,et.receiveShadow=!0,Ft.add(et);const mt=x.get(Ht.slice(0,3).join())??[];if(Et)for(const ot of mt)Wx(Ft,Ee,ot,P);let St=!!Bt.wing;for(let ot=0;ot<Ht.length;ot++){let st=function(dt,kt,Zt,ve,Ne,Ge){Ee(Vt+(zt-Vt)*dt,kt,ee+(ne-ee)*dt,Ne,ve,Zt,Ge,_e)};const[Vt,ee]=Ht[ot],[zt,ne]=Ht[(ot+1)%Ht.length],ae=Math.hypot(zt-Vt,ne-ee);if(!ae||ae>180)continue;const _e=Math.atan2(zt-Vt,ne-ee);if(st(.5,(P-we)/2,ae+.15,P+we,.32,F),!Et)continue;const Ce=mt.find(dt=>dt.kind!=="food");if(Ce&&["feride","book","mall","station","factory"].includes(Ce.kind)){const dt=Ce.kind==="book",kt=Ce.kind==="feride",Zt=Ce.kind==="factory",ve=dt?15526366:kt?13938281:Zt?10175538:11912390;st(.5,P/2,ae,P,.36,dt?6980242:kt?1732972:Zt?14660499:4285817);const Ne=Math.ceil(ae/(dt?2.45:4));for(let Ge=0;Ge<Ne;Ge++)st((Ge+.5)/Ne,P/2,dt?.6:.14,P,.46,ve);for(let Ge=1;Ge<=ce;Ge++)st(.5,Ge*V-.18,ae+.08,dt?.75:Zt?1.1:.28,.45,ve);continue}if(mt.some(dt=>dt.edge===ot)){st(.5,P,ae,.3,.43,te);for(let dt=1;dt<ce;dt++)for(let kt=1;kt<=Math.floor(ae/3);kt++)st(kt/(Math.floor(ae/3)+1),V*(dt+.48),1.5,1.8,.4,4216680);continue}if(st(.5,P,ae+.5,.45,.75,te),st(.5,V-.1,ae+.25,.24,.6,16774105),st(.5,.34,ae+.25,.68,.5,10719619),ae<2.6||t.near({x:(Vt+zt)/2,z:(ee+ne)/2}).d>58)continue;const Be=Math.max(1,Math.round(ae/(pe?3.4:[3,2.7,4.2,3.8,3.2,4.5][yt])));if(yt===2||yt===5)for(let dt=1;dt<ce;dt++)st(.5,dt*V,ae,.38,.45,te);if(yt===1||yt===4)for(const dt of[0,1])st(dt,P/2,.45,P,.64,te);if(Le){c1(Le,Vt,ee,zt,ne,P,V,Be,Ee);const dt=16774105;if(st(.5,P-.49,ae+.5,.14,.91,dt),st(.5,V+.15,ae+.4,.12,.87,dt),!St&&ae>6){const kt={x:(Vt+zt)/2,z:(ee+ne)/2},Zt=t.near(kt),ve=Math.sign((Zt.x-kt.x)*Math.cos(_e)-(Zt.z-kt.z)*Math.sin(_e));if(Zt.name==="Соборна вулиця"&&Zt.d<36){const Ne=Le==="24"?"SKY PARK":Le==="48"?"С А В О Й":"СОБОРНА  "+Le;Ci(Ft,Ne,kt.x+ve*.66*Math.cos(_e),kt.z-ve*.66*Math.sin(_e),V-.68,_e+ve*Math.PI/2,4.4),St=!0}}for(let kt=0;kt<=Be;kt++)st(kt/Be,P/2,.32,P,.57,dt),st(kt/Be,P-.82,.57,.45,.79,dt);for(let kt=1;kt<V/.45;kt++)st(.5,kt*.42,ae,.038,.39,10325624)}for(let dt=0;dt<Be;dt++){const kt=(dt+.5)/Be;for(let Zt=0;Zt<ce;Zt++){const ve=(Zt+.52)*V;if(yt){const Ne=!Zt&&dt%5===Math.floor(Math.min(Be,5)/2),Ge=yt===2||yt===5,sn=Math.min(ae/Be*.86,Ge?3.5:yt===1?1.27:2.05),_n=yt===4?2.22:Ge?1.88:1.55;if(Ne){st(kt,1.3,1.68,2.6,.55,te),st(kt,1.23,1.33,2.46,.58,3162708),st(kt,1.55,.95,1.34,.62,7508899),st(kt,2.72,Ge?3.55:2.3,.19,1.85,te);continue}if(st(kt,ve,sn,_n,.45,Ge?te:16774107),st(kt,ve,sn-.17,_n-.19,.49,D([4215912,7574693,5730436])),Ge)for(const Te of[-1,1])st(kt+Te*.15/Be,ve,.07,_n,.51,te);else st(kt,ve,.075,_n,.51,16774625);(yt===1||yt===4)&&st(kt,ve+_n/2+.1,sn+.34,.2,.72,te),Zt&&(yt===3&&dt%2===0||yt===5&&dt%4===2)&&(st(kt,ve-1.1,sn+.28,.17,1.92,15656919),st(kt,ve-.69,sn+.22,.78,1.85,yt===3?7508117:te),st(kt,ve-.29,sn+.26,.07,1.95,3752530));continue}if(Le&&(st(kt,ve+.44,1.58,.08,.54,16775658),st(kt,ve-1.08,1.94,.18,.79,16773080),st(kt,ve+1.12,1.91,.16,.71,16773080),Zt>0&&dt%3===1&&["48","50","75","73","71","69"].includes(Le))){st(kt,ve-1.24,2.4,.2,2.22,16772825);for(const Ne of[-1,1])for(let Ge=0;Ge<10;Ge++){const sn=kt+(Ge-4.5)*.24/ae;Ee(Vt+(zt-Vt)*sn+Ne*Math.cos(_e),ve-.75,ee+(ne-ee)*sn-Ne*Math.sin(_e),.04,1,.04,3354937,_e),Ge===0&&Ee(Vt+(zt-Vt)*kt+Ne*Math.cos(_e),ve-.25,ee+(ne-ee)*kt-Ne*Math.sin(_e),.08,.09,2.44,3354937,_e)}}st(kt,ve,Zt?1.56:2.55,2.04,.43,16775402),st(kt,ve,Zt?1.32:2.3,1.79,.46,D([4613243,6851745,3691883])),st(kt,ve,.075,1.82,.48,15196110),!Le&&ae>6&&(st(kt,ve+.26,Zt?1.32:2.3,.075,.49,15196110),st(kt,ve-.99,Zt?1.8:2.6,.12,.66,15130321),Zt&&ce>=3&&dt%3===1&&Bt.kind!=="office"?(st(kt,ve-1.08,2.3,.17,1.94,13420213),st(kt,ve-.65,2.24,.72,1.85,Bt.material==="brick"?11828329:12305862),st(kt,ve-.24,2.3,.07,1.92,4279385)):!Zt&&dt%3===0&&(st(kt,1.17,1.26,2.35,.55,2503492),st(kt,1.45,.94,1.48,.57,5598842),st(kt,.1,1.9,.2,1.5,9669504))),!Le&&!Zt&&dt%3===0&&st(kt,2.94,2.85,.32,1.94,11487545)}}}for(let ot=Xt;ot<Ft.children.length;ot++)Ft.children[ot].position.y+=Ue}for(const{geo:Wt,items:Ht}of N.values()){const Bt=new Bs(Wt,Ht[0][1]===16774866?g:b,Ht.length);Ht.forEach(([Xt,ze],we)=>{Bt.setMatrixAt(we,Xt),Bt.setColorAt(we,new re(ze))}),Bt.castShadow=Bt.receiveShadow=Et,Bt.computeBoundingSphere(),Ft.add(Bt)}return N.clear(),Ft}s.add(Kt(0,0,!0));let le=1/0,ye=1/0;function ct(){if(Math.hypot(t.x-le,t.z-ye)<18)return;le=t.x,ye=t.z,t.localBuildings=[];const J=new Map,tt=Math.floor(t.x/G),K=Math.floor(t.z/G);for(let Et=tt-2;Et<=tt+2;Et++)for(let Ft=K-2;Ft<=K+2;Ft++){const Ot=Et*1e4+Ft,fe=Math.hypot(Math.max(0,Math.abs(t.x-(Et+.5)*G)-G/2),Math.max(0,Math.abs(t.z-(Ft+.5)*G)-G/2)),xe=ge.get(Ot);if(!(fe>(xe?370:335))){if(fe<=250)for(const[,Se]of q.get(Ot)??[])t.localBuildings.push(Se);J.set(Ot,{i:Et,j:Ft,detailed:fe<(xe?.userData.detailed?190:145)})}}for(const[Et,Ft]of ge)J.get(Et)?.detailed!==Ft.userData.detailed&&(s.remove(Ft),Ft.traverse(Ot=>{if(Ot instanceof Bs){Ot.dispose();return}Ot instanceof he&&(Ot.geometry.dispose(),Ot.material!==Z&&(Ot.material.map?.dispose(),Ot.material.dispose()))}),ge.delete(Et),t.obstacles.chunks.delete(Et));for(const[Et,{i:Ft,j:Ot,detailed:fe}]of J)if(!ge.has(Et)){const xe=Kt(Ft,Ot,!1,fe);ge.set(Et,xe),s.add(xe)}}const _t=new tn;s.add(_t);const vt=new Fd(16772293,0,39,.51,.73,1.25);s.add(vt,vt.target);const Dt=16758272,Tt=1448740,se=2110279,qt=new $e({color:Dt,roughness:.34});function Yt(J,tt,K,Et,Ft,Ot,fe,xe=.04){const Se=new he(Et===2.08?new Ze(Et,Ft,Ot,18,8,36):new sc(Et,Ft,Ot,2,xe),fe===Dt?qt:new $e({color:fe,roughness:.34}));if(Et===2.08){const Ue=Se.geometry.attributes.position;for(let Ee=0;Ee<Ue.count;Ee++){const We=new z().fromBufferAttribute(Ue,Ee),on=We.clone().clamp(new z(-.84,-.245,-2.1),new z(.84,.245,2.1));We.sub(on).clampLength(0,.2).add(on),Ue.setXYZ(Ee,We.x,We.y,We.z)}Se.geometry.computeVertexNormals()}return Se.position.set(J,tt,K),Se.castShadow=!0,Se.receiveShadow=!0,_t.add(Se),Se}const ue=Yt(0,.68,0,2.08,.89,4.6,Dt,.24);ue.material=qt.clone();const be=Yt(0,1.29,.08,1.86,.86,2.91,se,.35),O=[];n.localClippingEnabled=!0;const Re=Array.from({length:5},()=>new Qn);for(const J of[ue,be])J.material.clipIntersection=!0,J.material.clipShadows=!0;Yt(0,.52,.73,1.79,.27,.68,3490131),Yt(0,.92,1.075,1.77,.8,.14,2897218),Yt(0,.37,.56,1.92,.1,1.14,1448740),Yt(0,1.02,.58,.64,1.24,1.07,1910065),Yt(0,.97,.06,1.8,1.2,.09,2437955);function de(J){if(J){_t.updateMatrixWorld(),Re[0].normal.set(-J,0,0),Re[0].constant=.3,Re[1].normal.set(0,0,-1),Re[1].constant=.065,Re[2].normal.set(0,0,1),Re[2].constant=-1.105,Re[3].normal.set(0,-1,0),Re[3].constant=.39,Re[4].normal.set(0,1,0),Re[4].constant=-1.62;for(const tt of Re)tt.applyMatrix4(_t.matrixWorld)}for(const tt of[ue,be])!!tt.material.clippingPlanes!=!!J&&(tt.material.clippingPlanes=J?Re:null,tt.material.needsUpdate=!0);for(const tt of O)tt.visible=tt.position.z<.065||Math.sign(tt.position.x)!==J}Yt(0,1.69,.06,1.72,.15,2.41,Dt,.12),Yt(0,1.84,.06,.96,.29,.45,Tt),Yt(0,.42,2.26,1.96,.19,.16,Tt),Yt(0,.9,2.28,1.93,.26,.08,Tt);for(const J of[-1,1]){Yt(J*.69,.92,2.32,.5,.18,.08,16720664).material.emissive.setHex(15668480),Yt(J*1.07,1.27,-.88,.34,.19,.27,Dt),Yt(J*.925,1.34,.04,.06,.65,.14,Tt);for(const tt of[-1,1])Yt(J*1,.4,tt*1.44,.26,.8,.85,Tt,.12),Yt(J*.822,1.38,tt*1.21+.08,.14,.69,.19,Dt).rotation.x=-tt*.32;for(let tt=0;tt<15;tt++)O.push(Yt(J*1.04,.9+tt%2*.119,(tt-7)*.12,.025,.12,.12,Tt,.001))}function De(J,tt,K,Et,Ft,Ot){const fe=document.createElement("canvas");fe.width=256,fe.height=72;const xe=fe.getContext("2d");xe.fillStyle=Ot,xe.fillRect(0,0,256,72),xe.fillStyle="#11151c",xe.font="900 62px Arial",xe.textAlign="center",xe.fillText(Ft,128,59,244);const Se=new xi(fe);Se.colorSpace=Ke;const Ue=new he(new qn(K,Et),new hn({map:Se}));Ue.position.set(0,J,tt),_t.add(Ue)}De(1.85,.29,.91,.26,"TAXI","#ffcf22"),De(.67,2.31,1.14,.23,"АВ 6767 АВ","#ffffff");const Rt=_t.children.flatMap(J=>!(J instanceof he)||J.position.y>1.6||J.position.y===.4?[]:[{mesh:J,original:J.geometry.attributes.position.clone()}]);let ke=0;function Qt(){const J=t.crash.dents.reduce((tt,K)=>tt+K.depth,0);if(J!==ke){ke=J;for(const{mesh:tt,original:K}of Rt){const Et=tt.geometry.attributes.position,Ft=new Float32Array(Et.count*3);for(let Ot=0;Ot<Et.count;Ot++){const fe=K.getX(Ot),xe=K.getY(Ot),Se=K.getZ(Ot),Ue=fe+tt.position.x,Ee=Se+tt.position.z,We=xe+tt.position.y;let on=0,fn=0,mn=0;for(const Ht of t.crash.dents){const Bt=(Ue-Ht.x)**2+(Ee-Ht.z)**2+1.6*(We-.78)**2,Xt=Ht.depth*Math.exp(-Bt*1.35);Ht.side?on-=Math.sign(Ht.x)*Xt:fn-=Math.sign(Ht.z)*Xt,mn+=Xt}const Wt=Math.sin(23*Ue+17*Ee+9*We);Et.setXYZ(Ot,fe+Math.max(-.55,Math.min(.55,on)),xe+Math.min(.5,mn)*(.1+Wt*.16),Se+Math.max(-.6,Math.min(.6,fn))),Ft.fill(Math.max(.12,1-mn*(1.55+Wt)),Ot*3,Ot*3+3)}Et.needsUpdate=!0,tt.geometry.setAttribute("color",new Tn(Ft,3)),tt.material.vertexColors=!0,tt.material.needsUpdate=!0,tt.geometry.computeVertexNormals()}}}const jt=document.createElement("canvas");jt.width=256,jt.height=128;const R=jt.getContext("2d");R.fillStyle="#132531",R.beginPath(),R.roundRect(4,4,248,120,34),R.fill(),R.strokeStyle=R.fillStyle="#67efbf",R.lineWidth=7,R.stroke(),R.textAlign="center",R.font="900 84px Arial",R.fillText("СТО",128,94);const w=new xi(jt);w.colorSpace=Ke;const W=new xh({map:w,transparent:!0}),ft=new Xs(5.5,6,56),rt=new hn({color:6811583}),At=[];for(const J of t.garages){const tt=B(J.x,J.z),K=new Hf(W);K.scale.set(4,2,1),K.position.set(J.x,tt+6.6,J.z);const Et=new he(ft,rt);Et.rotation.x=-Math.PI/2,Et.position.set(J.x,tt+.16,J.z),At.push(K),s.add(K,Et)}const bt=new tn;s.add(bt);const j=new hn({color:16765469});for(const J of[-1,1]){const tt=new he(new Ze(.14,.02,9),j);tt.position.x=1.13*J,bt.add(tt);const K=new he(new Ze(2.4,.02,.14),j);K.position.z=4.5*J,bt.add(K)}const nt=new he(new Ze(2.2,.01,8.9),new hn({color:16764185,transparent:!0,opacity:.2}));bt.add(nt);const Ct=e1(s,_t,t,B),Ut=new he(new Xs(3.5,4,48),new hn({color:16765469}));Ut.rotation.x=-Math.PI/2,s.add(Ut);const L=document.getElementById("marker"),$=new z;let ut=0,Mt=t.yaw,Pt=0,It=0;const $t=n.domElement;let ht;return $t.onpointerdown=J=>{ht=J,$t.setPointerCapture(J.pointerId)},$t.onpointermove=J=>{ht?.pointerId===J.pointerId&&(Pt=(J.clientX-ht.clientX)*4/innerWidth,It=wc.clamp((J.clientY-ht.clientY)*1.6/innerHeight,-.48,.9))},$t.onlostpointercapture=()=>{ht=void 0,Pt=0,It=0},(J,tt)=>{Y.uniforms.time.value+=J,m(J);for(const yt of ge.values())yt.userData.tick?.(t.clock);const K=wc.smoothstep(Math.cos((t.clock/3600-12.5)*Math.PI/12),-.31,.14),Et=4*K*(1-K);c.copy(l).lerp(o,K).lerp(h,Et*.52),p.color.copy(u).lerp(f,K).lerp(h,Et*.46),d.intensity=.34+1.42*K,d.color.setHex(9547503).lerp(f,K),M.intensity=.08+2.17*K,M.color.setHex(16772304).lerp(h,Et),Y.uniforms.day.value=K,g.emissiveIntensity=(1-K)*3;const Ft=[];if(K<1)for(const yt of ge.values())for(const te of yt.userData.lamps??[])Math.abs(te.x-t.x)<55&&Math.abs(te.z-t.z)<55&&Ft.push(te);Ft.sort((yt,te)=>(yt.x-t.x)**2+(yt.z-t.z)**2-(te.x-t.x)**2-(te.z-t.z)**2),v.forEach((yt,te)=>{yt.visible=K<1;const ce=Ft[te];ce&&yt.position.copy(ce),yt.intensity=ce?(1-K)*32*Math.max(0,1-Math.hypot(ce.x-t.x,ce.z-t.z)/55):0}),ct(),X(J),Qt(),Mt+=(t.yaw-Mt)*(1-Math.exp(-J*7));const{x:Ot,z:fe,yaw:xe,destination:Se}=t;for(const yt of At){const te=Jt(yt.position,t),ce=Math.max(1.6,Math.min(4,te*.16));yt.scale.set(ce,ce/2,1),yt.visible=te>8}const Ue=B(Ot,fe),Ee=Math.sin(xe),We=-Math.cos(xe),on=Math.atan((B(Ot+Ee*2,fe+We*2)-B(Ot-Ee*2,fe-We*2))/4),fn=Math.atan((B(Ot-We,fe+Ee)-B(Ot+We,fe-Ee))/2);_t.position.set(Ot,Ue+.045,fe),_t.rotation.set(on,-xe,fn,"YXZ"),vt.visible=K<1,vt.intensity=(1-K)*72,vt.position.set(Ot+Math.sin(xe)*2.5,Ue+1,fe-Math.cos(xe)*2.5),vt.target.position.set(Ot+Math.sin(xe)*15,Ue-1+Math.sin(on)*15,fe-Math.cos(xe)*15),M.position.set(Ot-48,Ue+84,fe+36),M.target.position.set(Ot,Ue,fe);const mn=r.aspect<.86,Wt=Ct(J);ue.material.color.setHex(t.paint.color("taxi",Dt)),de(t.transfer&&_t.getObjectByName("rear-door")?.visible?t.transfer.side:0);let Ht=Wt*.48;for(;Math.abs(Ht)>.02;){const yt=Mt-Ht;if(![3,5,6,7,9].some(te=>t.blocked(Ot-Math.sin(yt)*te,fe+Math.cos(yt)*te)))break;Ht*=.65}const Bt=Mt-Ht,Xt=t.cameraMode===3&&!t.transfer;_t.visible=!Xt,qt.color.setHex(t.paint.color("taxi",Dt)),a(Xt,t.speed,t.steer,t.paint.color("taxi",Dt)),ut+=(Math.min(1,Math.abs(t.speed)/26)*2.5-ut)*(1-Math.exp(-J*3));const ze=mn?12:9;let we=(t.transfer?ze:[6.6,9,14,9][t.cameraMode]+(mn?3:0)+ut)-Math.abs(Wt)*(mn?2.8:3.1);for(let yt=3;yt<=we;yt+=1){const te=Ot-Math.sin(Bt)*yt,ce=fe+Math.cos(Bt)*yt;let E=!1;for(const P of t.obstacles.chunks.values())if(P.at(te,ce).some(V=>V.radius>.25&&Math.hypot(V.x-te,V.z-ce)<2.3)){E=!0;break}if(E||e.vehicles.some(P=>P.line&&pi({x:Ot-Math.sin(Bt)*yt,z:fe+Math.cos(Bt)*yt,half:.5,side:.55,yaw:Bt},P))||t.blocked(Ot-Math.sin(Bt)*yt,fe+Math.cos(Bt)*yt)&&!t.water(Ot-Math.sin(Bt)*yt,fe+Math.cos(Bt)*yt)){we=Math.max(2,yt-1);break}}r.position.set(Ot-Math.sin(Bt)*we,4.7+B(Ot-Math.sin(Bt)*we,fe+Math.cos(Bt)*we),fe+Math.cos(Bt)*we),r.rotation.set((mn?-.21:-.245)+It+on-Math.atan2(3.8,we)+Math.atan2(3.8,mn?12:9),-Bt+Pt,0,"YXZ"),Xt&&(r.position.set(Ot-.32*Math.cos(xe)+.22*Ee,Ue+1.48,fe-.32*Math.sin(xe)+.22*We),r.rotation.set(on-.07+It,-xe+Pt,fn,"YXZ")),Ut.visible=!t.transfer&&!t.detour&&t.phase!=="idle",Ut.position.set(Se.x,B(Se.x,Se.z)+.13,Se.z),Ut.rotation.set(-Math.PI/2-Math.atan((B(Se.x,Se.z+2)-B(Se.x,Se.z-2))/4),0,Math.atan((B(Se.x+2,Se.z)-B(Se.x-2,Se.z))/4),"ZXY");const Le=Se.curb;if(bt.visible=Ut.visible&&!!Le,Le){Ut.visible=!1,bt.position.copy(Ut.position);const{ux:yt,uz:te}=Le,ce=(E,P)=>Math.atan((B(Se.x+E,Se.z+P)-B(Se.x-E,Se.z-P))/2);bt.rotation.set(ce(yt,te),-Math.atan2(yt,-te),ce(-te,yt),"YXZ"),j.color.setHex(t.inBay?6811583:16765469)}n.render(s,r);const pe=tt.find(yt=>Jt(yt,t)>14)??Se;$.set(pe.x,B(pe.x,pe.z)+4.6,pe.z).project(r),L.hidden=!!t.transfer||!Ut.visible&&!bt.visible&&!t.detour||$.z>1||(t.detour?t.detour===t.garage||t.detour===t.kiosk:t.ready),L.style.left=($.x+1)*50+"%",L.style.top=(1-$.y)*50+"%"}}const Nl="vinnytsia-taxi.fps";function h1(i){const t=document.createElement("div");t.id="perf",document.body.append(t);let e=location.search.includes("fps");try{e||=localStorage.getItem(Nl)==="1"}catch{}t.hidden=!e;let n=0,s=0,r=0,a=0;const c={fps:0,worstMs:0,calls:0,triangles:0};return document.addEventListener("visibilitychange",()=>{n=s=r=a=0,c.fps=0}),{stats:c,toggle(){t.hidden=!t.hidden;try{localStorage.setItem(Nl,t.hidden?"0":"1")}catch{}},frame(o){if(n&&(a=Math.max(a,o-n)),n=o,s||=o,r++,o-s<500)return;const{calls:l,triangles:h}=i();Object.assign(c,{fps:Math.round(r*1e3/(o-s)),worstMs:Math.round(a),calls:l,triangles:h}),s=o,r=0,a=0,t.hidden||(t.textContent=`${c.fps} FPS · макс ${c.worstMs} мс · ${l} викликів · ${Math.round(h/1e3)}k трикутників`)}}}const u1="https://api-production-c9871c0d.up.railway.app/api/events",bs=i=>Math.round(i*100)/100;function f1(i,t,e){const n=[],s=[],r=o=>{s.push(o.slice(0,500)),s.length>20&&s.shift()};window.addEventListener("error",o=>r(`${o.message} ${o.filename}:${o.lineno}`)),window.addEventListener("unhandledrejection",o=>r(String(o.reason)));let a=0,c="";return{sample(o){o<a||(a=o+1e3/ia.traceHz,n.push({t:Math.round(o),x:bs(i.x),z:bs(i.z),yaw:bs(i.yaw),speed:bs(i.speed),drift:bs(i.crash.drift),phase:i.phase,keys:[...t].join(" "),fps:e.fps,worstMs:e.worstMs}),n.length>ia.traceSeconds*ia.traceHz&&n.shift())},capture(o){const l=document.createElement("canvas");l.width=640,l.height=Math.round(640*o.height/o.width)||1,l.getContext("2d")?.drawImage(o,0,0,640,l.height),c=l.toDataURL("image/jpeg",.6)},async send(o){const l=JSON.stringify({note:o.slice(0,1e3),at:new Date().toISOString(),build:import.meta.url.split("/").pop(),agent:navigator.userAgent,screen:[innerWidth,innerHeight,devicePixelRatio],save:ka(i),trace:n,errors:s,shot:c});try{const f=await fetch(u1.replace(/events$/,"reports"),{method:"POST",body:l});if(f.ok)return`Репорт №${(await f.json()).id} надіслано`}catch{}const h=document.createElement("a");return h.href=URL.createObjectURL(new Blob([l],{type:"application/json"})),h.download=`taxi-bug-${Date.now()}.json`,h.click(),setTimeout(()=>URL.revokeObjectURL(h.href),1e3),"Сервер недоступний, репорт збережено у файл"}}}function d1(i,t){const e=document.querySelector("#volume");if(!e)throw Error("Missing volume");const n="vinnytsia-taxi.volume";try{e.value=localStorage.getItem(n)??"55"}catch{}const s=new Audio("./engine.mp3"),r=new Audio("./street.mp3");for(const o of[s,r])o.loop=!0,o.volume=0,o.preservesPitch=!1;let a=!1;const c=()=>{a||!e.valueAsNumber||(a=!0,Promise.all([s.play(),r.play()]).catch(()=>{a=!1}))};return window.addEventListener("keydown",c),window.addEventListener("pointerdown",c),e.oninput=()=>{try{localStorage.setItem(n,e.value)}catch{}c()},document.addEventListener("visibilitychange",()=>{document.hidden&&(s.volume=r.volume=0)}),(o,l)=>{if(!a)return;const h=o?e.valueAsNumber/100:0;if(!h){s.volume=r.volume=0;return}const f=Math.min(1,Math.abs(i.speed)/26),u=1+1.65*f+Math.abs(l)*.28;Math.abs(s.playbackRate-u)>.015&&(s.playbackRate+=(u-s.playbackRate)*.16),s.volume=h*(.5+.26*f+.2*Math.abs(l));let d=0;for(const p of t.vehicles){const x=(p.x-i.x)**2+(p.z-i.z)**2;x<1600&&(d+=Math.min(1,p.speed/10)*90/(90+x))}r.volume=h*(i.cameraMode===3?.65:1)*(.36+.16*f+Math.min(.46,d*.25))}}const p1="https://api-production-c9871c0d.up.railway.app/api/events";function m1(i,t){const e=crypto.randomUUID(),n=(o,l)=>fetch(p1,{method:"POST",keepalive:!0,body:JSON.stringify({event:o,session:e,...l})}).catch(()=>{});n("session_start");let s=i.trips,r=[],a=0,c=!1;setInterval(()=>{if(!c&&!document.hidden&&t.fps&&(r.push(t.fps),a=Math.max(a,t.worstMs),r.length===60)){c=!0;const o=Math.round(r.reduce((l,h)=>l+h)/r.length);n("perf",{fps:o,worstMs:a})}i.trips===s+1&&n("order_done",{fare:i.fare}),s=i.trips},1e3)}const wt=i=>document.getElementById(i);Vl({icons:{Wrench:Su,Wallet:Mu,Users:vu,Pause:xu,MapPin:gu,Radio:_u,X:yu}});async function g1(){const i=await(await fetch("./map.json")).json();i.transit=await(await fetch("./routes.json")).json(),i.heights=(await(await fetch("./terrain.json")).json()).samples;const t=new fc(i).randomStart();if(!i.transit)throw Error("Missing routes");const e=new lu(t,i.transit);new URLSearchParams(location.search).has("e2e")&&Object.assign(window,{taxi:{g:t,traffic:e}});const n=qh(t),s=d1(t,e),r=l1(i,t,e),a=document.querySelector("#map canvas").getContext("2d"),c=document.querySelector("dialog"),o=new Set,l=new ru;let h=!1,f=[],u=0,d=0,p=0;function x(){const U=wt("nearby");U.hidden=h||!!t.transfer||!(t.garage||t.kiosk),U.textContent=(t.parked?"B · ":"Зупиніться · ")+(t.kiosk?"Преса · Скіни":"СТО · Покращення");const q=t.garage;if(t.detour&&(!t.damage||t.detour.name==="Преса")){wt("service").hidden=!1,wt("serviceTitle").textContent=(t.detour.name==="Преса"?"Преса":"СТО")+" · "+Math.round(ji(f))+" м",wt("serviceInfo").textContent="Скасувати маршрут",wt("serviceKey").hidden=!1,wt("serviceKey").textContent="F";return}const it=t.repairCost,at=performance.now()<p&&!it,G=t.cash>=it;wt("service").hidden=!it&&!at,wt("serviceTitle").textContent=at?"Авто відремонтовано":q?t.parked?G?"Ремонт за "+it+" ₴":"Бракує "+(it-t.cash)+" ₴":"Зупиніться на СТО":t.detour?"СТО · "+Math.round(ji(f))+" м":"До СТО · "+it+" ₴",wt("serviceInfo").textContent=at?"Кузов 100%":q&&G?"Повне відновлення":t.detour?"Скасувати маршрут до СТО":q?"Потрібно "+it+" ₴":"Прокласти маршрут",wt("serviceKey").textContent=q&&G?"T":"F",wt("serviceKey").hidden=at||!!(q&&!G&&!t.detour)}function m(U){t.transfer||h||c.open||!t.damage&&!t.detour||(U?t.repair()&&(p=performance.now()+2400,A()):t.toggleGarage(),M(!0))}wt("service").onclick=()=>m(!!t.damage&&t.detour?.name!=="Преса"&&!!t.garage&&(t.cash>=t.repairCost||!t.detour));const g=[];for(const U of[...t.garages,...t.kiosks]){const q=(U.x+500)*.032,it=(U.z-250)*.032,at=t.kiosks.includes(U)?7:14;for(let G=0;G<500;G++){const lt=q+Math.sqrt(G)*3*Math.sin(G*2.4),gt=it+Math.sqrt(G)*3*Math.cos(G*2.4);if(!g.some(Lt=>Math.abs(Lt.x-lt)<Lt.half+at+1&&Math.abs(Lt.z-gt)<17)){g.push({bay:U,x:lt,z:gt,half:at});break}}}function v(){a.resetTransform(),a.fillStyle="#212c38",a.fillRect(0,0,500,500),a.translate(250,250);const U=h?.032:1.12;h||a.rotate(-t.yaw),a.scale(U,U),a.translate(h?500:-t.x,h?-250:-t.z),a.lineCap="round",a.lineJoin="round";function q(at,G){a.strokeStyle=at,a.lineWidth=G/U,a.stroke()}a.beginPath();for(const at of i.banks){a.moveTo(...at[0]);for(const G of at)a.lineTo(...G)}if(a.fillStyle="#256183",a.fill("evenodd"),!h){a.fillStyle="#354352",a.beginPath();for(const at of t.localBuildings)if(!(Math.abs(at[0][0]-t.x)>280||Math.abs(at[0][1]-t.z)>280)){a.moveTo(...at[0]);for(let G=1;G<at.length;G++)a.lineTo(...at[G]);a.closePath()}a.fill()}if(!h){a.beginPath();for(const[at,G]of t.yardIndex.cells){const lt=Math.round(at/1e4),gt=at-lt*1e4;if(!(Math.abs(lt*100-t.x)>340||Math.abs(gt*100-t.z)>340))for(const[Lt,pt]of G)a.moveTo(...Lt),a.lineTo(...pt)}q("#415263",4)}const it=h?t.roads:t.index.at(t.x,t.z).map(at=>t.roads[at]);a.beginPath();for(const[at,G,,lt]of it)a.moveTo(at.x,at.z),a.lineTo(G.x,G.z),h||(q("#536272",Math.max(8,lt*U)),a.beginPath());if(h)q("#536272",.95);else{a.beginPath();for(const[at,G,,,,,lt]of it){if(!lt)continue;const gt=Math.hypot(G.x-at.x,G.z-at.z);if(gt<17)continue;const Lt=(at.x+G.x)/2,pt=(at.z+G.z)/2,Gt=(G.x-at.x)/gt,ge=(G.z-at.z)/gt;a.moveTo(Lt-Gt*4-ge*3,pt-ge*4+Gt*3),a.lineTo(Lt+Gt*3,pt+ge*3),a.lineTo(Lt-Gt*4+ge*3,pt-ge*4-Gt*3)}q("#b2bfd2",2.4)}if(t.phase!=="idle"||t.detour){a.beginPath(),a.moveTo(t.x,t.z);for(const at of f)a.lineTo(at.x,at.z);q(t.detour?"#67efbf":"#ffd32b",h?4:10),a.beginPath(),a.arc(t.destination.x,t.destination.z,(h?6:15)/U,0,7),a.fillStyle="#ffcc19",a.fill(),q("#fff",h?2:5)}for(const at of e.vehicles)at.line&&(a.beginPath(),a.arc(at.x,at.z,(h?1.8:6)/U,0,Math.PI*2),a.fillStyle=at.line.kind==="tram"?"#75cbff":at.line.kind==="bus"?"#96df69":"#ff9b40",a.fill());if(h){a.save(),a.scale(1/U,1/U),a.font="bold 11px Arial",a.textAlign="center",a.lineWidth=3,a.strokeStyle="#141b29",a.fillStyle="#fffcf3";for(const[at,,,G,lt]of No)a.strokeText(at,G*U,lt*U),a.fillText(at,G*U,lt*U);a.restore()}for(const{bay:at,x:G,z:lt}of g){const gt=t.kiosks.includes(at);if(a.save(),a.translate(at.x,at.z),h){const pt=G/U-500-at.x,Gt=lt/U+250-at.z;a.beginPath(),a.moveTo(0,0),a.lineTo(pt,Gt),q(gt?"#ffb352":"#67efbf",1),a.translate(pt,Gt)}h||a.rotate(t.yaw);const Lt=(h?1:2.2)/U;a.scale(Lt,Lt),a.beginPath(),a.roundRect(gt?-7:-14,-8,gt?14:28,16,5),a.fillStyle=gt?"#ffb352":"#67efbf",a.fill(),a.lineWidth=1.6,a.strokeStyle="#102a2b",a.stroke(),a.fillStyle="#102a2b",a.font="900 10px Arial",a.textAlign="center",a.fillText(gt?"П":"СТО",0,3.5),a.restore()}a.translate(t.x,t.z),a.rotate(t.yaw),a.scale((h?.29:1)/U,(h?.29:1)/U),a.beginPath(),a.moveTo(0,-29),a.lineTo(21,22),a.lineTo(0,14),a.lineTo(-21,22),a.closePath(),a.fillStyle="#439dff",a.fill(),q("#fff",(h?4:6)*U)}function M(U=!1){wt("clock").textContent=t.timeLabel;const q=performance.now();f=l.update(t,q,U),wt("reroute").hidden=q>=l.notice,x(),wt("marker").classList.toggle("service",!!t.detour),wt("damage").hidden=!t.damage,wt("damage").textContent="Кузов "+(100-t.damage)+"%";const it=t.near(t);if(wt("street").textContent=it.d>it.width/2+2?"Поза дорогою · R":it.name,it.oneWay&&it.d<=it.width/2+1){const pt=(it.b.x-it.a.x)*Math.sin(t.yaw)-(it.b.z-it.a.z)*Math.cos(t.yaw);wt("street").textContent+=pt*(t.speed<0?-1:1)<0?" · Зустрічний рух":" · Одностороння"}wt("cash").textContent=t.cash+" ₴",wt("trips").textContent=String(t.trips),wt("km").textContent=String(Math.round(Math.hypot(t.speed*Math.sin(t.yaw)+t.crash.x,-t.speed*Math.cos(t.yaw)+t.crash.z)*3.6)),wt("meters").textContent=Math.round(ji(f))+" м",wt("status").textContent={offer:"Нове замовлення",pickup:"До пасажира",ride:"До місця призначення",idle:t.paid?"Поїздку завершено":"Шукаємо замовлення…"}[t.phase],wt("price").textContent=t.phase==="idle"&&!t.paid?"":(t.phase==="idle"?"+":"")+(t.fare+t.bonus)+" ₴";const at=t.phase==="pickup"||t.phase==="ride";wt("bonus").hidden=!t.bonus&&!t.availableBonus;const G=t.bonus?"Бонус +"+t.bonus+" ₴":"",lt=at&&t.availableBonus?"Ще +"+t.availableBonus+" ₴ за "+Math.ceil(t.seconds)+" с":"";wt("bonus").textContent=[G,lt].filter(Boolean).join(" · "),wt("origin").textContent=t.from.name;const gt=Ba(t.to);wt("dest").textContent=gt?gt+" · "+t.to.name:t.to.name,t.phase==="ride"&&!t.detour&&Math.hypot(t.x-t.to.x,t.z-t.to.z)<35&&(wt("status").textContent="До узбіччя"),t.phase==="pickup"&&!t.detour&&Math.hypot(t.x-t.from.x,t.z-t.from.z)<25&&(wt("status").textContent="До узбіччя"),t.transfer&&(wt("status").textContent=t.phase==="pickup"?"Пасажир сідає":"Пасажир виходить"),wt("stops").hidden=wt("buttons").hidden=t.phase==="idle",wt("skip").hidden=t.phase!=="offer";const Lt=wt("accept");if(Lt.disabled=t.phase!=="offer"&&!t.ready,wt("buttons").hidden=t.phase==="idle"||!!t.transfer,Lt.replaceChildren(Lt.disabled?t.detour?"Замовлення активне":!t.inBay&&Math.hypot(t.x-t.target.x,t.z-t.target.z)<12?"У жовту зону":ji(f)<10?"Зупиніться":wt("meters").textContent??"":t.phase==="offer"?"Прийняти":t.phase==="pickup"?"Забрати":"Висадити"),!Lt.disabled){const pt=document.createElement("kbd");pt.textContent="E",Lt.append(pt)}v()}function S(U=!1){U&&t.phase!=="offer"||(t.action(U),A(),M())}wt("accept").onclick=()=>S(),wt("skip").onclick=()=>S(!0),wt("map").onclick=U=>{if(h&&U.target===a.canvas){const q=a.canvas.getBoundingClientRect(),it=(U.clientX-q.left)*500/q.width-250,at=(U.clientY-q.top)*500/q.height-250,G=g.find(lt=>Math.abs(it-lt.x)<=lt.half+.5&&Math.abs(at-lt.z)<=8.5)?.bay;G&&(t.detour=G,M(!0))}h=!h,wt("map").classList.toggle("big",h),o.clear(),M()};const T=wt("viewMode");function y(U){t.cameraMode=T.selectedIndex=U;try{localStorage.setItem("vinnytsia-taxi.camera",String(U))}catch{}}try{const U=Number(localStorage.getItem("vinnytsia-taxi.camera")??1);[0,1,2,3].includes(U)&&y(U)}catch{}T.onchange=()=>y(T.selectedIndex);let _=!1;const b=wt("loadGame");function C(){try{const U=localStorage.getItem(aa);if(b.disabled=!U,!U)return wt("saveInfo").textContent="Автозбереження кожні 15 с на цьому пристрої",!1;const q=JSON.parse(U);return wt("saveInfo").textContent=new Date(q.saved).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})+" · "+q.cash+" ₴ · Рейсів "+q.trips,!0}catch{return wt("saveInfo").textContent="Збереження недоступне",!1}}function A(){if(!_)try{localStorage.setItem(aa,JSON.stringify(ka(t))),C()}catch{wt("saveInfo").textContent="Не вдалося записати гру в браузері"}}function D(){wt("shop").hidden=!1,_=!1,wt("cheats").hidden=!1,wt("menuTitle").textContent="Пауза",b.textContent="Завантажити";for(const U of["saveGame","recover","resume"])wt(U).hidden=!1;c.close()}function I(U){return su(t,U)?(e.syncService(!0),e.vehicles=e.vehicles.filter(q=>!pi(t,q)),p=0,o.clear(),M(!0),D(),!0):(wt("saveInfo").textContent="Збереження пошкоджене або несумісне",!1)}wt("saveGame").onclick=A,wt("cheats").onsubmit=U=>{U.preventDefault();const q=wt("code");if(_)return;const it=t.cheat(q.value);wt("result").textContent=it?q.value.trim().toUpperCase()==="DEV"?t.dev?"DEV увімкнено":"DEV вимкнено":"Таксі відремонтовано · 100%":"Невідомий чіткод",it&&(wt("jump").hidden=!t.dev,n.show(),q.value="",M(!0),A())},b.onclick=()=>{try{I(localStorage.getItem(aa)??"")}catch{wt("saveInfo").textContent="Збереження недоступне"}},wt("newGame").onclick=()=>{confirm("Почати нову гру? Поточна зміна та її збереження будуть замінені.")&&I(JSON.stringify(ka(new fc(i).randomStart())))&&A()},window.setInterval(()=>{!c.open&&!h&&A()},Rs.autosaveMs),window.addEventListener("pagehide",()=>{A()}),document.addEventListener("visibilitychange",()=>{document.hidden&&!c.open&&A()}),c.oncancel=U=>{_&&U.preventDefault()};const N=Kh(t,()=>{M(!0),A()});function B(){const U=wt("parts");U.replaceChildren(),["Макс. швидкість","Розгін","Гальма"].forEach((q,it)=>{const at=document.createElement("button");at.disabled=t.upgrades[it]||t.cash<qe.upgradeCost[it],at.textContent=q+" +"+Math.round(100*qe.upgradeFactor[it])+"% · "+(t.upgrades[it]?"Встановлено":qe.upgradeCost[it]+" ₴"),at.onclick=()=>{t.upgrade(it)&&(B(),A(),M(!0))},U.append(at)})}wt("jump").onclick=()=>{!t.dev||t.transfer||(t.randomStart(!0),e.vehicles=e.vehicles.filter(U=>!pi(t,U)),M(!0),D(),A())},wt("nearby").onclick=()=>{if(!t.parked||h||c.open||t.transfer||!(t.garage||t.kiosk))return;wt("pause").click();const U=wt(t.kiosk?"shop":"upgrade");U.open=!0,U.scrollIntoView({block:"nearest"})},wt("pause").onclick=()=>{wt("shop").hidden=!t.parked||!t.kiosk||!!t.transfer,wt("upgrade").hidden=!t.parked||!t.garage||!!t.transfer,wt("jump").hidden=!t.dev||!!t.transfer,B(),n.show(),r(0,f),Q.capture(qr.canvas),N(),wt("result").textContent="",wt("bugResult").textContent="",C(),o.clear(),c.showModal()},wt("resume").onclick=D;function X(){if(t.transfer)return;const U=t.near(t);t.speed=0,t.crash.reset();const q=Math.atan2(U.b.x-U.a.x,U.a.z-U.b.z);for(let it=0;it<=30;it++){const at=(it%2?-1:1)*Math.ceil(it/2)*3,G=t.near({x:U.x+Math.sin(q)*at,z:U.z-Math.cos(q)*at}),{x:lt,z:gt}=G,Lt=t.path({x:lt,z:gt},t.destination).slice(1).find(Gt=>Math.hypot(Gt.x-lt,Gt.z-gt)>3)??G.b,pt={x:lt,z:gt,yaw:Math.atan2(Lt.x-lt,gt-Lt.z)};if(!t.obstacles.hit({...pt,half:t.half,side:t.side})){Object.assign(t,pt);break}}M(!0)}wt("recover").onclick=()=>{X(),c.close()},window.onblur=()=>o.clear(),window.onkeydown=U=>{if(c.open)return;const q=U.code;if(q==="Space"&&U.preventDefault(),!U.repeat){if(q==="KeyM"||h&&q==="Escape")return wt("map").click();if(!h){if(q==="Escape")return C(),U.preventDefault(),wt("pause").click();if(q==="Backquote")return H.toggle();if(q==="KeyC"&&y((t.cameraMode+1)%4),q==="KeyE"&&S(),q==="KeyX"&&t.phase==="offer"&&S(!0),q==="KeyR"&&X(),q==="KeyB")return wt("nearby").click();q==="KeyF"&&m(!1),q==="KeyT"&&m(!0),o.add(q)}}},window.onkeyup=U=>o.delete(U.code);for(const U of document.querySelectorAll("nav button")){const q=U.dataset.code??"";U.onpointerdown=it=>{U.setPointerCapture(it.pointerId),o.add(q)},U.onlostpointercapture=()=>o.delete(q)}const Z=(U,q)=>Number(o.has(U)||o.has(q));document.addEventListener("visibilitychange",()=>{u=performance.now()});const H=h1(qr.info),Q=f1(t,o,H.stats);m1(t,H.stats),wt("fpsToggle").onclick=()=>H.toggle(),wt("bug").onsubmit=async U=>{U.preventDefault();const q=wt("bugText"),it=wt("bugSend");it.disabled=!0,wt("bugResult").textContent="Надсилаю…",wt("bugResult").textContent=await Q.send(q.value),it.disabled=!1,q.value=""};function Y(U){H.frame(U);const q=u?Math.max(0,(U-u)/1e3):0,it=Math.min(Rs.maxFrameSeconds,q);if(u=U,s(!c.open&&!h&&!document.hidden,Z("KeyW","ArrowUp")-Z("KeyS","ArrowDown")),!c.open&&!h&&!document.hidden){t.tickClock(q);const at=t.transfer;t.step(it,Z("KeyW","ArrowUp")-Z("KeyS","ArrowDown"),Z("KeyD","ArrowRight")-Z("KeyA","ArrowLeft"),o.has("Space")),at&&!t.transfer&&(n.paid(),A(),M(!0)),U>d&&(M(),d=U+Rs.hudIntervalMs),r(it,f),Q.sample(U)}requestAnimationFrame(Y)}if(M(),Y(performance.now()),wt("loading").hidden=!0,C()){_=!0,wt("shop").hidden=!0,wt("cheats").hidden=!0,wt("menuTitle").textContent="Вінниця · Таксі",b.textContent="Продовжити";for(const U of["saveGame","recover","resume"])wt(U).hidden=!0;c.showModal()}}g1().catch(i=>{wt("loading").textContent=/webgl/i.test(String(i))?"Перевірте підтримку WebGL 2 та оновіть сторінку.":"Не вдалося завантажити місто. Оновіть сторінку. "+(i instanceof Error?i.message:""),console.error(i)});
