(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Co=[["Вишенька",-4160,655,-4400,1300],["Центр",-96,159,-200,-650],["Замостя",1796,-936,2500,-1150],["Вокзал",2810,-638,3700,-370],["Старе місто",1142,1493,1300,1500],["П’ятничани",-580,-1742,-1450,-2200],["Поділля",-1839,1653,-1900,1690],["Академічний",-3505,3146,-3505,3146],["Сабарів",-1377,4072,-1377,4072],["Тяжилів",4990,-1758,4990,-1758],["Корея",-1974,-1147,-2400,-920],["Пирогово",-5615,1903,-5615,2120],["Малі хутори",3490,2322,3800,2530],["Барський",-5760,-258,-5760,-400],["Київська",346,-2379,600,-3080],["Електромережа",-2869,2311,-2650,2340]];function Na(i){let t=1250,e="";for(const[n,s,r]of Co){const a=Math.hypot(i.x-s,i.z-r);a<t&&(t=a,e=n)}return e}const En={maxSpeed:26,speedLossAtFullDamage:17,acceleration:10,accelerationLossAtFullDamage:6,counterAcceleration:22,settleRate:16,brake:32,coast:6,steering:1.95,steeringLossAtFullDamage:.85},Ci={road:1,cobblestone:.86,unpaved:.58,yard:.7,roadside:.64,offroad:.38},hn={baseFare:45,farePerMeter:.16,pickupBonus:.1,rideBonus:.15,bonusSeconds:12,bonusMetersPerSecond:10,repairPerDamagePoint:2,farDistrictChance:.25,paintPrices:[0,80,130,180,230,300]},ys={gameSecondsPerRealSecond:15,maxFrameSeconds:.08,hudIntervalMs:90,autosaveMs:15e3,maxPixelRatio:1.6},Qr={traceSeconds:30,traceHz:5};class Gh{items=[];get size(){return this.items.length}push(t,e){const n=this.items;let s=n.length;for(;s;){const r=s-1>>1;if(n[r][0]<=t)break;n[s]=n[r],s=r}n[s]=[t,e]}pop(){const t=this.items,e=t[0][1],n=t.pop();let s=0;for(;t.length;){let r=2*s+1;if(r>=t.length||(r+1<t.length&&t[r+1][0]<t[r][0]&&r++,t[r][0]>=n[0]))break;t[s]=t[r],s=r}return t.length&&(t[s]=n),e}}const Rc=-26.5;function Cc(i){const t=new Map;for(const e of i)for(let n=1;n<e.length;n++){const s=e[n-1],r=e[n];for(let a=Math.floor(Math.min(s[1],r[1])/20);a<=Math.floor(Math.max(s[1],r[1])/20);a++)t.has(a)||t.set(a,[]),t.get(a)?.push([s,r])}return(e,n)=>{let s=!1;for(const[[r,a],[l,o]]of t.get(Math.floor(n/20))??[])a>n!=o>n&&e<r+(n-a)*(l-r)/(o-a)&&(s=!s);return s}}function Hh(i,t,e,n){for(const s of i){const[r,a]=s[0],[l,o]=s[s.length-1],c=((t-r)*(l-r)+(e-a)*(o-a))/((l-r)**2+(o-a)**2);if(c<-.25||c>1.25)continue;const h=Math.abs((t-r)*(o-a)-(e-a)*(l-r))/Math.hypot(l-r,o-a),d=Math.max(0,Math.min(1,(18-h)/5,(c+.25)*4,(1.25-c)*4));if(d>0)return n+(-20-n)*d}return n}const Pc={taxi:"Таксі",car:"Легковики",tram:"Трамваї",trolleybus:"Тролейбуси",bus:"Автобуси"},Mr=[{name:"Заводський",cost:hn.paintPrices[0],color:0},{name:"М’ята",cost:hn.paintPrices[1],color:2537880},{name:"Вишня",cost:hn.paintPrices[2],color:11805509},{name:"Лагуна",cost:hn.paintPrices[3],color:1207245},{name:"Аметист",cost:hn.paintPrices[4],color:8736974},{name:"Графіт",cost:hn.paintPrices[5],color:3159875}];class Xr{owned=[];selected={taxi:0,car:0,tram:0,trolleybus:0,bus:0};color(t,e){return Mr[this.selected[t]].color||e}price(t,e){return this.owned.includes(t+e)?0:Mr[e].cost}equip(t,e,n){const s=this.price(e,n);return t.cash<s?!1:(t.cash-=s,s&&this.owned.push(e+n),this.selected[e]=n,!0)}static load(t){const e=new Xr;if(!t||!Array.isArray(t.owned))return e;for(const n of Object.keys(Pc))for(let s=1;s<Mr.length;s++)t.owned.includes(n+s)&&(e.owned.push(n+s),t.selected?.[n]===s&&(e.selected[n]=s));return e}}function Vh(i,t){const e=document.querySelector("#category"),n=document.querySelector("#paints");if(!e||!n)throw Error("Shop unavailable");for(const[r,a]of Object.entries(Pc))e.add(new Option(a,r));const s=()=>{const r=e.value;n.replaceChildren();const a=document.createElement("small");a.textContent="Баланс · "+i.cash+" ₴",n.append(a),Mr.forEach(({name:l,color:o},c)=>{const h=i.paint.price(r,c),d=i.paint.selected[r]===c,u=document.createElement("button"),f=document.createElement("i");f.style.background=c?"#"+o.toString(16).padStart(6,"0"):"linear-gradient(120deg,#ffcc19 50%, #206ac0 50%)";const p=document.createElement("b");p.textContent=d?"Обрано":h?"Купити · "+h+" ₴":"Одягнути",u.disabled=d||h>i.cash,u.classList.toggle("selected",d),u.append(f,l,p),u.onclick=()=>{i.paint.equip(i,r,c)&&(t(),s())},n.append(u)})};return e.onchange=s,s}const Wh=2.48;function Xh(i,t){const e=+(Wh*(t?1:1.5)).toFixed(2);return Number.isFinite(i)?Math.max(i,e):e}const qh=(i,t,e=100)=>Math.floor(i/e)*1e4+Math.floor(t/e);class li{cells=new Map;add(t,e,n,s=e,r=n,a=0){for(let l=Math.floor((Math.min(e,s)-a)/100);l<=Math.floor((Math.max(e,s)+a)/100);l++)for(let o=Math.floor((Math.min(n,r)-a)/100);o<=Math.floor((Math.max(n,r)+a)/100);o++){const c=l*1e4+o;this.cells.has(c)||this.cells.set(c,[]),this.cells.get(c)?.push(t)}}at(t,e){return this.cells.get(qh(t,e))??[]}}function Yh(i,t,e){let n=!1;for(let s=0;s<i.length;s++){const[r,a]=i[s],[l,o]=i[(s+1)%i.length],c=l-r,h=o-a;a>e!=o>e&&t<r+c*(e-a)/h&&(n=!n);const d=Math.max(0,Math.min(1,((t-r)*c+(e-a)*h)/(c*c+h*h||1)));if((t-r-d*c)**2+(e-a-d*h)**2<1.38**2)return!0}return n}function Zh(i){const t=Cc(i.banks??[]),e=new li;for(const[,n]of i.buildings){const s=n.map(a=>a[0]),r=n.map(a=>a[1]);e.add(n,Math.min(...s),Math.min(...r),Math.max(...s),Math.max(...r),2)}return(n,s)=>{if(n<-8e3||n>7e3||s<-6e3||s>6500||e.at(n,s).some(r=>Yh(r,n,s)))return!0;if(i.banks?.length&&s>=-5757&&s<4926)return t(n,s);for(const r of i.water)for(let a=1;a<r.length;a++){const[l,o]=r[a-1],[c,h]=r[a];if(Math.abs(s-o)>Math.abs(h-o)+65||Math.abs(n-l)>Math.abs(c-l)+65)continue;const d=Math.max(0,Math.min(1,((n-l)*(c-l)+(s-o)*(h-o))/((c-l)**2+(h-o)**2||1)));if((l+(c-l)*d-n)**2+(o+(h-o)*d-s)**2<64**2)return!0}return!1}}function jr(i,t){const e=new li;for(const n of i)for(let s=1;s<n.length;s++){const r=n[s-1],a=n[s];e.add([r,a],...r,...a,t)}return e}function ta(i,t,e){let n=1/0;for(const[[s,r],[a,l]]of i.at(t,e)){const o=a-s,c=l-r,h=Math.max(0,Math.min(1,((t-s)*o+(e-r)*c)/(o*o+c*c||1)));n=Math.min(n,(t-s-h*o)**2+(e-r-h*c)**2)}return Math.sqrt(n)}function Si(i,t){const e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>(i.half+t.half+1)**2)return;let s=1/0,r=0,a=0;const l=Math.cos(i.yaw),o=Math.sin(i.yaw),c=Math.cos(t.yaw),h=Math.sin(t.yaw),d=Math.abs(l*c+o*h),u=Math.abs(o*c-l*h);function f(p,_,m){const g=e*p+n*_,v=m-Math.abs(g);return v<=0?!1:(v<s&&(s=v,r=g<0?-p:p,a=g<0?-_:_),!0)}if(f(l,o,i.side+t.side*d+t.half*u)&&f(-o,l,i.half+t.half*d+t.side*u)&&f(c,h,t.side+i.side*d+i.half*u)&&f(-h,c,t.half+i.half*d+i.side*u))return{x:r,z:a,depth:s}}function Jh(i,t){const e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>(i.half+1)**2)return;const s=Math.cos(i.yaw),r=Math.sin(i.yaw);let a=e*s+n*r,l=n*s-e*r;a-=Math.max(-i.side,Math.min(i.side,a)),l-=Math.max(-i.half,Math.min(i.half,l));const o=Math.hypot(a,l);if(!(o>=t.radius))return o?{x:(a*s-l*r)/o,z:(a*r+l*s)/o,depth:t.radius-o}:{x:0,z:0,depth:t.radius}}class Lc extends li{insert(t,e,n){this.add({x:t,z:e,radius:n},t,e,t,e,4)}}class Kh{fixed=new Lc;chunks=new Map;vehicles=()=>[];hit(t,e){for(const n of this.vehicles()){if(n===e)continue;const s=Si(t,n);if(s)return{...s,other:n}}for(const n of[this.fixed,...this.chunks.values()])for(const s of n.at(t.x,t.z)){const r=Jh(t,s);if(r)return{...r,other:s}}}}class Dc{x=0;z=0;spin=0;dents=[];mass=1;reset(){this.x=this.z=this.spin=0}get drift(){return Math.hypot(this.x,this.z)+3*Math.abs(this.spin)}decay(t){const e=Math.exp(-3.8*t);this.x*=e,this.z*=e,this.spin*=e,this.drift<.06&&this.reset()}}function rl(i,t){return((i.speed??0)*Math.sin(i.yaw)+(i.crash?.x??0))*t.x+(-(i.speed??0)*Math.cos(i.yaw)+(i.crash?.z??0))*t.z}function al(i,t,e,n,s){const r=i.crash;if(!r)return;const a=Math.cos(i.yaw),l=Math.sin(i.yaw),o=e.x*a+e.z*l,c=e.z*a-e.x*l,h=Math.abs(o)>Math.abs(c),d=(m,g)=>Math.max(-g,Math.min(m,g)),u=h?-Math.sign(o)*i.side:d((t.x-i.x)*a+(t.z-i.z)*l,i.side*.85),f=h?d((t.z-i.z)*a-(t.x-i.x)*l,i.half*.85):-Math.sign(c)*i.half,p=n/r.mass;r.x+=p*e.x,r.z+=p*e.z,r.spin=d(r.spin+(u*c-f*o)*p*.085,2.4);const _=Math.min(.52,(s-2.5)*.026);if(_>0){const m=r.dents.find(g=>g.side===h&&Math.hypot(g.x-u,g.z-f)<.7);m?m.depth=Math.min(.56,m.depth+_):r.dents.length<16&&r.dents.push({x:u,z:f,side:h,depth:_})}}function Po(i,t,e){const n="yaw"in t,s=(n?rl(t,e):0)-rl(i,e);if(s<2)return;const r=i.crash?.mass??1,a=n&&t.crash?1/t.crash.mass:0,l=1.28*s/(1/r+a);al(i,t,e,l*.28,s),n&&a&&al(t,i,{x:-e.x,z:-e.z},l,s)}const Gt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);class Sr{curb;links=[];incoming=[];x;z;name;constructor(t,e,n){this.x=t,this.z=e,this.name=n}}function Es(i){return i.slice(1).reduce((t,e,n)=>t+Gt(e,i[n]),0)}class ol{x=-372;z=42;yaw=1.816;crash=new Dc;half=2.36;side=1.06;obstacles=new Kh;speed=0;trips=0;cash=0;localBuildings=[];garages=[];detour;get destination(){return this.detour??this.target}get damage(){return Math.min(100,Math.ceil(this.crash.dents.reduce((t,e)=>t+e.depth,0)*44))}get repairCost(){return this.damage*hn.repairPerDamagePoint}get garage(){return this.garages.find(t=>Gt(this,t)<=12)}get parked(){return Math.abs(this.speed)<.25&&this.crash.drift<.15}toggleGarage(){if(this.detour){this.detour=void 0;return}this.damage&&(this.detour=this.garages.reduce((t,e)=>Gt(this,t)<Gt(this,e)?t:e))}repair(){const t=this.repairCost;return!this.garage||!this.parked||!t||this.cash<t?!1:(this.cash-=t,this.fixCar(),!0)}clock=8*3600;paint=new Xr;tickClock(t){this.clock=(this.clock+t*ys.gameSecondsPerRealSecond)%86400}get timeLabel(){return[Math.floor(this.clock/3600),Math.floor(this.clock/60)%60].map(t=>String(t).padStart(2,"0")).join(":")}cheat(t){return t.trim().toUpperCase()!=="FIX"?!1:(this.fixCar(),!0)}fixCar(){this.crash.dents.length=0,this.crash.reset(),this.speed=0,this.detour=void 0}fare=0;paid=!1;bonus=0;seconds=0;get availableBonus(){return this.seconds>0?Math.round(this.fare*(this.phase==="pickup"?hn.pickupBonus:hn.rideBonus)):0}startClock(){this.seconds=Math.ceil(hn.bonusSeconds+Es(this.path(this,this.target))/hn.bonusMetersPerSecond)}phase="offer";timer=0;from;to;roads=[];stops=[];index=new li;blocked;candidates=[];railIndex;yardIndex;crossings;rails(t,e){return ta(this.railIndex,t,e)}yard(t,e){return ta(this.yardIndex,t,e)}cameraMode=1;steer=0;water;bridges;onBridge(t,e){return ta(this.bridges,t,e)<.1}mapTracks;constructor(t){this.mapTracks=t.tracks,this.water=Cc(t.banks??[]),this.bridges=jr(t.bridges??[],20),this.railIndex=jr(t.tracks,8),this.yardIndex=jr(t.yards??[],4),this.crossings=t.transit?[...t.transit.crossings,...t.transit.signals]:[],this.blocked=Zh(t);const e=new Map;function n(o,c){const h=String(o);return e.has(h)||e.set(h,new Sr(...o,c)),e.get(h)}for(const[o,c,h,d,u,f,p,_]of t.roads){const m=n(o,h),g=n(c,h);m.links.push(g),g.incoming.push(m),p||(g.links.push(m),m.incoming.push(g)),this.roads.push([m,g,h,Xh(d,p),u,f,p,_])}const s=this.near(this).a,r=new Set([s]);for(const o of r)for(const c of[...o.links,...o.incoming])r.add(c);const a=new Set([s]),l=new Set([s]);for(const o of a)for(const c of o.links)a.add(c);for(const o of l)for(const c of o.incoming)l.add(c);this.roads=this.roads.filter(([o])=>r.has(o)),this.roads.forEach(([o,c],h)=>{this.index.add(h,o.x,o.z,c.x,c.z,260)}),this.stops=[...a].filter(o=>l.has(o)&&o.name!=="Проїзд"),this.candidates=this.roads.filter(([o,c,h,d])=>h!=="Проїзд"&&!h.includes("міст")&&!this.onBridge((o.x+c.x)/2,(o.z+c.z)/2)&&d>=5&&Gt(o,c)>=38&&l.has(o)&&a.has(o)&&l.has(c)&&a.has(c)),this.garages=[[-177,90],[-1729,846],[-4681,808],[2568,-609],[1501,1997],[213,-2402],[4271,456],[-3592,-2695],[2175,-1647],[-5900,1150],[-3500,1350],[-2700,-700],[-950,-1550],[-4800,-850],[-1100,2700],[350,3550],[3250,2100],[900,-4100],[3900,-2250],[5500,-850],[1200,-620]].map(([o,c])=>{const h={x:o,z:c};return this.stops.reduce((d,u)=>Gt(d,h)<Gt(u,h)?d:u)}),this.from=this.pickupAt(this,!0),this.to=s,this.offer(!0)}randomStart(){const t=Math.floor(Math.random()*this.candidates.length);for(let e=0;e<this.candidates.length;e++){const n=this.candidates[(e+t)%this.candidates.length];if(Gt(n[0],n[1])<92||n[3]<5.5)continue;const s=this.makeBay(n,!n[6]&&Math.random()<.5);if(!s?.curb)continue;const{ux:r,uz:a}=s.curb,l=s.x-r*34,o=s.z-a*34;if(![0,5,12,20,28,34].some(c=>{const h={x:l+c*r,z:o+c*a};return this.near(h).a!==n[0]||this.blocked(h.x,h.z)||this.rails(h.x,h.z)<2.9}))return this.x=l,this.z=o,this.yaw=Math.atan2(r,-a),this.from=s,this.offer(!0),this}return this}clearance(t,e){let n=1/0;for(const s of this.index.at(t,e)){const[r,a,,l]=this.roads[s],o=a.x-r.x,c=a.z-r.z,h=Math.max(0,Math.min(1,((t-r.x)*o+(e-r.z)*c)/(o*o+c*c)));n=Math.min(n,Math.sqrt((t-r.x-o*h)**2+(e-r.z-c*h)**2)-l/2)}return n}get grip(){const t=this.near(this);return t.d<=t.width/2||this.clearance(this.x,this.z)<=0?["sand","ground","dirt","unpaved","gravel"].includes(t.surface)?Ci.unpaved:["cobblestone","sett","paving_stones"].includes(t.surface)?Ci.cobblestone:Ci.road:this.yard(this.x,this.z)<2?Ci.yard:t.d<=t.width/2+2.8?Ci.roadside:Ci.offroad}near(t,e){const n=e===void 0?0:Math.sin(e),s=e===void 0?0:-Math.cos(e);let r=1/0,a=0,l=0,o=0;const c=this.index.at(t.x,t.z);for(const v of c.length?c:this.roads.keys()){const[M,y]=this.roads[v],T=y.x-M.x,E=y.z-M.z,x=Math.min(1,Math.max(0,((t.x-M.x)*T+(t.z-M.z)*E)/(T*T+E*E))),S=M.x+x*T,P=M.z+x*E,C=(S-t.x)**2+(P-t.z)**2+(e===void 0?0:4*(n*E-s*T)**2/(T*T+E*E));(C<r||Math.abs(C-r)<1e-4&&this.roads[a][2]==="Проїзд"&&this.roads[v][2]!=="Проїзд")&&(r=C,a=v,l=S,o=P)}const[h,d,u,f,p,_,m,g]=this.roads[a];return{a:h,b:d,name:u,width:f,source:p,surface:_,oneWay:m,lanes:g,x:l,z:o,d:e===void 0?Math.sqrt(r):Math.hypot(l-t.x,o-t.z)}}path(t,e){if(e.curb){const{start:f,end:p,ux:_,uz:m}=e.curb,g=this.near(t),v=(e.x-t.x)*_+(e.z-t.z)*m;return Gt(t,e)<8||(g.a===f&&g.b===p||g.b===f&&g.a===p)&&v>=0?[t,e]:[...this.path(t,f),e]}const n=this.near(t),{a:s,b:r,oneWay:a}=n,l=a&&Gt(n,s)>.05?[r]:[s,r],o=new Map(l.map(f=>[f,Gt(n,f)])),c=new Gh,h=new Map,d=(f,p)=>c.push(p+Gt(f,e),[f,p]);for(const f of l)d(f,o.get(f));for(;c.size;){const[f,p]=c.pop();if(!(p>o.get(f))){if(f===e)break;for(const _ of f.links){const m=p+Gt(f,_);m<(o.get(_)??1/0)&&(o.set(_,m),h.set(_,f),d(_,m))}}}const u=[];for(let f=e;f;f=h.get(f))u.unshift(f);return n.d>.2?[t,{x:n.x,z:n.z},...u]:[t,...u]}offer(t=!1){this.paid=!1;const e=s=>s[Math.floor(Math.random()*s.length)];t||(this.from=this.pickupAt(this));const n=!t&&Math.random()<hn.farDistrictChance?e(Co.filter(([,s,r])=>Math.hypot(s-this.from.x,r-this.from.z)>1200)):void 0;this.to=this.dropoff(this.from,n?.[0]),this.fare=hn.baseFare+Math.round(Es(this.path(this.from,this.to))*hn.farePerMeter),this.bonus=0,this.seconds=0,this.phase="offer"}makeBay([t,e,n,s],r){const a=r?e:t,l=r?t:e,o=Gt(t,e),c=(l.x-a.x)/o,h=(l.z-a.z)/o,d=s/2-1.25,u=(t.x+e.x)/2-h*d,f=(t.z+e.z)/2+c*d,p=new Sr(u,f,n);if(!(this.blocked(u-h*2.7,f+c*2.7)||this.clearance(u-h*2.7,f+c*2.7)<.6||this.crossings.some(([_,m])=>(u-_)**2+(f-m)**2<144))&&![-5,0,5].some(_=>{const m={x:u+_*c,z:f+_*h},g=this.near(m);return g.a!==t||g.b!==e||this.rails(m.x,m.z)<2.9||this.yard(m.x,m.z)<3||this.blocked(m.x,m.z)}))return p.curb={start:a,end:l,ux:c,uz:h,offset:d},p}pickupAt(t,e=!1){const n=this.candidates.filter(([r,a,l])=>{const o=Math.hypot((r.x+a.x)/2-t.x,(r.z+a.z)/2-t.z);return e?l==="Соборна вулиця"&&r.x>t.x&&o<160:o>=55&&o<550});e&&n.sort((r,a)=>Gt(r[0],t)-Gt(a[0],t));const s=e?0:Math.floor(Math.random()*n.length);for(let r=0;r<n.length;r++){const a=n[(r+s)%n.length],l=!a[6]&&Gt(a[1],t)<Gt(a[0],t),o=this.makeBay(a,l);if(o&&(!this.from||Gt(o,this.from)>10))return o}return this.dropoff(new Sr(t.x,t.z,""))}dropoff(t,e,n=!1){const s=this.candidates.filter(([a,l,o])=>{const c={x:(a.x+l.x)/2,z:(a.z+l.z)/2};return o!==t.name&&Gt(t,c)>200&&(e?Na(c)===e:n||Gt(t,c)<800)}),r=Math.floor(Math.random()*s.length);for(let a=0;a<s.length;a++){const[l,o,c,h,,,d]=s[(r+a)%s.length],u=!d&&Gt(o,t)<Gt(l,t);for(const f of d?[!1]:[u,!u]){const p=this.makeBay([l,o,c,h],f);if(p&&Gt(p,t)>180&&(!e||Na(p)===e))return p}}if(e)return this.dropoff(t);if(!n)return this.dropoff(t,void 0,!0);throw Error("No suitable curb")}transfer;get inBay(){const t=this.target.curb;if(!t)return Gt(this,this.target)<10;const e=this.x-this.target.x,n=this.z-this.target.z;return Math.abs(e*t.ux+n*t.uz)<=4.5&&Math.abs(e*t.uz-n*t.ux)<=1.1}get target(){return this.phase==="ride"?this.to:this.from}get ready(){return!this.transfer&&this.inBay&&this.parked}action(t=!1){if(!this.transfer){if(this.phase==="offer")this.paid=!1,this.phase=t?"idle":"pickup",this.timer=3,t||this.startClock();else if(this.phase!=="idle"&&this.ready){const e=this.target.curb;if(!e)return;const n=e.ux*Math.sin(this.yaw)-e.uz*Math.cos(this.yaw)>=0?1:-1,s=this.target.x-e.uz*2.7,r=this.target.z+e.ux*2.7,a=this.x+n*1.6*Math.cos(this.yaw)-.93*Math.sin(this.yaw),l=this.z+n*1.6*Math.sin(this.yaw)+.93*Math.cos(this.yaw),o=Math.max(.65,Math.hypot(s-a,r-l)/1.85);this.transfer={elapsed:0,walk:o,side:n},this.speed=0,this.crash.reset()}}}finishTransfer(){this.transfer=void 0,this.bonus+=this.availableBonus,this.phase==="pickup"?(this.phase="ride",this.startClock()):(this.cash+=this.fare+this.bonus,this.paid=!0,this.seconds=0,this.trips++,this.phase="idle",this.timer=4)}step(t,e,n,s){if(this.steer=n,this.transfer){this.transfer.elapsed+=t,this.transfer.elapsed>=this.transfer.walk+1.6&&this.finishTransfer();return}this.seconds=Math.max(0,this.seconds-t),this.phase==="idle"&&(this.timer-=t,this.timer<=0&&this.offer());const r=this.damage/100,a=this.grip,l=En.maxSpeed-En.speedLossAtFullDamage*r,o=l*a,c=(En.acceleration-En.accelerationLossAtFullDamage*r)*a,h=this.speed;if(this.speed=s||!e?Math.sign(h)*Math.max(0,Math.abs(h)-t*(s?En.brake:En.coast)):Math.max(Math.min(-9*a,h+t*En.settleRate),Math.min(Math.min(l,Math.max(o,h-t*En.settleRate)),h+e*t*(e*h<0?En.counterAcceleration:c))),!this.speed&&!this.crash.drift)return;const d=n*(En.steering-En.steeringLossAtFullDamage*r)*Math.max(-1,Math.min(1,this.speed/4)),u=Math.max(1,Math.ceil(t*(this.crash.drift+Math.abs(this.speed)+3*Math.abs(d))/.12));for(let f=0;f<u&&(this.speed||this.crash.drift);f++)this.move(t/u,d+this.crash.spin),this.crash.decay(t/u)}move(t,e){const{x:n,z:s,half:r,side:a}=this,l={x:n,z:s,half:r,side:a,yaw:this.yaw+e*t};e&&this.obstacles.hit(l)&&(l.yaw=this.yaw),this.yaw=l.yaw;const o=this.speed*t;let c=Math.sin(this.yaw)*o+this.crash.x*t,h=-Math.cos(this.yaw)*o+this.crash.z*t;const d=(f,p)=>{if(l.x=f,l.z=p,this.obstacles.hit(l))return!1;const _=this.near(l);return _.d<_.width/2-1||!this.blocked(f,p)};l.x=n+c,l.z=s+h;const u=this.obstacles.hit(l);if(u){const f=Math.min(0,c*u.x+h*u.z),p=Math.abs(f)/(Math.hypot(c,h)||1),_=Math.min(0,this.crash.x*u.x+this.crash.z*u.z);Po(this,u.other,u),this.crash.x-=_*u.x,this.crash.z-=_*u.z,c-=f*u.x,h-=f*u.z,this.speed=p>.86?0:this.speed*(1-p*p),d(n+c,s+h)?(this.x+=c,this.z+=h):this.speed=0;return}d(n+c,s+h)?(this.x+=c,this.z+=h):(d(n+c,s)?this.x+=c:d(n,s+h)&&(this.z+=h),this.speed*=.42)}}const ea="vinnytsia-taxi.shift.v1";function Pi(i){return{x:i.x,z:i.z}}function Ua(i){const{x:t,z:e,yaw:n,trips:s,cash:r,fare:a,phase:l,bonus:o,seconds:c,timer:h,from:d,to:u}=i,f=u.curb;if(!f)throw Error("Missing drop-off");return{version:1,paid:i.paid,paint:i.paint,clock:i.clock,saved:Date.now(),x:t,z:e,yaw:n,trips:s,cash:r,fare:a,phase:l,bonus:o,seconds:c,timer:h,from:{...Pi(d),start:d.curb&&Pi(d.curb.start),end:d.curb&&Pi(d.curb.end)},to:{...Pi(u),name:u.name,start:Pi(f.start),end:Pi(f.end)},garage:i.detour?i.garages.indexOf(i.detour):-1,dents:i.crash.dents.map(p=>({...p}))}}function $h(i,t){try{const e=JSON.parse(t),{x:n,z:s,yaw:r,trips:a,cash:l,fare:o,phase:c,bonus:h,seconds:d,timer:u,from:f,to:p,garage:_,dents:m}=e,g=e.clock===void 0?28800:e.clock;if(!Number.isFinite(g)||g<0||g>=86400||e.version!==1||![n,s,r,a,l,o,h,d,u,p.x,p.z,e.saved].every(Number.isFinite)||n<-8e3||n>7e3||s<-6e3||s>6500||![l,a,o,h].every(D=>Number.isSafeInteger(D)&&D>=0)||!["offer","pickup","ride","idle"].includes(c)||!Array.isArray(m)||m.length>16||m.some(D=>![D.x,D.z,D.depth].every(Number.isFinite)||D.depth<0||D.depth>.56||typeof D.side!="boolean")||!Number.isInteger(_)||_<-1||_>=i.garages.length)return!1;const v=(D,I)=>D.x===I.x&&D.z===I.z;let M;if(f.start&&f.end){const D=f.start,I=f.end,V=i.candidates.find(([Z,tt,,,,,L])=>v(Z,D)&&v(tt,I)||!L&&v(tt,D)&&v(Z,I));if(!V||(M=i.makeBay(V,v(V[1],D)),!M||!Number.isFinite(f.x)||!Number.isFinite(f.z)||Math.hypot(M.x-f.x,M.z-f.z)>6))return!1}else i.stops.some(D=>v(D,f))&&(M=i.pickupAt(f));const y=i.candidates.find(([D,I,V,,,,Z])=>V===p.name&&(v(D,p.start)&&v(I,p.end)||!Z&&v(I,p.start)&&v(D,p.end)));if(!M||!y)return!1;const[T,E]=v(y[0],p.start)?[y[0],y[1]]:[y[1],y[0]],x=Math.hypot(E.x-T.x,E.z-T.z),S=(E.x-T.x)/x,P=(E.z-T.z)/x,C=y[3]/2-1.25,F=new Sr((T.x+E.x)/2-P*C,(T.z+E.z)/2+S*C,p.name);return Math.hypot(F.x-p.x,F.z-p.z)>6?!1:(F.curb={start:T,end:E,ux:S,uz:P,offset:C},Object.assign(i,{paid:c==="idle"&&e.paid===!0&&a>0,paint:Xr.load(e.paint),clock:g,x:n,z:s,yaw:r,trips:a,cash:l,fare:o,phase:c,bonus:h,seconds:d,timer:u,from:M,to:F,detour:i.garages[_],speed:0,transfer:void 0}),i.crash.reset(),i.crash.dents=m,!0)}catch{return!1}}class Qh{route=[];target;edge;next=0;notice=0;update(t,e,n=!1){if(!t.detour&&t.phase==="idle")return this.target=void 0,this.route=[],this.notice=0,this.route;const{a:s,b:r,x:a,z:l,d:o}=t.near(t),c=this.target!==t.destination;if(!c&&!n&&e<this.next)return this.route;const h=this.edge?.includes(s)&&this.edge.includes(r),d=this.route.some((u,f)=>u===s&&this.route[f+1]===r||u===r&&this.route[f+1]===s);if(!c&&!n&&!h&&!d&&Gt(t,t.destination)>10&&(this.notice=e+2200),(c||n)&&(this.notice=0),!h||c||n)this.route=t.path(t,t.destination),this.edge=[s,r];else{const u=this.route.filter(p=>"links"in p),f=this.route[0];Gt(f,t)>12||e>=this.recheck?(this.route=t.path(t,t.destination),this.recheck=e+1600):this.route=o>.2?[{x:t.x,z:t.z},{x:a,z:l},...u]:[{x:t.x,z:t.z},...u]}return this.target=t.destination,this.next=e+450,this.route}recheck=0}function Ic(i){const t=i.near({x:-895,z:-541});return i.path({x:-384.8,z:-433.5},t.b).map(({x:e,z:n})=>[e,n])}function ll(i,t,e){const n=new Map;function s([h,d]){const u=h+","+d;let f=n.get(u);return f||(f={x:h,z:d,incoming:[],cost:1/0},n.set(u,f)),f}function r(h,d){let u=s(h[0]);for(const f of h.slice(1)){const p=s(f);if(u===p)continue;const _=Gt(u,p);p.incoming.push([u,_]),u.incoming.push([p,_*d]),u=p}}const a=Ic(i);if(e)for(const h of i.mapTracks)r(h,8);else r(a,6);for(const h of t.routes)h.kind===(e?"tram":"trolleybus")&&r(h.path,6);const l=e?{x:-2500,z:70}:s(a.at(-1)),o=[...n.values()].reduce((h,d)=>Gt(h,l)<Gt(d,l)?h:d),c=[o];o.cost=0;for(const h of c)for(const[d,u]of h.incoming)d.cost>h.cost+u&&(d.cost=h.cost+u,d.next=h,c.push(d));return h=>{let d=n.get(h.x+","+h.z);const u=[];if(!d||!Number.isFinite(d.cost))return u;for(;d;)u.push(d),d=d.next;return u}}function jh(i){return["5","10"].includes(i)?18:["1","6","6а","6a"].includes(i.toLowerCase())?90:48}function Nc(i,t,e){return i.oneWay&&i.lanes>1?i.width*(.5-((e?0:t%i.lanes)+.5)/i.lanes):i.width<=4.2?0:i.width/2-(e?1.52:1.28)}function Fa(i,t){const e=t*(i.width/2+.63),n=t*1.9;return{x:i.x+Math.cos(i.yaw)*e-Math.sin(i.yaw)*n,z:i.z+Math.sin(i.yaw)*e+Math.cos(i.yaw)*n}}const Lo=(i,t)=>(i+t.offset)%32,tu=i=>i<16?"green":i<19?"yellow":"red";function eu(i,t){const e=Lo(t,i),n=(Math.min(1,Math.max(0,(e-20)/10))-.5)*(i.width+2),s=Math.floor((t+i.offset)/32)%2?1:-1;return{x:i.x+Math.cos(i.yaw)*n*s,z:i.z+Math.sin(i.yaw)*n*s,yaw:i.yaw+s*Math.PI/2,moving:e>=20&&e<30}}function Zi(i,t){return Math.atan2(t.x-i.x,i.z-t.z)}class na{points=[];length=0;at=[];stops=[];constructor(t,e=[]){for(const n of t){const s=this.points.at(-1),r=s?Gt(s,n):0;s&&r<.1||(this.points.push(n),this.length+=r,this.at.push(this.length))}for(const[n,s]of e){const{s:r,d:a}=this.project({x:n,z:s});a<15&&!this.stops.some(l=>Math.abs(r-l)<32)&&this.stops.push(r)}}project(t){let e=0,n=1/0;for(let s=1;s<this.points.length;s++){const r=this.points[s-1],a=this.points[s],l=this.at[s]-this.at[s-1],o=Math.max(0,Math.min(1,((t.x-r.x)*(a.x-r.x)+(t.z-r.z)*(a.z-r.z))/(l*l))),c=Math.hypot(r.x+(a.x-r.x)*o-t.x,r.z+(a.z-r.z)*o-t.z);c<n&&(e=this.at[s-1]+o*l,n=c)}return{s:e,d:n}}sample(t){t=Math.min(this.length,Math.max(0,t));let e=1;for(;e<this.at.length-1&&t>this.at[e];)e++;const n=this.points[e-1],s=this.points[e],r=(t-this.at[e-1])/(this.at[e]-this.at[e-1]);return{x:n.x+(s.x-n.x)*r,z:n.z+(s.z-n.z)*r}}}class Hs{returning=!1;crash=new Dc;offset={x:0,z:0,yaw:0};skid(t,e){const{crash:n,offset:s}=this;if(!n.drift&&!s.x&&!s.z&&!s.yaw)return;const r=Math.max(1,Math.ceil(e*(n.drift+8)/.11)),a=e/r;for(let l=0;l<r;l++){const o=n.drift>.8?0:Math.min(1,a*2.2),c=a*n.x-s.x*o,h=a*n.z-s.z*o,d=a*n.spin-s.yaw*o,u={x:this.x+c,z:this.z+h,yaw:this.yaw+d,half:this.half,side:this.side},f=t.obstacles.hit(u,this);if(f||t.blocked(u.x,u.z)&&t.near(u).d>4){f&&n.drift>2&&Po(this,f.other,f),n.reset();break}this.x+=c,this.z+=h,this.yaw+=d,s.x+=c,s.z+=h,s.yaw+=d,n.decay(a)}}x=0;z=0;yaw=0;speed=0;wait=0;lane=0;lateral=0;half;side;track;s;line;id;constructor(t,e,n,s){this.track=t,this.s=e,this.id=n,this.line=s,this.crash.mass=s?.kind==="tram"?35:s?12:1,this.side=s?1.29:1,this.half=s?s.kind==="tram"?7.09:5.79:2.06}place(t,e=!1,n=1/60){const{track:s,s:r,half:a}=this,l=s.sample(r),o=Zi(s.sample(r-a),s.sample(r+a)),c=o-(this.yaw-this.offset.yaw);if(this.yaw=e||this.line?o:this.yaw-this.offset.yaw+Math.max(-1.6*n,Math.min(1.6*n,Math.atan2(Math.sin(c),Math.cos(c)))),this.line?.kind!=="tram"){const h=t.near(l,o),u=Nc(h,this.id,!!this.line)-this.lane,f=Math.min(1.55,this.speed*.25),p=Math.max(-f,Math.min(f,u*2));this.lateral=e?0:this.lateral+(p-this.lateral)*(1-Math.exp(-n*5)),this.lane+=e?u:Math.max(-f,Math.min(f,this.lateral))*n}this.x=l.x+Math.cos(this.yaw)*this.lane,this.z=l.z+Math.sin(this.yaw)*this.lane}}class nu{fleet=[];night=!1;network;syncService(t=!1){const e=this.g.clock<18e3;if(e===this.night&&!t)return;if(this.night=e,t||!e){if(this.vehicles=this.vehicles.filter(a=>!a.line),!e)for(const{line:a,track:l,s:o,id:c}of this.fleet){const h=new Hs(l,o,c,a);h.place(this.g,!0),Gt(this.g,h)>18&&!this.vehicles.some(d=>Si(d,h))&&this.vehicles.push(h)}return}const n=ll(this.g,this.network,!0),s=ll(this.g,this.network,!1),r=this.g.near({x:-895,z:-541}).b;for(const a of this.vehicles){if(!a.line)continue;const l=a.track.sample(a.s),o=a.track.at.findIndex(u=>u>a.s),c=a.track.points[o<0?a.track.points.length-1:o],h=a.line.kind==="bus"?this.g.path(c,r):a.line.kind==="tram"?n(c):s(c);a.returning=!0;const d=new na([l,...h]);d.length>0&&(a.track=d,a.s=0),a.wait=0}}platforms=[];stopIndex=new li;addPlatform(t,e,n){const s=this.g,r=Zi(t.sample(e-5),t.sample(e+5)),a=Math.sin(r),l=-Math.cos(r),o=s.near(t.sample(e));if(o.d>20||s.onBridge(o.x,o.z))return;const c=(n.kind==="tram"?"Т":n.kind==="bus"?"А":"Тр")+n.ref,h=o.x-l*(o.width/2+1.6),d=o.z+a*(o.width/2+1.6),u=this.stopIndex.at(h,d).find(f=>Gt(f,{x:h,z:d})<23&&Math.cos(f.yaw-r)>.5);if(u){u.refs.add(c);return}for(const f of[!0,!1])for(const p of[0,4,-4,8,-8,12,-12]){const _={x:h+a*p,z:d+l*p,yaw:r,full:f,refs:new Set([c])};if(!this.stopIndex.at(_.x,_.z).some(m=>Gt(m,_)<6)&&!(f?[-2.4,-1,0,1,2.4]:[0]).some(m=>{const g=_.x+m*a,v=_.z+m*l;return s.clearance(g,v)<(f?1.2:.5)||s.rails(g,v)<3||s.yard(g,v)<3||s.blocked(g,v)||this.lights.some(M=>Gt(M,{x:g,z:v})<M.width/2+2)})){this.platforms.push(_),this.stopIndex.add(_,_.x,_.z,_.x,_.z,24);return}}}time=0;vehicles=[];lights=[];signals=new li;sidewalks=new li;g;seed=57;random(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}constructor(t,e){this.network=e,this.g=t,t.obstacles.vehicles=()=>this.vehicles;for(const[n,s]of[[-306.28,56.93],...e.signals,...e.crossings]){const r=t.near({x:n,z:s});if(r.d>5||this.signals.at(n,s).some(o=>Gt(o,{x:n,z:s})<42))continue;let a={x:r.x,z:r.z,yaw:Zi(r.a,r.b),width:r.width,offset:Math.abs(Math.floor(n/100))%15},l=!1;for(const o of[0,4,-4,7,-7,10,-10,13,-13,16,-16,20,-20]){const c=t.near({x:r.x+Math.sin(a.yaw)*o,z:r.z-Math.cos(a.yaw)*o});if(c.d>2||t.onBridge(c.x,c.z))continue;const h={...a,x:c.x,z:c.z,width:c.width,yaw:Zi(c.a,c.b)};if([-1,1].every(d=>{const u=Fa(h,d),f=d*(h.width/2+1);return t.clearance(h.x+Math.cos(h.yaw)*f,h.z+Math.sin(h.yaw)*f)>.3&&t.clearance(u.x,u.z)>.3&&t.rails(u.x,u.z)>2.35&&t.yard(u.x,u.z)>2&&!t.water(u.x,u.z)})){a=h,l=!0;break}}if(l){this.lights.push(a);for(const o of[-1,1]){const c=Fa(a,o);t.rails(c.x,c.z)>2.35&&t.obstacles.fixed.insert(c.x,c.z,.11)}this.signals.add(a,a.x,a.z,a.x,a.z,65)}}for(const[n,s,r,a]of t.roads){if(r.includes("міст")||t.onBridge((n.x+s.x)/2,(n.z+s.z)/2))continue;const l=Gt(n,s);for(let o=12;o<l-8;o+=16+this.random()*30){const c={x:n.x+(s.x-n.x)*o/l,z:n.z+(s.z-n.z)*o/l,width:a,yaw:Zi(n,s),offset:this.random()*32};this.sidewalks.add(c,c.x,c.z,c.x,c.z,140)}}for(const n of[...e.routes].sort((s,r)=>Number([2024176,2003642].includes(r.id))-Number([2024176,2003642].includes(s.id)))){const s=new na(n.path.map(([l,o])=>({x:l,z:o})),n.stops);for(const l of s.stops)this.addPlatform(s,l,n);const r=Math.ceil(s.length/(n.kind==="tram"?1800:n.kind==="bus"?2400:jh(n.ref)*60/15*7.5)),a=n.id===2003642?s.project({x:-339,z:46}).s:n.id===2024176?s.project({x:-256,z:65}).s:this.random()*s.length;for(let l=0;l<r;l++){const o=new Hs(s,(a+l*s.length/r)%s.length,this.vehicles.length,n);o.place(t,!0),!this.vehicles.some(c=>Gt(c,o)<18)&&Gt(t,o)>18&&this.vehicles.push(o)}}for(const{line:n,track:s,s:r,id:a}of this.vehicles)n&&this.fleet.push({line:n,track:s,s:r,id:a});this.fill()}fill(){const t=this.g,e=t.index.at(t.x,t.z);if(e.length)for(let n=0;n<32&&this.vehicles.filter(s=>!s.line).length<26;n++){const[s,r,,,,,a]=t.roads[e[Math.floor(this.random()*e.length)]],l=this.random()>.5||a?[s,r]:[r,s];for(let h=0;h<20;h++){const d=l.at(-1),u=l[l.length-2],f=d.links.filter(p=>p!==u&&(d.x-u.x)*(p.x-d.x)+(d.z-u.z)*(p.z-d.z)>-.65*Gt(u,d)*Gt(p,d));if(!f.length)break;l.push(f[Math.floor(this.random()*f.length)])}const o=new na(l);if(o.length<55)continue;const c=new Hs(o,this.random()*Math.min(110,o.length*.45),Math.floor(this.random()*1e4));c.place(t,!0),!(Gt(c,t)<45||this.vehicles.some(h=>Gt(h,c)<15))&&this.vehicles.push(c)}}step(t){this.syncService();const e=Math.ceil(t/.05);for(let n=0;n<e;n++)this.advance(t/e)}advance(t){this.time+=t;const e=[...this.vehicles,this.g],n=new li;for(const s of e)n.add(s,s.x,s.z,s.x,s.z,52);for(const s of this.vehicles){if(s.skid(this.g,t),s.crash.drift>.8)continue;if(s.wait>0){s.wait-=t;continue}let r=s.line?10:9+s.id%5;const a=Math.sin(s.yaw),l=-Math.cos(s.yaw),o=p=>(p.x-s.x)*a+(p.z-s.z)*l,c=p=>Math.abs((p.x-s.x)*l-(p.z-s.z)*a);for(const p of this.signals.at(s.x,s.z)){const _=o(p)-s.half-2.5;_>=-.05&&_<30&&c(p)<p.width/2+1&&Lo(this.time,p)>=16&&(r=Math.min(r,Math.max(0,_*1.6)))}const h=[];for(const p of n.at(s.x,s.z)){if(p===s||Math.abs(p.x-s.x)>48||Math.abs(p.z-s.z)>48)continue;h.push(p);const _=o(p);if(_<=0||c(p)>=s.side+p.side+.12)continue;const m=Math.cos(s.yaw-p.yaw);if(Math.abs(m)<.75&&p!==this.g)continue;const g=_-s.half-p.half-1.25;r=Math.min(r,Math.max(0,Math.min(g*1.4,Math.sqrt(Math.max(0,8*g)))))}if(s.line?.kind!=="tram"&&h.length){for(const p of h){if(!(p instanceof Hs)||p.line?.kind!=="tram"||Gt(p,s)>36)continue;const _=Math.sin(p.yaw),m=-Math.cos(p.yaw),g=(s.x-p.x)*_+(s.z-p.z)*m;if(g<-p.half-s.half-1)continue;const v=Math.abs(a*m-l*_)>.32,M=p.half+s.half+1;if(v&&g>-M&&g<M+Math.max(3,p.speed*2.6)){const y=(s.x-p.x)*m-(s.z-p.z)*_,T=-y/(a*m-l*_);if(T>0&&T<20&&Math.abs(y)>p.side+s.half+.3){const E=Math.abs(y)-p.side-s.half-1;r=Math.min(r,Math.max(0,E*1.4))}}}if(!s.line&&r>0)for(let p=1;p<=12;p+=2){const _=s.track.sample(s.s+p),m=Zi(s.track.sample(s.s+p-s.half),s.track.sample(s.s+p+s.half)),g={x:_.x+Math.cos(m)*s.lane,z:_.z+Math.sin(m)*s.lane,yaw:m,half:s.half+.45,side:s.side+.13};if(h.some(v=>o(v)>0&&v!==this.g&&Si(g,v))){r=Math.min(r,Math.max(0,(p-1)*1.25));break}}}for(const p of s.track.stops)p>s.s&&(r=Math.min(r,Math.max(.7,(p-s.s)*1.3)));s.speed=Math.min(r,s.speed+t*(s.line?2.3:3.6));const d={s:s.s,x:s.x,z:s.z,yaw:s.yaw,lane:s.lane,lateral:s.lateral};s.s+=s.speed*t;const u=!!s.line&&!s.returning&&s.s>=s.track.length;u&&(s.s=0),s.place(this.g,u,t),u||(s.x+=s.offset.x,s.z+=s.offset.z,s.yaw+=s.offset.yaw);const f=u?e.some(p=>p!==s&&Si(s,p)):iu(s,d,h);f?(Object.assign(s,d),typeof f=="object"&&f.other===this.g&&Po(s,f.other,f),s.speed=0):u?s.offset={x:0,z:0,yaw:0}:s.track.stops.some(p=>p>d.s&&p<=s.s)&&(s.wait=4,s.speed=0)}this.vehicles=this.vehicles.filter(s=>s.line?!s.returning||s.s<s.track.length:s.s<s.track.length&&Gt(s,this.g)<340),Math.floor(this.time*2)!==Math.floor((this.time-t)*2)&&this.fill()}}function iu(i,t,e){if(!e.length)return!1;const n=i.yaw-t.yaw,s=Math.atan2(Math.sin(n),Math.cos(n)),r=Math.max(1,Math.ceil((Gt(i,t)+(i.half+1)*Math.abs(s))/.35)),a={...t,half:i.half,side:i.side};for(let l=1;l<=r;l++){const o=l/r;a.x=t.x+(i.x-t.x)*o,a.z=t.z+(i.z-t.z)*o,a.yaw=t.yaw+s*o;for(const c of e){const h=Si(a,c);if(h)return{...h,other:c}}}return!1}const Uc={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Fc=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{t[s]!=null&&n.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Fc(s);n.appendChild(r)}),n},su=(i,t={})=>{const n={...Uc,...t};return Fc(["svg",n,i])};const ru=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const cl=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const au=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const ou=i=>{const t=au(i);return t.charAt(0).toUpperCase()+t.slice(1)};const lu=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),hl=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],ul=(i,{nameAttr:t,icons:e,attrs:n})=>{const s=i.getAttribute(t);if(s==null)return;const r=ou(s),a=e[r];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const l=lu(i),o=cl(l)||cl(n)?{}:{"aria-hidden":"true"},c={...Uc,"data-lucide":s,...o,...n,...l},h=hl(l),d=hl(n),u=ru("lucide",`lucide-${s}`,...h,...d);u&&Object.assign(c,{class:u});const f=su(a,c);return i.parentNode?.replaceChild(f,i)};const cu=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const hu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const uu=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];const fu=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];const du=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];const pu=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const mu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Oc=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:s}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(a=>ul(a,{nameAttr:t,icons:i,attrs:e})),s&&Array.from(n.querySelectorAll("template")).forEach(l=>Oc({icons:i,nameAttr:t,attrs:e,root:l.content,inTemplates:s})),t==="data-lucide"){const a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(l=>ul(l,{nameAttr:"icon-name",icons:i,attrs:e})))}};const Do="188",gu=0,fl=1,xu=2,bs=1,_u=2,vs=3,yi=0,fn=1,Cn=2,Ki=0,ws=1,dl=2,pl=3,ml=4,vu=5,Ji=100,Mu=101,Su=102,yu=103,Eu=104,bu=200,wu=201,Tu=202,Au=203,zc=204,Bc=205,Ru=206,Cu=207,Pu=208,Lu=209,Du=210,Iu=211,Nu=212,Uu=213,Fu=214,Oa=0,za=1,Ba=2,Ls=3,ka=4,Ga=5,Ha=6,Va=7,kc=0,Ou=1,zu=2,Qn=0,Gc=1,Hc=2,Vc=3,Wc=4,Xc=5,qc=6,Yc=7,Zc=300,ci=301,Ei=302,yr=303,Er=304,Cr=1e3,Kn=1001,Wa=1002,Ie=1003,ia=1004,gl=1005,un=1006,Bu=1007,Qi=1008,gn=1009,Jc=1010,Kc=1011,Ds=1012,Io=1013,zn=1014,xn=1015,Bn=1016,No=1017,Uo=1018,ji=1020,$c=35902,Qc=35899,jc=1021,th=1022,Fn=1023,ti=1026,Zn=1027,Fo=1028,Oo=1029,bi=1030,zo=1031,Bo=1033,br=33776,wr=33777,Tr=33778,Ar=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ja=36196,Ka=37492,$a=37496,Qa=37488,ja=37489,Pr=37490,to=37491,eo=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,go=36492,xo=36494,_o=36495,vo=36283,Mo=36284,Lr=36285,So=36286,ku=3200,yo=0,Gu=1,oi="",ze="srgb",Dr="srgb-linear",Ir="linear",ge="srgb",sa=7680,Hu=519,Vu=512,Wu=513,Xu=514,eh=515,qu=516,Yu=517,nh=518,ih=519,sh=35044,xl="300 es",Pn=2e3,Is=2001;function Zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){const i=Nr("canvas");return i.style.display="block",i}const _l={};function Ur(...i){const t="THREE."+i.shift();console.log(t,...i)}function rh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=rh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=rh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){const t=i.join(" ");t in _l||(_l[t]=!0,Wt(...i))}function Ku(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const $u={[Oa]:Oa,[Ba]:Ha,[ka]:ka,[Ls]:Ga,[za]:za,[Ha]:Ba,[Va]:Va,[Ga]:Ls};class Ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vl=1234567;const Ts=Math.PI/180,Ns=180/Math.PI;function ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function ko(i,t){return(i%t+t)%t}function Qu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ju(i,t,e){return i!==t?(e-i)/(t-i):0}function As(i,t,e){return(1-e)*i+e*t}function tf(i,t,e,n){return As(i,t,1-Math.exp(-e*n))}function ef(i,t=1){return t-Math.abs(ko(i,t*2)-t)}function nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function af(i,t){return i+Math.random()*(t-i)}function of(i){return i*(.5-Math.random())}function lf(i){i!==void 0&&(vl=i);let t=vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cf(i){return i*Ts}function hf(i){return i*Ns}function uf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ff(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Fr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function df(i,t,e,n,s){const r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(l*h,o*d,o*u,l*c);break;case"YZY":i.set(o*u,l*h,o*d,l*c);break;case"ZXZ":i.set(o*d,o*u,l*h,l*c);break;case"XZX":i.set(l*h,o*p,o*f,l*c);break;case"YXY":i.set(o*f,l*h,o*p,l*c);break;case"ZYZ":i.set(o*p,o*f,l*h,l*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Go(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ho(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const pf={DEG2RAD:Ts,RAD2DEG:Ns,generateUUID:ei,clamp:te,euclideanModulo:ko,mapLinear:Qu,inverseLerp:ju,lerp:As,damp:tf,pingpong:ef,smoothstep:nf,smootherstep:sf,randInt:rf,randFloat:af,randFloatSpread:of,seededRandom:lf,degToRad:cf,radToDeg:hf,isPowerOfTwo:uf,ceilPowerOfTwo:ff,floorPowerOfTwo:Fr,setQuaternionFromProperEuler:df,normalize:Ho,denormalize:Go},tl=class tl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tl.prototype.isVector2=!0;let yt=tl;class is{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||o!==u||c!==f||h!==p){let m=o*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-l;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,l=Math.sin(l*v)/M,o=o*g+u*l,c=c*g+f*l,h=h*g+p*l,d=d*g+_*l}else{o=o*g+u*l,c=c*g+f*l,h=h*g+p*l,d=d*g+_*l;const v=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=v,c*=v,h*=v,d*=v}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=l*p+h*d+o*f-c*u,t[e+1]=o*p+h*u+c*d-l*f,t[e+2]=c*p+h*f+l*u-o*d,t[e+3]=h*p-l*d-o*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),d=l(r/2),u=o(n/2),f=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=n+l+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>d){const f=2*Math.sqrt(1+n-l-d);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>d){const f=2*Math.sqrt(1+l-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{const f=2*Math.sqrt(1+d-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){const c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const el=class el{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),d=2*(r*n-a*e);return this.x=e+o*c+a*d-l*h,this.y=n+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};el.prototype.isVector3=!0;let O=el;const ra=new O,Ml=new is,nl=class nl{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],T=s[2],E=s[5],x=s[8];return r[0]=a*_+l*v+o*T,r[3]=a*m+l*M+o*E,r[6]=a*g+l*y+o*x,r[1]=c*_+h*v+d*T,r[4]=c*m+h*M+d*E,r[7]=c*g+h*y+d*x,r[2]=u*_+f*v+p*T,r[5]=u*m+f*M+p*E,r[8]=u*g+f*y+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,f=c*r-a*o,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*o)*_,t[5]=(s*r-l*e)*_,t[6]=f*_,t[7]=(n*o-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){const o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(aa.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(aa.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nl.prototype.isMatrix3=!0;let Yt=nl;const aa=new Yt,Sl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){const i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:Sl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Sl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const ae=mf();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class gf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Nr("canvas")),Li.width=t.width,Li.height=t.height;const s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xf=0;class Vo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(oa(s[a].image)):r.push(oa(s[a]))}else r=oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let _f=0;const la=new O;class Qe extends Ti{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=Kn,s=Kn,r=un,a=Qi,l=Fn,o=gn,c=Qe.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ei(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Zc;Qe.DEFAULT_ANISOTROPY=1;const il=class il{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=te(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],f=o[5],p=o[9],_=o[2],m=o[6],g=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(f+1)/2,T=(g+1)/2,E=(h+u)/4,x=(d+_)/4,S=(p+m)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};il.prototype.isVector4=!0;let Ae=il;class vf extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends vf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ah extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mf extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Wr=class Wr{constructor(t,e,n,s,r,a,l,o,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,a,l,o,c,h,d,u,f,p,_,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),a=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,p=l*h,_=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-l*o,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*o}else if(t.order==="YXZ"){const u=o*h,f=o*d,p=c*h,_=c*d;e[0]=u+_*l,e[4]=p*l-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=f*l-p,e[6]=_+u*l,e[10]=a*o}else if(t.order==="ZXY"){const u=o*h,f=o*d,p=c*h,_=c*d;e[0]=u-_*l,e[4]=-a*d,e[8]=p+f*l,e[1]=f+p*l,e[5]=a*h,e[9]=_-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){const u=a*h,f=a*d,p=l*h,_=l*d;e[0]=o*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=o*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){const u=a*o,f=a*c,p=l*o,_=l*c;e[0]=o*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*o,f=a*c,p=l*o,_=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=l*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sf,t,yf)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ii.crossVectors(n,pn),ii.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ii.crossVectors(n,pn)),ii.normalize(),Vs.crossVectors(pn,ii),s[0]=ii.x,s[4]=Vs.x,s[8]=pn.x,s[1]=ii.y,s[5]=Vs.y,s[9]=pn.y,s[2]=ii.z,s[6]=Vs.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],T=n[15],E=s[0],x=s[4],S=s[8],P=s[12],C=s[1],F=s[5],D=s[9],I=s[13],V=s[2],Z=s[6],tt=s[10],L=s[14],H=s[3],W=s[7],q=s[11],it=s[15];return r[0]=a*E+l*C+o*V+c*H,r[4]=a*x+l*F+o*Z+c*W,r[8]=a*S+l*D+o*tt+c*q,r[12]=a*P+l*I+o*L+c*it,r[1]=h*E+d*C+u*V+f*H,r[5]=h*x+d*F+u*Z+f*W,r[9]=h*S+d*D+u*tt+f*q,r[13]=h*P+d*I+u*L+f*it,r[2]=p*E+_*C+m*V+g*H,r[6]=p*x+_*F+m*Z+g*W,r[10]=p*S+_*D+m*tt+g*q,r[14]=p*P+_*I+m*L+g*it,r[3]=v*E+M*C+y*V+T*H,r[7]=v*x+M*F+y*Z+T*W,r[11]=v*S+M*D+y*tt+T*q,r[15]=v*P+M*I+y*L+T*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=o*f-c*u,M=l*f-c*d,y=l*u-o*d,T=a*f-c*h,E=a*u-o*h,x=a*d-l*h;return e*(_*v-m*M+g*y)-n*(p*v-m*T+g*E)+s*(p*M-_*T+g*x)-r*(p*y-_*E+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*l-n*a,M=e*o-s*a,y=e*c-r*a,T=n*o-s*l,E=n*c-r*l,x=s*c-r*o,S=h*_-d*p,P=h*m-u*p,C=h*g-f*p,F=d*m-u*_,D=d*g-f*_,I=u*g-f*m,V=v*I-M*D+y*F+T*C-E*P+x*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/V;return t[0]=(l*I-o*D+c*F)*Z,t[1]=(s*D-n*I-r*F)*Z,t[2]=(_*x-m*E+g*T)*Z,t[3]=(u*E-d*x-f*T)*Z,t[4]=(o*C-a*I-c*P)*Z,t[5]=(e*I-s*C+r*P)*Z,t[6]=(m*y-p*x-g*M)*Z,t[7]=(h*x-u*y+f*M)*Z,t[8]=(a*D-l*C+c*S)*Z,t[9]=(n*C-e*D-r*S)*Z,t[10]=(p*E-_*y+g*v)*Z,t[11]=(d*y-h*E-f*v)*Z,t[12]=(l*P-a*F-o*S)*Z,t[13]=(e*F-n*P+s*S)*Z,t[14]=(_*M-p*T-m*v)*Z,t[15]=(h*T-d*M+u*v)*Z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,f=r*h,p=r*d,_=a*h,m=a*d,g=l*d,v=o*c,M=o*h,y=o*d,T=n.x,E=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(f+y)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+g))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Di.set(s[0],s[1],s[2]).length();const l=Di.set(s[4],s[5],s[6]).length(),o=Di.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);const c=1/a,h=1/l,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Pn,o=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,_;if(o)p=r/(a-r),_=a*r/(a-r);else if(l===Pn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Is)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Pn,o=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,_;if(o)p=1/(a-r),_=a/(a-r);else if(l===Pn)p=-2/(a-r),_=-(a+r)/(a-r);else if(l===Is)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wr.prototype.isMatrix4=!0;let xe=Wr;const Di=new O,bn=new xe,Sf=new O(0,0,0),yf=new O(1,1,1),ii=new O,Vs=new O,pn=new O,El=new xe,bl=new is;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class oh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ef=0;const wl=new O,Ii=new is,Hn=new xe,Ws=new O,os=new O,bf=new O,wf=new is,Tl=new O(1,0,0),Al=new O(0,1,0),Rl=new O(0,0,1),Cl={type:"added"},Tf={type:"removed"},Ni={type:"childadded",child:null},ca={type:"childremoved",child:null};let ha=!0,ua=!0;class Ye extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new O,e=new hi,n=new is,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Yt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ha,this.matrixWorldAutoUpdate=ua,this.matrixWorldNeedsUpdate=!1,this.layers=new oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return wl.copy(t).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(os,Ws,this.up):Hn.lookAt(Ws,os,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){const d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){const l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){const o=[];for(const c in l){const h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ha}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ha=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ua}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ua=t}}Ye.DEFAULT_UP=new O(0,1,0);class We extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Af={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Af)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=ko(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=da(a,r,t+1/3),this.g=da(a,r,t),this.b=da(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ae.workingToColorSpace($e.copy(this),t),Math.round(te($e.r*255,0,255))*65536+Math.round(te($e.g*255,0,255))*256+Math.round(te($e.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let o,c;const h=(l+a)/2;if(l===a)o=0,c=0;else{const d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=ze){ae.workingToColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(mi),wn.s===0&&(wn.h=mi.h),mi.s===0&&(mi.h=wn.h);const n=As(wn.h,mi.h,e),s=As(wn.s,mi.s,e),r=As(wn.l,mi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Kt;Kt.NAMES=lh;class Wo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Wo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pl extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Tn=new O,Vn=new O,pa=new O,Wn=new O,Ui=new O,Fi=new O,Ll=new O,ma=new O,ga=new O,xa=new O,_a=new Ae,va=new Ae,Ma=new Ae;class Jn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Vn.subVectors(n,e),pa.subVectors(t,e);const a=Tn.dot(Tn),l=Tn.dot(Vn),o=Tn.dot(pa),c=Vn.dot(Vn),h=Vn.dot(pa),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*o-l*h)*u,p=(a*h-l*o)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Wn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Wn.x),o.addScaledVector(a,Wn.y),o.addScaledVector(l,Wn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return _a.setScalar(0),va.setScalar(0),Ma.setScalar(0),_a.fromBufferAttribute(t,e),va.fromBufferAttribute(t,n),Ma.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_a,r.x),a.addScaledVector(va,r.y),a.addScaledVector(Ma,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Vn.subVectors(t,e),Tn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Tn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Jn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,l;Ui.subVectors(s,n),Fi.subVectors(r,n),ma.subVectors(t,n);const o=Ui.dot(ma),c=Fi.dot(ma);if(o<=0&&c<=0)return e.copy(n);ga.subVectors(t,s);const h=Ui.dot(ga),d=Fi.dot(ga);if(h>=0&&d<=h)return e.copy(s);const u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(Ui,a);xa.subVectors(t,r);const f=Ui.dot(xa),p=Fi.dot(xa);if(p>=0&&f<=p)return e.copy(r);const _=f*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Fi,l);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Ll.subVectors(r,s),l=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Ll,l);const g=1/(m+_+u);return a=_*g,l=u*g,e.copy(n).addScaledVector(Ui,a).addScaledVector(Fi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ai{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ls),qs.subVectors(this.max,ls),Oi.subVectors(t.a,ls),zi.subVectors(t.b,ls),Bi.subVectors(t.c,ls),!Sa(Rf,Oi,zi,Bi,qs)))return!1;si.subVectors(zi,Oi),ri.subVectors(Bi,zi),gi.subVectors(Oi,Bi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-gi.z,gi.y,si.z,0,-si.x,ri.z,0,-ri.x,gi.z,0,-gi.x,-si.y,si.x,0,-ri.y,ri.x,0,-gi.y,gi.x,0];return Sa(e,Oi,zi,Bi,qs)?(Ys.crossVectors(si,ri),e=[Ys.x,Ys.y,Ys.z],Sa(e,Oi,zi,Bi,qs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new O,new O,new O,new O,new O,new O,new O,new O],An=new O,Xs=new Ai,Oi=new O,zi=new O,Bi=new O,si=new O,ri=new O,gi=new O,ls=new O,qs=new O,Ys=new O,xi=new O,Rf=[1,0,0,0,1,0,0,0,1];function Sa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const l=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),o=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}const Oe=new O,Zs=new yt;let Cf=0;class Mn extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?qr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Go(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ho(t,this.array)}}class ch extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hh extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Pf=new Ai,cs=new O,ya=new O;class ks{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(ya)),this.expandByPoint(cs.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Lf=0;const _n=new xe,Ea=new Ye,ki=new O,mn=new Ai,hs=new Ai,Dn=new O,Js=new O,Ks=new O;class je extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?hh:ch)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Js.addVectors(this.boundingBox.min,mn.min),Ks.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Js),this.boundingBox.expandByPoint(Ks)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const l=e[r];hs.setFromBufferAttribute(l),this.morphTargetsRelative?(Js.addVectors(mn.min,hs.min),Ks.addVectors(mn.max,hs.max),mn.expandByPoint(Js),mn.expandByPoint(Ks)):(mn.expandByPoint(hs.min),mn.expandByPoint(hs.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){const l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Dn.fromBufferAttribute(l,c),o&&(ki.fromBufferAttribute(t,c),Dn.add(ki)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const l=[],o=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new O,o[P]=new O;const h=new O,d=new O,u=new O,f=new yt,p=new yt,_=new yt,m=new O,g=new O;function v(P,C,F){c[P]=c[C]=c[F]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,F),d.sub(h),u.sub(h),p.sub(f),_.sub(f);const D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(D),l[P].add(m),l[C].add(m),l[F].add(m),o[P].add(g),o[C].add(g),o[F].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,C=M.length;P<C;++P){const F=M[P],D=F.start,I=F.count;for(let V=D,Z=Math.min(t.count,D+I);V<Z;V+=3)v(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const y=new O,T=new O,E=new O,x=new O;function S(P){E.fromBufferAttribute(s,P),x.copy(E);const C=l[P];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,C);const D=T.dot(o[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new O,r=new O,a=new O,l=new O,o=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(l,o){const c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h);let f=0,p=0;for(let _=0,m=o.length;_<m;_++){l.isInterleavedBufferAttribute?f=o[_]*l.data.stride+l.offset:f=o[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Mn(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,s=this.attributes;for(const l in s){const o=s[l],c=t(o,n);e.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);o.push(f)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,o=a.length;l<o;l++){const c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const c=n[o];t.data.attributes[o]=c.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Df{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Dl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const nn=new O;class Or{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Or(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Go(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ho(t,this.data.array)}}const ba=new O,If=new O,Nf=new Yt;class Yn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ba.subVectors(n,e).cross(If.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ba),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nf.getNormalMatrix(t),s=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Uf=0;class ss extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=ws,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Bc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const o=r[l];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class uh extends ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const us=new O,Hi=new O,Vi=new O,Wi=new yt,fs=new yt,fh=new xe,$s=new O,ds=new O,Qs=new O,Il=new yt,wa=new yt,Nl=new yt;class Ff extends Ye{constructor(t=new uh){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new je;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Df(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Or(n,3,0,!1)),Gi.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),fh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Vi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;js($s.set(-.5,-.5,0),Vi,a,Hi,s,r),js(ds.set(.5,-.5,0),Vi,a,Hi,s,r),js(Qs.set(.5,.5,0),Vi,a,Hi,s,r),Il.set(0,0),wa.set(1,0),Nl.set(1,1);let l=t.ray.intersectTriangle($s,ds,Qs,!1,us);if(l===null&&(js(ds.set(-.5,.5,0),Vi,a,Hi,s,r),wa.set(0,1),l=t.ray.intersectTriangle($s,Qs,ds,!1,us),l===null))return;const o=t.ray.origin.distanceTo(us);o<t.near||o>t.far||e.push({distance:o,point:us.clone(),uv:Jn.getInterpolation(us,$s,ds,Qs,Il,wa,Nl,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function js(i,t,e,n,s,r){Wi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fs.x=r*Wi.x-s*Wi.y,fs.y=s*Wi.x+r*Wi.y):fs.copy(Wi),i.copy(t),i.x+=fs.x,i.y+=fs.y,i.applyMatrix4(fh)}const qn=new O,Ta=new O,tr=new O,er=new O;class Of{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ta.copy(t).add(e).multiplyScalar(.5),tr.copy(e).sub(t).normalize(),er.copy(this.origin).sub(Ta);const r=t.distanceTo(e)*.5,a=-this.direction.dot(tr),l=er.dot(this.direction),o=-er.dot(tr),c=er.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*o-l,u=a*l-o,p=r*h,d>=0)if(u>=-p)if(u<=p){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u<=-p?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-o),r),f=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ta).addScaledVector(tr,u),f}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(o),T=Math.abs(c),E=Math.abs(h);let x,S,P,C,F,D,I,V,Z,tt,L,H;if(y>=T&&y>=E?(P=o,D=d,Z=p,H=g,o>=0?(x=c,S=h,C=u,F=f,I=_,V=m,tt=v,L=M):(x=h,S=c,C=f,F=u,I=m,V=_,tt=M,L=v)):T>=E?(P=c,D=u,Z=_,H=v,c>=0?(x=h,S=o,C=f,F=d,I=m,V=p,tt=M,L=g):(x=o,S=h,C=d,F=f,I=p,V=m,tt=g,L=M)):(P=h,D=f,Z=m,H=M,h>=0?(x=o,S=c,C=d,F=u,I=p,V=_,tt=g,L=v):(x=c,S=o,C=u,F=d,I=_,V=p,tt=v,L=g)),P===0)return null;const W=x/P,q=S/P,it=1/P,xt=C-W*D,At=F-q*D,$=I-W*Z,ut=V-q*Z,Et=tt-W*H,Pt=L-q*H,dt=Et*ut-Pt*$,Vt=xt*Pt-At*Et,Re=$*At-ut*xt;if(s){if(dt<0||Vt<0||Re<0)return null}else if((dt<0||Vt<0||Re<0)&&(dt>0||Vt>0||Re>0))return null;const Bt=dt+Vt+Re;if(Bt===0)return null;const Zt=it*(dt*D+Vt*Z+Re*H);return(Bt>0?Zt<0:Zt>0)?null:this.at(Zt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ul=new xe,_i=new Of,nr=new ks,Fl=new O,ir=new O,sr=new O,rr=new O,Ol=new O,zl=new O,Bl=new O,ar=new yt,or=new yt,lr=new yt,Aa=new Ae,cr=new Ae,kl=new O,hr=new O;class Qt extends Ye{constructor(t=new je,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){cr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=o[c];d!==0&&(Aa.fromBufferAttribute(a[c],e),l?cr.addScaledVector(Aa,d):cr.addScaledVector(Aa.sub(n),d))}n.add(cr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(nr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(nr,Fl)===null||_i.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=M;y<T;y+=3){const E=l.getX(y),x=l.getX(y+1),S=l.getX(y+2);s=ur(this,g,t,n,c,h,d,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const v=l.getX(m),M=l.getX(m+1),y=l.getX(m+2);s=ur(this,a,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=M;y<T;y+=3){const E=y,x=y+1,S=y+2;s=ur(this,g,t,n,c,h,d,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const v=m,M=m+1,y=m+2;s=ur(this,a,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function zf(i,t,e,n,s,r,a,l){let o;if(t.side===fn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===yi,l),o===null)return null;hr.copy(l),hr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,ir),i.getVertexAttribute("position",o,sr),i.getVertexAttribute("position",c,rr);const h=zf(i,t,e,n,ir,sr,rr,kl);if(h){const d=new O;Jn.getBarycoord(kl,ir,sr,rr,d),s&&(i.getVertexAttribute("uv",l,ar),i.getVertexAttribute("uv",o,or),i.getVertexAttribute("uv",c,lr),h.uv=new yt().addScaledVector(ar,d.x).addScaledVector(or,d.y).addScaledVector(lr,d.z)),r&&(i.getVertexAttribute("uv1",l,ar),i.getVertexAttribute("uv1",o,or),i.getVertexAttribute("uv1",c,lr),h.uv1=new yt().addScaledVector(ar,d.x).addScaledVector(or,d.y).addScaledVector(lr,d.z)),a&&(i.getVertexAttribute("normal",l,Ol),i.getVertexAttribute("normal",o,zl),i.getVertexAttribute("normal",c,Bl),h.normal=new O().addScaledVector(Ol,d.x).addScaledVector(zl,d.y).addScaledVector(Bl,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:l,b:o,c,normal:new O,materialIndex:0};Jn.getNormal(ir,sr,rr,u.normal),h.face=u,h.barycoord=d}return h}class dh extends Qe{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Ie,h=Ie,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl extends Mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xi=new xe,Hl=new xe,fr=[],Vl=new Ai,Bf=new xe,ps=new Qt,ms=new ks;class zr extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Vl.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(Vl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),ms.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),Hl.multiplyMatrices(n,Xi),ps.matrixWorld=Hl,ps.raycast(t,fr);for(let a=0,l=fr.length;a<l;a++){const o=fr[a];o.instanceId=r,o.object=this,e.push(o)}fr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(s*this.count),s,this.count,Fo,xn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const vi=new ks,kf=new yt(.5,.5),dr=new O;class Us{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){const s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-p,T-v).normalize(),s[1].setComponents(c+a,f+h,g+p,T+v).normalize(),s[2].setComponents(c+l,f+d,g+_,T+M).normalize(),s[3].setComponents(c-l,f-d,g-_,T-M).normalize(),n)s[4].setComponents(o,u,m,y).normalize(),s[5].setComponents(c-o,f-u,g-m,T-y).normalize();else if(s[4].setComponents(c-o,f-u,g-m,T-y).normalize(),e===Pn)s[5].setComponents(c+o,f+u,g+m,T+y).normalize();else if(e===Is)s[5].setComponents(o,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);const e=kf.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(dr.x=s.normal.x>0?t.max.x:t.min.x,dr.y=s.normal.y>0?t.max.y:t.min.y,dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Wl=new xe;class Xo{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Wl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Xo().copy(this)}}class ph extends Qe{constructor(t=[],e=ci,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ui extends Qe{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ts extends Qe{constructor(t,e,n=zn,s,r,a,l=Ie,o=Ie,c,h=ti,d=1){if(h!==ti&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class mh extends ts{constructor(t,e=zn,n=ci,s,r,a=Ie,l=Ie,o,c=ti){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class gh extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Xe extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function p(_,m,g,v,M,y,T,E,x,S,P){const C=y/x,F=T/S,D=y/2,I=T/2,V=E/2,Z=x+1,tt=S+1;let L=0,H=0;const W=new O;for(let q=0;q<tt;q++){const it=q*F-I;for(let xt=0;xt<Z;xt++){const At=xt*C-D;W[_]=At*v,W[m]=it*M,W[g]=V,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=E>0?1:-1,h.push(W.x,W.y,W.z),d.push(xt/x),d.push(1-q/S),L+=1}}for(let q=0;q<S;q++)for(let it=0;it<x;it++){const xt=u+it+Z*q,At=u+it+Z*(q+1),$=u+(it+1)+Z*(q+1),ut=u+(it+1)+Z*q;o.push(xt,At,ut),o.push(At,$,ut),H+=6}l.addGroup(f,H,P),f+=H,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class qo extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],l=[],o=[],c=new O,h=new yt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ri extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const _=[],m=n/2;let g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function v(){const y=new O,T=new O;let E=0;const x=(e-t)/n;for(let S=0;S<=r;S++){const P=[],C=S/r,F=C*(e-t)+t;for(let D=0;D<=s;D++){const I=D/s,V=I*o+l,Z=Math.sin(V),tt=Math.cos(V);T.x=F*Z,T.y=-C*n+m,T.z=F*tt,d.push(T.x,T.y,T.z),y.set(Z,x,tt).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-C),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){const C=_[P][S],F=_[P+1][S],D=_[P+1][S+1],I=_[P][S+1];(t>0||P!==0)&&(h.push(C,F,I),E+=3),(e>0||P!==r-1)&&(h.push(F,D,I),E+=3)}c.addGroup(g,E,0),g+=E}function M(y){const T=p,E=new yt,x=new O;let S=0;const P=y===!0?t:e,C=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;const F=p;for(let D=0;D<=s;D++){const V=D/s*o+l,Z=Math.cos(V),tt=Math.sin(V);x.x=P*tt,x.y=m*C,x.z=P*Z,d.push(x.x,x.y,x.z),u.push(0,C,0),E.x=Z*.5+.5,E.y=tt*.5*C+.5,f.push(E.x,E.y),p++}for(let D=0;D<s;D++){const I=T+D,V=F+D;y===!0?h.push(V,V+1,I):h.push(V+1,V,I),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yr extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){const M=new O,y=new O,T=new O;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],y),f(e[E+2],T),o(M,y,T,v)}function o(v,M,y,T){const E=T+1,x=[];for(let S=0;S<=E;S++){x[S]=[];const P=v.clone().lerp(y,S/E),C=M.clone().lerp(y,S/E),F=E-S;for(let D=0;D<=F;D++)D===0&&S===E?x[S][D]=P:x[S][D]=P.clone().lerp(C,D/F)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const C=Math.floor(P/2);P%2===0?(u(x[S][C+1]),u(x[S+1][C]),u(x[S][C])):(u(x[S][C+1]),u(x[S+1][C+1]),u(x[S+1][C]))}}function c(v){const M=new O;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const v=new O;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const y=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(y,1-T)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){const M=a[v+0],y=a[v+2],T=a[v+4],E=Math.max(M,y,T),x=Math.min(M,y,T);E>.9&&x<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){const y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){const v=new O,M=new O,y=new O,T=new O,E=new yt,x=new yt,S=new yt;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),E.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),T.copy(v).add(M).add(y).divideScalar(3);const F=m(T);_(E,C+0,v,F),_(x,C+2,M,F),_(S,C+4,y,F)}}function _(v,M,y,T){T<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.vertices,t.indices,t.radius,t.detail)}}class Yo extends Yr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yo(t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new yt:new O);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],r=[],a=[],l=new O,o=new xe;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();const p=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Zo extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new yt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=o-this.aX,f=c-this.aY;o=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gf extends Zo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jo(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,d){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+d)+(o-l)/d;u*=h,f*=h,s(a,l,u,f)},calc:function(r){const a=r*r,l=a*r;return i+t*r+e*a+n*l}}}const Xl=new O,ql=new O,Ra=new Jo,Ca=new Jo,Pa=new Jo;class Hf extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(ql.subVectors(s[0],s[1]).add(s[0]),c=ql);const d=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Ra.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),Ca.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),Pa.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ca.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pa.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ra.calc(o),Ca.calc(o),Pa.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function Vf(i,t){const e=1-i;return e*e*t}function Wf(i,t){return 2*(1-i)*i*t}function Xf(i,t){return i*i*t}function Rs(i,t,e,n){return Vf(i,t)+Wf(i,e)+Xf(i,n)}function qf(i,t){const e=1-i;return e*e*e*t}function Yf(i,t){const e=1-i;return 3*e*e*i*t}function Zf(i,t){return 3*(1-i)*i*i*t}function Jf(i,t){return i*i*i*t}function Cs(i,t,e,n,s){return qf(i,t)+Yf(i,e)+Zf(i,n)+Jf(i,s)}class xh extends kn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Cs(t,s.x,r.x,a.x,l.x),Cs(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kf extends kn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Cs(t,s.x,r.x,a.x,l.x),Cs(t,s.y,r.y,a.y,l.y),Cs(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _h extends kn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $f extends kn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends kn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rs(t,s.x,r.x,a.x),Rs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qf extends kn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rs(t,s.x,r.x,a.x),Rs(t,s.y,r.y,a.y),Rs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Yl(l,o.x,c.x,h.x,d.x),Yl(l,o.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var Zl=Object.freeze({__proto__:null,ArcCurve:Gf,CatmullRomCurve3:Hf,CubicBezierCurve:xh,CubicBezierCurve3:Kf,EllipseCurve:Zo,LineCurve:_h,LineCurve3:$f,QuadraticBezierCurve:vh,QuadraticBezierCurve3:Qf,SplineCurve:Mh});class jf extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){const h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Eo extends jf{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _h(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new vh(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const l=new xh(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Mh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){const c=new Zo(t,e,n,s,r,a,l,o);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bo extends Eo{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Eo().fromJSON(s))}return this}}function td(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Sh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=rd(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,d=o;for(let u=e;u<s;u+=e){const f=i[u],p=i[u+1];f<l&&(l=f),p<o&&(o=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-l,d-o),c=c!==0?32767/c:0}return Fs(r,a,e,l,o,c,0),a}function Sh(i,t,e,n,s){let r;if(s===gd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Jl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Jl(a/n|0,i[a],i[a+1],r);return r&&es(r,r.next)&&(zs(r),r=r.next),r}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(es(e,e.next)||Le(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hd(i,n,s,r);let l=i;for(;i.prev!==i.next;){const o=i.prev,c=i.next;if(r?nd(i,n,s,r):ed(i)){t.push(o.i,i.i,c.i),zs(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=id(wi(i),t),Fs(i,t,e,n,s,r,2)):a===2&&sd(i,t,e,n,s,r):Fs(wi(i),t,e,n,s,r,1);break}}}function ed(i){const t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(l,o,c),u=Math.max(s,r,a),f=Math.max(l,o,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ms(s,l,r,o,a,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function nd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;const l=s.x,o=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(l,o,c),p=Math.min(h,d,u),_=Math.max(l,o,c),m=Math.max(h,d,u),g=wo(f,p,t,e,n),v=wo(_,m,t,e,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ms(l,h,o,d,c,u,M.x,M.y)&&Le(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ms(l,h,o,d,c,u,y.x,y.y)&&Le(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ms(l,h,o,d,c,u,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ms(l,h,o,d,c,u,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function id(i,t){let e=i;do{const n=e.prev,s=e.next.next;!es(n,s)&&Eh(n,e,e.next,s)&&Os(n,s)&&Os(s,n)&&(t.push(n.i,e.i,s.i),zs(e),zs(e.next),e=i=s),e=e.next}while(e!==i);return wi(e)}function sd(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&dd(a,l)){let o=bh(a,l);a=wi(a,a.next),o=wi(o,o.next),Fs(a,t,e,n,s,r,0),Fs(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function rd(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=Sh(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(fd(c))}s.sort(ad);for(let r=0;r<s.length;r++)e=od(s[r],e);return e}function ad(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function od(i,t){const e=ld(i,t);if(!e)return t;const n=bh(e,i);return wi(n,n.next),wi(e,e.next)}function ld(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(es(i,e))return e;do{if(es(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const l=a,o=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&yh(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Os(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&cd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==l);return a}function cd(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function hd(i,t,e,n){let s=i;do s.z===0&&(s.z=wo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ud(s)}function ud(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function wo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yh(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Ms(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&yh(i,t,e,n,s,r,a,l)}function dd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pd(i,t)&&(Os(i,t)&&Os(t,i)&&md(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||es(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function es(i,t){return i.x===t.x&&i.y===t.y}function Eh(i,t,e,n){const s=mr(Le(i,t,e)),r=mr(Le(i,t,n)),a=mr(Le(e,n,i)),l=mr(Le(e,n,t));return!!(s!==r&&a!==l||s===0&&pr(i,e,t)||r===0&&pr(i,n,t)||a===0&&pr(e,i,n)||l===0&&pr(e,t,n))}function pr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mr(i){return i>0?1:i<0?-1:0}function pd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Os(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function md(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bh(i,t){const e=To(i.i,i.x,i.y),n=To(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jl(i,t,e,n){const s=To(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function To(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class xd{static triangulate(t,e,n=2){return td(t,e,n)}}class Ps{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Kl(t),$l(n,t);let a=t.length;e.forEach(Kl);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,$l(n,e[o]);const l=xd.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}}function Kl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $l(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ko extends Yr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ko(t.radius,t.detail)}}class Gn extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const v=g*u-a;for(let M=0;M<c;M++){const y=M*d-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let v=0;v<l;v++){const M=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),E=v+1+c*g;f.push(M,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bs extends je{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const l=[],o=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new O,p=new yt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),o.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const v=g+m,M=v,y=v+n+1,T=v+n+2,E=v+1;l.push(M,y,E),l.push(y,T,E)}}this.setIndex(l),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Br extends je{constructor(t=new bo([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let l=0,o=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,o,h),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(a,2));function c(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const p=u.holes;Ps.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];Ps.isClockWise(v)===!0&&(p[m]=v.reverse())}const _=Ps.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){const v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){const v=_[m],M=v[0]+d,y=v[1]+d,T=v[2]+d;n.push(M,y,T),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return _d(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Br(n,t.curveSegments)}}function _d(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Zr extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(a+l,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const v=[],M=g/n,y=a+M*l,T=t*Math.cos(y),E=Math.sqrt(t*t-T*T);let x=0;g===0&&a===0?x=.5/e:g===n&&o===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const P=S/e,C=s+P*r;d.x=-E*Math.cos(C),d.y=T,d.z=E*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(P+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const M=h[g][v+1],y=h[g][v],T=h[g+1][v],E=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,E),(g!==n-1||o<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jr extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);const o=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let _=0;_<=n;_++){const m=a+_/n*l;for(let g=0;g<=s;g++){const v=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;o.push(g,v,y),o.push(v,M,y)}this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Ql(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ql(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const s in n)t[s]=n[s]}return t}function Ql(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Md={clone:ns,merge:sn};var Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ed extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qe extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wd extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Th extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Td extends Th{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const La=new xe,jl=new O,tc=new O;class Ad{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(La,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Is||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(La)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gr=new O,xr=new is,In=new O;class Ah extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gr,xr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(gr,xr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ai=new O,ec=new yt,nc=new yt;class Rn extends Ah{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,ec,nc),e.subVectors(nc,ec)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Rh extends Ah{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Rd extends Ad{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cd extends Th{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Rd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const qi=-90,Yi=1;class $o extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(qi,Yi,t,e);s.layers=this.layers,this.add(s);const r=new Rn(qi,Yi,t,e);r.layers=this.layers,this.add(r);const a=new Rn(qi,Yi,t,e);a.layers=this.layers,this.add(a);const l=new Rn(qi,Yi,t,e);l.layers=this.layers,this.add(l);const o=new Rn(qi,Yi,t,e);o.layers=this.layers,this.add(o);const c=new Rn(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Pd extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function ic(i,t,e,n){const s=Ld(n);switch(e){case jc:return i*t;case Fo:return i*t/s.components*s.byteLength;case Oo:return i*t/s.components*s.byteLength;case bi:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Bo:return i*t*4/s.components*s.byteLength;case br:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case Ka:case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case Pr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case xo:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vo:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lr:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ld(i){switch(i){case gn:case Jc:return{byteLength:1,components:1};case Ds:case Kc:case Bn:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case zn:case Io:case xn:return{byteLength:4,components:1};case $c:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Do}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Do);function Ch(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dd(i){const t=new WeakMap;function e(o,c){const h=o.array,d=o.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){const _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){const m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bp=`#ifdef USE_ANISOTROPY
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Lp=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform float backgroundBlurriness;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Id,alphahash_pars_fragment:Nd,alphamap_fragment:Ud,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:zd,aomap_fragment:Bd,aomap_pars_fragment:kd,batching_pars_vertex:Gd,batching_vertex:Hd,begin_vertex:Vd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:$d,color_fragment:Qd,color_pars_fragment:jd,color_pars_vertex:tp,color_vertex:ep,common:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:fp,envmap_pars_vertex:dp,envmap_physical_pars_fragment:bp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:xp,fog_pars_fragment:_p,gradientmap_pars_fragment:vp,lightmap_pars_fragment:Mp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:yp,lights_pars_begin:Ep,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Ip,lightprobes_pars_fragment:Np,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:zp,map_fragment:Bp,map_pars_fragment:kp,map_particle_fragment:Gp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:Kp,normal_fragment_maps:$p,normal_pars_fragment:Qp,normal_pars_vertex:jp,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:fm,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:xm,skinbase_vertex:_m,skinning_pars_vertex:vm,skinning_vertex:Mm,skinnormal_vertex:Sm,specularmap_fragment:ym,specularmap_pars_fragment:Em,tonemapping_fragment:bm,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Pm,worldpos_vertex:Lm,background_vert:Dm,background_frag:Im,backgroundCube_vert:Nm,backgroundCube_frag:Um,cube_vert:Fm,cube_frag:Om,depth_vert:zm,depth_frag:Bm,distance_vert:km,distance_frag:Gm,equirect_vert:Hm,equirect_frag:Vm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:Ym,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:Km,meshmatcap_frag:$m,meshnormal_vert:Qm,meshnormal_frag:jm,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0};class Qo extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ph(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ki});r.uniforms.tEquirect.value=e;const a=new Qt(s,r),l=e.minFilter;return e.minFilter===Qi&&(e.minFilter=un),new $o(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ph{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $o(1,10,null),this._boxMesh=new Qt(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ci||t.mapping===Ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function kr(i,t,e){return new Qo(i,{minFilter:Qi,generateMipmaps:t,type:Bn,colorSpace:Dr,depthBuffer:e})}function rs(i,t,e){return new fi({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:fn,blending:Ki,depthTest:!1,depthWrite:!1})}function sc(i){return rs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rc(i){return rs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const f0=256,ac=256,d0=512;class p0{constructor(t){this._cubeMapGenerator=new Ph(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fr(6/r),16),f0),l=Math.min(2*a,ac),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kr(a,!1,!1),n.texture.minFilter=un);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=m0());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ci||t.mapping===Ei?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fr(s),ac),d0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function m0(){return rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const bt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:sn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:sn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:sn([bt.points,bt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:sn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:sn([bt.common,bt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:sn([bt.sprite,bt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:sn([bt.common,bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:sn([bt.lights,bt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Un.physical={uniforms:sn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const _r={r:0,b:0,g:0},g0=new xe,Lh=new Yt;Lh.set(-1,0,0,0,1,0,0,0,1);function x0(i,t,e,n,s,r){const a=new Kt(0);let l=s===!0?0:1,o,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){const x=E.mapping;(x===ci||x===Ei||x===yr||x===Er)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(T):E=t.get(E)}return E}function m(T){const E=T.background;let x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));const S=T.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==S){const P=E.image;if(!(P&&(E.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new p0(i)),x.renderTarget=p.fromTexture(E,S,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let E=!1;const x=_(T);x===null?M(a,l):x&&x.isColor&&(M(x,1),E=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,E){const x=_(E);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new Xe(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ns(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lh),c.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Qt(new Gn(2,2),new fi({name:"BackgroundMaterial",uniforms:ns(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function M(T,E){T.getRGB(_r,wh(i)),e.buffers.color.setClear(_r.r,_r.g,_r.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),l=E,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,M(a,l)},render:g,addToRenderList:v,dispose:y}}function _0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function l(F,D,I,V,Z){let tt=!1;const L=d(F,V,I,D);r!==L&&(r=L,c(r.object)),tt=f(F,V,I,Z),tt&&p(F,V,I,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,y(F,D,I,V),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function o(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,D,I,V){const Z=V.wireframe===!0;let tt=n[D.id];tt===void 0&&(tt={},n[D.id]=tt);const L=F.isInstancedMesh===!0?F.id:0;let H=tt[L];H===void 0&&(H={},tt[L]=H);let W=H[I.id];W===void 0&&(W={},H[I.id]=W);let q=W[Z];return q===void 0&&(q=u(o()),W[Z]=q),q}function u(F){const D=[],I=[],V=[];for(let Z=0;Z<e;Z++)D[Z]=0,I[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:V,object:F,attributes:{},index:null}}function f(F,D,I,V){const Z=r.attributes,tt=D.attributes;let L=0;const H=I.getAttributes();for(const W in H)if(H[W].location>=0){const it=Z[W];let xt=tt[W];if(xt===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor)),it===void 0||it.attribute!==xt||xt&&it.data!==xt.data)return!0;L++}return r.attributesNum!==L||r.index!==V}function p(F,D,I,V){const Z={},tt=D.attributes;let L=0;const H=I.getAttributes();for(const W in H)if(H[W].location>=0){let it=tt[W];it===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(it=F.instanceColor));const xt={};xt.attribute=it,it&&it.data&&(xt.data=it.data),Z[W]=xt,L++}r.attributes=Z,r.attributesNum=L,r.index=V}function _(){const F=r.newAttributes;for(let D=0,I=F.length;D<I;D++)F[D]=0}function m(F){g(F,0)}function g(F,D){const I=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;I[F]=1,V[F]===0&&(i.enableVertexAttribArray(F),V[F]=1),Z[F]!==D&&(i.vertexAttribDivisor(F,D),Z[F]=D)}function v(){const F=r.newAttributes,D=r.enabledAttributes;for(let I=0,V=D.length;I<V;I++)D[I]!==F[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function M(F,D,I,V,Z,tt,L){L===!0?i.vertexAttribIPointer(F,D,I,Z,tt):i.vertexAttribPointer(F,D,I,V,Z,tt)}function y(F,D,I,V){_();const Z=V.attributes,tt=I.getAttributes(),L=D.defaultAttributeValues;for(const H in tt){const W=tt[H];if(W.location>=0){let q=Z[H];if(q===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(q=F.instanceColor)),q!==void 0){const it=q.normalized,xt=q.itemSize,At=t.get(q);if(At===void 0)continue;const $=At.buffer,ut=At.type,Et=At.bytesPerElement,Pt=ut===i.INT||ut===i.UNSIGNED_INT||q.gpuType===Io;if(q.isInterleavedBufferAttribute){const dt=q.data,Vt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Re=q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Bt=0;Bt<W.locationSize;Bt++)g(W.location+Bt,dt.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Bt=0;Bt<W.locationSize;Bt++)M(W.location+Bt,xt/W.locationSize,ut,it,Vt*Et,(Re+xt/W.locationSize*Bt)*Et,Pt)}else{if(q.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)g(W.location+dt,q.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let dt=0;dt<W.locationSize;dt++)M(W.location+dt,xt/W.locationSize,ut,it,xt*Et,xt/W.locationSize*dt*Et,Pt)}}else if(L!==void 0){const it=L[H];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}v()}function T(){P();for(const F in n){const D=n[F];for(const I in D){const V=D[I];for(const Z in V){const tt=V[Z];for(const L in tt)h(tt[L].object),delete tt[L];delete V[Z]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;const D=n[F.id];for(const I in D){const V=D[I];for(const Z in V){const tt=V[Z];for(const L in tt)h(tt[L].object),delete tt[L];delete V[Z]}}delete n[F.id]}function x(F){for(const D in n){const I=n[D];for(const V in I){const Z=I[V];if(Z[F.id]===void 0)continue;const tt=Z[F.id];for(const L in tt)h(tt[L].object),delete tt[L];delete Z[F.id]}}}function S(F){for(const D in n){const I=n[D],V=F.isInstancedMesh===!0?F.id:0,Z=I[V];if(Z!==void 0){for(const tt in Z){const L=Z[tt];for(const H in L)h(L[H].object),delete L[H];delete Z[tt]}delete I[V],Object.keys(I).length===0&&delete n[D]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function v0(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function M0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){const S=x===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==gn&&x!==xn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=o(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:E}}function S0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Yn,l=new Yt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,M=v*4;let y=g.clippingState||null;o.value=y,y=h(p,u,M,f);for(let T=0;T!==M;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=o.value,p!==!0||m===null){const g=f+_*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(d[M]).applyMatrix4(v,l),a.normal.toArray(m,y),m[y+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}const oc=256,y0=3,E0=20,Dh=256,Ih=16,b0=3,w0=new O,T0=new Kt;class Gr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ph(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:l=w0}=r,o=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=o.autoClear,u=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,_=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(t.background=o.getClearColor(T0));const m=new $o(n,s,h);return m.position.copy(l),m.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=f,o.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(oc,Fr(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===Ei?this._setSize(t.image.length===0?oc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=kr(t,!1,!1),n=Math.log2(t)-y0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A0(),this._integrationMaterial=R0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ih);for(let a=0;a<=n;a++){const l=Gr.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const o=l>0?Math.log2(e)+.5*Math.log2(6/(Dh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function A0(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dh}u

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
	`)}function R0(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ih}},`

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
	`)}function C0(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E0}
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
	`)}function P0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===yr||f===Er)if(t.has(u)){const p=t.get(u).texture;return l(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new Qo(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),l(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===yr||f===Er,_=f===ci||f===Ei;if(p||_){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return p&&v&&v.height>0||_&&v&&o(v)?(n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,f){return f===yr?u.mapping=ci:f===Er&&(u.mapping=Ei),u}function o(u){let f=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function L0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function D0(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=_!==null?_.count:m.count-1,M=m.count>=65535?hh:ch,y=new M(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){const x=_.array;g=_.version;for(let S=0,P=0;S<v;S+=3){const C=x[S+0],F=x[S+1],D=x[S+2];T[P++]=C,T[P++]=F,T[P++]=F,T[P++]=D,T[P++]=D,T[P++]=C}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){const P=x+0,C=x+1,F=x+2;T[S++]=P,T[S++]=C,T[S++]=C,T[S++]=F,T[S++]=F,T[S++]=P}}y.version=g;const E=r.get(p);E&&t.remove(E),r.set(p,y)}function u(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const _=s[p].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function I0(i,t,e){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function N0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t,e){const n=new WeakMap,s=new Ae;function r(a,l,o){const c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(l);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[];let M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=l.attributes.position.count*M,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const E=new Float32Array(y*T*4*d),x=new ah(E,y,T,d);x.type=xn,x.needsUpdate=!0;const S=M*4;for(let C=0;C<d;C++){const F=m[C],D=g[C],I=v[C],V=y*T*4*C;for(let Z=0;Z<F.count;Z++){const tt=Z*S;f===!0&&(s.fromBufferAttribute(F,Z),E[V+tt+0]=s.x,E[V+tt+1]=s.y,E[V+tt+2]=s.z,E[V+tt+3]=0),p===!0&&(s.fromBufferAttribute(D,Z),E[V+tt+4]=s.x,E[V+tt+5]=s.y,E[V+tt+6]=s.z,E[V+tt+7]=0),_===!0&&(s.fromBufferAttribute(I,Z),E[V+tt+8]=s.x,E[V+tt+9]=s.y,E[V+tt+10]=s.z,E[V+tt+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new yt(y,T)},n.set(l,u),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function F0(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function l(){r=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}const O0={[Gc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function z0(i,t,e,n,s,r){const a=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const h=new je;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));const d=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(h,d),f=new Rh(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,v=null,M=[],y=!1,T=performance.now();this.setSize=function(E,x){a.setSize(E,x),l!==null&&l.setSize(E,x),o!==null&&o.setSize(E,x);for(let S=0;S<M.length;S++){const P=M[S];P.setSize&&P.setSize(E,x)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;const x=a.width,S=a.height;M.length>0&&l===null&&(l=new On(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),o=new On(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&M.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ts(x,S),r===!0&&(c.format=Zn,c.type=ji)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<M.length;C++){const F=M[C];F.setSize&&F.setSize(x,S),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===Qn&&M.length===0)return!1;if(v=x,x!==null){const S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=g,m=!0;const x=performance.now(),S=(x-T)/1e3;T=x;let P=a,C=l;for(let F=0;F<M.length;F++){const D=M[F];D.enabled!==!1&&(D.render(E,C,P,S),D.needsSwap!==!1&&(P=C,C=C===l?o:l))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,d.defines={},ae.getTransfer(p)===ge&&(d.defines.SRGB_TRANSFER="");const F=O0[_];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,E.setRenderTarget(v),E.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Nh=new Qe,Uh=new ts(1,1),Fh=new mh(1),Oh=new ah,zh=new Mf,Bh=new ph,lc=[],cc=[],hc=new Float32Array(16),uc=new Float32Array(9),fc=new Float32Array(4);function as(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=lc[s];if(r===void 0&&(r=new Float32Array(s),lc[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kr(i,t){let e=cc[t];e===void 0&&(e=new Int32Array(t),cc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function V0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;fc.set(n),i.uniformMatrix2fv(this.addr,!1,fc),He(e,n)}}function W0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;uc.set(n),i.uniformMatrix3fv(this.addr,!1,uc),He(e,n)}}function X0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;hc.set(n),i.uniformMatrix4fv(this.addr,!1,hc),He(e,n)}}function q0(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function K0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function $r(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$r(Uh):r=Nh,e.setTexture2D(t||r,s)}function eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zh,s)}function ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$r(Fh):r=Bh,e.setTextureCube(t||r,s)}function ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Oh,s)}function sg(i){switch(i){case 5126:return B0;case 35664:return k0;case 35665:return G0;case 35666:return H0;case 35674:return V0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return $0;case 36295:return Q0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(i,t){i.uniform1fv(this.addr,t)}function ag(i,t){const e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function og(i,t){const e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function lg(i,t){const e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function cg(i,t){const e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hg(i,t){const e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ug(i,t){const e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fg(i,t){i.uniform1iv(this.addr,t)}function dg(i,t){i.uniform2iv(this.addr,t)}function pg(i,t){i.uniform3iv(this.addr,t)}function mg(i,t){i.uniform4iv(this.addr,t)}function gg(i,t){i.uniform1uiv(this.addr,t)}function xg(i,t){i.uniform2uiv(this.addr,t)}function _g(i,t){i.uniform3uiv(this.addr,t)}function vg(i,t){i.uniform4uiv(this.addr,t)}function Mg(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$r(Uh):a=Nh;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Sg(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zh,r[a])}function yg(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$r(Fh):a=Bh;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Eg(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Oh,r[a])}function bg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return _g;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Eg}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}}class Tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}}class Ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(t,e[l.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function dc(i,t){i.seq.push(t),i.map[t.id]=t}function Rg(i,t,e){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),a=Da.lastIndex;let l=r[1];const o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){dc(e,c===void 0?new wg(l,i,t):new Tg(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new Ag(l),dc(e,d)),e=d}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);Rg(l,o,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function pc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Cg=37297;let Pg=0;function Lg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}const mc=new Yt;function Dg(i){ae._getMatrix(mc,ae.workingColorSpace,i);const t=`mat3( ${mc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Lg(i.getShaderSource(t),l)}else return r}function Ig(i,t){const e=Dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ng={[Gc]:"Linear",[Hc]:"Reinhard",[Vc]:"Cineon",[Wc]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function Ug(i,t){const e=Ng[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new O;function Fg(){ae.getLuminanceCoefficients(vr);const i=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function zg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ss(i){return i!==""}function xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _c(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(i){return i.replace(kg,Gg)}function Gg(i,t){const e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ao(e)}const Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vc(i){return i.replace(Hg,Vg)}function Vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Wg={[bs]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function Xg(i){return Wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qg={[Ei]:"ENVMAP_MODE_REFRACTION"};function Yg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zg={[kc]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function Jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zg[i.combine]||"ENVMAP_BLENDING_NONE"}function Kg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,l=e.fragmentShader;const o=Xg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yg(e),d=Jg(e),u=Og(e),f=zg(r),p=s.createProgram();let _,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ss).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ss).join(`
`),m.length>0&&(m+=`
`)):(_=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),m=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),a=Ao(a),a=xc(a,e),a=_c(a,e),l=Ao(l),l=xc(l,e),l=_c(l,e),a=vc(a),l=vc(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+_+a,M=g+m+l,y=pc(s,s.VERTEX_SHADER,v),T=pc(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(C){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",V=F.trim(),Z=D.trim(),tt=I.trim();let L=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{const W=gc(s,y,"vertex"),q=gc(s,T,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+W+`
`+q)}else V!==""?Wt("WebGLProgram: Program Info Log:",V):(Z===""||tt==="")&&(H=!1);H&&(C.diagnostics={runnable:L,programLog:V,vertexShader:{log:Z,prefix:_},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(y),s.deleteShader(T),x=new Rr(s,p),S=Bg(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Cg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}let $g=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jg(t),e.set(t,n)),n}}class jg{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}}function tx(i){return i===bi||i===Pr||i===Lr}function ex(i,t,e,n,s,r){const a=new oh,l=new Qg,o=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return o.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,C,F,D){const I=C.fog,V=F.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||Z,tt),H=u[x.type];let W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));const q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=q!==void 0?q.length:0;let xt=0;V.morphAttributes.position!==void 0&&(xt=1),V.morphAttributes.normal!==void 0&&(xt=2),V.morphAttributes.color!==void 0&&(xt=3);let At,$,ut,Et;if(H){const j=Un[H];At=j.vertexShader,$=j.fragmentShader}else{At=x.vertexShader,$=x.fragmentShader;const j=l.getVertexShaderStage(x),ft=l.getFragmentShaderStage(x);l.update(x,j,ft),ut=j.id,Et=ft.id}const Pt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Vt=F.isInstancedMesh===!0,Re=F.isBatchedMesh===!0,Bt=!!x.map,Zt=!!x.matcap,Me=!!L,jt=Me&&L.isPMREMTexture===!0,Be=!!x.aoMap,we=!!x.lightMap,an=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,Ce=!!x.displacementMap,Fe=!!x.emissiveMap,tn=!!x.metalnessMap,on=!!x.roughnessMap,ln=x.anisotropy>0,B=x.clearcoat>0,Ne=x.diffuseRoughness>0,_e=x.dispersion>0,Se=x.retroreflectivity>0,vt=x.iridescence>0,me=x.sheen>0,Ot=x.transmission>0,Ht=ln&&!!x.anisotropyMap,R=B&&!!x.clearcoatMap,w=B&&!!x.clearcoatNormalMap,Y=B&&!!x.clearcoatRoughnessMap,ot=Ne&&!!x.diffuseRoughnessMap,nt=vt&&!!x.iridescenceMap,gt=vt&&!!x.iridescenceThicknessMap,X=me&&!!x.sheenColorMap,z=me&&!!x.sheenRoughnessMap,k=!!x.specularMap,Q=!!x.specularColorMap,st=!!x.specularIntensityMap,A=Ot&&!!x.transmissionMap,J=Ot&&!!x.thicknessMap,et=!!x.gradientMap,rt=!!x.alphaMap,ct=x.alphaTest>0,lt=!!x.alphaHash,Ct=!!x.extensions;let at=Qn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(at=i.toneMapping);const Ut=jt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Mt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:At,fragmentShader:$,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Re,batchingColor:Re&&F._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&F.instanceColor!==null,instancingMorph:Vt&&F.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:Zt,envMap:Me,envMapMode:Me&&L.mapping,envMapPMREM:jt,envMapMaxLod:jt?Ut.length-1:null,envMapSize:jt?Ut[0].width:null,aoMap:Be,lightMap:we,bumpMap:an,normalMap:pe,displacementMap:Ce,emissiveMap:Fe,normalMapObjectSpace:pe&&x.normalMapType===Gu,normalMapTangentSpace:pe&&x.normalMapType===yo,packedNormalMap:pe&&x.normalMapType===yo&&tx(x.normalMap.format),metalnessMap:tn,roughnessMap:on,anisotropy:ln,anisotropyMap:Ht,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:Ne,diffuseRoughnessMap:ot,dispersion:_e,retroreflection:Se,iridescence:vt,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:me,sheenColorMap:X,sheenRoughnessMap:z,specularMap:k,specularColorMap:Q,specularIntensityMap:st,transmission:Ot,transmissionMap:A,thicknessMap:J,gradientMap:et,opaque:x.transparent===!1&&x.blending===ws&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:ct,alphaHash:lt,combine:x.combine,mapUv:Bt&&f(x.map.channel),aoMapUv:Be&&f(x.aoMap.channel),lightMapUv:we&&f(x.lightMap.channel),bumpMapUv:an&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:Ce&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:tn&&f(x.metalnessMap.channel),roughnessMapUv:on&&f(x.roughnessMap.channel),anisotropyMapUv:Ht&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:X&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(x.sheenRoughnessMap.channel),specularMapUv:k&&f(x.specularMap.channel),specularColorMapUv:Q&&f(x.specularColorMap.channel),specularIntensityMapUv:st&&f(x.specularIntensityMap.channel),transmissionMapUv:A&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:rt&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(pe||ln),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Bt||rt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:xt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Cn,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ct&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&x.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Mt.vertexUv1s=o.has(1),Mt.vertexUv2s=o.has(2),Mt.vertexUv3s=o.has(3),o.clear(),Mt}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const S=u[x.type];let P;if(S){const C=Un[S];P=Md.clone(C.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Kg(i,S,x,s),c.push(P),h.set(S,P)),P}function y(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function nx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Sc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function l(u,f,p,_,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function o(u,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);const M=l(u,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,f,p,_,m,g){const v=l(u,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||ix),n.length>1&&n.sort(f||Sc),s.length>1&&s.sort(f||Sc)}function d(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function sx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new yc,i.set(n,[a])):s>=r.length?(a=new yc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Kt};break;case"SpotLight":e={position:new O,direction:new O,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function ax(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ox=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){const t=new rx,e=ax(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new xe,a=new xe;function l(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,T=0,E=0,x=0,S=0,P=0;c.sort(lx);for(let F=0,D=c.length;F<D;F++){const I=c[F],V=I.color,Z=I.intensity,tt=I.distance;let L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bi?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*Z,d+=V.g*Z,u+=V.b*Z;else if(I.isSunLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,q=e.get(I);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=L;const it=W.getViewportCount();for(let xt=0;xt<it;xt++)n.sunShadowMatrix[_+xt]=W.getMatrix(xt),n.sunShadowCascade[_+xt]=W._cascadeData[xt];_+=it,p++}n.sun[f]=H,f++}else if(I.isDirectionalLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,q=e.get(I);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=H,m++}else if(I.isSpotLight){const H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(V).multiplyScalar(Z),H.distance=tt,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[v]=H;const W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=W.matrix,I.castShadow){const q=e.get(I);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=L,x++}v++}else if(I.isRectAreaLight){const H=t.get(I);H.color.copy(V).multiplyScalar(Z),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=H,M++}else if(I.isPointLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){const W=I.shadow,q=e.get(I);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=H,g++}else if(I.isHemisphereLight){const H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(Z),H.groundColor.copy(I.groundColor).multiplyScalar(Z),n.hemi[y]=H,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==E||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=E,C.numSpotShadows=x,C.numSpotMaps=S,n.version=ox++)}function o(c,h){let d=0,u=0,f=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),d++}else if(y.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(y.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function Ec(i){const t=new cx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function hx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let l;return a===void 0?(l=new Ec(i),t.set(s,[l])):r>=a.length?(l=new Ec(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,dx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],px=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],bc=new xe,gs=new O,Ia=new O;function mx(i,t,e){let n=new Us;const s=new yt,r=new yt,a=new Ae,l=new bd,o=new wd,c={},h=e.maxTextureSize,d={[yi]:fn,[fn]:yi,[Cn]:Cn},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new je;p.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===_u&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);const P=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=g!==this.type;I&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=E.length;V<Z;V++){const tt=E[V],L=tt.shadow;if(L===void 0){Wt("WebGLShadowMap:",tt,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const H=L.getFrameExtents();s.multiply(H),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,L.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=W,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===vs){if(tt.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new On(s.x,s.y,{format:bi,type:Bn,minFilter:un,magFilter:un,generateMipmaps:!1}),L.map.texture.name=tt.name+".shadowMap",L.map.depthTexture=new ts(s.x,s.y,xn),L.map.depthTexture.name=tt.name+".shadowMapDepth",L.map.depthTexture.format=ti,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ie,L.map.depthTexture.magFilter=Ie}else tt.isPointLight?(L.map=new Qo(s.x),L.map.depthTexture=new mh(s.x,zn)):(L.map=new On(s.x,s.y),L.map.depthTexture=new ts(s.x,s.y,zn)),L.map.depthTexture.name=tt.name+".shadowMap",L.map.depthTexture.format=ti,this.type===bs?(L.map.depthTexture.compareFunction=W?nh:eh,L.map.depthTexture.minFilter=un,L.map.depthTexture.magFilter=un):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ie,L.map.depthTexture.magFilter=Ie);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);const q=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();tt.isPointLight!==!0&&L.updateMatrices(tt,S);const it=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let xt=0;xt<q;xt++){const At=L.getCamera(xt);if(tt.isPointLight){const $=L.camera,ut=L.matrix,Et=tt.distance||$.far;Et!==$.far&&($.far=Et,$.updateProjectionMatrix()),gs.setFromMatrixPosition(tt.matrixWorld),$.position.copy(gs),Ia.copy($.position),Ia.add(dx[xt]),$.up.copy(px[xt]),$.lookAt(Ia),$.updateMatrixWorld(),ut.makeTranslation(-gs.x,-gs.y,-gs.z),bc.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L._frustum.setFromProjectionMatrix(bc,$.coordinateSystem,$.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(L.map),i.clear());const $=L.getViewport(xt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}n=L.getFrustum(xt),y(x,S,At,tt,it,this.type)}L.isPointLightShadow!==!0&&this.type===vs&&v(L,S),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,F)};function v(E,x){const S=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new On(s.x,s.y,{format:bi,type:Bn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function M(E,x,S,P){let C=null;const F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?o:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const D=C.uuid,I=x.uuid;let V=c[D];V===void 0&&(V={},c[D]=V);let Z=V[I];Z===void 0&&(Z=C.clone(),V[I]=Z,x.addEventListener("dispose",T)),C=Z}if(C.visible=x.visible,C.wireframe=x.wireframe,P===vs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const D=i.properties.get(C);D.light=S}return C}function y(E,x,S,P,C,F){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===vs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const V=t.update(E),Z=E.material;if(Array.isArray(Z)){const tt=V.groups;for(let L=0,H=tt.length;L<H;L++){const W=tt[L],q=Z[W.materialIndex];if(q&&q.visible){const it=M(E,q,P,F);E.onBeforeShadow(i,E,x,S,V,it,W),i.renderBufferDirect(S,null,V,it,E,W),E.onAfterShadow(i,E,x,S,V,it,W)}}}else if(Z.visible){const tt=M(E,Z,P,F);E.onBeforeShadow(i,E,x,S,V,tt,null),i.renderBufferDirect(S,null,V,tt,E,null),E.onAfterShadow(i,E,x,S,V,tt,null)}}const I=E.children;for(let V=0,Z=I.length;V<Z;V++)y(I[V],x,S,P,C,F)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const P=c[S],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function gx(i,t){function e(){let A=!1;const J=new Ae;let et=null;const rt=new Ae(0,0,0,0);return{setMask:function(ct){et!==ct&&!A&&(i.colorMask(ct,ct,ct,ct),et=ct)},setLocked:function(ct){A=ct},setClear:function(ct,lt,Ct,at,Ut){Ut===!0&&(ct*=at,lt*=at,Ct*=at),J.set(ct,lt,Ct,at),rt.equals(J)===!1&&(i.clearColor(ct,lt,Ct,at),rt.copy(J))},reset:function(){A=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let A=!1,J=!1,et=null,rt=null,ct=null;return{setReversed:function(lt){if(J!==lt){const Ct=t.get("EXT_clip_control");lt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),J=lt;const at=ct;ct=null,this.setClear(at)}},getReversed:function(){return J},setTest:function(lt){lt?dt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(lt){et!==lt&&!A&&(i.depthMask(lt),et=lt)},setFunc:function(lt){if(J&&(lt=$u[lt]),rt!==lt){switch(lt){case Oa:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=lt}},setLocked:function(lt){A=lt},setClear:function(lt){ct!==lt&&(ct=lt,J&&(lt=1-lt),i.clearDepth(lt))},reset:function(){A=!1,et=null,rt=null,ct=null,J=!1}}}function s(){let A=!1,J=null,et=null,rt=null,ct=null,lt=null,Ct=null,at=null,Ut=null;return{setTest:function(Mt){A||(Mt?dt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Mt){J!==Mt&&!A&&(i.stencilMask(Mt),J=Mt)},setFunc:function(Mt,j,ft){(et!==Mt||rt!==j||ct!==ft)&&(i.stencilFunc(Mt,j,ft),et=Mt,rt=j,ct=ft)},setOp:function(Mt,j,ft){(lt!==Mt||Ct!==j||at!==ft)&&(i.stencilOp(Mt,j,ft),lt=Mt,Ct=j,at=ft)},setLocked:function(Mt){A=Mt},setClear:function(Mt){Ut!==Mt&&(i.clearStencil(Mt),Ut=Mt)},reset:function(){A=!1,J=null,et=null,rt=null,ct=null,lt=null,Ct=null,at=null,Ut=null}}}const r=new e,a=new n,l=new s;let o={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,T=null,E=null,x=null,S=new Kt(0,0,0),P=0,C=!1,F=null,D=null,I=null,V=null,Z=null;const tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,H=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),L=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),L=H>=2);let q=null,it={};const xt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),$=new Ae().fromArray(xt),ut=new Ae().fromArray(At);function Et(A,J,et,rt){const ct=new Uint8Array(4),lt=i.createTexture();i.bindTexture(A,lt),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<et;Ct++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(J+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return lt}const Pt={};Pt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Ls),pe(!1),Ce(fl),dt(i.CULL_FACE),we(Ki);function dt(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function Vt(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function Re(A,J){return A===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[A]===J?!1:(i.bindFramebuffer(A,J),u[A]=J,!0)}function Bt(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),u[A]||null}function Zt(A,J){let et=p,rt=!1;if(A){et=f.get(J),et===void 0&&(et=[],f.set(J,et));const ct=A.textures;if(et.length!==ct.length||et[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ct=ct.length;lt<Ct;lt++)et[lt]=i.COLOR_ATTACHMENT0+lt;et.length=ct.length,rt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,rt=!0);rt&&i.drawBuffers(et)}function Me(A){return _!==A?(i.useProgram(A),_=A,!0):!1}const jt={[Ji]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};jt[yu]=i.MIN,jt[Eu]=i.MAX;const Be={[bu]:i.ZERO,[wu]:i.ONE,[Tu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Au]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function we(A,J,et,rt,ct,lt,Ct,at,Ut,Mt){if(A===Ki){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),A!==vu){if(A!==g||Mt!==C){if((v!==Ji||T!==Ji)&&(i.blendEquation(i.FUNC_ADD),v=Ji,T=Ji),Mt)switch(A){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",A);break}else switch(A){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",A);break}M=null,y=null,E=null,x=null,S.set(0,0,0),P=0,g=A,C=Mt}return}ct=ct||J,lt=lt||et,Ct=Ct||rt,(J!==v||ct!==T)&&(i.blendEquationSeparate(jt[J],jt[ct]),v=J,T=ct),(et!==M||rt!==y||lt!==E||Ct!==x)&&(i.blendFuncSeparate(Be[et],Be[rt],Be[lt],Be[Ct]),M=et,y=rt,E=lt,x=Ct),(at.equals(S)===!1||Ut!==P)&&(i.blendColor(at.r,at.g,at.b,Ut),S.copy(at),P=Ut),g=A,C=!1}function an(A,J){A.side===Cn?Vt(i.CULL_FACE):dt(i.CULL_FACE);let et=A.side===fn;J&&(et=!et),pe(et),A.blending===ws&&A.transparent===!1?we(Ki):we(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);const rt=A.stencilWrite;l.setTest(rt),rt&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),tn(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(A){F!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),F=A)}function Ce(A){A!==gu?(dt(i.CULL_FACE),A!==D&&(A===fl?i.cullFace(i.BACK):A===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),D=A}function Fe(A){A!==I&&(L&&i.lineWidth(A),I=A)}function tn(A,J,et){A?(dt(i.POLYGON_OFFSET_FILL),(V!==J||Z!==et)&&(V=J,Z=et,a.getReversed()&&(J=-J,et=-et),i.polygonOffset(J,et))):Vt(i.POLYGON_OFFSET_FILL)}function on(A){A?dt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function ln(A){A===void 0&&(A=i.TEXTURE0+tt-1),q!==A&&(i.activeTexture(A),q=A)}function B(A,J,et){et===void 0&&(q===null?et=i.TEXTURE0+tt-1:et=q);let rt=it[et];rt===void 0&&(rt={type:void 0,texture:void 0},it[et]=rt),(rt.type!==A||rt.texture!==J)&&(q!==et&&(i.activeTexture(et),q=et),i.bindTexture(A,J||Pt[A]),rt.type=A,rt.texture=J)}function Ne(){const A=it[q];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(A){le("WebGLState:",A)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(A){le("WebGLState:",A)}}function vt(){try{i.texSubImage2D(...arguments)}catch(A){le("WebGLState:",A)}}function me(){try{i.texSubImage3D(...arguments)}catch(A){le("WebGLState:",A)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(A){le("WebGLState:",A)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(A){le("WebGLState:",A)}}function R(){try{i.texStorage2D(...arguments)}catch(A){le("WebGLState:",A)}}function w(){try{i.texStorage3D(...arguments)}catch(A){le("WebGLState:",A)}}function Y(){try{i.texImage2D(...arguments)}catch(A){le("WebGLState:",A)}}function ot(){try{i.texImage3D(...arguments)}catch(A){le("WebGLState:",A)}}function nt(A){return d[A]!==void 0?d[A]:i.getParameter(A)}function gt(A,J){d[A]!==J&&(i.pixelStorei(A,J),d[A]=J)}function X(A){$.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),$.copy(A))}function z(A){ut.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),ut.copy(A))}function k(A,J){let et=c.get(J);et===void 0&&(et=new WeakMap,c.set(J,et));let rt=et.get(A);rt===void 0&&(rt=i.getUniformBlockIndex(J,A.name),i.uniformBlockBinding(J,rt,rt),et.set(A,rt))}function Q(A,J,et){const ct=c.get(J).get(A);o[ct]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,et),o[ct]=et)}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,it={},u={},o={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,T=null,E=null,x=null,S=new Kt(0,0,0),P=0,C=!1,F=null,D=null,I=null,V=null,Z=null,$.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:dt,disable:Vt,bindFramebuffer:Re,getBoundFramebuffer:Bt,drawBuffers:Zt,useProgram:Me,setBlending:we,setMaterial:an,setFlipSided:pe,setCullFace:Ce,setLineWidth:Fe,setPolygonOffset:tn,setScissorTest:on,activeTexture:ln,bindTexture:B,unbindTexture:Ne,compressedTexImage2D:_e,compressedTexImage3D:Se,texImage2D:Y,texImage3D:ot,pixelStorei:gt,getParameter:nt,updateUBOMapping:k,uniformBlockBinding:Q,texStorage2D:R,texStorage3D:w,texSubImage2D:vt,texSubImage3D:me,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ht,scissor:X,viewport:z,reset:st}}function xx(i,t,e,n,s,r,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):Nr("canvas")}function v(R,w,Y){let ot=1;const nt=Ht(R);if((nt.width>Y||nt.height>Y)&&(ot=Y/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const gt=Math.floor(ot*nt.width),X=Math.floor(ot*nt.height);u===void 0&&(u=g(gt,X));const z=w?g(gt,X):u;return z.width=gt,z.height=X,z.getContext("2d").drawImage(R,0,0,gt,X),Wt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+X+")."),z}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function M(R){return R.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,w,Y,ot,nt,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X;ot&&(X=t.get("EXT_texture_norm16"),X||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=w;if(w===i.RED&&(Y===i.FLOAT&&(z=i.R32F),Y===i.HALF_FLOAT&&(z=i.R16F),Y===i.UNSIGNED_BYTE&&(z=i.R8),Y===i.UNSIGNED_SHORT&&X&&(z=X.R16_EXT),Y===i.SHORT&&X&&(z=X.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(z=i.R8UI),Y===i.UNSIGNED_SHORT&&(z=i.R16UI),Y===i.UNSIGNED_INT&&(z=i.R32UI),Y===i.BYTE&&(z=i.R8I),Y===i.SHORT&&(z=i.R16I),Y===i.INT&&(z=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(z=i.RG32F),Y===i.HALF_FLOAT&&(z=i.RG16F),Y===i.UNSIGNED_BYTE&&(z=i.RG8),Y===i.UNSIGNED_SHORT&&X&&(z=X.RG16_EXT),Y===i.SHORT&&X&&(z=X.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(z=i.RG8UI),Y===i.UNSIGNED_SHORT&&(z=i.RG16UI),Y===i.UNSIGNED_INT&&(z=i.RG32UI),Y===i.BYTE&&(z=i.RG8I),Y===i.SHORT&&(z=i.RG16I),Y===i.INT&&(z=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(z=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(z=i.RGB16UI),Y===i.UNSIGNED_INT&&(z=i.RGB32UI),Y===i.BYTE&&(z=i.RGB8I),Y===i.SHORT&&(z=i.RGB16I),Y===i.INT&&(z=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),Y===i.UNSIGNED_INT&&(z=i.RGBA32UI),Y===i.BYTE&&(z=i.RGBA8I),Y===i.SHORT&&(z=i.RGBA16I),Y===i.INT&&(z=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&X&&(z=X.RGB16_EXT),Y===i.SHORT&&X&&(z=X.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),w===i.RGBA){const k=gt?Ir:ae.getTransfer(nt);Y===i.FLOAT&&(z=i.RGBA32F),Y===i.HALF_FLOAT&&(z=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(z=k===ge?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&X&&(z=X.RGBA16_EXT),Y===i.SHORT&&X&&(z=X.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function x(R,w){let Y;return R?w===null||w===zn||w===ji?Y=i.DEPTH24_STENCIL8:w===xn?Y=i.DEPTH32F_STENCIL8:w===Ds&&(Y=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zn||w===ji?Y=i.DEPTH_COMPONENT24:w===xn?Y=i.DEPTH_COMPONENT32F:w===Ds&&(Y=i.DEPTH_COMPONENT16),Y}function S(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ie&&R.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){const w=new WeakRef(R);n.get(R).__ref=w,p.add(w),_.register(R,w,w)}function C(R){const w=n.get(R).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function F(R){I(R.target)}function D(R){V(R.target)}function I(R){R.removeEventListener("dispose",F),C(R),tt(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function V(R){R.removeEventListener("dispose",D),C(R),H(R)}function Z(){for(const R of p){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):I(w))}p.clear(),d.clear()}function tt(R){const w=n.get(R);if(w.__webglInit===void 0)return;const Y=R.source,ot=f.get(Y);if(ot){const nt=ot[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&L(R),Object.keys(ot).length===0&&f.delete(Y)}n.remove(R)}function L(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const Y=R.source,ot=f.get(Y);delete ot[w.__cacheKey],a.memory.textures--}function H(R){const w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Y=R.depthTexture;if(Y&&Y.renderTarget===R&&I(Y),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let gt=0;gt<w.__webglFramebuffer[nt].length;gt++)i.deleteFramebuffer(w.__webglFramebuffer[nt][gt]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ot=R.textures;for(let nt=0,gt=ot.length;nt<gt;nt++){const X=n.get(ot[nt]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(R)}let W=0;function q(){W=0}function it(){return W}function xt(R){W=R}function At(){const R=W;return R>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function $(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ut(R,w){const Y=n.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){const ot=R.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(Y,R,w);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function Et(R,w){const Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){we(Y,R,w);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function Pt(R,w){const Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){we(Y,R,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function dt(R,w){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){an(Y,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}const Vt={[Cr]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},Re={[Ie]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Bu]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Bt={[Vu]:i.NEVER,[ih]:i.ALWAYS,[Wu]:i.LESS,[eh]:i.LEQUAL,[Xu]:i.EQUAL,[nh]:i.GEQUAL,[qu]:i.GREATER,[Yu]:i.NOTEQUAL};function Zt(R,w){let Y=w.magFilter,ot=w.minFilter;if(w.type===xn&&w.format!==ti&&w.format!==Zn&&t.has("OES_texture_float_linear")===!1&&((Y!==Ie||ot!==Ie&&ot!==ia)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ie,ot=ot!==Ie&&ot!==un&&w.mipmaps.length>0?ia:Ie),i.texParameteri(R,i.TEXTURE_WRAP_S,Vt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Vt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Vt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Re[Y]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Re[ot]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ie||w.minFilter!==gl&&w.minFilter!==Qi||w.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Me(R,w){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",F),P(w));const ot=w.source;let nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));const gt=$(w);if(gt!==R.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),nt[gt].usedTimes++;const X=nt[R.__cacheKey];X!==void 0&&(nt[R.__cacheKey].usedTimes--,X.usedTimes===0&&L(w)),R.__cacheKey=gt,R.__webglTexture=nt[gt].texture}return Y}function jt(R,w,Y){return Math.floor(Math.floor(R/Y)/w)}function Be(R,w,Y,ot){const gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,ot,w.data);else{gt.sort((st,A)=>st.start-A.start);let X=0;for(let st=1;st<gt.length;st++){const A=gt[X],J=gt[st],et=A.start+A.count,rt=jt(J.start,w.width,4),ct=jt(A.start,w.width,4);J.start<=et+1&&rt===ct&&jt(J.start+J.count-1,w.width,4)===rt?A.count=Math.max(A.count,J.start+J.count-A.start):(++X,gt[X]=J)}gt.length=X+1;const z=e.getParameter(i.UNPACK_ROW_LENGTH),k=e.getParameter(i.UNPACK_SKIP_PIXELS),Q=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let st=0,A=gt.length;st<A;st++){const J=gt[st],et=Math.floor(J.start/4),rt=Math.ceil(J.count/4),ct=et%w.width,lt=Math.floor(et/w.width),Ct=rt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(i.TEXTURE_2D,0,ct,lt,Ct,at,Y,ot,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function we(R,w,Y){let ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=i.TEXTURE_3D);const nt=Me(R,w),gt=w.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+Y);const X=n.get(gt);if(gt.version!==X.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const at=ae.getPrimaries(ae.workingColorSpace),Ut=w.colorSpace===oi?null:ae.getPrimaries(w.colorSpace),Mt=w.colorSpace===oi||at===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let k=v(w.image,!1,s.maxTextureSize);k=Ot(w,k);const Q=r.convert(w.format,w.colorSpace),st=r.convert(w.type);let A=E(w.internalFormat,Q,st,w.normalized,w.colorSpace,w.isVideoTexture);Zt(ot,w);let J;const et=w.mipmaps,rt=w.isVideoTexture!==!0,ct=X.__version===void 0||nt===!0,lt=gt.dataReady,Ct=S(w,k);if(w.isDepthTexture)A=x(w.format===Zn,w.type),ct&&(rt?e.texStorage2D(i.TEXTURE_2D,1,A,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,A,k.width,k.height,0,Q,st,null));else if(w.isDataTexture)if(et.length>0){rt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,A,et[0].width,et[0].height);for(let at=0,Ut=et.length;at<Ut;at++)J=et[at],rt?lt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,Q,st,J.data):e.texImage2D(i.TEXTURE_2D,at,A,J.width,J.height,0,Q,st,J.data);w.generateMipmaps=!1}else rt?(ct&&e.texStorage2D(i.TEXTURE_2D,Ct,A,k.width,k.height),lt&&Be(w,k,Q,st)):e.texImage2D(i.TEXTURE_2D,0,A,k.width,k.height,0,Q,st,k.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,A,et[0].width,et[0].height,k.depth);for(let at=0,Ut=et.length;at<Ut;at++)if(J=et[at],w.format!==Fn)if(Q!==null)if(rt){if(lt)if(w.layerUpdates.size>0){const Mt=ic(J.width,J.height,w.format,w.type);for(const j of w.layerUpdates){const ft=J.data.subarray(j*Mt/J.data.BYTES_PER_ELEMENT,(j+1)*Mt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,j,J.width,J.height,1,Q,ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,k.depth,Q,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,A,J.width,J.height,k.depth,0,J.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,k.depth,Q,st,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,A,J.width,J.height,k.depth,0,Q,st,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,A,et[0].width,et[0].height);for(let at=0,Ut=et.length;at<Ut;at++)J=et[at],w.format!==Fn?Q!==null?rt?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,Q,J.data):e.compressedTexImage2D(i.TEXTURE_2D,at,A,J.width,J.height,0,J.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?lt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,Q,st,J.data):e.texImage2D(i.TEXTURE_2D,at,A,J.width,J.height,0,Q,st,J.data)}else if(w.isDataArrayTexture)if(rt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,A,k.width,k.height,k.depth),lt)if(w.layerUpdates.size>0){const at=ic(k.width,k.height,w.format,w.type);for(const Ut of w.layerUpdates){const Mt=k.data.subarray(Ut*at/k.data.BYTES_PER_ELEMENT,(Ut+1)*at/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,k.width,k.height,1,Q,st,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,Q,st,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,A,k.width,k.height,k.depth,0,Q,st,k.data);else if(w.isData3DTexture)rt?(ct&&e.texStorage3D(i.TEXTURE_3D,Ct,A,k.width,k.height,k.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,Q,st,k.data)):e.texImage3D(i.TEXTURE_3D,0,A,k.width,k.height,k.depth,0,Q,st,k.data);else if(w.isFramebufferTexture){if(ct)if(rt)e.texStorage2D(i.TEXTURE_2D,Ct,A,k.width,k.height);else{let at=k.width,Ut=k.height;for(let Mt=0;Mt<Ct;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,A,at,Ut,0,Q,st,null),at>>=1,Ut>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==at){at.appendChild(k),d.add(w),at.onpaint=ft=>{const St=ft.changedElements;for(const Tt of d)St.includes(Tt.image)&&(Tt.needsUpdate=!0)},at.requestPaint();return}let Ut;try{Ut=at.getElementImageDefaultSize(k)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;at.requestPaint();return}const Mt=Math.ceil(Ut.width),j=Math.ceil(Ut.height);if(Mt===0||j===0)return;(ct||R.__width!==Mt||R.__height!==j)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Mt,j,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Mt,R.__height=j),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,k,{width:Mt,height:j}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&ct){const at=Ht(et[0]);e.texStorage2D(i.TEXTURE_2D,Ct,A,at.width,at.height)}for(let at=0,Ut=et.length;at<Ut;at++)J=et[at],rt?lt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Q,st,J):e.texImage2D(i.TEXTURE_2D,at,A,Q,st,J);w.generateMipmaps=!1}else if(rt){if(ct){const at=Ht(k);e.texStorage2D(i.TEXTURE_2D,Ct,A,at.width,at.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,st,k)}else e.texImage2D(i.TEXTURE_2D,0,A,Q,st,k);M(w)&&w.mipmapsAutoUpdate===!0&&y(ot),X.__version=gt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function an(R,w,Y){if(w.image.length!==6)return;const ot=Me(R,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);const gt=n.get(nt);if(nt.version!==gt.__version||ot===!0){e.activeTexture(i.TEXTURE0+Y);const X=ae.getPrimaries(ae.workingColorSpace),z=w.colorSpace===oi?null:ae.getPrimaries(w.colorSpace),k=w.colorSpace===oi||X===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const Q=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,A=[];for(let j=0;j<6;j++)!Q&&!st?A[j]=v(w.image[j],!0,s.maxCubemapSize):A[j]=st?w.image[j].image:w.image[j],A[j]=Ot(w,A[j]);const J=A[0],et=r.convert(w.format,w.colorSpace),rt=r.convert(w.type);let ct=E(w.internalFormat,et,rt,w.normalized,w.colorSpace);const lt=w.isVideoTexture!==!0,Ct=gt.__version===void 0||ot===!0,at=nt.dataReady;let Ut=S(w,J);Zt(i.TEXTURE_CUBE_MAP,w);let Mt;if(w.isDepthTexture){if(ct=x(w.format===Zn,w.type),Ct)if(lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,J.width,J.height);else for(let j=0;j<6;j++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ct,J.width,J.height,0,et,rt,null)}else if(Q){lt&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,J.width,J.height);for(let j=0;j<6;j++){Mt=A[j].mipmaps;for(let ft=0;ft<Mt.length;ft++){const St=Mt[ft];w.format!==Fn?et!==null?lt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,St.width,St.height,et,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,ct,St.width,St.height,0,St.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,St.width,St.height,et,rt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,ct,St.width,St.height,0,et,rt,St.data)}}}else{if(Mt=w.mipmaps,lt&&Ct){Mt.length>0&&Ut++;const j=Ht(A[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,j.width,j.height)}for(let j=0;j<6;j++)if(st){lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,A[j].width,A[j].height,et,rt,A[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ct,A[j].width,A[j].height,0,et,rt,A[j].data);for(let ft=0;ft<Mt.length;ft++){const Tt=Mt[ft].image[j].image;lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Tt.width,Tt.height,et,rt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,ct,Tt.width,Tt.height,0,et,rt,Tt.data)}}else{lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,et,rt,A[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ct,et,rt,A[j]);for(let ft=0;ft<Mt.length;ft++){const St=Mt[ft];lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,et,rt,St.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,ct,et,rt,St.image[j])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),gt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pe(R,w,Y,ot,nt,gt){const X=r.convert(Y.format,Y.colorSpace),z=r.convert(Y.type),k=E(Y.internalFormat,X,z,Y.normalized,Y.colorSpace),Q=n.get(w),st=n.get(Y);if(st.__renderTarget=w,!Q.__hasExternalTextures){const A=Math.max(1,w.width>>gt),J=Math.max(1,w.height>>gt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,k,A,J,w.depth,0,X,z,null):e.texImage2D(nt,gt,k,A,J,0,X,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),vt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,st.__webglTexture,0,Se(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,st.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const ot=w.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,gt=x(w.stencilBuffer,nt),X=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(w),gt,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(w),gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,R)}else{const ot=w.textures;for(let nt=0;nt<ot.length;nt++){const gt=ot[nt],X=r.convert(gt.format,gt.colorSpace),z=r.convert(gt.type),k=E(gt.internalFormat,X,z,gt.normalized,gt.colorSpace);vt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(w),k,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(w),k,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,k,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(R,w,Y){const ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=n.get(w.depthTexture);nt.__renderTarget=w;const gt=ot?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||gt.width!==w.width||gt.height!==w.height)&&(gt.width=w.width,gt.height=w.height,w.depthTexture.needsUpdate=!0),ot?dt(w.depthTexture,0):ut(w.depthTexture,0);const X=nt.__webglTexture,z=Se(w),k=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Q=w.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ti)vt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,k,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,Q,k,X,0);else if(w.depthTexture.format===Zn)vt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,k,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,Q,k,X,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(R){const w=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=ot}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ot=0;ot<6;ot++)Fe(w.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Fe(w.__webglFramebuffer[0],R,0):Fe(w.__webglFramebuffer,R,0);else if(Y){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ce(w.__webglDepthbuffer[ot],R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ce(w.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(R,w,Y){const ot=n.get(R);w!==void 0&&pe(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&tn(R)}function ln(R){const w=R.texture,Y=n.get(R),ot=n.get(w);R.addEventListener("dispose",D),P(R);const nt=R.textures,gt=R.isWebGLCubeRenderTarget===!0,X=nt.length>1;if(X||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=w.version,a.memory.textures++),gt){Y.__webglFramebuffer=[];for(let z=0;z<6;z++)if(w.mipmaps.length>0){Y.__webglFramebuffer[z]=[];for(let k=0;k<w.mipmaps.length;k++)Y.__webglFramebuffer[z][k]=i.createFramebuffer()}else Y.__webglFramebuffer[z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let z=0;z<w.mipmaps.length;z++)Y.__webglFramebuffer[z]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(X)for(let z=0,k=nt.length;z<k;z++){const Q=n.get(nt[z]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&vt(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let z=0;z<nt.length;z++){const k=nt[z];Y.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[z]);const Q=r.convert(k.format,k.colorSpace),st=r.convert(k.type),A=E(k.internalFormat,Q,st,k.normalized,k.colorSpace,R.isXRRenderTarget===!0),J=Se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,A,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,Y.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,w);for(let z=0;z<6;z++)if(w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)pe(Y.__webglFramebuffer[z][k],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,k);else pe(Y.__webglFramebuffer[z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);M(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(X){for(let z=0,k=nt.length;z<k;z++){const Q=nt[z],st=n.get(Q);let A=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(A=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(A,st.__webglTexture),Zt(A,Q),pe(Y.__webglFramebuffer,R,Q,i.COLOR_ATTACHMENT0+z,A,0),M(Q)&&y(A)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,ot.__webglTexture),Zt(z,w),w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)pe(Y.__webglFramebuffer[k],R,w,i.COLOR_ATTACHMENT0,z,k);else pe(Y.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,z,0);M(w)?y(z):w.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&tn(R)}function B(R){const w=R.textures;for(let Y=0,ot=w.length;Y<ot;Y++){const nt=w[Y];if(M(nt)&&nt.mipmapsAutoUpdate===!0){const gt=T(R),X=n.get(nt).__webglTexture;e.bindTexture(gt,X),y(gt),e.unbindTexture()}}}const Ne=[];function _e(R){if(R.samples>0){if(vt(R)===!1){const w=R.textures,Y=R.width,ot=R.height;let nt=i.COLOR_BUFFER_BIT;const gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(R),z=w.length>1;if(z)for(let Q=0;Q<w.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let Q=0;Q<w.length;Q++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const st=n.get(w[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,nt,i.NEAREST),o===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+Q),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ne.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let Q=0;Q<w.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const st=n.get(w[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Se(R){return Math.min(s.maxSamples,R.samples)}function vt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ot(R,w){const Y=R.colorSpace,ot=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Dr&&Y!==oi&&(ae.getTransfer(Y)===ge?(ot!==Fn||nt!==gn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",Y)),w}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=q,this.getTextureUnits=it,this.setTextureUnits=xt,this.setTexture2D=ut,this.setTexture2DArray=Et,this.setTexture3D=Pt,this.setTextureCube=dt,this.rebindTextures=on,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=vt,this.dispose=Z}function _x(i,t){function e(n,s=oi){let r;const a=ae.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===th)return i.RGB;if(n===Fn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===br||n===wr||n===Tr||n===Ar)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===$a||n===Qa||n===ja||n===Pr||n===to)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Ka)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pr)return r.COMPRESSED_RG11_EAC;if(n===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===io)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===so)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===xo||n===_o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===Mo||n===Lr||n===So)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`;class Sx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new gh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fi({vertexShader:vx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yx extends Ti{constructor(t,e){super();const n=this;let s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",m=new Sx,g={},v=e.getContextAttributes();let M=null,y=null;const T=[],E=[],x=new yt;let S=null,P=null;const C=new Rn;C.viewport=new Ae;const F=new Rn;F.viewport=new Ae;const D=[C,F],I=new Pd;let V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=T[$];return ut===void 0&&(ut=new fa,T[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=T[$];return ut===void 0&&(ut=new fa,T[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=T[$];return ut===void 0&&(ut=new fa,T[$]=ut),ut.getHandSpace()};function tt($){const ut=E.indexOf($.inputSource);if(ut===-1)return;const Et=T[ut];Et!==void 0&&(Et.update($.inputSource,$.frame,c||a),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",H);for(let $=0;$<T.length;$++){const ut=E[$];ut!==null&&(E[$]=null,T[$].disconnect(ut))}V=null,Z=null,m.reset();for(const $ in g)delete g[$];if(t.setRenderTarget(M),f=null,u=null,d=null,s=null,y=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",L),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Pt=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?Zn:ti,Pt=v.stencil?ji:zn);const Vt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new On(u.textureWidth,u.textureHeight,{format:Fn,type:gn,depthTexture:new ts(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new On(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H($){for(let ut=0;ut<$.removed.length;ut++){const Et=$.removed[ut],Pt=E.indexOf(Et);Pt>=0&&(E[Pt]=null,T[Pt].disconnect(Et))}for(let ut=0;ut<$.added.length;ut++){const Et=$.added[ut];let Pt=E.indexOf(Et);if(Pt===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=E.length){E.push(Et),Pt=Vt;break}else if(E[Vt]===null){E[Vt]=Et,Pt=Vt;break}if(Pt===-1)break}const dt=T[Pt];dt&&dt.connect(Et)}}function W($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,Et=$.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),I.near=F.near=C.near=ut,I.far=F.far=C.far=Et,(V!==I.near||Z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,Z=I.far),I.layers.mask=$.layers.mask|6,C.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;const Pt=$.parent,dt=I.cameras;W(I,Pt);for(let Vt=0;Vt<dt.length;Vt++)W(dt[Vt],Pt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),q($,I,Pt)};function q($,ut,Et){Et===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ns*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return o},this.setFoveation=function($){o=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return g[$]};let it=null;function xt($,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Pt=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,Pt=!0);for(let Bt=0;Bt<Et.length;Bt++){const Zt=Et[Bt];let Me=null;if(f!==null)Me=f.getViewport(Zt);else{const Be=d.getViewSubImage(u,Zt);Me=Be.viewport,Bt===0&&(t.setRenderTargetTextures(y,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(y))}let jt=D[Bt];jt===void 0&&(jt=new Rn,jt.layers.enable(Bt),jt.viewport=new Ae,D[Bt]=jt),jt.matrix.fromArray(Zt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Zt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Me.x,Me.y,Me.width,Me.height),Bt===0&&(I.matrix.copy(jt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pt===!0&&I.cameras.push(jt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Bt=d.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<Et.length;Bt++){const Zt=Et[Bt].camera;if(Zt){let Me=g[Zt];Me||(Me=new gh,g[Zt]=Me);const jt=d.getCameraImage(Zt);Me.sourceTexture=jt}}}}for(let Et=0;Et<T.length;Et++){const Pt=E[Et],dt=T[Et];Pt!==null&&dt!==void 0&&dt.update(Pt,ut,c||a)}it&&it($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}const At=new Ch;At.setAnimationLoop(xt),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}}const Ex=new xe,kh=new Yt;kh.set(-1,0,0,0,1,0,0,0,1);function bx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,wh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={};function a(v,M){const y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function l(v,M){let y=s[v.id];y===void 0&&(p(v),y=o(v),s[v.id]=y,v.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(v,T);const E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function o(v){const M=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){const M=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,x=y.length;E<x;E++){const S=y[E];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],E,P,T);else h(S,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,T){if(u(v,M,y,T)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){const C=x[P],F=_(C,!0);d(C,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,T){const E=v.value,x=M+"_"+y;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);const S=T[x];let P=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(P=!0);return P}return f(E,T,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const T=M[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let y=0;const T=16;for(let x=0,S=M.length;x<S;x++){const P=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,F=P.length;C<F;C++){const D=P[C],I=Array.isArray(D.value)?D.value:[D.value],V=Array.isArray(M[x])||Array.isArray(D.value);let Z=y;for(let L=0,H=I.length;L<H;L++){const W=I[L],q=_(W,V),it=y%T,xt=it%q.boundary,At=it+xt;y+=xt,At!==0&&T-At<q.storage&&(y+=T-At),L===0&&(Z=y),y+=q.storage}const tt=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new tt((y-Z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=Z}}const E=y%T;return E>0&&(y+=T-E),v.__size=y,v.__cache={},this}function _(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:g}}const Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function Ax(){return Nn===null&&(Nn=new dh(Tx,16,16,bi,Bn),Nn.name="DFG_LUT",Nn.minFilter=un,Nn.magFilter=un,Nn.wrapS=Kn,Nn.wrapT=Kn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class Rx{constructor(t={}){const{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=f,m=new Set([Bo,zo,Oo]),g=new Set([gn,zn,Ds,ji,No,Uo]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,E=null;const x=[],S=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,D=null,I=null,V=null,Z=null;this._outputColorSpace=ze;let tt=0,L=0,H=null,W=-1,q=null;const it=new Ae,xt=new Ae;let At=null;const $=new Kt(0);let ut=0,Et=e.width,Pt=e.height,dt=1,Vt=null,Re=null;const Bt=new Ae(0,0,Et,Pt),Zt=new Ae(0,0,Et,Pt);let Me=!1;const jt=new Us,Be=new Xo;let we=!1,an=!1;const pe=new xe,Ce=new O,Fe=new Ae,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let on=!1;function ln(){return H===null?dt:1}let B=n;function Ne(b,N){return e.getContext(b,N)}let _e,Se,vt,me,Ot,Ht,R,w,Y,ot,nt,gt,X,z,k,Q,st,A,J,et,rt,ct,lt;try{const b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Do}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",j,!1),B===null){const N="webgl2";if(B=Ne(N,b),B===null)throw Ne(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(b){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),le("WebGLRenderer: "+b.message),b}function Ct(){_e=new L0(B),_e.init(),rt=new _x(B,_e),Se=new M0(B,_e,t,rt),vt=new gx(B,_e),Se.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),I=B.createFramebuffer(),V=B.createFramebuffer(),Z=B.createFramebuffer(),me=new N0(B),Ot=new nx,Ht=new xx(B,_e,vt,Ot,Se,rt,me),R=new P0(C),w=new Dd(B),ct=new _0(B,w),Y=new D0(B,w,me,ct),ot=new F0(B,Y,w,ct,me),A=new U0(B,Se,Ht),k=new S0(Ot),nt=new ex(C,R,_e,Se,ct,k),gt=new bx(C,Ot),X=new sx,z=new hx(_e),st=new x0(C,R,vt,ot,p,o),Q=new mx(C,ot,Se),lt=new wx(B,me,Se,vt),J=new v0(B,_e,me),et=new I0(B,_e,me),me.programs=nt.programs,C.capabilities=Se,C.extensions=_e,C.properties=Ot,C.renderLists=X,C.shadowMap=Q,C.state=vt,C.info=me}_!==gn&&(P=new z0(_,e.width,e.height,l,s,r));const at=new yx(C,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=_e.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=_e.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(b){b===void 0||b===dt||(dt=b,this.setSize(Et,Pt,!1))},this.getSize=function(b){return b.set(Et,Pt)},this.setSize=function(b,N,K=!0){if(at.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=b,Pt=N,e.width=Math.floor(b*dt),e.height=Math.floor(N*dt),K===!0&&(e.style.width=b+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Et*dt,Pt*dt).floor()},this.setDrawingBufferSize=function(b,N,K){Et=b,Pt=N,dt=K,e.width=Math.floor(b*K),e.height=Math.floor(N*K),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===gn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(it)},this.getViewport=function(b){return b.copy(Bt)},this.setViewport=function(b,N,K,G){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,N,K,G),vt.viewport(it.copy(Bt).multiplyScalar(ln()).round())},this.getScissor=function(b){return b.copy(Zt)},this.setScissor=function(b,N,K,G){b.isVector4?Zt.set(b.x,b.y,b.z,b.w):Zt.set(b,N,K,G),vt.scissor(xt.copy(Zt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){vt.setScissorTest(Me=b)},this.setOpaqueSort=function(b){Vt=b},this.setTransparentSort=function(b){Re=b},this.getClearColor=function(b){return b.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,K=!0){let G=0;if(b){let U=!1;if(H!==null){const ht=H.texture.format;U=m.has(ht)}if(U){const ht=H.texture.type,pt=g.has(ht),mt=st.getClearColor(),_t=st.getClearAlpha(),Lt=mt.r,Ft=mt.g,ne=mt.b;pt?(v[0]=Lt,v[1]=Ft,v[2]=ne,v[3]=_t,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Lt,M[1]=Ft,M[2]=ne,M[3]=_t,B.clearBufferiv(B.COLOR,0,M))}else G|=B.COLOR_BUFFER_BIT}N&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),P!==null&&P.dispose(),st.dispose(),X.dispose(),z.dispose(),Ht.dispose(),Ot.dispose(),R.dispose(),ot.dispose(),Y.dispose(),ct.dispose(),lt.dispose(),nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",qt),at.removeEventListener("sessionend",Dt),Jt.stop()};function Ut(b){b.preventDefault(),Ur("WebGLRenderer: Context Lost."),F=!0}function Mt(){Ur("WebGLRenderer: Context Restored."),F=!1;const b=me.autoReset,N=Q.enabled,K=Q.autoUpdate,G=Q.needsUpdate,U=Q.type;Ct(),me.autoReset=b,Q.enabled=N,Q.autoUpdate=K,Q.needsUpdate=G,Q.type=U}function j(b){le("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){const N=b.target;N.removeEventListener("dispose",ft),St(N)}function St(b){Tt(b),Ot.remove(b)}function Tt(b){const N=Ot.get(b).programs;N!==void 0&&(N.forEach(function(K){nt.releaseProgram(K)}),(b.isShaderMaterial||b.isNodeMaterial)&&nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,K,G,U,ht){N===null&&(N=tn);const pt=U.isMesh&&U.matrixWorld.determinantAffine()<0,mt=Ee(b,N,K,G,U);vt.setMaterial(G,pt);let _t=K.index,Lt=1;if(G.wireframe===!0){if(_t=Y.getWireframeAttribute(K),_t===void 0)return;Lt=2}const Ft=K.drawRange,ne=K.attributes.position;let Nt=Ft.start*Lt,ie=(Ft.start+Ft.count)*Lt;ht!==null&&(Nt=Math.max(Nt,ht.start*Lt),ie=Math.min(ie,(ht.start+ht.count)*Lt)),_t!==null?(Nt=Math.max(Nt,0),ie=Math.min(ie,_t.count)):ne!=null&&(Nt=Math.max(Nt,0),ie=Math.min(ie,ne.count));const De=ie-Nt;if(De<0||De===1/0)return;ct.setup(U,G,mt,K,_t);let be,ve=J;if(_t!==null&&(be=w.get(_t),ve=et,ve.setIndex(be)),U.isMesh)G.wireframe===!0?(vt.setLineWidth(G.wireframeLinewidth*ln()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(U.isLine){let Ze=G.linewidth;Ze===void 0&&(Ze=1),vt.setLineWidth(Ze*ln()),U.isLineSegments?ve.setMode(B.LINES):U.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else U.isPoints?ve.setMode(B.POINTS):U.isSprite&&ve.setMode(B.TRIANGLES);if(U.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ve.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ze=U._multiDrawStarts,It=U._multiDrawCounts,en=U._multiDrawCount,he=_t?w.get(_t).bytesPerElement:1,di=Ot.get(G).currentProgram.getUniforms();for(let Je=0;Je<en;Je++)di.setValue(B,"_gl_DrawID",Je),ve.render(Ze[Je]/he,It[Je])}else if(U.isInstancedMesh)ve.renderInstances(Nt,De,U.count);else if(K.isInstancedBufferGeometry){const Ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,It=Math.min(K.instanceCount,Ze);ve.renderInstances(Nt,De,It)}else ve.render(Nt,De)};function ue(b,N,K,G){D!==null&&b.isNodeMaterial&&D.setObject(G,b),we===!0&&k.setState(b,K,!1),b.transparent===!0&&b.side===Cn&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,kt(b,N,G),b.side=yi,b.needsUpdate=!0,kt(b,N,G),b.side=Cn):kt(b,N,G)}this.compile=function(b,N,K=null){K===null&&(K=b),D!==null&&D.renderStart(b,N,K),E=z.get(K),E.init(N),S.push(E),K.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),b!==K&&b.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(E.pushLight(U),U.castShadow&&E.pushShadow(U))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),an=this.localClippingEnabled,we=k.init(this.clippingPlanes,an),we===!0&&k.setGlobalState(this.clippingPlanes,N),D!==null&&Q.render(E.state.shadowsArray,K,N);const G=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ht=U.material;if(ht)if(Array.isArray(ht))for(let pt=0;pt<ht.length;pt++){const mt=ht[pt];ue(mt,K,N,U),G.add(mt)}else ue(ht,K,N,U),G.add(ht)}),E=S.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(b,N,K=null){const G=this.compile(b,N,K);return new Promise(U=>{function ht(){if(G.forEach(function(pt){const _t=Ot.get(pt).currentProgram;(_t===void 0||_t.isReady())&&G.delete(pt)}),G.size===0){U(b);return}setTimeout(ht,10)}_e.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let zt=null;function ee(b){zt&&zt(b)}function qt(){Jt.stop()}function Dt(){Jt.start()}const Jt=new Ch;Jt.setAnimationLoop(ee),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(b){zt=b,at.setAnimationLoop(b),b===null?Jt.stop():Jt.start()},at.addEventListener("sessionstart",qt),at.addEventListener("sessionend",Dt),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(b,N);const K=at.enabled===!0&&at.isPresenting===!0,G=P!==null&&(H===null||K)&&P.begin(C,H);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,H),E=z.get(b,S.length),E.init(N),E.state.textureUnits=Ht.getTextureUnits(),S.push(E),pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Be.setFromArrayCamera(N):jt.setFromProjectionMatrix(pe,Pn,N.reversedDepth),an=this.localClippingEnabled,we=k.init(this.clippingPlanes,an),T=X.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const pt=C.xr.getDepthSensingMesh();pt!==null&&fe(pt,N,-1/0,C.sortObjects)}fe(b,N,0,C.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Vt,Re),on=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,on&&st.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),we===!0&&k.beginShadows();const U=E.state.shadowsArray;if(Q.render(U,b,N),we===!0&&k.endShadows(),(G&&P.hasRenderPass())===!1){const pt=T.opaque,mt=T.transmissive;if(E.setupLights(),N.isArrayCamera){const _t=N.cameras;if(mt.length>0)for(let Lt=0,Ft=_t.length;Lt<Ft;Lt++){const ne=_t[Lt];ye(pt,mt,b,ne)}on&&st.render(b);for(let Lt=0,Ft=_t.length;Lt<Ft;Lt++){const ne=_t[Lt];Sn(T,b,ne,ne.viewport)}}else mt.length>0&&ye(pt,mt,b,N),on&&st.render(b),Sn(T,b,N)}H!==null&&L===0&&(Ht.updateMultisampleRenderTarget(H),Ht.updateRenderTargetMipmap(H)),G&&P.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),ct.resetDefaultState(),W=-1,q=null,S.pop(),S.length>0?(E=S[S.length-1],Ht.setTextureUnits(E.state.textureUnits),we===!0&&k.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function fe(b,N,K,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const pt=N.isArrayCamera?Be:jt;if(!b.frustumCulled||b.intersectsFrustum(pt)){G&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pe);const mt=ot.update(b),_t=b.material;_t.visible&&T.push(b,mt,_t,K,Fe.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const pt=N.isArrayCamera?Be:jt;if(!b.frustumCulled||b.intersectsFrustum(pt)){const mt=ot.update(b),_t=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Fe.copy(mt.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(pe)),Array.isArray(_t)){const Lt=mt.groups;for(let Ft=0,ne=Lt.length;Ft<ne;Ft++){const Nt=Lt[Ft],ie=_t[Nt.materialIndex];ie&&ie.visible&&T.push(b,mt,ie,K,Fe.z,Nt,N)}}else _t.visible&&T.push(b,mt,_t,K,Fe.z,null,N)}}}const ht=b.children;for(let pt=0,mt=ht.length;pt<mt;pt++)fe(ht[pt],N,K,G)}function Sn(b,N,K,G){const{opaque:U,transmissive:ht,transparent:pt}=b;E.setupLightsView(K),we===!0&&k.setGlobalState(C.clippingPlanes,K),G&&vt.viewport(it.copy(G)),U.length>0&&Pe(U,N,K),ht.length>0&&Pe(ht,N,K),pt.length>0&&Pe(pt,N,K),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function ye(b,N,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){const Nt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new On(1,1,{generateMipmaps:!0,type:Nt?Bn:gn,minFilter:Qi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const ht=E.state.transmissionRenderTarget[G.id],pt=G.viewport||it;ht.setSize(pt.z*C.transmissionResolutionScale,pt.w*C.transmissionResolutionScale);const mt=C.getRenderTarget(),_t=C.getActiveCubeFace(),Lt=C.getActiveMipmapLevel();C.setRenderTarget(ht),C.getClearColor($),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),on&&st.render(K);const Ft=C.toneMapping;C.toneMapping=Qn;const ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),we===!0&&k.setGlobalState(C.clippingPlanes,G),Pe(b,K,G),Ht.updateMultisampleRenderTarget(ht),Ht.updateRenderTargetMipmap(ht),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ie=0,De=N.length;ie<De;ie++){const be=N[ie],{object:ve,geometry:Ze,material:It,group:en}=be;if(It.side===Cn&&ve.layers.test(G.layers)){const he=It.side;It.side=fn,It.needsUpdate=!0,Xt(ve,K,G,Ze,It,en),It.side=he,It.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ht.updateMultisampleRenderTarget(ht),Ht.updateRenderTargetMipmap(ht))}C.setRenderTarget(mt,_t,Lt),C.setClearColor($,ut),ne!==void 0&&(G.viewport=ne),C.toneMapping=Ft}function Pe(b,N,K){const G=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ht=b.length;U<ht;U++){const pt=b[U],{object:mt,geometry:_t,group:Lt}=pt;let Ft=pt.material;Ft.allowOverride===!0&&G!==null&&(Ft=G),mt.layers.test(K.layers)&&Xt(mt,N,K,_t,Ft,Lt)}}function Xt(b,N,K,G,U,ht){D!==null&&U.isNodeMaterial&&D.setObject(b,U),b.onBeforeRender(C,N,K,G,U,ht),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(C,N,K,G,b,ht),U.transparent===!0&&U.side===Cn&&U.forceSinglePass===!1?(U.side=fn,U.needsUpdate=!0,C.renderBufferDirect(K,N,G,U,b,ht),U.side=yi,U.needsUpdate=!0,C.renderBufferDirect(K,N,G,U,b,ht),U.side=Cn):C.renderBufferDirect(K,N,G,U,b,ht),b.onAfterRender(C,N,K,G,U,ht)}function se(b){let N=0;for(const K of b)K.texture!==null&&N++;return N}function kt(b,N,K){N.isScene!==!0&&(N=tn);const G=Ot.get(b),U=E.state.lights,ht=E.state.shadowsArray,pt=U.state.version,mt=nt.getParameters(b,U.state,ht,N,K,E.state.lightProbeGridArray),_t=nt.getProgramCacheKey(mt);let Lt=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=R.get(b.envMap||G.environment,Ft),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Lt===void 0&&(b.addEventListener("dispose",ft),Lt=new Map,G.programs=Lt,G.programVariants=new Map);let ne=Lt.get(_t);if(ne!==void 0){if(G.currentProgram===ne&&G.lightsStateVersion===pt)return Rt(b,mt),ne}else mt.uniforms=nt.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,K,mt),b.onBeforeCompile(mt,C),ne=nt.acquireProgram(mt,_t),Lt.set(_t,ne),G.uniforms=mt.uniforms;const Nt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=k.uniform),Rt(b,mt),G.needsLights=dn(b),G.lightsStateVersion=pt,G.needsLights&&(Nt.ambientLightColor.value=U.state.ambient,Nt.sunLights.value=U.state.sun,Nt.sunLightShadows.value=U.state.sunShadow,Nt.directionalLights.value=U.state.directional,Nt.directionalLightShadows.value=U.state.directionalShadow,Nt.spotLights.value=U.state.spot,Nt.spotLightShadows.value=U.state.spotShadow,Nt.rectAreaLights.value=U.state.rectArea,Nt.ltc_1.value=U.state.rectAreaLTC1,Nt.ltc_2.value=U.state.rectAreaLTC2,Nt.pointLights.value=U.state.point,Nt.pointLightShadows.value=U.state.pointShadow,Nt.hemisphereLights.value=U.state.hemi,Nt.sunShadowMatrix.value=U.state.sunShadowMatrix,Nt.sunShadowCascade.value=U.state.sunShadowCascade,Nt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Nt.spotLightMatrix.value=U.state.spotLightMatrix,Nt.spotLightMap.value=U.state.spotLightMap,Nt.pointShadowMatrix.value=U.state.pointShadowMatrix),G.numLightProbeGrids=se(E.state.lightProbeGridArray),G.currentProgram=ne,G.uniformsList=null,ne}function re(b,N,K,G,U){const ht=Ot.get(b),pt=ht.currentProgram.id+","+G+","+U;let mt=ht.programVariants.get(pt);return mt===void 0?(mt=kt(b,N,K),ht.programVariants.set(pt,mt)):(ht.currentProgram=mt,ht.uniformsList=null,ht.outputColorSpace=G,ht.toneMapping=U),mt}function ce(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Rr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Rt(b,N){const K=Ot.get(b);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Ee(b,N,K,G,U){N.isScene!==!0&&(N=tn),Ht.resetTextureUnits();const ht=N.fog,pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,mt=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ae.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Lt=R.get(G.envMap||pt,_t),Ft=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ne=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Nt=!!K.morphAttributes.position,ie=!!K.morphAttributes.normal,De=!!K.morphAttributes.color;let be=Qn;G.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(be=C.toneMapping);const ve=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ze=ve!==void 0?ve.length:0,It=Ot.get(G),en=E.state.lights;if(we===!0&&(an===!0||b!==q)){const Te=b===q&&G.id===W;k.setState(G,b,Te)}let he=!1,di=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==en.state.version||U.isBatchedMesh&&It.batching===!1||!U.isBatchedMesh&&It.batching===!0||U.isBatchedMesh&&It.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&It.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&It.instancing===!1||!U.isInstancedMesh&&It.instancing===!0||U.isSkinnedMesh&&It.skinning===!1||!U.isSkinnedMesh&&It.skinning===!0||U.isInstancedMesh&&It.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&It.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&It.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&It.instancingMorph===!1&&U.morphTexture!==null||It.envMap!==Lt||G.fog===!0&&It.fog!==ht||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==k.numPlanes||It.numIntersection!==k.numIntersection)||It.vertexAlphas!==Ft||It.vertexTangents!==ne||It.morphTargets!==Nt||It.morphNormals!==ie||It.morphColors!==De||It.morphTargetsCount!==Ze||It.numLightProbeGrids!==se(E.state.lightProbeGridArray)?he=!0:(It.outputColorSpace!==mt||It.toneMapping!==be)&&(di=!0):(he=!0,It.__version=G.version);let Je=It.currentProgram;(he===!0||di===!0)&&(Je=di===!0?re(G,N,U,mt,be):kt(G,N,U),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Je,It));let Gs=!1,ni=!1,pi=!1;const oe=Je.getUniforms(),Ve=It.uniforms;if(vt.useProgram(Je.program)&&(Gs=!0,ni=!0,pi=!0),G.id!==W&&(W=G.id,ni=!0),Gs||q!==b){vt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),oe.setValue(B,"projectionMatrix",b.projectionMatrix),oe.setValue(B,"viewMatrix",b.matrixWorldInverse);const ke=oe.map.cameraPosition;ke!==void 0&&ke.setValue(B,Ce.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&oe.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&oe.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,ni=!0,pi=!0)}if(It.needsLights&&(en.state.sunShadowMap.length>0&&oe.setValue(B,"sunShadowMap",en.state.sunShadowMap,Ht),en.state.directionalShadowMap.length>0&&oe.setValue(B,"directionalShadowMap",en.state.directionalShadowMap,Ht),en.state.spotShadowMap.length>0&&oe.setValue(B,"spotShadowMap",en.state.spotShadowMap,Ht),en.state.pointShadowMap.length>0&&oe.setValue(B,"pointShadowMap",en.state.pointShadowMap,Ht)),U.isSkinnedMesh){oe.setOptional(B,U,"bindMatrix"),oe.setOptional(B,U,"bindMatrixInverse");const Te=U.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),oe.setValue(B,"boneTexture",Te.boneTexture,Ht))}U.isBatchedMesh&&(oe.setOptional(B,U,"batchingTexture"),oe.setValue(B,"batchingTexture",U._matricesTexture,Ht),oe.setOptional(B,U,"batchingIdTexture"),oe.setValue(B,"batchingIdTexture",U._indirectTexture,Ht),oe.setOptional(B,U,"batchingColorTexture"),U._colorsTexture!==null&&oe.setValue(B,"batchingColorTexture",U._colorsTexture,Ht));const yn=K.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&A.update(U,K,Je),(ni||It.receiveShadow!==U.receiveShadow)&&(It.receiveShadow=U.receiveShadow,oe.setValue(B,"receiveShadow",U.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Ve.envMapIntensity.value=N.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Ax()),ni){if(oe.setValue(B,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&Ue(Ve,pi),ht&&G.fog===!0&&gt.refreshFogUniforms(Ve,ht),gt.refreshMaterialUniforms(Ve,G,dt,Pt,E.state.transmissionRenderTarget[b.id]),It.needsLights&&It.numLightProbeGrids>0){const Te=y;let ke=0;for(const Ln of E.state.lightProbeGridArray)Ln.texture!==null&&(Te.textures[ke]=Ln.texture,Te.min[ke]=Ln.boundingBox.min,Te.max[ke]=Ln.boundingBox.max,Te.resolution[ke]=Ln.resolution,Te.intensity[ke]=Ln.intensity,ke++);for(const Ln in Te)Te[Ln].length=ke;Ve.probesSH.value=Te.textures,Ve.probesMin.value=Te.min,Ve.probesMax.value=Te.max,Ve.probesResolution.value=Te.resolution,Ve.probesIntensity.value=Te.intensity}Rr.upload(B,ce(It),Ve,Ht)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Rr.upload(B,ce(It),Ve,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&oe.setValue(B,"center",U.center),oe.setValue(B,"modelViewMatrix",U.modelViewMatrix),oe.setValue(B,"normalMatrix",U.normalMatrix),oe.setValue(B,"modelMatrix",U.matrixWorld),G.uniformsGroups!==void 0){const Te=G.uniformsGroups;for(let ke=0,Ln=Te.length;ke<Ln;ke++){const sl=Te[ke];lt.update(sl,Je),lt.bind(sl,Je)}}return Je}function Ue(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function dn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,N,K){const G=Ot.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ot.get(b.texture).__webglTexture=N,Ot.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const K=Ot.get(b);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,K=0){H=b,tt=N,L=K;let G=null,U=!1,ht=!1;if(b){const mt=Ot.get(b);if(mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),it.copy(b.viewport),xt.copy(b.scissor),At=b.scissorTest,vt.viewport(it),vt.scissor(xt),vt.setScissorTest(At),W=-1;return}else if(mt.__webglFramebuffer===void 0)Ht.setupRenderTarget(b);else if(mt.__hasExternalTextures)Ht.rebindTextures(b,Ot.get(b.texture).__webglTexture,Ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ft=b.depthTexture;if(mt.__boundDepthTexture!==Ft){if(Ft!==null&&Ot.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(b)}}const _t=b.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ht=!0);const Lt=Ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?G=Lt[N][K]:G=Lt[N],U=!0):b.samples>0&&Ht.useMultisampledRTT(b)===!1?G=Ot.get(b).__webglMultisampledFramebuffer:Array.isArray(Lt)?G=Lt[K]:G=Lt,it.copy(b.viewport),xt.copy(b.scissor),At=b.scissorTest}else it.copy(Bt).multiplyScalar(dt).round(),xt.copy(Zt).multiplyScalar(dt).round(),At=Me;if(K!==0&&(G=I),vt.bindFramebuffer(B.FRAMEBUFFER,G)&&vt.drawBuffers(b,G),vt.viewport(it),vt.scissor(xt),vt.setScissorTest(At),U){const mt=Ot.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,K)}else if(ht){const mt=N;for(let _t=0;_t<b.textures.length;_t++){const Lt=Ot.get(b.textures[_t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+_t,Lt.__webglTexture,K,mt)}}else if(b!==null&&K!==0){const mt=Ot.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,K)}W=-1};function cn(b){const N=Ot.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Se.textureFormatReadable(b.format),N.__typeReadable=Se.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,K,G,U,ht,pt,mt=0){if(!(b&&b.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),Array.isArray(_t)&&(_t=_t[0]),_t){const Lt=vt.getBoundFramebuffer(B.READ_FRAMEBUFFER);vt.bindFramebuffer(B.READ_FRAMEBUFFER,_t);try{const Ft=b.textures[mt],ne=Ft.format,Nt=Ft.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);const ie=cn(Ft);if(ie.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&K>=0&&K<=b.height-U&&B.readPixels(N,K,G,U,rt.convert(ne),rt.convert(Nt),ht)}finally{vt.bindFramebuffer(B.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(b,N,K,G,U,ht,pt,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(N>=0&&N<=b.width-G&&K>=0&&K<=b.height-U){const Lt=vt.getBoundFramebuffer(B.READ_FRAMEBUFFER);vt.bindFramebuffer(B.READ_FRAMEBUFFER,_t);const Ft=b.textures[mt],ne=Ft.format,Nt=Ft.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);const ie=cn(Ft);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(N,K,G,U,rt.convert(ne),rt.convert(Nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(B.READ_FRAMEBUFFER,Lt);const be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ku(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(De),B.deleteSync(be),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,K=0){const G=Math.pow(2,-K),U=Math.floor(b.image.width*G),ht=Math.floor(b.image.height*G),pt=N!==null?N.x:0,mt=N!==null?N.y:0;Ht.setTexture2D(b,0),vt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,pt,mt,U,ht),vt.unbindTexture()},this.copyTextureToTexture=function(b,N,K=null,G=null,U=0,ht=0){let pt,mt,_t,Lt,Ft,ne,Nt,ie,De;const be=b.isCompressedTexture?b.mipmaps[ht]:b.image;if(K!==null)pt=K.max.x-K.min.x,mt=K.max.y-K.min.y,_t=K.isBox3?K.max.z-K.min.z:1,Lt=K.min.x,Ft=K.min.y,ne=K.isBox3?K.min.z:0;else{const oe=Math.pow(2,-U);pt=Math.floor(b.width*oe),mt=Math.floor(b.height*oe),b.isDataArrayTexture?_t=be.depth:b.isData3DTexture?_t=Math.floor(be.depth*oe):_t=1,Lt=0,Ft=0,ne=0}G!==null?(Nt=G.x,ie=G.y,De=G.z):(Nt=0,ie=0,De=0);const ve=rt.convert(N.format),Ze=rt.convert(N.type);let It;N.isData3DTexture?(Ht.setTexture3D(N,0),It=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),It=B.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),It=B.TEXTURE_2D),vt.activeTexture(B.TEXTURE0),vt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),vt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),vt.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);const en=vt.getParameter(B.UNPACK_ROW_LENGTH),he=vt.getParameter(B.UNPACK_IMAGE_HEIGHT),di=vt.getParameter(B.UNPACK_SKIP_PIXELS),Je=vt.getParameter(B.UNPACK_SKIP_ROWS),Gs=vt.getParameter(B.UNPACK_SKIP_IMAGES);vt.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,Lt),vt.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,ne);const ni=b.isDataArrayTexture||b.isData3DTexture,pi=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const oe=Ot.get(b),Ve=Ot.get(N),yn=Ot.get(oe.__renderTarget),Te=Ot.get(Ve.__renderTarget);vt.bindFramebuffer(B.READ_FRAMEBUFFER,yn.__webglFramebuffer),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ke=0;ke<_t;ke++)ni&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(b).__webglTexture,U,ne+ke),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,ht,De+ke)),B.blitFramebuffer(Lt,Ft,Lt+pt,Ft+mt,Nt,ie,Nt+pt,ie+mt,B.DEPTH_BUFFER_BIT,B.NEAREST);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(U!==0||b.isRenderTargetTexture||Ot.has(b)){const oe=Ot.get(b),Ve=Ot.get(N);vt.bindFramebuffer(B.READ_FRAMEBUFFER,V),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Z);for(let yn=0;yn<_t;yn++)ni?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.__webglTexture,U,ne+yn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oe.__webglTexture,U),pi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.__webglTexture,ht,De+yn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ve.__webglTexture,ht),U!==0?B.blitFramebuffer(Lt,Ft,Lt+pt,Ft+mt,Nt,ie,Nt+pt,ie+mt,B.COLOR_BUFFER_BIT,B.NEAREST):pi?B.copyTexSubImage3D(It,ht,Nt,ie,De+yn,Lt,Ft,pt,mt):B.copyTexSubImage2D(It,ht,Nt,ie,Lt,Ft,pt,mt);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else pi?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(It,ht,Nt,ie,De,pt,mt,_t,ve,Ze,be.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(It,ht,Nt,ie,De,be.width,be.height,_t,ve,be.data):B.texSubImage3D(It,ht,Nt,ie,De,pt,mt,_t,ve,Ze,be):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ht,Nt,ie,pt,mt,ve,Ze,be.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ht,Nt,ie,be.width,be.height,ve,be.data):B.texSubImage2D(B.TEXTURE_2D,ht,Nt,ie,pt,mt,ve,Ze,be);vt.pixelStorei(B.UNPACK_ROW_LENGTH,en),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,he),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,di),vt.pixelStorei(B.UNPACK_SKIP_ROWS,Je),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,Gs),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&B.generateMipmap(It),vt.unbindTexture()},this.initRenderTarget=function(b){Ot.get(b).__webglFramebuffer===void 0&&Ht.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ht.setTextureCube(b,0):b.isData3DTexture?Ht.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ht.setTexture2DArray(b,0):Ht.setTexture2D(b,0),vt.unbindTexture()},this.resetState=function(){tt=0,L=0,H=null,vt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}function Cx(i){const t=new We;i.add(t);const e=new Xe;function n(_,m,g,v,M,y,T){const E=new Qt(e,new rn({color:T}));return E.position.set(_,m,g),E.scale.set(v,M,y),t.add(E),E}const s=1515819;n(0,-.52,-.72,2.4,.36,.32,s);const r=n(.23,-.52,-1.62,1.96,.14,1.05,15707921);n(0,-.35,-.65,2.5,.025,.12,3490642);for(const _ of[-1,1])n(_*.91,0,-.91,.068,1.6,.12,s).rotation.z=_*.19;const a=new We;t.add(a),a.position.set(-.04,-.31,-.49);const l=new Qt(new Jr(.144,.014,10,40),new rn({color:725530}));a.add(l);const o=new Qt(e,new rn({color:4279380}));o.scale.set(.28,.023,.02),a.add(o);const c=new Qt(e,new rn({color:s}));c.scale.set(.09,.07,.036),a.add(c);const h=document.createElement("canvas");h.width=256,h.height=96;const d=h.getContext("2d"),u=new ui(h);u.colorSpace=ze;const f=new Qt(new Gn(.2,.075),new rn({map:u}));f.position.set(-.055,-.294,-.669),t.add(f);let p=-1;return(_,m,g,v)=>{if(r.material.color.setHex(v),t.visible=_,!_)return;a.rotation.z+=(-g*.8-a.rotation.z)*.26;const M=Math.round(Math.abs(m)*3.6);M!==p&&(p=M,d.fillStyle="#101b28",d.fillRect(0,0,256,96),d.fillStyle="#ffcc25",d.fillRect(6,84,Math.min(244,M*2.5),6),d.font="bold 60px Arial",d.textAlign="right",d.fillStyle="#fff",d.fillText(String(M),148,68),d.font="bold 23px Arial",d.fillText("км/год",230,66),u.needsUpdate=!0)}}function Px(i,t,e,n){const s=new We;i.add(s);const r=e.reduce((v,M)=>v+M[0],0)/e.length,a=e.reduce((v,M)=>v+M[1],0)/e.length,l=t.near({x:r,z:a});s.position.set(r,n,a),s.rotation.y=Math.atan2(l.x-r,l.z-a);const o=Math.max(...e.map(([v,M])=>Math.hypot(v-r,M-a)));s.scale.setScalar(Math.min(1.13,Math.max(.83,o/1.94)));const c=4335141,h=6962469,d=13804882,u=new Xe;function f(v,M,y,T,E,x,S){const P=new Qt(u,new qe({color:S}));P.scale.set(T,E,x),P.position.set(v,M,y),P.castShadow=!0,s.add(P)}f(0,1.34,0,2.95,3.04,2.36,d),f(0,1.35,1.18,2.66,2.83,.12,c);for(const v of[.12,.76,2.87])f(0,v,0,3.08,v===2.87?.49:.26,2.49,c);for(const v of[-1,0,1])if(f(v*.86,1.4,1.27,.81,2.42,.09,h),f(v*.86,1.43,1.32,.69,2.24,.04,v===0?7574694:11258068),f(v*.86,.74,1.35,.8,.075,.04,h),v!==0)for(let M=0;M<4;M++)for(let y=0;y<3;y++){const T=v*.86+(y-1)*.21,E=.49+M*.48;f(T,E,1.36,.196,.32,.022,[14443075,15516518,4555689,4355685,15855069][(M*2+y+v+1)%5]),f(T,E+.094,1.38,.16,.045,.02,16774879)}f(-.29,1.26,1.39,.045,.38,.085,d);const p=document.createElement("canvas");p.width=768,p.height=180;const _=p.getContext("2d");_.beginPath(),_.moveTo(6,174),_.lineTo(6,43),_.lineTo(133,43),_.quadraticCurveTo(384,-27,635,43),_.lineTo(762,43),_.lineTo(762,174),_.closePath(),_.fillStyle="#fffbef",_.fill(),_.strokeStyle="#381f21",_.lineWidth=7,_.stroke(),_.fillStyle="#351d20",_.textAlign="center",_.font="bold 141px Georgia",_.fillText("ПРЕСА",384,151);const m=new ui(p);m.colorSpace=ze;const g=new Qt(new Gn(2.84,.74),new rn({map:m,alphaTest:.5}));g.position.set(0,2.99,1.36),s.add(g)}function Lx(i,t,e){const n=[];for(const s of i.tracks){let r=12;for(let a=1;a<s.length;a++){const[l,o]=s[a-1],[c,h]=s[a],d=c-l,u=h-o,f=Math.hypot(d,u);if(!f)continue;const p=Math.atan2(d,u);for(const _ of[-.5,.5]){const m=l+d/2+u/f*_,g=o+u/2-d/f*_;t(m,.033,g,.174,.022,f+.04,2631466,p),t(m,.048,g,.075,.011,f+.04,11318458,p)}for(t(l+d/2,5.95,o+u/2,.037,.04,f,2631979,p);r<f;r+=34){const _=l+d*r/f,m=o+u*r/f;if(n.some(([M,y])=>Math.hypot(_-M,m-y)<20))continue;n.push([_,m]);const g=[];for(const M of[-1,1]){let T=M*8+(d>0?1.7:-1.7),E=_+u/f*T,x=m-d/f*T;if(e)for(let S=0;S<24;S++){const P=e({x:E,z:x});if(P.d>=P.width/2+.5)break;T+=M*.75,E=_+u/f*T,x=m-d/f*T}if(g.push(T),e){const S=e({x:E,z:x});if(S.d<S.width/2+.5)continue}t(E,3.32,x,.16,6.65,.16,4674391,p),t(E,.71,x,.3,1.42,.3,3753547,p)}const v=(g[0]+g[1])/2;t(_+u/f*v,6.03,m-d/f*v,g[1]-g[0]+.6,.035,.04,2697770,p)}r-=f}}}function Dx(i,t){const[e,n]=t.reduce(([u,f],[p,_])=>[u+p/t.length,f+_/t.length],[0,0]),s=new We;s.position.set(e,0,n),s.rotation.y=-.23,i.add(s);const r=10766636,a=16177313,l=3162442;function o(u,f,p,_,m,g=8){const v=new Qt(new Ri(_,p,f,g),new qe({color:m}));v.position.y=u+f/2,v.rotation.y=Math.PI/g,v.castShadow=!0,s.add(v)}o(0,2,5.3,5.3,7955027),o(2,12,5,4.2,r),o(14,1,4.2,5.2,a),o(15,3,5.2,5.2,r),o(18,1,5.45,3.7,l),o(19,3,3.65,3.65,r),o(22,2.4,4,2,l),o(24.4,1.6,2,0,l),o(25,2,.07,.07,l);for(const u of[2,6,10,14,15,17.8,21.8])o(u,.22,u>18?3.9:u>=15?5.4:5.35-u*.063,u>18?3.9:u>=15?5.4:5.35-u*.063,a);const c=document.createElement("canvas");c.width=c.height=256;const h=c.getContext("2d");h.fillStyle="#ffedcd",h.fillRect(0,0,256,256),h.translate(128,128),h.fillStyle="#292928";for(let u=0;u<12;u++)h.fillRect(-5,-119,10,22),h.rotate(Math.PI/6);h.rotate(-.8),h.fillRect(-6,-76,12,86),h.rotate(1.95),h.fillRect(-5,-96,10,108);const d=new ui(c);d.colorSpace=ze;for(let u=0;u<4;u++){const f=new We;f.rotation.y=u*Math.PI/2,s.add(f);const p=new Qt(new qo(1.32,32),new qe({map:d}));p.position.set(0,20.44,3.42),f.add(p);for(const _ of[4,8,12,16.5])for(const m of[-1,1]){const g=new Qt(new Xe(.61,1.74,.35),new qe({color:l}));g.position.set(m*.78,_,_>14?4.8:4.79-_*.061),f.add(g)}}}function Hr(i,t,e,n,s,r,a){const l=document.createElement("canvas");l.width=512,l.height=96;const o=l.getContext("2d");o.fillStyle="#233939",o.fillRect(0,0,512,96),o.strokeStyle="#e7cb8f",o.lineWidth=3,o.strokeRect(5,5,502,86),o.font="bold 54px Georgia",o.textAlign="center",o.fillStyle="#ffedc5",o.fillText(t,256,67,474);const c=new ui(l);c.colorSpace=ze,c.anisotropy=8;const h=new Qt(new Gn(a,.77),new qe({map:c}));h.position.set(e,s,n),h.rotation.y=r,i.add(h)}function Ix(i,t){const e=new We;i.add(e),e.position.set(-75,t,97);function n(s,r,a,l,o){const c=new Qt(new Ri(l,a,r,16),new qe({color:o}));c.castShadow=!0,c.position.y=s+r/2,e.add(c)}n(-t,t+1,2.52,2.52,16770748);for(let s=1;s<=6;s++){n(-t+s*t/6,.27,2.95,2.95,16774105);for(let r=0;r<10;r++){const a=r*Math.PI/5,l=new Qt(new Xe(.91,1.98,.1),new qe({color:4278357}));l.position.set(2.49*Math.sin(a),-t+(s-.48)*t/6,2.49*Math.cos(a)),l.rotation.y=a,e.add(l)}}n(.8,.54,3.06,3.14,16774879),n(1.34,2,2.98,2.6,4215387),n(3.34,1.65,2.6,1.4,4215387),n(4.99,.64,1.4,.36,4215387),n(5.63,2,.14,.02,12950345)}function Nx(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#484443",t.fillRect(0,0,512,512);for(let n=0;n<32;n++)for(let s=-1;s<16;s++){const r=105+Math.floor(24*Math.sin(n*53+s*19));t.fillStyle="rgb("+r+","+(r-1)+","+(r-2)+")",t.beginPath(),t.roundRect(s*32+n%2*16,n*16,31,15,2),t.fill()}const e=new ui(i);return e.colorSpace=ze,e.wrapS=e.wrapT=Cr,e.anisotropy=8,new qe({map:e})}function Ux(i,t,e,n){const{x:s,z:r,yaw:a,full:l}=t,o=Math.PI/2-a,c=(f,p,_,m,g,v,M)=>n(s+f*Math.cos(o)+p*Math.sin(o),_,r-f*Math.sin(o)+p*Math.cos(o),m,g,v,M,o),h=1595531,d=3228240;if(l){c(0,0,2.86,5.1,.2,2.04,h),c(0,.72,1.35,4.6,2.42,.09,7379625),c(0,.64,1.42,4.58,.1,.07,16763715);for(const f of[-1,1])c(2.24*f,.68,1.4,.13,2.8,.14,d),c(1.25*f,.23,.26,.12,.52,.52,d);c(0,.21,.56,3.55,.14,.56,11169865),c(0,.46,.9,3.55,.4,.1,11959889)}else c(0,0,1.45,.14,2.9,.14,d);const u=l?-1.03:-.1;Hr(i,[...t.refs].join(" · "),s+u*Math.sin(o),r+u*Math.cos(o),e(s,r)+2.56,o+Math.PI,l?4.7:2.4)}function Fx(i,t,e){const n=new Set,s=new Set;for(const r of[...i.transit?.routes??[],{kind:"trolleybus",path:Ic(t)}]){if(r.kind!=="trolleybus")continue;const a=r.path,l=a.map(([o,c],h)=>{const d=a[Math.max(0,h-1)],u=a[Math.min(a.length-1,h+1)],f=Math.atan2(u[0]-d[0],u[1]-d[1]),p=Nc(t.near({x:o,z:c},Math.PI-f),0,!0);return[-.46,.46].map(_=>[o-Math.cos(f)*(p+_),c+Math.sin(f)*(p+_)])});for(let o=1;o<a.length;o++){const c=a[o-1]+"|"+a[o];if(!n.has(c)){n.add(c);for(const h of[0,1]){const[d,u]=l[o-1][h],[f,p]=l[o][h],_=Math.hypot(f-d,p-u);if(_<.05||_>300)continue;const m=Math.atan2(f-d,p-u);if(e((d+f)/2,5.99,(u+p)/2,.043,.043,_+.035,3488066,m),!h)for(let g=0;g<Math.ceil(_/36);g++){const v=(g+.5)/Math.ceil(_/36),M=d+(f-d)*v,y=u+(p-u)*v,T=Math.round(M/29)+":"+Math.round(y/29);if(!s.has(T))for(let E=3;E<9;E+=.6){const x=M-Math.cos(m)*E,S=y+Math.sin(m)*E;if(!(t.clearance(x,S)<.8||t.yard(x,S)<2.6||t.rails(x,S)<3||t.blocked(x,S))){s.add(T),e(x,3.18,S,.15,6.36,.15,4740449),e((x+M)/2,6.09,(S+y)/2,.085,.085,E+.4,4278610,m+Math.PI/2);break}}}}}}}}function Ox(i,t,e,n,s){for(const[o,c,h,d,u]of[[1463,-1047,.115,68,108],[-1060,-335,-.243,61,98],[-4348,250,.14,67,105]]){let f=function(_,m,g,v,M=-.14,y=16775389){const[T,E]=p(_,m);s(T,M,E,g,v,y,h)};const p=(_,m)=>[o+_*Math.cos(h)+m*Math.sin(h),c-_*Math.sin(h)+m*Math.cos(h)];f(0,0,d+19,u+19,-.25,12283221);for(let _=0;_<10;_++)f(0,u*((_+.5)/10-.5),d,u/10+.04,-.2,_%2?6068563:6922587);f(0,0,d,.22);for(let _=0;_<32;_++){const m=_*Math.PI/16,[g,v]=p(Math.cos(m)*9,Math.sin(m)*9);s(g,-.13,v,.2,1.9,16777215,h-m)}for(const _ of[-1,1]){f(_*d/2,0,.2,u),f(0,_*u/2,d,.2),f(0,_*(u/2-16),39,.2);for(const v of[-1,1]){f(v*19.5,_*(u/2-8),.2,16);const[M,y]=p(v*3.65,_*u/2);n(M,1.2,y,.14,2.4,.14,16777215,h)}const[m,g]=p(0,_*u/2);n(m,2.4,g,7.44,.14,.14,16777215,h);for(let v=0;v<6;v++)for(let M=-4;M<=4;M++){const[y,T]=p(_*(d/2+10+v),M*8);if(t.clearance(y,T)<2||t.yard(y,T)<3)continue;const E=.55+v*.48;n(y,E/2,T,1,E,7.94,9540504,h),n(y,E,T,.65,.36,7.6,(M+v)%4?3635117:16173133,h)}}}for(const[o,c,h,d,u]of[[-1002,44,90,54,.57],[-863,-47,62,54,0],[-10,174,70,69,-.12],[459,93,42,37,.1],[651,-8,45,36,0],[-377,-512,45,38,0]]){s(o,-.18,c,h,d,12825249,u);for(let f=-2;f<=2;f++)s(o+Math.cos(u)*f*7,-.16,c-Math.sin(u)*f*7,.45,d,14931391,u);for(const f of[-1,1])for(const p of[-1,1]){const _=o+f*h*.32,m=c+p*d*.32;t.clearance(_,m)<4||t.yard(_,m)<3||t.blocked(_,m)||(n(_,.29,m,3.2,.58,1.6,13024688,u),n(_,.76,m,2.9,.45,1.4,6522187,u))}}Hr(i,"УНІВЕРМАГ",-1020,75,e(-1020,75)+10,Math.PI+.57,15);const r=-863,a=-49,l=e(r,a);for(const o of[-1,1]){const c=new Qt(new Jr(11,.73,8,48,Math.PI),new qe({color:16774620}));c.position.set(r,l+1.6,a+o*1.35),i.add(c);for(const h of[-1,1])n(r+h*11,1,a+o*1.35,1.8,2.6,1.8,14734525),t.obstacles.fixed.insert(r+h*11,a+o*1.35,1)}for(let o=1;o<12;o++){const c=o*Math.PI/12;n(r+11*Math.cos(c),1.6+11*Math.sin(c),a,.46,.46,2.8,16773079)}for(const o of[-1,1])n(r+14*o,8,a,.32,16,.32,15199721);Hr(i,"ЦЕНТРАЛЬНИЙ ПАРК",r,a+2.1,l+11.9,0,9)}function Mi(i){const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)}function zx(i,t,e,n){const s=new We,r=new We,a=new We;i.add(s),s.add(a),t.add(r);const l=new Xe;r.name="rear-door";for(let M=1;M<=7;M++)o(r,0,.9+(M+7)%2*.119,M*.12-.04,.126,.12,.12,1448740);function o(M,y,T,E,x,S,P,C){const F=new Qt(l,new qe({color:C,roughness:.72}));return F.scale.set(x,S,P),F.position.set(y,T,E),M.add(F),F.castShadow=!0,F}const c=15114349,h=1485207,d=4729897,u=1648184;a.position.y=.87,o(a,0,.26,0,.47,.65,.31,h),o(a,0,.72,0,.32,.36,.32,c),o(a,0,.91,.01,.36,.13,.36,d),o(a,0,.77,.13,.36,.24,.14,d),o(a,0,.56,0,.45,.12,.38,16759842),o(a,-.12,.41,-.185,.105,.27,.055,16759842),o(a,0,.21,.205,.36,.44,.17,u),o(a,0,.14,.3,.28,.18,.05,4214903);const f=[-1,1].map(M=>{const y=new We,T=new We;return a.add(y),s.add(T),y.position.set(M*.29,.49,0),T.position.set(M*.116,.88,0),o(y,0,-.25,0,.15,.56,.18,h),o(y,0,-.58,0,.135,.15,.14,c),o(T,0,-.38,0,.185,.8,.21,u),o(T,0,-.81,-.045,.195,.14,.31,16183516),o(a,M*.075,.74,-.165,.038,.045,.02,u),{side:M,arm:y,leg:T}}),p=16758272,_=o(r,0,.74,.54,.11,.73,1.08,p);o(r,0,1.35,.54,.055,.5,1.04,3163989);const m=o(r,0,1.62,.54,.08,.075,1.1,p);for(const M of[.03,1.05])o(r,0,1.34,M,.08,.55,.055,u);o(r,0,.98,.89,.16,.065,.22,u);const g=new Qt(new Ko(.21),new rn({color:16764708}));i.add(g);let v=0;return M=>{v+=M;const y=e.transfer,T=e.phase==="pickup"||e.phase==="offer",E=e.target,x=E.curb;if(g.visible=r.visible=s.visible=!1,!x||!T&&!y||Math.hypot(e.x-E.x,e.z-E.z)>145)return 0;const S=E.x-x.uz*2.7,P=E.z+x.ux*2.7;let C=S,F=P,D=Math.atan2(x.uz,x.ux),I=0,V=0,Z=0,tt=0;if(!y)Z=2.55+.28*Math.sin(v*5),g.visible=!0,g.position.set(C,n(C,F)+2.5+.09*Math.sin(v*3),F),g.rotation.y=v*2;else{const{elapsed:L,walk:H,side:W}=y;m.material.color.setHex(e.paint.color("taxi",p)),_.material.color.copy(m.material.color);const q=H+1.6,it=T?L:q-L,xt=Mi((it-H+.12)/.5)*(1-Mi((it-H-1.08)/.52));r.visible=xt>.01,r.position.set(1.05*W,0,.04),r.rotation.y=W*xt*1.12,tt=W*Mi(L/.55)*Mi((q-L)/.55);const At=Mi(it/H),$=Mi((it-H-.4)/.7),ut=W*(1.64-$*1.16),Et=1.02-.36*$,Pt=e.x+Math.cos(e.yaw)*ut-Math.sin(e.yaw)*Et-S,dt=e.z+Math.sin(e.yaw)*ut+Math.cos(e.yaw)*Et-P;if(C=S+Pt*At,F=P+dt*At,D=it<H?Math.atan2(Pt,-dt)+(T?0:Math.PI):e.yaw-W*Math.PI/2,V=Math.sin(it*9)*.54*Math.sin(Math.PI*At),I=Mi((it-H-.2)/.66),$>=.99)return tt}s.visible=!0,s.position.set(C,n(C,F)+.06+.05*Math.abs(V)-I*.48,F),s.rotation.y=-D,a.rotation.x=-I*.54;for(const{side:L,arm:H,leg:W}of f)W.rotation.x=V*L+I*.85,H.rotation.x=-V*L+I*.85,H.rotation.z=L*(L===1?Z:.08);return tt}}function Bx(i,t,e,n){const s=new zr(new Xe,new qe({roughness:.72}),16e3);s.frustumCulled=!1,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=new zr(new Zr(.5,8,6),new rn,900);r.frustumCulled=!1,i.add(r);const a=new Ye,l=new Ye,o=new xe,c=new Kt,h=new Map;function d(v,M=!0){const{x:y,z:T,yaw:E}=v,x=Math.sin(E),S=-Math.cos(E);a.position.set(y,n(y,T)+.044,T),a.rotation.set(M?Math.atan((n(y+x,T+S)-n(y-x,T-S))/2):0,-E,M?Math.atan((n(y-S,T+x)-n(y+S,T-x))/2):0,"YXZ"),a.updateMatrix()}function u(v,M,y,T,E,x,S,P=0,C=s){C.count>=C.instanceMatrix.count||(l.position.set(v,M,y),l.scale.set(T,E,x),l.rotation.x=P,l.updateMatrix(),o.multiplyMatrices(a.matrix,l.matrix),C.setMatrixAt(C.count,o),C.setColorAt(C.count++,c.setHex(S)))}const f=1976626,p=2376021,_=16774109;function m(v,M,y){d(v,!1);const T=y?Math.sin(e.time*7+M)*.55:0,E=[9780283,2582657,4290130,13203756,7818370,15582848][Math.abs(Math.floor(M))%6];u(0,1.08,0,.45,.65,.29,E),u(0,1.59,0,.29,.34,.28,14259559),u(0,1.76,.02,.31,.14,.31,M%2>1?9593149:4796715);for(const x of[-1,1]){const S=T*x;u(x*.118,.45,-Math.sin(S)*.36,.17,.77,.2,2570579,-S),u(x*.118,.1,-Math.sin(S)*.69-.04,.18,.16,.28,f),u(x*.282,1.07,Math.sin(S)*.27,.13,.61,.16,E,S),u(x*.282,.76,Math.sin(S)*.52,.12,.16,.13,14787196)}}function g(v,M){if(!h.has(v)){const y=document.createElement("canvas");y.width=512,y.height=96;const T=y.getContext("2d");T.fillStyle="#101615",T.fillRect(0,0,512,96),T.font="bold 62px Arial",T.fillStyle="#ffcc57",T.textAlign="center",T.fillText(M,256,70,494);const E=new ui(y);E.colorSpace=ze;const x=new Qt(new Gn(2.07,.39),new rn({map:E}));x.matrixAutoUpdate=!1,i.add(x),h.set(v,x)}return h.get(v)}return v=>{e.step(Math.min(v,.08)),s.count=r.count=0;for(const M of h.values())M.visible=!1;for(const M of e.lights){if(Gt(t,M)>155)continue;const y=Lo(e.time,M);d(M);for(const E of[-1,1]){const x=Fa(M,E);if(t.rails(x.x,x.z)<=2.35)continue;const S=E*(M.width/2+.63);u(S,1.78,E*1.9,.105,3.55,.105,f),u(S,3.24,E*1.9,.49,1.34,.38,1384230);for(const[P,C]of["green","yellow","red"].entries())u(S,2.84+P*.4,E*2.1,.31,.31,.14,tu(y)===C?[3538823,16763682,16721432][P]:3752516,0,r);u(S,2.13,E*1.9,.3,.44,.28,1519675),u(S-E*.16,2.13,E*1.9,.11,.26,.12,y>=20&&y<30?3604361:16721946,0,r)}const T=eu(M,e.time);(T.moving||t.rails(T.x,T.z)>1.8)&&m(T,M.offset,T.moving)}for(const M of e.sidewalks.at(t.x,t.z)){if(Gt(t,M)>125)continue;const y=M.offset>16?1:-1,T=(e.time*1.22+M.offset)%32,E=8-Math.abs(16-T),x=y*(M.width/2+1.32),S=M.x+Math.sin(M.yaw)*E+Math.cos(M.yaw)*x,P=M.z-Math.cos(M.yaw)*E+Math.sin(M.yaw)*x;!t.blocked(S,P)&&t.clearance(S,P)>.25&&t.rails(S,P)>1.8&&m({x:S,z:P,yaw:M.yaw+(T>16?Math.PI:0)},M.offset,!0)}for(const M of e.vehicles){if(Gt(M,t)>205)continue;d(M);const y=M.line?.kind==="tram",T=M.line?.kind==="tram"?7:M.line?5.7:2;if(M.line){const E=t.paint.color(M.line.kind,y?1532588:M.line.kind==="bus"?8936115:15116579);u(0,1.69,0,2.39,2.76,T*2,_),u(0,.82,0,2.42,1.04,T*2+.02,E),u(0,1.95,0,2.43,1.27,T*2+.04,p),u(0,1.28,0,2.45,.09,T*2+.07,y?16764732:1343909),u(0,3.09,0,2.4,.15,T*2+.05,E),u(0,3.3,1,1.74,.34,4,8621718);for(let x=-T+.1;x<=T;x+=1.36)u(0,1.97,x,2.46,1.32,.09,_);for(const x of[-T+1.2,0,T-1.3]){u(1.235,1.49,x,.055,2.32,1.21,f);for(const S of[-1,1])u(1.27,1.71,x+S*.302,.035,1.68,.51,5467772)}for(const x of[-1,1]){u(x*.93,.77,-T-.03,.36,.19,.09,16770725),u(x*.93,.77,T+.03,.28,.22,.07,16266017),u(0,1.94,x*T,.08,1.32,.09,f),M.line.kind==="trolleybus"?u(x*.46,4.58,3.08,.085,.085,6.42,3488066,-.44):y&&(u(x*.48,4.02,.16,.065,.09,2.59,3357509,-.5),u(x*.48,5.3,.16,.065,.09,2.59,3357509,.5));const S=g(M.id*2+(x>0?1:0)+(M.returning?1e4:0),M.returning?"У ДЕПО":M.line.ref+"  "+M.line.to.toUpperCase());S.visible=!0,l.position.set(0,2.82,x*(T+.055)),l.scale.setScalar(1),l.rotation.set(0,x<0?Math.PI:0,0),l.updateMatrix(),S.matrix.multiplyMatrices(a.matrix,l.matrix),S.matrixWorldNeedsUpdate=!0}y&&u(0,5.94,-1,1.77,.09,.21,f)}else{const E=t.paint.color("car",[8229786,13055271,2704771,16578540,2639166,8074301,5264744][M.id%7]);let x=0,S=0,P=0,C=0;for(const D of M.crash.dents)D.side?D.x<0?P=Math.max(P,D.depth):C=Math.max(C,D.depth):D.z<0?x=Math.max(x,D.depth):S=Math.max(S,D.depth);const F=(P-C)*.27;u(F,.72,(x-S)*.35,1.85-(P+C)*.54,.78,4-(x+S)*.7,E);for(const D of M.crash.dents){const I=D.side?Math.sign(D.x)*(.93-(D.x>0?C:P)*.54):D.x,V=D.side?D.z:Math.sign(D.z)*(2.01-(D.z>0?S:x)*.7);u(I,.8,V,D.side?.04:.58,D.depth*.65,D.side?.61:.04,3487289,.12)}u(0,1.32,.16,1.67,.66,2.42,p),u(0,1.68,.16,1.69,.13,2.3,E),u(0,1.34,.18,1.7,.67,.12,f);for(const D of[-1,1])u(D*.62,.84,-2+x*.7,.44,.21,.08,16773324),u(D*.62,.84,2-S*.7,.48,.21,.08,15282716),u(0,.52,D*(2-(D>0?S:x)*.7),.47,.12,.05,_)}for(const E of[-1,1])for(const x of[-1,1])u(E*(M.line?1.09:.86),.36,x*T*.67,.24,.71,.83,1514275)}for(const M of[s,r])M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0)}}function kx(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new je;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}o.setIndex(d)}for(const h in r){const d=wc(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);const p=wc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function wc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=h.isInterleavedBufferAttribute?xn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),l=new Mn(a,e,n);let o=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=o/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const _=h.getComponent(u,p);l.setComponent(u+d,p,_)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}const Gx=new Float64Array(1);new Int32Array(Gx.buffer);function Hx(i,t=[]){const e=i.length,n=i[0].length,s=i.map((a,l)=>a.map((o,c)=>!c||!l||c===n-1||l===e-1?o:(4*o+2*(a[c-1]+a[c+1]+i[l-1][c]+i[l+1][c])+i[l-1][c-1]+i[l-1][c+1]+i[l+1][c-1]+i[l+1][c+1])/16));function r(a){return[(1-a)**3,4-6*a*a+3*a**3,1+3*a+3*a*a-3*a**3,a**3]}return(a,l)=>{const o=Math.max(1,Math.min(n-3,412+a*3600/73e3)),c=Math.max(1,Math.min(e-3,217.6+l*3600/111200)),h=Math.floor(o),d=Math.floor(c),u=r(o-h),f=r(c-d);let p=0;for(let g=0;g<4;g++)for(let v=0;v<4;v++)p+=s[d+g-1][h+v-1]*u[v]*f[g]/36;if(t.length)return Hh(t,a,l,p-260);const _=Math.abs(l+35.58+(a-747.4)*.345),m=Math.min(1,(a-690)/65,(988-a)/55,(44-_)/30);return(m>0?p+(240-p)*m:p)-260}}function Vx(i,t,e){const n=new Map,s=new qe({vertexColors:!0,roughness:.95});function r(l,o,c,h,d,u,f,p=!1,_){const m=u===9544555&&[-100,-50,0,50,100].some(S=>[-100,-50,0,50,100].some(P=>e(l+S,c+P))),g=h>40?m?3:8:2.5,v=p?new Bs(0,h/2,24,Math.ceil(h/5)):new Gn(h,d,Math.ceil(h/g),Math.ceil(d/g));v.rotateX(-Math.PI/2),v.rotateY(f),v.translate(l,o,c);const M=v.attributes.position,y=v.attributes.uv,T=new Float32Array(M.count*3),E=new Kt(u);for(let S=0;S<M.count;S++){const P=M.getX(S),C=M.getZ(S),F=u===9544555&&e(P,C);M.setY(S,F?Rc-2:o+t(P,C)),E.toArray(T,3*S),_&&y.setXY(S,y.getX(S)*h/4,y.getY(S)*d/4)}if(v.computeVertexNormals(),_){const S=new Qt(v,_);S.receiveShadow=!0,i.add(S);return}v.setAttribute("color",new Mn(T,3));const x=Math.floor(l/130)+","+Math.floor(c/130);n.has(x)||n.set(x,[]),n.get(x)?.push(v)}function a(){for(const l of n.values()){const o=new Qt(kx(l),s);o.receiveShadow=!0,i.add(o)}n.clear()}return{surface:r,finish:a}}const Wx={8:15126430,25:14270374,34:12112839,35:14721651,36:15327689,37:14064006,38:11452115,43:15124631,44:14725223,48:16770748,50:10864354,52:12050899,53:15387557,56:15710868,58:12288869,62:16117211,66:14791841,67:13287843,68:14986356,69:15320966,70:15582839,71:12101783,73:16770492,75:13031626,76:15719870,79:14866115,80:13535593,81:15062711,87:15125635,95:14863244},Tc=new Ri(.47,.52,1,12),Ro=new Ri(.5,.5,1,20);Ro.rotateZ(Math.PI/2);function Xx(i,t,e,n,s,r,a,l,o){const c=Math.hypot(n-t,s-e),h=Math.atan2(n-t,s-e),d=16773590,u=["70","68","73","67","8","87"].includes(i),f=["75","52","34"].includes(i)?2446164:["56","58","37","25"].includes(i)?9189682:3425368;function p(_,m,g,v,M,y,T,E=0){o(t+(n-t)*_+Math.cos(h)*E,m,e+(s-e)*_-Math.sin(h)*E,M,v,g,y,h,T)}if(p(.5,r+.26,c+.35,.2,.7,5857384),p(.5,r-.24,c+.3,.1,1.12,d),u)for(let _=0;_<l;_++){const m=_/l;p(m,r*.46,.65,r*.88,.65,d,Tc,.31),p(m,r*.46,.65,r*.88,.65,d,Tc,-.31),p(m,r*.88,.92,.32,1.55,d),p(m,.51,.89,1,1.55,d)}else if(c>5)for(let _=0;_<l;_++){const m=(_+.5)/l;if(_===Math.floor(l/2))p(m,1.5,1.85,3,.68,4798510),p(m,2.1,1.55,1.25,.72,2571085),p(m,1.5,.075,2.98,.76,13739630),p(m,.14,2.15,.28,1.6,10391682);else{p(m,3.04,2.73,.19,1.79,f);for(const g of[-1,1])p(m,2.93,2.75,.22,.11,f,void 0,g*.88)}["75","80","38","48","50","56"].includes(i)&&(p(m,a+a*.52+.89,1.75,1.61,.46,d,Ro),p(m,a+a*.52+.91,1.39,1.29,.49,4544107,Ro))}}const xs=new O;function vn(i,t,e,n,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;xs.copy(t),xs[n]=0,xs.normalize();const c=.5*a/(a+l),h=1-xs.angleTo(i)/o;return Math.sign(xs[e])===1?h*c:l/(a+l)+c+c*(1-h)}class jo extends Xe{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const o=new O,c=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new O,m=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(o.fromArray(d,g),c.copy(o),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(o.x)+c.x*r,d[g+1]=h.y*Math.sign(o.y)+c.y*r,d[g+2]=h.z*Math.sign(o.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[v+0]=vn(_,c,"z","y",r,n),f[v+1]=1-vn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-vn(_,c,"z","y",r,n),f[v+1]=1-vn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-vn(_,c,"x","z",r,t),f[v+1]=vn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-vn(_,c,"x","z",r,t),f[v+1]=1-vn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-vn(_,c,"x","y",r,t),f[v+1]=1-vn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=vn(_,c,"x","y",r,t),f[v+1]=1-vn(_,c,"y","x",r,e);break}}static fromJSON(t){return new jo(t.width,t.height,t.depth,t.segments,t.radius)}}const Vr={};function qx(i,t,e){const n=new Rx({antialias:!0});Vr.canvas=n.domElement,Vr.info=()=>n.info.render,document.body.prepend(n.domElement),n.shadowMap.enabled=!0,n.shadowMap.type=bs;const s=new Pl,r=new Rn(57,1,.08,360);s.add(r);const a=Cx(r);s.background=new Kt(10083327),s.fog=new Wo(13166068,.0065),s.add(new Td(16775935,14015466,1.76));const l=new Cd(16772304,2.25);s.add(l,l.target),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:220}),l.shadow.mapSize.set(1024,1024),l.shadow.normalBias=.035,l.shadow.bias=-2e-4;function o(){n.setPixelRatio(Math.min(ys.maxPixelRatio,devicePixelRatio)),n.setSize(innerWidth,innerHeight),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()}o(),window.addEventListener("resize",o);const c=new Xe,h=new Yo(1),d=new Ri(.5,.5,1,24),u=new qe({roughness:.88,flatShading:!0});let f=728;function p(){return f=f*16807%2147483647,f/2147483647}function _(X){return X[Math.floor(p()*X.length)]}const m=new Ye,g=new Map;if(!i.heights)throw Error("Missing terrain");const v=Hx(i.heights,i.bridges),M=Bx(s,t,e,v),y=Nx(),T=i.banks.map(X=>X.map(([z,k])=>new yt(z,-k))),E=new bo(T[0]);for(const X of T.slice(1))E.holes.push(new Eo(X));const x=new fi({uniforms:{time:{value:0}},side:Cn,vertexShader:`varying vec3 worldPos;
    void main(){worldPos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);}`,fragmentShader:`varying vec3 worldPos;uniform float time;
    void main(){
      vec2 p=worldPos.xz;
      float d=distance(cameraPosition,worldPos);
      float t=time*.8;
      float wave=sin(p.y*3.+t+sin(p.x*.62+t))+sin(p.y*4.8-t+sin(p.x*.46))*0.6;
      float glint=smoothstep(1.3,1.55,wave)*.36;
      vec3 color=mix(vec3(.024,.23,.32),vec3(.16,.51,.57),.48+.18*wave)+glint;
      gl_FragColor=vec4(mix(color,vec3(.57,.74,.85),1.-exp(-.000038*d*d)),1.);
      #include <colorspace_fragment>
    }`}),S=new Qt(new Br(E),x);S.rotation.x=-Math.PI/2,S.position.y=Rc,s.add(S);const P=new Map,C=new Map,F=new Map,D=200,I=(X,z)=>Math.floor(X/D)*1e4+Math.floor(z/D),V=new Map;for(const X of i.yards??[])for(let z=1;z<X.length;z++){const k=X[z-1],Q=X[z],st=I((k[0]+Q[0])/2,(k[1]+Q[1])/2);V.has(st)||V.set(st,[]),V.get(st)?.push([k,Q])}for(const X of i.buildings){const z=I(...X[1][0]);P.has(z)||P.set(z,[]);const k=P.get(z),[Q,st]=X[1][0];let A=Math.abs(Math.round(Q*157+st*193))%6;k.length&&C.get(k[k.length-1][1])===A&&(A=(A+1)%6),C.set(X[1],A),k.push(X)}for(const X of t.roads){const[z,k]=X,Q=I((z.x+k.x)/2,(z.z+k.z)/2);F.has(Q)||F.set(Q,[]),F.get(Q)?.push(X)}const Z=new Map;function tt(...X){const z=I(X[0],X[2]);Z.has(z)||Z.set(z,[]),Z.get(z)?.push(X)}Fx(i,t,tt);const L=new Map;for(const X of e.platforms){const z=I(X.x,X.z);L.has(z)||L.set(z,[]),L.get(z)?.push(X)}Lx(i,tt,X=>({width:0,d:t.rails(X.x,X.z)<2.4?0:t.clearance(X.x,X.z)}));const H=new Map;function W(X,z,k=!1,Q=!0){const st=new Pl,A=X*1e4+z,J=k?t.obstacles.fixed:new Lc;k||t.obstacles.chunks.set(A,J),st.userData.detailed=Q,f=728+Math.abs(A);const{surface:et,finish:rt}=Vx(st,v,t.water);let ct;function lt(j,ft,St,Tt,ue,zt,ee,qt=0,Dt=c){if(ct===void 0&&Tt<=.5&&zt<=.5&&ue>=1&&ft-ue/2<=.3&&J.insert(j,St,Math.max(Tt,zt)*.58+.04),ct===void 0&&ee!==4897752&&ft<.1&&ue<.2){et(j,ft+ue/2,St,Tt,zt,ee,qt,Dt===d);return}const Jt=[Math.floor(j/90),Math.floor(St/90),Dt.id].join();if(g.has(Jt)||g.set(Jt,{geo:Dt,items:[]}),m.position.set(j,ft+(ct??(ee===4897752?-25.6:v(j,St))),St),m.rotation.set(0,qt,0,"YXZ"),ct===void 0&&ft>5&&ue<.1){const fe=Math.sin(qt)*zt/2,Sn=Math.cos(qt)*zt/2,ye=v(j-fe,St-Sn),Pe=v(j+fe,St+Sn);m.position.y=ft+(ye+Pe)/2,m.rotation.x=-Math.atan2(Pe-ye,zt),zt=Math.hypot(zt,Pe-ye)}m.scale.set(Tt,ue,zt),m.updateMatrix(),g.get(Jt)?.items.push([m.matrix.clone(),ee])}if(k||et((X+.5)*D,-.38,(z+.5)*D,D,D,9544555,0),!k)for(const[[j,ft],[St,Tt]]of V.get(A)??[]){const ue=Math.hypot(St-j,Tt-ft);ue>.1&&et((j+St)/2,-.019,(ft+Tt)/2,3.8,ue+1.6,9670795,Math.atan2(St-j,Tt-ft))}const Ct=5462373,at=14077890,Ut=16775647;if(k){Ox(st,t,v,lt,et);for(const j of i.walks)for(let ft=1;ft<j.length;ft++){const[St,Tt]=j[ft-1],[ue,zt]=j[ft];lt((St+ue)/2,-.134,(Tt+zt)/2,3.8,.09,Math.hypot(ue-St,zt-Tt)+1,13286822,Math.atan2(ue-St,zt-Tt))}lt(-26,-.12,-103,32,.08,32,13286822,0,d);for(let j=0;j<24;j++){const ft=j*Math.PI/12,St=-26+32*Math.sin(ft),Tt=-103+32*Math.cos(ft);t.rails(St,Tt)<5||t.yard(St,Tt)<3||t.clearance(St,Tt)<1.2||Math.sin(ft)>.2||(lt(St,2,Tt,.49,4,.49,7819836),lt(St,6,Tt,3.25,4,3.25,6525258,ft,h))}}if(!k)for(const j of Z.get(A)??[])lt(...j);if(!k)for(const j of L.get(A)??[])Ux(st,j,v,lt);for(const[j,ft,St,Tt,,ue,zt,ee]of k?[]:F.get(A)??[]){let qt=function(Xt,se,kt,re,ce,Rt,Ee,Ue=c){lt(j.x+Jt*Xt+fe*se,kt,j.z+fe*Xt-Jt*se,re,ce,Rt,Ee,Sn,Ue)};const Dt=Gt(j,ft),Jt=(ft.x-j.x)/Dt,fe=(ft.z-j.z)/Dt,Sn=Math.atan2(Jt,fe);for(const[Xt,se,kt]of[[Tt+5.6,-.085,at],[Tt,-.045,Ct]]){qt(Dt/2,0,se,Xt,.1,Dt,kt);for(const re of[0,Dt])qt(re,0,se,Xt,.1,Xt,kt,d)}const ye=St==="Соборна вулиця";if(ye){(ue==="sett"||!ue&&j.x<410)&&et((j.x+ft.x)/2,.014,(j.z+ft.z)/2,Tt,Dt+.02,16777215,Sn,!1,y);for(const Xt of[-1,1])qt(Dt/2,Xt*(Tt/2+3.8),-.067,7.6,.1,Dt+.1,12629672),qt(Dt/2,Xt*(Tt/2+.06),.018,.23,.17,Dt,9735812)}if(zt&&St==="Пирогова вулиця"&&fe>0&&Dt>6)for(let Xt=3;Xt<Dt;Xt+=6){const se=j.x+Jt*Xt,kt=j.z+fe*Xt,re=t.near({x:se+fe*(Tt+2),z:kt-Jt*(Tt+2)}),Rt=(re.x-se)*fe-(re.z-kt)*Jt-(Tt+re.width)/2;if(!re.oneWay||re.name!==St||Rt<.65||Rt>10||(re.b.x-re.a.x)*Jt+(re.b.z-re.a.z)*fe>=0)continue;const Ee=(Tt+Rt)/2,Ue={x:se+fe*Ee,z:kt-Jt*Ee},dn=t.near(Ue);if(t.rails(Ue.x,Ue.z)<4||t.yard(Ue.x,Ue.z)<3||dn.d<dn.width/2+.28)continue;const cn=Math.min(6,Dt-Xt+3);qt(Xt,Ee,.024,Rt-.16,.07,cn,7771475);for(const b of[-1,1])qt(Xt,Ee+b*(Rt/2-.08),.053,.15,.09,cn,12236197);Xt%12===3?(qt(Xt,Ee,2,.32,4,.32,7819836),qt(Xt,Ee,4.5,1.67,2.4,1.8,5473353,h)):qt(Xt,Ee,.55,Math.min(.62,Rt*.46),.64,1.32,6985276,h)}const Pe=ee||(zt?1:Tt>6?2:1);if(!ye){for(let Xt=1;Xt<Pe;Xt++){const se=Tt*(Xt/Pe-.5);if(!zt&&Pe>=4&&Xt*2===Pe)for(const kt of[-1,1])qt(Dt/2,se+kt*.15,.021,.12,.015,Dt,Ut);else for(let kt=4;kt<Dt-2;kt+=6)qt(kt,se,.016,.14,.014,2.9,Ut)}if(zt&&Dt>=10)for(let Xt=6;Xt<Dt-3;Xt+=38)for(let se=0;se<Pe;se++){const kt=Tt*((se+.5)/Pe-.5);qt(Xt,kt,.027,.19,.014,3,Ut);for(const re of[-1,1]){const ce=kt+re*.34;lt(j.x+Jt*(Xt+1)+fe*ce,.028,j.z+fe*(Xt+1)-Jt*ce,.2,.014,1.34,Ut,Sn-re*.58)}}}for(const Xt of[-1,1]){if(!ye&&Dt>14&&qt(Dt/2,Xt*(Tt/2-.38),.018,.12,.02,Dt-5,Ut),t.onBridge((j.x+ft.x)/2,(j.z+ft.z)/2)){if(Xt===1){qt(Dt/2,0,-.64,Tt+5.4,1.08,Dt+.2,9673888);for(let kt=18;kt<Dt;kt+=36){qt(kt,0,-4.7,Tt*.76,8,2.1,9014926),qt(kt,0,-1.45,Tt+3,.7,3,10791074);for(const re of[-1,1])qt(kt,re*(Tt/2+1.85),4.1,.19,8.2,.19,3162445),qt(kt,re*(Tt/2+.7),8.15,2.6,.18,.38,4806502)}}const se=Xt*(Tt/2+2.35);qt(Dt/2,se,-.45,.49,1.35,Dt,10921376);for(const kt of[.4,1.2])qt(Dt/2,se,kt,.13,.1,Dt,3491928);for(let kt=0;kt<Dt;kt+=.8)qt(kt,se,.73,.067,1,.067,4412517);continue}for(let se=7;se<Dt-4;se+=10+p()*6){const kt=j.x+Jt*se+fe*Xt*(Tt/2+1.6),re=j.z+fe*se-Jt*Xt*(Tt/2+1.6);if(Math.abs(se-Dt/2)<3&&Dt>=38||t.clearance(kt,re)<1.2||t.water(kt,re)||e.stopIndex.at(kt,re).some(Rt=>Math.hypot(kt-Rt.x,re-Rt.z)<4))continue;const ce=t.near({x:kt,z:re});if(!(t.rails(kt,re)<5||t.yard(kt,re)<3||ce.d<ce.width/2+.9)&&!(ye&&p()<.72)&&!(Math.hypot(kt+863,re+46)<19))if(p()<.24)qt(se,Xt*(Tt/2+.6),3,.14,6,.14,3752010),qt(se,Xt*(Tt/2-.2),6,1.8,.12,.13,3752010),qt(se,Xt*(Tt/2-1.1),5.91,1,.18,.46,16774866);else{const Rt=4+p()*3;lt(kt,Rt*.31,re,.4,Rt*.62,.4,7819836);const Ee=_([5281606,7058490,8632896,4363608,10144067]);lt(kt,Rt*.82,re,2.25,Rt*.48,2.15,Ee,se,h),lt(kt+1.15,Rt*.74,re+.5,1.63,Rt*.32,1.57,Ee,se,h)}}}}if(k)for(const j of e.lights)for(let ft=-Math.floor(j.width/2-.5);ft<=j.width/2-.5;ft++)et(j.x+Math.cos(j.yaw)*ft,.064,j.z+Math.sin(j.yaw)*ft,.54,2.7,Ut,-j.yaw);rt();const Mt={48:16770748,70:14861977,75:14993045,73:15981228,68:15984592,72:14138784,24:9018536,50:15916455};for(const[j,ft,St]of k?[]:P.get(A)??[]){f=1+Math.abs(Math.round(ft[0][0]*113+ft[0][1]*307));const Tt=st.children.length,ue=ft.map(([ce,Rt])=>v(ce,Rt));ct=ue.reduce((ce,Rt)=>ce+Rt,0)/ue.length;const zt=Math.max(1,ct-Math.min(...ue)+1);if(St.name==="Преса"){Px(st,t,ft,ct);continue}if(St.name==="Водонапірна вежа"){Dx(st,ft),st.children[Tt].position.y+=ct;continue}const ee=St.wing?"70":St.address??"",qt=!!ee&&ee!=="24",Dt=ee?0:C.get(ft)??0,Jt=[16642517,16179910,4215654,15855338,9328706,4348245][Dt],fe=Math.min(16,j||(St.height?Math.max(1,Math.round(St.height/3.5)):qt?3:["garage","garages","shed","house"].includes(St.kind)?1:_([2,3,3,4]))),Sn={73:15.8,70:16,68:10.8},ye=St.height||Sn[ee]||fe*(qt?4.1:3.4);if(St.address==="70"){const ce=new Qt(new Zr(9,32,12,0,Math.PI*2,0,Math.PI/2),new qe({color:5662582}));ce.scale.y=.39,ce.position.set(-309,ye,24),ce.castShadow=!0,st.add(ce)}const Pe=ye/fe,Xt=Wx[ee]??(St.color?new Kt(St.color).getHex():Mt[ee]??(St.material==="brick"?11565152:[0,12350549,12635088,11322803,15056004,15458252][Dt]||_([13943976,14997439,14663829,16116695,13745068,14600350])));ee==="48"&&Ix(st,ye);const se=new Br(new bo(ft.map(([ce,Rt])=>new yt(ce,-Rt))));se.rotateX(-Math.PI/2);const kt=new Qt(se,new qe({color:St.roof||7763832,side:Cn}));kt.position.y=ye,kt.receiveShadow=!0,st.add(kt);let re=!!St.wing;for(let ce=0;ce<ft.length;ce++){let Rt=function(G,U,ht,pt,mt,_t){lt(Ee+(dn-Ee)*G,U,Ue+(cn-Ue)*G,mt,pt,ht,_t,N)};const[Ee,Ue]=ft[ce],[dn,cn]=ft[(ce+1)%ft.length],b=Math.hypot(dn-Ee,cn-Ue);if(!b||b>180)continue;const N=Math.atan2(dn-Ee,cn-Ue);if(Rt(.5,(ye-zt)/2,b+.15,ye+zt,.32,Xt),!Q||(Rt(.5,ye,b+.5,.45,.75,Jt),Rt(.5,Pe-.1,b+.25,.24,.6,16774105),Rt(.5,.34,b+.25,.68,.5,10719619),b<2.6||t.near({x:(Ee+dn)/2,z:(Ue+cn)/2}).d>58))continue;const K=Math.max(1,Math.round(b/(qt?3.4:[3,2.7,4.2,3.8,3.2,4.5][Dt])));if(Dt===2||Dt===5)for(let G=1;G<fe;G++)Rt(.5,G*Pe,b,.38,.45,Jt);if(Dt===1||Dt===4)for(const G of[0,1])Rt(G,ye/2,.45,ye,.64,Jt);if(ee){Xx(ee,Ee,Ue,dn,cn,ye,Pe,K,lt);const G=16774105;if(Rt(.5,ye-.49,b+.5,.14,.91,G),Rt(.5,Pe+.15,b+.4,.12,.87,G),!re&&b>6){const U={x:(Ee+dn)/2,z:(Ue+cn)/2},ht=t.near(U),pt=Math.sign((ht.x-U.x)*Math.cos(N)-(ht.z-U.z)*Math.sin(N));if(ht.name==="Соборна вулиця"&&ht.d<36){const mt=ee==="24"?"SKY PARK":ee==="48"?"С А В О Й":"СОБОРНА  "+ee;Hr(st,mt,U.x+pt*.66*Math.cos(N),U.z-pt*.66*Math.sin(N),Pe-.68,N+pt*Math.PI/2,4.4),re=!0}}for(let U=0;U<=K;U++)Rt(U/K,ye/2,.32,ye,.57,G),Rt(U/K,ye-.82,.57,.45,.79,G);for(let U=1;U<Pe/.45;U++)Rt(.5,U*.42,b,.038,.39,10325624)}for(let G=0;G<K;G++){const U=(G+.5)/K;for(let ht=0;ht<fe;ht++){const pt=(ht+.52)*Pe;if(Dt){const mt=!ht&&G%5===Math.floor(Math.min(K,5)/2),_t=Dt===2||Dt===5,Lt=Math.min(b/K*.86,_t?3.5:Dt===1?1.27:2.05),Ft=Dt===4?2.22:_t?1.88:1.55;if(mt){Rt(U,1.3,1.68,2.6,.55,Jt),Rt(U,1.23,1.33,2.46,.58,3162708),Rt(U,1.55,.95,1.34,.62,7508899),Rt(U,2.72,_t?3.55:2.3,.19,1.85,Jt);continue}if(Rt(U,pt,Lt,Ft,.45,_t?Jt:16774107),Rt(U,pt,Lt-.17,Ft-.19,.49,_([4215912,7574693,5730436])),_t)for(const ne of[-1,1])Rt(U+ne*.15/K,pt,.07,Ft,.51,Jt);else Rt(U,pt,.075,Ft,.51,16774625);(Dt===1||Dt===4)&&Rt(U,pt+Ft/2+.1,Lt+.34,.2,.72,Jt),ht&&(Dt===3&&G%2===0||Dt===5&&G%4===2)&&(Rt(U,pt-1.1,Lt+.28,.17,1.92,15656919),Rt(U,pt-.69,Lt+.22,.78,1.85,Dt===3?7508117:Jt),Rt(U,pt-.29,Lt+.26,.07,1.95,3752530));continue}if(ee&&(Rt(U,pt+.44,1.58,.08,.54,16775658),Rt(U,pt-1.08,1.94,.18,.79,16773080),Rt(U,pt+1.12,1.91,.16,.71,16773080),ht>0&&G%3===1&&["48","50","75","73","71","69"].includes(ee))){Rt(U,pt-1.24,2.4,.2,2.22,16772825);for(const mt of[-1,1])for(let _t=0;_t<10;_t++){const Lt=U+(_t-4.5)*.24/b;lt(Ee+(dn-Ee)*Lt+mt*Math.cos(N),pt-.75,Ue+(cn-Ue)*Lt-mt*Math.sin(N),.04,1,.04,3354937,N),_t===0&&lt(Ee+(dn-Ee)*U+mt*Math.cos(N),pt-.25,Ue+(cn-Ue)*U-mt*Math.sin(N),.08,.09,2.44,3354937,N)}}Rt(U,pt,ht?1.56:2.55,2.04,.43,16775402),Rt(U,pt,ht?1.32:2.3,1.79,.46,_([4613243,6851745,3691883])),Rt(U,pt,.075,1.82,.48,15196110),!ee&&b>6&&(Rt(U,pt+.26,ht?1.32:2.3,.075,.49,15196110),Rt(U,pt-.99,ht?1.8:2.6,.12,.66,15130321),ht&&fe>=3&&G%3===1&&St.kind!=="office"?(Rt(U,pt-1.08,2.3,.17,1.94,13420213),Rt(U,pt-.65,2.24,.72,1.85,St.material==="brick"?11828329:12305862),Rt(U,pt-.24,2.3,.07,1.92,4279385)):!ht&&G%3===0&&(Rt(U,1.17,1.26,2.35,.55,2503492),Rt(U,1.45,.94,1.48,.57,5598842),Rt(U,.1,1.9,.2,1.5,9669504))),!ee&&!ht&&G%3===0&&Rt(U,2.94,2.85,.32,1.94,11487545)}}}for(let ce=Tt;ce<st.children.length;ce++)st.children[ce].position.y+=ct}for(const{geo:j,items:ft}of g.values()){const St=new zr(j,u,ft.length);ft.forEach(([Tt,ue],zt)=>{St.setMatrixAt(zt,Tt),St.setColorAt(zt,new Kt(ue))}),St.castShadow=St.receiveShadow=Q,St.computeBoundingSphere(),st.add(St)}return g.clear(),st}s.add(W(0,0,!0));let q=1/0,it=1/0;function xt(){if(Math.hypot(t.x-q,t.z-it)<18)return;q=t.x,it=t.z,t.localBuildings=[];const X=new Map,z=Math.floor(t.x/D),k=Math.floor(t.z/D);for(let Q=z-2;Q<=z+2;Q++)for(let st=k-2;st<=k+2;st++){const A=Q*1e4+st,J=Math.hypot(Math.max(0,Math.abs(t.x-(Q+.5)*D)-D/2),Math.max(0,Math.abs(t.z-(st+.5)*D)-D/2)),et=H.get(A);if(!(J>(et?370:335))){if(J<=250)for(const[,rt]of P.get(A)??[])t.localBuildings.push(rt);X.set(A,{i:Q,j:st,detailed:J<(et?.userData.detailed?190:145)})}}for(const[Q,st]of H)X.get(Q)?.detailed!==st.userData.detailed&&(s.remove(st),st.traverse(A=>{if(A instanceof zr){A.dispose();return}A instanceof Qt&&(A.geometry.dispose(),A.material!==y&&(A.material.map?.dispose(),A.material.dispose()))}),H.delete(Q),t.obstacles.chunks.delete(Q));for(const[Q,{i:st,j:A,detailed:J}]of X)if(!H.has(Q)){const et=W(st,A,!1,J);H.set(Q,et),s.add(et)}}const At=new We;s.add(At);const $=16758272,ut=1448740,Et=2110279,Pt=new qe({color:$,roughness:.34});function dt(X,z,k,Q,st,A,J,et=.04){const rt=new Qt(Q===2.08?new Xe(Q,st,A,18,8,36):new jo(Q,st,A,2,et),J===$?Pt:new qe({color:J,roughness:.34}));if(Q===2.08){const ct=rt.geometry.attributes.position;for(let lt=0;lt<ct.count;lt++){const Ct=new O().fromBufferAttribute(ct,lt),at=Ct.clone().clamp(new O(-.84,-.245,-2.1),new O(.84,.245,2.1));Ct.sub(at).clampLength(0,.2).add(at),ct.setXYZ(lt,Ct.x,Ct.y,Ct.z)}rt.geometry.computeVertexNormals()}return rt.position.set(X,z,k),rt.castShadow=!0,rt.receiveShadow=!0,At.add(rt),rt}const Vt=dt(0,.68,0,2.08,.89,4.6,$,.24);Vt.material=Pt.clone();const Re=dt(0,1.29,.08,1.86,.86,2.91,Et,.35),Bt=[];n.localClippingEnabled=!0;const Zt=Array.from({length:5},()=>new Yn);for(const X of[Vt,Re])X.material.clipIntersection=!0,X.material.clipShadows=!0;dt(0,.52,.73,1.79,.27,.68,3490131),dt(0,.92,1.075,1.77,.8,.14,2897218),dt(0,.37,.56,1.92,.1,1.14,1448740),dt(0,1.02,.58,.64,1.24,1.07,1910065),dt(0,.97,.06,1.8,1.2,.09,2437955);function Me(X){if(X){At.updateMatrixWorld(),Zt[0].normal.set(-X,0,0),Zt[0].constant=.3,Zt[1].normal.set(0,0,-1),Zt[1].constant=.065,Zt[2].normal.set(0,0,1),Zt[2].constant=-1.105,Zt[3].normal.set(0,-1,0),Zt[3].constant=.39,Zt[4].normal.set(0,1,0),Zt[4].constant=-1.62;for(const z of Zt)z.applyMatrix4(At.matrixWorld)}for(const z of[Vt,Re])!!z.material.clippingPlanes!=!!X&&(z.material.clippingPlanes=X?Zt:null,z.material.needsUpdate=!0);for(const z of Bt)z.visible=z.position.z<.065||Math.sign(z.position.x)!==X}dt(0,1.69,.06,1.72,.15,2.41,$,.12),dt(0,1.84,.06,.96,.29,.45,ut),dt(0,.42,2.26,1.96,.19,.16,ut),dt(0,.9,2.28,1.93,.26,.08,ut);for(const X of[-1,1]){dt(X*.69,.92,2.32,.5,.18,.08,16720664).material.emissive.setHex(15668480),dt(X*1.07,1.27,-.88,.34,.19,.27,$),dt(X*.925,1.34,.04,.06,.65,.14,ut);for(const z of[-1,1])dt(X*1,.4,z*1.44,.26,.8,.85,ut,.12),dt(X*.822,1.38,z*1.21+.08,.14,.69,.19,$).rotation.x=-z*.32;for(let z=0;z<15;z++)Bt.push(dt(X*1.04,.9+z%2*.119,(z-7)*.12,.025,.12,.12,ut,.001))}function jt(X,z,k,Q,st,A){const J=document.createElement("canvas");J.width=256,J.height=72;const et=J.getContext("2d");et.fillStyle=A,et.fillRect(0,0,256,72),et.fillStyle="#11151c",et.font="900 62px Arial",et.textAlign="center",et.fillText(st,128,59);const rt=new ui(J);rt.colorSpace=ze;const ct=new Qt(new Gn(k,Q),new rn({map:rt}));ct.position.set(0,X,z),At.add(ct)}jt(1.85,.29,.91,.26,"TAXI","#ffcf22"),jt(.67,2.31,.72,.19,"AB 7777","#ffffff");const Be=At.children.flatMap(X=>!(X instanceof Qt)||X.position.y>1.6||X.position.y===.4?[]:[{mesh:X,original:X.geometry.attributes.position.clone()}]);let we=0;function an(){const X=t.crash.dents.reduce((z,k)=>z+k.depth,0);if(X!==we){we=X;for(const{mesh:z,original:k}of Be){const Q=z.geometry.attributes.position,st=new Float32Array(Q.count*3);for(let A=0;A<Q.count;A++){const J=k.getX(A),et=k.getY(A),rt=k.getZ(A),ct=J+z.position.x,lt=rt+z.position.z,Ct=et+z.position.y;let at=0,Ut=0,Mt=0;for(const ft of t.crash.dents){const St=(ct-ft.x)**2+(lt-ft.z)**2+1.6*(Ct-.78)**2,Tt=ft.depth*Math.exp(-St*1.35);ft.side?at-=Math.sign(ft.x)*Tt:Ut-=Math.sign(ft.z)*Tt,Mt+=Tt}const j=Math.sin(23*ct+17*lt+9*Ct);Q.setXYZ(A,J+Math.max(-.55,Math.min(.55,at)),et+Math.min(.5,Mt)*(.1+j*.16),rt+Math.max(-.6,Math.min(.6,Ut))),st.fill(Math.max(.12,1-Mt*(1.55+j)),A*3,A*3+3)}Q.needsUpdate=!0,z.geometry.setAttribute("color",new Mn(st,3)),z.material.vertexColors=!0,z.material.needsUpdate=!0,z.geometry.computeVertexNormals()}}}const pe=document.createElement("canvas");pe.width=256,pe.height=128;const Ce=pe.getContext("2d");Ce.fillStyle="#132531",Ce.beginPath(),Ce.roundRect(4,4,248,120,34),Ce.fill(),Ce.strokeStyle=Ce.fillStyle="#67efbf",Ce.lineWidth=7,Ce.stroke(),Ce.textAlign="center",Ce.font="900 84px Arial",Ce.fillText("СТО",128,94);const Fe=new ui(pe);Fe.colorSpace=ze;const tn=new uh({map:Fe,transparent:!0}),on=new Bs(5.5,6,56),ln=new rn({color:6811583}),B=[];for(const X of t.garages){const z=v(X.x,X.z),k=new Ff(tn);k.scale.set(4,2,1),k.position.set(X.x,z+6.6,X.z);const Q=new Qt(on,ln);Q.rotation.x=-Math.PI/2,Q.position.set(X.x,z+.16,X.z),B.push(k),s.add(k,Q)}const Ne=new We;s.add(Ne);const _e=new rn({color:16765469});for(const X of[-1,1]){const z=new Qt(new Xe(.14,.02,9),_e);z.position.x=1.13*X,Ne.add(z);const k=new Qt(new Xe(2.4,.02,.14),_e);k.position.z=4.5*X,Ne.add(k)}const Se=new Qt(new Xe(2.2,.01,8.9),new rn({color:16764185,transparent:!0,opacity:.2}));Ne.add(Se);const vt=zx(s,At,t,v),me=new Qt(new Bs(3.5,4,48),new rn({color:16765469}));me.rotation.x=-Math.PI/2,s.add(me);const Ot=document.getElementById("marker"),Ht=new O;let R=0,w=t.yaw,Y=0,ot=0;const nt=n.domElement;let gt;return nt.onpointerdown=X=>{gt=X,nt.setPointerCapture(X.pointerId)},nt.onpointermove=X=>{gt?.pointerId===X.pointerId&&(Y=(X.clientX-gt.clientX)*4/innerWidth,ot=pf.clamp((X.clientY-gt.clientY)*1.6/innerHeight,-.48,.9))},nt.onlostpointercapture=()=>{gt=void 0,Y=0,ot=0},(X,z)=>{x.uniforms.time.value+=X,xt(),M(X),an(),w+=(t.yaw-w)*(1-Math.exp(-X*7));const{x:k,z:Q,yaw:st,destination:A}=t;for(const zt of B){const ee=Gt(zt.position,t),qt=Math.max(1.6,Math.min(4,ee*.16));zt.scale.set(qt,qt/2,1),zt.visible=ee>8}const J=v(k,Q),et=Math.sin(st),rt=-Math.cos(st),ct=Math.atan((v(k+et*2,Q+rt*2)-v(k-et*2,Q-rt*2))/4),lt=Math.atan((v(k-rt,Q+et)-v(k+rt,Q-et))/2);At.position.set(k,J+.045,Q),At.rotation.set(ct,-st,lt,"YXZ"),l.position.set(k-48,J+84,Q+36),l.target.position.set(k,J,Q);const Ct=r.aspect<.86,at=vt(X);Vt.material.color.setHex(t.paint.color("taxi",$)),Me(t.transfer&&At.getObjectByName("rear-door")?.visible?t.transfer.side:0);let Ut=at*.48;for(;Math.abs(Ut)>.02;){const zt=w-Ut;if(![3,5,6,7,9].some(ee=>t.blocked(k-Math.sin(zt)*ee,Q+Math.cos(zt)*ee)))break;Ut*=.65}const Mt=w-Ut,j=t.cameraMode===3&&!t.transfer;At.visible=!j,Pt.color.setHex(t.paint.color("taxi",$)),a(j,t.speed,t.steer,t.paint.color("taxi",$)),R+=(Math.min(1,Math.abs(t.speed)/26)*2.5-R)*(1-Math.exp(-X*3));const ft=Ct?12:9;let St=(t.transfer?ft:[6.6,9,14,9][t.cameraMode]+(Ct?3:0)+R)-Math.abs(at)*(Ct?2.8:3.1);for(let zt=3;zt<=St;zt+=1){const ee=k-Math.sin(Mt)*zt,qt=Q+Math.cos(Mt)*zt;let Dt=!1;for(const Jt of t.obstacles.chunks.values())if(Jt.at(ee,qt).some(fe=>fe.radius>.25&&Math.hypot(fe.x-ee,fe.z-qt)<2.3)){Dt=!0;break}if(Dt||e.vehicles.some(Jt=>Jt.line&&Si({x:k-Math.sin(Mt)*zt,z:Q+Math.cos(Mt)*zt,half:.5,side:.55,yaw:Mt},Jt))||t.blocked(k-Math.sin(Mt)*zt,Q+Math.cos(Mt)*zt)&&!t.water(k-Math.sin(Mt)*zt,Q+Math.cos(Mt)*zt)){St=Math.max(2,zt-1);break}}r.position.set(k-Math.sin(Mt)*St,4.7+v(k-Math.sin(Mt)*St,Q+Math.cos(Mt)*St),Q+Math.cos(Mt)*St),r.rotation.set((Ct?-.21:-.245)+ot+ct-Math.atan2(3.8,St)+Math.atan2(3.8,Ct?12:9),-Mt+Y,0,"YXZ"),j&&(r.position.set(k-.32*Math.cos(st)+.22*et,J+1.48,Q-.32*Math.sin(st)+.22*rt),r.rotation.set(ct-.07+ot,-st+Y,lt,"YXZ")),me.visible=!t.transfer&&!t.detour&&t.phase!=="idle",me.position.set(A.x,v(A.x,A.z)+.13,A.z),me.rotation.set(-Math.PI/2-Math.atan((v(A.x,A.z+2)-v(A.x,A.z-2))/4),0,Math.atan((v(A.x+2,A.z)-v(A.x-2,A.z))/4),"ZXY");const Tt=A.curb;if(Ne.visible=me.visible&&!!Tt,Tt){me.visible=!1,Ne.position.copy(me.position);const{ux:zt,uz:ee}=Tt,qt=(Dt,Jt)=>Math.atan((v(A.x+Dt,A.z+Jt)-v(A.x-Dt,A.z-Jt))/2);Ne.rotation.set(qt(zt,ee),-Math.atan2(zt,-ee),qt(-ee,zt),"YXZ"),_e.color.setHex(t.inBay?6811583:16765469)}n.render(s,r);const ue=z.find(zt=>Gt(zt,t)>14)??A;Ht.set(ue.x,v(ue.x,ue.z)+4.6,ue.z).project(r),Ot.hidden=!!t.transfer||!me.visible&&!Ne.visible&&!t.detour||Ht.z>1||(t.detour?!!t.garage:t.ready),Ot.style.left=(Ht.x+1)*50+"%",Ot.style.top=(1-Ht.y)*50+"%"}}const Ac="vinnytsia-taxi.fps";function Yx(i){const t=document.createElement("div");t.id="perf",document.body.append(t);let e=location.search.includes("fps");try{e||=localStorage.getItem(Ac)==="1"}catch{}t.hidden=!e;let n=0,s=0,r=0,a=0;const l={fps:0,worstMs:0,calls:0,triangles:0};return document.addEventListener("visibilitychange",()=>{n=s=r=a=0,l.fps=0}),{stats:l,toggle(){t.hidden=!t.hidden;try{localStorage.setItem(Ac,t.hidden?"0":"1")}catch{}},frame(o){if(n&&(a=Math.max(a,o-n)),n=o,s||=o,r++,o-s<500)return;const{calls:c,triangles:h}=i();Object.assign(l,{fps:Math.round(r*1e3/(o-s)),worstMs:Math.round(a),calls:c,triangles:h}),s=o,r=0,a=0,t.hidden||(t.textContent=`${l.fps} FPS · макс ${l.worstMs} мс · ${c} викликів · ${Math.round(h/1e3)}k трикутників`)}}}const Zx="https://api-production-c9871c0d.up.railway.app/api/events",_s=i=>Math.round(i*100)/100;function Jx(i,t,e){const n=[],s=[],r=o=>{s.push(o.slice(0,500)),s.length>20&&s.shift()};window.addEventListener("error",o=>r(`${o.message} ${o.filename}:${o.lineno}`)),window.addEventListener("unhandledrejection",o=>r(String(o.reason)));let a=0,l="";return{sample(o){o<a||(a=o+1e3/Qr.traceHz,n.push({t:Math.round(o),x:_s(i.x),z:_s(i.z),yaw:_s(i.yaw),speed:_s(i.speed),drift:_s(i.crash.drift),phase:i.phase,keys:[...t].join(" "),fps:e.fps,worstMs:e.worstMs}),n.length>Qr.traceSeconds*Qr.traceHz&&n.shift())},capture(o){const c=document.createElement("canvas");c.width=640,c.height=Math.round(640*o.height/o.width)||1,c.getContext("2d")?.drawImage(o,0,0,640,c.height),l=c.toDataURL("image/jpeg",.6)},async send(o){const c=JSON.stringify({note:o.slice(0,1e3),at:new Date().toISOString(),build:import.meta.url.split("/").pop(),agent:navigator.userAgent,screen:[innerWidth,innerHeight,devicePixelRatio],save:Ua(i),trace:n,errors:s,shot:l});try{const d=await fetch(Zx.replace(/events$/,"reports"),{method:"POST",body:c});if(d.ok)return`Репорт №${(await d.json()).id} надіслано`}catch{}const h=document.createElement("a");return h.href=URL.createObjectURL(new Blob([c],{type:"application/json"})),h.download=`taxi-bug-${Date.now()}.json`,h.click(),setTimeout(()=>URL.revokeObjectURL(h.href),1e3),"Сервер недоступний, репорт збережено у файл"}}}function Kx(i,t){const e=document.querySelector("#volume");if(!e)throw Error("Missing volume");const n="vinnytsia-taxi.volume";try{e.value=localStorage.getItem(n)??"55"}catch{}const s=new Audio("./engine.mp3"),r=new Audio("./street.mp3");for(const o of[s,r])o.loop=!0,o.volume=0,o.preservesPitch=!1;let a=!1;const l=()=>{a||!e.valueAsNumber||(a=!0,Promise.all([s.play(),r.play()]).catch(()=>{a=!1}))};return window.addEventListener("keydown",l),window.addEventListener("pointerdown",l),e.oninput=()=>{try{localStorage.setItem(n,e.value)}catch{}l()},document.addEventListener("visibilitychange",()=>{document.hidden&&(s.volume=r.volume=0)}),(o,c)=>{if(!a)return;const h=o?e.valueAsNumber/100:0;if(!h){s.volume=r.volume=0;return}const d=Math.min(1,Math.abs(i.speed)/26),u=1+1.65*d+Math.abs(c)*.28;Math.abs(s.playbackRate-u)>.015&&(s.playbackRate+=(u-s.playbackRate)*.16),s.volume=h*(.5+.26*d+.2*Math.abs(c));let f=0;for(const p of t.vehicles){const _=(p.x-i.x)**2+(p.z-i.z)**2;_<1600&&(f+=Math.min(1,p.speed/10)*90/(90+_))}r.volume=h*(i.cameraMode===3?.65:1)*(.36+.16*d+Math.min(.46,f*.25))}}const $x="https://api-production-c9871c0d.up.railway.app/api/events";function Qx(i,t){const e=crypto.randomUUID(),n=(o,c)=>fetch($x,{method:"POST",keepalive:!0,body:JSON.stringify({event:o,session:e,...c})}).catch(()=>{});n("session_start");let s=i.trips,r=[],a=0,l=!1;setInterval(()=>{if(!l&&!document.hidden&&t.fps&&(r.push(t.fps),a=Math.max(a,t.worstMs),r.length===60)){l=!0;const o=Math.round(r.reduce((c,h)=>c+h)/r.length);n("perf",{fps:o,worstMs:a})}i.trips===s+1&&n("order_done",{fare:i.fare}),s=i.trips},1e3)}const wt=i=>document.getElementById(i);Oc({icons:{Wrench:pu,Wallet:du,Users:fu,Pause:hu,MapPin:cu,Radio:uu,X:mu}});async function jx(){const i=await(await fetch("./map.json")).json();i.transit=await(await fetch("./routes.json")).json(),i.heights=(await(await fetch("./terrain.json")).json()).samples;const t=new ol(i).randomStart();if(!i.transit)throw Error("Missing routes");const e=new nu(t,i.transit);new URLSearchParams(location.search).has("e2e")&&Object.assign(window,{taxi:{g:t,traffic:e}});const n=Kx(t,e),s=qx(i,t,e),r=document.querySelector("#map canvas").getContext("2d"),a=document.querySelector("dialog"),l=new Set,o=new Qh;let c=!1,h=[],d=0,u=0,f=0;function p(){const L=t.garage,H=t.repairCost,W=performance.now()<f&&!H,q=t.cash>=H;wt("service").hidden=!H&&!W,wt("serviceTitle").textContent=W?"Авто відремонтовано":L?t.parked?q?"Ремонт за "+H+" ₴":"Бракує "+(H-t.cash)+" ₴":"Зупиніться на СТО":t.detour?"СТО · "+Math.round(Es(h))+" м":"До СТО · "+H+" ₴",wt("serviceInfo").textContent=W?"Кузов 100%":L&&q?"Повне відновлення":t.detour?"Скасувати маршрут до СТО":L?"Потрібно "+H+" ₴":"Прокласти маршрут",wt("serviceKey").textContent=L&&q?"T":"F",wt("serviceKey").hidden=W||!!(L&&!q&&!t.detour)}function _(L){t.transfer||c||a.open||!t.damage||(L?t.repair()&&(f=performance.now()+2400,S()):t.toggleGarage(),g(!0))}wt("service").onclick=()=>_(!!t.garage&&(t.cash>=t.repairCost||!t.detour));function m(){r.resetTransform(),r.fillStyle="#212c38",r.fillRect(0,0,500,500),r.translate(250,250);const L=c?.032:1.12;c||r.rotate(-t.yaw),r.scale(L,L),r.translate(c?500:-t.x,c?-250:-t.z),r.lineCap="round",r.lineJoin="round";function H(q,it){r.strokeStyle=q,r.lineWidth=it/L,r.stroke()}r.beginPath();for(const q of i.banks){r.moveTo(...q[0]);for(const it of q)r.lineTo(...it)}if(r.fillStyle="#256183",r.fill("evenodd"),!c){r.fillStyle="#354352",r.beginPath();for(const q of t.localBuildings)if(!(Math.abs(q[0][0]-t.x)>280||Math.abs(q[0][1]-t.z)>280)){r.moveTo(...q[0]);for(let it=1;it<q.length;it++)r.lineTo(...q[it]);r.closePath()}r.fill()}if(!c){r.beginPath();for(const[q,it]of t.yardIndex.cells){const xt=Math.round(q/1e4),At=q-xt*1e4;if(!(Math.abs(xt*100-t.x)>340||Math.abs(At*100-t.z)>340))for(const[$,ut]of it)r.moveTo(...$),r.lineTo(...ut)}H("#415263",4)}const W=c?t.roads:t.index.at(t.x,t.z).map(q=>t.roads[q]);r.beginPath();for(const[q,it,,xt]of W)r.moveTo(q.x,q.z),r.lineTo(it.x,it.z),c||(H("#536272",Math.max(8,xt*L)),r.beginPath());if(c)H("#536272",.95);else{r.beginPath();for(const[q,it,,,,,xt]of W){if(!xt)continue;const At=Math.hypot(it.x-q.x,it.z-q.z);if(At<17)continue;const $=(q.x+it.x)/2,ut=(q.z+it.z)/2,Et=(it.x-q.x)/At,Pt=(it.z-q.z)/At;r.moveTo($-Et*4-Pt*3,ut-Pt*4+Et*3),r.lineTo($+Et*3,ut+Pt*3),r.lineTo($-Et*4+Pt*3,ut-Pt*4-Et*3)}H("#b2bfd2",2.4)}if(t.phase!=="idle"||t.detour){r.beginPath(),r.moveTo(t.x,t.z);for(const q of h)r.lineTo(q.x,q.z);H(t.detour?"#67efbf":"#ffd32b",c?4:10),r.beginPath(),r.arc(t.destination.x,t.destination.z,(c?6:15)/L,0,7),r.fillStyle="#ffcc19",r.fill(),H("#fff",c?2:5)}for(const q of e.vehicles)q.line&&(r.beginPath(),r.arc(q.x,q.z,(c?1.8:6)/L,0,Math.PI*2),r.fillStyle=q.line.kind==="tram"?"#75cbff":q.line.kind==="bus"?"#c1a0ff":"#ff9b40",r.fill());if(c){r.save(),r.scale(1/L,1/L),r.font="bold 11px Arial",r.textAlign="center",r.lineWidth=3,r.strokeStyle="#141b29",r.fillStyle="#fffcf3";for(const[q,,,it,xt]of Co)r.strokeText(q,it*L,xt*L),r.fillText(q,it*L,xt*L);r.restore()}for(const q of t.garages){r.save(),r.translate(q.x,q.z),c||r.rotate(t.yaw);const it=(c?1:2.2)/L;r.scale(it,it),r.beginPath(),r.roundRect(-14,-8,28,16,5),r.fillStyle="#67efbf",r.fill(),r.lineWidth=1.6,r.strokeStyle="#102a2b",r.stroke(),r.fillStyle="#102a2b",r.font="900 10px Arial",r.textAlign="center",r.fillText("СТО",0,3.5),r.restore()}r.translate(t.x,t.z),r.rotate(t.yaw),r.scale((c?.29:1)/L,(c?.29:1)/L),r.beginPath(),r.moveTo(0,-29),r.lineTo(21,22),r.lineTo(0,14),r.lineTo(-21,22),r.closePath(),r.fillStyle="#439dff",r.fill(),H("#fff",(c?4:6)*L)}function g(L=!1){wt("clock").textContent=t.timeLabel;const H=performance.now();h=o.update(t,H,L),wt("reroute").hidden=H>=o.notice,p(),wt("marker").classList.toggle("service",!!t.detour),wt("damage").hidden=!t.damage,wt("damage").textContent="Кузов "+(100-t.damage)+"%";const W=t.near(t);if(wt("street").textContent=W.d>W.width/2+2?"Поза дорогою · R":W.name,W.oneWay&&W.d<=W.width/2+1){const ut=(W.b.x-W.a.x)*Math.sin(t.yaw)-(W.b.z-W.a.z)*Math.cos(t.yaw);wt("street").textContent+=ut*(t.speed<0?-1:1)<0?" · Зустрічний рух":" · Одностороння"}wt("cash").textContent=t.cash+" ₴",wt("trips").textContent=String(t.trips),wt("km").textContent=String(Math.round(Math.hypot(t.speed*Math.sin(t.yaw)+t.crash.x,-t.speed*Math.cos(t.yaw)+t.crash.z)*3.6)),wt("meters").textContent=Math.round(Es(h))+" м",wt("status").textContent={offer:"Нове замовлення",pickup:"До пасажира",ride:"До місця призначення",idle:t.paid?"Поїздку завершено":"Шукаємо замовлення…"}[t.phase],wt("price").textContent=t.phase==="idle"&&!t.paid?"":(t.phase==="idle"?"+":"")+(t.fare+t.bonus)+" ₴";const q=t.phase==="pickup"||t.phase==="ride";wt("bonus").hidden=!t.bonus&&!t.availableBonus;const it=t.bonus?"Бонус +"+t.bonus+" ₴":"",xt=q&&t.availableBonus?"Ще +"+t.availableBonus+" ₴ за "+Math.ceil(t.seconds)+" с":"";wt("bonus").textContent=[it,xt].filter(Boolean).join(" · "),wt("origin").textContent=t.from.name;const At=Na(t.to);wt("dest").textContent=At?At+" · "+t.to.name:t.to.name,t.phase==="ride"&&!t.detour&&Math.hypot(t.x-t.to.x,t.z-t.to.z)<35&&(wt("status").textContent="До узбіччя"),t.phase==="pickup"&&!t.detour&&Math.hypot(t.x-t.from.x,t.z-t.from.z)<25&&(wt("status").textContent="До узбіччя"),t.transfer&&(wt("status").textContent=t.phase==="pickup"?"Пасажир сідає":"Пасажир виходить"),wt("stops").hidden=wt("buttons").hidden=t.phase==="idle",wt("skip").hidden=t.phase!=="offer";const $=wt("accept");if($.disabled=t.phase!=="offer"&&!t.ready,wt("buttons").hidden=t.phase==="idle"||!!t.transfer,$.replaceChildren($.disabled?t.detour?"Замовлення активне":!t.inBay&&Math.hypot(t.x-t.target.x,t.z-t.target.z)<12?"У жовту зону":Es(h)<10?"Зупиніться":wt("meters").textContent??"":t.phase==="offer"?"Прийняти":t.phase==="pickup"?"Забрати":"Висадити"),!$.disabled){const ut=document.createElement("kbd");ut.textContent="E",$.append(ut)}m()}function v(L=!1){L&&t.phase!=="offer"||(t.action(L),S(),g())}wt("accept").onclick=()=>v(),wt("skip").onclick=()=>v(!0),wt("map").onclick=L=>{if(c&&t.damage&&L.target===r.canvas){const H=r.canvas.getBoundingClientRect(),W=(L.clientX-H.left)*500/H.width-250,q=(L.clientY-H.top)*500/H.height-250,it=t.garages.find(xt=>Math.abs(W-(xt.x+500)*.032)<=15&&Math.abs(q-(xt.z-250)*.032)<=11);it&&(t.detour=it)}c=!c,wt("map").classList.toggle("big",c),l.clear(),g()};const M=wt("viewMode");function y(L){t.cameraMode=M.selectedIndex=L;try{localStorage.setItem("vinnytsia-taxi.camera",String(L))}catch{}}try{const L=Number(localStorage.getItem("vinnytsia-taxi.camera")??1);[0,1,2,3].includes(L)&&y(L)}catch{}M.onchange=()=>y(M.selectedIndex);let T=!1;const E=wt("loadGame");function x(){try{const L=localStorage.getItem(ea);if(E.disabled=!L,!L)return wt("saveInfo").textContent="Автозбереження кожні 15 с на цьому пристрої",!1;const H=JSON.parse(L);return wt("saveInfo").textContent=new Date(H.saved).toLocaleString("uk-UA",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})+" · "+H.cash+" ₴ · Рейсів "+H.trips,!0}catch{return wt("saveInfo").textContent="Збереження недоступне",!1}}function S(){if(!T)try{localStorage.setItem(ea,JSON.stringify(Ua(t))),x()}catch{wt("saveInfo").textContent="Не вдалося записати гру в браузері"}}function P(){wt("shop").hidden=!1,T=!1,wt("cheats").hidden=!1,wt("menuTitle").textContent="Пауза",E.textContent="Завантажити";for(const L of["saveGame","recover","resume"])wt(L).hidden=!1;a.close()}function C(L){return $h(t,L)?(e.syncService(!0),e.vehicles=e.vehicles.filter(H=>!Si(t,H)),f=0,l.clear(),g(!0),P(),!0):(wt("saveInfo").textContent="Збереження пошкоджене або несумісне",!1)}wt("saveGame").onclick=S,wt("cheats").onsubmit=L=>{L.preventDefault();const H=wt("code");if(T)return;const W=t.cheat(H.value);wt("result").textContent=W?"Таксі відремонтовано · 100%":"Невідомий чіткод",W&&(H.value="",g(!0),S())},E.onclick=()=>{try{C(localStorage.getItem(ea)??"")}catch{wt("saveInfo").textContent="Збереження недоступне"}},wt("newGame").onclick=()=>{confirm("Почати нову гру? Поточна зміна та її збереження будуть замінені.")&&C(JSON.stringify(Ua(new ol(i).randomStart())))&&S()},window.setInterval(()=>{!a.open&&!c&&S()},ys.autosaveMs),window.addEventListener("pagehide",()=>{S()}),document.addEventListener("visibilitychange",()=>{document.hidden&&!a.open&&S()}),a.oncancel=L=>{T&&L.preventDefault()};const F=Vh(t,()=>{g(!0),S()});wt("pause").onclick=()=>{s(0,h),Z.capture(Vr.canvas),F(),wt("result").textContent="",wt("bugResult").textContent="",x(),l.clear(),a.showModal()},wt("resume").onclick=P;function D(){if(t.transfer)return;const L=t.near(t);t.speed=0,t.crash.reset();const H=Math.atan2(L.b.x-L.a.x,L.a.z-L.b.z);for(let W=0;W<=30;W++){const q=(W%2?-1:1)*Math.ceil(W/2)*3,it=t.near({x:L.x+Math.sin(H)*q,z:L.z-Math.cos(H)*q}),{x:xt,z:At}=it,$=t.path({x:xt,z:At},t.destination).slice(1).find(Et=>Math.hypot(Et.x-xt,Et.z-At)>3)??it.b,ut={x:xt,z:At,yaw:Math.atan2($.x-xt,At-$.z)};if(!t.obstacles.hit({...ut,half:t.half,side:t.side})){Object.assign(t,ut);break}}g(!0)}wt("recover").onclick=()=>{D(),a.close()},window.onblur=()=>l.clear(),window.onkeydown=L=>{if(a.open)return;const H=L.code;if(H==="Space"&&L.preventDefault(),!L.repeat){if(H==="KeyM"||c&&H==="Escape")return wt("map").click();if(!c){if(H==="Escape")return x(),L.preventDefault(),wt("pause").click();if(H==="Backquote")return V.toggle();H==="KeyC"&&y((t.cameraMode+1)%4),H==="KeyE"&&v(),H==="KeyX"&&t.phase==="offer"&&v(!0),H==="KeyR"&&D(),H==="KeyF"&&_(!1),H==="KeyT"&&_(!0),l.add(H)}}},window.onkeyup=L=>l.delete(L.code);for(const L of document.querySelectorAll("nav button")){const H=L.dataset.code??"";L.onpointerdown=W=>{L.setPointerCapture(W.pointerId),l.add(H)},L.onlostpointercapture=()=>l.delete(H)}const I=(L,H)=>Number(l.has(L)||l.has(H));document.addEventListener("visibilitychange",()=>{d=performance.now()});const V=Yx(Vr.info),Z=Jx(t,l,V.stats);Qx(t,V.stats),wt("fpsToggle").onclick=()=>V.toggle(),wt("bug").onsubmit=async L=>{L.preventDefault();const H=wt("bugText"),W=wt("bugSend");W.disabled=!0,wt("bugResult").textContent="Надсилаю…",wt("bugResult").textContent=await Z.send(H.value),W.disabled=!1,H.value=""};function tt(L){V.frame(L);const H=d?Math.max(0,(L-d)/1e3):0,W=Math.min(ys.maxFrameSeconds,H);if(d=L,n(!a.open&&!c&&!document.hidden,I("KeyW","ArrowUp")-I("KeyS","ArrowDown")),!a.open&&!c&&!document.hidden){t.tickClock(H);const q=t.transfer;t.step(W,I("KeyW","ArrowUp")-I("KeyS","ArrowDown"),I("KeyD","ArrowRight")-I("KeyA","ArrowLeft"),l.has("Space")),q&&!t.transfer&&(S(),g(!0)),L>u&&(g(),u=L+ys.hudIntervalMs),s(W,h),Z.sample(L)}requestAnimationFrame(tt)}if(g(),tt(performance.now()),wt("loading").hidden=!0,x()){T=!0,wt("shop").hidden=!0,wt("cheats").hidden=!0,wt("menuTitle").textContent="Вінниця · Таксі",E.textContent="Продовжити";for(const L of["saveGame","recover","resume"])wt(L).hidden=!0;a.showModal()}}jx().catch(i=>{wt("loading").textContent=/webgl/i.test(String(i))?"Перевірте підтримку WebGL 2 та оновіть сторінку.":"Не вдалося завантажити місто. Оновіть сторінку. "+(i instanceof Error?i.message:""),console.error(i)});
