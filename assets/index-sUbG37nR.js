(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function Jh(i){const t="https://api-production-c9871c0d.up.railway.app/api/events".replace(/events$/,"leaderboard");function e(v){const M=document.querySelector(v);if(!M)throw Error(v);return M}const n=e("#ranking"),s=e("#nick"),r=e("#sort"),a=e("#scores"),c=e("#participation"),o="taxi.ranking.v1";let l=crypto.randomUUID(),h="",f=[];try{const v=JSON.parse(localStorage.getItem(o)??"null");v&&(l=v.driver,h=typeof v.nick=="string"?v.nick:"",s.value=h,f=Array.isArray(v.pending)?v.pending:[])}catch{}function u(){try{localStorage.setItem(o,JSON.stringify({driver:l,nick:h,pending:f}))}catch{c.textContent="Не вдалося зберегти профіль"}}function d(){c.textContent=t?i.assisted?"Зміна з читами поза рейтингом":h?h+" · "+(f.length?"Очікують надсилання · "+f.length:"Участь увімкнена"):"Участь вимкнена":"Рейтинг доступний в онлайн-версії"}let p=!1;async function x(){if(!(!t||!h||p)){p=!0;try{for(;f.length;){const v=f[0],M=await fetch(t,{method:"POST",body:JSON.stringify({driver:l,...v}),keepalive:!0});if(!M.ok&&M.status!==400)break;f[0]===v&&f.shift(),u()}}catch{}finally{p=!1,d()}}}let g=0;async function m(){if(d(),!t||!n.open)return;const v=++g;a.textContent="Завантажую…";try{await x();const M=await fetch(t+"?sort="+r.value,{cache:"no-store"});if(!M.ok)throw Error();const S=await M.json();if(v!==g)return;a.textContent=S.length?"":"Поки немає поїздок",S.forEach((E,y)=>{const _=document.createElement("div");for(const b of[y+1+". "+E.name,E.earned+" ₴",E.trips+" рейс."]){const C=document.createElement("span");C.textContent=b,_.append(C)}a.append(_)})}catch{v===g&&(a.textContent="Рейтинг тимчасово недоступний")}}return n.ontoggle=m,r.onchange=m,e("#profile").onsubmit=v=>{v.preventDefault();const M=s.value.trim();if(M&&!/^[-\p{L}\p{N} _'’]{2,20}$/u.test(M)){c.textContent="Введіть 2–20 літер або цифр";return}h=M,h||(f=[]),u(),m()},window.addEventListener("online",x),x(),{show:m,paid(){t&&h&&!i.assisted&&i.paid&&(f.push({ride:i.rideId,amount:i.fare+i.bonus,name:h}),u(),x())}}}const Cn={maxSpeed:26,speedLossAtFullDamage:17,acceleration:10,accelerationLossAtFullDamage:6,counterAcceleration:22,settleRate:16,brake:32,coast:6,steering:1.95,steeringLossAtFullDamage:.85},Kh=4,Ni={road:1,cobblestone:.86,unpaved:.58,yard:.7,roadside:.64,offroad:.38},qe={baseFare:45,farePerMeter:.16,pickupBonus:.1,rideBonus:.15,bonusSeconds:12,bonusMetersPerSecond:10,repairPerDamagePoint:2,farDistrictChance:.25,paintPrices:[0,80,130,180,230,300,350,400],upgradeCost:[350,250,300],upgradeFactor:[.18,.25,.15],kioskRange:18},Cs={gameSecondsPerRealSecond:15,maxFrameSeconds:.08,hudIntervalMs:90,autosaveMs:15e3,maxPixelRatio:1.6},sa={traceSeconds:30,traceHz:5},Oo=[["Вишенька",-4160,655,-4400,1300],["Центр",-96,159,-200,-650],["Замостя",1796,-936,2500,-1150],["Вокзал",2810,-638,3700,-370],["Старе місто",1142,1493,1300,1500],["П’ятничани",-580,-1742,-1450,-2200],["Поділля",-1839,1653,-1900,1690],["Академічний",-3505,3146,-3505,3146],["Сабарів",-1377,4072,-1377,4072],["Тяжилів",4990,-1758,4990,-1758],["Корея",-1974,-1147,-2400,-920],["Пирогово",-5615,1903,-5615,2120],["Малі хутори",3490,2322,3800,2530],["Барський",-5760,-258,-5760,-400],["Київська",346,-2379,600,-3080],["Електромережа",-2869,2311,-2650,2340]];function ka(i){let t=1250,e="";for(const[n,s,r]of Oo){const a=Math.hypot(i.x-s,i.z-r);a<t&&(t=a,e=n)}return e}class $h{items=[];get size(){return this.items.length}push(t,e){const n=this.items;let s=n.length;for(;s;){const r=s-1>>1;if(n[r][0]<=t)break;n[s]=n[r],s=r}n[s]=[t,e]}pop(){const t=this.items,e=t[0][1],n=t.pop();let s=0;for(;t.length;){let r=2*s+1;if(r>=t.length||(r+1<t.length&&t[r+1][0]<t[r][0]&&r++,t[r][0]>=n[0]))break;t[s]=t[r],s=r}return t.length&&(t[s]=n),e}}const Fs=-26.5;function zl(i){const t=new Map;for(const e of i)for(let n=1;n<e.length;n++){const s=e[n-1],r=e[n];for(let a=Math.floor(Math.min(s[1],r[1])/20);a<=Math.floor(Math.max(s[1],r[1])/20);a++)t.has(a)||t.set(a,[]),t.get(a)?.push([s,r])}return(e,n)=>{let s=!1;for(const[[r,a],[c,o]]of t.get(Math.floor(n/20))??[])a>n!=o>n&&e<r+(n-a)*(c-r)/(o-a)&&(s=!s);return s}}function Qh(i,t,e,n){for(const s of i){const[r,a]=s[0],[c,o]=s[s.length-1],l=((t-r)*(c-r)+(e-a)*(o-a))/((c-r)**2+(o-a)**2);if(l<-.25||l>1.25)continue;const h=Math.abs((t-r)*(o-a)-(e-a)*(c-r))/Math.hypot(c-r,o-a),f=Math.max(0,Math.min(1,(18-h)/5,(l+.25)*4,(1.25-l)*4));if(f>0)return n+(-20-n)*f}return n}const Bl={taxi:"Таксі",car:"Легковики",tram:"Трамваї",trolleybus:"Тролейбуси",bus:"Автобуси"},Ar=[{name:"Заводський",cost:qe.paintPrices[0],color:0},{name:"М’ята",cost:qe.paintPrices[1],color:2537880},{name:"Вишня",cost:qe.paintPrices[2],color:11805509},{name:"Лагуна",cost:qe.paintPrices[3],color:1207245},{name:"Аметист",cost:qe.paintPrices[4],color:8736974},{name:"Графіт",cost:qe.paintPrices[5],color:3159875},{name:"Швейцарський",cost:qe.paintPrices[6],color:1396887},{name:"Чеський",cost:qe.paintPrices[7],color:13185837}];class Jr{owned=[];selected={taxi:0,car:0,tram:0,trolleybus:0,bus:0};color(t,e){return Ar[this.selected[t]].color||e}price(t,e){return this.owned.includes(t+e)?0:Ar[e].cost}equip(t,e,n){const s=this.price(e,n);return t.cash<s?!1:(t.cash-=s,s&&this.owned.push(e+n),this.selected[e]=n,!0)}static load(t){const e=new Jr;if(!t||!Array.isArray(t.owned))return e;for(const n of Object.keys(Bl))for(let s=1;s<Ar.length;s++)t.owned.includes(n+s)&&(e.owned.push(n+s),t.selected?.[n]===s&&(e.selected[n]=s));return e}}function jh(i,t){const e=document.querySelector("#category"),n=document.querySelector("#paints");if(!e||!n)throw Error("Shop unavailable");for(const[r,a]of Object.entries(Bl))e.add(new Option(a,r));const s=()=>{const r=e.value;n.replaceChildren();const a=document.createElement("small");a.textContent="Баланс · "+i.cash+" ₴",n.append(a),Ar.forEach(({name:c,color:o},l)=>{if(l>=6&&(r==="taxi"||r==="car"))return;const h=i.paint.price(r,l),f=i.paint.selected[r]===l,u=document.createElement("button"),d=document.createElement("i");d.style.background=l?"#"+o.toString(16).padStart(6,"0"):"linear-gradient(120deg,#ffcc19 50%, #206ac0 50%)",l>=6&&(d.style.background="linear-gradient("+(l===6?"#fff":"#ffdeb0")+" 50%, #"+o.toString(16)+" 50%)");const p=document.createElement("b");p.textContent=f?"Обрано":h?"Купити · "+h+" ₴":"Одягнути",u.disabled=f||h>i.cash,u.classList.toggle("selected",f),u.append(d,c,p),u.onclick=()=>{i.paint.equip(i,r,l)&&(t(),s())},n.append(u)})};return e.onchange=s,s}const tu=2.48;function eu(i,t){const e=+(tu*(t?1:1.5)).toFixed(2);return Number.isFinite(i)?Math.max(i,e):e}const nu=(i,t,e=100)=>Math.floor(i/e)*1e4+Math.floor(t/e);class pi{cells=new Map;add(t,e,n,s=e,r=n,a=0){for(let c=Math.floor((Math.min(e,s)-a)/100);c<=Math.floor((Math.max(e,s)+a)/100);c++)for(let o=Math.floor((Math.min(n,r)-a)/100);o<=Math.floor((Math.max(n,r)+a)/100);o++){const l=c*1e4+o;this.cells.has(l)||this.cells.set(l,[]),this.cells.get(l)?.push(t)}}at(t,e){return this.cells.get(nu(t,e))??[]}}function iu(i,t,e){let n=!1;for(let s=0;s<i.length;s++){const[r,a]=i[s],[c,o]=i[(s+1)%i.length],l=c-r,h=o-a;a>e!=o>e&&t<r+l*(e-a)/h&&(n=!n);const f=Math.max(0,Math.min(1,((t-r)*l+(e-a)*h)/(l*l+h*h||1)));if((t-r-f*l)**2+(e-a-f*h)**2<1.38**2)return!0}return n}function su(i){const t=zl(i.banks??[]),e=new pi;for(const[,n]of i.buildings){const s=n.map(a=>a[0]),r=n.map(a=>a[1]);e.add(n,Math.min(...s),Math.min(...r),Math.max(...s),Math.max(...r),2)}return(n,s)=>{if(n<-8e3||n>7e3||s<-6e3||s>6500||e.at(n,s).some(r=>iu(r,n,s)))return!0;if(i.banks?.length&&s>=-5757&&s<4926)return t(n,s);for(const r of i.water)for(let a=1;a<r.length;a++){const[c,o]=r[a-1],[l,h]=r[a];if(Math.abs(s-o)>Math.abs(h-o)+65||Math.abs(n-c)>Math.abs(l-c)+65)continue;const f=Math.max(0,Math.min(1,((n-c)*(l-c)+(s-o)*(h-o))/((l-c)**2+(h-o)**2||1)));if((c+(l-c)*f-n)**2+(o+(h-o)*f-s)**2<64**2)return!0}return!1}}function ra(i,t){const e=new pi;for(const n of i)for(let s=1;s<n.length;s++){const r=n[s-1],a=n[s];e.add([r,a],...r,...a,t)}return e}function aa(i,t,e){let n=1/0;for(const[[s,r],[a,c]]of i.at(t,e)){const o=a-s,l=c-r,h=Math.max(0,Math.min(1,((t-s)*o+(e-r)*l)/(o*o+l*l||1)));n=Math.min(n,(t-s-h*o)**2+(e-r-h*l)**2)}return Math.sqrt(n)}function gi(i,t){const e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>(i.half+t.half+1)**2)return;let s=1/0,r=0,a=0;const c=Math.cos(i.yaw),o=Math.sin(i.yaw),l=Math.cos(t.yaw),h=Math.sin(t.yaw),f=Math.abs(c*l+o*h),u=Math.abs(o*l-c*h);function d(p,x,g){const m=e*p+n*x,v=g-Math.abs(m);return v<=0?!1:(v<s&&(s=v,r=m<0?-p:p,a=m<0?-x:x),!0)}if(d(c,o,i.side+t.side*f+t.half*u)&&d(-o,c,i.half+t.half*f+t.side*u)&&d(l,h,t.side+i.side*f+i.half*u)&&d(-h,l,t.half+i.half*f+i.side*u))return{x:r,z:a,depth:s}}function ru(i,t){const e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>(i.half+1)**2)return;const s=Math.cos(i.yaw),r=Math.sin(i.yaw);let a=e*s+n*r,c=n*s-e*r;a-=Math.max(-i.side,Math.min(i.side,a)),c-=Math.max(-i.half,Math.min(i.half,c));const o=Math.hypot(a,c);if(!(o>=t.radius))return o?{x:(a*s-c*r)/o,z:(a*r+c*s)/o,depth:t.radius-o}:{x:0,z:0,depth:t.radius}}class kl extends pi{insert(t,e,n){this.add({x:t,z:e,radius:n},t,e,t,e,4)}}class au{fixed=new kl;chunks=new Map;vehicles=()=>[];hit(t,e){for(const n of this.vehicles()){if(n===e)continue;const s=gi(t,n);if(s)return{...s,other:n}}for(const n of[this.fixed,...this.chunks.values()])for(const s of n.at(t.x,t.z)){const r=ru(t,s);if(r)return{...r,other:s}}}}class Gl{x=0;z=0;spin=0;dents=[];mass=1;reset(){this.x=this.z=this.spin=0}get drift(){return Math.hypot(this.x,this.z)+3*Math.abs(this.spin)}decay(t){const e=Math.exp(-3.8*t);this.x*=e,this.z*=e,this.spin*=e,this.drift<.06&&this.reset()}}function dc(i,t){return((i.speed??0)*Math.sin(i.yaw)+(i.crash?.x??0))*t.x+(-(i.speed??0)*Math.cos(i.yaw)+(i.crash?.z??0))*t.z}function pc(i,t,e,n,s){const r=i.crash;if(!r)return;const a=Math.cos(i.yaw),c=Math.sin(i.yaw),o=e.x*a+e.z*c,l=e.z*a-e.x*c,h=Math.abs(o)>Math.abs(l),f=(g,m)=>Math.max(-m,Math.min(g,m)),u=h?-Math.sign(o)*i.side:f((t.x-i.x)*a+(t.z-i.z)*c,i.side*.85),d=h?f((t.z-i.z)*a-(t.x-i.x)*c,i.half*.85):-Math.sign(l)*i.half,p=n/r.mass;r.x+=p*e.x,r.z+=p*e.z,r.spin=f(r.spin+(u*l-d*o)*p*.085,2.4);const x=Math.min(.52,(s-2.5)*.026);if(x>0){const g=r.dents.find(m=>m.side===h&&Math.hypot(m.x-u,m.z-d)<.7);g?g.depth=Math.min(.56,g.depth+x):r.dents.length<16&&r.dents.push({x:u,z:d,side:h,depth:x})}}function zo(i,t,e){const n="yaw"in t,s=(n?dc(t,e):0)-dc(i,e);if(s<2)return;const r=i.crash?.mass??1,a=n&&t.crash?1/t.crash.mass:0,c=1.28*s/(1/r+a);pc(i,t,e,c*.28,s),n&&a&&pc(t,i,{x:-e.x,z:-e.z},c,s)}const Zt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);class ji{curb;links=[];incoming=[];x;z;name;constructor(t,e,n){this.x=t,this.z=e,this.name=n}}function mi(i){return i.slice(1).reduce((t,e,n)=>t+Zt(e,i[n]),0)}class mc{x=-372;z=42;yaw=1.816;crash=new Gl;half=2.36;side=1.06;obstacles=new au;speed=0;trips=0;cash=0;localBuildings=[];garages=[];kiosks=[];get kiosk(){return this.kiosks.find(t=>Zt(this,t)<=qe.kioskRange||this.detour===t&&Zt(this,this.near(t))<=5)}dev=!1;assisted=!1;rideId=crypto.randomUUID();upgrades=[!1,!1,!1];upgrade(t){const e=qe.upgradeCost[t];return!this.garage||!this.parked||!e||this.upgrades[t]||this.cash<e?!1:(this.upgrades[t]=!0,this.cash-=e,!0)}detour;get destination(){return this.detour??this.waypoint??this.target}waypoint;setWaypoint(t){const e=this.near(t),n=(r,a)=>{const c=Zt(r,a)||1,o=new ji(e.x,e.z,e.name),l=(a.x-r.x)/c,h=(a.z-r.z)/c;return o.curb={start:r,end:a,ux:l,uz:h,offset:0},o};let s=n(e.a,e.b);if(!e.oneWay){const r=n(e.b,e.a);mi(this.path(this,r))<mi(this.path(this,s))&&(s=r)}this.waypoint=s}reachWaypoint(){this.waypoint&&Zt(this,this.waypoint)<15&&(this.waypoint=void 0)}get damage(){return Math.min(100,Math.ceil(this.crash.dents.reduce((t,e)=>t+e.depth,0)*44))}get repairCost(){return this.damage*qe.repairPerDamagePoint}get garage(){return this.garages.find(t=>Zt(this,t)<=12)}get parked(){return Math.abs(this.speed)<.25&&this.crash.drift<.15}toggleGarage(){if(this.detour){this.detour=void 0;return}this.damage&&(this.detour=this.garages.reduce((t,e)=>Zt(this,t)<Zt(this,e)?t:e))}repair(){const t=this.repairCost;return!this.garage||!this.parked||!t||this.cash<t?!1:(this.cash-=t,this.fixCar(),!0)}clock=8*3600;paint=new Jr;tickClock(t){this.clock=(this.clock+t*Cs.gameSecondsPerRealSecond)%86400}get timeLabel(){return[Math.floor(this.clock/3600),Math.floor(this.clock/60)%60].map(t=>String(t).padStart(2,"0")).join(":")}cheat(t){return t.trim().toUpperCase()==="DEV"?(this.assisted=!0,this.dev=!this.dev,!0):t.trim().toUpperCase()!=="FIX"?!1:(this.assisted=!0,this.fixCar(),!0)}fixCar(){this.crash.dents.length=0,this.crash.reset(),this.speed=0,this.detour=void 0}fare=0;paid=!1;bonus=0;seconds=0;get availableBonus(){return this.seconds>0?Math.round(this.fare*(this.phase==="pickup"?qe.pickupBonus:qe.rideBonus)):0}startClock(){this.seconds=Math.ceil(qe.bonusSeconds+mi(this.path(this,this.target))/qe.bonusMetersPerSecond)}phase="offer";timer=0;from;to;roads=[];stops=[];index=new pi;blocked;candidates=[];railIndex;yardIndex;crossings;rails(t,e){return aa(this.railIndex,t,e)}yard(t,e){return aa(this.yardIndex,t,e)}cameraMode=1;steer=0;water;bridges;onBridge(t,e){return aa(this.bridges,t,e)<.1}mapTracks;constructor(t){this.kiosks=t.buildings.filter(o=>o[2].name==="Преса").map(([,o])=>new ji(o.reduce((l,h)=>l+h[0],0)/o.length,o.reduce((l,h)=>l+h[1],0)/o.length,"Преса")),this.mapTracks=t.tracks,this.water=zl(t.banks??[]),this.bridges=ra(t.bridges??[],20),this.railIndex=ra(t.tracks,8),this.yardIndex=ra(t.yards??[],4),this.crossings=t.transit?[...t.transit.crossings,...t.transit.signals]:[],this.blocked=su(t);const e=new Map;function n(o,l){const h=String(o);return e.has(h)||e.set(h,new ji(...o,l)),e.get(h)}for(const[o,l,h,f,u,d,p,x]of t.roads){const g=n(o,h),m=n(l,h);g.links.push(m),m.incoming.push(g),p||(m.links.push(g),g.incoming.push(m)),this.roads.push([g,m,h,eu(f,p),u,d,p,x])}const s=this.near(this).a,r=new Set([s]);for(const o of r)for(const l of[...o.links,...o.incoming])r.add(l);const a=new Set([s]),c=new Set([s]);for(const o of a)for(const l of o.links)a.add(l);for(const o of c)for(const l of o.incoming)c.add(l);this.roads=this.roads.filter(([o])=>r.has(o)),this.roads.forEach(([o,l],h)=>{this.index.add(h,o.x,o.z,l.x,l.z,260)}),this.stops=[...a].filter(o=>c.has(o)&&o.name!=="Проїзд"),this.candidates=this.roads.filter(([o,l,h,f])=>h!=="Проїзд"&&!h.includes("міст")&&!this.onBridge((o.x+l.x)/2,(o.z+l.z)/2)&&f>=5&&Zt(o,l)>=38&&c.has(o)&&a.has(o)&&c.has(l)&&a.has(l)),this.garages=[[-177,90],[-1729,846],[-4681,808],[2568,-609],[1501,1997],[213,-2402],[4271,456],[-3592,-2695],[2175,-1647],[-5900,1150],[-3500,1350],[-2700,-700],[-950,-1550],[-4800,-850],[-1100,2700],[350,3550],[3250,2100],[900,-4100],[3900,-2250],[5500,-850],[1200,-620]].map(([o,l])=>{const h={x:o,z:l};return this.stops.reduce((f,u)=>Zt(f,h)<Zt(u,h)?f:u)}),this.from=this.pickupAt(this,!0),this.to=s,this.offer(!0)}randomStart(t=!1){const e=Math.floor(Math.random()*this.candidates.length);for(let n=0;n<this.candidates.length;n++){const s=this.candidates[(n+e)%this.candidates.length];if(Zt(s[0],s[1])<92||s[3]<5.5)continue;const r=this.makeBay(s,!s[6]&&Math.random()<.5);if(!r?.curb)continue;const{ux:a,uz:c}=r.curb,o=r.x-a*34,l=r.z-c*34;if([0,5,12,20,28,34].some(f=>{const u={x:o+f*a,z:l+f*c};return this.near(u).a!==s[0]||this.blocked(u.x,u.z)||this.rails(u.x,u.z)<2.9}))continue;const h=Math.atan2(a,-c);if(!(t&&(Math.hypot(o-this.x,l-this.z)<500||this.obstacles.hit({x:o,z:l,yaw:h,side:this.side,half:this.half}))))return this.x=o,this.z=l,this.yaw=h,t?(this.speed=0,this.crash.reset(),this):(this.from=r,this.offer(!0),this)}return this}clearance(t,e){let n=1/0;for(const s of this.index.at(t,e)){const[r,a,,c]=this.roads[s],o=a.x-r.x,l=a.z-r.z,h=Math.max(0,Math.min(1,((t-r.x)*o+(e-r.z)*l)/(o*o+l*l)));n=Math.min(n,Math.sqrt((t-r.x-o*h)**2+(e-r.z-l*h)**2)-c/2)}return n}get grip(){if(this.dev)return 1;const t=this.near(this);return t.d<=t.width/2||this.clearance(this.x,this.z)<=0?["sand","ground","dirt","unpaved","gravel"].includes(t.surface)?Ni.unpaved:["cobblestone","sett","paving_stones"].includes(t.surface)?Ni.cobblestone:Ni.road:this.yard(this.x,this.z)<2?Ni.yard:t.d<=t.width/2+2.8?Ni.roadside:Ni.offroad}near(t,e){const n=e===void 0?0:Math.sin(e),s=e===void 0?0:-Math.cos(e);let r=1/0,a=0,c=0,o=0;const l=this.index.at(t.x,t.z);for(const v of l.length?l:this.roads.keys()){const[M,S]=this.roads[v],E=S.x-M.x,y=S.z-M.z,_=Math.min(1,Math.max(0,((t.x-M.x)*E+(t.z-M.z)*y)/(E*E+y*y))),b=M.x+_*E,C=M.z+_*y,A=(b-t.x)**2+(C-t.z)**2+(e===void 0?0:4*(n*y-s*E)**2/(E*E+y*y));(A<r||Math.abs(A-r)<1e-4&&this.roads[a][2]==="Проїзд"&&this.roads[v][2]!=="Проїзд")&&(r=A,a=v,c=b,o=C)}const[h,f,u,d,p,x,g,m]=this.roads[a];return{a:h,b:f,name:u,width:d,source:p,surface:x,oneWay:g,lanes:m,x:c,z:o,d:e===void 0?Math.sqrt(r):Math.hypot(c-t.x,o-t.z)}}path(t,e){if(this.kiosks.includes(e)){const d=this.near(e);return[...this.path(t,d.oneWay||Zt(d.a,e)<Zt(d.b,e)?d.a:d.b),{x:d.x,z:d.z}]}if(e.curb){const{start:d,end:p,ux:x,uz:g}=e.curb,m=this.near(t),v=(e.x-t.x)*x+(e.z-t.z)*g;return Zt(t,e)<8||(m.a===d&&m.b===p||m.b===d&&m.a===p)&&v>=0?[t,e]:[...this.path(t,d),e]}const n=this.near(t),{a:s,b:r,oneWay:a}=n,c=a&&Zt(n,s)>.05?[r]:[s,r],o=new Map(c.map(d=>[d,Zt(n,d)])),l=new $h,h=new Map,f=(d,p)=>l.push(p+Zt(d,e),[d,p]);for(const d of c)f(d,o.get(d));for(;l.size;){const[d,p]=l.pop();if(!(p>o.get(d))){if(d===e)break;for(const x of d.links){const g=p+Zt(d,x);g<(o.get(x)??1/0)&&(o.set(x,g),h.set(x,d),f(x,g))}}}const u=[];for(let d=e;d;d=h.get(d))u.unshift(d);return n.d>.2?[t,{x:n.x,z:n.z},...u]:[t,...u]}offer(t=!1){this.rideId=crypto.randomUUID(),this.paid=!1;const e=s=>s[Math.floor(Math.random()*s.length)];t||(this.from=this.pickupAt(this));const n=!t&&Math.random()<qe.farDistrictChance?e(Oo.filter(([,s,r])=>Math.hypot(s-this.from.x,r-this.from.z)>1200)):void 0;this.to=this.dropoff(this.from,n?.[0]),this.fare=qe.baseFare+Math.round(mi(this.path(this.from,this.to))*qe.farePerMeter),this.bonus=0,this.seconds=0,this.phase="offer"}makeBay([t,e,n,s],r){const a=r?e:t,c=r?t:e,o=Zt(t,e),l=(c.x-a.x)/o,h=(c.z-a.z)/o,f=s/2-1.25,u=(t.x+e.x)/2-h*f,d=(t.z+e.z)/2+l*f,p=new ji(u,d,n);if(!(this.blocked(u-h*2.7,d+l*2.7)||this.clearance(u-h*2.7,d+l*2.7)<.6||this.crossings.some(([x,g])=>(u-x)**2+(d-g)**2<144))&&![-5,0,5].some(x=>{const g={x:u+x*l,z:d+x*h},m=this.near(g);return m.a!==t||m.b!==e||this.rails(g.x,g.z)<2.9||this.yard(g.x,g.z)<3||this.blocked(g.x,g.z)}))return p.curb={start:a,end:c,ux:l,uz:h,offset:f},p}pickupAt(t,e=!1){const n=this.candidates.filter(([r,a,c])=>{const o=Math.hypot((r.x+a.x)/2-t.x,(r.z+a.z)/2-t.z);return e?c==="Соборна вулиця"&&r.x>t.x&&o<160:o>=55&&o<550});e&&n.sort((r,a)=>Zt(r[0],t)-Zt(a[0],t));const s=e?0:Math.floor(Math.random()*n.length);for(let r=0;r<n.length;r++){const a=n[(r+s)%n.length],c=!a[6]&&Zt(a[1],t)<Zt(a[0],t),o=this.makeBay(a,c);if(o&&(!this.from||Zt(o,this.from)>10))return o}return this.dropoff(new ji(t.x,t.z,""))}dropoff(t,e,n=!1){const s=this.candidates.filter(([a,c,o])=>{const l={x:(a.x+c.x)/2,z:(a.z+c.z)/2};return o!==t.name&&Zt(t,l)>200&&(e?ka(l)===e:n||Zt(t,l)<800)}),r=Math.floor(Math.random()*s.length);for(let a=0;a<s.length;a++){const[c,o,l,h,,,f]=s[(r+a)%s.length],u=!f&&Zt(o,t)<Zt(c,t);for(const d of f?[!1]:[u,!u]){const p=this.makeBay([c,o,l,h],d);if(p&&Zt(p,t)>180&&(!e||ka(p)===e))return p}}if(e)return this.dropoff(t);if(!n)return this.dropoff(t,void 0,!0);throw Error("No suitable curb")}transfer;get inBay(){const t=this.target.curb;if(!t)return Zt(this,this.target)<10;const e=this.x-this.target.x,n=this.z-this.target.z;return Math.abs(e*t.ux+n*t.uz)<=4.5&&Math.abs(e*t.uz-n*t.ux)<=1.1}get target(){return this.phase==="ride"?this.to:this.from}get ready(){return!this.transfer&&this.inBay&&this.parked}action(t=!1){if(!this.transfer){if(this.phase==="offer")this.paid=!1,this.phase=t?"idle":"pickup",this.timer=3,t||this.startClock();else if(this.phase!=="idle"&&this.ready){const e=this.target.curb;if(!e)return;const n=e.ux*Math.sin(this.yaw)-e.uz*Math.cos(this.yaw)>=0?1:-1,s=this.target.x-e.uz*2.7,r=this.target.z+e.ux*2.7,a=this.x+n*1.6*Math.cos(this.yaw)-.93*Math.sin(this.yaw),c=this.z+n*1.6*Math.sin(this.yaw)+.93*Math.cos(this.yaw),o=Math.max(.65,Math.hypot(s-a,r-c)/1.85);this.transfer={elapsed:0,walk:o,side:n},this.speed=0,this.crash.reset()}}}finishTransfer(){this.transfer=void 0,this.bonus+=this.availableBonus,this.phase==="pickup"?(this.phase="ride",this.startClock()):(this.cash+=this.fare+this.bonus,this.paid=!0,this.seconds=0,this.trips++,this.phase="idle",this.timer=4)}step(t,e,n,s){if(this.steer=n,this.transfer){this.transfer.elapsed+=t,this.transfer.elapsed>=this.transfer.walk+1.6&&this.finishTransfer();return}this.seconds=Math.max(0,this.seconds-t),this.phase==="idle"&&(this.timer-=t,this.timer<=0&&this.offer());const r=this.damage/100,a=this.grip,c=p=>this.upgrades[p]?1+qe.upgradeFactor[p]:1,o=Cn.maxSpeed*c(0)-Cn.speedLossAtFullDamage*r,l=o*a,h=(Cn.acceleration*c(1)-Cn.accelerationLossAtFullDamage*r)*a,f=this.speed;if(this.speed=s||!e?Math.sign(f)*Math.max(0,Math.abs(f)-t*(s?Cn.brake*c(2):Cn.coast)):Math.max(Math.min(-9*a,f+t*Cn.settleRate),Math.min(Math.min(o,Math.max(l,f-t*Cn.settleRate)),f+e*t*(e*f<0?Cn.counterAcceleration:h))),!this.speed&&!this.crash.drift)return;const u=n*(Cn.steering-Cn.steeringLossAtFullDamage*r)*Math.max(-1,Math.min(1,this.speed/4)),d=Math.max(1,Math.ceil(t*(this.crash.drift+Math.abs(this.speed)+3*Math.abs(u))/.12));for(let p=0;p<d&&(this.speed||this.crash.drift);p++)this.move(t/d,u+this.crash.spin),this.crash.decay(t/d)}move(t,e){const{x:n,z:s,half:r,side:a}=this,c={x:n,z:s,half:r,side:a,yaw:this.yaw+e*t};e&&this.obstacles.hit(c)&&(c.yaw=this.yaw),this.yaw=c.yaw;const o=this.speed*t;let l=Math.sin(this.yaw)*o+this.crash.x*t,h=-Math.cos(this.yaw)*o+this.crash.z*t;const f=(d,p)=>{if(c.x=d,c.z=p,this.obstacles.hit(c))return!1;const x=this.near(c);return x.d<x.width/2-1||!this.blocked(d,p)};c.x=n+l,c.z=s+h;const u=this.obstacles.hit(c);if(u){const d=Math.min(0,l*u.x+h*u.z),p=Math.abs(d)/(Math.hypot(l,h)||1),x=Math.min(0,this.crash.x*u.x+this.crash.z*u.z);zo(this,u.other,u),this.crash.x-=x*u.x,this.crash.z-=x*u.z,l-=d*u.x,h-=d*u.z,this.speed=p>.86?0:this.speed*(1-p*p),f(n+l,s+h)?(this.x+=l,this.z+=h):this.speed=0;return}f(n+l,s+h)?(this.x+=l,this.z+=h):(f(n+l,s)?this.x+=l:f(n,s+h)&&(this.z+=h),this.speed*=.42)}}const oa="vinnytsia-taxi.shift.v1";function Ui(i){return{x:i.x,z:i.z}}function Ga(i){const{x:t,z:e,yaw:n,trips:s,cash:r,fare:a,phase:c,bonus:o,seconds:l,timer:h,from:f,to:u}=i,d=u.curb;if(!d)throw Error("Missing drop-off");return{version:1,rideId:i.rideId,assisted:i.assisted,dev:i.dev,upgrades:i.upgrades,kiosk:i.kiosks.indexOf(i.detour),paid:i.paid,paint:i.paint,clock:i.clock,saved:Date.now(),x:t,z:e,yaw:n,trips:s,cash:r,fare:a,phase:c,bonus:o,seconds:l,timer:h,from:{...Ui(f),start:f.curb&&Ui(f.curb.start),end:f.curb&&Ui(f.curb.end)},to:{...Ui(u),name:u.name,start:Ui(d.start),end:Ui(d.end)},garage:i.detour?i.garages.indexOf(i.detour):-1,dents:i.crash.dents.map(p=>({...p}))}}function ou(i,t){try{const e=JSON.parse(t),{x:n,z:s,yaw:r,trips:a,cash:c,fare:o,phase:l,bonus:h,seconds:f,timer:u,from:d,to:p,garage:x,dents:g}=e,m=e.clock===void 0?28800:e.clock;if(!Number.isFinite(m)||m<0||m>=86400||e.version!==1||![n,s,r,a,c,o,h,f,u,p.x,p.z,e.saved].every(Number.isFinite)||n<-8e3||n>7e3||s<-6e3||s>6500||![c,a,o,h].every(I=>Number.isSafeInteger(I)&&I>=0)||!["offer","pickup","ride","idle"].includes(l)||!Array.isArray(g)||g.length>16||g.some(I=>![I.x,I.z,I.depth].every(Number.isFinite)||I.depth<0||I.depth>.56||typeof I.side!="boolean")||!Number.isInteger(x)||x<-1||x>=i.garages.length)return!1;const v=(I,D)=>I.x===D.x&&I.z===D.z;let M;if(d.start&&d.end){const I=d.start,D=d.end,z=i.candidates.find(([W,Z,,,,,G])=>v(W,I)&&v(Z,D)||!G&&v(Z,I)&&v(W,D));if(!z||(M=i.makeBay(z,v(z[1],I)),!M||!Number.isFinite(d.x)||!Number.isFinite(d.z)||Math.hypot(M.x-d.x,M.z-d.z)>6))return!1}else i.stops.some(I=>v(I,d))&&(M=i.pickupAt(d));const S=i.candidates.find(([I,D,z,,,,W])=>z===p.name&&(v(I,p.start)&&v(D,p.end)||!W&&v(D,p.start)&&v(I,p.end)));if(!M||!S)return!1;const[E,y]=v(S[0],p.start)?[S[0],S[1]]:[S[1],S[0]],_=Math.hypot(y.x-E.x,y.z-E.z),b=(y.x-E.x)/_,C=(y.z-E.z)/_,A=S[3]/2-1.25,N=new ji((E.x+y.x)/2-C*A,(E.z+y.z)/2+b*A,p.name);return Math.hypot(N.x-p.x,N.z-p.z)>6?!1:(N.curb={start:E,end:y,ux:b,uz:C,offset:A},Object.assign(i,{rideId:typeof e.rideId=="string"?e.rideId:crypto.randomUUID(),assisted:!!e.assisted||!!e.dev,dev:!!e.dev,upgrades:[0,1,2].map(I=>e.upgrades?.[I]===!0),paid:l==="idle"&&e.paid===!0&&a>0,paint:Jr.load(e.paint),clock:m,x:n,z:s,yaw:r,trips:a,cash:c,fare:o,phase:l,bonus:h,seconds:f,timer:u,from:M,to:N,detour:i.garages[x]??i.kiosks[e.kiosk],speed:0,transfer:void 0}),i.crash.reset(),i.crash.dents=g,!0)}catch{return!1}}class cu{route=[];target;edge;next=0;notice=0;update(t,e,n=!1){if(!t.detour&&!t.waypoint&&t.phase==="idle")return this.target=void 0,this.route=[],this.notice=0,this.route;const{a:s,b:r,x:a,z:c,d:o}=t.near(t),l=this.target!==t.destination;if(!l&&!n&&e<this.next)return this.route;const h=this.edge?.includes(s)&&this.edge.includes(r),f=this.route.some((u,d)=>u===s&&this.route[d+1]===r||u===r&&this.route[d+1]===s);if(!l&&!n&&!h&&!f&&Zt(t,t.destination)>10&&(this.notice=e+2200),(l||n)&&(this.notice=0),!h||l||n)this.route=t.path(t,t.destination),this.edge=[s,r];else{const u=this.route.filter(p=>"links"in p),d=this.route[0];Zt(d,t)>12||e>=this.recheck?(this.route=t.path(t,t.destination),this.recheck=e+1600):this.route=o>.2?[{x:t.x,z:t.z},{x:a,z:c},...u]:[{x:t.x,z:t.z},...u]}return this.target=t.destination,this.next=e+450,this.route}recheck=0}function Hl(i){const t=i.near({x:-895,z:-541});return i.path({x:-384.8,z:-433.5},t.b).map(({x:e,z:n})=>[e,n])}function gc(i,t,e){const n=new Map;function s([h,f]){const u=h+","+f;let d=n.get(u);return d||(d={x:h,z:f,incoming:[],cost:1/0},n.set(u,d)),d}function r(h,f){let u=s(h[0]);for(const d of h.slice(1)){const p=s(d);if(u===p)continue;const x=Zt(u,p);p.incoming.push([u,x]),u.incoming.push([p,x*f]),u=p}}const a=Hl(i);if(e)for(const h of i.mapTracks)r(h,8);else r(a,6);for(const h of t.routes)h.kind===(e?"tram":"trolleybus")&&r(h.path,6);const c=e?{x:-2500,z:70}:s(a.at(-1)),o=[...n.values()].reduce((h,f)=>Zt(h,c)<Zt(f,c)?h:f),l=[o];o.cost=0;for(const h of l)for(const[f,u]of h.incoming)f.cost>h.cost+u&&(f.cost=h.cost+u,f.next=h,l.push(f));return h=>{let f=n.get(h.x+","+h.z);const u=[];if(!f||!Number.isFinite(f.cost))return u;for(;f;)u.push(f),f=f.next;return u}}function lu(i){return["5","10"].includes(i)?18:["1","6","6а","6a"].includes(i.toLowerCase())?90:48}function Vl(i,t,e){return i.oneWay&&i.lanes>1?i.width*(.5-((e?0:t%i.lanes)+.5)/i.lanes):i.width<=4.2?0:i.width/2-(e?1.52:1.28)}function Ha(i,t){const e=t*(i.width/2+.63),n=t*1.9;return{x:i.x+Math.cos(i.yaw)*e-Math.sin(i.yaw)*n,z:i.z+Math.sin(i.yaw)*e+Math.cos(i.yaw)*n}}const Bo=(i,t)=>(i+t.offset)%32,hu=i=>i<16?"green":i<19?"yellow":"red";function uu(i,t){const e=Bo(t,i),n=(Math.min(1,Math.max(0,(e-20)/10))-.5)*(i.width+2),s=Math.floor((t+i.offset)/32)%2?1:-1;return{x:i.x+Math.cos(i.yaw)*n*s,z:i.z+Math.sin(i.yaw)*n*s,yaw:i.yaw+s*Math.PI/2,moving:e>=20&&e<30}}function ts(i,t){return Math.atan2(t.x-i.x,i.z-t.z)}class ca{points=[];length=0;at=[];stops=[];constructor(t,e=[]){for(const n of t){const s=this.points.at(-1),r=s?Zt(s,n):0;s&&r<.1||(this.points.push(n),this.length+=r,this.at.push(this.length))}for(const[n,s]of e){const{s:r,d:a}=this.project({x:n,z:s});a<15&&!this.stops.some(c=>Math.abs(r-c)<32)&&this.stops.push(r)}}project(t){let e=0,n=1/0;for(let s=1;s<this.points.length;s++){const r=this.points[s-1],a=this.points[s],c=this.at[s]-this.at[s-1],o=Math.max(0,Math.min(1,((t.x-r.x)*(a.x-r.x)+(t.z-r.z)*(a.z-r.z))/(c*c))),l=Math.hypot(r.x+(a.x-r.x)*o-t.x,r.z+(a.z-r.z)*o-t.z);l<n&&(e=this.at[s-1]+o*c,n=l)}return{s:e,d:n}}sample(t){t=Math.min(this.length,Math.max(0,t));let e=1;for(;e<this.at.length-1&&t>this.at[e];)e++;const n=this.points[e-1],s=this.points[e],r=(t-this.at[e-1])/(this.at[e]-this.at[e-1]);return{x:n.x+(s.x-n.x)*r,z:n.z+(s.z-n.z)*r}}}class Js{returning=!1;crash=new Gl;offset={x:0,z:0,yaw:0};skid(t,e){const{crash:n,offset:s}=this;if(!n.drift&&!s.x&&!s.z&&!s.yaw)return;const r=Math.max(1,Math.ceil(e*(n.drift+8)/.11)),a=e/r;for(let c=0;c<r;c++){const o=n.drift>.8?0:Math.min(1,a*2.2),l=a*n.x-s.x*o,h=a*n.z-s.z*o,f=a*n.spin-s.yaw*o,u={x:this.x+l,z:this.z+h,yaw:this.yaw+f,half:this.half,side:this.side},d=t.obstacles.hit(u,this);if(d||t.blocked(u.x,u.z)&&t.near(u).d>4){d&&n.drift>2&&zo(this,d.other,d),n.reset();break}this.x+=l,this.z+=h,this.yaw+=f,s.x+=l,s.z+=h,s.yaw+=f,n.decay(a)}}x=0;z=0;yaw=0;speed=0;wait=0;lane=0;lateral=0;half;side;track;s;line;id;constructor(t,e,n,s){this.track=t,this.s=e,this.id=n,this.line=s,this.crash.mass=s?.kind==="tram"?35:s?12:1,this.side=s?1.29:1,this.half=s?s.kind==="tram"?7.09:5.79:2.06}place(t,e=!1,n=1/60){const{track:s,s:r,half:a}=this,c=s.sample(r),o=ts(s.sample(r-a),s.sample(r+a)),l=o-(this.yaw-this.offset.yaw);if(this.yaw=e||this.line?o:this.yaw-this.offset.yaw+Math.max(-1.6*n,Math.min(1.6*n,Math.atan2(Math.sin(l),Math.cos(l)))),this.line?.kind!=="tram"){const h=t.near(c,o),u=Vl(h,this.id,!!this.line)-this.lane,d=Math.min(1.55,this.speed*.25),p=Math.max(-d,Math.min(d,u*2));this.lateral=e?0:this.lateral+(p-this.lateral)*(1-Math.exp(-n*5)),this.lane+=e?u:Math.max(-d,Math.min(d,this.lateral))*n}this.x=c.x+Math.cos(this.yaw)*this.lane,this.z=c.z+Math.sin(this.yaw)*this.lane}}class fu{fleet=[];night=!1;network;syncService(t=!1){const e=this.g.clock<18e3;if(e===this.night&&!t)return;if(this.night=e,t||!e){if(this.vehicles=this.vehicles.filter(a=>!a.line),!e)for(const{line:a,track:c,s:o,id:l}of this.fleet){const h=new Js(c,o,l,a);h.place(this.g,!0),Zt(this.g,h)>18&&!this.vehicles.some(f=>gi(f,h))&&this.vehicles.push(h)}return}const n=gc(this.g,this.network,!0),s=gc(this.g,this.network,!1),r=this.g.near({x:-895,z:-541}).b;for(const a of this.vehicles){if(!a.line)continue;const c=a.track.sample(a.s),o=a.track.at.findIndex(u=>u>a.s),l=a.track.points[o<0?a.track.points.length-1:o],h=a.line.kind==="bus"?this.g.path(l,r):a.line.kind==="tram"?n(l):s(l);a.returning=!0;const f=new ca([c,...h]);f.length>0&&(a.track=f,a.s=0),a.wait=0}}platforms=[];stopIndex=new pi;addPlatform(t,e,n){const s=this.g,r=ts(t.sample(e-5),t.sample(e+5)),a=Math.sin(r),c=-Math.cos(r),o=t.sample(e),l=n.kind==="tram",h=s.near(o,r);if(!l&&h.d>20||s.onBridge(o.x,o.z))return;const f=(n.kind==="tram"?"Т":n.kind==="bus"?"А":"Тр")+n.ref,u=l||h.d>h.width/2?o:h;for(const d of l?[3.25,4,5,6,7,8,9,10,11,12,2.55]:[h.width/2+1.6,h.width/2+2.6,h.width/2+3.6,4,6,9,12,14]){const p=u.x-c*d,x=u.z+a*d,g=this.stopIndex.at(p,x).find(m=>Zt(m,{x:p,z:x})<10&&Math.abs((m.x-p)*c-(m.z-x)*a)<1.2&&(m.x-o.x)*-c+(m.z-o.z)*a>1.5&&Math.cos(m.yaw-r)>.5);if(g)return g.refs.add(f),g;for(const m of[!0,!1])for(const v of[0,4,-4,8,-8,12,-12]){const M={x:p+a*v,z:x+c*v,yaw:r,full:m,refs:new Set([f])};if(!((M.x-o.x)*-c+(M.z-o.z)*a<1.6||this.stopIndex.at(M.x,M.z).some(S=>Zt(S,M)<(m?6:3.4)))&&!(m?[-2.4,-1,0,1,2.4]:[0]).some(S=>{const E=M.x+S*a,y=M.z+S*c;return s.clearance(E,y)<(m?1.2:.5)||s.rails(E,y)<(m?3:2.45)||s.yard(E,y)<3||s.water(E,y)||s.blocked(E,y)||this.lights.some(_=>Zt(_,{x:E,z:y})<_.width/2+2)})){if(l){const S=t.sample(Math.max(0,Math.min(t.length,e+v)));if((M.x-S.x)*-c+(M.z-S.z)*a<(m?2.8:2.45))continue}return this.platforms.push(M),this.stopIndex.add(M,M.x,M.z,M.x,M.z,24),M}}}}time=0;vehicles=[];lights=[];signals=new pi;sidewalks=new pi;g;seed=57;random(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}constructor(t,e){this.network=e,this.g=t,t.obstacles.vehicles=()=>this.vehicles;for(const[n,s]of[[-306.28,56.93],...e.signals,...e.crossings]){const r=t.near({x:n,z:s});if(r.d>5||this.signals.at(n,s).some(o=>Zt(o,{x:n,z:s})<42))continue;let a={x:r.x,z:r.z,yaw:ts(r.a,r.b),width:r.width,offset:Math.abs(Math.floor(n/100))%15},c=!1;for(const o of[0,4,-4,7,-7,10,-10,13,-13,16,-16,20,-20]){const l=t.near({x:r.x+Math.sin(a.yaw)*o,z:r.z-Math.cos(a.yaw)*o});if(l.d>2||t.onBridge(l.x,l.z))continue;const h={...a,x:l.x,z:l.z,width:l.width,yaw:ts(l.a,l.b)};if([-1,1].every(f=>{const u=Ha(h,f),d=f*(h.width/2+1);return t.clearance(h.x+Math.cos(h.yaw)*d,h.z+Math.sin(h.yaw)*d)>.3&&t.clearance(u.x,u.z)>.3&&!t.blocked(u.x,u.z)&&t.rails(u.x,u.z)>2.35&&t.yard(u.x,u.z)>2&&!t.water(u.x,u.z)})){a=h,c=!0;break}}if(c){this.lights.push(a);for(const o of[-1,1]){const l=Ha(a,o);t.rails(l.x,l.z)>2.35&&t.obstacles.fixed.insert(l.x,l.z,.11)}this.signals.add(a,a.x,a.z,a.x,a.z,65)}}for(const[n,s,r,a]of t.roads){if(r.includes("міст")||t.onBridge((n.x+s.x)/2,(n.z+s.z)/2))continue;const c=Zt(n,s);for(let o=12;o<c-8;o+=16+this.random()*30){const l={x:n.x+(s.x-n.x)*o/c,z:n.z+(s.z-n.z)*o/c,width:a,yaw:ts(n,s),offset:this.random()*32};this.sidewalks.add(l,l.x,l.z,l.x,l.z,140)}}for(const n of[...e.routes].sort((s,r)=>Number([2024176,2003642].includes(r.id))-Number([2024176,2003642].includes(s.id)))){const s=new ca(n.path.map(([c,o])=>({x:c,z:o})),n.stops);s.stops.sort((c,o)=>c-o),s.stops=s.stops.map(c=>{for(const o of[0,8,-8,16,-16,24,-24,32,-32,40,-40,48,-48,56,-56]){const l=Math.max(.1,Math.min(s.length,c+o)),h=this.addPlatform(s,l,n);if(!h)continue;const f=s.project(h).s;return Math.abs(f-l)<=12?Math.max(.1,f):l}return Math.max(.1,c)}).sort((c,o)=>c-o).filter((c,o,l)=>!o||c-l[o-1]>12);const r=Math.ceil(s.length/(n.kind==="tram"?1800:n.kind==="bus"?2400:lu(n.ref)*60/15*7.5)),a=n.id===2003642?s.project({x:-339,z:46}).s:n.id===2024176?s.project({x:-256,z:65}).s:this.random()*s.length;for(let c=0;c<r;c++){const o=new Js(s,(a+c*s.length/r)%s.length,this.vehicles.length,n);o.place(t,!0),!this.vehicles.some(l=>Zt(l,o)<18)&&Zt(t,o)>18&&this.vehicles.push(o)}}for(const{line:n,track:s,s:r,id:a}of this.vehicles)n&&this.fleet.push({line:n,track:s,s:r,id:a});this.fill()}fill(){const t=this.g,e=t.index.at(t.x,t.z);if(e.length)for(let n=0;n<32&&this.vehicles.filter(s=>!s.line).length<26;n++){const[s,r,,,,,a]=t.roads[e[Math.floor(this.random()*e.length)]],c=this.random()>.5||a?[s,r]:[r,s];for(let h=0;h<20;h++){const f=c.at(-1),u=c[c.length-2],d=f.links.filter(p=>p!==u&&(f.x-u.x)*(p.x-f.x)+(f.z-u.z)*(p.z-f.z)>-.65*Zt(u,f)*Zt(p,f));if(!d.length)break;c.push(d[Math.floor(this.random()*d.length)])}const o=new ca(c);if(o.length<55)continue;const l=new Js(o,this.random()*Math.min(110,o.length*.45),Math.floor(this.random()*1e4));l.place(t,!0),!(Zt(l,t)<45||this.vehicles.some(h=>Zt(h,l)<15))&&this.vehicles.push(l)}}step(t){this.syncService();const e=Math.ceil(t/.05);for(let n=0;n<e;n++)this.advance(t/e)}advance(t){this.time+=t;const e=[...this.vehicles,this.g],n=new pi;for(const s of e)n.add(s,s.x,s.z,s.x,s.z,52);for(const s of this.vehicles){if(s.skid(this.g,t),s.crash.drift>.8)continue;if(s.wait>0){s.wait-=t;continue}let r=s.line?10:9+s.id%5;const a=Math.sin(s.yaw),c=-Math.cos(s.yaw),o=x=>(x.x-s.x)*a+(x.z-s.z)*c,l=x=>Math.abs((x.x-s.x)*c-(x.z-s.z)*a);for(const x of this.signals.at(s.x,s.z)){const g=o(x)-s.half-2.5;g>=-.05&&g<30&&l(x)<x.width/2+1&&Bo(this.time,x)>=16&&(r=Math.min(r,Math.max(0,g*1.6)))}const h=[];for(const x of n.at(s.x,s.z)){if(x===s||Math.abs(x.x-s.x)>48||Math.abs(x.z-s.z)>48)continue;h.push(x);const g=o(x);if(g<=0||l(x)>=s.side+x.side+.12)continue;const m=Math.cos(s.yaw-x.yaw);if(Math.abs(m)<.75&&x!==this.g)continue;const v=g-s.half-x.half-1.25;r=Math.min(r,Math.max(0,Math.min(v*1.4,Math.sqrt(Math.max(0,8*v)))))}if(s.line?.kind!=="tram"&&h.length){for(const x of h){if(!(x instanceof Js)||x.line?.kind!=="tram"||Zt(x,s)>36)continue;const g=Math.sin(x.yaw),m=-Math.cos(x.yaw),v=(s.x-x.x)*g+(s.z-x.z)*m;if(v<-x.half-s.half-1)continue;const M=Math.abs(a*m-c*g)>.32,S=x.half+s.half+1;if(M&&v>-S&&v<S+Math.max(3,x.speed*2.6)){const E=(s.x-x.x)*m-(s.z-x.z)*g,y=-E/(a*m-c*g);if(y>0&&y<20&&Math.abs(E)>x.side+s.half+.3){const _=Math.abs(E)-x.side-s.half-1;r=Math.min(r,Math.max(0,_*1.4))}}}if(!s.line&&r>0)for(let x=1;x<=12;x+=2){const g=s.track.sample(s.s+x),m=ts(s.track.sample(s.s+x-s.half),s.track.sample(s.s+x+s.half)),v={x:g.x+Math.cos(m)*s.lane,z:g.z+Math.sin(m)*s.lane,yaw:m,half:s.half+.45,side:s.side+.13};if(h.some(M=>o(M)>0&&M!==this.g&&gi(v,M))){r=Math.min(r,Math.max(0,(x-1)*1.25));break}}}for(const x of s.track.stops)x>s.s&&(r=Math.min(r,Math.max(.7,(x-s.s)*1.3)));s.speed=Math.min(r,s.speed+t*(s.line?2.3:3.6));const f={s:s.s,x:s.x,z:s.z,yaw:s.yaw,lane:s.lane,lateral:s.lateral};s.s+=s.speed*t;const u=s.track.stops.find(x=>x>f.s&&x<=s.s);u!==void 0&&(s.s=u);const d=u===void 0&&!!s.line&&!s.returning&&s.s>=s.track.length;d&&(s.s=0),s.place(this.g,d,t),d||(s.x+=s.offset.x,s.z+=s.offset.z,s.yaw+=s.offset.yaw);const p=d?e.some(x=>x!==s&&gi(s,x)):du(s,f,h);p?(Object.assign(s,f),typeof p=="object"&&p.other===this.g&&zo(s,p.other,p),s.speed=0):d?s.offset={x:0,z:0,yaw:0}:u!==void 0&&(s.wait=Kh,s.speed=0)}this.vehicles=this.vehicles.filter(s=>s.line?!s.returning||s.s<s.track.length:s.s<s.track.length&&Zt(s,this.g)<340),Math.floor(this.time*2)!==Math.floor((this.time-t)*2)&&this.fill()}}function du(i,t,e){if(!e.length)return!1;const n=i.yaw-t.yaw,s=Math.atan2(Math.sin(n),Math.cos(n)),r=Math.max(1,Math.ceil((Zt(i,t)+(i.half+1)*Math.abs(s))/.35)),a={...t,half:i.half,side:i.side};for(let c=1;c<=r;c++){const o=c/r;a.x=t.x+(i.x-t.x)*o,a.z=t.z+(i.z-t.z)*o,a.yaw=t.yaw+s*o;for(const l of e){const h=gi(a,l);if(h)return{...h,other:l}}}return!1}const Wl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Xl=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{t[s]!=null&&n.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Xl(s);n.appendChild(r)}),n},pu=(i,t={})=>{const n={...Wl,...t};return Xl(["svg",n,i])};const mu=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const xc=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const gu=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const xu=i=>{const t=gu(i);return t.charAt(0).toUpperCase()+t.slice(1)};const _u=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),_c=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],vc=(i,{nameAttr:t,icons:e,attrs:n})=>{const s=i.getAttribute(t);if(s==null)return;const r=xu(s),a=e[r];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const c=_u(i),o=xc(c)||xc(n)?{}:{"aria-hidden":"true"},l={...Wl,"data-lucide":s,...o,...n,...c},h=_c(c),f=_c(n),u=mu("lucide",`lucide-${s}`,...h,...f);u&&Object.assign(l,{class:u});const d=pu(a,l);return i.parentNode?.replaceChild(d,i)};const vu=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const Mu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Su=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];const yu=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];const bu=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];const Eu=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const wu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const ql=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:s}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(a=>vc(a,{nameAttr:t,icons:i,attrs:e})),s&&Array.from(n.querySelectorAll("template")).forEach(c=>ql({icons:i,nameAttr:t,attrs:e,root:c.content,inTemplates:s})),t==="data-lucide"){const a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(c=>vc(c,{nameAttr:"icon-name",icons:i,attrs:e})))}};const ko="188",Tu=0,Mc=1,Au=2,Ps=1,Ru=2,Ts=3,Ai=0,xn=1,Nn=2,ns=0,Ls=1,Sc=2,yc=3,bc=4,Cu=5,es=100,Pu=101,Lu=102,Iu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,Yl=204,Zl=205,zu=206,Bu=207,ku=208,Gu=209,Hu=210,Vu=211,Wu=212,Xu=213,qu=214,Va=0,Wa=1,Xa=2,Os=3,qa=4,Ya=5,Za=6,Ja=7,Jl=0,Yu=1,Zu=2,ri=0,Kl=1,$l=2,Ql=3,jl=4,th=5,eh=6,nh=7,ih=300,xi=301,Ri=302,Rr=303,Cr=304,Ur=1e3,ni=1001,Ka=1002,Ye=1003,la=1004,Ec=1005,gn=1006,Ju=1007,ss=1008,yn=1009,sh=1010,rh=1011,zs=1012,Go=1013,Wn=1014,bn=1015,Xn=1016,Ho=1017,Vo=1018,rs=1020,ah=35902,oh=35899,ch=1021,lh=1022,Hn=1023,oi=1026,ti=1027,Wo=1028,Xo=1029,Ci=1030,qo=1031,Yo=1033,Pr=33776,Lr=33777,Ir=33778,Dr=33779,$a=35840,Qa=35841,ja=35842,to=35843,eo=36196,no=37492,io=37496,so=37488,ro=37489,Fr=37490,ao=37491,oo=37808,co=37809,lo=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,xo=37817,_o=37818,vo=37819,Mo=37820,So=37821,yo=36492,bo=36494,Eo=36495,wo=36283,To=36284,Or=36285,Ao=36286,Ku=3200,Ro=0,$u=1,di="",Ke="srgb",zr="srgb-linear",Br="linear",Fe="srgb",ha=7680,Qu=519,ju=512,tf=513,ef=514,hh=515,nf=516,sf=517,uh=518,fh=519,dh=35044,wc="300 es",Un=2e3,Bs=2001;function rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){const i=kr("canvas");return i.style.display="block",i}const Tc={};function Gr(...i){const t="THREE."+i.shift();console.log(t,...i)}function ph(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=ph(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Pe(...i){i=ph(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){const t=i.join(" ");t in Tc||(Tc[t]=!0,re(...i))}function of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const cf={[Va]:Va,[Xa]:Za,[qa]:qa,[Os]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:Os};class Ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ac=1234567;const Is=Math.PI/180,as=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Zo(i,t){return(i%t+t)%t}function lf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function hf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function uf(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function ff(i,t=1){return t-Math.abs(Zo(i,t*2)-t)}function df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gf(i,t){return i+Math.random()*(t-i)}function xf(i){return i*(.5-Math.random())}function _f(i){i!==void 0&&(Ac=i);let t=Ac+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vf(i){return i*Is}function Mf(i){return i*as}function Sf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Hr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bf(i,t,e,n,s){const r=Math.cos,a=Math.sin,c=r(e/2),o=a(e/2),l=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(c*h,o*f,o*u,c*l);break;case"YZY":i.set(o*u,c*h,o*f,c*l);break;case"ZXZ":i.set(o*f,o*u,c*h,c*l);break;case"XZX":i.set(c*h,o*p,o*d,c*l);break;case"YXY":i.set(o*d,c*h,o*p,c*l);break;case"ZYZ":i.set(o*p,o*d,c*h,c*l);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Kr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ko(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Kr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Rc={DEG2RAD:Is,RAD2DEG:as,generateUUID:ci,clamp:Se,euclideanModulo:Zo,mapLinear:lf,inverseLerp:hf,lerp:Ds,damp:uf,pingpong:ff,smoothstep:df,smootherstep:pf,randInt:mf,randFloat:gf,randFloatSpread:xf,seededRandom:_f,degToRad:vf,radToDeg:Mf,isPowerOfTwo:Sf,ceilPowerOfTwo:yf,floorPowerOfTwo:Hr,setQuaternionFromProperEuler:bf,normalize:Ko,denormalize:Jo},cc=class cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cc.prototype.isVector2=!0;let xt=cc;class hs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,c){let o=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||o!==u||l!==d||h!==p){let g=o*u+l*d+h*p+f*x;g<0&&(u=-u,d=-d,p=-p,x=-x,g=-g);let m=1-c;if(g<.9995){const v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,c=Math.sin(c*v)/M,o=o*m+u*c,l=l*m+d*c,h=h*m+p*c,f=f*m+x*c}else{o=o*m+u*c,l=l*m+d*c,h=h*m+p*c,f=f*m+x*c;const v=1/Math.sqrt(o*o+l*l+h*h+f*f);o*=v,l*=v,h*=v,f*=v}}t[e]=o,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const c=n[s],o=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=c*p+h*f+o*d-l*u,t[e+1]=o*p+h*u+l*f-c*d,t[e+2]=l*p+h*d+c*u-o*f,t[e+3]=h*p-c*f-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,o=Math.sin,l=c(n/2),h=c(s/2),f=c(r/2),u=o(n/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],c=e[5],o=e[9],l=e[2],h=e[6],f=e[10],u=n+c+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>c&&n>f){const d=2*Math.sqrt(1+n-c-f);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(c>f){const d=2*Math.sqrt(1+c-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{const d=2*Math.sqrt(1+f-n-c);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,c=e._x,o=e._y,l=e._z,h=e._w;return this._x=n*h+a*c+s*l-r*o,this._y=s*h+a*o+r*c-n*l,this._z=r*h+a*l+n*o-s*c,this._w=a*h-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-e;if(c<.9995){const l=Math.acos(c),h=Math.sin(l);o=Math.sin(o*l)/h,e=Math.sin(e*l)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const lc=class lc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,c=t.z,o=t.w,l=2*(a*s-c*n),h=2*(c*e-r*s),f=2*(r*n-a*e);return this.x=e+o*l+a*f-c*h,this.y=n+o*h+c*l-r*f,this.z=s+o*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,c=e.y,o=e.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lc.prototype.isVector3=!0;let B=lc;const ua=new B,Cc=new hs,hc=class hc{constructor(t,e,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,o,l)}set(t,e,n,s,r,a,c,o,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=c,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],M=s[4],S=s[7],E=s[2],y=s[5],_=s[8];return r[0]=a*x+c*v+o*E,r[3]=a*g+c*M+o*y,r[6]=a*m+c*S+o*_,r[1]=l*x+h*v+f*E,r[4]=l*g+h*M+f*y,r[7]=l*m+h*S+f*_,r[2]=u*x+d*v+p*E,r[5]=u*g+d*M+p*y,r[8]=u*m+d*S+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8];return e*a*h-e*c*l-n*r*h+n*c*o+s*r*l-s*a*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8],f=h*a-c*l,u=c*o-h*r,d=l*r-a*o,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(c*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-c*e)*x,t[6]=d*x,t[7]=(n*o-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,c){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+t,-s*l,s*o,-s*(-l*a+o*c)+c+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fa.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hc.prototype.isMatrix3=!0;let le=hc;const fa=new le,Pc=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){const i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}const Ae=Ef();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Fi;class wf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=kr("canvas")),Fi.width=t.width,Fi.height=t.height;const s=Fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tf=0;class $o{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(da(s[a].image)):r.push(da(s[a]))}else r=da(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}let Af=0;const pa=new B;class un extends Ii{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=ni,s=ni,r=gn,a=ss,c=Hn,o=yn,l=un.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ci(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pa).x}get height(){return this.source.getSize(pa).y}get depth(){return this.source.getSize(pa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=ih;un.DEFAULT_ANISOTROPY=1;const uc=class uc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Se(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,l=o[0],h=o[4],f=o[8],u=o[1],d=o[5],p=o[9],x=o[2],g=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,S=(d+1)/2,E=(m+1)/2,y=(h+u)/4,_=(f+x)/4,b=(p+g)/4;return M>S&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=_/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uc.prototype.isVector4=!0;let Ve=uc;class Rf extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=t,o.height=e,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends Rf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mh extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cf extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Zr=class Zr{constructor(t,e,n,s,r,a,c,o,l,h,f,u,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,o,l,h,f,u,d,p,x,g)}set(t,e,n,s,r,a,c,o,l,h,f,u,d,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=c,m[13]=o,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,p=c*h,x=c*f;e[0]=o*h,e[4]=-o*f,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-c*o,e[2]=x-u*l,e[6]=p+d*l,e[10]=a*o}else if(t.order==="YXZ"){const u=o*h,d=o*f,p=l*h,x=l*f;e[0]=u+x*c,e[4]=p*c-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-c,e[2]=d*c-p,e[6]=x+u*c,e[10]=a*o}else if(t.order==="ZXY"){const u=o*h,d=o*f,p=l*h,x=l*f;e[0]=u-x*c,e[4]=-a*f,e[8]=p+d*c,e[1]=d+p*c,e[5]=a*h,e[9]=x-u*c,e[2]=-a*l,e[6]=c,e[10]=a*o}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=c*h,x=c*f;e[0]=o*h,e[4]=p*l-d,e[8]=u*l+x,e[1]=o*f,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=c*o,e[10]=a*o}else if(t.order==="YZX"){const u=a*o,d=a*l,p=c*o,x=c*l;e[0]=o*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-c*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){const u=a*o,d=a*l,p=c*o,x=c*l;e[0]=o*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=c*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pf,t,Lf)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),li.crossVectors(n,vn),li.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),li.crossVectors(n,vn)),li.normalize(),Ks.crossVectors(vn,li),s[0]=li.x,s[4]=Ks.x,s[8]=vn.x,s[1]=li.y,s[5]=Ks.y,s[9]=vn.y,s[2]=li.z,s[6]=Ks.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],S=n[11],E=n[15],y=s[0],_=s[4],b=s[8],C=s[12],A=s[1],N=s[5],I=s[9],D=s[13],z=s[2],W=s[6],Z=s[10],G=s[14],tt=s[3],X=s[7],it=s[11],mt=s[15];return r[0]=a*y+c*A+o*z+l*tt,r[4]=a*_+c*N+o*W+l*X,r[8]=a*b+c*I+o*Z+l*it,r[12]=a*C+c*D+o*G+l*mt,r[1]=h*y+f*A+u*z+d*tt,r[5]=h*_+f*N+u*W+d*X,r[9]=h*b+f*I+u*Z+d*it,r[13]=h*C+f*D+u*G+d*mt,r[2]=p*y+x*A+g*z+m*tt,r[6]=p*_+x*N+g*W+m*X,r[10]=p*b+x*I+g*Z+m*it,r[14]=p*C+x*D+g*G+m*mt,r[3]=v*y+M*A+S*z+E*tt,r[7]=v*_+M*N+S*W+E*X,r[11]=v*b+M*I+S*Z+E*it,r[15]=v*C+M*D+S*G+E*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],c=t[5],o=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=o*d-l*u,M=c*d-l*f,S=c*u-o*f,E=a*d-l*h,y=a*u-o*h,_=a*f-c*h;return e*(x*v-g*M+m*S)-n*(p*v-g*E+m*y)+s*(p*M-x*E+m*_)-r*(p*S-x*y+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],c=t[9],o=t[2],l=t[6],h=t[10];return e*(a*h-c*l)-n*(r*h-c*o)+s*(r*l-a*o)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*c-n*a,M=e*o-s*a,S=e*l-r*a,E=n*o-s*c,y=n*l-r*c,_=s*l-r*o,b=h*x-f*p,C=h*g-u*p,A=h*m-d*p,N=f*g-u*x,I=f*m-d*x,D=u*m-d*g,z=v*D-M*I+S*N+E*A-y*C+_*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/z;return t[0]=(c*D-o*I+l*N)*W,t[1]=(s*I-n*D-r*N)*W,t[2]=(x*_-g*y+m*E)*W,t[3]=(u*y-f*_-d*E)*W,t[4]=(o*A-a*D-l*C)*W,t[5]=(e*D-s*A+r*C)*W,t[6]=(g*S-p*_-m*M)*W,t[7]=(h*_-u*S+d*M)*W,t[8]=(a*I-c*A+l*b)*W,t[9]=(n*A-e*I-r*b)*W,t[10]=(p*y-x*S+m*v)*W,t[11]=(f*S-h*y-d*v)*W,t[12]=(c*C-a*N-o*b)*W,t[13]=(e*N-n*C+s*b)*W,t[14]=(x*M-p*E-g*v)*W,t[15]=(h*E-f*M+u*v)*W,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,c=t.y,o=t.z,l=r*a,h=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,h*c+n,h*o-s*a,0,l*o-s*c,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,c=e._z,o=e._w,l=r+r,h=a+a,f=c+c,u=r*l,d=r*h,p=r*f,x=a*h,g=a*f,m=c*f,v=o*l,M=o*h,S=o*f,E=n.x,y=n.y,_=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+S)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(u+m))*y,s[6]=(g+v)*y,s[7]=0,s[8]=(p+M)*_,s[9]=(g-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length();const c=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);const l=1/a,h=1/c,f=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=a,n.y=c,n.z=o,this}makePerspective(t,e,n,s,r,a,c=Un,o=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(c===Un)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(c===Bs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,c=Un,o=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,x;if(o)p=1/(a-r),x=a/(a-r);else if(c===Un)p=-2/(a-r),x=-(a+r)/(a-r);else if(c===Bs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zr.prototype.isMatrix4=!0;let Oe=Zr;const Oi=new B,Pn=new Oe,Pf=new B(0,0,0),Lf=new B(1,1,1),li=new B,Ks=new B,vn=new B,Ic=new Oe,Dc=new hs;class _i{constructor(t=0,e=0,n=0,s=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let If=0;const Nc=new B,zi=new hs,Zn=new Oe,$s=new B,ps=new B,Df=new B,Nf=new hs,Uc=new B(1,0,0),Fc=new B(0,1,0),Oc=new B(0,0,1),zc={type:"added"},Uf={type:"removed"},Bi={type:"childadded",child:null},ma={type:"childremoved",child:null};let ga=!0,xa=!0;class Qe extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new B,e=new _i,n=new hs,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new le}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=ga,this.matrixWorldAutoUpdate=xa,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Uc,t)}rotateY(t){return this.rotateOnAxis(Fc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Nc.copy(t).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uc,t)}translateY(t){return this.translateOnAxis(Fc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ps,$s,this.up):Zn.lookAt($s,ps,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Zn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uf),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const o=c.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){const f=o[l];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(t.materials,this.material[o]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const o=this.animations[c];s.animations.push(r(t.animations,o))}}if(e){const c=a(t.geometries),o=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(c){const o=[];for(const l in c){const h=c[l];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ga}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ga=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xa=t}}Qe.DEFAULT_UP=new B(0,1,0);class tn extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ff={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const c=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Si={h:0,s:0,l:0};function va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class oe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Zo(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=va(a,r,t+1/3),this.g=va(a,r,t),this.b=va(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Ae.workingToColorSpace(ln.copy(this),t),Math.round(Se(ln.r*255,0,255))*65536+Math.round(Se(ln.g*255,0,255))*256+Math.round(Se(ln.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),c=Math.min(n,s,r);let o,l;const h=(c+a)/2;if(c===a)o=0,l=0;else{const f=a-c;switch(l=h<=.5?f/(a+c):f/(2-a-c),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return t.h=o,t.s=l,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ke){Ae.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Si),Ln.s===0&&(Ln.h=Si.h),Si.s===0&&(Si.h=Ln.h);const n=Ds(Ln.h,Si.h,e),s=Ds(Ln.s,Si.s,e),r=Ds(Ln.l,Si.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new oe;oe.NAMES=xh;class Qo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new Qo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bc extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const In=new B,Jn=new B,Ma=new B,Kn=new B,ki=new B,Gi=new B,kc=new B,Sa=new B,ya=new B,ba=new B,Ea=new Ve,wa=new Ve,Ta=new Ve;class ei{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),Jn.subVectors(n,e),Ma.subVectors(t,e);const a=In.dot(In),c=In.dot(Jn),o=In.dot(Ma),l=Jn.dot(Jn),h=Jn.dot(Ma),f=a*l-c*c;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*o-c*h)*u,p=(a*h-c*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,a,c,o){return this.getBarycoord(t,e,n,s,Kn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Kn.x),o.addScaledVector(a,Kn.y),o.addScaledVector(c,Kn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ea.setScalar(0),wa.setScalar(0),Ta.setScalar(0),Ea.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ea,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ta,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),Jn.subVectors(t,e),In.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),In.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,c;ki.subVectors(s,n),Gi.subVectors(r,n),Sa.subVectors(t,n);const o=ki.dot(Sa),l=Gi.dot(Sa);if(o<=0&&l<=0)return e.copy(n);ya.subVectors(t,s);const h=ki.dot(ya),f=Gi.dot(ya);if(h>=0&&f<=h)return e.copy(s);const u=o*f-h*l;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(ki,a);ba.subVectors(t,r);const d=ki.dot(ba),p=Gi.dot(ba);if(p>=0&&d<=p)return e.copy(r);const x=d*l-o*p;if(x<=0&&l>=0&&p<=0)return c=l/(l-p),e.copy(n).addScaledVector(Gi,c);const g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return kc.subVectors(r,s),c=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(kc,c);const m=1/(g+x+u);return a=x*m,c=u*m,e.copy(n).addScaledVector(ki,a).addScaledVector(Gi,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Di{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ms),js.subVectors(this.max,ms),Hi.subVectors(t.a,ms),Vi.subVectors(t.b,ms),Wi.subVectors(t.c,ms),!Aa(Of,Hi,Vi,Wi,js)))return!1;hi.subVectors(Vi,Hi),ui.subVectors(Wi,Vi),yi.subVectors(Hi,Wi);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-yi.z,yi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,yi.z,0,-yi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-yi.y,yi.x,0];return Aa(e,Hi,Vi,Wi,js)?(tr.crossVectors(hi,ui),e=[tr.x,tr.y,tr.z],Aa(e,Hi,Vi,Wi,js)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const $n=[new B,new B,new B,new B,new B,new B,new B,new B],Dn=new B,Qs=new Di,Hi=new B,Vi=new B,Wi=new B,hi=new B,ui=new B,yi=new B,ms=new B,js=new B,tr=new B,bi=new B,Of=[1,0,0,0,1,0,0,0,1];function Aa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);const c=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),o=t.dot(bi),l=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(o,l,h),Math.min(o,l,h))>c)return!1}return!0}const Je=new B,er=new xt;let zf=0;class An extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?Kr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ko(t,this.array)}}class _h extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vh extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ie extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Bf=new Di,gs=new B,Ra=new B;class Ys{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(Ra)),this.expandByPoint(gs.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let kf=0;const En=new Oe,Ca=new Qe,Xi=new B,Mn=new Di,xs=new Di,zn=new B,nr=new B,ir=new B;class an extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?vh:_h)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(nr.addVectors(this.boundingBox.min,Mn.min),ir.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(nr),this.boundingBox.expandByPoint(ir)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const c=e[r];xs.setFromBufferAttribute(c),this.morphTargetsRelative?(nr.addVectors(Mn.min,xs.min),ir.addVectors(Mn.max,xs.max),Mn.expandByPoint(nr),Mn.expandByPoint(ir)):(Mn.expandByPoint(xs.min),Mn.expandByPoint(xs.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,a=e.length;r<a;r++){const c=e[r],o=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)zn.fromBufferAttribute(c,l),o&&(Xi.fromBufferAttribute(t,l),zn.add(Xi)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const c=[],o=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new B,o[C]=new B;const h=new B,f=new B,u=new B,d=new xt,p=new xt,x=new xt,g=new B,m=new B;function v(C,A,N){l[C]=l[A]=l[N]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),x.sub(d);const I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),c[C].add(g),c[A].add(g),c[N].add(g),o[C].add(m),o[A].add(m),o[N].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){const N=M[C],I=N.start,D=N.count;for(let z=I,W=Math.min(t.count,I+D);z<W;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new B,E=new B,y=new B,_=new B;function b(C){y.fromBufferAttribute(s,C),_.copy(y);const A=c[C];S.copy(A),S.sub(y.multiplyScalar(y.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),E.crossVectors(_,A);const I=E.dot(o[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,I)}for(let C=0,A=n.count;C<A;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new B,r=new B,a=new B,c=new B,o=new B,l=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),c.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.add(h),o.add(h),l.add(h),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(c,o){const l=c.array,h=c.itemSize,f=c.normalized,u=new l.constructor(o.length*h);let d=0,p=0;for(let x=0,g=o.length;x<g;x++){c.isInterleavedBufferAttribute?d=o[x]*c.data.stride+c.offset:d=o[x]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new An(u,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,n=this.index.array,s=this.attributes;for(const c in s){const o=s[c],l=t(o,n);e.setAttribute(c,l)}const r=this.morphAttributes;for(const c in r){const o=[],l=r[c];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);o.push(d)}e.morphAttributes[c]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,o=a.length;c<o;c++){const l=a[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const l in o)o[l]!==void 0&&(t[l]=o[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const l=n[o];t.data.attributes[o]=l.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const l=this.morphAttributes[o],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Gc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const dn=new B;class Vr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Kr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ko(t,this.data.array)}}const Pa=new B,Hf=new B,Vf=new le;class jn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Pa.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Pa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Wf=0;class us extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Ls,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const c in r){const o=r[c];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Mh extends us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qi;const _s=new B,Yi=new B,Zi=new B,Ji=new xt,vs=new xt,Sh=new Oe,sr=new B,Ms=new B,rr=new B,Hc=new xt,La=new xt,Vc=new xt;class Xf extends Qe{constructor(t=new Mh){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gf(e,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Vr(n,3,0,!1)),qi.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=qi,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),Sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-Zi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ar(sr.set(-.5,-.5,0),Zi,a,Yi,s,r),ar(Ms.set(.5,-.5,0),Zi,a,Yi,s,r),ar(rr.set(.5,.5,0),Zi,a,Yi,s,r),Hc.set(0,0),La.set(1,0),Vc.set(1,1);let c=t.ray.intersectTriangle(sr,Ms,rr,!1,_s);if(c===null&&(ar(Ms.set(-.5,.5,0),Zi,a,Yi,s,r),La.set(0,1),c=t.ray.intersectTriangle(sr,rr,Ms,!1,_s),c===null))return;const o=t.ray.origin.distanceTo(_s);o<t.near||o>t.far||e.push({distance:o,point:_s.clone(),uv:ei.getInterpolation(_s,sr,Ms,rr,Hc,La,Vc,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function ar(i,t,e,n,s,r){Ji.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vs.x=r*Ji.x-s*Ji.y,vs.y=s*Ji.x+r*Ji.y):vs.copy(Ji),i.copy(t),i.x+=vs.x,i.y+=vs.y,i.applyMatrix4(Sh)}const Qn=new B,Ia=new B,or=new B,cr=new B;class qf{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ia.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(Ia);const r=t.distanceTo(e)*.5,a=-this.direction.dot(or),c=cr.dot(this.direction),o=-cr.dot(or),l=cr.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*o-c,u=a*c-o,p=r*h,f>=0)if(u>=-p)if(u<=p){const x=1/h;f*=x,u*=x,d=f*(f+a*u+2*c)+u*(a*f+u+2*o)+l}else u=r,f=Math.max(0,-(a*u+c)),d=-f*f+u*(u+2*o)+l;else u=-r,f=Math.max(0,-(a*u+c)),d=-f*f+u*(u+2*o)+l;else u<=-p?(f=Math.max(0,-(-a*r+c)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(f=Math.max(0,-(a*r+c)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+c)),d=-f*f+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ia).addScaledVector(or,u),d}intersectSphere(t,e){if(t.radius<0)return null;Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,c,o;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(c=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(c=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,c=this.direction,o=c.x,l=c.y,h=c.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(o),E=Math.abs(l),y=Math.abs(h);let _,b,C,A,N,I,D,z,W,Z,G,tt;if(S>=E&&S>=y?(C=o,I=f,W=p,tt=m,o>=0?(_=l,b=h,A=u,N=d,D=x,z=g,Z=v,G=M):(_=h,b=l,A=d,N=u,D=g,z=x,Z=M,G=v)):E>=y?(C=l,I=u,W=x,tt=v,l>=0?(_=h,b=o,A=d,N=f,D=g,z=p,Z=M,G=m):(_=o,b=h,A=f,N=d,D=p,z=g,Z=m,G=M)):(C=h,I=d,W=g,tt=M,h>=0?(_=o,b=l,A=f,N=u,D=p,z=x,Z=m,G=v):(_=l,b=o,A=u,N=f,D=x,z=p,Z=v,G=m)),C===0)return null;const X=_/C,it=b/C,mt=1/C,Dt=A-X*I,$=N-it*I,U=D-X*W,q=z-it*W,gt=Z-X*tt,st=G-it*tt,rt=gt*q-st*U,Et=Dt*st-$*gt,Jt=U*$-q*Dt;if(s){if(rt<0||Et<0||Jt<0)return null}else if((rt<0||Et<0||Jt<0)&&(rt>0||Et>0||Jt>0))return null;const kt=rt+Et+Jt;if(kt===0)return null;const Qt=mt*(rt*I+Et*W+Jt*tt);return(kt>0?Qt<0:Qt>0)?null:this.at(Qt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Wc=new Oe,Ei=new qf,lr=new Ys,Xc=new B,hr=new B,ur=new B,fr=new B,qc=new B,Yc=new B,Zc=new B,dr=new xt,pr=new xt,mr=new xt,Da=new Ve,gr=new Ve,Jc=new B,xr=new B;class fe extends Qe{constructor(t=new an,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],c=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){gr.setScalar(0);for(let l=0,h=a.length;l<h;l++){const f=o[l];f!==0&&(Da.fromBufferAttribute(a[l],e),c?gr.addScaledVector(Da,f):gr.addScaledVector(Da.sub(n),f))}n.add(gr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(lr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(lr,Xc)===null||Ei.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,E=M;S<E;S+=3){const y=c.getX(S),_=c.getX(S+1),b=c.getX(S+2);s=_r(this,m,t,n,l,h,f,y,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=c.getX(g),M=c.getX(g+1),S=c.getX(g+2);s=_r(this,a,t,n,l,h,f,v,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,E=M;S<E;S+=3){const y=S,_=S+1,b=S+2;s=_r(this,m,t,n,l,h,f,y,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=g,M=g+1,S=g+2;s=_r(this,a,t,n,l,h,f,v,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Yf(i,t,e,n,s,r,a,c){let o;if(t.side===xn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,t.side===Ai,c),o===null)return null;xr.copy(c),xr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(xr);return l<e.near||l>e.far?null:{distance:l,point:xr.clone(),object:i}}function _r(i,t,e,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,hr),i.getVertexAttribute("position",o,ur),i.getVertexAttribute("position",l,fr);const h=Yf(i,t,e,n,hr,ur,fr,Jc);if(h){const f=new B;ei.getBarycoord(Jc,hr,ur,fr,f),s&&(i.getVertexAttribute("uv",c,dr),i.getVertexAttribute("uv",o,pr),i.getVertexAttribute("uv",l,mr),h.uv=new xt().addScaledVector(dr,f.x).addScaledVector(pr,f.y).addScaledVector(mr,f.z)),r&&(i.getVertexAttribute("uv1",c,dr),i.getVertexAttribute("uv1",o,pr),i.getVertexAttribute("uv1",l,mr),h.uv1=new xt().addScaledVector(dr,f.x).addScaledVector(pr,f.y).addScaledVector(mr,f.z)),a&&(i.getVertexAttribute("normal",c,qc),i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),h.normal=new B().addScaledVector(qc,f.x).addScaledVector(Yc,f.y).addScaledVector(Zc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:c,b:o,c:l,normal:new B,materialIndex:0};ei.getNormal(hr,ur,fr,u.normal),h.face=u,h.barycoord=f}return h}class yh extends un{constructor(t=null,e=1,n=1,s,r,a,c,o,l=Ye,h=Ye,f,u){super(null,a,c,o,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kc extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ki=new Oe,$c=new Oe,vr=[],Qc=new Di,Zf=new Oe,Ss=new fe,ys=new Ys;class ks extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Qc.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Qc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),ys.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),t.ray.intersectsSphere(ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),$c.multiplyMatrices(n,Ki),Ss.matrixWorld=$c,Ss.raycast(t,vr);for(let a=0,c=vr.length;a<c;a++){const o=vr[a];o.instanceId=r,o.object=this,e.push(o)}vr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yh(new Float32Array(s*this.count),s,this.count,Wo,bn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const c=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const wi=new Ys,Jf=new xt(.5,.5),Mr=new B;class Gs{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){const s=this.planes,r=t.elements,a=r[0],c=r[1],o=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,m-p,E-v).normalize(),s[1].setComponents(l+a,d+h,m+p,E+v).normalize(),s[2].setComponents(l+c,d+f,m+x,E+M).normalize(),s[3].setComponents(l-c,d-f,m-x,E-M).normalize(),n)s[4].setComponents(o,u,g,S).normalize(),s[5].setComponents(l-o,d-u,m-g,E-S).normalize();else if(s[4].setComponents(l-o,d-u,m-g,E-S).normalize(),e===Un)s[5].setComponents(l+o,d+u,m+g,E+S).normalize();else if(e===Bs)s[5].setComponents(o,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);const e=Jf.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const jc=new Oe;class jo{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gs),n[s].setFromProjectionMatrix(jc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new jo().copy(this)}}class bh extends un{constructor(t=[],e=xi,n,s,r,a,c,o,l,h){super(t,e,n,s,r,a,c,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vi extends un{constructor(t,e,n,s,r,a,c,o,l){super(t,e,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends un{constructor(t,e,n=Wn,s,r,a,c=Ye,o=Ye,l,h=oi,f=1){if(h!==oi&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,c,o,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Eh extends os{constructor(t,e=Wn,n=xi,s,r,a=Ye,c=Ye,o,l=oi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,c,o,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class wh extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ze extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function p(x,g,m,v,M,S,E,y,_,b,C){const A=S/_,N=E/b,I=S/2,D=E/2,z=y/2,W=_+1,Z=b+1;let G=0,tt=0;const X=new B;for(let it=0;it<Z;it++){const mt=it*N-D;for(let Dt=0;Dt<W;Dt++){const $=Dt*A-I;X[x]=$*v,X[g]=mt*M,X[m]=z,l.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=y>0?1:-1,h.push(X.x,X.y,X.z),f.push(Dt/_),f.push(1-it/b),G+=1}}for(let it=0;it<b;it++)for(let mt=0;mt<_;mt++){const Dt=u+mt+W*it,$=u+mt+W*(it+1),U=u+(mt+1)+W*(it+1),q=u+(mt+1)+W*it;o.push(Dt,$,q),o.push($,U,q),tt+=6}c.addGroup(d,tt,C),d+=tt,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $r extends an{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],c=[],o=[],l=new B,h=new xt;a.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fn extends an{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const x=[],g=n/2;let m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2));function v(){const S=new B,E=new B;let y=0;const _=(e-t)/n;for(let b=0;b<=r;b++){const C=[],A=b/r,N=A*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,z=D*o+c,W=Math.sin(z),Z=Math.cos(z);E.x=N*W,E.y=-A*n+g,E.z=N*Z,f.push(E.x,E.y,E.z),S.set(W,_,Z).normalize(),u.push(S.x,S.y,S.z),d.push(D,1-A),C.push(p++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){const A=x[C][b],N=x[C+1][b],I=x[C+1][b+1],D=x[C][b+1];(t>0||C!==0)&&(h.push(A,N,D),y+=3),(e>0||C!==r-1)&&(h.push(N,I,D),y+=3)}l.addGroup(m,y,0),m+=y}function M(S){const E=p,y=new xt,_=new B;let b=0;const C=S===!0?t:e,A=S===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),p++;const N=p;for(let I=0;I<=s;I++){const z=I/s*o+c,W=Math.cos(z),Z=Math.sin(z);_.x=C*Z,_.y=g*A,_.z=C*W,f.push(_.x,_.y,_.z),u.push(0,A,0),y.x=W*.5+.5,y.y=Z*.5*A+.5,d.push(y.x,y.y),p++}for(let I=0;I<s;I++){const D=E+I,z=N+I;S===!0?h.push(z,z+1,D):h.push(z+1,z,D),b+=3}l.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qr extends an{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];c(s),l(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(v){const M=new B,S=new B,E=new B;for(let y=0;y<e.length;y+=3)d(e[y+0],M),d(e[y+1],S),d(e[y+2],E),o(M,S,E,v)}function o(v,M,S,E){const y=E+1,_=[];for(let b=0;b<=y;b++){_[b]=[];const C=v.clone().lerp(S,b/y),A=M.clone().lerp(S,b/y),N=y-b;for(let I=0;I<=N;I++)I===0&&b===y?_[b][I]=C:_[b][I]=C.clone().lerp(A,I/N)}for(let b=0;b<y;b++)for(let C=0;C<2*(y-b)-1;C++){const A=Math.floor(C/2);C%2===0?(u(_[b][A+1]),u(_[b+1][A]),u(_[b][A])):(u(_[b][A+1]),u(_[b+1][A+1]),u(_[b+1][A]))}}function l(v){const M=new B;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){const v=new B;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const S=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(S,1-E)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){const M=a[v+0],S=a[v+2],E=a[v+4],y=Math.max(M,S,E),_=Math.min(M,S,E);y>.9&&_<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){const S=v*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function p(){const v=new B,M=new B,S=new B,E=new B,y=new xt,_=new xt,b=new xt;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),y.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),E.copy(v).add(M).add(S).divideScalar(3);const N=g(E);x(y,A+0,v,N),x(_,A+2,M,N),x(b,A+4,S,N)}}function x(v,M,S,E){E<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.vertices,t.indices,t.radius,t.detail)}}class jr extends Qr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jr(t.radius,t.detail)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let c=0,o=r-1,l;for(;c<=o;)if(s=Math.floor(c+(o-c)/2),l=n[s]-a,l<0)c=s+1;else if(l>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),c=this.getPoint(r),o=e||(a.isVector2?new xt:new B);return o.copy(c).sub(a).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],a=[],c=new B,o=new Oe;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),c.crossVectors(s[d-1],s[d]),c.length()>Number.EPSILON){c.normalize();const p=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(c,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class tc extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=o}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const c=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kf extends tc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ec(){let i=0,t=0,e=0,n=0;function s(r,a,c,o){i=r,t=c,e=-3*r+3*a-2*c-o,n=2*r-2*a+c+o}return{initCatmullRom:function(r,a,c,o,l){s(a,c,l*(c-r),l*(o-a))},initNonuniformCatmullRom:function(r,a,c,o,l,h,f){let u=(a-r)/l-(c-r)/(l+h)+(c-a)/h,d=(c-a)/h-(o-a)/(h+f)+(o-c)/f;u*=h,d*=h,s(a,c,u,d)},calc:function(r){const a=r*r,c=a*r;return i+t*r+e*a+n*c}}}const tl=new B,el=new B,Na=new ec,Ua=new ec,Fa=new ec;class $f extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let c=Math.floor(a),o=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:o===0&&c===r-1&&(c=r-2,o=1);let l,h;this.closed||c>0?l=s[(c-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),l=el);const f=s[c%r],u=s[(c+1)%r];if(this.closed||c+2<r?h=s[(c+2)%r]:(tl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Na.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,g),Ua.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,g),Fa.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Ua.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Fa.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Na.calc(o),Ua.calc(o),Fa.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,c=i*i,o=i*c;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*c+r*i+e}function Qf(i,t){const e=1-i;return e*e*t}function jf(i,t){return 2*(1-i)*i*t}function td(i,t){return i*i*t}function Ns(i,t,e,n){return Qf(i,t)+jf(i,e)+td(i,n)}function ed(i,t){const e=1-i;return e*e*e*t}function nd(i,t){const e=1-i;return 3*e*e*i*t}function id(i,t){return 3*(1-i)*i*i*t}function sd(i,t){return i*i*i*t}function Us(i,t,e,n,s){return ed(i,t)+nd(i,e)+id(i,n)+sd(i,s)}class Th extends qn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Us(t,s.x,r.x,a.x,c.x),Us(t,s.y,r.y,a.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rd extends qn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Us(t,s.x,r.x,a.x,c.x),Us(t,s.y,r.y,a.y,c.y),Us(t,s.z,r.z,a.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ah extends qn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends qn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends qn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class od extends qn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y),Ns(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),c=r-a,o=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(nl(c,o.x,l.x,h.x,f.x),nl(c,o.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var Co=Object.freeze({__proto__:null,ArcCurve:Kf,CatmullRomCurve3:$f,CubicBezierCurve:Th,CubicBezierCurve3:rd,EllipseCurve:tc,LineCurve:Ah,LineCurve3:ad,QuadraticBezierCurve:Rh,QuadraticBezierCurve3:od,SplineCurve:Ch});class cd extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,c=this.curves[r],o=c.getLength(),l=o===0?0:1-a/o;return c.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(c);for(let l=0;l<o.length;l++){const h=o[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Co[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Po extends cd{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ah(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Rh(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const c=new Th(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ch(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const c=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+c,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,c,o){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,c,o),this}absellipse(t,e,n,s,r,a,c,o){const l=new tc(t,e,n,s,r,a,c,o);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hs extends Po{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Po().fromJSON(s))}return this}}function ld(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ph(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let c,o,l;if(n&&(r=pd(i,t,r,e)),i.length>80*e){c=i[0],o=i[1];let h=c,f=o;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<c&&(c=d),p<o&&(o=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-c,f-o),l=l!==0?32767/l:0}return Vs(r,a,e,c,o,l,0),a}function Ph(i,t,e,n,s){let r;if(s===wd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=il(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=il(a/n|0,i[a],i[a+1],r);return r&&cs(r,r.next)&&(Xs(r),r=r.next),r}function Pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cs(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&vd(i,n,s,r);let c=i;for(;i.prev!==i.next;){const o=i.prev,l=i.next;if(r?ud(i,n,s,r):hd(i)){t.push(o.i,i.i,l.i),Xs(i),i=l.next,c=l.next;continue}if(i=l,i===c){a?a===1?(i=fd(Pi(i),t),Vs(i,t,e,n,s,r,2)):a===2&&dd(i,t,e,n,s,r):Vs(Pi(i),t,e,n,s,r,1);break}}}function hd(i){const t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,c=t.y,o=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(c,o,l),u=Math.max(s,r,a),d=Math.max(c,o,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&As(s,c,r,o,a,l,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ud(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;const c=s.x,o=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(c,o,l),p=Math.min(h,f,u),x=Math.max(c,o,l),g=Math.max(h,f,u),m=Lo(d,p,t,e,n),v=Lo(x,g,t,e,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=m&&S&&S.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&As(c,h,o,f,l,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&As(c,h,o,f,l,u,S.x,S.y)&&Xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&As(c,h,o,f,l,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&As(c,h,o,f,l,u,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function fd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!cs(n,s)&&Ih(n,e,e.next,s)&&Ws(n,s)&&Ws(s,n)&&(t.push(n.i,e.i,s.i),Xs(e),Xs(e.next),e=i=s),e=e.next}while(e!==i);return Pi(e)}function dd(i,t,e,n,s,r){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&yd(a,c)){let o=Dh(a,c);a=Pi(a,a.next),o=Pi(o,o.next),Vs(a,t,e,n,s,r,0),Vs(o,t,e,n,s,r,0);return}c=c.next}a=a.next}while(a!==i)}function pd(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const c=t[r]*n,o=r<a-1?t[r+1]*n:i.length,l=Ph(i,c,o,n,!1);l===l.next&&(l.steiner=!0),s.push(Sd(l))}s.sort(md);for(let r=0;r<s.length;r++)e=gd(s[r],e);return e}function md(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gd(i,t){const e=xd(i,t);if(!e)return t;const n=Dh(e,i);return Pi(n,n.next),Pi(e,e.next)}function xd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(cs(i,e))return e;do{if(cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const c=a,o=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&Lh(s<l?n:r,s,o,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Ws(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&_d(a,e)))&&(a=e,h=f)}e=e.next}while(e!==c);return a}function _d(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function vd(i,t,e,n){let s=i;do s.z===0&&(s.z=Lo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Md(s)}function Md(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,c=0;for(let l=0;l<e&&(c++,a=a.nextZ,!!a);l++);let o=e;for(;c>0||o>0&&a;)c!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,c--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lh(i,t,e,n,s,r,a,c){return(s-a)*(t-c)>=(i-a)*(r-c)&&(i-a)*(n-c)>=(e-a)*(t-c)&&(e-a)*(r-c)>=(s-a)*(n-c)}function As(i,t,e,n,s,r,a,c){return!(i===a&&t===c)&&Lh(i,t,e,n,s,r,a,c)}function yd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bd(i,t)&&(Ws(i,t)&&Ws(t,i)&&Ed(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||cs(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cs(i,t){return i.x===t.x&&i.y===t.y}function Ih(i,t,e,n){const s=yr(Xe(i,t,e)),r=yr(Xe(i,t,n)),a=yr(Xe(e,n,i)),c=yr(Xe(e,n,t));return!!(s!==r&&a!==c||s===0&&Sr(i,e,t)||r===0&&Sr(i,n,t)||a===0&&Sr(e,i,n)||c===0&&Sr(e,t,n))}function Sr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function yr(i){return i>0?1:i<0?-1:0}function bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ws(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Ed(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dh(i,t){const e=Io(i.i,i.x,i.y),n=Io(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function il(i,t,e,n){const s=Io(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Io(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Td{static triangulate(t,e,n=2){return ld(t,e,n)}}class si{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return si.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];sl(t),rl(n,t);let a=t.length;e.forEach(sl);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,rl(n,e[o]);const c=Td.triangulate(n,s);for(let o=0;o<c.length;o+=3)r.push(c.slice(o,o+3));return r}}function sl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class nc extends an{constructor(t=new Hs([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let c=0,o=t.length;c<o;c++){const l=t[c];a(l)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function a(c){const o=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ad;let M,S=!1,E,y,_,b;if(m){M=m.getSpacedPoints(h),S=!0,u=!1;const ot=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,ot),y=new B,_=new B,b=new B}u||(g=0,d=0,p=0,x=0);const C=c.extractPoints(l);let A=C.shape;const N=C.holes;!si.isClockWise(A)&&(A=A.reverse());for(let ot=0,_t=N.length;ot<_t;ot++){const vt=N[ot];si.isClockWise(vt)&&(N[ot]=vt.reverse())}function D(ot){const vt=10000000000000001e-36;let Nt=ot[0];for(let At=1;At<=ot.length;At++){const ae=At%ot.length,Yt=ot[ae],Kt=Yt.x-Nt.x,de=Yt.y-Nt.y,be=Kt*Kt+de*de,O=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Re=vt*O*O;if(be<=Re){ot.splice(ae,1),At--;continue}Nt=Yt}}D(A),N.forEach(D);const z=N.length,W=A;for(let ot=0;ot<z;ot++){const _t=N[ot];A=A.concat(_t)}function Z(ot,_t,vt){return _t||Pe("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(_t,vt)}const G=A.length;function tt(ot,_t,vt){let Nt,At,ae;const Yt=ot.x-_t.x,Kt=ot.y-_t.y,de=vt.x-ot.x,be=vt.y-ot.y,O=Yt*Yt+Kt*Kt,Re=Yt*be-Kt*de;if(Math.abs(Re)>Number.EPSILON){const me=Math.sqrt(O),De=Math.sqrt(de*de+be*be),Ct=_t.x-Kt/me,ke=_t.y+Yt/me,te=vt.x-be/De,ee=vt.y+de/De,R=((te-Ct)*be-(ee-ke)*de)/(Yt*be-Kt*de);Nt=Ct+Yt*R-ot.x,At=ke+Kt*R-ot.y;const T=Nt*Nt+At*At;if(T<=2)return new xt(Nt,At);ae=Math.sqrt(T/2)}else{let me=!1;Yt>Number.EPSILON?de>Number.EPSILON&&(me=!0):Yt<-Number.EPSILON?de<-Number.EPSILON&&(me=!0):Math.sign(Kt)===Math.sign(be)&&(me=!0),me?(Nt=-Kt,At=Yt,ae=Math.sqrt(O)):(Nt=Yt,At=Kt,ae=Math.sqrt(O/2))}return new xt(Nt/ae,At/ae)}const X=[];for(let ot=0,_t=W.length,vt=_t-1,Nt=ot+1;ot<_t;ot++,vt++,Nt++)vt===_t&&(vt=0),Nt===_t&&(Nt=0),X[ot]=tt(W[ot],W[vt],W[Nt]);const it=[];let mt,Dt=X.concat();for(let ot=0,_t=z;ot<_t;ot++){const vt=N[ot];mt=[];for(let Nt=0,At=vt.length,ae=At-1,Yt=Nt+1;Nt<At;Nt++,ae++,Yt++)ae===At&&(ae=0),Yt===At&&(Yt=0),mt[Nt]=tt(vt[Nt],vt[ae],vt[Yt]);it.push(mt),Dt=Dt.concat(mt)}let $;if(g===0)$=si.triangulateShape(W,N);else{const ot=[],_t=[];for(let vt=0;vt<g;vt++){const Nt=vt/g,At=d*Math.cos(Nt*Math.PI/2),ae=p*Math.sin(Nt*Math.PI/2)+x;for(let Yt=0,Kt=W.length;Yt<Kt;Yt++){const de=Z(W[Yt],X[Yt],ae);Et(de.x,de.y,-At),Nt===0&&ot.push(de)}for(let Yt=0,Kt=z;Yt<Kt;Yt++){const de=N[Yt];mt=it[Yt];const be=[];for(let O=0,Re=de.length;O<Re;O++){const me=Z(de[O],mt[O],ae);Et(me.x,me.y,-At),Nt===0&&be.push(me)}Nt===0&&_t.push(be)}}$=si.triangulateShape(ot,_t)}const U=$.length,q=p+x;for(let ot=0;ot<G;ot++){const _t=u?Z(A[ot],Dt[ot],q):A[ot];S?(_.copy(E.normals[0]).multiplyScalar(_t.x),y.copy(E.binormals[0]).multiplyScalar(_t.y),b.copy(M[0]).add(_).add(y),Et(b.x,b.y,b.z)):Et(_t.x,_t.y,0)}for(let ot=1;ot<=h;ot++)for(let _t=0;_t<G;_t++){const vt=u?Z(A[_t],Dt[_t],q):A[_t];S?(_.copy(E.normals[ot]).multiplyScalar(vt.x),y.copy(E.binormals[ot]).multiplyScalar(vt.y),b.copy(M[ot]).add(_).add(y),Et(b.x,b.y,b.z)):Et(vt.x,vt.y,f/h*ot)}for(let ot=g-1;ot>=0;ot--){const _t=ot/g,vt=d*Math.cos(_t*Math.PI/2),Nt=p*Math.sin(_t*Math.PI/2)+x;for(let At=0,ae=W.length;At<ae;At++){const Yt=Z(W[At],X[At],Nt);Et(Yt.x,Yt.y,f+vt)}for(let At=0,ae=N.length;At<ae;At++){const Yt=N[At];mt=it[At];for(let Kt=0,de=Yt.length;Kt<de;Kt++){const be=Z(Yt[Kt],mt[Kt],Nt);S?Et(be.x,be.y+M[h-1].y,M[h-1].x+vt):Et(be.x,be.y,f+vt)}}}gt(),st();function gt(){const ot=s.length/3;if(u){let _t=0,vt=G*_t;for(let Nt=0;Nt<U;Nt++){const At=$[Nt];Jt(At[2]+vt,At[1]+vt,At[0]+vt)}_t=h+g*2,vt=G*_t;for(let Nt=0;Nt<U;Nt++){const At=$[Nt];Jt(At[0]+vt,At[1]+vt,At[2]+vt)}}else{for(let _t=0;_t<U;_t++){const vt=$[_t];Jt(vt[2],vt[1],vt[0])}for(let _t=0;_t<U;_t++){const vt=$[_t];Jt(vt[0]+G*h,vt[1]+G*h,vt[2]+G*h)}}n.addGroup(ot,s.length/3-ot,0)}function st(){const ot=s.length/3;let _t=0;rt(W,_t),_t+=W.length;for(let vt=0,Nt=N.length;vt<Nt;vt++){const At=N[vt];rt(At,_t),_t+=At.length}n.addGroup(ot,s.length/3-ot,1)}function rt(ot,_t){let vt=ot.length;for(;--vt>=0;){const Nt=vt;let At=vt-1;At<0&&(At=ot.length-1);for(let ae=0,Yt=h+g*2;ae<Yt;ae++){const Kt=G*ae,de=G*(ae+1),be=_t+Nt+Kt,O=_t+At+Kt,Re=_t+At+de,me=_t+Nt+de;kt(be,O,Re,me)}}}function Et(ot,_t,vt){o.push(ot),o.push(_t),o.push(vt)}function Jt(ot,_t,vt){Qt(ot),Qt(_t),Qt(vt);const Nt=s.length/3,At=v.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);he(At[0]),he(At[1]),he(At[2])}function kt(ot,_t,vt,Nt){Qt(ot),Qt(_t),Qt(Nt),Qt(_t),Qt(vt),Qt(Nt);const At=s.length/3,ae=v.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);he(ae[0]),he(ae[1]),he(ae[3]),he(ae[1]),he(ae[2]),he(ae[3])}function Qt(ot){s.push(o[ot*3+0]),s.push(o[ot*3+1]),s.push(o[ot*3+2])}function he(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const c=e[t.shapes[r]];n.push(c)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Co[s.type]().fromJSON(s)),new nc(n,t.options)}}const Ad={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],c=t[n*3],o=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(c,o),new xt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],c=t[e*3+1],o=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(c-h)<Math.abs(a-l)?[new xt(a,1-o),new xt(l,1-f),new xt(u,1-p),new xt(x,1-m)]:[new xt(c,1-o),new xt(h,1-f),new xt(d,1-p),new xt(g,1-m)]}};function Rd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ic extends Qr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ic(t.radius,t.detail)}}class Yn extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,c=Math.floor(n),o=Math.floor(s),l=c+1,h=o+1,f=t/c,u=e/o,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const v=m*u-a;for(let M=0;M<l;M++){const S=M*f-r;p.push(S,-v,0),x.push(0,0,1),g.push(M/c),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<c;v++){const M=v+l*m,S=v+l*(m+1),E=v+1+l*(m+1),y=v+1+l*m;d.push(M,S,y),d.push(S,E,y)}this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class qs extends an{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const c=[],o=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new B,p=new xt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=r+g/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const v=m+g,M=v,S=v+n+1,E=v+n+2,y=v+1;c.push(M,S,y),c.push(S,E,y)}}this.setIndex(c),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wr extends an{constructor(t=new Hs([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let c=0,o=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(c,o,h),c+=o,o=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(a,2));function l(h){const f=s.length/3,u=h.extractPoints(e);let d=u.shape;const p=u.holes;si.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const v=p[g];si.isClockWise(v)===!0&&(p[g]=v.reverse())}const x=si.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){const v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){const v=x[g],M=v[0]+f,S=v[1]+f,E=v[2]+f;n.push(M,S,E),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Cd(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Wr(n,t.curveSegments)}}function Cd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Zs extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(a+c,Math.PI);let l=0;const h=[],f=new B,u=new B,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const v=[],M=m/n,S=a+M*c,E=t*Math.cos(S),y=Math.sqrt(t*t-E*E);let _=0;m===0&&a===0?_=.5/e:m===n&&o===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const C=b/e,A=s+C*r;f.x=-y*Math.cos(A),f.y=E,f.z=y*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(C+_,1-M),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],S=h[m][v],E=h[m+1][v],y=h[m+1][v+1];(m!==0||a>0)&&d.push(M,S,y),(m!==n-1||o<Math.PI)&&d.push(S,E,y)}this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ta extends an{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],h=[],f=[],u=new B,d=new B,p=new B;for(let x=0;x<=n;x++){const g=a+x/n*c;for(let m=0;m<=s;m++){const v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){const m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,S=(s+1)*x+g;o.push(m,v,S),o.push(v,M,S)}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(al(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(al(s[0])){const r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=ls(i[e]);for(const s in n)t[s]=n[s]}return t}function al(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const Ld={clone:ls,merge:pn};var Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Nd extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $e extends us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fd extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ea extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Od extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Oa=new Oe,ol=new B,cl=new B;class sc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(ol),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),e.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const br=new B,Er=new hs,Bn=new B;class Uh extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(br,Er,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,Er,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(br,Er,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,Er,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const fi=new B,ll=new xt,hl=new xt;class Sn extends Uh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,ll,hl),e.subVectors(hl,ll)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}const c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class zd extends sc{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=as*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Bd extends ea{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class kd extends sc{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class Gd extends ea{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Fh extends Uh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,c=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=h*this.view.offsetY,o=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hd extends sc{constructor(){super(new Fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vd extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Hd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const $i=-90,Qi=1;class rc extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn($i,Qi,t,e);s.layers=this.layers,this.add(s);const r=new Sn($i,Qi,t,e);r.layers=this.layers,this.add(r);const a=new Sn($i,Qi,t,e);a.layers=this.layers,this.add(a);const c=new Sn($i,Qi,t,e);c.layers=this.layers,this.add(c);const o=new Sn($i,Qi,t,e);o.layers=this.layers,this.add(o);const l=new Sn($i,Qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,c,o]=e;for(const l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,c,o,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Wd extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function ul(i,t,e,n){const s=Xd(n);switch(e){case ch:return i*t;case Wo:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case Ci:return i*t*2/s.components*s.byteLength;case qo:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Yo:return i*t*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case to:return Math.max(i,16)*Math.max(t,8)/4;case $a:case ja:return Math.max(i,8)*Math.max(t,8)/2;case eo:case no:case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case Fr:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yo:case bo:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Or:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(i){switch(i){case yn:case sh:return{byteLength:1,components:1};case zs:case rh:case Xn:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case Wn:case Go:case bn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);function Oh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qd(i){const t=new WeakMap;function e(o,l){const h=o.array,f=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const f=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){const x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){const g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:a,update:c}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ap=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ANISOTROPY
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Wp=`uniform sampler2D dfgLUT;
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
}`,Xp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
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
#endif`,om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform float backgroundBlurriness;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,d0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,b0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Yd,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:Kd,alphatest_fragment:$d,alphatest_pars_fragment:Qd,aomap_fragment:jd,aomap_pars_fragment:tp,batching_pars_vertex:ep,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:ap,bumpmap_pars_fragment:op,clipping_planes_fragment:cp,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:fp,color_pars_fragment:dp,color_pars_vertex:pp,color_vertex:mp,common:gp,defaultnormal_vertex:xp,displacementmap_pars_vertex:_p,displacementmap_vertex:vp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:yp,colorspace_pars_fragment:bp,envmap_fragment:Ep,envmap_common_pars_fragment:wp,envmap_pars_fragment:Tp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:zp,envmap_vertex:Rp,fog_vertex:Cp,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Np,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:Bp,lights_toon_pars_fragment:kp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:Yp,lightprobes_pars_fragment:Zp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Qp,map_fragment:jp,map_pars_fragment:tm,map_particle_fragment:em,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:am,morphnormal_vertex:om,morphtarget_pars_vertex:cm,morphtarget_vertex:lm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:fm,normal_pars_vertex:dm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:vm,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:ym,project_vertex:bm,dithering_fragment:Em,dithering_pars_fragment:wm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Cm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Im,skinning_pars_vertex:Dm,skinning_vertex:Nm,skinnormal_vertex:Um,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:zm,tonemapping_pars_fragment:Bm,transmission_fragment:km,transmission_pars_fragment:Gm,uv_pars_fragment:Hm,uv_pars_vertex:Vm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:Zm,backgroundCube_frag:Jm,cube_vert:Km,cube_frag:$m,depth_vert:Qm,depth_frag:jm,distance_vert:t0,distance_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:o0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:f0,meshnormal_frag:d0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:x0,meshtoon_vert:_0,meshtoon_frag:v0,points_vert:M0,points_frag:S0,shadow_vert:y0,shadow_frag:b0,sprite_vert:E0,sprite_frag:w0};class ac extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ns});r.uniforms.tEquirect.value=e;const a=new fe(s,r),c=e.minFilter;return e.minFilter===ss&&(e.minFilter=gn),new rc(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class zh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rc(1,10,null),this._boxMesh=new fe(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Xr(i,t,e){return new ac(i,{minFilter:ss,generateMipmaps:t,type:Xn,colorSpace:zr,depthBuffer:e})}function fs(i,t,e){return new Mi({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:xn,blending:ns,depthTest:!1,depthWrite:!1})}function fl(i){return fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dl(i){return fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const T0=256,pl=256,A0=512;class R0{constructor(t){this._cubeMapGenerator=new zh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hr(6/r),16),T0),c=Math.min(2*a,pl),o=2/c,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xr(a,!1,!1),n.texture.minFilter=gn);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=C0());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/c),u.sourceSize.value=c,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===xi||t.mapping===Ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hr(s),pl),A0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function C0(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ut={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Gn={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Gn.physical={uniforms:pn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const wr={r:0,b:0,g:0},P0=new Oe,Bh=new le;Bh.set(-1,0,0,0,1,0,0,0,1);function L0(i,t,e,n,s,r){const a=new oe(0);let c=s===!0?0:1,o,l,h=null,f=0,u=null,d=new WeakMap,p=null;function x(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){const _=y.mapping;(_===xi||_===Ri||_===Rr||_===Cr)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(E):y=t.get(y)}return y}function g(E){const y=E.background;let _=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));const b=E.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){const C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new R0(i)),_.renderTarget=p.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(E){let y=!1;const _=x(E);_===null?M(a,c):_&&_.isColor&&(M(_,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,y){const _=x(y);_&&_.isCubeTexture?(l===void 0&&(l=new fe(new Ze(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:ls(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bh),l.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Fe,(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new fe(new Yn(2,2),new Mi({name:"BackgroundMaterial",uniforms:ls(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function M(E,y){E.getRGB(wr,Nh(i)),e.buffers.color.setClear(wr.r,wr.g,wr.b,y,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),c=y,M(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,M(a,c)},render:m,addToRenderList:v,dispose:S}}function I0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function c(N,I,D,z,W){let Z=!1;const G=f(N,z,D,I);r!==G&&(r=G,l(r.object)),Z=d(N,z,D,W),Z&&p(N,z,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(N,I,D,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function o(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,I,D,z){const W=z.wireframe===!0;let Z=n[I.id];Z===void 0&&(Z={},n[I.id]=Z);const G=N.isInstancedMesh===!0?N.id:0;let tt=Z[G];tt===void 0&&(tt={},Z[G]=tt);let X=tt[D.id];X===void 0&&(X={},tt[D.id]=X);let it=X[W];return it===void 0&&(it=u(o()),X[W]=it),it}function u(N){const I=[],D=[],z=[];for(let W=0;W<e;W++)I[W]=0,D[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:z,object:N,attributes:{},index:null}}function d(N,I,D,z){const W=r.attributes,Z=I.attributes;let G=0;const tt=D.getAttributes();for(const X in tt)if(tt[X].location>=0){const mt=W[X];let Dt=Z[X];if(Dt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Dt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Dt=N.instanceColor)),mt===void 0||mt.attribute!==Dt||Dt&&mt.data!==Dt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(N,I,D,z){const W={},Z=I.attributes;let G=0;const tt=D.getAttributes();for(const X in tt)if(tt[X].location>=0){let mt=Z[X];mt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(mt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(mt=N.instanceColor));const Dt={};Dt.attribute=mt,mt&&mt.data&&(Dt.data=mt.data),W[X]=Dt,G++}r.attributes=W,r.attributesNum=G,r.index=z}function x(){const N=r.newAttributes;for(let I=0,D=N.length;I<D;I++)N[I]=0}function g(N){m(N,0)}function m(N,I){const D=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;D[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),W[N]!==I&&(i.vertexAttribDivisor(N,I),W[N]=I)}function v(){const N=r.newAttributes,I=r.enabledAttributes;for(let D=0,z=I.length;D<z;D++)I[D]!==N[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function M(N,I,D,z,W,Z,G){G===!0?i.vertexAttribIPointer(N,I,D,W,Z):i.vertexAttribPointer(N,I,D,z,W,Z)}function S(N,I,D,z){x();const W=z.attributes,Z=D.getAttributes(),G=I.defaultAttributeValues;for(const tt in Z){const X=Z[tt];if(X.location>=0){let it=W[tt];if(it===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(it=N.instanceColor)),it!==void 0){const mt=it.normalized,Dt=it.itemSize,$=t.get(it);if($===void 0)continue;const U=$.buffer,q=$.type,gt=$.bytesPerElement,st=q===i.INT||q===i.UNSIGNED_INT||it.gpuType===Go;if(it.isInterleavedBufferAttribute){const rt=it.data,Et=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Jt=it.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let kt=0;kt<X.locationSize;kt++)m(X.location+kt,rt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let kt=0;kt<X.locationSize;kt++)g(X.location+kt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let kt=0;kt<X.locationSize;kt++)M(X.location+kt,Dt/X.locationSize,q,mt,Et*gt,(Jt+Dt/X.locationSize*kt)*gt,st)}else{if(it.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)m(X.location+rt,it.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let rt=0;rt<X.locationSize;rt++)g(X.location+rt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let rt=0;rt<X.locationSize;rt++)M(X.location+rt,Dt/X.locationSize,q,mt,Dt*gt,Dt/X.locationSize*rt*gt,st)}}else if(G!==void 0){const mt=G[tt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(X.location,mt);break;case 3:i.vertexAttrib3fv(X.location,mt);break;case 4:i.vertexAttrib4fv(X.location,mt);break;default:i.vertexAttrib1fv(X.location,mt)}}}}v()}function E(){C();for(const N in n){const I=n[N];for(const D in I){const z=I[D];for(const W in z){const Z=z[W];for(const G in Z)h(Z[G].object),delete Z[G];delete z[W]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;const I=n[N.id];for(const D in I){const z=I[D];for(const W in z){const Z=z[W];for(const G in Z)h(Z[G].object),delete Z[G];delete z[W]}}delete n[N.id]}function _(N){for(const I in n){const D=n[I];for(const z in D){const W=D[z];if(W[N.id]===void 0)continue;const Z=W[N.id];for(const G in Z)h(Z[G].object),delete Z[G];delete W[N.id]}}}function b(N){for(const I in n){const D=n[I],z=N.isInstancedMesh===!0?N.id:0,W=D[z];if(W!==void 0){for(const Z in W){const G=W[Z];for(const tt in G)h(G[tt].object),delete G[tt];delete W[Z]}delete D[z],Object.keys(D).length===0&&delete n[I]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function D0(i,t,e){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),e.update(l,n,1)}function a(o,l,h){h!==0&&(i.drawArraysInstanced(n,o,l,h),e.update(l,n,h))}function c(o,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function N0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(_){const b=_===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==yn&&_!==bn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=o(l);h!==l&&(re("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:y}}function U0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new jn,c=new le,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{const v=r?0:n,M=v*4;let S=m.clippingState||null;o.value=S,S=h(p,u,M,d);for(let E=0;E!==M;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=o.value,p!==!0||g===null){const m=d+x*4,v=u.matrixWorldInverse;c.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,S=d;M!==x;++M,S+=4)a.copy(f[M]).applyMatrix4(v,c),a.normal.toArray(g,S),g[S+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}const ml=256,F0=3,O0=20,kh=256,Gh=16,z0=3,B0=new B,k0=new oe;class qr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:c=B0}=r,o=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(k0));const g=new rc(n,s,h);return g.position.copy(c),g.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ml,Hr(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Ri?this._setSize(t.image.length===0?ml:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Xr(t,!1,!1),n=Math.log2(t)-F0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G0(),this._integrationMaterial=H0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gh);for(let a=0;a<=n;a++){const c=qr.lodToRoughness(a,n);if(a>n-z0)r.roughness.value=c,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const o=c>0?Math.log2(e)+.5*Math.log2(6/(kh*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function G0(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kh}u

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
	`)}function H0(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gh}},`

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
	`)}function V0(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O0}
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
	`)}function W0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Rr||d===Cr)if(t.has(u)){const p=t.get(u).texture;return c(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const x=new ac(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),c(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===Rr||d===Cr,x=d===xi||d===Ri;if(p||x){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new qr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const v=u.image;return p&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new qr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function c(u,d){return d===Rr?u.mapping=xi:d===Cr&&(u.mapping=Ri),u}function o(u){let d=0;const p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function X0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function q0(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function c(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",c),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",c),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)t.update(x[g],i.ARRAY_BUFFER)}function f(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=x!==null?x.count:g.count-1,M=g.count>=65535?vh:_h,S=new M(Math.ceil(v/3)*6,1),E=S.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,C=0;b<v;b+=3){const A=_[b+0],N=_[b+1],I=_[b+2];E[C++]=A,E[C++]=N,E[C++]=N,E[C++]=I,E[C++]=I,E[C++]=A}}else{m=g.version;for(let _=0,b=0;_<v;_+=3){const C=_+0,A=_+1,N=_+2;E[b++]=C,E[b++]=A,E[b++]=A,E[b++]=N,E[b++]=N,E[b++]=C}}S.version=m;const y=r.get(p);y&&t.remove(y),r.set(p,S)}function u(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&o(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Y0(i,t,e){let n;function s(f){n=f}let r,a;function c(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Z0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,t,e){const n=new WeakMap,s=new Ve;function r(a,c,o){const l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(c);if(u===void 0||u.count!==f){let C=function(){_.dispose(),n.delete(c),c.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const d=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],v=c.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let S=c.attributes.position.count*M,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*E*4*f),_=new mh(y,S,E,f);_.type=bn,_.needsUpdate=!0;const b=M*4;for(let A=0;A<f;A++){const N=g[A],I=m[A],D=v[A],z=S*E*4*A;for(let W=0;W<N.count;W++){const Z=W*b;d===!0&&(s.fromBufferAttribute(N,W),y[z+Z+0]=s.x,y[z+Z+1]=s.y,y[z+Z+2]=s.z,y[z+Z+3]=0),p===!0&&(s.fromBufferAttribute(I,W),y[z+Z+4]=s.x,y[z+Z+5]=s.y,y[z+Z+6]=s.z,y[z+Z+7]=0),x===!0&&(s.fromBufferAttribute(D,W),y[z+Z+8]=s.x,y[z+Z+9]=s.y,y[z+Z+10]=s.z,y[z+Z+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new xt(S,E)},n.set(c,u),c.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const p=c.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function K0(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function c(){r=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:c}}const $0={[Kl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function Q0(i,t,e,n,s,r){const a=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,o=null,l=null;const h=new an;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));const f=new Nd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fe(h,f),d=new Fh(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,v=null,M=[],S=!1,E=performance.now();this.setSize=function(y,_){a.setSize(y,_),c!==null&&c.setSize(y,_),o!==null&&o.setSize(y,_);for(let b=0;b<M.length;b++){const C=M[b];C.setSize&&C.setSize(y,_)}},this.setEffects=function(y){M=y,S=M.length>0&&M[0].isRenderPass===!0;const _=a.width,b=a.height;M.length>0&&c===null&&(c=new Vn(_,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),o=new Vn(_,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new os(_,b),r===!0&&(l.format=ti,l.type=rs)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){const N=M[A];N.setSize&&N.setSize(_,b),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(y,_){if(g||y.toneMapping===ri&&M.length===0)return!1;if(v=_,_!==null){const b=_.width,C=_.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return S===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=ri,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,g=!0;const _=performance.now(),b=(_-E)/1e3;E=_;let C=a,A=c;for(let N=0;N<M.length;N++){const I=M[N];I.enabled!==!1&&(I.render(y,A,C,b),I.needsSwap!==!1&&(C=A,A=A===c?o:c))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},Ae.getTransfer(p)===Fe&&(f.defines.SRGB_TRANSFER="");const N=$0[x];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Hh=new un,Vh=new os(1,1),Wh=new Eh(1),Xh=new mh,qh=new Cf,Yh=new bh,gl=[],xl=[],_l=new Float32Array(16),vl=new Float32Array(9),Ml=new Float32Array(4);function ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=gl[s];if(r===void 0&&(r=new Float32Array(s),gl[s]=r),t!==0){n.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,i[a].toArray(r,c)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=xl[t];e===void 0&&(e=new Int32Array(t),xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ml.set(n),i.uniformMatrix2fv(this.addr,!1,Ml),nn(e,n)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;vl.set(n),i.uniformMatrix3fv(this.addr,!1,vl),nn(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;_l.set(n),i.uniformMatrix4fv(this.addr,!1,_l),nn(e,n)}}function ag(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function ia(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ia(Vh):r=Hh,e.setTexture2D(t||r,s)}function mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qh,s)}function gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ia(Wh):r=Yh,e.setTextureCube(t||r,s)}function xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xh,s)}function _g(i){switch(i){case 5126:return j0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function vg(i,t){i.uniform1fv(this.addr,t)}function Mg(i,t){const e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function Sg(i,t){const e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function yg(i,t){const e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function bg(i,t){const e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Eg(i,t){const e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wg(i,t){const e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tg(i,t){i.uniform1iv(this.addr,t)}function Ag(i,t){i.uniform2iv(this.addr,t)}function Rg(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Pg(i,t){i.uniform1uiv(this.addr,t)}function Lg(i,t){i.uniform2uiv(this.addr,t)}function Ig(i,t){i.uniform3uiv(this.addr,t)}function Dg(i,t){i.uniform4uiv(this.addr,t)}function Ng(i,t,e){const n=this.cache,s=t.length,r=na(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ia(Vh):a=Hh;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,r[c])}function Ug(i,t,e){const n=this.cache,s=t.length,r=na(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qh,r[a])}function Fg(i,t,e){const n=this.cache,s=t.length,r=na(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ia(Wh):a=Yh;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,r[c])}function Og(i,t,e){const n=this.cache,s=t.length,r=na(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xh,r[a])}function zg(i){switch(i){case 5126:return vg;case 35664:return Mg;case 35665:return Sg;case 35666:return yg;case 35674:return bg;case 35675:return Eg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}}class Gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const c=s[r];c.setValue(t,e[c.id],n)}}}const za=/(\w+)(\])?(\[|\.)?/g;function Sl(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){const n=i.name,s=n.length;for(za.lastIndex=0;;){const r=za.exec(n),a=za.lastIndex;let c=r[1];const o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Sl(e,l===void 0?new Bg(c,i,t):new kg(c,i,t));break}else{let f=e.map[c];f===void 0&&(f=new Gg(c),Sl(e,f)),e=f}}}class Nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const c=t.getActiveUniform(e,a),o=t.getUniformLocation(e,c.name);Hg(c,o,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const c=e[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function yl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vg=37297;let Wg=0;function Xg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const c=a+1;n.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return n.join(`
`)}const bl=new le;function qg(i){Ae._getMatrix(bl,Ae.workingColorSpace,i);const t=`mat3( ${bl.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function El(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xg(i.getShaderSource(t),c)}else return r}function Yg(i,t){const e=qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Zg={[Kl]:"Linear",[$l]:"Reinhard",[Ql]:"Cineon",[jl]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function Jg(i,t){const e=Zg[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new B;function Kg(){Ae.getLuminanceCoefficients(Tr);const i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Qg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:c}}return e}function Rs(i){return i!==""}function wl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(i){return i.replace(tx,ex)}function ex(i,t){const e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Do(e)}const nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Al(i){return i.replace(nx,ix)}function ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const sx={[Ps]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function rx(i){return sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ax={[Ri]:"ENVMAP_MODE_REFRACTION"};function ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cx={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cx[i.combine]||"ENVMAP_BLENDING_NONE"}function hx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,c=e.fragmentShader;const o=rx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ox(e),f=lx(e),u=$g(e),d=Qg(r),p=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rs).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(x=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),g=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?xe.tonemapping_pars_fragment:"",e.toneMapping!==ri?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Do(a),a=wl(a,e),a=Tl(a,e),c=Do(c),c=wl(c,e),c=Tl(c,e),a=Al(a),c=Al(c),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+x+a,M=m+g+c,S=yl(s,s.VERTEX_SHADER,v),E=yl(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(E)||"",z=N.trim(),W=I.trim(),Z=D.trim();let G=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{const X=El(s,S,"vertex"),it=El(s,E,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+X+`
`+it)}else z!==""?re("WebGLProgram: Program Info Log:",z):(W===""||Z==="")&&(tt=!1);tt&&(A.diagnostics={runnable:G,programLog:z,vertexShader:{log:W,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(S),s.deleteShader(E),_=new Nr(s,p),b=jg(s,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Vg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}let ux=0;class fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dx(t),e.set(t,n)),n}}class dx{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}}function px(i){return i===Ci||i===Fr||i===Or}function mx(i,t,e,n,s,r){const a=new gh,c=new fx,o=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return o.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,A,N,I){const D=A.fog,z=N.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||W,Z),tt=u[_.type];let X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&re("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));const it=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=it!==void 0?it.length:0;let Dt=0;z.morphAttributes.position!==void 0&&(Dt=1),z.morphAttributes.normal!==void 0&&(Dt=2),z.morphAttributes.color!==void 0&&(Dt=3);let $,U,q,gt;if(tt){const J=Gn[tt];$=J.vertexShader,U=J.fragmentShader}else{$=_.vertexShader,U=_.fragmentShader;const J=c.getVertexShaderStage(_),wt=c.getFragmentShaderStage(_);c.update(_,J,wt),q=J.id,gt=wt.id}const st=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,Jt=N.isBatchedMesh===!0,kt=!!_.map,Qt=!!_.matcap,he=!!G,ot=he&&G.isPMREMTexture===!0,_t=!!_.aoMap,vt=!!_.lightMap,Nt=!!_.bumpMap&&_.wireframe===!1,At=!!_.normalMap,ae=!!_.displacementMap,Yt=!!_.emissiveMap,Kt=!!_.metalnessMap,de=!!_.roughnessMap,be=_.anisotropy>0,O=_.clearcoat>0,Re=_.diffuseRoughness>0,me=_.dispersion>0,De=_.retroreflectivity>0,Ct=_.iridescence>0,ke=_.sheen>0,te=_.transmission>0,ee=be&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,T=O&&!!_.clearcoatNormalMap,V=O&&!!_.clearcoatRoughnessMap,ft=Re&&!!_.diffuseRoughnessMap,ct=Ct&&!!_.iridescenceMap,Rt=Ct&&!!_.iridescenceThicknessMap,bt=ke&&!!_.sheenColorMap,Q=ke&&!!_.sheenRoughnessMap,nt=!!_.specularMap,Pt=!!_.specularColorMap,Ft=!!_.specularIntensityMap,L=te&&!!_.transmissionMap,K=te&&!!_.thicknessMap,ut=!!_.gradientMap,Mt=!!_.alphaMap,Lt=_.alphaTest>0,It=!!_.alphaHash,jt=!!_.extensions;let ht=ri;_.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ht=i.toneMapping);const Y=ot?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,j={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:U,defines:_.defines,customVertexShaderID:q,customFragmentShaderID:gt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Jt,batchingColor:Jt&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:Qt,envMap:he,envMapMode:he&&G.mapping,envMapPMREM:ot,envMapMaxLod:ot?Y.length-1:null,envMapSize:ot?Y[0].width:null,aoMap:_t,lightMap:vt,bumpMap:Nt,normalMap:At,displacementMap:ae,emissiveMap:Yt,normalMapObjectSpace:At&&_.normalMapType===$u,normalMapTangentSpace:At&&_.normalMapType===Ro,packedNormalMap:At&&_.normalMapType===Ro&&px(_.normalMap.format),metalnessMap:Kt,roughnessMap:de,anisotropy:be,anisotropyMap:ee,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Re,diffuseRoughnessMap:ft,dispersion:me,retroreflection:De,iridescence:Ct,iridescenceMap:ct,iridescenceThicknessMap:Rt,sheen:ke,sheenColorMap:bt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:Pt,specularIntensityMap:Ft,transmission:te,transmissionMap:L,thicknessMap:K,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Lt,alphaHash:It,combine:_.combine,mapUv:kt&&d(_.map.channel),aoMapUv:_t&&d(_.aoMap.channel),lightMapUv:vt&&d(_.lightMap.channel),bumpMapUv:Nt&&d(_.bumpMap.channel),normalMapUv:At&&d(_.normalMap.channel),displacementMapUv:ae&&d(_.displacementMap.channel),emissiveMapUv:Yt&&d(_.emissiveMap.channel),metalnessMapUv:Kt&&d(_.metalnessMap.channel),roughnessMapUv:de&&d(_.roughnessMap.channel),anisotropyMapUv:ee&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:Pt&&d(_.specularColorMap.channel),specularIntensityMapUv:Ft&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:K&&d(_.thicknessMap.channel),alphaMapUv:Mt&&d(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(At||be),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(kt||Mt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&At===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Dt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&Ae.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return j.vertexUv1s=o.has(1),j.vertexUv2s=o.has(2),j.vertexUv3s=o.has(3),o.clear(),j}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=u[_.type];let C;if(b){const A=Gn[b];C=Ld.clone(A.uniforms)}else C=_.uniforms;return C}function M(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new hx(i,b,_,s),l.push(C),h.set(b,C)),C}function S(_){if(--_.usedTimes===0){const b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){c.remove(_)}function y(){c.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:y}}function gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function c(u,d,p,x,g,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function o(u,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);const M=c(u,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(u,d,p,x,g,m){const v=c(u,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||xx),n.length>1&&n.sort(d||Cl),s.length>1&&s.sort(d||Cl)}function f(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:h}}function _x(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Pl,i.set(n,[a])):s>=r.length?(a=new Pl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new oe};break;case"SpotLight":e={position:new B,direction:new B,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Mx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Sx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){const t=new vx,e=Mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Oe,a=new Oe;function c(l){let h=0,f=0,u=0,d=0,p=0,x=0,g=0,m=0,v=0,M=0,S=0,E=0,y=0,_=0,b=0,C=0;l.sort(yx);for(let N=0,I=l.length;N<I;N++){const D=l[N],z=D.color,W=D.intensity,Z=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ci?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*W,f+=z.g*W,u+=z.b*W;else if(D.isSunLight){const tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,it=e.get(D);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=G;const mt=X.getViewportCount();for(let Dt=0;Dt<mt;Dt++)n.sunShadowMatrix[x+Dt]=X.getMatrix(Dt),n.sunShadowCascade[x+Dt]=X._cascadeData[Dt];x+=mt,p++}n.sun[d]=tt,d++}else if(D.isDirectionalLight){const tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,it=e.get(D);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=D.shadow.matrix,E++}n.directional[g]=tt,g++}else if(D.isSpotLight){const tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(z).multiplyScalar(W),tt.distance=Z,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,n.spot[v]=tt;const X=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,D.castShadow){const it=e.get(D);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=G,_++}v++}else if(D.isRectAreaLight){const tt=t.get(D);tt.color.copy(z).multiplyScalar(W),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=tt,M++}else if(D.isPointLight){const tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){const X=D.shadow,it=e.get(D);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=tt,m++}else if(D.isHemisphereLight){const tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(W),tt.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[S]=tt,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=b,n.version=Sx++)}function o(l,h){let f=0,u=0,d=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){const S=l[v];if(S.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),f++}else if(S.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(S.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:c,setupView:o,state:n}}function Ll(i){const t=new bx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function c(f){n.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Ex(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let c;return a===void 0?(c=new Ll(i),t.set(s,[c])):r>=a.length?(c=new Ll(i),a.push(c)):c=a[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}const wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`,Ax=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Rx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Il=new Oe,bs=new B,Ba=new B;function Cx(i,t,e){let n=new Gs;const s=new xt,r=new xt,a=new Ve,c=new Ud,o=new Fd,l={},h=e.maxTextureSize,f={[Ai]:xn,[xn]:Ai,[Nn]:Nn},u=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:wx,fragmentShader:Tx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new an;p.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new fe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let m=this.type;this.render=function(y,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Ru&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);const C=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ns),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=m!==this.type;D&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=y.length;z<W;z++){const Z=y[z],G=Z.shadow;if(G===void 0){re("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const tt=G.getFrameExtents();s.multiply(tt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ts){if(Z.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Vn(s.x,s.y,{format:Ci,type:Xn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new os(s.x,s.y,bn),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else Z.isPointLight?(G.map=new ac(s.x),G.map.depthTexture=new Eh(s.x,Wn)):(G.map=new Vn(s.x,s.y),G.map.depthTexture=new os(s.x,s.y,Wn)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=oi,this.type===Ps?(G.map.depthTexture.compareFunction=X?uh:hh,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const it=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,b);const mt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Dt=0;Dt<it;Dt++){const $=G.getCamera(Dt);if(Z.isPointLight){const U=G.camera,q=G.matrix,gt=Z.distance||U.far;gt!==U.far&&(U.far=gt,U.updateProjectionMatrix()),bs.setFromMatrixPosition(Z.matrixWorld),U.position.copy(bs),Ba.copy(U.position),Ba.add(Ax[Dt]),U.up.copy(Rx[Dt]),U.lookAt(Ba),U.updateMatrixWorld(),q.makeTranslation(-bs.x,-bs.y,-bs.z),Il.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Il,U.coordinateSystem,U.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(G.map),i.clear());const U=G.getViewport(Dt);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),I.viewport(a)}n=G.getFrustum(Dt),S(_,b,$,Z,mt,this.type)}G.isPointLightShadow!==!0&&this.type===Ts&&v(G,b),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,N)};function v(y,_){const b=t.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Vn(s.x,s.y,{format:Ci,type:Xn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function M(y,_,b,C){let A=null;const N=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)A=N;else if(A=b.isPointLight===!0?o:c,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=A.uuid,D=_.uuid;let z=l[I];z===void 0&&(z={},l[I]=z);let W=z[D];W===void 0&&(W=A.clone(),z[D]=W,_.addEventListener("dispose",E)),A=W}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Ts?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=i.properties.get(A);I.light=b}return A}function S(y,_,b,C,A,N){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Ts)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const z=t.update(y),W=y.material;if(Array.isArray(W)){const Z=z.groups;for(let G=0,tt=Z.length;G<tt;G++){const X=Z[G],it=W[X.materialIndex];if(it&&it.visible){const mt=M(y,it,C,N);y.onBeforeShadow(i,y,_,b,z,mt,X),i.renderBufferDirect(b,null,z,mt,y,X),y.onAfterShadow(i,y,_,b,z,mt,X)}}}else if(W.visible){const Z=M(y,W,C,N);y.onBeforeShadow(i,y,_,b,z,Z,null),i.renderBufferDirect(b,null,z,Z,y,null),y.onAfterShadow(i,y,_,b,z,Z,null)}}const D=y.children;for(let z=0,W=D.length;z<W;z++)S(D[z],_,b,C,A,N)}function E(y){y.target.removeEventListener("dispose",E);for(const b in l){const C=l[b],A=y.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Px(i,t){function e(){let L=!1;const K=new Ve;let ut=null;const Mt=new Ve(0,0,0,0);return{setMask:function(Lt){ut!==Lt&&!L&&(i.colorMask(Lt,Lt,Lt,Lt),ut=Lt)},setLocked:function(Lt){L=Lt},setClear:function(Lt,It,jt,ht,Y){Y===!0&&(Lt*=ht,It*=ht,jt*=ht),K.set(Lt,It,jt,ht),Mt.equals(K)===!1&&(i.clearColor(Lt,It,jt,ht),Mt.copy(K))},reset:function(){L=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,ut=null,Mt=null,Lt=null;return{setReversed:function(It){if(K!==It){const jt=t.get("EXT_clip_control");It?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),K=It;const ht=Lt;Lt=null,this.setClear(ht)}},getReversed:function(){return K},setTest:function(It){It?rt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(It){ut!==It&&!L&&(i.depthMask(It),ut=It)},setFunc:function(It){if(K&&(It=cf[It]),Mt!==It){switch(It){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=It}},setLocked:function(It){L=It},setClear:function(It){Lt!==It&&(Lt=It,K&&(It=1-It),i.clearDepth(It))},reset:function(){L=!1,ut=null,Mt=null,Lt=null,K=!1}}}function s(){let L=!1,K=null,ut=null,Mt=null,Lt=null,It=null,jt=null,ht=null,Y=null;return{setTest:function(j){L||(j?rt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(j){K!==j&&!L&&(i.stencilMask(j),K=j)},setFunc:function(j,J,wt){(ut!==j||Mt!==J||Lt!==wt)&&(i.stencilFunc(j,J,wt),ut=j,Mt=J,Lt=wt)},setOp:function(j,J,wt){(It!==j||jt!==J||ht!==wt)&&(i.stencilOp(j,J,wt),It=j,jt=J,ht=wt)},setLocked:function(j){L=j},setClear:function(j){Y!==j&&(i.clearStencil(j),Y=j)},reset:function(){L=!1,K=null,ut=null,Mt=null,Lt=null,It=null,jt=null,ht=null,Y=null}}}const r=new e,a=new n,c=new s;let o={};const l=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,E=null,y=null,_=null,b=new oe(0,0,0),C=0,A=!1,N=null,I=null,D=null,z=null,W=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,tt=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=tt>=2);let it=null,mt={};const Dt=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),U=new Ve().fromArray(Dt),q=new Ve().fromArray($);function gt(L,K,ut,Mt){const Lt=new Uint8Array(4),It=i.createTexture();i.bindTexture(L,It),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ut;jt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(K+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return It}const st={};st[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Os),At(!1),ae(Mc),rt(i.CULL_FACE),vt(ns);function rt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Et(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Jt(L,K){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[L]===K?!1:(i.bindFramebuffer(L,K),u[L]=K,!0)}function kt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function Qt(L,K){let ut=p,Mt=!1;if(L){ut=d.get(K),ut===void 0&&(ut=[],d.set(K,ut));const Lt=L.textures;if(ut.length!==Lt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let It=0,jt=Lt.length;It<jt;It++)ut[It]=i.COLOR_ATTACHMENT0+It;ut.length=Lt.length,Mt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ut)}function he(L){return x!==L?(i.useProgram(L),x=L,!0):!1}const ot={[es]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Lu]:i.FUNC_REVERSE_SUBTRACT};ot[Iu]=i.MIN,ot[Du]=i.MAX;const _t={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(L,K,ut,Mt,Lt,It,jt,ht,Y,j){if(L===ns){g===!0&&(Et(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),L!==Cu){if(L!==m||j!==A){if((v!==es||E!==es)&&(i.blendEquation(i.FUNC_ADD),v=es,E=es),j)switch(L){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",L);break}else switch(L){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",L);break}M=null,S=null,y=null,_=null,b.set(0,0,0),C=0,m=L,A=j}return}Lt=Lt||K,It=It||ut,jt=jt||Mt,(K!==v||Lt!==E)&&(i.blendEquationSeparate(ot[K],ot[Lt]),v=K,E=Lt),(ut!==M||Mt!==S||It!==y||jt!==_)&&(i.blendFuncSeparate(_t[ut],_t[Mt],_t[It],_t[jt]),M=ut,S=Mt,y=It,_=jt),(ht.equals(b)===!1||Y!==C)&&(i.blendColor(ht.r,ht.g,ht.b,Y),b.copy(ht),C=Y),m=L,A=!1}function Nt(L,K){L.side===Nn?Et(i.CULL_FACE):rt(i.CULL_FACE);let ut=L.side===xn;K&&(ut=!ut),At(ut),L.blending===Ls&&L.transparent===!1?vt(ns):vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const Mt=L.stencilWrite;c.setTest(Mt),Mt&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Kt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function ae(L){L!==Tu?(rt(i.CULL_FACE),L!==I&&(L===Mc?i.cullFace(i.BACK):L===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),I=L}function Yt(L){L!==D&&(G&&i.lineWidth(L),D=L)}function Kt(L,K,ut){L?(rt(i.POLYGON_OFFSET_FILL),(z!==K||W!==ut)&&(z=K,W=ut,a.getReversed()&&(K=-K,ut=-ut),i.polygonOffset(K,ut))):Et(i.POLYGON_OFFSET_FILL)}function de(L){L?rt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function be(L){L===void 0&&(L=i.TEXTURE0+Z-1),it!==L&&(i.activeTexture(L),it=L)}function O(L,K,ut){ut===void 0&&(it===null?ut=i.TEXTURE0+Z-1:ut=it);let Mt=mt[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},mt[ut]=Mt),(Mt.type!==L||Mt.texture!==K)&&(it!==ut&&(i.activeTexture(ut),it=ut),i.bindTexture(L,K||st[L]),Mt.type=L,Mt.texture=K)}function Re(){const L=mt[it];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function ke(){try{i.texSubImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function ft(){try{i.texImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function ct(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function Rt(L,K){f[L]!==K&&(i.pixelStorei(L,K),f[L]=K)}function bt(L){U.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),U.copy(L))}function Q(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function nt(L,K){let ut=l.get(K);ut===void 0&&(ut=new WeakMap,l.set(K,ut));let Mt=ut.get(L);Mt===void 0&&(Mt=i.getUniformBlockIndex(K,L.name),i.uniformBlockBinding(K,Mt,Mt),ut.set(L,Mt))}function Pt(L,K,ut){const Lt=l.get(K).get(L);o[Lt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,ut),o[Lt]=ut)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,mt={},u={},o={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,E=null,y=null,_=null,b=new oe(0,0,0),C=0,A=!1,N=null,I=null,D=null,z=null,W=null,U.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:rt,disable:Et,bindFramebuffer:Jt,getBoundFramebuffer:kt,drawBuffers:Qt,useProgram:he,setBlending:vt,setMaterial:Nt,setFlipSided:At,setCullFace:ae,setLineWidth:Yt,setPolygonOffset:Kt,setScissorTest:de,activeTexture:be,bindTexture:O,unbindTexture:Re,compressedTexImage2D:me,compressedTexImage3D:De,texImage2D:V,texImage3D:ft,pixelStorei:Rt,getParameter:ct,updateUBOMapping:nt,uniformBlockBinding:Pt,texStorage2D:R,texStorage3D:T,texSubImage2D:Ct,texSubImage3D:ke,compressedTexSubImage2D:te,compressedTexSubImage3D:ee,scissor:bt,viewport:Q,reset:Ft}}function Lx(i,t,e,n,s,r,a){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return g?new OffscreenCanvas(R,T):kr("canvas")}function v(R,T,V){let ft=1;const ct=ee(R);if((ct.width>V||ct.height>V)&&(ft=V/Math.max(ct.width,ct.height)),ft<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Rt=Math.floor(ft*ct.width),bt=Math.floor(ft*ct.height);u===void 0&&(u=m(Rt,bt));const Q=T?m(Rt,bt):u;return Q.width=Rt,Q.height=bt,Q.getContext("2d").drawImage(R,0,0,Rt,bt),re("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Rt+"x"+bt+")."),Q}else return"data"in R&&re("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function M(R){return R.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,V,ft,ct,Rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let bt;ft&&(bt=t.get("EXT_texture_norm16"),bt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&bt&&(Q=bt.R16_EXT),V===i.SHORT&&bt&&(Q=bt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),T===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&bt&&(Q=bt.RG16_EXT),V===i.SHORT&&bt&&(Q=bt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&bt&&(Q=bt.RGB16_EXT),V===i.SHORT&&bt&&(Q=bt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){const nt=Rt?Br:Ae.getTransfer(ct);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=nt===Fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&bt&&(Q=bt.RGBA16_EXT),V===i.SHORT&&bt&&(Q=bt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,T){let V;return R?T===null||T===Wn||T===rs?V=i.DEPTH24_STENCIL8:T===bn?V=i.DEPTH32F_STENCIL8:T===zs&&(V=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wn||T===rs?V=i.DEPTH_COMPONENT24:T===bn?V=i.DEPTH_COMPONENT32F:T===zs&&(V=i.DEPTH_COMPONENT16),V}function b(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){const T=new WeakRef(R);n.get(R).__ref=T,p.add(T),x.register(R,T,T)}function A(R){const T=n.get(R).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(R){D(R.target)}function I(R){z(R.target)}function D(R){R.removeEventListener("dispose",N),A(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function z(R){R.removeEventListener("dispose",I),A(R),tt(R)}function W(){for(const R of p){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):D(T))}p.clear(),f.clear()}function Z(R){const T=n.get(R);if(T.__webglInit===void 0)return;const V=R.source,ft=d.get(V);if(ft){const ct=ft[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(R),Object.keys(ft).length===0&&d.delete(V)}n.remove(R)}function G(R){const T=n.get(R);i.deleteTexture(T.__webglTexture);const V=R.source,ft=d.get(V);delete ft[T.__cacheKey],a.memory.textures--}function tt(R){const T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&D(V),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let Rt=0;Rt<T.__webglFramebuffer[ct].length;Rt++)i.deleteFramebuffer(T.__webglFramebuffer[ct][Rt]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ft=R.textures;for(let ct=0,Rt=ft.length;ct<Rt;ct++){const bt=n.get(ft[ct]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ft[ct])}n.remove(R)}let X=0;function it(){X=0}function mt(){return X}function Dt(R){X=R}function $(){const R=X;return R>=s.maxTextures&&re("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function U(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function q(R,T){const V=n.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const ft=R.image;if(ft===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(V,R,T);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function gt(R,T){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){vt(V,R,T);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function st(R,T){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){vt(V,R,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function rt(R,T){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Nt(V,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}const Et={[Ur]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Jt={[Ye]:i.NEAREST,[la]:i.NEAREST_MIPMAP_NEAREST,[Ec]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},kt={[ju]:i.NEVER,[fh]:i.ALWAYS,[tf]:i.LESS,[hh]:i.LEQUAL,[ef]:i.EQUAL,[uh]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function Qt(R,T){let V=T.magFilter,ft=T.minFilter;if(T.type===bn&&T.format!==oi&&T.format!==ti&&t.has("OES_texture_float_linear")===!1&&((V!==Ye||ft!==Ye&&ft!==la)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ye,ft=ft!==Ye&&ft!==gn&&T.mipmaps.length>0?la:Ye),i.texParameteri(R,i.TEXTURE_WRAP_S,Et[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Et[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Et[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Jt[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Jt[ft]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ye||T.minFilter!==Ec&&T.minFilter!==ss||T.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function he(R,T){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),C(T));const ft=T.source;let ct=d.get(ft);ct===void 0&&(ct={},d.set(ft,ct));const Rt=U(T);if(Rt!==R.__cacheKey){ct[Rt]===void 0&&(ct[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ct[Rt].usedTimes++;const bt=ct[R.__cacheKey];bt!==void 0&&(ct[R.__cacheKey].usedTimes--,bt.usedTimes===0&&G(T)),R.__cacheKey=Rt,R.__webglTexture=ct[Rt].texture}return V}function ot(R,T,V){return Math.floor(Math.floor(R/V)/T)}function _t(R,T,V,ft){const Rt=R.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,ft,T.data);else{Rt.sort((Ft,L)=>Ft.start-L.start);let bt=0;for(let Ft=1;Ft<Rt.length;Ft++){const L=Rt[bt],K=Rt[Ft],ut=L.start+L.count,Mt=ot(K.start,T.width,4),Lt=ot(L.start,T.width,4);K.start<=ut+1&&Mt===Lt&&ot(K.start+K.count-1,T.width,4)===Mt?L.count=Math.max(L.count,K.start+K.count-L.start):(++bt,Rt[bt]=K)}Rt.length=bt+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ft=0,L=Rt.length;Ft<L;Ft++){const K=Rt[Ft],ut=Math.floor(K.start/4),Mt=Math.ceil(K.count/4),Lt=ut%T.width,It=Math.floor(ut/T.width),jt=Mt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Lt,It,jt,ht,V,ft,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function vt(R,T,V){let ft=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=i.TEXTURE_3D);const ct=he(R,T),Rt=T.source;e.bindTexture(ft,R.__webglTexture,i.TEXTURE0+V);const bt=n.get(Rt);if(Rt.version!==bt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ht=Ae.getPrimaries(Ae.workingColorSpace),Y=T.colorSpace===di?null:Ae.getPrimaries(T.colorSpace),j=T.colorSpace===di||ht===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=v(T.image,!1,s.maxTextureSize);nt=te(T,nt);const Pt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type);let L=y(T.internalFormat,Pt,Ft,T.normalized,T.colorSpace,T.isVideoTexture);Qt(ft,T);let K;const ut=T.mipmaps,Mt=T.isVideoTexture!==!0,Lt=bt.__version===void 0||ct===!0,It=Rt.dataReady,jt=b(T,nt);if(T.isDepthTexture)L=_(T.format===ti,T.type),Lt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,L,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,L,nt.width,nt.height,0,Pt,Ft,null));else if(T.isDataTexture)if(ut.length>0){Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,jt,L,ut[0].width,ut[0].height);for(let ht=0,Y=ut.length;ht<Y;ht++)K=ut[ht],Mt?It&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,Pt,Ft,K.data):e.texImage2D(i.TEXTURE_2D,ht,L,K.width,K.height,0,Pt,Ft,K.data);T.generateMipmaps=!1}else Mt?(Lt&&e.texStorage2D(i.TEXTURE_2D,jt,L,nt.width,nt.height),It&&_t(T,nt,Pt,Ft)):e.texImage2D(i.TEXTURE_2D,0,L,nt.width,nt.height,0,Pt,Ft,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,L,ut[0].width,ut[0].height,nt.depth);for(let ht=0,Y=ut.length;ht<Y;ht++)if(K=ut[ht],T.format!==Hn)if(Pt!==null)if(Mt){if(It)if(T.layerUpdates.size>0){const j=ul(K.width,K.height,T.format,T.type);for(const J of T.layerUpdates){const wt=K.data.subarray(J*j/K.data.BYTES_PER_ELEMENT,(J+1)*j/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,J,K.width,K.height,1,Pt,wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,nt.depth,Pt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,L,K.width,K.height,nt.depth,0,K.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,nt.depth,Pt,Ft,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,L,K.width,K.height,nt.depth,0,Pt,Ft,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,jt,L,ut[0].width,ut[0].height);for(let ht=0,Y=ut.length;ht<Y;ht++)K=ut[ht],T.format!==Hn?Pt!==null?Mt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,Pt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,L,K.width,K.height,0,K.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?It&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,Pt,Ft,K.data):e.texImage2D(i.TEXTURE_2D,ht,L,K.width,K.height,0,Pt,Ft,K.data)}else if(T.isDataArrayTexture)if(Mt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,L,nt.width,nt.height,nt.depth),It)if(T.layerUpdates.size>0){const ht=ul(nt.width,nt.height,T.format,T.type);for(const Y of T.layerUpdates){const j=nt.data.subarray(Y*ht/nt.data.BYTES_PER_ELEMENT,(Y+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,nt.width,nt.height,1,Pt,Ft,j)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Pt,Ft,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,nt.width,nt.height,nt.depth,0,Pt,Ft,nt.data);else if(T.isData3DTexture)Mt?(Lt&&e.texStorage3D(i.TEXTURE_3D,jt,L,nt.width,nt.height,nt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Pt,Ft,nt.data)):e.texImage3D(i.TEXTURE_3D,0,L,nt.width,nt.height,nt.depth,0,Pt,Ft,nt.data);else if(T.isFramebufferTexture){if(Lt)if(Mt)e.texStorage2D(i.TEXTURE_2D,jt,L,nt.width,nt.height);else{let ht=nt.width,Y=nt.height;for(let j=0;j<jt;j++)e.texImage2D(i.TEXTURE_2D,j,L,ht,Y,0,Pt,Ft,null),ht>>=1,Y>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ht){ht.appendChild(nt),f.add(T),ht.onpaint=wt=>{const Ot=wt.changedElements;for(const zt of f)Ot.includes(zt.image)&&(zt.needsUpdate=!0)},ht.requestPaint();return}let Y;try{Y=ht.getElementImageDefaultSize(nt)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;ht.requestPaint();return}const j=Math.ceil(Y.width),J=Math.ceil(Y.height);if(j===0||J===0)return;(Lt||R.__width!==j||R.__height!==J)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,j,J,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=j,R.__height=J),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:j,height:J}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(Mt&&Lt){const ht=ee(ut[0]);e.texStorage2D(i.TEXTURE_2D,jt,L,ht.width,ht.height)}for(let ht=0,Y=ut.length;ht<Y;ht++)K=ut[ht],Mt?It&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Pt,Ft,K):e.texImage2D(i.TEXTURE_2D,ht,L,Pt,Ft,K);T.generateMipmaps=!1}else if(Mt){if(Lt){const ht=ee(nt);e.texStorage2D(i.TEXTURE_2D,jt,L,ht.width,ht.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Ft,nt)}else e.texImage2D(i.TEXTURE_2D,0,L,Pt,Ft,nt);M(T)&&T.mipmapsAutoUpdate===!0&&S(ft),bt.__version=Rt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Nt(R,T,V){if(T.image.length!==6)return;const ft=he(R,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const Rt=n.get(ct);if(ct.version!==Rt.__version||ft===!0){e.activeTexture(i.TEXTURE0+V);const bt=Ae.getPrimaries(Ae.workingColorSpace),Q=T.colorSpace===di?null:Ae.getPrimaries(T.colorSpace),nt=T.colorSpace===di||bt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ft=T.image[0]&&T.image[0].isDataTexture,L=[];for(let J=0;J<6;J++)!Pt&&!Ft?L[J]=v(T.image[J],!0,s.maxCubemapSize):L[J]=Ft?T.image[J].image:T.image[J],L[J]=te(T,L[J]);const K=L[0],ut=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type);let Lt=y(T.internalFormat,ut,Mt,T.normalized,T.colorSpace);const It=T.isVideoTexture!==!0,jt=Rt.__version===void 0||ft===!0,ht=ct.dataReady;let Y=b(T,K);Qt(i.TEXTURE_CUBE_MAP,T);let j;if(T.isDepthTexture){if(Lt=_(T.format===ti,T.type),jt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,K.width,K.height);else for(let J=0;J<6;J++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Lt,K.width,K.height,0,ut,Mt,null)}else if(Pt){It&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Lt,K.width,K.height);for(let J=0;J<6;J++){j=L[J].mipmaps;for(let wt=0;wt<j.length;wt++){const Ot=j[wt];T.format!==Hn?ut!==null?It?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,Ot.width,Ot.height,ut,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,Lt,Ot.width,Ot.height,0,Ot.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,Ot.width,Ot.height,ut,Mt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,Lt,Ot.width,Ot.height,0,ut,Mt,Ot.data)}}}else{if(j=T.mipmaps,It&&jt){j.length>0&&Y++;const J=ee(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Lt,J.width,J.height)}for(let J=0;J<6;J++)if(Ft){It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,L[J].width,L[J].height,ut,Mt,L[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Lt,L[J].width,L[J].height,0,ut,Mt,L[J].data);for(let wt=0;wt<j.length;wt++){const zt=j[wt].image[J].image;It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,zt.width,zt.height,ut,Mt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,Lt,zt.width,zt.height,0,ut,Mt,zt.data)}}else{It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ut,Mt,L[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Lt,ut,Mt,L[J]);for(let wt=0;wt<j.length;wt++){const Ot=j[wt];It?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,ut,Mt,Ot.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,Lt,ut,Mt,Ot.image[J])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Rt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function At(R,T,V,ft,ct,Rt){const bt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),nt=y(V.internalFormat,bt,Q,V.normalized,V.colorSpace),Pt=n.get(T),Ft=n.get(V);if(Ft.__renderTarget=T,!Pt.__hasExternalTextures){const L=Math.max(1,T.width>>Rt),K=Math.max(1,T.height>>Rt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,Rt,nt,L,K,T.depth,0,bt,Q,null):e.texImage2D(ct,Rt,nt,L,K,0,bt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ct(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ct,Ft.__webglTexture,0,De(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ct,Ft.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){const ft=T.depthTexture,ct=ft&&ft.isDepthTexture?ft.type:null,Rt=_(T.stencilBuffer,ct),bt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),Rt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),Rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,R)}else{const ft=T.textures;for(let ct=0;ct<ft.length;ct++){const Rt=ft[ct],bt=r.convert(Rt.format,Rt.colorSpace),Q=r.convert(Rt.type),nt=y(Rt.internalFormat,bt,Q,Rt.normalized,Rt.colorSpace);Ct(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),nt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(R,T,V){const ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ct=n.get(T.depthTexture);ct.__renderTarget=T;const Rt=ft?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||Rt.width!==T.width||Rt.height!==T.height)&&(Rt.width=T.width,Rt.height=T.height,T.depthTexture.needsUpdate=!0),ft?rt(T.depthTexture,0):q(T.depthTexture,0);const bt=ct.__webglTexture,Q=De(T),nt=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Pt=T.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===oi)Ct(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,nt,bt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,nt,bt,0);else if(T.depthTexture.format===ti)Ct(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,nt,bt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,nt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(R){const T=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const ft=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){const ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",ct)};ft.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=ft}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ft=0;ft<6;ft++)Yt(T.__webglFramebuffer[ft],R,ft);else R.texture.mipmaps.length>0?Yt(T.__webglFramebuffer[0],R,0):Yt(T.__webglFramebuffer,R,0);else if(V){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=i.createRenderbuffer(),ae(T.__webglDepthbuffer[ft],R,!1);else{const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=T.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ae(T.__webglDepthbuffer,R,!1);else{const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(R,T,V){const ft=n.get(R);T!==void 0&&At(ft.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Kt(R)}function be(R){const T=R.texture,V=n.get(R),ft=n.get(T);R.addEventListener("dispose",I),C(R);const ct=R.textures,Rt=R.isWebGLCubeRenderTarget===!0,bt=ct.length>1;if(bt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=T.version,a.memory.textures++),Rt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let nt=0;nt<T.mipmaps.length;nt++)V.__webglFramebuffer[Q][nt]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(bt)for(let Q=0,nt=ct.length;Q<nt;Q++){const Pt=n.get(ct[Q]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ct(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ct.length;Q++){const nt=ct[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);const Pt=r.convert(nt.format,nt.colorSpace),Ft=r.convert(nt.type),L=y(nt.internalFormat,Pt,Ft,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),K=De(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)At(V.__webglFramebuffer[Q][nt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else At(V.__webglFramebuffer[Q],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let Q=0,nt=ct.length;Q<nt;Q++){const Pt=ct[Q],Ft=n.get(Pt);let L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ft.__webglTexture),Qt(L,Pt),At(V.__webglFramebuffer,R,Pt,i.COLOR_ATTACHMENT0+Q,L,0),M(Pt)&&S(L)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ft.__webglTexture),Qt(Q,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)At(V.__webglFramebuffer[nt],R,T,i.COLOR_ATTACHMENT0,Q,nt);else At(V.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Q,0);M(T)?S(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Kt(R)}function O(R){const T=R.textures;for(let V=0,ft=T.length;V<ft;V++){const ct=T[V];if(M(ct)&&ct.mipmapsAutoUpdate===!0){const Rt=E(R),bt=n.get(ct).__webglTexture;e.bindTexture(Rt,bt),S(Rt),e.unbindTexture()}}}const Re=[];function me(R){if(R.samples>0){if(Ct(R)===!1){const T=R.textures,V=R.width,ft=R.height;let ct=i.COLOR_BUFFER_BIT;const Rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(R),Q=T.length>1;if(Q)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Pt]);const Ft=n.get(T[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,V,ft,0,0,V,ft,ct,i.NEAREST),o===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+Pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Re.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Pt]);const Ft=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){const T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function De(R){return Math.min(s.maxSamples,R.samples)}function Ct(R){const T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(R){const T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function te(R,T){const V=R.colorSpace,ft=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==zr&&V!==di&&(Ae.getTransfer(V)===Fe?(ft!==Hn||ct!==yn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",V)),T}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=it,this.getTextureUnits=mt,this.setTextureUnits=Dt,this.setTexture2D=q,this.setTexture2DArray=gt,this.setTexture3D=st,this.setTextureCube=rt,this.rebindTextures=de,this.setupRenderTarget=be,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Ct,this.dispose=W}function Ix(i,t){function e(n,s=di){let r;const a=Ae.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===lh)return i.RGB;if(n===Hn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Ir||n===Dr)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Qa||n===ja||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===Fr||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===no)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===so)return r.COMPRESSED_R11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_o)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===bo||n===Eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===To||n===Or||n===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`;class Ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new wh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mi({vertexShader:Dx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fx extends Ii{constructor(t,e){super();const n=this;let s=null,r=1,a=null,c="local-floor",o=1,l=null,h=null,f=null,u=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new Ux,m={},v=e.getContextAttributes();let M=null,S=null;const E=[],y=[],_=new xt;let b=null,C=null;const A=new Sn;A.viewport=new Ve;const N=new Sn;N.viewport=new Ve;const I=[A,N],D=new Wd;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let q=E[U];return q===void 0&&(q=new _a,E[U]=q),q.getTargetRaySpace()},this.getControllerGrip=function(U){let q=E[U];return q===void 0&&(q=new _a,E[U]=q),q.getGripSpace()},this.getHand=function(U){let q=E[U];return q===void 0&&(q=new _a,E[U]=q),q.getHandSpace()};function Z(U){const q=y.indexOf(U.inputSource);if(q===-1)return;const gt=E[q];gt!==void 0&&(gt.update(U.inputSource,U.frame,l||a),gt.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let U=0;U<E.length;U++){const q=y[U];q!==null&&(y[U]=null,E[U].disconnect(q))}z=null,W=null,g.reset();for(const U in m)delete m[U];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,S=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),C!==null){const U=C.camera;U.fov=C.fov,U.zoom=C.zoom,U.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){c=U,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,st=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=v.stencil?ti:oi,st=v.stencil?rs:Wn);const Et={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Vn(u.textureWidth,u.textureHeight,{format:Hn,type:yn,depthTexture:new os(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Vn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(U){for(let q=0;q<U.removed.length;q++){const gt=U.removed[q],st=y.indexOf(gt);st>=0&&(y[st]=null,E[st].disconnect(gt))}for(let q=0;q<U.added.length;q++){const gt=U.added[q];let st=y.indexOf(gt);if(st===-1){for(let Et=0;Et<E.length;Et++)if(Et>=y.length){y.push(gt),st=Et;break}else if(y[Et]===null){y[Et]=gt,st=Et;break}if(st===-1)break}const rt=E[st];rt&&rt.connect(gt)}}function X(U,q){q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let q=U.near,gt=U.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),D.near=N.near=A.near=q,D.far=N.far=A.far=gt,(z!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,W=D.far),D.layers.mask=U.layers.mask|6,A.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const st=U.parent,rt=D.cameras;X(D,st);for(let Et=0;Et<rt.length;Et++)X(rt[Et],st);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&U.isPerspectiveCamera&&(C={camera:U,fov:U.fov,zoom:U.zoom}),it(U,D,st)};function it(U,q,gt){gt===null?U.matrix.copy(q.matrixWorld):(U.matrix.copy(gt.matrixWorld),U.matrix.invert(),U.matrix.multiply(q.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(q.projectionMatrix),U.projectionMatrixInverse.copy(q.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=as*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(U){o=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(U){return m[U]};let mt=null;function Dt(U,q){if(h=q.getViewerPose(l||a),p=q,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let st=!1;gt.length!==D.cameras.length&&(D.cameras.length=0,st=!0);for(let kt=0;kt<gt.length;kt++){const Qt=gt[kt];let he=null;if(d!==null)he=d.getViewport(Qt);else{const _t=f.getViewSubImage(u,Qt);he=_t.viewport,kt===0&&(t.setRenderTargetTextures(S,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(S))}let ot=I[kt];ot===void 0&&(ot=new Sn,ot.layers.enable(kt),ot.viewport=new Ve,I[kt]=ot),ot.matrix.fromArray(Qt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Qt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(he.x,he.y,he.width,he.height),kt===0&&(D.matrix.copy(ot.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),st===!0&&D.cameras.push(ot)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const kt=f.getDepthInformation(gt[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<gt.length;kt++){const Qt=gt[kt].camera;if(Qt){let he=m[Qt];he||(he=new wh,m[Qt]=he);const ot=f.getCameraImage(Qt);he.sourceTexture=ot}}}}for(let gt=0;gt<E.length;gt++){const st=y[gt],rt=E[gt];st!==null&&rt!==void 0&&rt.update(st,q,l||a)}mt&&mt(U,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),p=null}const $=new Oh;$.setAnimationLoop(Dt),this.setAnimationLoop=function(U){mt=U},this.dispose=function(){}}}const Ox=new Oe,Zh=new le;Zh.set(-1,0,0,0,1,0,0,0,1);function zx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?o(g,m,v,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bx(i,t,e,n){let s={},r={};function a(v,M){const S=M.program;n.uniformBlockBinding(v,S,s[v.id])}function c(v,M){let S=s[v.id];S===void 0&&(p(v),S=o(v),s[v.id]=S,v.addEventListener("dispose",g));const E=M.program;n.updateUBOMapping(v,E);const y=t.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function o(v){const M=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){const M=s[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,_=S.length;y<_;y++){const b=S[y];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],y,C,E);else h(b,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,S,E){if(u(v,M,S,E)===!0){const y=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){const A=_[C],N=x(A,!0);f(A,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function u(v,M,S,E){const y=v.value,_=M+"_"+S;if(Array.isArray(y)){E[_]===void 0&&(E[_]=[]);const b=E[_];let C=!1;for(let A=0;A<y.length;A++)d(y[A],b,A)===!0&&(C=!0);return C}return d(y,E,_)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{const E=M[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let S=0;const E=16;for(let _=0,b=M.length;_<b;_++){const C=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,N=C.length;A<N;A++){const I=C[A],D=Array.isArray(I.value)?I.value:[I.value],z=Array.isArray(M[_])||Array.isArray(I.value);let W=S;for(let G=0,tt=D.length;G<tt;G++){const X=D[G],it=x(X,z),mt=S%E,Dt=mt%it.boundary,$=mt+Dt;S+=Dt,$!==0&&E-$<it.storage&&(S+=E-$),G===0&&(W=S),S+=it.storage}const Z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Z((S-W)/Float32Array.BYTES_PER_ELEMENT),I.__offset=W}}const y=S%E;return y>0&&(S+=E-y),v.__size=S,v.__cache={},this}function x(v,M){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):re("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const M=v.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:c,dispose:m}}const kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function Gx(){return kn===null&&(kn=new yh(kx,16,16,Ci,Xn),kn.name="DFG_LUT",kn.minFilter=gn,kn.magFilter=gn,kn.wrapS=ni,kn.wrapT=ni,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class Hx{constructor(t={}){const{canvas:e=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=d,g=new Set([Yo,qo,Xo]),m=new Set([yn,Wn,zs,rs,Ho,Vo]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,y=null;const _=[],b=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,I=null,D=null,z=null,W=null;this._outputColorSpace=Ke;let Z=0,G=0,tt=null,X=-1,it=null;const mt=new Ve,Dt=new Ve;let $=null;const U=new oe(0);let q=0,gt=e.width,st=e.height,rt=1,Et=null,Jt=null;const kt=new Ve(0,0,gt,st),Qt=new Ve(0,0,gt,st);let he=!1;const ot=new Gs,_t=new jo;let vt=!1,Nt=!1;const At=new Oe,ae=new B,Yt=new Ve,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function be(){return tt===null?rt:1}let O=n;function Re(w,P){return e.getContext(w,P)}let me,De,Ct,ke,te,ee,R,T,V,ft,ct,Rt,bt,Q,nt,Pt,Ft,L,K,ut,Mt,Lt,It;try{const w={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ko}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",J,!1),O===null){const P="webgl2";if(O=Re(P,w),O===null)throw Re(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(w){throw e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",J,!1),Pe("WebGLRenderer: "+w.message),w}function jt(){me=new X0(O),me.init(),Mt=new Ix(O,me),De=new N0(O,me,t,Mt),Ct=new Px(O,me),De.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),D=O.createFramebuffer(),z=O.createFramebuffer(),W=O.createFramebuffer(),ke=new Z0(O),te=new gx,ee=new Lx(O,me,Ct,te,De,Mt,ke),R=new W0(A),T=new qd(O),Lt=new I0(O,T),V=new q0(O,T,ke,Lt),ft=new K0(O,V,T,Lt,ke),L=new J0(O,De,ee),nt=new U0(te),ct=new mx(A,R,me,De,Lt,nt),Rt=new zx(A,te),bt=new _x,Q=new Ex(me),Ft=new L0(A,R,Ct,ft,p,o),Pt=new Cx(A,ft,De),It=new Bx(O,ke,De,Ct),K=new D0(O,me,ke),ut=new Y0(O,me,ke),ke.programs=ct.programs,A.capabilities=De,A.extensions=me,A.properties=te,A.renderLists=bt,A.shadowMap=Pt,A.state=Ct,A.info=ke}x!==yn&&(C=new Q0(x,e.width,e.height,c,s,r));const ht=new Fx(A,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(w){w===void 0||w===rt||(rt=w,this.setSize(gt,st,!1))},this.getSize=function(w){return w.set(gt,st)},this.setSize=function(w,P,H=!0){if(ht.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=w,st=P,e.width=Math.floor(w*rt),e.height=Math.floor(P*rt),H===!0&&(e.style.width=w+"px",e.style.height=P+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,P)},this.getDrawingBufferSize=function(w){return w.set(gt*rt,st*rt).floor()},this.setDrawingBufferSize=function(w,P,H){gt=w,st=P,rt=H,e.width=Math.floor(w*H),e.height=Math.floor(P*H),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,P)},this.setEffects=function(w){if(x===yn){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let P=0;P<w.length;P++)if(w[P].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(mt)},this.getViewport=function(w){return w.copy(kt)},this.setViewport=function(w,P,H,F){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,P,H,F),Ct.viewport(mt.copy(kt).multiplyScalar(be()).round())},this.getScissor=function(w){return w.copy(Qt)},this.setScissor=function(w,P,H,F){w.isVector4?Qt.set(w.x,w.y,w.z,w.w):Qt.set(w,P,H,F),Ct.scissor(Dt.copy(Qt).multiplyScalar(be()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){Ct.setScissorTest(he=w)},this.setOpaqueSort=function(w){Et=w},this.setTransparentSort=function(w){Jt=w},this.getClearColor=function(w){return w.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(w=!0,P=!0,H=!0){let F=0;if(w){let k=!1;if(tt!==null){const et=tt.texture.format;k=g.has(et)}if(k){const et=tt.texture.type,pt=m.has(et),St=Ft.getClearColor(),lt=Ft.getClearAlpha(),at=St.r,Wt=St.g,ie=St.b;pt?(v[0]=at,v[1]=Wt,v[2]=ie,v[3]=lt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=at,M[1]=Wt,M[2]=ie,M[3]=lt,O.clearBufferiv(O.COLOR,0,M))}else F|=O.COLOR_BUFFER_BIT}P&&(F|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(F|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&O.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",J,!1),C!==null&&C.dispose(),Ft.dispose(),bt.dispose(),Q.dispose(),ee.dispose(),te.dispose(),R.dispose(),ft.dispose(),V.dispose(),Lt.dispose(),It.dispose(),ct.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ue),ht.removeEventListener("sessionend",Ee),We.stop()};function Y(w){w.preventDefault(),Gr("WebGLRenderer: Context Lost."),N=!0}function j(){Gr("WebGLRenderer: Context Restored."),N=!1;const w=ke.autoReset,P=Pt.enabled,H=Pt.autoUpdate,F=Pt.needsUpdate,k=Pt.type;jt(),ke.autoReset=w,Pt.enabled=P,Pt.autoUpdate=H,Pt.needsUpdate=F,Pt.type=k}function J(w){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){const P=w.target;P.removeEventListener("dispose",wt),Ot(P)}function Ot(w){zt(w),te.remove(w)}function zt(w){const P=te.get(w).programs;P!==void 0&&(P.forEach(function(H){ct.releaseProgram(H)}),(w.isShaderMaterial||w.isNodeMaterial)&&ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,P,H,F,k,et){P===null&&(P=Kt);const pt=k.isMesh&&k.matrixWorld.determinantAffine()<0,St=ge(w,P,H,F,k);Ct.setMaterial(F,pt);let lt=H.index,at=1;if(F.wireframe===!0){if(lt=V.getWireframeAttribute(H),lt===void 0)return;at=2}const Wt=H.drawRange,ie=H.attributes.position;let Bt=Wt.start*at,se=(Wt.start+Wt.count)*at;et!==null&&(Bt=Math.max(Bt,et.start*at),se=Math.min(se,(et.start+et.count)*at)),lt!==null?(Bt=Math.max(Bt,0),se=Math.min(se,lt.count)):ie!=null&&(Bt=Math.max(Bt,0),se=Math.min(se,ie.count));const ce=se-Bt;if(ce<0||ce===1/0)return;Lt.setup(k,F,St,H,lt);let ve,Ce=K;if(lt!==null&&(ve=T.get(lt),Ce=ut,Ce.setIndex(ve)),k.isMesh)F.wireframe===!0?(Ct.setLineWidth(F.wireframeLinewidth*be()),Ce.setMode(O.LINES)):Ce.setMode(O.TRIANGLES);else if(k.isLine){let Be=F.linewidth;Be===void 0&&(Be=1),Ct.setLineWidth(Be*be()),k.isLineSegments?Ce.setMode(O.LINES):k.isLineLoop?Ce.setMode(O.LINE_LOOP):Ce.setMode(O.LINE_STRIP)}else k.isPoints?Ce.setMode(O.POINTS):k.isSprite&&Ce.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Be=k._multiDrawStarts,dt=k._multiDrawCounts,Ht=k._multiDrawCount,$t=lt?T.get(lt).bytesPerElement:1,Me=te.get(F).currentProgram.getUniforms();for(let Ne=0;Ne<Ht;Ne++)Me.setValue(O,"_gl_DrawID",Ne),Ce.render(Be[Ne]/$t,dt[Ne])}else if(k.isInstancedMesh)Ce.renderInstances(Bt,ce,k.count);else if(H.isInstancedBufferGeometry){const Be=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,dt=Math.min(H.instanceCount,Be);Ce.renderInstances(Bt,ce,dt)}else Ce.render(Bt,ce)};function pe(w,P,H,F){I!==null&&w.isNodeMaterial&&I.setObject(F,w),vt===!0&&nt.setState(w,H,!1),w.transparent===!0&&w.side===Nn&&w.forceSinglePass===!1?(w.side=xn,w.needsUpdate=!0,qt(w,P,F),w.side=Ai,w.needsUpdate=!0,qt(w,P,F),w.side=Nn):qt(w,P,F)}this.compile=function(w,P,H=null){H===null&&(H=w),I!==null&&I.renderStart(w,P,H),y=Q.get(H),y.init(P),b.push(y),H.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),w!==H&&w.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),Nt=this.localClippingEnabled,vt=nt.init(this.clippingPlanes,Nt),vt===!0&&nt.setGlobalState(this.clippingPlanes,P),I!==null&&Pt.render(y.state.shadowsArray,H,P);const F=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const et=k.material;if(et)if(Array.isArray(et))for(let pt=0;pt<et.length;pt++){const St=et[pt];pe(St,H,P,k),F.add(St)}else pe(et,H,P,k),F.add(et)}),y=b.pop(),I!==null&&I.renderEnd(),F},this.compileAsync=function(w,P,H=null){const F=this.compile(w,P,H);return new Promise(k=>{function et(){if(F.forEach(function(pt){const lt=te.get(pt).currentProgram;(lt===void 0||lt.isReady())&&F.delete(pt)}),F.size===0){k(w);return}setTimeout(et,10)}me.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let _e=null;function ye(w){_e&&_e(w)}function Ue(){We.stop()}function Ee(){We.start()}const We=new Oh;We.setAnimationLoop(ye),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(w){_e=w,ht.setAnimationLoop(w),w===null?We.stop():We.start()},ht.addEventListener("sessionstart",Ue),ht.addEventListener("sessionend",Ee),this.render=function(w,P){if(P!==void 0&&P.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(w,P);const H=ht.enabled===!0&&ht.isPresenting===!0,F=C!==null&&(tt===null||H)&&C.begin(A,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(P),P=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,P,tt),y=Q.get(w,b.length),y.init(P),y.state.textureUnits=ee.getTextureUnits(),b.push(y),At.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?_t.setFromArrayCamera(P):ot.setFromProjectionMatrix(At,Un,P.reversedDepth),Nt=this.localClippingEnabled,vt=nt.init(this.clippingPlanes,Nt),E=bt.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const pt=A.xr.getDepthSensingMesh();pt!==null&&on(pt,P,-1/0,A.sortObjects)}on(w,P,0,A.sortObjects),E.finish(),I!==null&&I.updateLights(y.state.lightsArray),A.sortObjects===!0&&E.sort(Et,Jt),de=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,de&&Ft.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),vt===!0&&nt.beginShadows();const k=y.state.shadowsArray;if(Pt.render(k,w,P),vt===!0&&nt.endShadows(),(F&&C.hasRenderPass())===!1){const pt=E.opaque,St=E.transmissive;if(y.setupLights(),P.isArrayCamera){const lt=P.cameras;if(St.length>0)for(let at=0,Wt=lt.length;at<Wt;at++){const ie=lt[at];mn(pt,St,w,ie)}de&&Ft.render(w);for(let at=0,Wt=lt.length;at<Wt;at++){const ie=lt[at];fn(E,w,ie,ie.viewport)}}else St.length>0&&mn(pt,St,w,P),de&&Ft.render(w),fn(E,w,P)}tt!==null&&G===0&&(ee.updateMultisampleRenderTarget(tt),ee.updateRenderTargetMipmap(tt)),F&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,P),Lt.resetDefaultState(),X=-1,it=null,b.pop(),b.length>0?(y=b[b.length-1],ee.setTextureUnits(y.state.textureUnits),vt===!0&&nt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,I!==null&&I.renderEnd()};function on(w,P,H,F){if(w.visible===!1)return;if(w.layers.test(P.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(P);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){const pt=P.isArrayCamera?_t:ot;if(!w.frustumCulled||w.intersectsFrustum(pt)){F&&Yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);const St=ft.update(w),lt=w.material;lt.visible&&E.push(w,St,lt,H,Yt.z,null,P)}}else if(w.isMesh||w.isLine||w.isPoints){const pt=P.isArrayCamera?_t:ot;if(!w.frustumCulled||w.intersectsFrustum(pt)){const St=ft.update(w),lt=w.material;if(F&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Yt.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Yt.copy(St.boundingSphere.center)),Yt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(lt)){const at=St.groups;for(let Wt=0,ie=at.length;Wt<ie;Wt++){const Bt=at[Wt],se=lt[Bt.materialIndex];se&&se.visible&&E.push(w,St,se,H,Yt.z,Bt,P)}}else lt.visible&&E.push(w,St,lt,H,Yt.z,null,P)}}}const et=w.children;for(let pt=0,St=et.length;pt<St;pt++)on(et[pt],P,H,F)}function fn(w,P,H,F){const{opaque:k,transmissive:et,transparent:pt}=w;y.setupLightsView(H),vt===!0&&nt.setGlobalState(A.clippingPlanes,H),F&&Ct.viewport(mt.copy(F)),k.length>0&&Xt(k,P,H),et.length>0&&Xt(et,P,H),pt.length>0&&Xt(pt,P,H),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function mn(w,P,H,F){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[F.id]===void 0){const Bt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[F.id]=new Vn(1,1,{generateMipmaps:!0,type:Bt?Xn:yn,minFilter:ss,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}const et=y.state.transmissionRenderTarget[F.id],pt=F.viewport||mt;et.setSize(pt.z*A.transmissionResolutionScale,pt.w*A.transmissionResolutionScale);const St=A.getRenderTarget(),lt=A.getActiveCubeFace(),at=A.getActiveMipmapLevel();A.setRenderTarget(et),A.getClearColor(U),q=A.getClearAlpha(),q<1&&A.setClearColor(16777215,.5),A.clear(),de&&Ft.render(H);const Wt=A.toneMapping;A.toneMapping=ri;const ie=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),y.setupLightsView(F),vt===!0&&nt.setGlobalState(A.clippingPlanes,F),Xt(w,H,F),ee.updateMultisampleRenderTarget(et),ee.updateRenderTargetMipmap(et),me.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let se=0,ce=P.length;se<ce;se++){const ve=P[se],{object:Ce,geometry:Be,material:dt,group:Ht}=ve;if(dt.side===Nn&&Ce.layers.test(F.layers)){const $t=dt.side;dt.side=xn,dt.needsUpdate=!0,Vt(Ce,H,F,Be,dt,Ht),dt.side=$t,dt.needsUpdate=!0,Bt=!0}}Bt===!0&&(ee.updateMultisampleRenderTarget(et),ee.updateRenderTargetMipmap(et))}A.setRenderTarget(St,lt,at),A.setClearColor(U,q),ie!==void 0&&(F.viewport=ie),A.toneMapping=Wt}function Xt(w,P,H){const F=P.isScene===!0?P.overrideMaterial:null;for(let k=0,et=w.length;k<et;k++){const pt=w[k],{object:St,geometry:lt,group:at}=pt;let Wt=pt.material;Wt.allowOverride===!0&&F!==null&&(Wt=F),St.layers.test(H.layers)&&Vt(St,P,H,lt,Wt,at)}}function Vt(w,P,H,F,k,et){I!==null&&k.isNodeMaterial&&I.setObject(w,k),w.onBeforeRender(A,P,H,F,k,et),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(A,P,H,F,w,et),k.transparent===!0&&k.side===Nn&&k.forceSinglePass===!1?(k.side=xn,k.needsUpdate=!0,A.renderBufferDirect(H,P,F,k,w,et),k.side=Ai,k.needsUpdate=!0,A.renderBufferDirect(H,P,F,k,w,et),k.side=Nn):A.renderBufferDirect(H,P,F,k,w,et),w.onAfterRender(A,P,H,F,k,et)}function Gt(w){let P=0;for(const H of w)H.texture!==null&&P++;return P}function qt(w,P,H){P.isScene!==!0&&(P=Kt);const F=te.get(w),k=y.state.lights,et=y.state.shadowsArray,pt=k.state.version,St=ct.getParameters(w,k.state,et,P,H,y.state.lightProbeGridArray),lt=ct.getProgramCacheKey(St);let at=F.programs;F.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;const Wt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;F.envMap=R.get(w.envMap||F.environment,Wt),F.envMapRotation=F.environment!==null&&w.envMap===null?P.environmentRotation:w.envMapRotation,at===void 0&&(w.addEventListener("dispose",wt),at=new Map,F.programs=at,F.programVariants=new Map);let ie=at.get(lt);if(ie!==void 0){if(F.currentProgram===ie&&F.lightsStateVersion===pt)return Le(w,St),ie}else St.uniforms=ct.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,H,St),w.onBeforeCompile(St,A),ie=ct.acquireProgram(St,lt),at.set(lt,ie),F.uniforms=St.uniforms;const Bt=F.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=nt.uniform),Le(w,St),F.needsLights=ne(w),F.lightsStateVersion=pt,F.needsLights&&(Bt.ambientLightColor.value=k.state.ambient,Bt.sunLights.value=k.state.sun,Bt.sunLightShadows.value=k.state.sunShadow,Bt.directionalLights.value=k.state.directional,Bt.directionalLightShadows.value=k.state.directionalShadow,Bt.spotLights.value=k.state.spot,Bt.spotLightShadows.value=k.state.spotShadow,Bt.rectAreaLights.value=k.state.rectArea,Bt.ltc_1.value=k.state.rectAreaLTC1,Bt.ltc_2.value=k.state.rectAreaLTC2,Bt.pointLights.value=k.state.point,Bt.pointLightShadows.value=k.state.pointShadow,Bt.hemisphereLights.value=k.state.hemi,Bt.sunShadowMatrix.value=k.state.sunShadowMatrix,Bt.sunShadowCascade.value=k.state.sunShadowCascade,Bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Bt.spotLightMatrix.value=k.state.spotLightMatrix,Bt.spotLightMap.value=k.state.spotLightMap,Bt.pointShadowMatrix.value=k.state.pointShadowMatrix),F.numLightProbeGrids=Gt(y.state.lightProbeGridArray),F.currentProgram=ie,F.uniformsList=null,ie}function ze(w,P,H,F,k){const et=te.get(w),pt=et.currentProgram.id+","+F+","+k;let St=et.programVariants.get(pt);return St===void 0?(St=qt(w,P,H),et.programVariants.set(pt,St)):(et.currentProgram=St,et.uniformsList=null,et.outputColorSpace=F,et.toneMapping=k),St}function we(w){if(w.uniformsList===null){const P=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(P.seq,w.uniforms)}return w.uniformsList}function Le(w,P){const H=te.get(w);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function ge(w,P,H,F,k){P.isScene!==!0&&(P=Kt),ee.resetTextureUnits();const et=P.fog,pt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,St=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ae.workingColorSpace,lt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,at=R.get(F.envMap||pt,lt),Wt=F.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ie=!!H.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Bt=!!H.morphAttributes.position,se=!!H.morphAttributes.normal,ce=!!H.morphAttributes.color;let ve=ri;F.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ve=A.toneMapping);const Ce=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Be=Ce!==void 0?Ce.length:0,dt=te.get(F),Ht=y.state.lights;if(vt===!0&&(Nt===!0||w!==it)){const He=w===it&&F.id===X;nt.setState(F,w,He)}let $t=!1,Me=!1;F.version===dt.__version?dt.needsLights&&dt.lightsStateVersion!==Ht.state.version||k.isBatchedMesh&&dt.batching===!1||!k.isBatchedMesh&&dt.batching===!0||k.isBatchedMesh&&dt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&dt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&dt.instancing===!1||!k.isInstancedMesh&&dt.instancing===!0||k.isSkinnedMesh&&dt.skinning===!1||!k.isSkinnedMesh&&dt.skinning===!0||k.isInstancedMesh&&dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&dt.instancingMorph===!1&&k.morphTexture!==null||dt.envMap!==at||F.fog===!0&&dt.fog!==et||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==nt.numPlanes||dt.numIntersection!==nt.numIntersection)||dt.vertexAlphas!==Wt||dt.vertexTangents!==ie||dt.morphTargets!==Bt||dt.morphNormals!==se||dt.morphColors!==ce||dt.morphTargetsCount!==Be||dt.numLightProbeGrids!==Gt(y.state.lightProbeGridArray)?$t=!0:(dt.outputColorSpace!==St||dt.toneMapping!==ve)&&(Me=!0):($t=!0,dt.__version=F.version);let Ne=dt.currentProgram;($t===!0||Me===!0)&&(Ne=Me===!0?ze(F,P,k,St,ve):qt(F,P,k),I&&F.isNodeMaterial&&I.onUpdateProgram(F,Ne,dt));let Ge=!1,sn=!1,_n=!1;const Te=Ne.getUniforms(),rn=dt.uniforms;if(Ct.useProgram(Ne.program)&&(Ge=!0,sn=!0,_n=!0),F.id!==X&&(X=F.id,sn=!0),Ge||it!==w){Ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(O,"projectionMatrix",w.projectionMatrix),Te.setValue(O,"viewMatrix",w.matrixWorldInverse);const je=Te.map.cameraPosition;je!==void 0&&je.setValue(O,ae.setFromMatrixPosition(w.matrixWorld)),De.logarithmicDepthBuffer&&Te.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Te.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),it!==w&&(it=w,sn=!0,_n=!0)}if(dt.needsLights&&(Ht.state.sunShadowMap.length>0&&Te.setValue(O,"sunShadowMap",Ht.state.sunShadowMap,ee),Ht.state.directionalShadowMap.length>0&&Te.setValue(O,"directionalShadowMap",Ht.state.directionalShadowMap,ee),Ht.state.spotShadowMap.length>0&&Te.setValue(O,"spotShadowMap",Ht.state.spotShadowMap,ee),Ht.state.pointShadowMap.length>0&&Te.setValue(O,"pointShadowMap",Ht.state.pointShadowMap,ee)),k.isSkinnedMesh){Te.setOptional(O,k,"bindMatrix"),Te.setOptional(O,k,"bindMatrixInverse");const He=k.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Te.setValue(O,"boneTexture",He.boneTexture,ee))}k.isBatchedMesh&&(Te.setOptional(O,k,"batchingTexture"),Te.setValue(O,"batchingTexture",k._matricesTexture,ee),Te.setOptional(O,k,"batchingIdTexture"),Te.setValue(O,"batchingIdTexture",k._indirectTexture,ee),Te.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&Te.setValue(O,"batchingColorTexture",k._colorsTexture,ee));const Rn=H.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&L.update(k,H,Ne),(sn||dt.receiveShadow!==k.receiveShadow)&&(dt.receiveShadow=k.receiveShadow,Te.setValue(O,"receiveShadow",k.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(rn.envMapIntensity.value=P.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Gx()),sn){if(Te.setValue(O,"toneMappingExposure",A.toneMappingExposure),dt.needsLights&&yt(rn,_n),et&&F.fog===!0&&Rt.refreshFogUniforms(rn,et),Rt.refreshMaterialUniforms(rn,F,rt,st,y.state.transmissionRenderTarget[w.id]),dt.needsLights&&dt.numLightProbeGrids>0){const He=S;let je=0;for(const On of y.state.lightProbeGridArray)On.texture!==null&&(He.textures[je]=On.texture,He.min[je]=On.boundingBox.min,He.max[je]=On.boundingBox.max,He.resolution[je]=On.resolution,He.intensity[je]=On.intensity,je++);for(const On in He)He[On].length=je;rn.probesSH.value=He.textures,rn.probesMin.value=He.min,rn.probesMax.value=He.max,rn.probesResolution.value=He.resolution,rn.probesIntensity.value=He.intensity}Nr.upload(O,we(dt),rn,ee)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Nr.upload(O,we(dt),rn,ee),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Te.setValue(O,"center",k.center),Te.setValue(O,"modelViewMatrix",k.modelViewMatrix),Te.setValue(O,"normalMatrix",k.normalMatrix),Te.setValue(O,"modelMatrix",k.matrixWorld),F.uniformsGroups!==void 0){const He=F.uniformsGroups;for(let je=0,On=He.length;je<On;je++){const fc=He[je];It.update(fc,Ne),It.bind(fc,Ne)}}return Ne}function yt(w,P){w.ambientLightColor.needsUpdate=P,w.sunLights.needsUpdate=P,w.sunLightShadows.needsUpdate=P,w.directionalLights.needsUpdate=P,w.directionalLightShadows.needsUpdate=P,w.pointLights.needsUpdate=P,w.pointLightShadows.needsUpdate=P,w.spotLights.needsUpdate=P,w.spotLightShadows.needsUpdate=P,w.rectAreaLights.needsUpdate=P,w.hemisphereLights.needsUpdate=P}function ne(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,P,H){const F=te.get(w);F.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),te.get(w.texture).__webglTexture=P,te.get(w.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:H,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,P){const H=te.get(w);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(w,P=0,H=0){tt=w,Z=P,G=H;let F=null,k=!1,et=!1;if(w){const St=te.get(w);if(St.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(O.FRAMEBUFFER,St.__webglFramebuffer),mt.copy(w.viewport),Dt.copy(w.scissor),$=w.scissorTest,Ct.viewport(mt),Ct.scissor(Dt),Ct.setScissorTest($),X=-1;return}else if(St.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(St.__hasExternalTextures)ee.rebindTextures(w,te.get(w.texture).__webglTexture,te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Wt=w.depthTexture;if(St.__boundDepthTexture!==Wt){if(Wt!==null&&te.has(Wt)&&(w.width!==Wt.image.width||w.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}const lt=w.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(et=!0);const at=te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(at[P])?F=at[P][H]:F=at[P],k=!0):w.samples>0&&ee.useMultisampledRTT(w)===!1?F=te.get(w).__webglMultisampledFramebuffer:Array.isArray(at)?F=at[H]:F=at,mt.copy(w.viewport),Dt.copy(w.scissor),$=w.scissorTest}else mt.copy(kt).multiplyScalar(rt).round(),Dt.copy(Qt).multiplyScalar(rt).round(),$=he;if(H!==0&&(F=D),Ct.bindFramebuffer(O.FRAMEBUFFER,F)&&Ct.drawBuffers(w,F),Ct.viewport(mt),Ct.scissor(Dt),Ct.setScissorTest($),k){const St=te.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,St.__webglTexture,H)}else if(et){const St=P;for(let lt=0;lt<w.textures.length;lt++){const at=te.get(w.textures[lt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+lt,at.__webglTexture,H,St)}}else if(w!==null&&H!==0){const St=te.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,H)}X=-1};function ue(w){const P=te.get(w);return(P.__readFormat!==w.format||P.__readType!==w.type)&&(P.__readFormat=w.format,P.__readType=w.type,P.__formatReadable=De.textureFormatReadable(w.format),P.__typeReadable=De.textureTypeReadable(w.type)),P}this.readRenderTargetPixels=function(w,P,H,F,k,et,pt,St=0){if(!(w&&w.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(lt=lt[pt]),Array.isArray(lt)&&(lt=lt[0]),lt){const at=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,lt);try{const Wt=w.textures[St],ie=Wt.format,Bt=Wt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);const se=ue(Wt);if(se.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=w.width-F&&H>=0&&H<=w.height-k&&O.readPixels(P,H,F,k,Mt.convert(ie),Mt.convert(Bt),et)}finally{Ct.bindFramebuffer(O.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(w,P,H,F,k,et,pt,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(lt=lt[pt]),Array.isArray(lt)&&(lt=lt[0]),lt)if(P>=0&&P<=w.width-F&&H>=0&&H<=w.height-k){const at=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,lt);const Wt=w.textures[St],ie=Wt.format,Bt=Wt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);const se=ue(Wt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.bufferData(O.PIXEL_PACK_BUFFER,et.byteLength,O.STREAM_READ),O.readPixels(P,H,F,k,Mt.convert(ie),Mt.convert(Bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(O.READ_FRAMEBUFFER,at);const ve=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await of(O,ve,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,et),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ce),O.deleteSync(ve),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,P=null,H=0){const F=Math.pow(2,-H),k=Math.floor(w.image.width*F),et=Math.floor(w.image.height*F),pt=P!==null?P.x:0,St=P!==null?P.y:0;ee.setTexture2D(w,0),Ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,pt,St,k,et),Ct.unbindTexture()},this.copyTextureToTexture=function(w,P,H=null,F=null,k=0,et=0){let pt,St,lt,at,Wt,ie,Bt,se,ce;const ve=w.isCompressedTexture?w.mipmaps[et]:w.image;if(H!==null)pt=H.max.x-H.min.x,St=H.max.y-H.min.y,lt=H.isBox3?H.max.z-H.min.z:1,at=H.min.x,Wt=H.min.y,ie=H.isBox3?H.min.z:0;else{const Te=Math.pow(2,-k);pt=Math.floor(w.width*Te),St=Math.floor(w.height*Te),w.isDataArrayTexture?lt=ve.depth:w.isData3DTexture?lt=Math.floor(ve.depth*Te):lt=1,at=0,Wt=0,ie=0}F!==null?(Bt=F.x,se=F.y,ce=F.z):(Bt=0,se=0,ce=0);const Ce=Mt.convert(P.format),Be=Mt.convert(P.type);let dt;P.isData3DTexture?(ee.setTexture3D(P,0),dt=O.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ee.setTexture2DArray(P,0),dt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(P,0),dt=O.TEXTURE_2D),Ct.activeTexture(O.TEXTURE0),Ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,P.flipY),Ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Ct.pixelStorei(O.UNPACK_ALIGNMENT,P.unpackAlignment);const Ht=Ct.getParameter(O.UNPACK_ROW_LENGTH),$t=Ct.getParameter(O.UNPACK_IMAGE_HEIGHT),Me=Ct.getParameter(O.UNPACK_SKIP_PIXELS),Ne=Ct.getParameter(O.UNPACK_SKIP_ROWS),Ge=Ct.getParameter(O.UNPACK_SKIP_IMAGES);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,ve.width),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve.height),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,at),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,ie);const sn=w.isDataArrayTexture||w.isData3DTexture,_n=P.isDataArrayTexture||P.isData3DTexture;if(w.isDepthTexture){const Te=te.get(w),rn=te.get(P),Rn=te.get(Te.__renderTarget),He=te.get(rn.__renderTarget);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let je=0;je<lt;je++)sn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,te.get(w).__webglTexture,k,ie+je),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,te.get(P).__webglTexture,et,ce+je)),O.blitFramebuffer(at,Wt,at+pt,Wt+St,Bt,se,Bt+pt,se+St,O.DEPTH_BUFFER_BIT,O.NEAREST);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||te.has(w)){const Te=te.get(w),rn=te.get(P);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,z),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let Rn=0;Rn<lt;Rn++)sn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.__webglTexture,k,ie+Rn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,k),_n?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,et,ce+Rn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,et),k!==0?O.blitFramebuffer(at,Wt,at+pt,Wt+St,Bt,se,Bt+pt,se+St,O.COLOR_BUFFER_BIT,O.NEAREST):_n?O.copyTexSubImage3D(dt,et,Bt,se,ce+Rn,at,Wt,pt,St):O.copyTexSubImage2D(dt,et,Bt,se,at,Wt,pt,St);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _n?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(dt,et,Bt,se,ce,pt,St,lt,Ce,Be,ve.data):P.isCompressedArrayTexture?O.compressedTexSubImage3D(dt,et,Bt,se,ce,ve.width,ve.height,lt,Ce,ve.data):O.texSubImage3D(dt,et,Bt,se,ce,pt,St,lt,Ce,Be,ve):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,et,Bt,se,pt,St,Ce,Be,ve.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,et,Bt,se,ve.width,ve.height,Ce,ve.data):O.texSubImage2D(O.TEXTURE_2D,et,Bt,se,pt,St,Ce,Be,ve);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,Ht),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,$t),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Me),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,Ne),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Ge),et===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&O.generateMipmap(dt),Ct.unbindTexture()},this.initRenderTarget=function(w){te.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){Z=0,G=0,tt=null,Ct.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}function Vx(i,t,e){const n=[];for(const s of i.tracks){let r=12;for(let a=1;a<s.length;a++){const[c,o]=s[a-1],[l,h]=s[a],f=l-c,u=h-o,d=Math.hypot(f,u);if(!d)continue;const p=Math.atan2(f,u);for(const x of[-.5,.5]){const g=c+f/2+u/d*x,m=o+u/2-f/d*x;t(g,.033,m,.174,.022,d+.04,2631466,p),t(g,.048,m,.075,.011,d+.04,11318458,p)}for(t(c+f/2,5.95,o+u/2,.037,.04,d,2631979,p);r<d;r+=34){const x=c+f*r/d,g=o+u*r/d;if(n.some(([M,S])=>Math.hypot(x-M,g-S)<20))continue;n.push([x,g]);const m=[];for(const M of[-1,1]){let E=M*8+(f>0?1.7:-1.7),y=x+u/d*E,_=g-f/d*E;if(e)for(let b=0;b<24;b++){const C=e({x:y,z:_});if(C.d>=C.width/2+.5)break;E+=M*.75,y=x+u/d*E,_=g-f/d*E}if(m.push(E),e){const b=e({x:y,z:_});if(b.d<b.width/2+.5)continue}t(y,3.32,_,.16,6.65,.16,4674391,p),t(y,.71,_,.3,1.42,.3,3753547,p)}const v=(m[0]+m[1])/2;t(x+u/d*v,6.03,g-f/d*v,m[1]-m[0]+.6,.035,.04,2697770,p)}r-=d}}}function Wx(i,t){const[e,n]=t.reduce(([p,x],[g,m])=>[p+g/t.length,x+m/t.length],[0,0]),s=new tn;s.position.set(e,0,n),s.rotation.y=-.23,i.add(s);const r=10766636,a=16177313,c=3162442;function o(p,x,g,m,v,M=8){const S=new fe(new Fn(m,g,x,M),new $e({color:v}));S.position.y=p+x/2,S.rotation.y=Math.PI/M,S.castShadow=!0,s.add(S)}o(0,2,5.3,5.3,7955027),o(2,12,5,4.2,r),o(14,1,4.2,5.2,a),o(15,3,5.2,5.2,r),o(18,1,5.45,3.7,c),o(19,3,3.65,3.65,r),o(22,2.4,4,2,c),o(24.4,1.6,2,0,c),o(25,2,.07,.07,c);for(const p of[2,6,10,14,15,17.8,21.8])o(p,.22,p>18?3.9:p>=15?5.4:5.35-p*.063,p>18?3.9:p>=15?5.4:5.35-p*.063,a);const l=document.createElement("canvas");l.width=l.height=256;const h=l.getContext("2d");h.fillStyle="#ffedcd",h.fillRect(0,0,256,256),h.translate(128,128),h.fillStyle="#292928";for(let p=0;p<12;p++)h.fillRect(-5,-119,10,22),h.rotate(Math.PI/6);const f=new vi(l),u=h.getImageData(0,0,256,256);let d=-1;s.userData.tick=p=>{const x=Math.floor(p/60);d!==x&&(d=x,h.putImageData(u,0,0),h.save(),h.rotate(x*Math.PI/360),h.fillRect(-6,-76,12,86),h.restore(),h.save(),h.rotate(x*Math.PI/30),h.fillRect(-5,-96,10,108),h.restore(),f.needsUpdate=!0)},s.userData.tick(0),f.colorSpace=Ke;for(let p=0;p<4;p++){const x=new tn;x.rotation.y=p*Math.PI/2,s.add(x);const g=new fe(new $r(1.32,32),new $e({map:f}));g.position.set(0,20.44,3.42),x.add(g);for(const m of[4,8,12,16.5])for(const v of[-1,1]){const M=new fe(new Ze(.61,1.74,.35),new $e({color:c}));M.position.set(v*.78,m,m>14?4.8:4.79-m*.061),x.add(M)}}}function Li(i,t,e,n,s,r,a){const c=document.createElement("canvas");c.width=512,c.height=96;const o=c.getContext("2d");o.fillStyle="#233939",o.fillRect(0,0,512,96),o.strokeStyle="#e7cb8f",o.lineWidth=3,o.strokeRect(5,5,502,86),o.font="bold 54px Georgia",o.textAlign="center",o.fillStyle="#ffedc5",o.fillText(t,256,67,474);const l=new vi(c);l.colorSpace=Ke,l.anisotropy=8;const h=new fe(new Yn(a,.77),new $e({map:l}));h.position.set(e,s,n),h.rotation.y=r,i.add(h)}function Xx(i,t){const e=new tn;i.add(e),e.position.set(-75,t,97);function n(s,r,a,c,o){const l=new fe(new Fn(c,a,r,16),new $e({color:o}));l.castShadow=!0,l.position.y=s+r/2,e.add(l)}n(-t,t+1,2.52,2.52,16770748);for(let s=1;s<=6;s++){n(-t+s*t/6,.27,2.95,2.95,16774105);for(let r=0;r<10;r++){const a=r*Math.PI/5,c=new fe(new Ze(.91,1.98,.1),new $e({color:4278357}));c.position.set(2.49*Math.sin(a),-t+(s-.48)*t/6,2.49*Math.cos(a)),c.rotation.y=a,e.add(c)}}n(.8,.54,3.06,3.14,16774879),n(1.34,2,2.98,2.6,4215387),n(3.34,1.65,2.6,1.4,4215387),n(4.99,.64,1.4,.36,4215387),n(5.63,2,.14,.02,12950345)}function qx(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#484443",t.fillRect(0,0,512,512);for(let n=0;n<32;n++)for(let s=-1;s<16;s++){const r=105+Math.floor(24*Math.sin(n*53+s*19));t.fillStyle="rgb("+r+","+(r-1)+","+(r-2)+")",t.beginPath(),t.roundRect(s*32+n%2*16,n*16,31,15,2),t.fill()}const e=new vi(i);return e.colorSpace=Ke,e.wrapS=e.wrapT=Ur,e.anisotropy=8,new $e({map:e})}function Yx(i,t,e,n){const{x:s,z:r,r:a,w:c,name:o,kind:l}=e,h=Math.cos(a),f=Math.sin(a),u=l==="food",d=l==="hall"||l==="rail",p=l==="factory",x=u?o==="McDonald’s"?16763136:12010289:p?9840435:d?16377537:l==="feride"?14860144:3691890,g=u?3.35:Math.min(n,d?9:6.4);function m(v,M,S,E,y,_,b){t(s+h*v+f*S,M,r-f*v+h*S,E,y,_,b,a)}m(0,g/2,.27,c,g,.34,2180695);for(let v=-2;v<=2;v++)m(v*c/5,g*.47,.49,c*.18,g*.83,.14,6787483),m(v*c/5,g*.44,.57,.07,g*.87,.08,12044749);if(m(0,g-.24,.67,c+.3,.45,1.05,x),u)for(let v=0;v<11;v++)m((v-5)*c/11,2.77,.91,c/11,.24,.89,v%2?16772548:x);else if(d){for(const v of[-.46,-.31,.31,.46])m(v*c,g/2,.88,.58,g,.58,x),m(v*c,g-.85,.88,.82,.4,.82,x);for(let v=0;v<6;v++)m(0,g+.17+v*.33,.56,c*(1-v*.15),.34,1,x)}else if(p)for(let v=0;v<2;v++)m(v*3-2,n+3,-4,1.45,7,1.45,10899505),m(v*3-2,n+5.8,-4,1.5,.68,1.5,15982018);Li(i,o,s+f*1.25,r+h*1.25,g+.05,a,c)}const Zx=new Fn(.28,.5,1,13),Dl=new jr(.5);function Jx(i,t,e,n,s,r){for(const[a,c,o,l,h]of s){if(!r(a,c))continue;const f=(d,p,x,g,m,v,M=16775647)=>n(a+d*Math.cos(o)+p*Math.sin(o),x,c-d*Math.sin(o)+p*Math.cos(o),g,m,v,M,o);f(0,0,-.17,l+2,.04,h+2,5280850),f(0,0,-.11,l,.04,.16);const u=Math.min(l*.38,7);for(const d of[-1,1]){f(d*l/2,0,-.11,.16,.04,h),f(0,d*h/2,-.11,l,.04,.17),f(0,d*h*.36,-.11,l*.55,.04,.18);for(const p of[-1,1])f(p*l*.275,d*h*.43,-.11,.18,.04,h*.14),f(p*u/2,d*h/2,1.1,.12,2.2,.12);f(0,d*h/2,2.2,u,.12,.12);for(let p=-2;p<=2;p++){const x=a+d*(l/2+2)*Math.cos(o)+p*2*Math.sin(o),g=c-d*(l/2+2)*Math.sin(o)+p*2*Math.cos(o);t.clearance(x,g)>2&&t.yard(x,g)>2&&!t.blocked(x,g)&&n(x,.36,g,.87,.72,1.97,p%2?2652581:15318069,o)}}}if(r(3017,-2308))for(let a=0;a<9;a++){const c=a*2.4;n(3017+Math.sin(c)*a*8,6,-2308+Math.cos(c)*a*6,151-a*6,43-a*2,132-a*4,a%2?16118503:14276816,c,Zx)}if(r(985,145)){for(let a=0;a<170;a++){const c=885+a*79%215,o=50+a*43%174;t.water(c,o)||Math.hypot(c-985,o-145)<15||(n(c,2,o,.45,4,.45,7361080),n(c,5,o,6,6+a%4,6,a%2?5273908:7508802,a,Dl))}Li(i,"ОСТРІВ КЕМПА",985,145,e(985,145)+2,Math.PI,12)}for(const[a,c,o]of[[1367,-382,"М. Коцюбинський"],[1892,-840,"М. Коцюбинський"],[-937,208,"М. Пирогов"],[463,114,"Т. Шевченко"],[-3621,28,"МіГ-15"]]){if(!r(a,c))continue;const l=a===-3621,h=4609099;if(n(a,.32,c,4.6,.64,4.6,7632249),n(a,1.55,c,2.35,2.5,2.35,8218723),Li(i,o,a,c+1.2,e(a,c)+1.55,0,2.3),l){const f=new tn;f.position.set(a,e(a,c)+4.8,c),f.rotation.set(.28,.92,-.13,"YXZ"),i.add(f);const u=(d,p,x,g,m,v=0)=>{const M=new fe(d,new $e({color:p,flatShading:!0}));return M.position.set(x,g,m),M.rotation.y=v,M.castShadow=!0,f.add(M),M};n(a,3.32,c,1.15,1.95,1.15,9674663),u(new Fn(.56,1,7.8,14).rotateX(Math.PI/2),11715280,0,0,.7),u(new Fn(1,.69,2.1,14).rotateX(Math.PI/2),14476778,0,0,-4.25),u(new $r(.55,16).rotateY(Math.PI),2504261,0,0,-5.31),u(new Zs(1,12,8),2506581,0,.78,-1.98).scale.set(.64,.74,1.64);for(const d of[-1,1]){const p=new Hs;p.moveTo(0,-2),p.lineTo(5.5*d,1.5),p.lineTo(5.5*d,2.7),p.lineTo(0,1),p.closePath(),u(new nc(p,{depth:.23,bevelEnabled:!1}).rotateX(Math.PI/2),14279147,0,.13,0),u(new Ze(2.7,.16,1.25),11846866,1.19*d,1.39,4.2,-d*.44);for(const[x,g]of[[1.94,1340093],[1.68,16764704]])u(new Ze(.04,.25,1.01),g,.115*d,x,4.4)}u(new Ze(.21,2.66,1.53).rotateX(.37),13292506,0,1.1,4.14)}else n(a,3.89,c,1.35,2.32,.93,h),n(a,4.65,c,2,.61,1,h),n(a,5.63,c,1.1,1.35,1.14,h,0,Dl),n(a,5.57,c+.55,.18,.27,.25,h)}if(r(-1002,44))for(let a=-3;a<=3;a++){const c=-1002+a*7,o=50-a*4;t.clearance(c,o)<3||t.yard(c,o)<3||t.rails(c,o)<4||t.blocked(c,o)||(n(c,.28,o,3.8,.55,.72,8411449,.55),n(c,.76,o+.33,3.8,.5,.13,10581844,.55))}}function Kx(i,t){const e=new Ze,n=[0,1].map(o=>{const l=new tn;i.add(l);const h=(f,u,d,p,x,g=0)=>{const m=new fe(e,new $e({color:x}));m.position.set(0,f,g),m.scale.set(u,d,p),l.add(m)};h(.36,5,1.5,21,o?2321568:10825778),h(1.3,5.25,.42,21,16776414),h(2.4,4.3,2,16,16250346),h(2.67,4.36,1,16.1,2510954);for(let f=-7;f<=7;f+=2)h(2.67,4.42,1.1,.18,16777215,f);return h(3.55,5,.25,18,16643278),h(4.4,3,1.5,4,16775132,5),h(4.6,3.1,.65,4.1,3231846,5),h(5.2,3.6,.24,5,2321568,5),h(5,.18,4,.18,3683381),l}),s=new ks(new Fn(.08,.35,1,6),new hn({vertexColors:!1}),51);s.frustumCulled=!1,i.add(s);const r=new Qe,a=new oe;let c=0;return o=>{c+=o;for(const[l,h]of n.entries()){const f=c*.032+l*Math.PI;h.position.set(846+18*Math.cos(f),Fs+.1*Math.sin(c*2),194+153*Math.sin(f)),h.rotation.y=Math.atan2(-18*Math.sin(f),153*Math.cos(f)),h.visible=Math.hypot(t.x-h.position.x,t.z-h.position.z)<550}if(s.visible=Math.hypot(t.x-1140,t.z-130)<580,!!s.visible){for(let l=-25;l<=25;l++){const h=2+(.53+.47*Math.sin(c*1.85+l*.42))*(9+25*Math.exp(-l*l/30));r.position.set(1142+l*.58,Fs+h/2,132+l*1.53),r.scale.set(1,h,1),r.updateMatrix(),s.setMatrixAt(l+25,r.matrix),s.setColorAt(l+25,a.setHSL((.54+.14*Math.sin(l*.27+c)+.07*c)%1,.74,.72))}s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}}const $x=[{key:"-1005.06,51.27,-1017.62,52.5,-1019.05,37.91",kind:"food",name:"Подільські млинці",x:-1012.14,z:27.5,r:-3.0447,w:6,edge:11},{key:"-670.69,-51.8,-656.09,-51.97,-656.19,-59.97",kind:"food",name:"Гриль-бар · Ганок",x:-659.99,z:-51.92,r:.0116,w:6,edge:0},{key:"-4144.61,654.02,-4138.3,655.59,-4138.73,657.3",kind:"food",name:"Спорт паб",x:-4167.82,z:747.06,r:-1.8152,w:6,edge:5},{key:"-999,51.66,-966.39,100.83,-1010.55,126.68",kind:"food",name:"Пивні традиції",x:-1024.65,z:67.46,r:-2.5895,w:6,edge:7},{key:"-489.9,35.16,-463.28,42.21,-463.91,44.57",kind:"food",name:"Хотдог · Супутник",x:-469.61,z:40.53,r:2.8827,w:6,edge:0},{key:"155.75,164.8,157.4,168.32,162.8,166.4",kind:"food",name:"Солодка мрія",x:170.71,z:214.64,r:-1.1083,w:6,edge:5},{key:"73.86,185.3,75.51,180.43,77.04,178.64",kind:"food",name:"McDonald’s",x:65.16,z:169.49,r:2.8494,w:6,edge:8},{key:"-1118.48,427.59,-1116.54,425.46,-1108.92,421.4",kind:"feride",name:"FERIDE PLAZA",x:-1103.87,z:417.15,r:-2.4424,w:13,edge:2},{key:"-1450.95,206.06,-1449.64,219.32,-1448.76,228.25",kind:"book",name:"Книжка",x:-1437.68,z:232.84,r:.0777,w:13,edge:3},{key:"-4204.14,886.58,-4172.34,765.06,-4153.5,770.43",kind:"mall",name:"Магігранд",x:-4199.7,z:869.63,r:-1.8267,w:13,edge:0},{key:"1616.06,-1595.15,1617.42,-1570.43,1557.59,-1567.17",kind:"hall",name:"Палац мистецтв · Зоря",x:1609.47,z:-1594.79,r:-3.0875,w:13,edge:3},{key:"1677.2,-702.61,1669.83,-702.17,1670.04,-698.59",kind:"hall",name:"РАЦС",x:1677.59,z:-696.02,r:1.63,w:13,edge:12},{key:"2941.84,-564.15,2934.66,-567.82,2934.22,-568.04",kind:"rail",name:"ВІННИЦЯ",x:2946.43,z:-609.4,r:-2.0484,w:13,edge:9},{key:"966.99,-369.02,944.57,-329.87,938.4,-332.41",kind:"station",name:"Центральний автовокзал",x:941.72,z:-338.11,r:-2.0984,w:13,edge:2},{key:"-4842.89,-362.92,-4844.35,-360,-4848.38,-352.01",kind:"station",name:"Західний автовокзал",x:-4823.44,z:-354.92,r:2.6312,w:13,edge:15},{key:"4742.3,-1135.45,4759.45,-1142.89,4751.59,-1160.65",kind:"station",name:"Східний автовокзал",x:4741.76,z:-1156.05,r:-2.7036,w:13,edge:2},{key:"1186.63,358.51,1184.77,351.53,1215.13,344.83",kind:"factory",name:"ROSHEN",x:1216.08,z:348.7,r:1.8123,w:7.4,edge:2},{key:"2051.23,-2936.06,2019.84,-2936.06,2019.84,-2933.46",kind:"factory",name:"ROSHEN",x:1984.05,z:-2975.38,r:3.1416,w:13,edge:11},{key:"2096.81,-3154.34,2118.18,-3154.54,2118.25,-3147.45",kind:"factory",name:"ROSHEN",x:2118.21,z:-3151.09,r:1.5807,w:6.7,edge:1},{key:"2020.62,3093.9,2050.78,3149.2,2097.25,3124.09",kind:"mall",name:"OLD TOWN",x:2029.85,z:3088.91,r:-2.6461,w:13,edge:3},{key:"-3201.71,3302.42,-3197.41,3290,-3240.37,3275.89",kind:"mall",name:"Artfox Shopping Center",x:-3205.72,z:3287.27,r:-.3173,w:13,edge:1},{key:"-1066.13,91.83,-1058.76,87.08,-1043.65,77.33",kind:"mall",name:"Вінницький універмаг",x:-1053.21,z:83.5,r:-2.5686,w:13,edge:1},{key:"-23.96,-9.04,-23.33,-11.84,-24.74,-12.23",kind:"mall",name:"Магіцентр · Sky Park",x:.27,z:40.65,r:-.2203,w:13,edge:20},{key:"95.12,25.25,116.54,29.99,133.73,40.38",kind:"mall",name:"Скайпарк",x:138.21,z:122.9,r:.341,w:8.4,edge:9},{key:"1396.91,-499.13,1400.59,-501.56,1404.89,-495.13",kind:"mall",name:"ТЦ ПетроЦентр",x:1423.49,z:-489.84,r:-2.5553,w:13,edge:3},{key:"-3158.73,692.05,-3156.08,726.51,-3143.19,725.54",kind:"mall",name:"Мегамолл",x:-3173.82,z:676.88,r:-1.4937,w:13,edge:37},{key:"-3033.87,755.21,-3029.86,809.32,-3078.51,812.88",kind:"mall",name:"Торговий центр",x:-3082.4,z:760.32,r:-1.4969,w:13,edge:2},{key:"-4267.59,801.87,-4244.35,807.91,-4253.65,843.31",kind:"mall",name:"ТРЦ Small",x:-4247.48,z:819.81,r:1.3139,w:13,edge:1},{key:"-322.32,-55.43,-310.02,-52.63,-296.86,-49.64",kind:"mall",name:"Інтер Шик",x:-278.52,z:-37.88,r:1.3853,w:10,edge:6},{key:"-1293.92,601.65,-1301.89,592.24,-1297.2,588.31",kind:"mall",name:"ТЦ Бастілія",x:-1288.52,z:593.94,r:-2.4469,w:5.4,edge:3},{key:"-3421.52,-27.58,-3330.45,-27.01,-3330.49,-20.65",kind:"mall",name:"Пассаж",x:-3444.07,z:-29.51,r:3.1358,w:6.5,edge:25},{key:"-5286.23,614.39,-5244.86,625.57,-5235.26,621.62",kind:"mall",name:'ТЦ "Вишенька"',x:-5229.01,z:644.55,r:-.7842,w:5.3,edge:20},{key:"2828.01,-1814.51,2832.16,-1815.47,2837.04,-1816.61",kind:"mall",name:"Віват",x:2823.56,z:-1789.55,r:-1.3404,w:13,edge:5},{key:"1982.27,-558.9,1983.21,-544.12,1984.69,-520.72",kind:"mall",name:"4 Сезона",x:1990.61,z:-521.09,r:-3.0794,w:11.7,edge:2},{key:"2018.63,-673.72,2019.47,-658.63,2025.28,-658.95",kind:"mall",name:"ТЦ Жовтень",x:2044.71,z:-636.64,r:1.6255,w:5.3,edge:10},{key:"2661.01,-738.61,2665.16,-738.36,2670.53,-738.03",kind:"mall",name:"ТЦ Квартал",x:2615.84,z:-672.18,r:-1.616,w:13,edge:18},{key:"-1573.31,1008.07,-1576.03,1005.46,-1578.89,1002.56",kind:"mall",name:"Омега",x:-1577.39,z:1004.08,r:-.7923,w:3.7,edge:1},{key:"-5431.56,658.28,-5398.29,668.01,-5357.19,680.02",kind:"mall",name:"ТЦ Plaza Park",x:-5365.22,z:677.67,r:2.8573,w:13,edge:1},{key:"2271.47,-564.26,2271.1,-569.3,2258.63,-569",kind:"mall",name:"ТЦ Алі-Баба",x:2252.75,z:-556.43,r:-1.5281,w:13,edge:3},{key:"-1398.28,1023.28,-1392.24,1025.45,-1368.47,1001",kind:"mall",name:"Подольський Край",x:-1363.07,z:1004.79,r:2.5294,w:13,edge:2},{key:"2636.79,-583.34,2636.15,-559.91,2616.76,-560.45",kind:"mall",name:'ТЦ "Арена"',x:2612.95,z:-581.17,r:-1.3743,w:4,edge:5},{key:"-1411.91,693.77,-1410.64,689.73,-1407.27,684.96",kind:"mall",name:"ТРЦ Анастасія",x:-1369.32,z:700.47,r:.7141,w:13,edge:21},{key:"-2572.66,1689.29,-2570.13,1691.2,-2569.43,1690.27",kind:"mall",name:"АТОМ",x:-2563.68,z:1694.58,r:2.4984,w:13,edge:2},{key:"-1418.99,1588.41,-1415.51,1590.76,-1411.64,1592.32",kind:"mall",name:"Поділля City",x:-1392.9,z:1588.77,r:.0729,w:13,edge:5},{key:"-1334.86,615.65,-1315.66,638.03,-1313.709,636.376",kind:"mall",name:"Торговий центр",x:-1321.12,z:631.67,r:2.2799,w:13,edge:0},{key:"-1573.14,823.68,-1560.32,812.44,-1548.87,825.35",kind:"mall",name:"ТЦ Ізумруд",x:-1573.43,z:827.17,r:-1.6529,w:6.8,edge:4},{key:"303.86,45.83,310.28,66.39,282.36,75.03",kind:"mall",name:'ТЦ "Хмара"',x:293.86,z:71.47,r:.3001,w:13,edge:1},{key:"-308.84,-194.7,-301.69,-227,-310.04,-228.83",kind:"mall",name:'ТЦ "Караван"',x:-315.87,z:-196.24,r:-.2154,w:13,edge:4},{key:"-3250.64,2978.69,-3223.72,2995.16,-3219.46,2996.86",kind:"mall",name:"ТЦ Barbara",x:-3235.52,z:3025,r:-.5512,w:13,edge:11},{key:"2819.57,-638.57,2824.57,-672.16,2827.99,-696.75",kind:"mall",name:"Smile City",x:2821.24,z:-649.79,r:-1.7186,w:13,edge:0},{key:"2020.62,3093.9,2050.78,3149.2,2097.25,3124.09",kind:"mall",name:"Торговий центр",x:2048.9,z:3078.61,r:-2.6461,w:13,edge:3}],Qx=[[-2716,313,.0305,16,28,43258585],[-2817,-13,-1.5921,12,28,46256005],[-3918,719,-.0222,34,42,46954078],[-3408,810,.0065,56,103,48285155],[-3796,1227,3.1408,16,36,67026475],[-782,-143,-.0428,12,21,68742044],[-4048,728,.9808,28,49,69974647],[-4529,275,2.8863,57,81,70107827],[-4737,396,-.2582,13,29,70219413],[-1624,1302,-2.5464,59,93,96566335],[601,-763,-1.0515,15,39,118901415],[2557,-1181,-.0321,72,111,132528338],[828,-1150,-1.0227,40,81,150733416],[384,-1300,2.0846,22,37,157933998],[-1161,2486,-.9433,62,95,236635814],[197,1476,-1.9037,15,30,236694841],[128,1570,2.031,30,51,236694843],[-1040,2426,-1.4958,21,41,236708370],[42,-838,.3649,21,45,298772735],[-3362,1489,1.553,19,28,309395115],[-1064,931,.616,19,31,317379011],[906,-943,.5178,15,28,318929167],[494,-1236,-1.2766,17,25,366080224],[-2466,992,-3.0163,13,21,378621447],[1784,-838,-1.5445,20,47,392274752],[1369,-124,1.4832,21,25,435644760],[-4668,1067,-.214,22,40,454867004],[5021,-1232,-2.0903,25,47,493404965],[4799,-1450,1.0411,20,35,493404974],[669,-1295,-1.5464,19,46,504153040],[-3385,2887,-.5597,20,32,508472634],[-7037,5081,-2.9116,59,100,514703257],[1621,-1188,-1.4847,20,40,531254985],[-1557,1826,2.2544,11,25,534535576],[-4371,362,-1.8304,29,46,537442155],[-4325,520,2.9154,22,43,537442252],[1644,-16,-1.5864,13,25,539239378],[-2326,90,1.6255,17,30,546266522],[-2220,-112,-.1523,65,106,548340950],[3705,-233,.9073,12,21,560090830],[2471,-1120,1.6449,16,35,562995789],[2436,-1117,1.6449,16,35,562995790],[2045,6724,-1.3498,50,89,588587202],[3912,-271,-1.6267,16,27,675462567],[-5015,-7,-1.8648,47,71,685422383],[-3264,1518,.0088,15,29,752932685],[-3555,1507,-.0185,15,39,754195074],[-4188,183,2.8345,37,51,807856365],[-4149,195,2.8686,35,52,807856366],[-3909,824,-1.6989,14,32,813703611],[-3857,776,1.5635,27,54,813703612],[-3519,583,-1.5862,15,50,816109221],[3729,1059,1.337,18,33,821083111],[1821,-1418,1.606,14,28,831182984],[2153,-1078,.0602,17,30,832039440],[2413,-1636,1.6127,18,31,832045318],[1641,-834,-3.114,10,28,832049412],[-6129,2575,-2.337,11,21,844584265],[1437,913,-1.5454,19,30,871159673],[2786,-4255,-2.8127,71,111,895807801],[292,-1418,.4953,22,38,896443441],[-1938,2195,.7169,43,50,928231833],[6589,2796,2.6447,58,93,928302718],[334,-3726,-.0449,13,27,949903577],[-1441,7126,.7253,20,41,1075277449],[-1934,2050,-.8535,19,41,1086075723],[-1895,2011,.6772,12,24,1086075724],[5381,-1839,1.3386,28,60,1090548355],[1553,-1154,-2.978,39,52,1150876673],[3164,-282,1.0805,31,52,1153267363],[3342,-2,1.4537,25,61,1153280342],[3809,147,1.4827,16,28,1160931231],[-612,-184,1.4843,20,39,1182175178],[3753,2180,1.5278,23,41,1182175181],[-1884,738,-3.0766,31,62,1182175185],[-4086,1502,-.0075,23,41,1182175187],[-3832,382,1.5689,50,113,1182175190],[-5229,335,2.8903,51,85,1182175192],[-5863,1946,-1.8488,24,43,1182175193],[2588,668,1.016,24,35,1184427355],[2368,-1126,-3.1345,13,19,1189969333],[-3295,-232,-2.6329,10,23,1204101651],[-3728,611,-3.129,19,43,1204365656],[5171,-5962,1.2058,64,80,1208746145],[1749,53,1.3177,14,29,1212502674],[4486,-193,2.9633,11,22,1212684129],[1082,-246,-1.9306,12,24,1213265895],[1200,-321,2.1329,13,31,1213265897],[172,-2957,3.1359,34,58,1255234504],[-3707,423,-.0122,18,32,1256611881],[3940,-3243,1.7113,23,42,1262948335],[-976,-1431,-1.7006,14,33,1289835995],[-317,1021,2.6783,19,48,1292947803],[4577,-746,1.748,17,32,1365961515],[224,-1987,-1.0879,11,24,1366554300],[344,-2057,1.9567,17,54,1366554301],[267,-1700,-1.0497,14,25,1366554302],[-5055,2663,2.3822,63,100,1370715546],[2497,-1625,-1.5267,23,40,1372374919],[-5578,1983,2.9819,23,32,1376455407],[1867,-292,.0486,23,35,1382958594],[-2091,1284,-1.5071,10,26,1389256470],[-847,-2963,3.0339,15,26,1435057742],[-1673,-2607,-.0312,14,31,1435057743],[-2259,-640,-.496,22,54,1448355286],[2687,-499,-.3805,12,25,1489922332],[5404,5894,1.2292,35,44,1493669020],[-7586,-2850,.4548,20,39,1499828780],[-2940,2003,1.2395,20,43,1501361981],[6471,1527,1.173,17,29,1501825579],[113,-8038,1.3413,15,26,1512638171],[732,-1053,2.1085,17,34,1518058344],[-2439,2075,2.3065,17,23,1526810016],[-1119,1676,-2.4,13,24,1527896188],[-5570,-2171,1.5662,63,87,1564661817],[-2152,-948,1.1401,14,31,1582025504]],Nl={fronts:$x,fields:Qx};function jx(i){const t=new tn;i.add(t);const e=new Ze;function n(x,g,m,v,M,S,E){const y=new fe(e,new hn({color:E}));return y.position.set(x,g,m),y.scale.set(v,M,S),t.add(y),y}const s=1515819;n(0,-.52,-.72,2.4,.36,.32,s);const r=n(.23,-.52,-1.62,1.96,.14,1.05,15707921);n(0,-.35,-.65,2.5,.025,.12,3490642);for(const x of[-1,1])n(x*.91,0,-.91,.068,1.6,.12,s).rotation.z=x*.19;const a=new tn;t.add(a),a.position.set(-.04,-.31,-.49);const c=new fe(new ta(.144,.014,10,40),new hn({color:725530}));a.add(c);const o=new fe(e,new hn({color:4279380}));o.scale.set(.28,.023,.02),a.add(o);const l=new fe(e,new hn({color:s}));l.scale.set(.09,.07,.036),a.add(l);const h=document.createElement("canvas");h.width=256,h.height=96;const f=h.getContext("2d"),u=new vi(h);u.colorSpace=Ke;const d=new fe(new Yn(.2,.075),new hn({map:u}));d.position.set(-.055,-.294,-.669),t.add(d);let p=-1;return(x,g,m,v)=>{if(r.material.color.setHex(v),t.visible=x,!x)return;a.rotation.z+=(-m*.8-a.rotation.z)*.26;const M=Math.round(Math.abs(g)*3.6);M!==p&&(p=M,f.fillStyle="#101b28",f.fillRect(0,0,256,96),f.fillStyle="#ffcc25",f.fillRect(6,84,Math.min(244,M*2.5),6),f.font="bold 60px Arial",f.textAlign="right",f.fillStyle="#fff",f.fillText(String(M),148,68),f.font="bold 23px Arial",f.fillText("км/год",230,66),u.needsUpdate=!0)}}function t1(i,t,e,n){const s=new tn;i.add(s);const r=e.reduce((v,M)=>v+M[0],0)/e.length,a=e.reduce((v,M)=>v+M[1],0)/e.length,c=t.near({x:r,z:a});s.position.set(r,n,a),s.rotation.y=Math.atan2(c.x-r,c.z-a);const o=Math.max(...e.map(([v,M])=>Math.hypot(v-r,M-a)));s.scale.setScalar(Math.min(1.13,Math.max(.83,o/1.94)));const l=4335141,h=6962469,f=13804882,u=new Ze;function d(v,M,S,E,y,_,b){const C=new fe(u,new $e({color:b}));C.scale.set(E,y,_),C.position.set(v,M,S),C.castShadow=!0,s.add(C)}d(0,1.34,0,2.95,3.04,2.36,f),d(0,1.35,1.18,2.66,2.83,.12,l);for(const v of[.12,.76,2.87])d(0,v,0,3.08,v===2.87?.49:.26,2.49,l);for(const v of[-1,0,1])if(d(v*.86,1.4,1.27,.81,2.42,.09,h),d(v*.86,1.43,1.32,.69,2.24,.04,v===0?7574694:11258068),d(v*.86,.74,1.35,.8,.075,.04,h),v!==0)for(let M=0;M<4;M++)for(let S=0;S<3;S++){const E=v*.86+(S-1)*.21,y=.49+M*.48;d(E,y,1.36,.196,.32,.022,[14443075,15516518,4555689,4355685,15855069][(M*2+S+v+1)%5]),d(E,y+.094,1.38,.16,.045,.02,16774879)}d(-.29,1.26,1.39,.045,.38,.085,f);const p=document.createElement("canvas");p.width=768,p.height=180;const x=p.getContext("2d");x.beginPath(),x.moveTo(6,174),x.lineTo(6,43),x.lineTo(133,43),x.quadraticCurveTo(384,-27,635,43),x.lineTo(762,43),x.lineTo(762,174),x.closePath(),x.fillStyle="#fffbef",x.fill(),x.strokeStyle="#381f21",x.lineWidth=7,x.stroke(),x.fillStyle="#351d20",x.textAlign="center",x.font="bold 141px Georgia",x.fillText("ПРЕСА",384,151);const g=new vi(p);g.colorSpace=Ke;const m=new fe(new Yn(2.84,.74),new hn({map:g,alphaTest:.5}));m.position.set(0,2.99,1.36),s.add(m)}function e1(i,t,e,n){const{x:s,z:r,yaw:a,full:c}=t,o=Math.PI/2-a,l=(d,p,x,g,m,v,M)=>n(s+d*Math.cos(o)+p*Math.sin(o),x,r-d*Math.sin(o)+p*Math.cos(o),g,m,v,M,o),h=1595531,f=3228240;if(c){l(0,0,2.86,5.1,.2,2.04,h),l(0,.72,1.35,4.6,2.42,.09,7379625),l(0,.64,1.42,4.58,.1,.07,16763715);for(const d of[-1,1])l(2.24*d,.68,1.4,.13,2.8,.14,f),l(1.25*d,.23,.26,.12,.52,.52,f);l(0,.21,.56,3.55,.14,.56,11169865),l(0,.46,.9,3.55,.4,.1,11959889)}else l(0,0,1.45,.14,2.9,.14,f);const u=c?-1.03:-.1;Li(i,[...t.refs].join(" · "),s+u*Math.sin(o),r+u*Math.cos(o),e(s,r)+2.56,o+Math.PI,c?4.7:2.4)}function n1(i,t,e){const n=new Set,s=new Set;for(const r of[...i.transit?.routes??[],{kind:"trolleybus",path:Hl(t)}]){if(r.kind!=="trolleybus")continue;const a=r.path,c=a.map(([o,l],h)=>{const f=a[Math.max(0,h-1)],u=a[Math.min(a.length-1,h+1)],d=Math.atan2(u[0]-f[0],u[1]-f[1]),p=Vl(t.near({x:o,z:l},Math.PI-d),0,!0);return[-.46,.46].map(x=>[o-Math.cos(d)*(p+x),l+Math.sin(d)*(p+x)])});for(let o=1;o<a.length;o++){const l=a[o-1]+"|"+a[o];if(!n.has(l)){n.add(l);for(const h of[0,1]){const[f,u]=c[o-1][h],[d,p]=c[o][h],x=Math.hypot(d-f,p-u);if(x<.05||x>300)continue;const g=Math.atan2(d-f,p-u);if(e((f+d)/2,5.99,(u+p)/2,.043,.043,x+.035,3488066,g),!h)for(let m=0;m<Math.ceil(x/36);m++){const v=(m+.5)/Math.ceil(x/36),M=f+(d-f)*v,S=u+(p-u)*v,E=Math.round(M/29)+":"+Math.round(S/29);if(!s.has(E))for(let y=3;y<9;y+=.6){const _=M-Math.cos(g)*y,b=S+Math.sin(g)*y;if(!(t.clearance(_,b)<.8||t.yard(_,b)<2.6||t.rails(_,b)<3||t.blocked(_,b))){s.add(E),e(_,3.18,b,.15,6.36,.15,4740449),e((_+M)/2,6.09,(b+S)/2,.085,.085,y+.4,4278610,g+Math.PI/2);break}}}}}}}}function i1(i,t,e,n,s){for(const[o,l,h,f,u]of[[1463,-1047,.115,68,108],[-1060,-335,-.243,61,98],[-4348,250,.14,67,105]]){let d=function(x,g,m,v,M=-.14,S=16775389){const[E,y]=p(x,g);s(E,M,y,m,v,S,h)};const p=(x,g)=>[o+x*Math.cos(h)+g*Math.sin(h),l-x*Math.sin(h)+g*Math.cos(h)];d(0,0,f+19,u+19,-.25,12283221);for(let x=0;x<10;x++)d(0,u*((x+.5)/10-.5),f,u/10+.04,-.2,x%2?6068563:6922587);d(0,0,f,.22);for(let x=0;x<32;x++){const g=x*Math.PI/16,[m,v]=p(Math.cos(g)*9,Math.sin(g)*9);s(m,-.13,v,.2,1.9,16777215,h-g)}for(const x of[-1,1]){d(x*f/2,0,.2,u),d(0,x*u/2,f,.2),d(0,x*(u/2-16),39,.2);for(const v of[-1,1]){d(v*19.5,x*(u/2-8),.2,16);const[M,S]=p(v*3.65,x*u/2);n(M,1.2,S,.14,2.4,.14,16777215,h)}const[g,m]=p(0,x*u/2);n(g,2.4,m,7.44,.14,.14,16777215,h);for(let v=0;v<6;v++)for(let M=-4;M<=4;M++){const[S,E]=p(x*(f/2+10+v),M*8);if(t.clearance(S,E)<2||t.yard(S,E)<3)continue;const y=.55+v*.48;n(S,y/2,E,1,y,7.94,9540504,h),n(S,y,E,.65,.36,7.6,(M+v)%4?3635117:16173133,h)}}}for(const[o,l,h,f,u]of[[-1002,44,90,54,.57],[-863,-47,62,54,0],[-10,174,70,69,-.12],[459,93,42,37,.1],[651,-8,45,36,0],[-377,-512,45,38,0]]){s(o,-.18,l,h,f,12825249,u);for(let d=-2;d<=2;d++)s(o+Math.cos(u)*d*7,-.16,l-Math.sin(u)*d*7,.45,f,14931391,u);for(const d of[-1,1])for(const p of[-1,1]){const x=o+d*h*.32,g=l+p*f*.32;t.clearance(x,g)<4||t.yard(x,g)<3||t.blocked(x,g)||(n(x,.29,g,3.2,.58,1.6,13024688,u),n(x,.76,g,2.9,.45,1.4,6522187,u))}}Li(i,"УНІВЕРМАГ",-1020,75,e(-1020,75)+10,Math.PI+.57,15);const r=-863,a=-49,c=e(r,a);for(const o of[-1,1]){const l=new fe(new ta(11,.73,8,48,Math.PI),new $e({color:16774620}));l.position.set(r,c+1.6,a+o*1.35),i.add(l);for(const h of[-1,1])n(r+h*11,1,a+o*1.35,1.8,2.6,1.8,14734525),t.obstacles.fixed.insert(r+h*11,a+o*1.35,1)}for(let o=1;o<12;o++){const l=o*Math.PI/12;n(r+11*Math.cos(l),1.6+11*Math.sin(l),a,.46,.46,2.8,16773079)}for(const o of[-1,1])n(r+14*o,8,a,.32,16,.32,15199721);Li(i,"ЦЕНТРАЛЬНИЙ ПАРК",r,a+2.1,c+11.9,0,9)}function Ti(i){const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)}function s1(i,t,e,n){const s=new tn,r=new tn,a=new tn;i.add(s),s.add(a),t.add(r);const c=new Ze;r.name="rear-door";for(let M=1;M<=7;M++)o(r,0,.9+(M+7)%2*.119,M*.12-.04,.126,.12,.12,1448740);function o(M,S,E,y,_,b,C,A){const N=new fe(c,new $e({color:A,roughness:.72}));return N.scale.set(_,b,C),N.position.set(S,E,y),M.add(N),N.castShadow=!0,N}const l=15114349,h=1485207,f=4729897,u=1648184;a.position.y=.87,o(a,0,.26,0,.47,.65,.31,h),o(a,0,.72,0,.32,.36,.32,l),o(a,0,.91,.01,.36,.13,.36,f),o(a,0,.77,.13,.36,.24,.14,f),o(a,0,.56,0,.45,.12,.38,16759842),o(a,-.12,.41,-.185,.105,.27,.055,16759842),o(a,0,.21,.205,.36,.44,.17,u),o(a,0,.14,.3,.28,.18,.05,4214903);const d=[-1,1].map(M=>{const S=new tn,E=new tn;return a.add(S),s.add(E),S.position.set(M*.29,.49,0),E.position.set(M*.116,.88,0),o(S,0,-.25,0,.15,.56,.18,h),o(S,0,-.58,0,.135,.15,.14,l),o(E,0,-.38,0,.185,.8,.21,u),o(E,0,-.81,-.045,.195,.14,.31,16183516),o(a,M*.075,.74,-.165,.038,.045,.02,u),{side:M,arm:S,leg:E}}),p=16758272,x=o(r,0,.74,.54,.11,.73,1.08,p);o(r,0,1.35,.54,.055,.5,1.04,3163989);const g=o(r,0,1.62,.54,.08,.075,1.1,p);for(const M of[.03,1.05])o(r,0,1.34,M,.08,.55,.055,u);o(r,0,.98,.89,.16,.065,.22,u);const m=new fe(new ic(.21),new hn({color:16764708}));i.add(m);let v=0;return M=>{v+=M;const S=e.transfer,E=e.phase==="pickup"||e.phase==="offer",y=e.target,_=y.curb;if(m.visible=r.visible=s.visible=!1,!_||!E&&!S||Math.hypot(e.x-y.x,e.z-y.z)>145)return 0;const b=y.x-_.uz*2.7,C=y.z+_.ux*2.7;let A=b,N=C,I=Math.atan2(_.uz,_.ux),D=0,z=0,W=0,Z=0;if(!S)W=2.55+.28*Math.sin(v*5),m.visible=!0,m.position.set(A,n(A,N)+2.5+.09*Math.sin(v*3),N),m.rotation.y=v*2;else{const{elapsed:G,walk:tt,side:X}=S;g.material.color.setHex(e.paint.color("taxi",p)),x.material.color.copy(g.material.color);const it=tt+1.6,mt=E?G:it-G,Dt=Ti((mt-tt+.12)/.5)*(1-Ti((mt-tt-1.08)/.52));r.visible=Dt>.01,r.position.set(1.05*X,0,.04),r.rotation.y=X*Dt*1.12,Z=X*Ti(G/.55)*Ti((it-G)/.55);const $=Ti(mt/tt),U=Ti((mt-tt-.4)/.7),q=X*(1.64-U*1.16),gt=1.02-.36*U,st=e.x+Math.cos(e.yaw)*q-Math.sin(e.yaw)*gt-b,rt=e.z+Math.sin(e.yaw)*q+Math.cos(e.yaw)*gt-C;if(A=b+st*$,N=C+rt*$,I=mt<tt?Math.atan2(st,-rt)+(E?0:Math.PI):e.yaw-X*Math.PI/2,z=Math.sin(mt*9)*.54*Math.sin(Math.PI*$),D=Ti((mt-tt-.2)/.66),U>=.99)return Z}s.visible=!0,s.position.set(A,n(A,N)+.06+.05*Math.abs(z)-D*.48,N),s.rotation.y=-I,a.rotation.x=-D*.54;for(const{side:G,arm:tt,leg:X}of d)X.rotation.x=z*G+D*.85,tt.rotation.x=-z*G+D*.85,tt.rotation.z=G*(G===1?W:.08);return Z}}function r1(i,t,e,n){const s=new ks(new Ze,new $e({roughness:.72}),16e3);s.frustumCulled=!1,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=new ks(new Zs(.5,8,6),new hn,900);r.frustumCulled=!1,i.add(r);const a=new Qe,c=new Qe,o=new Oe,l=new oe,h=new Map;function f(v,M=!0){const{x:S,z:E,yaw:y}=v,_=Math.sin(y),b=-Math.cos(y);a.position.set(S,n(S,E)+.044,E),a.rotation.set(M?Math.atan((n(S+_,E+b)-n(S-_,E-b))/2):0,-y,M?Math.atan((n(S-b,E+_)-n(S+b,E-_))/2):0,"YXZ"),a.updateMatrix()}function u(v,M,S,E,y,_,b,C=0,A=s){A.count>=A.instanceMatrix.count||(c.position.set(v,M,S),c.scale.set(E,y,_),c.rotation.x=C,c.updateMatrix(),o.multiplyMatrices(a.matrix,c.matrix),A.setMatrixAt(A.count,o),A.setColorAt(A.count++,l.setHex(b)))}const d=1976626,p=2376021,x=16774109;function g(v,M,S){f(v,!1);const E=S?Math.sin(e.time*7+M)*.55:0,y=[9780283,2582657,4290130,13203756,7818370,15582848][Math.abs(Math.floor(M))%6];u(0,1.08,0,.45,.65,.29,y),u(0,1.59,0,.29,.34,.28,14259559),u(0,1.76,.02,.31,.14,.31,M%2>1?9593149:4796715);for(const _ of[-1,1]){const b=E*_;u(_*.118,.45,-Math.sin(b)*.36,.17,.77,.2,2570579,-b),u(_*.118,.1,-Math.sin(b)*.69-.04,.18,.16,.28,d),u(_*.282,1.07,Math.sin(b)*.27,.13,.61,.16,y,b),u(_*.282,.76,Math.sin(b)*.52,.12,.16,.13,14787196)}}function m(v,M){if(!h.has(v)){const S=document.createElement("canvas");S.width=512,S.height=96;const E=S.getContext("2d");E.fillStyle="#101615",E.fillRect(0,0,512,96),E.font="bold 62px Arial",E.fillStyle="#ffcc57",E.textAlign="center",E.fillText(M,256,70,494);const y=new vi(S);y.colorSpace=Ke;const _=new fe(new Yn(2.07,.39),new hn({map:y}));_.matrixAutoUpdate=!1,i.add(_),h.set(v,_)}return h.get(v)}return v=>{e.step(Math.min(v,.08)),s.count=r.count=0;for(const M of h.values())M.visible=!1;for(const M of e.lights){if(Zt(t,M)>155)continue;const S=Bo(e.time,M);f(M);for(const y of[-1,1]){const _=Ha(M,y);if(t.rails(_.x,_.z)<=2.35)continue;const b=y*(M.width/2+.63);u(b,1.78,y*1.9,.105,3.55,.105,d),u(b,3.24,y*1.9,.49,1.34,.38,1384230);for(const[C,A]of["green","yellow","red"].entries())u(b,2.84+C*.4,y*2.1,.31,.31,.14,hu(S)===A?[3538823,16763682,16721432][C]:3752516,0,r);u(b,2.13,y*1.9,.3,.44,.28,1519675),u(b-y*.16,2.13,y*1.9,.11,.26,.12,S>=20&&S<30?3604361:16721946,0,r)}const E=uu(M,e.time);(E.moving||t.rails(E.x,E.z)>1.8)&&g(E,M.offset,E.moving)}for(const M of e.sidewalks.at(t.x,t.z)){if(Zt(t,M)>125)continue;const S=M.offset>16?1:-1,E=(e.time*1.22+M.offset)%32,y=8-Math.abs(16-E),_=S*(M.width/2+1.32),b=M.x+Math.sin(M.yaw)*y+Math.cos(M.yaw)*_,C=M.z-Math.cos(M.yaw)*y+Math.sin(M.yaw)*_;!t.blocked(b,C)&&t.clearance(b,C)>.25&&t.rails(b,C)>1.8&&g({x:b,z:C,yaw:M.yaw+(E>16?Math.PI:0)},M.offset,!0)}for(const M of e.vehicles){if(Zt(M,t)>205)continue;f(M);const S=M.line?.kind==="tram",E=M.line?.kind==="tram"?7:M.line?5.7:2;if(M.line){const y=t.paint.color(M.line.kind,S?1532588:M.line.kind==="bus"?3578182:15116579),_=t.paint.selected[M.line.kind],b=_===6?16777215:_===7?16768688:M.line.kind==="bus"?16765980:x;u(0,1.69,0,2.39,2.76,E*2,b),u(0,.82,0,2.42,1.04,E*2+.02,y),u(0,1.95,0,2.43,1.27,E*2+.04,p),u(0,1.28,0,2.45,.09,E*2+.07,_>=6||M.line.kind==="bus"?b:S?16764732:1343909),u(0,3.09,0,2.4,.15,E*2+.05,_>=6||M.line.kind==="bus"?b:y),u(0,3.3,1,1.74,.34,4,8621718);for(let C=-E+.1;C<=E;C+=1.36)u(0,1.97,C,2.46,1.32,.09,b);for(const C of[-E+1.2,0,E-1.3]){u(1.235,1.49,C,.055,2.32,1.21,d);for(const A of[-1,1])u(1.27,1.71,C+A*(M.wait>0?.86:.302),.035,1.68,.51,5467772)}for(const C of[-1,1]){u(C*.93,.77,-E-.03,.36,.19,.09,16770725),u(C*.93,.77,E+.03,.28,.22,.07,16266017),u(0,1.94,C*E,.08,1.32,.09,d),M.line.kind==="trolleybus"?u(C*.46,4.58,3.08,.085,.085,6.42,3488066,-.44):S&&(u(C*.48,4.02,.16,.065,.09,2.59,3357509,-.5),u(C*.48,5.3,.16,.065,.09,2.59,3357509,.5));const A=m(M.id*2+(C>0?1:0)+(M.returning?1e4:0),M.returning?"У ДЕПО":M.line.ref+"  "+M.line.to.toUpperCase());A.visible=!0,c.position.set(0,2.82,C*(E+.055)),c.scale.setScalar(1),c.rotation.set(0,C<0?Math.PI:0,0),c.updateMatrix(),A.matrix.multiplyMatrices(a.matrix,c.matrix),A.matrixWorldNeedsUpdate=!0}S&&u(0,5.94,-1,1.77,.09,.21,d)}else{const y=t.paint.color("car",[8229786,13055271,2704771,16578540,2639166,8074301,5264744][M.id%7]);let _=0,b=0,C=0,A=0;for(const I of M.crash.dents)I.side?I.x<0?C=Math.max(C,I.depth):A=Math.max(A,I.depth):I.z<0?_=Math.max(_,I.depth):b=Math.max(b,I.depth);const N=(C-A)*.27;u(N,.72,(_-b)*.35,1.85-(C+A)*.54,.78,4-(_+b)*.7,y);for(const I of M.crash.dents){const D=I.side?Math.sign(I.x)*(.93-(I.x>0?A:C)*.54):I.x,z=I.side?I.z:Math.sign(I.z)*(2.01-(I.z>0?b:_)*.7);u(D,.8,z,I.side?.04:.58,I.depth*.65,I.side?.61:.04,3487289,.12)}u(0,1.32,.16,1.67,.66,2.42,p),u(0,1.68,.16,1.69,.13,2.3,y),u(0,1.34,.18,1.7,.67,.12,d);for(const I of[-1,1])u(I*.62,.84,-2+_*.7,.44,.21,.08,16773324),u(I*.62,.84,2-b*.7,.48,.21,.08,15282716),u(0,.52,I*(2-(I>0?b:_)*.7),.47,.12,.05,x)}for(const y of[-1,1])for(const _ of[-1,1])u(y*(M.line?1.09:.86),.36,_*E*.67,.24,.71,.83,1514275)}for(const M of[s,r])M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0)}}function a1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},c=i[0].morphTargetsRelative,o=new an;o.morphTargetsRelative=c;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}o.setIndex(f)}for(const h in r){const f=Ul(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);const p=Ul(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function Ul(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),c=new An(a,e,n);let o=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=o/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const x=h.getComponent(u,p);c.setComponent(u+f,p,x)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(c.gpuType=s),c}const o1=new Float64Array(1);new Int32Array(o1.buffer);function c1(i,t=[]){const e=i.length,n=i[0].length,s=i.map((a,c)=>a.map((o,l)=>!l||!c||l===n-1||c===e-1?o:(4*o+2*(a[l-1]+a[l+1]+i[c-1][l]+i[c+1][l])+i[c-1][l-1]+i[c-1][l+1]+i[c+1][l-1]+i[c+1][l+1])/16));function r(a){return[(1-a)**3,4-6*a*a+3*a**3,1+3*a+3*a*a-3*a**3,a**3]}return(a,c)=>{const o=Math.max(1,Math.min(n-3,412+a*3600/73e3)),l=Math.max(1,Math.min(e-3,217.6+c*3600/111200)),h=Math.floor(o),f=Math.floor(l),u=r(o-h),d=r(l-f);let p=0;for(let m=0;m<4;m++)for(let v=0;v<4;v++)p+=s[f+m-1][h+v-1]*u[v]*d[m]/36;if(a>870&&a<1110&&c>37&&c<236&&(p=Math.max(p,260+Fs+1.3)),t.length)return Qh(t,a,c,p-260);const x=Math.abs(c+35.58+(a-747.4)*.345),g=Math.min(1,(a-690)/65,(988-a)/55,(44-x)/30);return(g>0?p+(240-p)*g:p)-260}}function l1(i,t,e){const n=new Map,s=new $e({vertexColors:!0,roughness:.95});function r(c,o,l,h,f,u,d,p=!1,x){const g=u===9544555&&[-100,-50,0,50,100].some(b=>[-100,-50,0,50,100].some(C=>e(c+b,l+C))),m=h>40?g?3:8:2.5,v=p?new qs(0,h/2,24,Math.ceil(h/5)):new Yn(h,f,Math.ceil(h/m),Math.ceil(f/m));v.rotateX(-Math.PI/2),v.rotateY(d),v.translate(c,o,l);const M=v.attributes.position,S=v.attributes.uv,E=new Float32Array(M.count*3),y=new oe(u);for(let b=0;b<M.count;b++){const C=M.getX(b),A=M.getZ(b),N=u===9544555&&e(C,A);M.setY(b,N?Fs-2:o+t(C,A)),y.toArray(E,3*b),x&&S.setXY(b,S.getX(b)*h/4,S.getY(b)*f/4)}if(v.computeVertexNormals(),x){const b=new fe(v,x);b.receiveShadow=!0,i.add(b);return}v.setAttribute("color",new An(E,3));const _=Math.floor(c/130)+","+Math.floor(l/130);n.has(_)||n.set(_,[]),n.get(_)?.push(v)}function a(){for(const c of n.values()){const o=new fe(a1(c),s);o.receiveShadow=!0,i.add(o)}n.clear()}return{surface:r,finish:a}}const h1={8:15126430,25:14270374,34:12112839,35:14721651,36:15327689,37:14064006,38:11452115,43:15124631,44:14725223,48:16770748,50:10864354,52:12050899,53:15387557,56:15710868,58:12288869,62:16117211,66:14791841,67:13287843,68:14986356,69:15320966,70:15582839,71:12101783,73:16770492,75:13031626,76:15719870,79:14866115,80:13535593,81:15062711,87:15125635,95:14863244},Fl=new Fn(.47,.52,1,12),No=new Fn(.5,.5,1,20);No.rotateZ(Math.PI/2);function u1(i,t,e,n,s,r,a,c,o){const l=Math.hypot(n-t,s-e),h=Math.atan2(n-t,s-e),f=16773590,u=["70","68","73","67","8","87"].includes(i),d=["75","52","34"].includes(i)?2446164:["56","58","37","25"].includes(i)?9189682:3425368;function p(x,g,m,v,M,S,E,y=0){o(t+(n-t)*x+Math.cos(h)*y,g,e+(s-e)*x-Math.sin(h)*y,M,v,m,S,h,E)}if(p(.5,r+.26,l+.35,.2,.7,5857384),p(.5,r-.24,l+.3,.1,1.12,f),u)for(let x=0;x<c;x++){const g=x/c;p(g,r*.46,.65,r*.88,.65,f,Fl,.31),p(g,r*.46,.65,r*.88,.65,f,Fl,-.31),p(g,r*.88,.92,.32,1.55,f),p(g,.51,.89,1,1.55,f)}else if(l>5)for(let x=0;x<c;x++){const g=(x+.5)/c;if(x===Math.floor(c/2))p(g,1.5,1.85,3,.68,4798510),p(g,2.1,1.55,1.25,.72,2571085),p(g,1.5,.075,2.98,.76,13739630),p(g,.14,2.15,.28,1.6,10391682);else{p(g,3.04,2.73,.19,1.79,d);for(const m of[-1,1])p(g,2.93,2.75,.22,.11,d,void 0,m*.88)}["75","80","38","48","50","56"].includes(i)&&(p(g,a+a*.52+.89,1.75,1.61,.46,f,No),p(g,a+a*.52+.91,1.39,1.29,.49,4544107,No))}}const Es=new B;function wn(i,t,e,n,s,r){const a=2*Math.PI*s/4,c=Math.max(r-2*s,0),o=Math.PI/4;Es.copy(t),Es[n]=0,Es.normalize();const l=.5*a/(a+c),h=1-Es.angleTo(i)/o;return Math.sign(Es[e])===1?h*l:c/(a+c)+l+l*(1-h)}class oc extends Ze{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const o=new B,l=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new B,g=.5/a;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(o.fromArray(f,m),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[m+0]=h.x*Math.sign(o.x)+l.x*r,f[m+1]=h.y*Math.sign(o.y)+l.y*r,f[m+2]=h.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[v+0]=wn(x,l,"z","y",r,n),d[v+1]=1-wn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-wn(x,l,"z","y",r,n),d[v+1]=1-wn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-wn(x,l,"x","z",r,t),d[v+1]=wn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-wn(x,l,"x","z",r,t),d[v+1]=1-wn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-wn(x,l,"x","y",r,t),d[v+1]=1-wn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=wn(x,l,"x","y",r,t),d[v+1]=1-wn(x,l,"y","x",r,e);break}}static fromJSON(t){return new oc(t.width,t.height,t.depth,t.segments,t.radius)}}const Yr={};function f1(i,t,e){const n=new Hx({antialias:!0});Yr.canvas=n.domElement,Yr.info=()=>n.info.render,document.body.prepend(n.domElement),n.shadowMap.enabled=!0,n.shadowMap.type=Ps;const s=new Bc,r=new Sn(57,1,.08,360);s.add(r);const a=jx(r),c=new oe(10083327),o=c.clone(),l=new oe(1055026),h=new oe(16751202),f=new oe(13166068),u=new oe(1977159);s.background=c,s.fog=new Qo(13166068,.0065);const d=new Od(16775935,14015466,1.76);s.add(d);const p=s.fog,x=new Map;for(const Y of Nl.fronts)x.has(Y.key)||x.set(Y.key,[]),x.get(Y.key)?.push(Y);const g=Kx(s,t),m=new $e({emissive:16765554}),v=Array.from({length:3},()=>new Gd(16762484,0,15,1.4));s.add(...v);const M=new Vd(16772304,2.25);s.add(M,M.target),M.castShadow=!0,Object.assign(M.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:220}),M.shadow.mapSize.set(1024,1024),M.shadow.normalBias=.035,M.shadow.bias=-2e-4;function S(){n.setPixelRatio(Math.min(Cs.maxPixelRatio,devicePixelRatio)),n.setSize(innerWidth,innerHeight),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()}S(),window.addEventListener("resize",S);const E=new Ze,y=new jr(1),_=new Fn(.5,.5,1,24),b=new $e({roughness:.88,flatShading:!0});let C=728;function A(){return C=C*16807%2147483647,C/2147483647}function N(Y){return Y[Math.floor(A()*Y.length)]}const I=new Qe,D=new Map;if(!i.heights)throw Error("Missing terrain");const z=c1(i.heights,i.bridges),W=r1(s,t,e,z),Z=qx(),G=i.banks.map(Y=>Y.map(([j,J])=>new xt(j,-J))),tt=new Hs(G[0]);for(const Y of G.slice(1))tt.holes.push(new Po(Y));const X=new Mi({uniforms:{time:{value:0},day:{value:1},mist:{value:p.color}},side:Nn,vertexShader:`varying vec3 worldPos;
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
    }`}),it=new fe(new Wr(tt),X);it.rotation.x=-Math.PI/2,it.position.y=Fs,s.add(it);const mt=new Map,Dt=new Map,$=new Map,U=200,q=(Y,j)=>Math.floor(Y/U)*1e4+Math.floor(j/U),gt=new Map;for(const Y of i.yards??[])for(let j=1;j<Y.length;j++){const J=Y[j-1],wt=Y[j],Ot=q((J[0]+wt[0])/2,(J[1]+wt[1])/2);gt.has(Ot)||gt.set(Ot,[]),gt.get(Ot)?.push([J,wt])}for(const Y of i.buildings){const j=q(...Y[1][0]);mt.has(j)||mt.set(j,[]);const J=mt.get(j),[wt,Ot]=Y[1][0];let zt=Math.abs(Math.round(wt*157+Ot*193))%6;J.length&&Dt.get(J[J.length-1][1])===zt&&(zt=(zt+1)%6),Dt.set(Y[1],zt),J.push(Y)}for(const Y of t.roads){const[j,J]=Y,wt=q((j.x+J.x)/2,(j.z+J.z)/2);$.has(wt)||$.set(wt,[]),$.get(wt)?.push(Y)}const st=new Map;function rt(...Y){const j=q(Y[0],Y[2]);st.has(j)||st.set(j,[]),st.get(j)?.push(Y)}n1(i,t,rt);const Et=new Map;for(const Y of e.platforms){const j=q(Y.x,Y.z);Et.has(j)||Et.set(j,[]),Et.get(j)?.push(Y)}Vx(i,rt,Y=>({width:0,d:t.rails(Y.x,Y.z)<2.4?0:t.clearance(Y.x,Y.z)}));const Jt=new Map;function kt(Y,j,J=!1,wt=!0){const Ot=new Bc,zt=Y*1e4+j,pe=J?t.obstacles.fixed:new kl;J||t.obstacles.chunks.set(zt,pe),Ot.userData.detailed=wt,Ot.userData.lamps=[],C=728+Math.abs(zt);const{surface:_e,finish:ye}=l1(Ot,z,t.water);let Ue;function Ee(Xt,Vt,Gt,qt,ze,we,Le,ge=0,yt=E){if(Ue===void 0&&qt<=.5&&we<=.5&&ze>=1&&Vt-ze/2<=.3&&pe.insert(Xt,Gt,Math.max(qt,we)*.58+.04),Ue===void 0&&Le!==4897752&&Vt<.1&&ze<.2){_e(Xt,Vt+ze/2,Gt,qt,we,Le,ge,yt===_);return}const ne=Le===16774866?"lamps":[Math.floor(Xt/90),Math.floor(Gt/90),yt.id].join();if(Le===16774866&&Ot.userData.lamps.push(new B(Xt,z(Xt,Gt)+Vt-.3,Gt)),D.has(ne)||D.set(ne,{geo:yt,items:[]}),I.position.set(Xt,Vt+(Ue??(Le===4897752?-25.6:z(Xt,Gt))),Gt),I.rotation.set(0,ge,0,"YXZ"),Ue===void 0&&Vt>5&&ze<.1){const ue=Math.sin(ge)*we/2,w=Math.cos(ge)*we/2,P=z(Xt-ue,Gt-w),H=z(Xt+ue,Gt+w);I.position.y=Vt+(P+H)/2,I.rotation.x=-Math.atan2(H-P,we),we=Math.hypot(we,H-P)}I.scale.set(qt,ze,we),I.updateMatrix(),D.get(ne)?.items.push([I.matrix.clone(),Le])}if(J||_e((Y+.5)*U,-.38,(j+.5)*U,U,U,9544555,0),!J)for(const[[Xt,Vt],[Gt,qt]]of gt.get(zt)??[]){const ze=Math.hypot(Gt-Xt,qt-Vt);ze>.1&&_e((Xt+Gt)/2,-.019,(Vt+qt)/2,3.8,ze+1.6,9670795,Math.atan2(Gt-Xt,qt-Vt))}const We=5462373,on=14077890,fn=16775647;if(J){i1(Ot,t,z,Ee,_e);for(const Xt of i.walks)for(let Vt=1;Vt<Xt.length;Vt++){const[Gt,qt]=Xt[Vt-1],[ze,we]=Xt[Vt];Ee((Gt+ze)/2,-.134,(qt+we)/2,3.8,.09,Math.hypot(ze-Gt,we-qt)+1,13286822,Math.atan2(ze-Gt,we-qt))}Ee(-26,-.12,-103,32,.08,32,13286822,0,_);for(let Xt=0;Xt<24;Xt++){const Vt=Xt*Math.PI/12,Gt=-26+32*Math.sin(Vt),qt=-103+32*Math.cos(Vt);t.rails(Gt,qt)<5||t.yard(Gt,qt)<3||t.clearance(Gt,qt)<1.2||Math.sin(Vt)>.2||(Ee(Gt,2,qt,.49,4,.49,7819836),Ee(Gt,6,qt,3.25,4,3.25,6525258,Vt,y))}}if(!J)for(const Xt of st.get(zt)??[])Ee(...Xt);if(!J)for(const Xt of Et.get(zt)??[])e1(Ot,Xt,z,Ee);for(const[Xt,Vt,Gt,qt,,ze,we,Le]of J?[]:$.get(zt)??[]){let ge=function(F,k,et,pt,St,lt,at,Wt=E){Ee(Xt.x+ne*F+ue*k,et,Xt.z+ue*F-ne*k,pt,St,lt,at,w,Wt)};const yt=Zt(Xt,Vt),ne=(Vt.x-Xt.x)/yt,ue=(Vt.z-Xt.z)/yt,w=Math.atan2(ne,ue);for(const[F,k,et]of[[qt+5.6,-.085,on],[qt,-.045,We]]){ge(yt/2,0,k,F,.1,yt,et);for(const pt of[0,yt])ge(pt,0,k,F,.1,F,et,_)}const P=Gt==="Соборна вулиця";if(P){(ze==="sett"||!ze&&Xt.x<410)&&_e((Xt.x+Vt.x)/2,.014,(Xt.z+Vt.z)/2,qt,yt+.02,16777215,w,!1,Z);for(const F of[-1,1])ge(yt/2,F*(qt/2+3.8),-.067,7.6,.1,yt+.1,12629672),ge(yt/2,F*(qt/2+.06),.018,.23,.17,yt,9735812)}if(we&&Gt==="Пирогова вулиця"&&ue>0&&yt>6)for(let F=3;F<yt;F+=6){const k=Xt.x+ne*F,et=Xt.z+ue*F,pt=t.near({x:k+ue*(qt+2),z:et-ne*(qt+2)}),lt=(pt.x-k)*ue-(pt.z-et)*ne-(qt+pt.width)/2;if(!pt.oneWay||pt.name!==Gt||lt<.65||lt>10||(pt.b.x-pt.a.x)*ne+(pt.b.z-pt.a.z)*ue>=0)continue;const at=(qt+lt)/2,Wt={x:k+ue*at,z:et-ne*at},ie=t.near(Wt);if(t.rails(Wt.x,Wt.z)<4||t.yard(Wt.x,Wt.z)<3||ie.d<ie.width/2+.28)continue;const Bt=Math.min(6,yt-F+3);ge(F,at,.024,lt-.16,.07,Bt,7771475);for(const se of[-1,1])ge(F,at+se*(lt/2-.08),.053,.15,.09,Bt,12236197);F%12===3?(ge(F,at,2,.32,4,.32,7819836),ge(F,at,4.5,1.67,2.4,1.8,5473353,y)):ge(F,at,.55,Math.min(.62,lt*.46),.64,1.32,6985276,y)}const H=Le||(we?1:qt>6?2:1);if(!P){for(let F=1;F<H;F++){const k=qt*(F/H-.5);if(!we&&H>=4&&F*2===H)for(const et of[-1,1])ge(yt/2,k+et*.15,.021,.12,.015,yt,fn);else for(let et=4;et<yt-2;et+=6)ge(et,k,.016,.14,.014,2.9,fn)}if(we&&yt>=10)for(let F=6;F<yt-3;F+=38)for(let k=0;k<H;k++){const et=qt*((k+.5)/H-.5);ge(F,et,.027,.19,.014,3,fn);for(const pt of[-1,1]){const St=et+pt*.34;Ee(Xt.x+ne*(F+1)+ue*St,.028,Xt.z+ue*(F+1)-ne*St,.2,.014,1.34,fn,w-pt*.58)}}}for(const F of[-1,1]){if(!P&&yt>14&&ge(yt/2,F*(qt/2-.38),.018,.12,.02,yt-5,fn),t.onBridge((Xt.x+Vt.x)/2,(Xt.z+Vt.z)/2)){if(F===1){ge(yt/2,0,-.64,qt+5.4,1.08,yt+.2,9673888);for(let et=18;et<yt;et+=36){ge(et,0,-4.7,qt*.76,8,2.1,9014926),ge(et,0,-1.45,qt+3,.7,3,10791074);for(const pt of[-1,1])ge(et,pt*(qt/2+1.85),4.1,.19,8.2,.19,3162445),ge(et,pt*(qt/2+.7),8.15,2.6,.18,.38,4806502)}}const k=F*(qt/2+2.35);ge(yt/2,k,-.45,.49,1.35,yt,10921376);for(const et of[.4,1.2])ge(yt/2,k,et,.13,.1,yt,3491928);for(let et=0;et<yt;et+=.8)ge(et,k,.73,.067,1,.067,4412517);continue}for(let k=7;k<yt-4;k+=10+A()*6){const et=Xt.x+ne*k+ue*F*(qt/2+1.6),pt=Xt.z+ue*k-ne*F*(qt/2+1.6);if(Math.abs(k-yt/2)<3&&yt>=38||t.clearance(et,pt)<1.2||t.water(et,pt)||e.stopIndex.at(et,pt).some(lt=>Math.hypot(et-lt.x,pt-lt.z)<4))continue;const St=t.near({x:et,z:pt});if(!(t.rails(et,pt)<5||t.yard(et,pt)<3||St.d<St.width/2+.9)&&!(P&&A()<.48)&&!(Math.hypot(et+863,pt+46)<19))if(A()<.42){const lt=et-ue*F,at=pt+ne*F;if(t.clearance(lt,at)<.45||t.yard(lt,at)<2||t.rails(lt,at)<3||t.blocked(lt,at))continue;ge(k,F*(qt/2+.6),3,.14,6,.14,3752010),ge(k,F*(qt/2-.2),6,1.8,.12,.13,3752010),ge(k,F*(qt/2-1.1),5.91,1,.18,.46,16774866)}else{const lt=4+A()*3;Ee(et,lt*.31,pt,.4,lt*.62,.4,7819836);const at=N([5281606,7058490,8632896,4363608,10144067]);Ee(et,lt*.82,pt,2.25,lt*.48,2.15,at,k,y),Ee(et+1.15,lt*.74,pt+.5,1.63,lt*.32,1.57,at,k,y)}}}}if(J)for(const Xt of e.lights)for(let Vt=-Math.floor(Xt.width/2-.5);Vt<=Xt.width/2-.5;Vt++)_e(Xt.x+Math.cos(Xt.yaw)*Vt,.064,Xt.z+Math.sin(Xt.yaw)*Vt,.54,2.7,fn,-Xt.yaw);J||Jx(Ot,t,z,Ee,Nl.fields,(Xt,Vt)=>q(Xt,Vt)===zt),ye();const mn={48:16770748,70:14861977,75:14993045,73:15981228,68:15984592,72:14138784,24:9018536,50:15916455};for(const[Xt,Vt,Gt]of J?[]:mt.get(zt)??[]){C=1+Math.abs(Math.round(Vt[0][0]*113+Vt[0][1]*307));const qt=Ot.children.length,ze=Vt.map(([lt,at])=>z(lt,at));Ue=ze.reduce((lt,at)=>lt+at,0)/ze.length;const we=Math.max(1,Ue-Math.min(...ze)+1);if(Gt.name==="Преса"){t1(Ot,t,Vt,Ue);continue}if(Gt.name==="Водонапірна вежа"){Wx(Ot,Vt),Ot.userData.tick=Ot.children[qt].userData.tick,Ot.children[qt].position.y+=Ue;continue}const Le=Gt.wing?"70":Gt.address??"",ge=!!Le&&Le!=="24",yt=Le?0:Dt.get(Vt)??0,ne=[16642517,16179910,4215654,15855338,9328706,4348245][yt],ue=Math.min(16,Xt||(Gt.height?Math.max(1,Math.round(Gt.height/3.5)):ge?3:["garage","garages","shed","house"].includes(Gt.kind)?1:N([2,3,3,4]))),w={73:15.8,70:16,68:10.8},P=Gt.height||w[Le]||ue*(ge?4.1:3.4);if(Gt.address==="70"){const lt=new fe(new Zs(9,32,12,0,Math.PI*2,0,Math.PI/2),new $e({color:5662582}));lt.scale.y=.39,lt.position.set(-309,P,24),lt.castShadow=!0,Ot.add(lt)}const H=P/ue,F=h1[Le]??(Gt.color?new oe(Gt.color).getHex():mn[Le]??(Gt.material==="brick"?11565152:[0,12350549,12635088,11322803,15056004,15458252][yt]||N([13943976,14997439,14663829,16116695,13745068,14600350])));Le==="48"&&Xx(Ot,P);const k=new Wr(new Hs(Vt.map(([lt,at])=>new xt(lt,-at))));k.rotateX(-Math.PI/2);const et=new fe(k,new $e({color:Gt.roof||7763832,side:Nn}));et.position.y=P,et.receiveShadow=!0,Ot.add(et);const pt=x.get(Vt.slice(0,3).join())??[];if(wt)for(const lt of pt)Yx(Ot,Ee,lt,P);let St=!!Gt.wing;for(let lt=0;lt<Vt.length;lt++){let at=function(dt,Ht,$t,Me,Ne,Ge){Ee(Wt+(Bt-Wt)*dt,Ht,ie+(se-ie)*dt,Ne,Me,$t,Ge,ve)};const[Wt,ie]=Vt[lt],[Bt,se]=Vt[(lt+1)%Vt.length],ce=Math.hypot(Bt-Wt,se-ie);if(!ce||ce>180)continue;const ve=Math.atan2(Bt-Wt,se-ie);if(at(.5,(P-we)/2,ce+.15,P+we,.32,F),!wt)continue;const Ce=pt.find(dt=>dt.kind!=="food");if(Ce&&["feride","book","mall","station","factory"].includes(Ce.kind)){const dt=Ce.kind==="book",Ht=Ce.kind==="feride",$t=Ce.kind==="factory",Me=dt?15526366:Ht?13938281:$t?10175538:11912390;at(.5,P/2,ce,P,.36,dt?6980242:Ht?1732972:$t?14660499:4285817);const Ne=Math.ceil(ce/(dt?2.45:4));for(let Ge=0;Ge<Ne;Ge++)at((Ge+.5)/Ne,P/2,dt?.6:.14,P,.46,Me);for(let Ge=1;Ge<=ue;Ge++)at(.5,Ge*H-.18,ce+.08,dt?.75:$t?1.1:.28,.45,Me);continue}if(pt.some(dt=>dt.edge===lt)){at(.5,P,ce,.3,.43,ne);for(let dt=1;dt<ue;dt++)for(let Ht=1;Ht<=Math.floor(ce/3);Ht++)at(Ht/(Math.floor(ce/3)+1),H*(dt+.48),1.5,1.8,.4,4216680);continue}if(at(.5,P,ce+.5,.45,.75,ne),at(.5,H-.1,ce+.25,.24,.6,16774105),at(.5,.34,ce+.25,.68,.5,10719619),ce<2.6||t.near({x:(Wt+Bt)/2,z:(ie+se)/2}).d>58)continue;const Be=Math.max(1,Math.round(ce/(ge?3.4:[3,2.7,4.2,3.8,3.2,4.5][yt])));if(yt===2||yt===5)for(let dt=1;dt<ue;dt++)at(.5,dt*H,ce,.38,.45,ne);if(yt===1||yt===4)for(const dt of[0,1])at(dt,P/2,.45,P,.64,ne);if(Le){u1(Le,Wt,ie,Bt,se,P,H,Be,Ee);const dt=16774105;if(at(.5,P-.49,ce+.5,.14,.91,dt),at(.5,H+.15,ce+.4,.12,.87,dt),!St&&ce>6){const Ht={x:(Wt+Bt)/2,z:(ie+se)/2},$t=t.near(Ht),Me=Math.sign(($t.x-Ht.x)*Math.cos(ve)-($t.z-Ht.z)*Math.sin(ve));if($t.name==="Соборна вулиця"&&$t.d<36){const Ne=Le==="24"?"SKY PARK":Le==="48"?"С А В О Й":"СОБОРНА  "+Le;Li(Ot,Ne,Ht.x+Me*.66*Math.cos(ve),Ht.z-Me*.66*Math.sin(ve),H-.68,ve+Me*Math.PI/2,4.4),St=!0}}for(let Ht=0;Ht<=Be;Ht++)at(Ht/Be,P/2,.32,P,.57,dt),at(Ht/Be,P-.82,.57,.45,.79,dt);for(let Ht=1;Ht<H/.45;Ht++)at(.5,Ht*.42,ce,.038,.39,10325624)}for(let dt=0;dt<Be;dt++){const Ht=(dt+.5)/Be;for(let $t=0;$t<ue;$t++){const Me=($t+.52)*H;if(yt){const Ne=!$t&&dt%5===Math.floor(Math.min(Be,5)/2),Ge=yt===2||yt===5,sn=Math.min(ce/Be*.86,Ge?3.5:yt===1?1.27:2.05),_n=yt===4?2.22:Ge?1.88:1.55;if(Ne){at(Ht,1.3,1.68,2.6,.55,ne),at(Ht,1.23,1.33,2.46,.58,3162708),at(Ht,1.55,.95,1.34,.62,7508899),at(Ht,2.72,Ge?3.55:2.3,.19,1.85,ne);continue}if(at(Ht,Me,sn,_n,.45,Ge?ne:16774107),at(Ht,Me,sn-.17,_n-.19,.49,N([4215912,7574693,5730436])),Ge)for(const Te of[-1,1])at(Ht+Te*.15/Be,Me,.07,_n,.51,ne);else at(Ht,Me,.075,_n,.51,16774625);(yt===1||yt===4)&&at(Ht,Me+_n/2+.1,sn+.34,.2,.72,ne),$t&&(yt===3&&dt%2===0||yt===5&&dt%4===2)&&(at(Ht,Me-1.1,sn+.28,.17,1.92,15656919),at(Ht,Me-.69,sn+.22,.78,1.85,yt===3?7508117:ne),at(Ht,Me-.29,sn+.26,.07,1.95,3752530));continue}if(Le&&(at(Ht,Me+.44,1.58,.08,.54,16775658),at(Ht,Me-1.08,1.94,.18,.79,16773080),at(Ht,Me+1.12,1.91,.16,.71,16773080),$t>0&&dt%3===1&&["48","50","75","73","71","69"].includes(Le))){at(Ht,Me-1.24,2.4,.2,2.22,16772825);for(const Ne of[-1,1])for(let Ge=0;Ge<10;Ge++){const sn=Ht+(Ge-4.5)*.24/ce;Ee(Wt+(Bt-Wt)*sn+Ne*Math.cos(ve),Me-.75,ie+(se-ie)*sn-Ne*Math.sin(ve),.04,1,.04,3354937,ve),Ge===0&&Ee(Wt+(Bt-Wt)*Ht+Ne*Math.cos(ve),Me-.25,ie+(se-ie)*Ht-Ne*Math.sin(ve),.08,.09,2.44,3354937,ve)}}at(Ht,Me,$t?1.56:2.55,2.04,.43,16775402),at(Ht,Me,$t?1.32:2.3,1.79,.46,N([4613243,6851745,3691883])),at(Ht,Me,.075,1.82,.48,15196110),!Le&&ce>6&&(at(Ht,Me+.26,$t?1.32:2.3,.075,.49,15196110),at(Ht,Me-.99,$t?1.8:2.6,.12,.66,15130321),$t&&ue>=3&&dt%3===1&&Gt.kind!=="office"?(at(Ht,Me-1.08,2.3,.17,1.94,13420213),at(Ht,Me-.65,2.24,.72,1.85,Gt.material==="brick"?11828329:12305862),at(Ht,Me-.24,2.3,.07,1.92,4279385)):!$t&&dt%3===0&&(at(Ht,1.17,1.26,2.35,.55,2503492),at(Ht,1.45,.94,1.48,.57,5598842),at(Ht,.1,1.9,.2,1.5,9669504))),!Le&&!$t&&dt%3===0&&at(Ht,2.94,2.85,.32,1.94,11487545)}}}for(let lt=qt;lt<Ot.children.length;lt++)Ot.children[lt].position.y+=Ue}for(const{geo:Xt,items:Vt}of D.values()){const Gt=new ks(Xt,Vt[0][1]===16774866?m:b,Vt.length);Vt.forEach(([qt,ze],we)=>{Gt.setMatrixAt(we,qt),Gt.setColorAt(we,new oe(ze))}),Gt.castShadow=Gt.receiveShadow=wt,Gt.computeBoundingSphere(),Ot.add(Gt)}return D.clear(),Ot}s.add(kt(0,0,!0));let Qt=1/0,he=1/0;function ot(){if(Math.hypot(t.x-Qt,t.z-he)<18)return;Qt=t.x,he=t.z,t.localBuildings=[];const Y=new Map,j=Math.floor(t.x/U),J=Math.floor(t.z/U);for(let wt=j-2;wt<=j+2;wt++)for(let Ot=J-2;Ot<=J+2;Ot++){const zt=wt*1e4+Ot,pe=Math.hypot(Math.max(0,Math.abs(t.x-(wt+.5)*U)-U/2),Math.max(0,Math.abs(t.z-(Ot+.5)*U)-U/2)),_e=Jt.get(zt);if(!(pe>(_e?370:335))){if(pe<=250)for(const[,ye]of mt.get(zt)??[])t.localBuildings.push(ye);Y.set(zt,{i:wt,j:Ot,detailed:pe<(_e?.userData.detailed?190:145)})}}for(const[wt,Ot]of Jt)Y.get(wt)?.detailed!==Ot.userData.detailed&&(s.remove(Ot),Ot.traverse(zt=>{if(zt instanceof ks){zt.dispose();return}zt instanceof fe&&(zt.geometry.dispose(),zt.material!==Z&&(zt.material.map?.dispose(),zt.material.dispose()))}),Jt.delete(wt),t.obstacles.chunks.delete(wt));for(const[wt,{i:Ot,j:zt,detailed:pe}]of Y)if(!Jt.has(wt)){const _e=kt(Ot,zt,!1,pe);Jt.set(wt,_e),s.add(_e)}}const _t=new tn;s.add(_t);const vt=new Bd(16772293,0,39,.51,.73,1.25);s.add(vt,vt.target);const Nt=16758272,At=1448740,ae=2110279,Yt=new $e({color:Nt,roughness:.34});function Kt(Y,j,J,wt,Ot,zt,pe,_e=.04){const ye=new fe(wt===2.08?new Ze(wt,Ot,zt,18,8,36):new oc(wt,Ot,zt,2,_e),pe===Nt?Yt:new $e({color:pe,roughness:.34}));if(wt===2.08){const Ue=ye.geometry.attributes.position;for(let Ee=0;Ee<Ue.count;Ee++){const We=new B().fromBufferAttribute(Ue,Ee),on=We.clone().clamp(new B(-.84,-.245,-2.1),new B(.84,.245,2.1));We.sub(on).clampLength(0,.2).add(on),Ue.setXYZ(Ee,We.x,We.y,We.z)}ye.geometry.computeVertexNormals()}return ye.position.set(Y,j,J),ye.castShadow=!0,ye.receiveShadow=!0,_t.add(ye),ye}const de=Kt(0,.68,0,2.08,.89,4.6,Nt,.24);de.material=Yt.clone();const be=Kt(0,1.29,.08,1.86,.86,2.91,ae,.35),O=[];n.localClippingEnabled=!0;const Re=Array.from({length:5},()=>new jn);for(const Y of[de,be])Y.material.clipIntersection=!0,Y.material.clipShadows=!0;Kt(0,.52,.73,1.79,.27,.68,3490131),Kt(0,.92,1.075,1.77,.8,.14,2897218),Kt(0,.37,.56,1.92,.1,1.14,1448740),Kt(0,1.02,.58,.64,1.24,1.07,1910065),Kt(0,.97,.06,1.8,1.2,.09,2437955);function me(Y){if(Y){_t.updateMatrixWorld(),Re[0].normal.set(-Y,0,0),Re[0].constant=.3,Re[1].normal.set(0,0,-1),Re[1].constant=.065,Re[2].normal.set(0,0,1),Re[2].constant=-1.105,Re[3].normal.set(0,-1,0),Re[3].constant=.39,Re[4].normal.set(0,1,0),Re[4].constant=-1.62;for(const j of Re)j.applyMatrix4(_t.matrixWorld)}for(const j of[de,be])!!j.material.clippingPlanes!=!!Y&&(j.material.clippingPlanes=Y?Re:null,j.material.needsUpdate=!0);for(const j of O)j.visible=j.position.z<.065||Math.sign(j.position.x)!==Y}Kt(0,1.69,.06,1.72,.15,2.41,Nt,.12),Kt(0,1.84,.06,.96,.29,.45,At),Kt(0,.42,2.26,1.96,.19,.16,At),Kt(0,.9,2.28,1.93,.26,.08,At);for(const Y of[-1,1]){Kt(Y*.69,.92,2.32,.5,.18,.08,16720664).material.emissive.setHex(15668480),Kt(Y*1.07,1.27,-.88,.34,.19,.27,Nt),Kt(Y*.925,1.34,.04,.06,.65,.14,At);for(const j of[-1,1])Kt(Y*1,.4,j*1.44,.26,.8,.85,At,.12),Kt(Y*.822,1.38,j*1.21+.08,.14,.69,.19,Nt).rotation.x=-j*.32;for(let j=0;j<15;j++)O.push(Kt(Y*1.04,.9+j%2*.119,(j-7)*.12,.025,.12,.12,At,.001))}function De(Y,j,J,wt,Ot,zt){const pe=document.createElement("canvas");pe.width=256,pe.height=72;const _e=pe.getContext("2d");_e.fillStyle=zt,_e.fillRect(0,0,256,72),_e.fillStyle="#11151c",_e.font="900 62px Arial",_e.textAlign="center",_e.fillText(Ot,128,59,244);const ye=new vi(pe);ye.colorSpace=Ke;const Ue=new fe(new Yn(J,wt),new hn({map:ye}));Ue.position.set(0,Y,j),_t.add(Ue)}De(1.85,.29,.91,.26,"TAXI","#ffcf22"),De(.67,2.31,1.14,.23,"АВ 6767 АВ","#ffffff");const Ct=_t.children.flatMap(Y=>!(Y instanceof fe)||Y.position.y>1.6||Y.position.y===.4?[]:[{mesh:Y,original:Y.geometry.attributes.position.clone()}]);let ke=0;function te(){const Y=t.crash.dents.reduce((j,J)=>j+J.depth,0);if(Y!==ke){ke=Y;for(const{mesh:j,original:J}of Ct){const wt=j.geometry.attributes.position,Ot=new Float32Array(wt.count*3);for(let zt=0;zt<wt.count;zt++){const pe=J.getX(zt),_e=J.getY(zt),ye=J.getZ(zt),Ue=pe+j.position.x,Ee=ye+j.position.z,We=_e+j.position.y;let on=0,fn=0,mn=0;for(const Vt of t.crash.dents){const Gt=(Ue-Vt.x)**2+(Ee-Vt.z)**2+1.6*(We-.78)**2,qt=Vt.depth*Math.exp(-Gt*1.35);Vt.side?on-=Math.sign(Vt.x)*qt:fn-=Math.sign(Vt.z)*qt,mn+=qt}const Xt=Math.sin(23*Ue+17*Ee+9*We);wt.setXYZ(zt,pe+Math.max(-.55,Math.min(.55,on)),_e+Math.min(.5,mn)*(.1+Xt*.16),ye+Math.max(-.6,Math.min(.6,fn))),Ot.fill(Math.max(.12,1-mn*(1.55+Xt)),zt*3,zt*3+3)}wt.needsUpdate=!0,j.geometry.setAttribute("color",new An(Ot,3)),j.material.vertexColors=!0,j.material.needsUpdate=!0,j.geometry.computeVertexNormals()}}}const ee=document.createElement("canvas");ee.width=256,ee.height=128;const R=ee.getContext("2d");R.fillStyle="#132531",R.beginPath(),R.roundRect(4,4,248,120,34),R.fill(),R.strokeStyle=R.fillStyle="#67efbf",R.lineWidth=7,R.stroke(),R.textAlign="center",R.font="900 84px Arial",R.fillText("СТО",128,94);const T=new vi(ee);T.colorSpace=Ke;const V=new Mh({map:T,transparent:!0}),ft=new qs(5.5,6,56),ct=new hn({color:6811583}),Rt=[];for(const Y of t.garages){const j=z(Y.x,Y.z),J=new Xf(V);J.scale.set(4,2,1),J.position.set(Y.x,j+6.6,Y.z);const wt=new fe(ft,ct);wt.rotation.x=-Math.PI/2,wt.position.set(Y.x,j+.16,Y.z),Rt.push(J),s.add(J,wt)}const bt=new tn;s.add(bt);const Q=new hn({color:16765469});for(const Y of[-1,1]){const j=new fe(new Ze(.14,.02,9),Q);j.position.x=1.13*Y,bt.add(j);const J=new fe(new Ze(2.4,.02,.14),Q);J.position.z=4.5*Y,bt.add(J)}const nt=new fe(new Ze(2.2,.01,8.9),new hn({color:16764185,transparent:!0,opacity:.2}));bt.add(nt);const Pt=s1(s,_t,t,z),Ft=new fe(new qs(3.5,4,48),new hn({color:16765469}));Ft.rotation.x=-Math.PI/2,s.add(Ft);const L=document.getElementById("marker"),K=new B;let ut=0,Mt=t.yaw,Lt=0,It=0;const jt=n.domElement;let ht;return jt.onpointerdown=Y=>{ht=Y,jt.setPointerCapture(Y.pointerId)},jt.onpointermove=Y=>{ht?.pointerId===Y.pointerId&&(Lt=(Y.clientX-ht.clientX)*4/innerWidth,It=Rc.clamp((Y.clientY-ht.clientY)*1.6/innerHeight,-.48,.9))},jt.onlostpointercapture=()=>{ht=void 0,Lt=0,It=0},(Y,j)=>{X.uniforms.time.value+=Y,g(Y);for(const yt of Jt.values())yt.userData.tick?.(t.clock);const J=Rc.smoothstep(Math.cos((t.clock/3600-12.5)*Math.PI/12),-.31,.14),wt=4*J*(1-J);c.copy(l).lerp(o,J).lerp(h,wt*.52),p.color.copy(u).lerp(f,J).lerp(h,wt*.46),d.intensity=.34+1.42*J,d.color.setHex(9547503).lerp(f,J),M.intensity=.08+2.17*J,M.color.setHex(16772304).lerp(h,wt),X.uniforms.day.value=J,m.emissiveIntensity=(1-J)*3;const Ot=[];if(J<1)for(const yt of Jt.values())for(const ne of yt.userData.lamps??[])Math.abs(ne.x-t.x)<55&&Math.abs(ne.z-t.z)<55&&Ot.push(ne);Ot.sort((yt,ne)=>(yt.x-t.x)**2+(yt.z-t.z)**2-(ne.x-t.x)**2-(ne.z-t.z)**2),v.forEach((yt,ne)=>{yt.visible=J<1;const ue=Ot[ne];ue&&yt.position.copy(ue),yt.intensity=ue?(1-J)*32*Math.max(0,1-Math.hypot(ue.x-t.x,ue.z-t.z)/55):0}),ot(),W(Y),te(),Mt+=(t.yaw-Mt)*(1-Math.exp(-Y*7));const{x:zt,z:pe,yaw:_e,destination:ye}=t;for(const yt of Rt){const ne=Zt(yt.position,t),ue=Math.max(1.6,Math.min(4,ne*.16));yt.scale.set(ue,ue/2,1),yt.visible=ne>8}const Ue=z(zt,pe),Ee=Math.sin(_e),We=-Math.cos(_e),on=Math.atan((z(zt+Ee*2,pe+We*2)-z(zt-Ee*2,pe-We*2))/4),fn=Math.atan((z(zt-We,pe+Ee)-z(zt+We,pe-Ee))/2);_t.position.set(zt,Ue+.045,pe),_t.rotation.set(on,-_e,fn,"YXZ"),vt.visible=J<1,vt.intensity=(1-J)*72,vt.position.set(zt+Math.sin(_e)*2.5,Ue+1,pe-Math.cos(_e)*2.5),vt.target.position.set(zt+Math.sin(_e)*15,Ue-1+Math.sin(on)*15,pe-Math.cos(_e)*15),M.position.set(zt-48,Ue+84,pe+36),M.target.position.set(zt,Ue,pe);const mn=r.aspect<.86,Xt=Pt(Y);de.material.color.setHex(t.paint.color("taxi",Nt)),me(t.transfer&&_t.getObjectByName("rear-door")?.visible?t.transfer.side:0);let Vt=Xt*.48;for(;Math.abs(Vt)>.02;){const yt=Mt-Vt;if(![3,5,6,7,9].some(ne=>t.blocked(zt-Math.sin(yt)*ne,pe+Math.cos(yt)*ne)))break;Vt*=.65}const Gt=Mt-Vt,qt=t.cameraMode===3&&!t.transfer;_t.visible=!qt,Yt.color.setHex(t.paint.color("taxi",Nt)),a(qt,t.speed,t.steer,t.paint.color("taxi",Nt)),ut+=(Math.min(1,Math.abs(t.speed)/26)*2.5-ut)*(1-Math.exp(-Y*3));const ze=mn?12:9;let we=(t.transfer?ze:[6.6,9,14,9][t.cameraMode]+(mn?3:0)+ut)-Math.abs(Xt)*(mn?2.8:3.1);for(let yt=3;yt<=we;yt+=1){const ne=zt-Math.sin(Gt)*yt,ue=pe+Math.cos(Gt)*yt;let w=!1;for(const P of t.obstacles.chunks.values())if(P.at(ne,ue).some(H=>H.radius>.25&&Math.hypot(H.x-ne,H.z-ue)<2.3)){w=!0;break}if(w||e.vehicles.some(P=>P.line&&gi({x:zt-Math.sin(Gt)*yt,z:pe+Math.cos(Gt)*yt,half:.5,side:.55,yaw:Gt},P))||t.blocked(zt-Math.sin(Gt)*yt,pe+Math.cos(Gt)*yt)&&!t.water(zt-Math.sin(Gt)*yt,pe+Math.cos(Gt)*yt)){we=Math.max(2,yt-1);break}}r.position.set(zt-Math.sin(Gt)*we,4.7+z(zt-Math.sin(Gt)*we,pe+Math.cos(Gt)*we),pe+Math.cos(Gt)*we),r.rotation.set((mn?-.21:-.245)+It+on-Math.atan2(3.8,we)+Math.atan2(3.8,mn?12:9),-Gt+Lt,0,"YXZ"),qt&&(r.position.set(zt-.32*Math.cos(_e)+.22*Ee,Ue+1.48,pe-.32*Math.sin(_e)+.22*We),r.rotation.set(on-.07+It,-_e+Lt,fn,"YXZ")),Ft.visible=!t.transfer&&!t.detour&&(!!t.waypoint||t.phase!=="idle"),Ft.position.set(ye.x,z(ye.x,ye.z)+.13,ye.z),Ft.rotation.set(-Math.PI/2-Math.atan((z(ye.x,ye.z+2)-z(ye.x,ye.z-2))/4),0,Math.atan((z(ye.x+2,ye.z)-z(ye.x-2,ye.z))/4),"ZXY");const Le=ye.curb;if(bt.visible=Ft.visible&&!!Le,Le){Ft.visible=!1,bt.position.copy(Ft.position);const{ux:yt,uz:ne}=Le,ue=(w,P)=>Math.atan((z(ye.x+w,ye.z+P)-z(ye.x-w,ye.z-P))/2);bt.rotation.set(ue(yt,ne),-Math.atan2(yt,-ne),ue(-ne,yt),"YXZ"),Q.color.setHex(t.inBay?6811583:16765469)}n.render(s,r);const ge=j.find(yt=>Zt(yt,t)>14)??ye;K.set(ge.x,z(ge.x,ge.z)+4.6,ge.z).project(r),L.hidden=!!t.transfer||!Ft.visible&&!bt.visible&&!t.detour||K.z>1||(t.detour?t.detour===t.garage||t.detour===t.kiosk:t.ready),L.style.left=(K.x+1)*50+"%",L.style.top=(1-K.y)*50+"%"}}const Ol="vinnytsia-taxi.fps";function d1(i){const t=document.createElement("div");t.id="perf",document.body.append(t);let e=location.search.includes("fps");try{e||=localStorage.getItem(Ol)==="1"}catch{}t.hidden=!e;let n=0,s=0,r=0,a=0;const c={fps:0,worstMs:0,calls:0,triangles:0};return document.addEventListener("visibilitychange",()=>{n=s=r=a=0,c.fps=0}),{stats:c,toggle(){t.hidden=!t.hidden;try{localStorage.setItem(Ol,t.hidden?"0":"1")}catch{}},frame(o){if(n&&(a=Math.max(a,o-n)),n=o,s||=o,r++,o-s<500)return;const{calls:l,triangles:h}=i();Object.assign(c,{fps:Math.round(r*1e3/(o-s)),worstMs:Math.round(a),calls:l,triangles:h}),s=o,r=0,a=0,t.hidden||(t.textContent=`${c.fps} FPS · макс ${c.worstMs} мс · ${l} викликів · ${Math.round(h/1e3)}k трикутників`)}}}const p1="https://api-production-c9871c0d.up.railway.app/api/events",ws=i=>Math.round(i*100)/100;function m1(i,t,e){const n=[],s=[],r=o=>{s.push(o.slice(0,500)),s.length>20&&s.shift()};window.addEventListener("error",o=>r(`${o.message} ${o.filename}:${o.lineno}`)),window.addEventListener("unhandledrejection",o=>r(String(o.reason)));let a=0,c="";return{sample(o){o<a||(a=o+1e3/sa.traceHz,n.push({t:Math.round(o),x:ws(i.x),z:ws(i.z),yaw:ws(i.yaw),speed:ws(i.speed),drift:ws(i.crash.drift),phase:i.phase,keys:[...t].join(" "),fps:e.fps,worstMs:e.worstMs}),n.length>sa.traceSeconds*sa.traceHz&&n.shift())},capture(o){const l=document.createElement("canvas");l.width=640,l.height=Math.round(640*o.height/o.width)||1,l.getContext("2d")?.drawImage(o,0,0,640,l.height),c=l.toDataURL("image/jpeg",.6)},async send(o){const l=JSON.stringify({note:o.slice(0,1e3),at:new Date().toISOString(),build:import.meta.url.split("/").pop(),agent:navigator.userAgent,screen:[innerWidth,innerHeight,devicePixelRatio],save:Ga(i),trace:n,errors:s,shot:c});try{const f=await fetch(p1.replace(/events$/,"reports"),{method:"POST",body:l});if(f.ok)return`Репорт №${(await f.json()).id} надіслано`}catch{}const h=document.createElement("a");return h.href=URL.createObjectURL(new Blob([l],{type:"application/json"})),h.download=`taxi-bug-${Date.now()}.json`,h.click(),setTimeout(()=>URL.revokeObjectURL(h.href),1e3),"Сервер недоступний, репорт збережено у файл"}}}function g1(i,t){const e=document.querySelector("#volume");if(!e)throw Error("Missing volume");const n="vinnytsia-taxi.volume";try{e.value=localStorage.getItem(n)??"55"}catch{}const s=new Audio("./engine.mp3"),r=new Audio("./street.mp3");for(const o of[s,r])o.loop=!0,o.volume=0,o.preservesPitch=!1;let a=!1;const c=()=>{a||!e.valueAsNumber||(a=!0,Promise.all([s.play(),r.play()]).catch(()=>{a=!1}))};return window.addEventListener("keydown",c),window.addEventListener("pointerdown",c),e.oninput=()=>{try{localStorage.setItem(n,e.value)}catch{}c()},document.addEventListener("visibilitychange",()=>{document.hidden&&(s.volume=r.volume=0)}),(o,l)=>{if(!a)return;const h=o?e.valueAsNumber/100:0;if(!h){s.volume=r.volume=0;return}const f=Math.min(1,Math.abs(i.speed)/26),u=1+1.65*f+Math.abs(l)*.28;Math.abs(s.playbackRate-u)>.015&&(s.playbackRate+=(u-s.playbackRate)*.16),s.volume=h*(.5+.26*f+.2*Math.abs(l));let d=0;for(const p of t.vehicles){const x=(p.x-i.x)**2+(p.z-i.z)**2;x<1600&&(d+=Math.min(1,p.speed/10)*90/(90+x))}r.volume=h*(i.cameraMode===3?.65:1)*(.36+.16*f+Math.min(.46,d*.25))}}const x1="https://api-production-c9871c0d.up.railway.app/api/events";function _1(i,t){const e=crypto.randomUUID(),n=(o,l)=>fetch(x1,{method:"POST",keepalive:!0,body:JSON.stringify({event:o,session:e,...l})}).catch(()=>{});n("session_start");let s=i.trips,r=[],a=0,c=!1;setInterval(()=>{if(!c&&!document.hidden&&t.fps&&(r.push(t.fps),a=Math.max(a,t.worstMs),r.length===60)){c=!0;const o=Math.round(r.reduce((l,h)=>l+h)/r.length);n("perf",{fps:o,worstMs:a})}i.trips===s+1&&n("order_done",{fare:i.fare}),s=i.trips},1e3)}const Tn=500,Uo={min:.032,max:1.6},v1=()=>({x:-500,z:250,scale:Uo.min}),Fo=(i,t,e)=>({x:i.x+(t-Tn/2)/i.scale,z:i.z+(e-Tn/2)/i.scale});function M1(i,t,e,n){const s=Math.min(Uo.max,Math.max(Uo.min,i.scale*n)),r=Fo(i,t,e);return{scale:s,x:r.x-(t-Tn/2)/s,z:r.z-(e-Tn/2)/s}}function S1(i,t,e){const n=s=>Math.min(9e3,Math.max(-9e3,s));return{scale:i.scale,x:n(i.x-t/i.scale),z:n(i.z-e/i.scale)}}function y1(i,t,e,n){const s=document.getElementById("map"),r=s.querySelector("canvas"),a=document.getElementById("mapTip"),c=document.getElementById("mapClear"),o={view:v1(),street:""},l=new Map;let h=0,f=!1;const u=()=>{f||(f=!0,requestAnimationFrame(()=>{f=!1,c.hidden=!i.waypoint,t()}))},d=m=>{const v=r.getBoundingClientRect();return{x:(m.clientX-v.left)*Tn/v.width,y:(m.clientY-v.top)*Tn/v.height}},p=(m,v,M)=>{o.view=M1(o.view,m,v,M),u()};function x(m){const v=d(m),M=Fo(o.view,v.x,v.y),S=i.near(M),y=S.d*o.view.scale<9?S.name:"";a.hidden=!y,a.textContent=y;const _=s.getBoundingClientRect();a.style.left=`${m.clientX-_.left}px`,a.style.top=`${m.clientY-_.top}px`,y!==o.street&&(o.street=y,u())}r.addEventListener("wheel",m=>{if(!s.classList.contains("big"))return;m.preventDefault();const v=d(m);p(v.x,v.y,Math.exp(-m.deltaY*(m.deltaMode===1?16:1)*.0015))},{passive:!1}),r.onpointerdown=m=>{!s.classList.contains("big")||m.button||(r.setPointerCapture(m.pointerId),l.size||(h=0),l.set(m.pointerId,d(m)))},r.onpointermove=m=>{if(!s.classList.contains("big"))return;const v=l.get(m.pointerId);if(!v)return x(m);const M=d(m),S=[...l].find(([E])=>E!==m.pointerId)?.[1];if(S){const E=Math.hypot(v.x-S.x,v.y-S.y),y=Math.hypot(M.x-S.x,M.y-S.y);E>0&&p((M.x+S.x)/2,(M.y+S.y)/2,y/E),h+=100}else o.view=S1(o.view,M.x-v.x,M.y-v.y),h+=Math.hypot(M.x-v.x,M.y-v.y),h>5&&(a.hidden=!0),u();l.set(m.pointerId,M)},r.onpointerup=m=>{if(!l.delete(m.pointerId)||l.size||h>5)return;const v=d(m),M=Fo(o.view,v.x,v.y),{x:S,z:E,scale:y}=o.view,_=n.find(({bay:b,dx:C,dz:A,half:N})=>Math.abs(v.x-Tn/2-(b.x-S)*y-C)<=N+.5&&Math.abs(v.y-Tn/2-(b.z-E)*y-A)<=8.5);_?i.detour=_.bay:i.detour||i.setWaypoint(M),x(m),u()},r.onpointercancel=m=>l.delete(m.pointerId),r.onpointerleave=()=>{a.hidden=!0,o.street="",u()};const g=(m,v)=>{document.getElementById(m).onclick=M=>{M.stopPropagation(),v()}};return g("mapIn",()=>p(Tn/2,Tn/2,1.6)),g("mapOut",()=>p(Tn/2,Tn/2,1/1.6)),g("mapCar",()=>{o.view={x:i.x,z:i.z,scale:Math.max(o.view.scale,.35)},u()}),g("mapClear",()=>{i.waypoint=void 0,u()}),g("mapClose",e),{state:o,reset(){a.hidden=!0,o.street="",l.clear(),c.hidden=!i.waypoint}}}const Tt=i=>document.getElementById(i);ql({icons:{Wrench:Eu,Wallet:bu,Users:yu,Pause:Mu,MapPin:vu,Radio:Su,X:wu}});async function b1(){const i=await(await fetch("./map.json")).json();i.transit=await(await fetch("./routes.json")).json(),i.heights=(await(await fetch("./terrain.json")).json()).samples;const t=new mc(i).randomStart();if(!i.transit)throw Error("Missing routes");const e=new fu(t,i.transit);new URLSearchParams(location.search).has("e2e")&&Object.assign(window,{taxi:{g:t,traffic:e}});const n=Jh(t),s=g1(t,e),r=f1(i,t,e),a=document.querySelector("#map canvas").getContext("2d"),c=document.querySelector("dialog"),o=new Set,l=new cu;let h=!1,f=[],u=0,d=0,p=0;function x(){const $=Tt("nearby");$.hidden=h||!!t.transfer||!(t.garage||t.kiosk),$.textContent=(t.parked?"B · ":"Зупиніться · ")+(t.kiosk?"Преса · Скіни":"СТО · Покращення");const U=t.garage;if(t.detour&&(!t.damage||t.detour.name==="Преса")){Tt("service").hidden=!1,Tt("serviceTitle").textContent=(t.detour.name==="Преса"?"Преса":"СТО")+" · "+Math.round(mi(f))+" м",Tt("serviceInfo").textContent="Скасувати маршрут",Tt("serviceKey").hidden=!1,Tt("serviceKey").textContent="F";return}const q=t.repairCost,gt=performance.now()<p&&!q,st=t.cash>=q;Tt("service").hidden=!q&&!gt,Tt("serviceTitle").textContent=gt?"Авто відремонтовано":U?t.parked?st?"Ремонт за "+q+" ₴":"Бракує "+(q-t.cash)+" ₴":"Зупиніться на СТО":t.detour?"СТО · "+Math.round(mi(f))+" м":"До СТО · "+q+" ₴",Tt("serviceInfo").textContent=gt?"Кузов 100%":U&&st?"Повне відновлення":t.detour?"Скасувати маршрут до СТО":U?"Потрібно "+q+" ₴":"Прокласти маршрут",Tt("serviceKey").textContent=U&&st?"T":"F",Tt("serviceKey").hidden=gt||!!(U&&!st&&!t.detour)}function g($){t.transfer||h||c.open||!t.damage&&!t.detour||($?t.repair()&&(p=performance.now()+2400,D()):t.toggleGarage(),S(!0))}Tt("service").onclick=()=>g(!!t.damage&&t.detour?.name!=="Преса"&&!!t.garage&&(t.cash>=t.repairCost||!t.detour));const m=[],v=[];for(const $ of[...t.garages,...t.kiosks]){const U=($.x+500)*.032,q=($.z-250)*.032,gt=t.kiosks.includes($)?7:14;for(let st=0;st<500;st++){const rt=U+Math.sqrt(st)*3*Math.sin(st*2.4),Et=q+Math.sqrt(st)*3*Math.cos(st*2.4);if(!v.some(Jt=>Math.abs(Jt.x-rt)<Jt.half+gt+1&&Math.abs(Jt.z-Et)<17)){v.push({x:rt,z:Et,half:gt}),m.push({bay:$,dx:rt-U,dz:Et-q,half:gt});break}}}function M(){a.resetTransform(),a.scale(a.canvas.width/500,a.canvas.width/500),a.fillStyle="#212c38",a.fillRect(0,0,500,500),a.translate(250,250);const $=_.state.view,U=h?$.scale:1.12;h||a.rotate(-t.yaw),a.scale(U,U),a.translate(h?-$.x:-t.x,h?-$.z:-t.z),a.lineCap="round",a.lineJoin="round";function q(st,rt){a.strokeStyle=st,a.lineWidth=rt/U,a.stroke()}a.beginPath();for(const st of i.banks){a.moveTo(...st[0]);for(const rt of st)a.lineTo(...rt)}if(a.fillStyle="#256183",a.fill("evenodd"),!h){a.fillStyle="#354352",a.beginPath();for(const st of t.localBuildings)if(!(Math.abs(st[0][0]-t.x)>280||Math.abs(st[0][1]-t.z)>280)){a.moveTo(...st[0]);for(let rt=1;rt<st.length;rt++)a.lineTo(...st[rt]);a.closePath()}a.fill()}if(!h){a.beginPath();for(const[st,rt]of t.yardIndex.cells){const Et=Math.round(st/1e4),Jt=st-Et*1e4;if(!(Math.abs(Et*100-t.x)>340||Math.abs(Jt*100-t.z)>340))for(const[kt,Qt]of rt)a.moveTo(...kt),a.lineTo(...Qt)}q("#415263",4)}const gt=h?t.roads:t.index.at(t.x,t.z).map(st=>t.roads[st]);a.beginPath();for(const[st,rt,,Et]of gt)a.moveTo(st.x,st.z),a.lineTo(rt.x,rt.z),h||(q("#536272",Math.max(8,Et*U)),a.beginPath());if(h){q("#536272",Math.max(.95,9*U));const st=_.state.street;if(st&&st!=="Проїзд"){a.beginPath();for(const[rt,Et,Jt]of t.roads)Jt===st&&(a.moveTo(rt.x,rt.z),a.lineTo(Et.x,Et.z));q("#f4f7ff",Math.max(2,9*U))}}else{a.beginPath();for(const[st,rt,,,,,Et]of gt){if(!Et)continue;const Jt=Math.hypot(rt.x-st.x,rt.z-st.z);if(Jt<17)continue;const kt=(st.x+rt.x)/2,Qt=(st.z+rt.z)/2,he=(rt.x-st.x)/Jt,ot=(rt.z-st.z)/Jt;a.moveTo(kt-he*4-ot*3,Qt-ot*4+he*3),a.lineTo(kt+he*3,Qt+ot*3),a.lineTo(kt-he*4+ot*3,Qt-ot*4-he*3)}q("#b2bfd2",2.4)}if(t.phase!=="idle"||t.detour||t.waypoint){a.beginPath(),a.moveTo(t.x,t.z);for(const st of f)a.lineTo(st.x,st.z);q(t.detour?"#67efbf":t.waypoint?"#4de1ff":"#ffd32b",h?4:10),a.beginPath(),a.arc(t.destination.x,t.destination.z,(h?6:15)/U,0,7),a.fillStyle="#ffcc19",a.fill(),q("#fff",h?2:5)}for(const st of e.vehicles)st.line&&(a.beginPath(),a.arc(st.x,st.z,(h?1.8:6)/U,0,Math.PI*2),a.fillStyle=st.line.kind==="tram"?"#75cbff":st.line.kind==="bus"?"#96df69":"#ff9b40",a.fill());if(h){a.save(),a.scale(1/U,1/U),a.font="bold 11px Arial",a.textAlign="center",a.lineWidth=3,a.strokeStyle="#141b29",a.fillStyle="#fffcf3";for(const[st,,,rt,Et]of Oo)a.strokeText(st,rt*U,Et*U),a.fillText(st,rt*U,Et*U);a.restore()}for(const st of m){const{bay:rt}=st,Et=t.kiosks.includes(rt);if(a.save(),a.translate(rt.x,rt.z),h){const kt=st.dx/U,Qt=st.dz/U;a.beginPath(),a.moveTo(0,0),a.lineTo(kt,Qt),q(Et?"#ffb352":"#67efbf",1),a.translate(kt,Qt)}h||a.rotate(t.yaw);const Jt=(h?1:2.2)/U;a.scale(Jt,Jt),a.beginPath(),a.roundRect(Et?-7:-14,-8,Et?14:28,16,5),a.fillStyle=Et?"#ffb352":"#67efbf",a.fill(),a.lineWidth=1.6,a.strokeStyle="#102a2b",a.stroke(),a.fillStyle="#102a2b",a.font="900 10px Arial",a.textAlign="center",a.fillText(Et?"П":"СТО",0,3.5),a.restore()}a.translate(t.x,t.z),a.rotate(t.yaw),a.scale((h?.29:1)/U,(h?.29:1)/U),a.beginPath(),a.moveTo(0,-29),a.lineTo(21,22),a.lineTo(0,14),a.lineTo(-21,22),a.closePath(),a.fillStyle="#439dff",a.fill(),q("#fff",(h?4:6)*U)}function S($=!1){Tt("clock").textContent=t.timeLabel;const U=performance.now();t.reachWaypoint(),f=l.update(t,U,$),Tt("reroute").hidden=U>=l.notice,x(),Tt("marker").classList.toggle("service",!!t.detour),Tt("damage").hidden=!t.damage,Tt("damage").textContent="Кузов "+(100-t.damage)+"%";const q=t.near(t);if(Tt("street").textContent=q.d>q.width/2+2?"Поза дорогою · R":q.name,q.oneWay&&q.d<=q.width/2+1){const kt=(q.b.x-q.a.x)*Math.sin(t.yaw)-(q.b.z-q.a.z)*Math.cos(t.yaw);Tt("street").textContent+=kt*(t.speed<0?-1:1)<0?" · Зустрічний рух":" · Одностороння"}Tt("cash").textContent=t.cash+" ₴",Tt("trips").textContent=String(t.trips),Tt("km").textContent=String(Math.round(Math.hypot(t.speed*Math.sin(t.yaw)+t.crash.x,-t.speed*Math.cos(t.yaw)+t.crash.z)*3.6)),Tt("meters").textContent=Math.round(mi(f))+" м",Tt("status").textContent={offer:"Нове замовлення",pickup:"До пасажира",ride:"До місця призначення",idle:t.paid?"Поїздку завершено":"Шукаємо замовлення…"}[t.phase],Tt("price").textContent=t.phase==="idle"&&!t.paid?"":(t.phase==="idle"?"+":"")+(t.fare+t.bonus)+" ₴";const gt=t.phase==="pickup"||t.phase==="ride";Tt("bonus").hidden=!t.bonus&&!t.availableBonus;const st=t.bonus?"Бонус +"+t.bonus+" ₴":"",rt=gt&&t.availableBonus?"Ще +"+t.availableBonus+" ₴ за "+Math.ceil(t.seconds)+" с":"";Tt("bonus").textContent=[st,rt].filter(Boolean).join(" · "),Tt("origin").textContent=t.from.name;const Et=ka(t.to);Tt("dest").textContent=Et?Et+" · "+t.to.name:t.to.name,t.phase==="ride"&&!t.detour&&Math.hypot(t.x-t.to.x,t.z-t.to.z)<35&&(Tt("status").textContent="До узбіччя"),t.phase==="pickup"&&!t.detour&&Math.hypot(t.x-t.from.x,t.z-t.from.z)<25&&(Tt("status").textContent="До узбіччя"),t.transfer&&(Tt("status").textContent=t.phase==="pickup"?"Пасажир сідає":"Пасажир виходить"),Tt("stops").hidden=Tt("buttons").hidden=t.phase==="idle",Tt("skip").hidden=t.phase!=="offer";const Jt=Tt("accept");if(Jt.disabled=t.phase!=="offer"&&!t.ready,Tt("buttons").hidden=t.phase==="idle"||!!t.transfer,Jt.replaceChildren(Jt.disabled?t.detour?"Замовлення активне":!t.inBay&&Math.hypot(t.x-t.target.x,t.z-t.target.z)<12?"У жовту зону":mi(f)<10?"Зупиніться":Tt("meters").textContent??"":t.phase==="offer"?"Прийняти":t.phase==="pickup"?"Забрати":"Висадити"),!Jt.disabled){const kt=document.createElement("kbd");kt.textContent="E",Jt.append(kt)}M()}function E($=!1){$&&t.phase!=="offer"||(t.waypoint=void 0,t.action($),D(),S())}Tt("accept").onclick=()=>E(),Tt("skip").onclick=()=>E(!0);function y(){h=!h,Tt("map").classList.toggle("big",h),a.canvas.width=a.canvas.height=h?1e3:500,_.reset(),o.clear(),S(),M()}const _=y1(t,()=>S(),y,m);Tt("map").onclick=()=>{h||y()},Tt("map").onkeydown=$=>{!h&&$.key==="Enter"&&y()};const b=Tt("viewMode");function C($){t.cameraMode=b.selectedIndex=$;try{localStorage.setItem("vinnytsia-taxi.camera",String($))}catch{}}try{const $=Number(localStorage.getItem("vinnytsia-taxi.camera")??1);[0,1,2,3].includes($)&&C($)}catch{}b.onchange=()=>C(b.selectedIndex);let A=!1;const N=Tt("loadGame");function I(){try{const $=localStorage.getItem(oa);if(N.disabled=!$,!$)return Tt("saveInfo").textContent="Автозбереження кожні 15 с на цьому пристрої",!1;const U=JSON.parse($);return Tt("saveInfo").textContent=new Date(U.saved).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})+" · "+U.cash+" ₴ · Рейсів "+U.trips,!0}catch{return Tt("saveInfo").textContent="Збереження недоступне",!1}}function D(){if(!A)try{localStorage.setItem(oa,JSON.stringify(Ga(t))),I()}catch{Tt("saveInfo").textContent="Не вдалося записати гру в браузері"}}function z(){Tt("shop").hidden=!1,A=!1,Tt("cheats").hidden=!1,Tt("menuTitle").textContent="Пауза",N.textContent="Завантажити";for(const $ of["saveGame","recover","resume"])Tt($).hidden=!1;c.close()}function W($){return ou(t,$)?(e.syncService(!0),e.vehicles=e.vehicles.filter(U=>!gi(t,U)),p=0,o.clear(),S(!0),z(),!0):(Tt("saveInfo").textContent="Збереження пошкоджене або несумісне",!1)}Tt("saveGame").onclick=D,Tt("cheats").onsubmit=$=>{$.preventDefault();const U=Tt("code");if(A)return;const q=t.cheat(U.value);Tt("result").textContent=q?U.value.trim().toUpperCase()==="DEV"?t.dev?"DEV увімкнено":"DEV вимкнено":"Таксі відремонтовано · 100%":"Невідомий чіткод",q&&(Tt("jump").hidden=!t.dev,n.show(),U.value="",S(!0),D())},N.onclick=()=>{try{W(localStorage.getItem(oa)??"")}catch{Tt("saveInfo").textContent="Збереження недоступне"}},Tt("newGame").onclick=()=>{confirm("Почати нову гру? Поточна зміна та її збереження будуть замінені.")&&W(JSON.stringify(Ga(new mc(i).randomStart())))&&D()},window.setInterval(()=>{!c.open&&!h&&D()},Cs.autosaveMs),window.addEventListener("pagehide",()=>{D()}),document.addEventListener("visibilitychange",()=>{document.hidden&&!c.open&&D()}),c.oncancel=$=>{A&&$.preventDefault()};const Z=jh(t,()=>{S(!0),D()});function G(){const $=Tt("parts");$.replaceChildren(),["Макс. швидкість","Розгін","Гальма"].forEach((U,q)=>{const gt=document.createElement("button");gt.disabled=t.upgrades[q]||t.cash<qe.upgradeCost[q],gt.textContent=U+" +"+Math.round(100*qe.upgradeFactor[q])+"% · "+(t.upgrades[q]?"Встановлено":qe.upgradeCost[q]+" ₴"),gt.onclick=()=>{t.upgrade(q)&&(G(),D(),S(!0))},$.append(gt)})}Tt("jump").onclick=()=>{!t.dev||t.transfer||(t.randomStart(!0),e.vehicles=e.vehicles.filter($=>!gi(t,$)),S(!0),z(),D())},Tt("nearby").onclick=()=>{if(!t.parked||h||c.open||t.transfer||!(t.garage||t.kiosk))return;Tt("pause").click();const $=Tt(t.kiosk?"shop":"upgrade");$.open=!0,$.scrollIntoView({block:"nearest"})},Tt("pause").onclick=()=>{Tt("shop").hidden=!t.parked||!t.kiosk||!!t.transfer,Tt("upgrade").hidden=!t.parked||!t.garage||!!t.transfer,Tt("jump").hidden=!t.dev||!!t.transfer,G(),n.show(),r(0,f),mt.capture(Yr.canvas),Z(),Tt("result").textContent="",Tt("bugResult").textContent="",I(),o.clear(),c.showModal()},Tt("resume").onclick=z;function tt(){if(t.transfer)return;const $=t.near(t);t.speed=0,t.crash.reset();const U=Math.atan2($.b.x-$.a.x,$.a.z-$.b.z);for(let q=0;q<=30;q++){const gt=(q%2?-1:1)*Math.ceil(q/2)*3,st=t.near({x:$.x+Math.sin(U)*gt,z:$.z-Math.cos(U)*gt}),{x:rt,z:Et}=st,Jt=t.path({x:rt,z:Et},t.destination).slice(1).find(Qt=>Math.hypot(Qt.x-rt,Qt.z-Et)>3)??st.b,kt={x:rt,z:Et,yaw:Math.atan2(Jt.x-rt,Et-Jt.z)};if(!t.obstacles.hit({...kt,half:t.half,side:t.side})){Object.assign(t,kt);break}}S(!0)}Tt("recover").onclick=()=>{tt(),c.close()},window.onblur=()=>o.clear(),window.onkeydown=$=>{if(c.open)return;const U=$.code;if(U==="Space"&&$.preventDefault(),!$.repeat){if(U==="KeyM"||h&&U==="Escape")return y();if(!h){if(U==="Escape")return I(),$.preventDefault(),Tt("pause").click();if(U==="Backquote")return it.toggle();if(U==="KeyC"&&C((t.cameraMode+1)%4),U==="KeyE"&&E(),U==="KeyX"&&t.phase==="offer"&&E(!0),U==="KeyR"&&tt(),U==="KeyB")return Tt("nearby").click();U==="KeyF"&&g(!1),U==="KeyT"&&g(!0),o.add(U)}}},window.onkeyup=$=>o.delete($.code);for(const $ of document.querySelectorAll("nav button")){const U=$.dataset.code??"";$.onpointerdown=q=>{$.setPointerCapture(q.pointerId),o.add(U)},$.onlostpointercapture=()=>o.delete(U)}const X=($,U)=>Number(o.has($)||o.has(U));document.addEventListener("visibilitychange",()=>{u=performance.now()});const it=d1(Yr.info),mt=m1(t,o,it.stats);_1(t,it.stats),Tt("fpsToggle").onclick=()=>it.toggle(),Tt("bug").onsubmit=async $=>{$.preventDefault();const U=Tt("bugText"),q=Tt("bugSend");q.disabled=!0,Tt("bugResult").textContent="Надсилаю…",Tt("bugResult").textContent=await mt.send(U.value),q.disabled=!1,U.value=""};function Dt($){it.frame($);const U=u?Math.max(0,($-u)/1e3):0,q=Math.min(Cs.maxFrameSeconds,U);if(u=$,s(!c.open&&!h&&!document.hidden,X("KeyW","ArrowUp")-X("KeyS","ArrowDown")),!c.open&&!h&&!document.hidden){t.tickClock(U);const gt=t.transfer;t.step(q,X("KeyW","ArrowUp")-X("KeyS","ArrowDown"),X("KeyD","ArrowRight")-X("KeyA","ArrowLeft"),o.has("Space")),gt&&!t.transfer&&(n.paid(),D(),S(!0)),$>d&&(S(),d=$+Cs.hudIntervalMs),r(q,f),mt.sample($)}requestAnimationFrame(Dt)}if(S(),Dt(performance.now()),Tt("loading").hidden=!0,I()){A=!0,Tt("shop").hidden=!0,Tt("cheats").hidden=!0,Tt("menuTitle").textContent="Вінниця · Таксі",N.textContent="Продовжити";for(const $ of["saveGame","recover","resume"])Tt($).hidden=!0;c.showModal()}}b1().catch(i=>{Tt("loading").textContent=/webgl/i.test(String(i))?"Перевірте підтримку WebGL 2 та оновіть сторінку.":"Не вдалося завантажити місто. Оновіть сторінку. "+(i instanceof Error?i.message:""),console.error(i)});
