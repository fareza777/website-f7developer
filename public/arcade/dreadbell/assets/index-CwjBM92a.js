(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[17,4,-11],t=[1,-12,-37],n=[6,-7,-30],r=[{name:`Drowned Causeway`,color:`#e1b875`,story:`Orsain drowned the city to silence six bells. Take the first from his broken crown.`,names:[`The Toll Keeper`,`Vicar of Salt`,`Orsain, the Sunken King`,`The Iron Widow`],missions:[`Break the toll`,`Silence the salt choir`,`Raise the drowned bell`],waves:[[1],[2],[3]],hunt:[2,1],widths:[4,4,4,4,10.85,10.85],memories:[`The ferryman took no coin from children.`,`His last boat left with thirty empty seats.`,`A brass key lay under each one.`],keepsake:`Keys of the ferry`,trial:[`A perfect silence`,`Parry two strikes`,`parry`,2]},{name:`Emberwood`,color:`#ff9255`,story:`The second bell hangs in a living tree. Set the watchfires alight before the stag returns.`,names:[`Cinder Warden`,`The Briar Mother`,`Hart of the Pyre`,`Thorn Apostle`],missions:[`Breach the red thicket`,`Kindle the watchers`,`Fell the burning hart`],waves:[[2],[1,2],[3]],hunt:[1,2],widths:[6,9,5,7,9,8],rite:`Light the watchfire`,memories:[`The forest once moved with the seasons.`,`Iron stakes pinned its roots to the earth.`,`The stag still carries the first spark.`],keepsake:`Seeds of the fire tree`,trial:[`Third stroke`,`Land two combo finishers`,`finish`,2]},{name:`Glass Fjord`,color:`#91d9ff`,story:`A choir waits under the ice. Break the crystal locks and return breath to the singers.`,names:[`Icebound Gaoler`,`White Cantor`,`Ysra of the Long Night`,`The Rimebound Twin`],missions:[`Cross the floes`,`Shatter the crystal locks`,`Thaw the captive choir`],waves:[[1,2],[2,1],[3]],hunt:[2,1],widths:[5,6,9,5,8,10],rite:`Break the frost lock`,memories:[`We sang for nine days as the sea froze.`,`A blue flame slept in each throat.`,`The notes remain inside the crystal.`],keepsake:`Voices in glass`,trial:[`Thin ice`,`Roll through two impacts`,`evade`,2]},{name:`Verdant Ossuary`,color:`#86edbb`,story:`The roots have learned the names of the dead. Purge the wells and find the bell they swallowed.`,names:[`Grave Tender`,`Spore Oracle`,`Vel, Lord of Decay`,`The Pale Mycelium`],missions:[`Sweep the root vault`,`Cleanse the tainted wells`,`Uproot the devourer`],waves:[[2,1],[1,2,1],[2,3]],hunt:[1,2,2],widths:[7,5,10,6,10,8],rite:`Cleanse the well`,memories:[`Someone planted lilies over the soldiers.`,`They grew into a single mouth.`,`At night it calls for its mother.`],keepsake:`Names in the loam`,trial:[`The green vigil`,`Block four blows`,`block`,4]},{name:`Amber Expanse`,color:`#ffce81`,story:`The old sun road ends here. Turn the buried mirrors until they cast a single shadow.`,names:[`Brass Sentinel`,`Mirage Seer`,`Dawnless Regent`,`The Gilded Exile`],missions:[`Scatter the brass host`,`Awaken the sun road`,`Dethrone the regent`],waves:[[1,1,2],[2,1],[1,3]],hunt:[2,1,1],widths:[9,10,7,9,8,11],rite:`Turn the mirror`,memories:[`We sold our shadows for clean water.`,`The well ran dry a year ago.`,`Our shadows still march for the regent.`],keepsake:`Sun coins`,trial:[`Hammer of noon`,`Land six heavy strikes`,`heavy`,6]},{name:`Starless Meridian`,color:`#cab0ff`,story:`Five bells pull the last island from the dark. Align the stars and let the sixth one ring.`,names:[`Void Confessor`,`Eclipse Herald`,`Aster, Keeper of Night`,`The Nameless Star`],missions:[`Climb the broken sky`,`Align the lost stars`,`End the long eclipse`],waves:[[2,1,2],[1,2,1],[1,2,3]],hunt:[1,2,3],widths:[5,8,6,9,7,10],rite:`Align the star`,memories:[`The sixth bell bears no clapper.`,`A star was torn out to serve in its place.`,`Its light is looking for a way home.`],keepsake:`Shards of midnight`,trial:[`Last refrain`,`Strike three parried foes`,`counter`,3]}],i=r.length*3;function a(e,t){if(!e)return 4+6.85*Math.max(0,Math.min(1,(-t-14)/5));let n=r[e].widths,i=Math.max(0,Math.min(4.9999,(19-t)/11.2)),a=Math.floor(i);return n[a]+(n[a+1]-n[a])*(i-a)}function o(e){let t=e%2?-1:1;return[14.7,1.5,-13].map((n,r)=>({x:(r===1?t:-t)*(a(e,n)-1.15),z:n,index:r,type:`memory`}))}var s=[[`Comet`,`Rush into a heavy strike. Each rank adds 35% damage.`,9],[`Aegis`,`Absorb a hit within 3 / 5 / 7 seconds.`,15],[`Renewal`,`Recover 8 / 12 / 16 health per second for 5 seconds.`,24],[`Edge`,`Gain 8% strike power per rank.`],[`Ironheart`,`Gain 18 maximum health per rank.`],[`Second wind`,`Recover stamina 15% faster per rank.`],[`Judgment`,`Gain 20% more damage after a parry per rank.`],[`Bulwark`,`Reduce guard cost by 4 stamina per rank.`],[`Lightfoot`,`Reduce roll cost by 3 stamina per rank.`]],c=(e,t)=>Number.isInteger(e)?Math.max(0,Math.min(e,t)):0,l=e=>(e&1)+(e>>1&1)+(e>>2&1),u=e=>Math.min(r.length-1,Math.floor(e.done/3));function d(e){let t=e.journey,n=t?c(t.done,i):e.won?3:e.gifts.length,a=(e,i)=>r.map((r,a)=>a<=Math.floor(n/3)?c(t?.[e]?.[a],i(a)):0),o={done:n,found:a(`found`,()=>7),trials:a(`trials`,e=>r[e].trial[3]),hunts:a(`hunts`,()=>1),discoveries:a(`discoveries`,()=>31),ranks:s.map(()=>0)},l=p(o)-1;for(let e=0;e<s.length;e++)o.ranks[e]=c(t?.ranks?.[e],Math.min(3,l)),l-=o.ranks[e];return e.journey=o,e.won=n===i,e.deaths=c(e.deaths,1e6),e.gifts=Array.from({length:n%3},(t,n)=>e.gifts[n]??0),o}function f(e){let t=100*e.done;for(let n=0;n<r.length;n++)e.found[n]===7&&(t+=50),e.trials[n]>=r[n].trial[3]&&(t+=40),e.hunts[n]&&(t+=60);return t}var p=e=>1+Math.floor(f(e)/100),m=e=>p(e)-1-e.ranks.reduce((e,t)=>e+t,0);function h(e,t){return!Number.isInteger(t)||!(e.ranks[t]<3)||m(e)<1?!1:(e.ranks[t]++,!0)}function g(e,t,n){let i=r[t].trial;return n===i[2]&&e.trials[t]<i[3]&&(e.trials[t]++,!0)}function _(e,t,n){let r=p(t)-1,i=n.maxHP+4*r+t.ranks[4]*18+t.discoveries.filter(e=>e&8).length*5;e.hp=Math.min(i,e.hp+i-e.maxHP),e.maxHP=i,e.power=n.power*(1+.03*r+.08*t.ranks[3]+.02*t.discoveries.filter(e=>e&16).length),e.ranks=t.ranks}var v=[{keep:`Crownwater Keep`,crypt:`The Drowned Gaol`,secret:`Ferryman’s Rest`,side:-1,depth:-3,axis:0,west:[[-4,2],[-7,-3],[-5,-7]],east:[[5,1],[5,-4],[3,-7]],extra:[[5,1],[10,0],[10,-6],[5,-5]]},{keep:`Cinderhold`,crypt:`Warrens of the Hart`,secret:`The Last Seed`,side:1,depth:-2,axis:-2,west:[[-6,4],[-8,0],[-4,-3],[-6,-6]],east:[[4,3],[7,-2],[4,-4],[5,-8]],extra:[[-7,1],[-11,0],[-10,-5],[-4,-3]]},{keep:`Whiteglass Bastion`,crypt:`Prison of the Choir`,secret:`The Silent Choir`,side:-1,depth:-5,axis:2,west:[[-5,3],[-4,-1],[-7,-5],[-3,-8]],east:[[4,2],[8,-1],[7,-6],[3,-6]],extra:[[4,2],[4,-3],[10,-3],[7,-6]]},{keep:`The Marrow Palace`,crypt:`The Root Catacombs`,secret:`The Blooming Tomb`,side:1,depth:-4,axis:0,west:[[-4,1],[-6,-3],[-3,-6]],east:[[6,4],[8,1],[7,-4],[4,-7]],extra:[[-4,1],[-9,2],[-10,-5],[-5,-7],[-3,-6]]},{keep:`Solstice Citadel`,crypt:`Vault of the Lost Sun`,secret:`The Amber Treasury`,side:-1,depth:-1,axis:2,west:[[-7,3],[-7,-1],[-5,-5],[-5,-8]],east:[[3,0],[9,-1],[9,-6],[4,-7]],extra:[[3,0],[4,-4],[9,-6]]},{keep:`Meridian Spire`,crypt:`The Chain Vault`,secret:`The Missing Star`,side:1,depth:-5,axis:-2,west:[[-6,2],[-8,-3],[-5,-7]],east:[[5,1],[4,-3],[7,-5],[5,-8]],extra:[[-6,2],[-4,-2],[-10,-6],[-5,-7]]}],y=(e,t)=>e+64+(t+64)*128,b=(e,t)=>({x:e*4,z:t*4}),x=[[1,0],[0,1],[-1,0],[0,-1]],S=e=>[`crypt`,`vault`,`secret`].includes(e),C=e=>e===`secret`||e===`passage`,w=e=>S(e)||[`gallery`,`throne`].includes(e);function T(e,t){let{side:n,depth:r,axis:i}=e,a=new Map;function o(e,t,n,r,i=r){for(let o=t-r;o<=t+r;o++)for(let t=n-i;t<=n+i;t++){let n=y(o,t);a.set(n,{zone:e,i:o,j:t,index:n,...b(o,t)})}}function s(e,t,...n){for(let r=1;r<n.length;r++){let[i,a]=n[r-1],[s,c]=n[r],l=Math.max(Math.abs(s-i),Math.abs(c-a),1);for(let n=0;n<=l;n++)o(e,Math.round(i+(s-i)*n/l),Math.round(a+(c-a)*n/l),t)}}for(let t of[e.west,e.east])s(`field`,1,[0,2],...t,[0,-8]);s(`field`,1,...e.extra),o(`field`,-n*(t===2?9:10),e.extra[1][1],1),o(`landing`,0,3,3,3),o(`yard`,0,-8,3,2),o(`yard`,i,-9,2,1);let c=[e.west,e.east].map((e,t)=>{let[n,i]=e.reduce((e,t)=>Math.abs(t[1]-r)<Math.abs(e[1]-r)?t:e);return o(`field`,n,i,1),{...b(n,i),type:`altar`,index:t}});s(`field`,1,[7*n,r],[10*n,r]),o(`crypt`,11*n,r,0,1),o(`crypt`,12*n,r,1,1);for(let e of[-1,1]){let i=e*(t%3==0?5:e===1?6:4);s(`crypt`,0,[12*n,r],[12*n,r+i],[16*n,r+i],[16*n,r]),o(`vault`,14*n,r+i,1,1)}o(`crypt`,14*n,r,1,0),o(`crypt`,16*n,r,2,2),o(`secret`,19*n,r,0),o(`secret`,21*n,r,1,1),o(`gate`,i,-11,1,0),o(`court`,i,-14,3,2),o(`gallery`,i,-17,1,0);for(let e of[-1,1]){let n=i+6*e;s(`gallery`,0,[i+4*e,-14],[n,-14],[n,-21],[i+3*e,-21]),o(`gallery`,n,-18,1,2),(t+e+1)%3==0&&o(`gallery`,n+e*2,-18,0,1)}o(`throne`,i,-21,3,3);let l=i+6*n;for(;a.has(y(l+n,-18));)l+=n;let u={x:l*4+n*2,z:-72},d=[-16,-20,-19,-17,-21,-16][t],f=[18,17,16,19,18,16][t];s(`passage`,0,[21*n,r-2],[21*n,d],[f*n,d],[f*n,-18],[l+n,-18]),o(`passage`,f*n,d,1);let p=[-1,1].map((e,i)=>({...b(14*n,r+e*(t%3==0?5:e===1?6:4)),type:`brazier`,index:i})),m={...b(21*n,r),type:`relic`,index:0},h={...b(i-6*n,-18),type:`heirloom`,index:1},g=[e.extra[1],[12*n,r],[i+6*n,-18]].map(([e,t],n)=>({...b(e,t),type:`memory`,index:n})),_=[{x:0,z:20},{x:0,z:6},b(i,-10)],v=[{x:0,z:8},b(0,-8),b(i,-22)],S={...e,returnGate:u,lookout:b(f*n,d),id:t,cells:a,wards:c,switches:p,chest:m,heirloom:h,memories:g,landings:_,foes:v,hall:b(16*n,r),gate:b(i,-11),door:b(19*n,r)};for(let e of a.values())e.links=x.map(([t,n])=>a.get(y(e.i+t,e.j+n))).filter(Boolean);return S}var E=v.map(T);function D(e,t,n){return e.cells.get(y(Math.round(t/4),Math.round(n/4)))}function O(e,t,n,r=!1){let i=D(e,t,n);return!!i&&(r||!C(i.zone))}function k(e,t,n,r=!1,i=.55){return O(e,t-i,n-i,r)&&O(e,t+i,n-i,r)&&O(e,t-i,n+i,r)&&O(e,t+i,n+i,r)}function A(e,t,n,r,i=.53){let a=n.x-t.x,o=n.z-t.z,s=Math.ceil(Math.max(Math.abs(a),Math.abs(o))*3);for(let n=1;n<=s;n++)if(!k(e,t.x+a*n/s,t.z+o*n/s,r,i))return!1;return!0}var j=new WeakMap;function M(e,t,n,r=!1,i=.85){let a=D(e,t.x,t.z),o=D(e,n.x,n.z);if(!a||!o||!r&&C(o.zone))return[];if(a===o||A(e,t,n,r,i))return[n];let s=j.get(o);if(!s||s.open!==r){let e=[o],t=new Map([[o,null]]);for(let n=0;n<e.length;n++)for(let i of e[n].links)t.has(i)||!r&&C(i.zone)||(t.set(i,e[n]),e.push(i));j.set(o,s={open:r,prev:t})}if(!s.prev.has(a))return[];let c=[];for(let e=a;e;e=s.prev.get(e))c.push(e);c.push(n);let l=[],u=t;for(let t=0;t<c.length;){let n=t;for(;n+1<c.length&&A(e,u,c[n+1],r,i);)n++;l.push(c[n]),u=c[n],t=n+1}return l}function N(e,t,n,r,i,a=.55){let o=t.x-n,s=t.z-r;k(e,t.x,t.z,i,a)||(t.x=k(e,n+o,r,i,a)?n+o:n,t.z=k(e,t.x,r+s,i,a)?r+s:r)}var ee=(e,t)=>({landing:`Pilgrim’s Landing`,field:`Outer March`,yard:`Mustering Yard`,gate:e.keep,court:e.keep,throne:`Hall of the Bell`,gallery:`Royal Galleries`,crypt:e.crypt,vault:`Fire Vault`,secret:e.secret,passage:`The High Walk`})[t.zone],P=(e,t,n)=>Math.max(t,Math.min(n,e)),te=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),ne=(e,t)=>Math.atan2(t.x-e.x,e.z-t.z),re=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z),ie=e=>e*e*(3-2*e),F=(e,t,n)=>ie(P((e-t)/(n-t),0,1)),ae=[`Pilgrim`,`The Toll Keeper`,`Vicar of Salt`,`Orsain, the Sunken King`],oe=[0,.53,.855,.669],se=[`Vigor`,`Fury`,`Grace`],ce=[`Gain 30 maximum health`,`Deal 22% more damage`,`Carry an extra healing vial`];function le(e){let t=t=>e.filter(e=>e===t).length;return{maxHP:110+30*t(0),power:1+.22*t(1),vials:3+t(2)}}function ue(e,t){if(!e)return t>4.2?2.08:t&&t<2.3?4.16:3.05;let n=e===1?3.49:e===2?3.89:2.47;return t>0&&t<1?n*1.81:n}function de(e,t,n,r){return{id:e,name:ae[e],guarding:!1,x:n,z:t,hp:r,maxHP:r,yaw:e?Math.PI:0,action:`idle`,t:0,dur:0,hit:0,flash:0,struckAt:-2,side:1,force:0,speed:0,stride:0,step:0,phase:1,pattern:0,cool:.6,active:!e,poise:0,limit:[0,5,5,8][e],opening:null,follow:null}}function fe(e=[],t=1){let{maxHP:n,vials:r,power:i}=le(e),a=Object.assign(de(0,[17,4,-11][e.length],0,n),{vials:r,power:i,sp:100,regen:0,chain:0,combo:0,guard:0,impactAt:-1,deflected:!1,braceYaw:0,timers:[0,0,0],aegis:0,renewal:0,reprisal:0,guarding:!1}),o=1+(t-1)*.22,s=[de(1,6,.6,248*o),de(2,-7,-.75,320*o),de(3,-30,0,935*o)];return s.slice(0,e.length).forEach(e=>Object.assign(e,{hp:0,action:`dead`,t:8})),{p:a,enemies:s,cycle:t,gifts:[...e],index:e.length,lock:null,time:0,mode:`play`,events:[],buffer:null,freeze:0}}function I(e,t,n,r=0){e.events.push({type:t,actor:n,amount:r})}function pe(e,t,n=0,r=0){Object.assign(e,{action:t,t:0,dur:n,hit:r,struck:!1,swept:!1,speed:0,guarding:!1,comet:!1,follow:null,opening:null})}function me(e,t){let n=t.action!==`light`||t.chain===2,r=n?.158:.092;!t.swept&&t.t>=t.hit-r&&(t.swept=!0,I(e,`swing`,t,n?2:t.chain===1?-1:1))}var he=(e,t,n)=>{e.x+=n*Math.sin(t),e.z-=n*Math.cos(t)};function ge(e,t,n){e.yaw+=P(te(e.yaw,ne(e,t)),-n,n)}function _e(e,n,r,i){if(n.map)return N(n.map,e,r,i,n.open);let o=n.stage??n.index,s=n.kind===`roam`?-37:t[o];e.z=P(e.z,s,19);let c=a(n.region,e.z);e.x=P(e.x,-c,c),e.id===3&&(e.z=Math.min(-16,e.z)),o===2&&n.enemies[n.index].active&&!e.id&&(e.z=Math.min(e.z,-15.4))}function ve(e){let t=e.enemies[e.index];e.lock=!e.lock&&!e.wards?.length&&t?.hp>0&&re(e.p,t)<21&&(!e.map||A(e.map,e.p,t,e.open,.15))?t:null}function ye(e,t){e.mode===`play`&&e.p.hp>0&&(e.buffer={action:t,life:.23})}function be(e,t){e.sp=Math.max(0,e.sp-t),e.regen=.62}function xe(e,t,n,r){let i=e.p,a=i.guarding;i.t+=n,i.regen-=n,i.combo-=n,i.reprisal=Math.max(0,i.reprisal-n),i.hp>0&&i.action!==`idle`&&i.t>=i.dur&&pe(i,`idle`);let o=e.time-i.struckAt;if(o>=0&&o<.24&&i.pushYaw!==void 0&&he(i,i.pushYaw,.58*(F(o,0,.189)-F(o-n,0,.189))),i.hp<=0){i.t>1.55&&(e.mode=`lost`);return}if(i.ranks){for(let e=0;e<3;e++)i.timers[e]=Math.max(0,i.timers[e]-n);i.aegis=Math.max(0,i.aegis-n),i.renewal>0&&(i.hp=Math.min(i.maxHP,i.hp+Math.min(n,i.renewal)*(4+4*i.ranks[2])),i.renewal=Math.max(0,i.renewal-n))}let c=e.time-i.impactAt;!i.deflected&&c<.16&&he(i,i.braceYaw,.32*(F(c,0,.14)-F(c-n,0,.14)));let l=Math.hypot(t.x,t.z)>0,u=t.yaw+Math.atan2(t.x,t.z);if(e.buffer&&(e.buffer.life-=n)<=0&&(e.buffer=null),e.buffer&&i.action===`idle`){let{action:n}=e.buffer;e.buffer=null;let a=[`comet`,`aegis`,`renewal`].indexOf(n),o={light:19,heavy:35,roll:24-3*(i.ranks?.[8]??0),heal:0,comet:25}[n];if(o>i.sp)I(e,`tired`,i);else if(a>=0&&!i.ranks?.[a])I(e,`unlearned`,i);else if(a>=0&&i.timers[a]>0)I(e,`cooling`,i,Math.ceil(i.timers[a]));else if(a>=0)i.timers[a]=s[a][2],a===0?(be(i,o),r.hp>0&&re(i,r)<7?ge(i,r,Math.PI):i.yaw=l?u:t.yaw,pe(i,`heavy`,.76,.398),i.comet=!0,i.chain=0,i.dash=r.hp>0?P(re(i,r)-1.45,0,4.6):4,I(e,`gather`,i,2)):a===1?i.aegis=1+i.ranks[1]*2:i.renewal=5,I(e,`art`,i,a);else if(n===`roll`)be(i,o),i.rollDir=l?u:e.lock?i.yaw+Math.PI:i.yaw,i.yaw=i.rollDir,pe(i,`roll`,.56),I(e,`roll`,i);else if(n===`heal`)!i.vials||i.hp>=i.maxHP?I(e,`empty`,i):(pe(i,`heal`,1.12,.65),I(e,`lift`,i));else if(o){be(i,o),e.lock||r.hp>0&&re(i,r)<3.7?ge(i,r,Math.PI):i.yaw=l?u:t.yaw,i.chain=n===`light`&&i.combo>0?(i.chain+1)%3:0,i.combo=n===`light`?.91:0;let a=n===`heavy`;I(e,`gather`,i,a?2:1),pe(i,n,a?.97:i.chain===2?.67:.48,a?.545:i.chain===2?.33:.217)}}let d=t.block&&i.action===`idle`&&i.sp>0;if(d&&!a&&I(e,`raise`,i),!d&&a&&i.action===`idle`&&i.guard>.18&&I(e,`lower`,i),i.guard=d?i.guard+n:0,i.guarding=d,i.action===`idle`){e.lock?ge(i,r,n*16):l&&(i.yaw+=P(te(i.yaw,u),-n*15,n*15));let a=l&&t.run&&!t.walk&&!d&&i.sp>2;i.speed=l?d?2:a?6.8:t.walk?1.68:4.05:0,a&&be(i,13*n),i.travel=u,l&&he(i,u,i.speed*n)}else if(i.action===`roll`)he(i,i.rollDir,3.5*(F(i.t,0,.54)-F(i.t-n,0,.54)));else if(i.action===`heal`)!i.struck&&i.t>=i.hit&&(i.struck=!0,i.vials--,i.hp=Math.min(i.maxHP,i.hp+65),I(e,`heal`,i));else if(i.hit>0){let t=i.action===`heavy`;if(me(e,i),he(i,i.yaw,(i.comet?i.dash:t?1.12:.65)*(F(i.t,i.hit-.19,i.hit+.09)-F(i.t-n,i.hit-.19,i.hit+.09))),!i.struck&&i.t>=i.hit&&(i.struck=!0,r.hp>0&&!e.wards?.length&&(!e.map||A(e.map,i,r,e.open,.1))&&re(i,r)<(t?2.65:2.21)+(r.id===3?.5:0)&&Math.abs(te(i.yaw,ne(i,r)))<1.43)){let n=r.opening||(i.reprisal>0?`reprisal`:null),a=n===`counter`?1.65+.2*(i.ranks?.[6]??0):n===`breach`?1.5:n?1.28:1,o=Math.round((t?53:i.chain===2?36:25)*i.power*a*(i.comet?1+.35*i.ranks[0]:1));r.hp=Math.max(0,r.hp-o),r.flash=.16,r.struckAt=e.time,r.side=i.chain===1?-1:1,r.force=(t?1:.66)*(r.id===3?.54:1),[`parried`,`hurt`,`ascend`].includes(r.action)||(r.poise+=t||i.chain===2?2:1),e.freeze=n?.105:t||i.chain===2?.08:.043,I(e,`cut`,r,o);let s=e.events.at(-1);s.weight=n?3:t||i.chain===2?2:1,s.opening=n,r.opening=null,i.reprisal=0,e.journey&&(t?I(e,`heavy`,r):i.chain===2&&I(e,`finish`,r),n===`counter`&&I(e,`counter`,r)),r.pushYaw=i.yaw,r.hp<=0?(pe(r,`dead`),e.lock=null,I(e,`slain`,r),e.freeze=.135):r.id===3&&r.phase===1&&r.hp<=r.maxHP*.5?(r.phase=2,r.pattern=0,r.poise=0,r.reach=5.15,pe(r,`ascend`,2.2,1.55),I(e,`phase`,r)):r.poise>=r.limit&&(r.poise=0,pe(r,`hurt`,1.26),r.opening=`breach`,e.freeze=.098,I(e,`break`,r))}}i.regen<=0&&(i.sp=Math.min(100,i.sp+n*(d?12:30)*(1+.15*(i.ranks?.[5]??0))))}function L(e,t,n,r){let i=e.p,a=t.id===3,o=r||t.action===`chant`,s=r||(o?t.sigil:t);if(n&&I(e,`quake`,s),e.map&&!A(e.map,i,s,e.open,.1)||re(i,s)>(r?.radius??t.reach)||!n&&Math.abs(te(t.yaw,ne(t,i)))>1.4)return;if(i.action===`roll`&&i.t>.045&&i.t<.44){i.t<=.235&&i.reprisal===0&&(i.sp=Math.min(100,i.sp+16),i.reprisal=1.72,I(e,`slip`,i)),e.journey&&I(e,`evade`,i);return}let c=Math.abs(te(i.yaw,ne(i,t)))<1.65;if(c&&i.guarding&&!n&&i.guard<=.22){i.impactAt=e.time,i.deflected=!0,pe(t,`parried`,1.52),t.opening=`counter`,t.poise=0,I(e,`parry`,t),e.freeze=.11,i.sp=100;return}let l=26-4*(i.ranks?.[7]??0);if(i.guarding&&c&&!n&&i.sp>=l){be(i,l),i.impactAt=e.time,i.deflected=!1,i.braceYaw=t.yaw,I(e,`block`,i,t.id),e.freeze=.04;return}if(i.aegis>0){i.aegis=0,I(e,`absorb`,i);return}let u=i.guarding&&c&&!n;u&&(be(i,i.sp),I(e,`crack`,i));let d=Math.ceil((r?16:o?30:n?42:a?31:t.id===2?25:20)*(1+(e.cycle-1)*.12)*(1+(e.region??0)*.16));r&&t.affix===2&&be(i,28),t.affix===3&&(t.hp=Math.min(t.maxHP,t.hp+Math.floor(d*.43))),i.hp=Math.max(0,i.hp-d),i.flash=n||a?.38:.26,i.struckAt=e.time,i.side=Math.sign(Math.sin(ne(i,t)-i.yaw))||1,i.force=n||a?1.22:.91,e.freeze=.074,i.pushYaw=ne(t,i),I(e,`wound`,i,d),e.buffer=null,pe(i,i.hp<=0?`dead`:`hurt`,u?.68:.37),i.hp<=0&&(I(e,`death`,i),e.lock=null)}function Se(e,t,n,r=null){let i=n===`slam`,a=n===`light`,o=t.id===3;t.reach=i?5.15:o?3.25:2.46;let s=i?1.25:a?.58:t.id===1?.84:.94,c=Math.max(.45,s*(t.phase===2?.86:1)/(t.tempo??1));pe(t,n,c+(r?.32:a?.51:i?1.1:.78),c),t.follow=r,I(e,`tell`,t,i?3:r?2:1)}var R=[[`heavy light`,`light slam`,`heavy`,`slam`,`light heavy`],[`light heavy`,`heavy light`,`slam`,`heavy slam`,`light`],[`heavy`,`light heavy`,`slam`,`light`,`heavy slam`],[`heavy slam`,`light heavy`,`heavy`,`slam`,`light light`],[`light`,`heavy slam`,`heavy light`,`light heavy`,`slam`],[`heavy light`,`light heavy`,`heavy slam`,`light`,`slam`,`heavy heavy`]].map(e=>e.map(e=>e.split(` `)));function Ce(e,t,n){if(e.kind===`roam`&&!e.duel||e.wards?.length)return;let r=e.p,i=re(r,t),a=t.id===3,o=t.phase===2;t.t+=n,t.poise>0&&e.time-t.struckAt>3.25&&(t.poise=Math.max(0,t.poise-n*1.2));let s=e.time-t.struckAt;if(s>0&&s<.2&&t.pushYaw!==void 0&&he(t,t.pushYaw,(a?.06:.25)*(F(s,0,.121)-F(s-n,0,.121))),t.hp<=0){e.hazard=null,t.t>=oe[t.id]&&t.t-n<oe[t.id]&&I(e,`collapse`,t),t.t>1.65&&(e.mode=e.duel?`unseal`:e.wave+1<e.line?.length?`wave`:a||e.kind===`hunt`?`won`:`gift`);return}if(!t.active){if(e.map?i<(a?13:9)&&A(e.map,t,r,e.open,.1):a?r.z<-15.45:i<9)t.active=!0,e.lock=t,I(e,`engage`,t);else return}if(t.affix){let i=t.affix;if(e.hazard){let a=e.hazard;if(a.left-=n,a.left<=0&&(L(e,t,!0,a),e.hazard=null,t.cooldown=(i===5?3.4:5.3)-(t.phase===2?.77:0),r.hp<=0))return}else if((t.cooldown-=n)<=0&&t.action===`idle`){let n=[0,2.15,2.55,1.94,2.3,2.1][i],a=[0,1.22,1.48,1.14,1.02,.93][i],o=i===3?t:r;e.hazard={x:o.x,z:o.z,id:t.id,radius:n,left:a,delay:a},I(e,`warning`,t,i)}}if(t.action!==`idle`){if(t.hit>0){t.t<t.hit-.28&&ge(t,r,n*5);let i=t.action===`slam`||t.action===`ascend`||t.action===`chant`;t.action!==`chant`&&me(e,t),i||he(t,t.yaw,(t.affix===4?1.85:a?1.15:.75)*(F(t.t,t.hit-.28,t.hit)-F(t.t-n,t.hit-.28,t.hit))),!t.struck&&t.t>=t.hit&&(t.struck=!0,L(e,t,i))}if(t.t>=t.dur){if(t.follow&&i<(a?4.4:3.5)&&(!e.map||A(e.map,t,r,e.open,.1))){Se(e,t,t.follow);return}pe(t,`idle`),t.cool=o?.14:t.affix===1?.21:.36}return}if(t.cool-=n,e.map&&!A(e.map,t,r,e.open,.54)){let i=M(e.map,t,r,e.open,.54)[0];i&&(ge(t,i,n*6),t.travel=ne(t,i),t.speed=a?3.15:2.4,he(t,t.travel,t.speed*n));return}ge(t,r,n*5);let c=a?3.55:2.7,l=R[e.region??0],u=o?l[t.pattern%l.length]:null,d=u?u[0]===`slam`:a&&t.pattern%3==2,f=(t.id!==1||t.affix===1||t.affix===5)&&t.pattern%3==1;if(t.id===2&&i<7&&t.cool<=0&&t.pattern%4==0)t.sigil={id:t.id,x:r.x,z:r.z},t.pattern++,t.reach=2.1,pe(t,`chant`,2.17,1.32),I(e,`chant`,t);else if(i<(d?4.3:c)&&t.cool<=0){let n=t.pattern++,r=!d&&(t.champion||t.hp<t.maxHP*.55||(n+(e.region??0))%3==1);u?Se(e,t,...u):Se(e,t,d?`slam`:f?`light`:`heavy`,r?f?`heavy`:`light`:null)}else i>c-.45?(t.speed=(a?o?4.3:3.15:2.22)*(t.tempo??1),t.travel=t.yaw,he(t,t.yaw,t.speed*n)):(t.speed=.68,t.travel=t.yaw+Math.PI/2*(t.pattern%2?1:-1),he(t,t.travel,n*t.speed))}function z(e,t,n){if(e.mode!==`play`)return;if(e.freeze>0){e.freeze-=n;return}e.time+=n;let r=e.p,i=e.enemies[e.index],a=r.x,o=r.z,s=i.x,c=i.z;if(xe(e,t,n,i),_e(r,e,a,o),r.hp>0&&Ce(e,i,n),i.hp>0&&r.hp>0&&!e.wards?.length){let e=(i.id===3?1.42:.95)-re(r,i);if(e>0&&r.action!==`roll`){let t=ne(r,i);he(r,t,-e*.6),he(i,t,e*.4)}}for(let t of[r,i])_e(t,e,t===r?a:s,t===r?o:c),t.flash=Math.max(0,t.flash-n),t.speed>0&&t.action===`idle`&&(t.stride+=t.speed*n*ue(t.id,t.speed),Math.floor(t.stride/Math.PI)>t.step&&(t.step++,I(e,`step`,t)))}var we=`attached`,B=1e3,V=1001,Te=1002,Ee=1003,De=1004,Oe=1005,ke=1006,Ae=1007,je=1008,Me=1009,Ne=1010,Pe=1011,Fe=1012,Ie=1013,Le=1014,Re=1015,ze=1016,Be=1017,Ve=1018,He=1020,Ue=35902,We=35899,Ge=1021,Ke=1022,qe=1023,Je=1026,Ye=1027,Xe=1028,Ze=1029,Qe=1030,$e=1031,et=1033,tt=33776,nt=33777,rt=33778,it=33779,at=35840,ot=35841,st=35842,ct=35843,lt=36196,ut=37492,dt=37496,ft=37488,pt=37489,mt=37490,ht=37491,gt=37808,_t=37809,vt=37810,yt=37811,bt=37812,xt=37813,St=37814,Ct=37815,wt=37816,Tt=37817,Et=37818,Dt=37819,Ot=37820,kt=37821,At=36492,jt=36494,Mt=36495,Nt=36283,Pt=36284,Ft=36285,It=36286,Lt=2300,Rt=2301,zt=2302,Bt=2303,Vt=2400,Ht=2401,Ut=2402,Wt=2500,Gt=3200,Kt=3201,qt=`srgb`,Jt=`srgb-linear`,Yt=`linear`,Xt=`srgb`,Zt=7680,Qt=35044,$t=2e3;function en(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function rn(){let e=nn(`canvas`);return e.style.display=`block`,e}var an={};function on(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function sn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function cn(...e){e=sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ln(...e){let t=e.join(` `);t in an||(an[t]=!0,H(...e))}function un(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var dn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mn=1234567,hn=Math.PI/180,gn=180/Math.PI;function _n(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+`-`+pn[t&255]+pn[t>>8&255]+`-`+pn[t>>16&15|64]+pn[t>>24&255]+`-`+pn[n&63|128]+pn[n>>8&255]+`-`+pn[n>>16&255]+pn[n>>24&255]+pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]).toLowerCase()}function vn(e,t,n){return Math.max(t,Math.min(n,e))}function yn(e,t){return(e%t+t)%t}function bn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function xn(e,t,n){return e===t?0:(n-e)/(t-e)}function Sn(e,t,n){return(1-n)*e+n*t}function Cn(e,t,n,r){return Sn(e,t,1-Math.exp(-n*r))}function wn(e,t=1){return t-Math.abs(yn(e,t*2)-t)}function Tn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function En(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Dn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function On(e,t){return e+Math.random()*(t-e)}function kn(e){return e*(.5-Math.random())}function An(e){e!==void 0&&(mn=e);let t=mn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jn(e){return e*hn}function Mn(e){return e*gn}function Nn(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Pn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Fn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function In(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rn(e,t){if(t.constructor===Float32Array)return e;let n=Ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function zn(e,t){if(t.constructor===Float32Array)return e;let n=Ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Bn={DEG2RAD:hn,RAD2DEG:gn,generateUUID:_n,clamp:vn,euclideanModulo:yn,mapLinear:bn,inverseLerp:xn,lerp:Sn,damp:Cn,pingpong:wn,smoothstep:Tn,smootherstep:En,randInt:Dn,randFloat:On,randFloatSpread:kn,seededRandom:An,degToRad:jn,radToDeg:Mn,isPowerOfTwo:Nn,ceilPowerOfTwo:Pn,floorPowerOfTwo:Fn,setQuaternionFromProperEuler:In,normalize:zn,denormalize:Rn},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vn(this.x,e.x,t.x),this.y=vn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vn(this.x,e,t),this.y=vn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Un.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Un.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vn(this.x,e.x,t.x),this.y=vn(this.y,e.y,t.y),this.z=vn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vn(this.x,e,t),this.y=vn(this.y,e,t),this.z=vn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hn.copy(this).projectOnVector(e),this.sub(Hn)}reflect(e){return this.sub(Hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hn=new W,Un=new Vn,Wn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ln(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Gn.makeScale(e,t)),this}rotate(e){return ln(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Gn.makeRotation(-e)),this}translate(e,t){return ln(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gn=new Wn,Kn=new Wn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qn=new Wn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jn(){let e={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Xn(e.r),e.g=Xn(e.g),e.b=Xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Zn(e.r),e.g=Zn(e.g),e.b=Zn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Jt]:{primaries:t,whitePoint:r,transfer:Yt,toXYZ:Kn,fromXYZ:qn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:t,whitePoint:r,transfer:Xt,toXYZ:Kn,fromXYZ:qn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),e}var Yn=Jn();function Xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Zn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Qn,$n=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qn===void 0&&(Qn=nn(`canvas`)),Qn.width=e.width,Qn.height=e.height;let t=Qn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Qn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Xn(t[e]/255)*255):t[e]=Xn(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?$n.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new W,ar=class e extends fn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=V,i=V,a=ke,o=je,s=qe,c=Me,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=_n(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case B:e.x-=Math.floor(e.x);break;case V:e.x=e.x<0?0:1;break;case Te:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case B:e.y-=Math.floor(e.y);break;case V:e.y=e.y<0?0:1;break;case Te:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vn(this.x,e.x,t.x),this.y=vn(this.y,e.y,t.y),this.z=vn(this.z,e.z,t.z),this.w=vn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vn(this.x,e,t),this.y=vn(this.y,e,t),this.z=vn(this.z,e,t),this.w=vn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=V,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ur=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=V,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=$t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=$t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new W,pr=new dr,mr=new W(0,0,0),hr=new W(1,1,1),gr=new W,_r=new W,vr=new W,yr=new dr,br=new Vn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-vn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(vn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new W,Tr=new Vn,Er=new dr,Dr=new W,Or=new W,kr=new W,Ar=new Vn,jr=new W(1,0,0),Mr=new W(0,1,0),Nr=new W(0,0,1),Pr={type:`added`},Fr={type:`removed`},Ir={type:`childadded`,child:null},Lr={type:`childremoved`,child:null},Rr=class e extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=_n(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new xr,r=new Vn,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new Wn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(jr,e)}rotateY(e){return this.rotateOnAxis(Mr,e)}rotateZ(e){return this.rotateOnAxis(Nr,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jr,e)}translateY(e){return this.translateOnAxis(Mr,e)}translateZ(e){return this.translateOnAxis(Nr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(Or,Dr,this.up):Er.lookAt(Dr,Or,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(cn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pr),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):cn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fr),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pr),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,kr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Ar,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Rr.DEFAULT_UP=new W(0,1,0),Rr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Rr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zr=class extends Rr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Br={type:`move`},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Br)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ur={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Gr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Yn.workingColorSpace){if(e=yn(e,1),t=vn(t,0,1),n=vn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Gr(i,r,e+1/3),this.g=Gr(i,r,e),this.b=Gr(i,r,e-1/3)}return Yn.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=Hr[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Yn.workingToColorSpace(Kr.copy(this),e),Math.round(vn(Kr.r*255,0,255))*65536+Math.round(vn(Kr.g*255,0,255))*256+Math.round(vn(Kr.b*255,0,255))}getHexString(e=qt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yn.workingColorSpace){Yn.workingToColorSpace(Kr.copy(this),t);let n=Kr.r,r=Kr.g,i=Kr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Yn.workingColorSpace){return Yn.workingToColorSpace(Kr.copy(this),t),e.r=Kr.r,e.g=Kr.g,e.b=Kr.b,e}getStyle(e=qt){Yn.workingToColorSpace(Kr.copy(this),e);let t=Kr.r,n=Kr.g,r=Kr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Wr);let n=Sn(Ur.h,Wr.h,t),r=Sn(Ur.s,Wr.s,t),i=Sn(Ur.l,Wr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kr=new G;G.NAMES=Hr;var qr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Jr=class extends Rr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yr=new W,Xr=new W,Zr=new W,Qr=new W,$r=new W,ei=new W,ti=new W,ni=new W,ri=new W,ii=new W,ai=new or,oi=new or,si=new or,ci=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yr.subVectors(e,t),r.cross(Yr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Yr.subVectors(r,t),Xr.subVectors(n,t),Zr.subVectors(e,t);let a=Yr.dot(Yr),o=Yr.dot(Xr),s=Yr.dot(Zr),c=Xr.dot(Xr),l=Xr.dot(Zr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qr)!==null&&Qr.x>=0&&Qr.y>=0&&Qr.x+Qr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Qr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Qr.x),s.addScaledVector(a,Qr.y),s.addScaledVector(o,Qr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ai.setScalar(0),oi.setScalar(0),si.setScalar(0),ai.fromBufferAttribute(e,t),oi.fromBufferAttribute(e,n),si.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ai,i.x),a.addScaledVector(oi,i.y),a.addScaledVector(si,i.z),a}static isFrontFacing(e,t,n,r){return Yr.subVectors(n,t),Xr.subVectors(e,t),Yr.cross(Xr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yr.subVectors(this.c,this.b),Xr.subVectors(this.a,this.b),Yr.cross(Xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;$r.subVectors(r,n),ei.subVectors(i,n),ni.subVectors(e,n);let s=$r.dot(ni),c=ei.dot(ni);if(s<=0&&c<=0)return t.copy(n);ri.subVectors(e,r);let l=$r.dot(ri),u=ei.dot(ri);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector($r,a);ii.subVectors(e,i);let f=$r.dot(ii),p=ei.dot(ii);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector($r,a).addScaledVector(ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,di):di.fromBufferAttribute(r,t),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fi.copy(e.boundingBox)),fi.applyMatrix4(e.matrixWorld),this.union(fi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yi),bi.subVectors(this.max,yi),pi.subVectors(e.a,yi),mi.subVectors(e.b,yi),hi.subVectors(e.c,yi),gi.subVectors(mi,pi),_i.subVectors(hi,mi),vi.subVectors(pi,hi);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-vi.z,vi.y,gi.z,0,-gi.x,_i.z,0,-_i.x,vi.z,0,-vi.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-vi.y,vi.x,0];return!Ci(t,pi,mi,hi,bi)||(t=[1,0,0,0,1,0,0,0,1],!Ci(t,pi,mi,hi,bi))?!1:(xi.crossVectors(gi,_i),t=[xi.x,xi.y,xi.z],Ci(t,pi,mi,hi,bi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new W,new W,new W,new W,new W,new W,new W,new W],di=new W,fi=new li,pi=new W,mi=new W,hi=new W,gi=new W,_i=new W,vi=new W,yi=new W,bi=new W,xi=new W,Si=new W;function Ci(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Si.fromArray(e,a);let o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),s=t.dot(Si),c=n.dot(Si),l=r.dot(Si);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wi=new W,Ti=new U,Ei=0,Di=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ei++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Qt,this.updateRanges=[],this.gpuType=Re,this.version=0,this._normalizationScale=e===void 0?void 0:Ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix3(e),this.setXY(t,Ti.x,Ti.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Rn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?zn(e,this.array):Math.round(e*t)}},Oi=class extends Di{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ki=class extends Di{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends Di{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ai=new li,ji=new W,Mi=new W,Ni=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ai.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ji.subVectors(e,this.center);let t=ji.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ji,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ji.copy(e.center).add(Mi)),this.expandByPoint(ji.copy(e.center).sub(Mi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=0,Fi=new dr,Ii=new Rr,Li=new W,Ri=new li,zi=new li,Bi=new W,Vi=class e extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pi++}),this.uuid=_n(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(en(e)?ki:Oi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Wn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return Ii.lookAt(e),Ii.updateMatrix(),this.applyMatrix4(Ii.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)cn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ri.setFromBufferAttribute(n),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&cn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)cn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zi.setFromBufferAttribute(n),this.morphTargetsRelative?(Bi.addVectors(Ri.min,zi.min),Ri.expandByPoint(Bi),Bi.addVectors(Ri.max,zi.max),Ri.expandByPoint(Bi)):(Ri.expandByPoint(zi.min),Ri.expandByPoint(zi.max))}Ri.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Bi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Bi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Bi.fromBufferAttribute(a,t),o&&(Li.fromBufferAttribute(e,t),Bi.add(Li)),r=Math.max(r,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&cn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){cn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Di(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Di(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bi.fromBufferAttribute(e,t),Bi.normalize(),e.setXYZ(t,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Di(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Hi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Qt,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ui(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ui(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ui(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_n()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Wi=new W,Gi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ln(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix4(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.applyNormalMatrix(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.transformDirection(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){on(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Di(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){on(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Rn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?zn(e,this.data.array):Math.round(e*t)}},Ki=new W,qi=new W,Ji=new Wn,Yi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ki.subVectors(n,t).cross(qi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ki),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ji.getNormalMatrix(e),r=this.coplanarPoint(Ki).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xi=0,Zi=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xi++}),this.uuid=_n(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zt,this.stencilZFail=Zt,this.stencilZPass=Zt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Yi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Qi=class extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$i,ea=new W,ta=new W,na=new W,ra=new U,ia=new U,aa=new dr,oa=new W,sa=new W,ca=new W,la=new U,ua=new U,da=new U,fa=class extends Rr{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type=`Sprite`,$i===void 0){$i=new Vi;let e=new Hi(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute(`position`,new Gi(e,3,0,!1)),$i.setAttribute(`uv`,new Gi(e,2,3,!1))}this.geometry=$i,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&cn(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ta.setFromMatrixScale(this.matrixWorld),aa.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;pa(oa.set(-.5,-.5,0),na,a,ta,r,i),pa(sa.set(.5,-.5,0),na,a,ta,r,i),pa(ca.set(.5,.5,0),na,a,ta,r,i),la.set(0,0),ua.set(1,0),da.set(1,1);let o=e.ray.intersectTriangle(oa,sa,ca,!1,ea);if(o===null&&(pa(sa.set(-.5,.5,0),na,a,ta,r,i),ua.set(0,1),o=e.ray.intersectTriangle(oa,ca,sa,!1,ea),o===null))return;let s=e.ray.origin.distanceTo(ea);s<e.near||s>e.far||t.push({distance:s,point:ea.clone(),uv:ci.getInterpolation(ea,oa,sa,ca,la,ua,da,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function pa(e,t,n,r,i,a){ra.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ia.copy(ra):(ia.x=a*ra.x-i*ra.y,ia.y=i*ra.x+a*ra.y),e.copy(t),e.x+=ia.x,e.y+=ia.y,e.applyMatrix4(aa)}var ma=new W,ha=new W,ga=new W,_a=new W,va=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ma.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,t),ma.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ha.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(ha);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=_a.dot(this.direction),s=-_a.dot(ga),c=_a.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ha).addScaledVector(ga,d),f}intersectSphere(e,t){if(e.radius<0)return null;ma.subVectors(e.center,this.origin);let n=ma.dot(this.direction),r=ma.dot(ma)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,F=k-P*A,ae=j-ee*N,oe=M-P*N,se=ae*F-oe*ie,ce=ne*oe-re*ae,le=ie*re-F*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ya=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ba=new dr,xa=new va,Sa=new Ni,Ca=new W,wa=new W,Ta=new W,Ea=new W,Da=new W,Oa=new W,ka=new W,Aa=new W,ja=class extends Rr{constructor(e=new Vi,t=new ya){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Oa.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Da.fromBufferAttribute(s,e),a?Oa.addScaledVector(Da,r):Oa.addScaledVector(Da.sub(t),r))}t.add(Oa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(i),xa.copy(e.ray).recast(e.near),Sa.containsPoint(xa.origin)===!1&&(xa.intersectSphere(Sa,Ca)===null||xa.origin.distanceToSquared(Ca)>(e.far-e.near)**2)||(ba.copy(i).invert(),xa.copy(e.ray).applyMatrix4(ba),(n.boundingBox===null||xa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Na(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Na(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Na(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Na(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ma(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Aa.copy(s),Aa.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Aa);return l<n.near||l>n.far?null:{distance:l,point:Aa.clone(),object:e}}function Na(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,wa),e.getVertexPosition(c,Ta),e.getVertexPosition(l,Ea);let u=Ma(e,t,n,r,wa,Ta,Ea,ka);if(u){let e=new W;ci.getBarycoord(ka,wa,Ta,Ea,e),i&&(u.uv=ci.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ci.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ci.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ci.getNormal(wa,Ta,Ea,t.normal),u.face=t,u.barycoord=e}return u}var Pa=new or,Fa=new or,Ia=new or,La=new or,Ra=new dr,za=new W,Ba=new Ni,Va=new dr,Ha=new va,Ua=class extends ja{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=we,this.bindMatrix=new dr,this.bindMatrixInverse=new dr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,za),this.boundingBox.expandByPoint(za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,za),this.boundingSphere.expandByPoint(za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(r),e.ray.intersectsSphere(Ba)!==!1&&(Va.copy(r).invert(),Ha.copy(e.ray).applyMatrix4(Va),(this.boundingBox===null||Ha.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ha)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new or,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():H(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Fa.fromBufferAttribute(r.attributes.skinIndex,e),Ia.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Pa.copy(t),t.set(0,0,0,0)):(Pa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pa.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ia.getComponent(e);if(r!==0){let i=Fa.getComponent(e);Ra.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(La.copy(Pa).applyMatrix4(Ra),r)}}return t.isVector4&&(t.w=Pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Wa=class extends Rr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ga=class extends ar{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ee,l=Ee,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ka=new dr,qa=new dr,Ja=class e{constructor(e=[],t=[]){this.uuid=_n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){H(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new dr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new dr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:qa;Ka.multiplyMatrices(i,t[r]),Ka.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ga(t,e,e,qe,Re);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(H(`Skeleton: No bone found with UUID:`,r),i=new Wa),this.bones.push(i),this.boneInverses.push(new dr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ya=class extends Di{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xa=new dr,Za=new dr,Qa=[],$a=new li,eo=new dr,to=new ja,no=new Ni,ro=class extends ja{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,eo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xa),$a.copy(e.boundingBox).applyMatrix4(Xa),this.boundingBox.union($a)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xa),no.copy(e.boundingSphere).applyMatrix4(Xa),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Xa),Za.multiplyMatrices(n,Xa),to.matrixWorld=Za,to.raycast(e,Qa);for(let e=0,n=Qa.length;e<n;e++){let n=Qa[e];n.instanceId=i,n.object=this,t.push(n)}Qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(r*this.count),r,this.count,Xe,Re));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},io=new Ni,ao=new U(.5,.5),oo=new W,so=class{constructor(e=new Yi,t=new Yi,n=new Yi,r=new Yi,i=new Yi,a=new Yi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(e){return io.center.set(0,0,0),io.radius=.7071067811865476+ao.distanceTo(e.center),io.applyMatrix4(e.matrixWorld),this.intersectsSphere(io)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oo.x=r.normal.x>0?e.max.x:e.min.x,oo.y=r.normal.y>0?e.max.y:e.min.y,oo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},co=new dr,lo=class e{constructor(){this.coordinateSystem=$t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];co.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new so),n[e].setFromProjectionMatrix(co,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new so),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uo=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fo=new W,po=new W,mo=new dr,ho=new va,go=new Ni,_o=new W,vo=new W,yo=class extends Rr{constructor(e=new Vi,t=new uo){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fo.fromBufferAttribute(t,e-1),po.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fo.distanceTo(po);e.setAttribute(`lineDistance`,new K(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),go.radius+=i,e.ray.intersectsSphere(go)===!1)return;mo.copy(r).invert(),ho.copy(e.ray).applyMatrix4(mo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bo(this,e,ho,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bo(this,e,ho,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bo(this,e,ho,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bo(this,e,ho,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bo(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fo.fromBufferAttribute(s,i),po.fromBufferAttribute(s,a),n.distanceSqToSegment(fo,po,_o,vo)>r)return;_o.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_o);if(!(c<t.near||c>t.far))return{distance:c,point:vo.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xo=new W,So=new W,Co=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xo.distanceTo(So);e.setAttribute(`lineDistance`,new K(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wo=class extends yo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},To=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eo=new dr,Do=new va,Oo=new Ni,ko=new W,Ao=class extends Rr{constructor(e=new Vi,t=new To){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Oo.radius+=i,e.ray.intersectsSphere(Oo)===!1)return;Eo.copy(r).invert(),Do.copy(e.ray).applyMatrix4(Eo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ko.fromBufferAttribute(l,n),jo(ko,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ko.fromBufferAttribute(l,a),jo(ko,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function jo(e,t,n,r,i,a,o){let s=Do.distanceSqToPoint(e);if(s<n){let n=new W;Do.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mo=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},No=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Po=class extends ar{constructor(e,t,n=Le,r,i,a,o=Ee,s=Ee,c,l=Je,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fo=class extends Po{constructor(e,t=Le,n=301,r,i,a=Ee,o=Ee,s,c=Je){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lo=class e extends Vi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ro=class e extends Vi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class e extends Ro{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bo=class e extends Vi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Vo=class e extends Bo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ho=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new dr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(vn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(vn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Uo=class extends Ho{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends Uo{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Go(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ko=new W,qo=new W,Jo=new Go,Yo=new Go,Xo=new Go,Zo=class extends Ho{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(qo.subVectors(r[0],r[1]).add(r[0]),c=qo);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ko.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ko),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Jo.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Yo.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Xo.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Jo.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Yo.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Xo.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Jo.calc(s),Yo.calc(s),Xo.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qo(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function $o(e,t){let n=1-e;return n*n*t}function es(e,t){return 2*(1-e)*e*t}function ts(e,t){return e*e*t}function ns(e,t,n,r){return $o(e,t)+es(e,n)+ts(e,r)}function rs(e,t){let n=1-e;return n*n*n*t}function is(e,t){let n=1-e;return 3*n*n*e*t}function as(e,t){return 3*(1-e)*e*e*t}function os(e,t){return e*e*e*t}function ss(e,t,n,r,i){return rs(e,t)+is(e,n)+as(e,r)+os(e,i)}var cs=class extends Ho{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ss(e,r.x,i.x,a.x,o.x),ss(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ls=class extends Ho{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ss(e,r.x,i.x,a.x,o.x),ss(e,r.y,i.y,a.y,o.y),ss(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},us=class extends Ho{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ds=class extends Ho{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fs=class extends Ho{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ns(e,r.x,i.x,a.x),ns(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ps=class extends Ho{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ns(e,r.x,i.x,a.x),ns(e,r.y,i.y,a.y),ns(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ms=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Zo,CubicBezierCurve:cs,CubicBezierCurve3:ls,EllipseCurve:Uo,LineCurve:us,LineCurve3:ds,QuadraticBezierCurve:fs,QuadraticBezierCurve3:ps,SplineCurve:class extends Ho{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Qo(o,s.x,c.x,l.x,u.x),Qo(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}}}),hs=class e extends Bo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gs=class e extends Bo{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_s=class e extends Vi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vs=class e extends Vi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ys=class e extends Vi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bs=class e extends Vi{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},xs=class e extends Vi{constructor(e=new ps(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ms[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ss(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ws(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ws(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cs(e){let t={};for(let n=0;n<e.length;n++){let r=Ss(e[n]);for(let e in r)t[e]=r[e]}return t}function ws(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ts(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Es(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yn.workingColorSpace}var Ds={clone:Ss,merge:Cs},Os=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ks=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,As=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Os,this.fragmentShader=ks,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Ts(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Wn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},js=class extends As{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ms=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends Ms{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ln(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ln(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ps=class extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fs=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Is=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Rs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function zs(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Bs(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Vs(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Hs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Us=class extends Hs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vt,endingEnd:Vt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ht:i=e,o=2*t-n;break;case Ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ht:a=e,s=2*n-t;break;case Ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ws=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Gs=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ks=class extends Hs{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ys(n,t,g,y,r);i[p]=qs(x,o,_,b,m)}return i}};function qs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Js(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ys(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=qs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Js(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Xs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Rs(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ws(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Us(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ks(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lt:t=this.InterpolantFactoryMethodDiscrete;break;case Rt:t=this.InterpolantFactoryMethodLinear;break;case zt:t=this.InterpolantFactoryMethodSmooth;break;case Bt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lt;case this.InterpolantFactoryMethodLinear:return Rt;case this.InterpolantFactoryMethodSmooth:return zt;case this.InterpolantFactoryMethodBezier:return Bt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Rs(this.settings)&&(Zs(this.settings.inTangents,e),Zs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Rs(this.settings)&&(Qs(this.settings.inTangents,e),Qs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(cn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(cn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){cn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){cn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&tn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){cn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Rs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Zs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Qs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Xs.prototype.ValueTypeName=``,Xs.prototype.TimeBufferType=Float32Array,Xs.prototype.ValueBufferType=Float32Array,Xs.prototype.DefaultInterpolation=Rt;var $s=class extends Xs{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName=`bool`,$s.prototype.ValueBufferType=Array,$s.prototype.DefaultInterpolation=Lt,$s.prototype.InterpolantFactoryMethodLinear=void 0,$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Xs{constructor(e,t,n,r){super(e,t,n,r)}};ec.prototype.ValueTypeName=`color`;var tc=class extends Xs{constructor(e,t,n,r){super(e,t,n,r)}};tc.prototype.ValueTypeName=`number`;var nc=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},rc=class extends Xs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};rc.prototype.ValueTypeName=`quaternion`,rc.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Xs{constructor(e,t,n){super(e,t,n)}};ic.prototype.ValueTypeName=`string`,ic.prototype.ValueBufferType=Array,ic.prototype.DefaultInterpolation=Lt,ic.prototype.InterpolantFactoryMethodLinear=void 0,ic.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Xs{constructor(e,t,n,r){super(e,t,n,r)}};ac.prototype.ValueTypeName=`vector`;var oc=class{constructor(e=``,t=-1,n=[],r=Wt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=_n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(cc(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Xs.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=zs(o);o=Bs(o,1,c),s=Bs(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new tc(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sc(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return tc;case`vector`:case`vector2`:case`vector3`:case`vector4`:return ac;case`color`:return ec;case`quaternion`:return rc;case`bool`:case`boolean`:return $s;case`string`:return ic}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function cc(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=sc(e.type);if(e.times===void 0){let t=[],n=[];Vs(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Rs(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Float32Array),outTangents:Ls(e.settings.outTangents,Float32Array)}),n}var lc={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(uc(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!uc(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function uc(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var dc=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},fc=class{constructor(e){this.manager=e===void 0?dc:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var pc={},mc=class extends Error{constructor(e,t){super(e),this.response=t}},hc=class extends fc{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=lc.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(pc[e]!==void 0){pc[e].push({onLoad:t,onProgress:n,onError:r});return}pc[e]=[],pc[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&H(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=pc[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new mc(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{lc.add(`file:${e}`,t);let n=pc[e];delete pc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=pc[e];if(n===void 0)throw this.manager.itemError(e),t;delete pc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gc=new WeakMap,_c=class extends fc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=lc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=gc.get(a);e===void 0&&(e=[],gc.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=nn(`img`);function s(){l(),t&&t(this);let n=gc.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}gc.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),lc.remove(`image:${e}`);let n=gc.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}gc.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lc.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},vc=class extends fc{constructor(e){super(e)}load(e,t,n,r){let i=new ar,a=new _c(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},yc=class extends Rr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bc=class extends yc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Rr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xc=new dr,Sc=new W,Cc=new W,wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=Me,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sc),Cc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=new W,Ec=new Vn,Dc=new W,Oc=class extends Rr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=$t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tc,Ec,Dc),Dc.x===1&&Dc.y===1&&Dc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ec,Dc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Tc,Ec,Dc),Dc.x===1&&Dc.y===1&&Dc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ec,Dc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},kc=new W,Ac=new U,jc=new U,Mc=class extends Oc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gn*2*Math.atan(Math.tan(hn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kc.x,kc.y).multiplyScalar(-e/kc.z),kc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kc.x,kc.y).multiplyScalar(-e/kc.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,jc),t.subVectors(jc,Ac)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nc=class extends wc{constructor(){super(new Mc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pc=class extends yc{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Rr.DEFAULT_UP),this.updateMatrix(),this.target=new Rr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Nc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fc=class extends wc{constructor(){super(new Mc(90,1,.5,500)),this.isPointLightShadow=!0}},Ic=class extends yc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Lc=class extends Oc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rc=class extends wc{constructor(){super(new Lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zc=class extends yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Rr.DEFAULT_UP),this.updateMatrix(),this.target=new Rr,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Bc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Vc=new WeakMap,Hc=class extends fc{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&H(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&H(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=lc.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Vc.has(a)===!0?(r&&r(Vc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return lc.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Vc.set(s,t),lc.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});lc.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Uc=-90,Wc=1,Gc=class extends Rr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mc(Uc,Wc,e,t);r.layers=this.layers,this.add(r);let i=new Mc(Uc,Wc,e,t);i.layers=this.layers,this.add(i);let a=new Mc(Uc,Wc,e,t);a.layers=this.layers,this.add(a);let o=new Mc(Uc,Wc,e,t);o.layers=this.layers,this.add(o);let s=new Mc(Uc,Wc,e,t);s.layers=this.layers,this.add(s);let c=new Mc(Uc,Wc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kc=class extends Mc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},qc=`\\[\\]\\.:\\/`,Jc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Yc=`[^\\[\\]\\.:\\/]`,Xc=`[^`+qc.replace(`\\.`,``)+`]`,Zc=`((?:WC+[\\/:])*)`.replace(`WC`,Yc),Qc=`(WCOD+)?`.replace(`WCOD`,Xc),$c=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Yc),el=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Yc),tl=RegExp(`^`+Zc+Qc+$c+el+`$`),nl=[`material`,`materials`,`bones`,`map`],rl=class{constructor(e,t,n){let r=n||il.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},il=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Jc,``)}static parseTrackName(e){let t=tl.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nl.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){cn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){cn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){cn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){cn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){cn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){cn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){cn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){cn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){cn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){cn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};il.Composite=rl,il.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},il.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},il.prototype.GetterByBindingType=[il.prototype._getValue_direct,il.prototype._getValue_array,il.prototype._getValue_arrayElement,il.prototype._getValue_toArray],il.prototype.SetterByBindingTypeAndVersioning=[[il.prototype._setValue_direct,il.prototype._setValue_direct_setNeedsUpdate,il.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[il.prototype._setValue_array,il.prototype._setValue_array_setNeedsUpdate,il.prototype._setValue_array_setMatrixWorldNeedsUpdate],[il.prototype._setValue_arrayElement,il.prototype._setValue_arrayElement_setNeedsUpdate,il.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[il.prototype._setValue_fromArray,il.prototype._setValue_fromArray_setNeedsUpdate,il.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function al(e,t,n,r){let i=ol(r);switch(n){case Ge:return e*t;case Xe:case Ze:return e*t/i.components*i.byteLength;case Qe:case $e:return e*t*2/i.components*i.byteLength;case Ke:return e*t*3/i.components*i.byteLength;case qe:case et:return e*t*4/i.components*i.byteLength;case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ot:case ct:return Math.max(e,16)*Math.max(t,8)/4;case at:case st:return Math.max(e,8)*Math.max(t,8)/2;case lt:case ut:case ft:case pt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dt:case mt:case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _t:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case St:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ct:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Dt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case kt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case At:case jt:case Mt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Nt:case Pt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ft:case It:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ol(e){switch(e){case Me:case Ne:return{byteLength:1,components:1};case Fe:case Pe:case ze:return{byteLength:2,components:1};case Be:case Ve:return{byteLength:2,components:4};case Le:case Ie:case Re:return{byteLength:4,components:1};case Ue:case We:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function sl(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cl(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ll={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wn},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wn}},envmap:{envMap:{value:null},envMapRotation:{value:new Wn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wn},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0},uvTransform:{value:new Wn}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wn},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0}}},ul={basic:{uniforms:Cs([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:ll.meshbasic_vert,fragmentShader:ll.meshbasic_frag},lambert:{uniforms:Cs([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:ll.meshlambert_vert,fragmentShader:ll.meshlambert_frag},phong:{uniforms:Cs([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ll.meshphong_vert,fragmentShader:ll.meshphong_frag},standard:{uniforms:Cs([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ll.meshphysical_vert,fragmentShader:ll.meshphysical_frag},toon:{uniforms:Cs([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:ll.meshtoon_vert,fragmentShader:ll.meshtoon_frag},matcap:{uniforms:Cs([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:ll.meshmatcap_vert,fragmentShader:ll.meshmatcap_frag},points:{uniforms:Cs([q.points,q.fog]),vertexShader:ll.points_vert,fragmentShader:ll.points_frag},dashed:{uniforms:Cs([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ll.linedashed_vert,fragmentShader:ll.linedashed_frag},depth:{uniforms:Cs([q.common,q.displacementmap]),vertexShader:ll.depth_vert,fragmentShader:ll.depth_frag},normal:{uniforms:Cs([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:ll.meshnormal_vert,fragmentShader:ll.meshnormal_frag},sprite:{uniforms:Cs([q.sprite,q.fog]),vertexShader:ll.sprite_vert,fragmentShader:ll.sprite_frag},background:{uniforms:{uvTransform:{value:new Wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ll.background_vert,fragmentShader:ll.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wn}},vertexShader:ll.backgroundCube_vert,fragmentShader:ll.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ll.cube_vert,fragmentShader:ll.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ll.equirect_vert,fragmentShader:ll.equirect_frag},distance:{uniforms:Cs([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ll.distance_vert,fragmentShader:ll.distance_frag},shadow:{uniforms:Cs([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:ll.shadow_vert,fragmentShader:ll.shadow_frag}};ul.physical={uniforms:Cs([ul.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wn},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wn},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wn},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wn},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wn},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wn}}]),vertexShader:ll.meshphysical_vert,fragmentShader:ll.meshphysical_frag};var dl={r:0,b:0,g:0},fl=new dr,pl=new Wn;pl.set(-1,0,0,0,1,0,0,0,1);function ml(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ja(new Lo(1,1,1),new As({name:`BackgroundCubeMaterial`,uniforms:Ss(ul.backgroundCube.uniforms),vertexShader:ul.backgroundCube.vertexShader,fragmentShader:ul.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pl),l.material.toneMapped=Yn.getTransfer(i.colorSpace)!==Xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ja(new _s(2,2),new As({name:`BackgroundMaterial`,uniforms:Ss(ul.background.uniforms),vertexShader:ul.background.vertexShader,fragmentShader:ul.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Yn.getTransfer(i.colorSpace)!==Xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(dl,Es(e)),n.buffers.color.setClear(dl.r,dl.g,dl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function hl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function gl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _l(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function vl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Yi,s=new Wn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yl=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lo(5,5,5),i=new As({name:`CubemapFromEquirect`,uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ja(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ke),new Gc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bl=256,xl=3,Sl=20,Cl=256,wl=16,Tl=3,El=new W,Dl=new G,Ol=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gc(1,10,null),this._boxMesh=new ja(new Lo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=El}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Dl));let h=new Gc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bl,Fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kl(e,!1,!1),n=Math.log2(e)-xl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jl(),this._integrationMaterial=Ml());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function kl(e,t,n){return new yl(e,{minFilter:je,generateMipmaps:t,type:ze,colorSpace:Jt,depthBuffer:n})}function Al(e,t,n){return new As({name:e,uniforms:t,vertexShader:ll.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function jl(){return Al(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cl}u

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
	`)}function Ml(){return Al(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wl}},`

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
	`)}function Nl(){return Al(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sl}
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
	`)}function Pl(){return Al(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Fl(){return Al(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Il(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new yl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ol(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ol(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ll(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ln(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Rl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ki:Oi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function zl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Bl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:cn(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Vl(e,t,n){let r=new WeakMap,i=new or;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lr(h,p,m,u);g.type=Re,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Hl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ul={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Wl(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Vi;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new js({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ja(u,d),p=new Lc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new cr(t,n,{type:ze,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Po(t,n),a===!0&&(l.format=Ye,l.type=He)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ul[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Gl=new ar,Kl=new Po(1,1),ql=new Fo(1),Jl=new lr,Yl=new ur,Xl=new Mo,Zl=[],Ql=[],$l=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4);function nu(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Zl[i];if(a===void 0&&(a=new Float32Array(i),Zl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ru(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function iu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function au(e,t){let n=Ql[t];n===void 0&&(n=new Int32Array(t),Ql[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ou(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ru(n,t))return;e.uniform2fv(this.addr,t),iu(n,t)}}function cu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ru(n,t))return;e.uniform3fv(this.addr,t),iu(n,t)}}function lu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ru(n,t))return;e.uniform4fv(this.addr,t),iu(n,t)}}function uu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ru(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),iu(n,t)}else{if(ru(n,r))return;tu.set(r),e.uniformMatrix2fv(this.addr,!1,tu),iu(n,r)}}function du(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ru(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),iu(n,t)}else{if(ru(n,r))return;eu.set(r),e.uniformMatrix3fv(this.addr,!1,eu),iu(n,r)}}function fu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ru(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),iu(n,t)}else{if(ru(n,r))return;$l.set(r),e.uniformMatrix4fv(this.addr,!1,$l),iu(n,r)}}function pu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ru(n,t))return;e.uniform2iv(this.addr,t),iu(n,t)}}function hu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ru(n,t))return;e.uniform3iv(this.addr,t),iu(n,t)}}function gu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ru(n,t))return;e.uniform4iv(this.addr,t),iu(n,t)}}function _u(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ru(n,t))return;e.uniform2uiv(this.addr,t),iu(n,t)}}function yu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ru(n,t))return;e.uniform3uiv(this.addr,t),iu(n,t)}}function bu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ru(n,t))return;e.uniform4uiv(this.addr,t),iu(n,t)}}function xu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Su(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?xu(Kl):Gl,n.setTexture2D(t||a,i)}function Cu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Yl,i)}function wu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?xu(ql):Xl,n.setTextureCube(t||a,i)}function Tu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Jl,i)}function Eu(e){switch(e){case 5126:return ou;case 35664:return su;case 35665:return cu;case 35666:return lu;case 35674:return uu;case 35675:return du;case 35676:return fu;case 5124:case 35670:return pu;case 35667:case 35671:return mu;case 35668:case 35672:return hu;case 35669:case 35673:return gu;case 5125:return _u;case 36294:return vu;case 36295:return yu;case 36296:return bu;case 35678:case 36198:case 36298:case 36306:case 35682:return Su;case 35679:case 36299:case 36307:return Cu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Tu}}function Du(e,t){e.uniform1fv(this.addr,t)}function Ou(e,t){let n=nu(t,this.size,2);e.uniform2fv(this.addr,n)}function ku(e,t){let n=nu(t,this.size,3);e.uniform3fv(this.addr,n)}function Au(e,t){let n=nu(t,this.size,4);e.uniform4fv(this.addr,n)}function ju(e,t){let n=nu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Mu(e,t){let n=nu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Nu(e,t){let n=nu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Pu(e,t){e.uniform1iv(this.addr,t)}function Fu(e,t){e.uniform2iv(this.addr,t)}function Iu(e,t){e.uniform3iv(this.addr,t)}function Lu(e,t){e.uniform4iv(this.addr,t)}function Ru(e,t){e.uniform1uiv(this.addr,t)}function zu(e,t){e.uniform2uiv(this.addr,t)}function Bu(e,t){e.uniform3uiv(this.addr,t)}function Vu(e,t){e.uniform4uiv(this.addr,t)}function Hu(e,t,n){let r=this.cache,i=t.length,a=au(n,i);ru(r,a)||(e.uniform1iv(this.addr,a),iu(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?xu(Kl):Gl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Uu(e,t,n){let r=this.cache,i=t.length,a=au(n,i);ru(r,a)||(e.uniform1iv(this.addr,a),iu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Yl,a[e])}function Wu(e,t,n){let r=this.cache,i=t.length,a=au(n,i);ru(r,a)||(e.uniform1iv(this.addr,a),iu(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?xu(ql):Xl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Gu(e,t,n){let r=this.cache,i=t.length,a=au(n,i);ru(r,a)||(e.uniform1iv(this.addr,a),iu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Jl,a[e])}function Ku(e){switch(e){case 5126:return Du;case 35664:return Ou;case 35665:return ku;case 35666:return Au;case 35674:return ju;case 35675:return Mu;case 35676:return Nu;case 5124:case 35670:return Pu;case 35667:case 35671:return Fu;case 35668:case 35672:return Iu;case 35669:case 35673:return Lu;case 5125:return Ru;case 36294:return zu;case 36295:return Bu;case 36296:return Vu;case 35678:case 36198:case 36298:case 36306:case 35682:return Hu;case 35679:case 36299:case 36307:return Uu;case 35680:case 36300:case 36308:case 36293:return Wu;case 36289:case 36303:case 36311:case 36292:return Gu}}var qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eu(t.type)}},Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ku(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function Zu(e,t){e.seq.push(t),e.map[t.id]=t}function Qu(e,t,n){let r=e.name,i=r.length;for(Xu.lastIndex=0;;){let a=Xu.exec(r),o=Xu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Zu(n,l===void 0?new qu(s,e,t):new Ju(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Yu(s),Zu(n,e)),n=e}}}var $u=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Qu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ed(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var td=37297,nd=0;function rd(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var id=new Wn;function ad(e){Yn._getMatrix(id,Yn.workingColorSpace,e);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(Yn.getTransfer(e)){case Yt:return[t,`LinearTransferOETF`];case Xt:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function od(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+rd(e.getShaderSource(t),r)}return i}function sd(e,t){let n=ad(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var cd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ld(e,t){let n=cd[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ud=new W;function dd(){return Yn.getLuminanceCoefficients(ud),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ud.x.toFixed(4)}, ${ud.y.toFixed(4)}, ${ud.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function fd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hd).join(`
`)}function pd(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function md(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function hd(e){return e!==``}function gd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _d(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vd=/^[ \t]*#include +<([\w\d./]+)>/gm;function yd(e){return e.replace(vd,bd)}function bd(e,t){let n=ll[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return yd(n)}var xd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(e){return e.replace(xd,Cd)}function Cd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Td={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ed(e){return Td[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Dd={302:`ENVMAP_MODE_REFRACTION`};function Od(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Dd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var kd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ad(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:kd[e.combine]||`ENVMAP_BLENDING_NONE`}function jd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ed(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Od(n),d=Ad(n),f=fd(n),p=pd(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hd).join(`
`),g.length>0&&(g+=`
`)):(h=[wd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hd).join(`
`),g=[wd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ll.tonemapping_pars_fragment,n.toneMapping===0?``:ld(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ll.colorspace_pars_fragment,sd(`linearToOutputTexel`,n.outputColorSpace),dd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hd).join(`
`)),o=yd(o),o=gd(o,n),o=_d(o,n),s=yd(s),s=gd(s,n),s=_d(s,n),o=Sd(o),s=Sd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ed(i,i.VERTEX_SHADER,v),x=ed(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=od(i,b,`vertex`),n=od(i,x,`fragment`);cn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new $u(i,m),w=md(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,td)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Md=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pd(e),t.set(e,n)),n}},Pd=class{constructor(e){this.id=Md++,this.code=e,this.usedTimes=0}};function Fd(e){return e===1030||e===37490||e===36285}function Id(e,t,n,r,i,a){let o=new Sr,s=new Nd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ul[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,P=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,I=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=ue&&!!i.anisotropyMap,ve=de&&!!i.clearcoatMap,ye=de&&!!i.clearcoatNormalMap,be=de&&!!i.clearcoatRoughnessMap,xe=fe&&!!i.diffuseRoughnessMap,L=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,R=he&&!!i.sheenColorMap,Ce=he&&!!i.sheenRoughnessMap,z=!!i.specularMap,we=!!i.specularColorMap,B=!!i.specularIntensityMap,V=ge&&!!i.transmissionMap,Te=ge&&!!i.thicknessMap,Ee=!!i.gradientMap,De=!!i.alphaMap,Oe=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:P,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?Me.length-1:null,envMapSize:ne?Me[0].width:null,aoMap:re,lightMap:ie,bumpMap:F,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Fd(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:_e,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:fe,diffuseRoughnessMap:xe,dispersion:I,retroreflection:pe,iridescence:me,iridescenceMap:L,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:R,sheenRoughnessMap:Ce,specularMap:z,specularColorMap:we,specularIntensityMap:B,transmission:ge,transmissionMap:V,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:R&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:z&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:V&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:De&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||De),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ul[t];n=Ds.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new jd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ld(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Rd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Rd),r.length>1&&r.sort(t||zd),i.length>1&&i.sort(t||zd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Vd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Bd,e.set(t,[i])):n>=r.length?(i=new Bd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new G};break;case`SpotLight`:n={position:new W,direction:new W,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Ud(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Wd=0;function Gd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Kd(e){let t=new Hd,n=Ud(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new dr,o=new dr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Gd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Wd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function qd(e){let t=new Kd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Jd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new qd(e),t.set(n,[a])):r>=i.length?(a=new qd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xd=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zd=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Qd=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],$d=new dr,ef=new W,tf=new W;function nf(e,t,n){let r=new so,i=new U,a=new U,o=new or,s=new Fs,c=new Is,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Yd,fragmentShader:Xd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Vi;m.setAttribute(`position`,new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ja(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new cr(i.x,i.y,{format:Qe,type:ze,minFilter:ke,magFilter:ke,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Po(i.x,i.y,Re),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Je,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ee,d.map.depthTexture.magFilter=Ee}else l.isPointLight?(d.map=new yl(i.x),d.map.depthTexture=new Fo(i.x,Le)):(d.map=new cr(i.x,i.y),d.map.depthTexture=new Po(i.x,i.y,Le)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Je,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ke,d.map.depthTexture.magFilter=ke):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ee,d.map.depthTexture.magFilter=Ee);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ef.setFromMatrixPosition(l.matrixWorld),e.position.copy(ef),tf.copy(e.position),tf.add(Zd[t]),e.up.copy(Qd[t]),e.lookAt(tf),e.updateMatrixWorld(),n.makeTranslation(-ef.x,-ef.y,-ef.z),$d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix($d,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(i.x,i.y,{format:Qe,type:ze}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rf(e,t){function n(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=ee>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),F=new or().fromArray(re),ae=new or().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),ce(e.CULL_FACE),me(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:cn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:cn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:cn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:cn(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(I[n],I[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function be(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function L(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Se(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function R(){try{e.compressedTexImage2D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function z(){try{e.texSubImage2D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function V(){try{e.compressedTexSubImage3D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function Oe(){try{e.texImage3D(...arguments)}catch(e){cn(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ae(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function je(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function Me(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,F.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:L,unbindTexture:Se,compressedTexImage2D:R,compressedTexImage3D:Ce,texImage2D:De,texImage3D:Oe,pixelStorei:Ae,getParameter:ke,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:z,texSubImage3D:we,compressedTexSubImage2D:B,compressedTexSubImage3D:V,scissor:je,viewport:Me,reset:Fe}}function af(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):nn(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Yt:Yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[B]:e.REPEAT,[V]:e.CLAMP_TO_EDGE,[Te]:e.MIRRORED_REPEAT},ie={[Ee]:e.NEAREST,[De]:e.NEAREST_MIPMAP_NEAREST,[Oe]:e.NEAREST_MIPMAP_LINEAR,[ke]:e.LINEAR,[Ae]:e.LINEAR_MIPMAP_NEAREST,[je]:e.LINEAR_MIPMAP_LINEAR},F={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,F[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Yn.getPrimaries(Yn.workingColorSpace),r=o.colorSpace===``?null:Yn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ve(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Ye,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ce(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=al(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=al(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ye(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ye(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Yn.getPrimaries(Yn.workingColorSpace),r=o.colorSpace===``?null:Yn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ae(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ye,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function I(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)I(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?I(i.__webglFramebuffer[0],t,0):I(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):cn(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function of(e,t){function n(n,r=``){let i,a=Yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var sf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cf=`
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

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new As({vertexShader:sf,fragmentShader:cf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ja(new _s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends fn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new lf,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new Mc;T.viewport=new or;let E=new Mc;E.viewport=new or;let D=[T,E],O=new Kc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Vr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Vr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Vr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ye:Je,a=_.stencil?He:Le);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new cr(d.textureWidth,d.textureHeight,{format:qe,type:Me,depthTexture:new Po(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cr(f.framebufferWidth,f.framebufferHeight,{format:qe,type:Me,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Mc,o.layers.enable(n),o.viewport=new or,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Io,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new sl;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},df=new dr,ff=new Wn;ff.set(-1,0,0,0,1,0,0,0,1);function pf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Es(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(df.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ff),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function mf(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var hf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gf=null;function _f(){return gf===null&&(gf=new Ga(hf,16,16,Qe,ze),gf.name=`DFG_LUT`,gf.minFilter=ke,gf.magFilter=ke,gf.wrapS=V,gf.wrapT=V,gf.generateMipmaps=!1,gf.needsUpdate=!0),gf}var vf=class{constructor(e={}){let{canvas:t=rn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Me}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([et,$e,Ze]),g=new Set([Me,Le,Fe,He,Be,Ve]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=qt;let j=0,M=0,N=null,ee=-1,P=null,te=new or,ne=new or,re=null,ie=new G(0),F=0,ae=t.width,oe=t.height,se=1,ce=null,le=null,ue=new or(0,0,ae,oe),de=new or(0,0,ae,oe),fe=!1,I=new so,pe=new lo,me=!1,he=!1,ge=new dr,_e=new W,ve=new or,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?se:1}let L=n;function Se(e,n){return t.getContext(e,n)}let R,Ce,z,we,B,V,Te,Ee,De,Oe,ke,Ae,Ne,Pe,Ie,Re,Ue,We,Ge,Ke,qe,Je,Ye;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),L===null){let t=`webgl2`;if(L=Se(t,e),L===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Xe()}catch(e){throw t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),cn(`WebGLRenderer: `+e.message),e}function Xe(){R=new Ll(L),R.init(),qe=new of(L,R),Ce=new _l(L,R,e,qe),z=new rf(L,R),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),we=new Bl(L),B=new Ld,V=new af(L,R,z,B,Ce,qe,we),Te=new Il(T),Ee=new cl(L),Je=new hl(L,Ee),De=new Rl(L,Ee,we,Je),Oe=new Hl(L,De,Ee,Je,we),We=new Vl(L,Ce,V),Ie=new vl(B),ke=new Id(T,Te,R,Ce,Je,Ie),Ae=new pf(T,B),Ne=new Vd,Pe=new Jd(R),Ue=new ml(T,Te,z,Oe,p,s),Re=new nf(T,Oe,Ce),Ye=new mf(L,we,Ce,z),Ge=new gl(L,R,we),Ke=new zl(L,R,we),we.programs=ke.programs,T.capabilities=Ce,T.extensions=R,T.properties=B,T.renderLists=Ne,T.shadowMap=Re,T.state=z,T.info=we}m!==1009&&(w=new Wl(m,t.width,t.height,o,r,i));let Qe=new uf(T,L);this.xr=Qe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=R.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=R.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&(se=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){Qe.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*se,oe*se).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)cn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),z.viewport(te.copy(ue).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),z.scissor(ne.copy(de).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){z.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ue.getClearColor(),r=Ue.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ue.dispose(),Ne.dispose(),Pe.dispose(),V.dispose(),B.dispose(),Te.dispose(),Oe.dispose(),De.dispose(),Je.dispose(),Ye.dispose(),ke.dispose(),Qe.dispose(),Qe.removeEventListener(`sessionstart`,ut),Qe.removeEventListener(`sessionend`,dt),ft.stop()};function tt(e){e.preventDefault(),on(`WebGLRenderer: Context Lost.`),E=!0}function nt(){on(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=Re.enabled,n=Re.autoUpdate,r=Re.needsUpdate,i=Re.type;Xe(),we.autoReset=e,Re.enabled=t,Re.autoUpdate=n,Re.needsUpdate=r,Re.type=i}function rt(e){cn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),at(t)}function at(e){ot(e),B.remove(e)}function ot(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){ke.releaseProgram(e)}),e.isShaderMaterial&&ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ct(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=De.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Je.setup(i,r,s,n,c);let h,g=Ge;if(c!==null&&(h=Ee.get(c),g=Ke,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(R.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function st(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&Ie.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yt(e,t,r),e.side=0,e.needsUpdate=!0,yt(e,t,r),e.side=2):yt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Pe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,me=Ie.init(this.clippingPlanes,he),me===!0&&Ie.setGlobalState(this.clippingPlanes,t),D!==null&&Re.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];st(o,n,t,e),r.add(o)}else st(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}R.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ct=null;function lt(e){ct&&ct(e)}function ut(){ft.stop()}function dt(){ft.start()}let ft=new sl;ft.setAnimationLoop(lt),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){ct=e,Qe.setAnimationLoop(e),e===null?ft.stop():ft.start()},Qe.addEventListener(`sessionstart`,ut),Qe.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){cn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Qe.enabled===!0&&Qe.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(t),t=Qe.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Pe.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):I.setFromProjectionMatrix(ge,$t,t.reversedDepth),he=this.localClippingEnabled,me=Ie.init(this.clippingPlanes,he),b=Ne.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Qe.enabled===!0&&Qe.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&pt(e,t,-1/0,T.sortObjects)}pt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),be=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,be&&Ue.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&Ie.beginShadows();let i=x.state.shadowsArray;if(Re.render(i,e,t),me===!0&&Ie.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ht(n,r,e,i[t]);be&&Ue.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mt(b,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),be&&Ue.render(e),mt(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Je.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),me===!0&&Ie.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:I;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=Oe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:I;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Oe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pt(i[e],t,n,r)}function mt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&Ie.setGlobalState(T.clippingPlanes,n),r&&z.viewport(te.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=R.has(`EXT_color_buffer_half_float`)||R.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?ze:Me,minFilter:je,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),F=T.getClearAlpha(),F<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&Ue.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&Ie.setGlobalState(T.clippingPlanes,r),gt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),R.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,F),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yt(e,t,n){t.isScene!==!0&&(t=ye);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ke.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return St(e,s),d}else s.uniforms=ke.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ie.uniform),St(e,s),r.needsLights=Tt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=$u.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function St(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ct(e,t,n,r,i){t.isScene!==!0&&(t=ye),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Yn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==P)){let t=e===P&&r.id===ee;Ie.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ie.numPlanes||v.numIntersection!==Ie.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bt(r,t,i,s,h):yt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,V),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&We.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=_f()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&wt(j,k),a&&r.fog===!0&&Ae.refreshFogUniforms(j,a),Ae.refreshMaterialUniforms(j,r,se,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}$u.upload(L,xt(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&($u.upload(L,xt(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ye.update(n,w),Ye.bind(n,w)}}return w}function wt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Tt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,z.viewport(te),z.scissor(ne),z.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(ue).multiplyScalar(se).floor(),ne.copy(de).multiplyScalar(se).floor(),re=fe;if(n!==0&&(r=O),z.bindFramebuffer(L.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(te),z.scissor(ne),z.setScissorTest(re),i){let r=B.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function Et(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){cn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Et(o);if(u.__formatReadable===!1){cn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){cn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,qe.convert(c),qe.convert(l),a)}finally{let e=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Et(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,qe.convert(l),qe.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await un(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=qe.convert(t.format),_=qe.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=L.TEXTURE_2D),z.activeTexture(L.TEXTURE0),z.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(L.UNPACK_ROW_LENGTH),b=z.getParameter(L.UNPACK_IMAGE_HEIGHT),x=z.getParameter(L.UNPACK_SKIP_PIXELS),S=z.getParameter(L.UNPACK_SKIP_ROWS),C=z.getParameter(L.UNPACK_SKIP_IMAGES);z.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(L.UNPACK_SKIP_PIXELS,l),z.pixelStorei(L.UNPACK_SKIP_ROWS,u),z.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(L.READ_FRAMEBUFFER,k),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(L.UNPACK_ROW_LENGTH,y),z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(L.UNPACK_SKIP_PIXELS,x),z.pixelStorei(L.UNPACK_SKIP_ROWS,S),z.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yn._getUnpackColorSpace()}},yf=`
varying vec2 st;
void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}
`,bf=`
uniform sampler2D beauty;
uniform vec2 pixel;
uniform vec3 sun;
varying vec2 st;
vec3 bright(vec2 p){
  vec3 c=min(vec3(6.),textureLod(beauty,p,0.).rgb);
  return c*smoothstep(.48,1.8,max(max(c.g,c.r),c.b));
}
void main(){
  vec2 h=pixel*1.25;
  vec3 halo=.25*(bright(st+h)+bright(st-h)+bright(st+vec2(h.x,-h.y))+bright(st+vec2(-h.x,h.y)));
  vec3 shafts=vec3(0.);
  if(sun.z>0.){
    vec2 stepTo=(sun.xy-st)*.037;
    vec2 p=st;
    for(int i=0;i<20;i++){
      p+=stepTo;
      shafts+=bright(p)*(.05-float(i)*.0016);
    }
  }
  gl_FragColor=vec4(halo+shafts*sun.z*.68,1.);
}
`,xf=`
varying vec2 st;
uniform sampler2D beauty,zMap,lights;
uniform float nearZ,farZ,detail,frame;
uniform vec4 horizon;
uniform vec2 pixel;
float linearDepth(vec2 p){
  float z=textureLod(zMap,p,0.).r;
  return nearZ*farZ/(farZ-z*(farZ-nearZ));
}
float occlusion(vec2 uv){
  float depth=linearDepth(uv);
  if(depth>28.)return 1.;
  float radius=clamp(.163/depth,.003,.073);
  vec2 aspect=vec2(pixel.x/pixel.y,1.);
  // Use opposite pairs so an unoccluded sloping floor doesn't shade itself.
  float cavity=0.;
  vec2 v=vec2(.37,.93);
  for(int i=0;i<7;i++){
    v=mat2(.7374,.6755,-.6755,.7374)*v;
    float t=(float(i)+1.)*.14;
    vec2 d=radius*aspect*v*t*t;
    float a=depth-linearDepth(uv+d),b=depth-linearDepth(uv-d);
    vec2 dz=vec2(a,b);
    vec2 weight=smoothstep(vec2(.005),vec2(.035),dz)*(1.-smoothstep(vec2(.15),vec2(.64),abs(dz)));
    cavity+=dot(weight,vec2(.5))*smoothstep(.004,.048,a+b);
  }
  return 1.-min(.51,cavity*.13);
}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
void main(){
  vec3 base=texture2D(beauty,st).rgb;
  vec3 around=.25*(texture2D(beauty,st+vec2(pixel.x,0.)).rgb+texture2D(beauty,st-vec2(pixel.x,0.)).rgb+
    texture2D(beauty,st+vec2(0.,pixel.y)).rgb+texture2D(beauty,st-vec2(0.,pixel.y)).rgb);
  vec3 c=base+clamp((base-around)*.39,-base*.14,base*.28);
  if(detail>.5)c*=occlusion(st);
  vec3 bloom=texture2D(lights,st).rgb*.18;
  vec2 dir=vec2(1.,0.);
  for(int i=0;i<12;i++){
    dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
    float r=float(i)+1.;
    bloom+=texture2D(lights,st+dir*pixel*(4.+r*r*.31)).rgb*(.103-.0054*r);
  }
  // Reconstruct the height above the paving. Mist collects behind the
  // actors and thins out above the parapets and at the camera.
  float distanceZ=linearDepth(st);
  float height=horizon.w+dot(horizon.xyz,vec3(st*2.-1.,1.))*distanceZ;
  float mist=exp2(-1.21*abs(height-.62))*smoothstep(5.,17.,distanceZ);
  c=mix(c,vec3(.142,.183,.22)+bloom*.1,mist*.38);
  c+=bloom*.15;
  // Retain the amber firelight and cool half-tones of weathered steel.
  float lum=dot(c,vec3(.22,.71,.07));
  c=mix(vec3(lum),c,.93)*mix(vec3(.89,.98,1.065),vec3(1.08,1.015,.923),smoothstep(.04,.66,lum));
  vec2 screen=st*2.-1.;
  c*=1.-.135*smoothstep(.52,1.93,dot(screen,screen));
  gl_FragColor=vec4(max(c,0.),1.);
  #include <tonemapping_fragment>
  gl_FragColor.rgb=gl_FragColor.rgb*1.04+vec3(.001,.002,.004);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=.019*(grain(gl_FragCoord.xy+mod(frame,9.))-.5);
}
`;function Sf(e){let t=e.extensions.has(`EXT_color_buffer_float`),n={type:t?ze:Me},r=new cr(1,1,{...n,depthTexture:new Po(1,1),samples:Math.min(e.capabilities.maxSamples,2)}),i=new cr(1,1,{...n,depthBuffer:!1}),a=new W,o=new U,s=new U,c={beauty:{value:r.texture},zMap:{value:r.depthTexture},lights:{value:i.texture},pixel:{value:s},nearZ:{value:.075},farZ:{value:190},detail:{value:1},sun:{value:a},frame:{value:0},horizon:{value:new or}},l=new Jr,u=new Lc(-1,1,1,-1,0,1);function d(e){return new As({uniforms:c,vertexShader:yf,fragmentShader:e,depthTest:!1,depthWrite:!1})}let f=d(bf),p=d(xf),m=new ja(new _s(2,2),f);return m.frustumCulled=!1,l.add(m),(n,d,h,g)=>{if(!g||!t){e.render(n,d);return}e.getDrawingBufferSize(o);let _=Math.max(1,o.x),v=Math.max(1,o.y);r.setSize(_,v),i.setSize(Math.ceil(_/4),Math.ceil(v/4)),s.set(1/_,1/v),c.frame.value=Math.floor(h*24),c.detail.value=+(g===2),e.setRenderTarget(r),e.render(n,d);let y=d.matrixWorld.elements,b=d.projectionMatrix.elements;c.horizon.value.set(y[1]/b[0],y[5]/b[5],-y[9],y[13]),a.set(0,.185,-1).multiplyScalar(108).add(d.position).project(d),a.z=a.z>0&&a.z<1?Bn.clamp(2.3-1.85*Math.max(Math.abs(a.x),Math.abs(a.y)),0,1):0,a.x=.5+.5*a.x,a.y=.5+.5*a.y,m.material=f,e.setRenderTarget(i),e.render(l,u),m.material=p,e.setRenderTarget(null),e.render(l,u)}}function Cf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Vi;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=wf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=wf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function wf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Di(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Tf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var J=Math.PI*2,Ef=(e,t=.04,n=.78,r={})=>new Ms({color:e,roughness:n,metalness:t,...r});function Y(e,t=0,n=0,r=0){let i=new zr;return e.add(i),i.position.set(t,n,r),i}function X(e,t,n,r=0,i=0,a=0){let o=new ja(t,n);return o.position.set(r,i,a),e.add(o),o.castShadow=o.receiveShadow=!0,o}function Df(e,t,n,r,i,a,o=a,s=a){let c=X(e,new ys(1,16,10),t,n,r,i);return c.scale.set(a,o,s),c}function Of(e,t,n,r,i,a,o,s){return X(e,new Lo(a,o,s),t,n,r,i)}function kf(e,t,n,r,i,a,o){return X(e,new bs(a,o,6,36),t,n,r,i)}function Z(e,t,n,r,i,a=i,o=8){let s=new W(...n),c=new W(...r).sub(s),l=X(e,new Ro(a,i,c.length(),o),t);return l.position.copy(s.addScaledVector(c,.5)),l.quaternion.setFromUnitVectors(new W(0,1,0),c.normalize()),l}function Af(e,t,n,r,i,a,o=0,s=24){let c=[],l=[],u=[];a.forEach(([e,t,n=t,r=0],i)=>{for(let d=0;d<=s;d++){let f=d/s*J,p=1+o*Math.cos(f*12);c.push(Math.sin(f)*t*p,e,Math.cos(f)*n*p+r),l.push(d/s,i/(a.length-1));let m=i*(s+1)+d;i&&d&&u.push(m-s-2,m-s-1,m,m-s-2,m,m-1)}});let d=new Vi;return d.setAttribute(`position`,new K(c,3)),d.setAttribute(`uv`,new K(l,2)),d.setIndex(u),d.computeVertexNormals(),X(e,d,t,n,r,i)}function jf(e,t=!1){let n=new Map;for(let r of[...e.children])r.isGroup?t&&jf(r,!0):r.isMesh&&!r.userData.dynamic&&(n.has(r.material)||n.set(r.material,[]),n.get(r.material).push(r));for(let[t,r]of n){if(r.length===1)continue;let n=r.every(e=>e.geometry.index!==null);X(e,Cf(r.map(t=>{t.updateMatrix();let r=!n&&t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();return r.applyMatrix4(t.matrix),e.remove(t),r})),t)}}function Mf(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new No(r);return i.colorSpace=qt,i}function Nf(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0,e/4294967296)}var Pf=[];function Ff(e){let t=Nf(775+e),n=Mf(512,512,(n,r,i)=>{n.fillStyle=`black`,n.fillRect(0,0,r,i),n.lineJoin=`round`,n.lineCap=`round`;let a=(e,t=6,r=!1)=>{let i=new Path2D(e);n.strokeStyle=`#fb0000`,n.lineWidth=t+8,n.stroke(i),n.strokeStyle=`#02ee00`,n.lineWidth=t,n.stroke(i),r&&(n.fillStyle=`#00ac00`,n.fill(i))};for(let t of[1,-1])n.save(),n.translate(256,0),n.scale(t,1),e===1?(a(`M0 28 Q 199 73 74 201 T 225 398 M0 390 Q 226 288 104 150 T 243 38`,11),a(`M0 360 C 131 287 0 88 186 100 C 243 114 214 192 183 164 C 154 137 197 122 193 148`,5),a(`M0 101 Q 69 121 48 223 L74 249 L0 269 Z`,5,!0)):e===2?(a(`M0 26 L58 198 0 340Z M112 131 L188 222 59 359Z`,6,!0),a(`M0 414 L235 269 L126 390Z M0 385 Q249 306 226 52`,7),a(`M0 96 Q166 92 156 269 Q80 399 0 392`,5)):e===3?(a(`M0 406 Q51 218 144 310 Q93 210 187 97 L156 238 L249 142 Q221 371 0 406Z`,5,!0),a(`M0 404 Q242 339 225 85 M0 312 L59 186 L0 20Z`,10),a(`M0 117 L24 171 L0 238Z M0 345 L141 44 L59 229 L171 13`,8,!0)):(a(`M0 402 C 7 335 139 283 74 152 Q 56 116 0 34`,8),a(`M0 396 C 84 337 60 262 176 258 C 252 255 241 368 168 342 C 130 329 166 292 184 319`,8),a(`M144 261 C 216 209 180 181 163 116 C 151 73 181 57 202 40 Q 159 133 249 144 C 189 159 246 211 144 261 Z`,4,!0),a(`M188 132 Q 221 199 154 239`,3),a(`M74 315 C 135 199 72 164 114 67 C 98 130 174 170 147 207 C 166 245 95 243 74 315Z`,5,!0),a(`M87 383 Q 101 368 122 360 Q 142 393 225 360 C 202 408 167 395 158 394 Q 163 408 193 421 Q 121 424 87 383Z`,5,!0),a(`M11 303 Q 31 255 71 215 C 70 277 39 284 11 303Z`,4,!0),a(`M0 246 Q 18 174 3 118 Q 73 188 0 246Z`,4,!0),a(`M237 405 Q 217 376 256 337`,5)),n.restore();for(let[e,t]of[[439,4],[452,9],[501,5]])a(`M-12 `+e+`h540`,t);for(let e=0;e<8;e++)a(`M`+e*64+` 477 l32 -13 32 13 -32 13 Z`,4);n.globalCompositeOperation=`lighter`;for(let e=0;e<1350;e++){let a=t()*r,o=t()*i,s=t()*.51+(e%4==0?2.1:.85),c=2+t()**5*106;n.strokeStyle=`rgba(0,0,255,`+(.12+t()*.61)+`)`,n.lineWidth=.27+1.95*t()**3,n.beginPath(),n.moveTo(a,o),n.lineTo(a+c*Math.sin(s),o+c*Math.cos(s)),n.stroke()}n.globalCompositeOperation=`source-over`;for(let e=0;e<1450;e++)n.fillStyle=`rgba(0,0,0,`+t()*.84+`)`,n.beginPath(),n.ellipse(t()*512,t()*512,.33+4*t(),.18+7*t(),t()*J,0,J),n.fill()});return n.colorSpace=``,n.wrapS=n.wrapT=B,n.anisotropy=4,n}function If(e,t,n,r){Pf[t]??=Ff(t),Object.assign(e.uniforms,{chasingMap:{value:Pf[t]},oxide:{value:n},grit:{value:r},inlayTint:{value:new G([0xd4ae71,0xc78351,0xc1c7c0,0xb5894e][t])},saltTint:{value:new G([6700326,3495235,8616297,3428435][t])},corrosion:{value:[.04,.21,.13,.09][t]}}),e.vertexShader=`attribute vec2 inlay; attribute vec2 exposure; varying vec4 plate;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 plate=vec4(inlay,exposure);`),e.fragmentShader=`uniform sampler2D chasingMap, oxide, grit; varying vec4 plate;uniform vec3 inlayTint,saltTint;uniform float corrosion;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
    #include <metalnessmap_fragment>
    vec2 panel=vNormalMapUv;
    vec3 etch=texture2D(chasingMap,plate.xy).rgb*step(0.,plate.y);
    vec3 stain=texture2D(oxide,panel*vec2(1.09,.73)).rgb;
    float grains=texture2D(grit,panel*1.91).g;
    float fleck=texture2D(chasingMap,panel*vec2(2.7,1.3)).b;
    // The lower edges catch light. The overlap above traps grit. Splashes
    // climb from the sole to the shin in bind space and follow the joint.
    float lip=1.-smoothstep(.014,.058,plate.w);
    float seam=smoothstep(.72,1.,plate.w);
    float mud=1.-smoothstep(.03,.51,plate.z+.11-grains*1.25);
    float salt=smoothstep(.14,.43,stain.r+grains*.74+corrosion-.085);
    float dirt=clamp(salt*.73+.54*seam+mud*.65-.46*lip,0.,1.);
    float nick=smoothstep(.05,.51,fleck+.48*etch.b);
    float gild=etch.g*clamp(1.12-1.12*dirt-.43*nick,.04,1.);
    float pit=1.-smoothstep(.016,.102,stain.r+grains*.32);
    float wear=(lip*.62+.72*nick)*(1.-dirt*.8);
    vec3 base=diffuseColor.rgb*clamp(.36+stain.g*4.2+grains*2.1,.38,1.);
    base=mix(base,inlayTint,gild);
    base=mix(base,saltTint,salt*.79);
    base*=1.-.79*etch.r-.32*pit;
    base*=1.-.79*seam-.14*salt;
    base=mix(base,vec3(.036,.023,.013),mud*.78);
    diffuseColor.rgb=mix(base,vec3(.43,.418,.37),clamp(wear,0.,.9));
    roughnessFactor=clamp(.315+.39*dirt+.15*pit+.14*etch.r+.15*seam-.093*gild-.147*wear,.19,.87);
    metalnessFactor=clamp(.92-.72*dirt-.17*pit-.15*etch.r+.13*gild,.09,.97);`)}function Lf(e,t,n){let r=Nf(9081+n*111);e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert(),a=new W;e.traverse(e=>{if(e.material!==t)return;let n=e.geometry,{position:o,uv:s}=n.attributes,c=new Float32Array(o.count*2);n.hasAttribute(`inlay`)||n.setAttribute(`inlay`,new Di(new Float32Array(c.length).fill(-1),2));let l=new dr().multiplyMatrices(i,e.matrixWorld);n.computeBoundingBox();let u=n.boundingBox.getSize(a),d=Math.max(.16,Math.min(.96,2*u.y)),f=r(),p=r();for(let e=0;e<o.count;e++)c[2*e]=a.fromBufferAttribute(o,e).applyMatrix4(l).y,c[2*e+1]=s.getY(e),s.setXY(e,s.getX(e)+f,s.getY(e)*d+p);n.setAttribute(`exposure`,new Di(c,2))})}function Q(e,t,n,r={}){let{steps:i=24,span:a=Math.PI,mid:o=0,shape:s}=r,c=[],l=[],u=[],d=(e,t)=>{let[r,i,c=i,l=0,u=0]=n[e],d=o+t*a,f=[u+i*Math.sin(d),r,l-c*Math.cos(d)];return s&&s(f,d,e/(n.length-1),t,e),f};for(let e=0;e<n.length;e++)for(let t=0;t<=i;t++){c.push(...d(e,2*t/i-1)),l.push(t/i*a/Math.PI,e/(n.length-1));let r=c.length/3-1;e&&t&&u.push(r-i-2,r,r-i-1,r-i-2,r-1,r)}let f=new Vi;if(f.setAttribute(`position`,new K(c,3)),f.setAttribute(`uv`,new K(l,2)),r.etch){let e=[];for(let t=0;t<n.length;t++)for(let a=0;a<=i;a++)e.push(.5+r.etch*(a/i-.5),t/(n.length-1));f.setAttribute(`inlay`,new K(e,2))}if(f.setIndex(u),f.computeVertexNormals(),a===Math.PI){let e=f.attributes.normal,t=new W,r=new W;for(let a=0;a<n.length;a++){let n=a*(i+1);t.fromBufferAttribute(e,n).add(r.fromBufferAttribute(e,n+i)).normalize();for(let r of[n,n+i])e.setXYZ(r,t.x,t.y,t.z)}}return X(e,f,t),d}function Rf(e,t,n,r=.003,i=18){return X(e,new xs(new Zo(Array.from({length:i+1},(e,t)=>new W(...n(t/i)))),i,r,5),t)}function zf(e,t,n,r=.005){return X(e,new hs(r,0),t,...n)}function Bf(e,t,n,r,i=.003,a=26){Rf(e,t,e=>n(r,e*2-1),i,a)}function Vf(e,t,n,r,i){for(let a=0;a<r;a++){let o=a/r,s=n(o),c=n(o+.005),l=X(e,new bs(i,i*.235,4,9),t,...s);l.scale.x=1.46,l.rotation.z=Math.atan2(c[1]-s[1],c[0]-s[0]),l.rotateX(a%2?1.13:-.12)}}function Hf(e,t){let{iron:n,steel:r,trim:i,mail:a,burnish:o}=t;Q(e,a,[[-.19,.088,.092,.018],[-.099,.096,.099],[-.02,.103,.11],[.07,.093,.102],[.12,.044,.072]]);let s=Q(e,r,[[-.065,.11,.146,.023],[-.059,.112,.15,.021],[-.047,.109,.14,.017],[.012,.105,.129,.008],[.061,.102,.125,.007],[.098,.093,.114,.01],[.127,.075,.096,.015],[.151,.043,.064,.021],[.162,.012,.029,.026],[.163,.001,.001,.027]],{steps:48,etch:6,shape:(e,t,n,r,i)=>{let a=Math.cos(t),o=Math.max(0,-a);e[1]+=(.106*Math.max(a,0)**.72-.044*o)*(1-n)**2,e[2]+=.036*o**3*(1-n)**3,e[1]+=.011*Math.exp(-Math.abs(e[0])*125)*Math.sin(Math.PI*n)}});Bf(e,i,s,1,.0026,44);let c=Q(e,r,[[-.109,.105,.19,.029],[-.104,.106,.192,.027],[-.077,.101,.172,.019],[-.032,.109,.142,.012]],{mid:Math.PI,span:1.45,steps:32,etch:4,shape:(e,t,n,r)=>{e[1]+=.061*r*r,e[2]-=.039*r*r}});Bf(e,n,c,0,.003);for(let t=-5;t<=5;t++)zf(e,i,c(2,t*.174),.0037);for(let t of[-1,1]){for(let n=0;n<8;n++)zf(e,i,s(2,t*(.13+n*.112)),.004);for(let n=0;n<3;n++)Rf(e,r,e=>{let r=e*2.67-1.27;return[t*(.005+n*.015)*(.8+.2*Math.cos(r)),.027+(.143-n*.006)*Math.cos(r),.009+.13*Math.sin(r)]},n===0?.0048:.0024,19)}Q(e,n,[[-.047,.108,.132,-.004],[.031,.106,.136,-.002],[.049,.104,.125]],{span:1.59});let l=Q(e,r,[[-.131,.068,.08,-.023],[-.116,.089,.098,-.021],[-.086,.104,.124,-.009],[-.037,.11,.147,-.006],[-.011,.111,.146,-.005],[.006,.109,.143,-.005]],{span:1.74,steps:40,shape:(e,t,n,r,i)=>{let a=Math.exp(-Math.abs(t)*3.2);e[2]-=.03*a*Math.sin(n*2.34),e[1]+=.052*r*r*(1-n)-.024*a*n+.005*n*Math.abs(r)}});Bf(e,i,l,5,.003),Bf(e,n,l,0,.003),Bf(e,o,Q(e,r,[[.03,.116,.152,-.004],[.036,.116,.154,-.003],[.062,.109,.137],[.096,.094,.116,.005]],{steps:40,span:1.97,shape:(e,t,n,r)=>{e[1]-=.024*Math.exp(-Math.abs(t)*3.3)*(1-n),e[2]-=.016*Math.exp(-Math.abs(t)*4)*(1-n)}}),0,.0025);for(let t of[-1,1]){for(let r=0;r<7;r++){let i=t*(.096+r*.082);Z(e,n,l(3,i),l(4,i),.0028,.0036,6),zf(e,n,l(2,i),.0031)}for(let n=0;n<2;n++)Z(e,n?i:r,[t*(.098+n*.016),.043,.008],[t*(.115+n*.006),.043,.008],n?.012:.024)}}function Uf(e,t,n){let{mail:r,steel:i,iron:a,trim:o,leather:s,burnish:c,cloth:l}=n;Bf(t,s,Q(t,r,[[-.254,.237,.173],[-.217,.225,.17],[-.092,.192,.15],[.021,.172,.129],[.15,.147,.118]],{steps:68,shape:(e,t,n)=>{e[1]+=(.029*Math.cos(t*3)+.012*Math.sin(t*11)+.009*Math.sin(t*16))*(1-n),e[2]+=.011*Math.sin(17*t+n)}}),0,.006,62),Q(e,r,[[-.064,.169,.128],[.11,.152,.126],[.32,.208,.139],[.47,.218,.142],[.542,.178,.122],[.59,.092,.093],[.69,.081,.083]]);let u=Q(e,i,[[.039,.158,.134],[.067,.16,.135],[.145,.151,.128],[.21,.159,.14],[.297,.187,.163,-.012],[.345,.204,.17,-.01],[.408,.213,.169,-.009],[.461,.207,.15],[.51,.192,.134],[.554,.134,.114],[.569,.103,.098]],{steps:64,etch:4,shape:(e,t,n)=>{let r=Math.sin(n*Math.PI),i=Math.exp(-Math.abs(t)*7);e[2]-=r*(.036*i+.005*Math.sin(22*t*(1.34-n*.5))*Math.cos(t)),e[1]-=.026*i*(1-n),e[0]-=.029*Math.sin(t)**9*Math.max(0,n-.48)*2}});for(let t=0;t<3;t++){let n=.173-.006*t,r=Q(e,i,[[.053+t*.05,n,.144],[.061+t*.05,n+.001,.145],[.113+t*.05,n-.014,.125]],{steps:36,shape:(e,n,r)=>{e[1]+=.079*Math.max(0,Math.cos(n))**4*(t+1)/3,e[2]-=.035*Math.cos(n)**5}});Bf(e,t===2?o:a,r,0,.003)}for(let t of[-1,1]){for(let n of[0,1,2])Rf(e,n===0?o:i,e=>{let r=e*5+3,i=Math.floor(r),a=t*(.038+.021*n)*(.46+e),o=u(i,a),s=u(i+1,a);return o.map((e,t)=>e+(s[t]-e)*(r-i))},.0027,12);for(let n=0;n<6;n++)zf(e,o,u(8,t*(.034+n*.031)));Vf(e,o,e=>[t*(.152-.149*e),.514-.127*Math.sin(e*1.53),-.109-.096*Math.sin(e*1.4)],16,.006)}for(let t=0;t<3;t++){let n=Q(e,t===0?i:l,[[.484+t*.033,.181-t*.016,.145-t*.006],[.51+t*.033,.186-t*.017,.155-t*.006],[.59+t*.024,.096,.099]],{shape:(e,n,r)=>{e[1]-=(.061*Math.cos(n)**3+.017*Math.sin(n*3+t*1.86))*(1-r),e[2]+=.007*Math.sin(11*n+t)}});t||Bf(e,o,n,0,.003)}Bf(e,s,Q(e,l,[[.471,.211,.177],[.488,.218,.181],[.514,.204,.176],[.533,.19,.174],[.567,.159,.159],[.596,.131,.144],[.602,.11,.118]],{steps:56,shape:(e,t,n)=>{let r=Math.cos(7*t+n*3)*.007+Math.sin(13*t-n*3)*.005;e[1]+=(.036*Math.sin(t-.42)-.041*Math.cos(2*t)+r)*(1-n),e[2]+=.006*Math.sin(5*t+12*n)-.017*Math.cos(t)}}),0,.005,48);for(let t=0;t<3;t++){let n=.51+t*.027,r=Q(e,l,[[n-.023,.216-t*.012,.194-t*.01],[n-.014,.218-t*.012,.196-t*.01],[n+.036,.175-t*.009,.158-t*.009]],{steps:56,shape:(e,n,r)=>{e[1]+=.027*Math.sin(n*2+t*1.24)-.047*Math.cos(n)**4+.013*Math.sin(n*4+.3*t),e[2]+=.009*Math.cos(n*7+r+t)}});Bf(e,t===0?s:l,r,1,.003,42)}for(let t of[-1,1])for(let[n,r,i]of[[.024,.136,a],[.019,.145,o],[.009,.15,c]])Z(e,i,[t*.139,.489,r],[t*.139,.489,r+.009],n,n*.87,12);Vf(e,o,e=>[(e-.5)*.278,.489-.083*Math.sin(e*Math.PI),.152+.041*Math.sin(e*Math.PI)],23,.0056);for(let e=0;e<2;e++){let n=-.029+e*.062,r=Q(t,s,[[n-.032,.203,.182],[n-.028,.207,.186],[n+.019,.206,.184],[n+.021,.202,.174]],{steps:36,shape:(t,n,r)=>{t[1]+=(e?.016:-.025)*Math.sin(n-.16)}});for(let n of[1,2])Bf(t,e?a:o,r,n,.0019);for(let e=0;e<21;e++)zf(t,c,r(1,2*e/21-1),.0044)}let d=kf(t,o,.032,.029,-.191,.035,.006);d.scale.x=1.21,Z(t,o,[.005,.031,-.192],[.073,.033,-.195],.003);for(let e of[-1,1]){let n=Y(t,e*.176,-.078,e*.044);n.rotation.y=-e*1.33,n.rotation.z=e*.13,Q(n,s,[[-.069,.025,.018],[-.062,.059,.035],[-.043,.064,.041],[.037,.063,.033],[.065,.049,.019],[.069,.02,.006]]),Bf(n,o,Q(n,s,[[.008,.063,.045],[.043,.065,.042],[.069,.052,.027]],{span:1.72,shape:(e,t,n)=>{e[1]-=.028*Math.cos(t)**3*(1-n)}}),0,.0019),zf(n,c,[0,.003,-.046],.008)}}var Wf=Object.freeze({thigh:.45,shin:.443,sole:.085,hip:.099,shoulder:.218,upperArm:.318,forearm:.266});function Gf(e,t,{iron:n,leather:r,steel:i,trim:a}){Q(e,r,[[-.116,.02,.034],[-.1,.037,.054],[-.048,.039,.052],[0,.034,.036],[.017,.032,.036]]),Bf(e,a,Q(e,i,[[-.047,.048,.053],[-.029,.044,.047],[.012,.045,.044],[.057,.059,.059]],{shape:(e,n,r)=>{e[1]+=.014*t*Math.sin(n)*(2*r-1)}}),3,.0024);for(let a=0;a<4;a++){let o=(a-1.5)*.024,s=-.093+.009*Math.abs(a-1.4),c=[[t*.022,-.033,o],[t*.039,s+.018,o],[t*.021,s-.02,o],[-t*.01,s-.026,o],[-t*.034,s-.009,o]];for(let t=0;t<4;t++)Z(e,t===3?r:i,c[t],c[t+1],.014,.012,7),zf(e,t===0?n:i,c[t+1],t===0?.017:.013)}Z(e,n,[-t*.021,-.034,-.035],[-t*.039,-.067,-.058],.02,.017),Z(e,i,[-t*.039,-.067,-.058],[-t*.045,-.093,-.031],.017,.015)}function Kf(e,{iron:t,leather:n,steel:r,trim:i}){Bf(e,t,Q(e,n,[[-.085,.058,.149,-.074],[-.082,.064,.152,-.074],[-.065,.064,.155,-.074],[-.052,.063,.154,-.074],[-.032,.061,.136,-.062],[.018,.056,.078,-.006],[.067,.05,.064]],{shape:(e,t,n)=>{e[0]*=.87+.13*Math.cos(2*t+Math.PI),e[1]+=.012*Math.max(0,Math.cos(t))**6}}),2,.003);for(let n=0;n<6;n++){let a=-.061-n*.026,o=.012-n*.011,s=Q(e,r,[[o-.017,.064,.045,a],[o+.008,.061,.047,a],[o+.024,.051,.037,a+.012],[o+.033,.026,.023,a+.014]],{span:1.72,steps:16,shape:(e,t,r)=>{e[1]-=.028*Math.sin(t)**2,e[0]*=1-.025*n,e[1]=Math.max(-.066,e[1])}});Bf(e,n===0?i:t,s,0,.0021,13)}}function qf(e,t,n,r){let{steel:i,trim:a,leather:o,iron:s,mail:c,burnish:l}=r,{hip:u,shoulder:d,forearm:f,upperArm:p}=Wf,m=Y(t,n*u,0,0),h=Y(m,0,-Wf.thigh,0),g=Y(h,0,-Wf.shin,0),_=Y(e,n*d,.504,0),v=Y(_,0,-p,0),y=Y(v,0,-f,0),b=Y(e,n*d,.504,0),x=n*Math.PI/2;Q(m,c,[[-.478,.065,.071],[-.37,.078,.08],[-.315,.083,.088],[-.228,.086,.097],[-.115,.105,.113],[.009,.099,.105]]),Q(m,i,[[-.424,.072,.089],[-.375,.079,.094],[-.25,.095,.118],[-.128,.112,.132]],{mid:.24*n,span:2.09});for(let e=0;e<4;e++){let t=-.062-e*.048,r=.125-e*.004,o=Q(m,i,[[t-.067,r,.154,0,.014*n],[t-.058,r+.002,.155,0,.014*n],[t+.007,r-.006,.141,0,.014*n]],{mid:n*.91,span:1.54,shape:(e,t,r,i)=>{e[1]+=.061*i*i-.02*Math.sin(t)*n,e[2]-=.004*Math.sin(19*t)}});Bf(m,e===3?a:s,o,0,.003);for(let e of[-.88,.74])zf(m,l,o(1,e))}Q(h,c,[[-.144,.068,.079],[-.02,.074,.072],[.076,.067,.076]]);let S=Q(h,i,[[-.445,.053,.065],[-.421,.055,.069],[-.362,.048,.055],[-.31,.052,.066,.006],[-.241,.064,.084,.014],[-.182,.074,.088,.015],[-.125,.075,.085,.011],[-.068,.065,.078],[-.034,.068,.082]],{steps:32,etch:3,shape:(e,t,r)=>{e[2]-=.016*Math.exp(-6*Math.abs(t)),e[0]+=n*.006*Math.sin(r*3)}});for(let e of[1,5,7])Bf(h,e===5?o:s,S,e,e===5?.006:.003);for(let e of[2,6]){let t=Q(h,o,[[-.017,.002,.002],[.001,.002,.002],[.006,.002,.002]],{shape:(t,n,r,i)=>{let a=S(e,i);t[0]+=a[0]+.004*Math.sin(n),t[1]+=a[1]+.012*Math.sin(n),t[2]+=a[2]-.006*Math.cos(n)}});Bf(h,a,t,1,.0018),zf(h,l,t(1,.67*n),.0054)}let C=Q(h,i,[[-.113,.069,.092],[-.067,.077,.103],[-.035,.083,.117],[-.005,.083,.126],[.041,.076,.117],[.064,.081,.103],[.092,.07,.09]],{span:1.92,shape:(e,t,n,r)=>{e[1]*=1-.54*r*r,e[2]-=.013*Math.max(0,Math.cos(t))**9}});for(let e of[0,2,5,6])Bf(h,e===0?a:i,C,e,.003);zf(h,a,[n*.084,-.003,-.017],.011),Q(h,i,[[-.056,.022,.031,.012,n*.074],[-.017,.034,.077,.022,n*.078],[.03,.027,.059,.021,n*.082],[.069,.007,.008,.067,n*.08]],{steps:16}),Kf(g,r),Q(_,c,[[-.351,.052,.056],[-.25,.066,.065],[-.163,.076,.079],[-.084,.075,.074],[.012,.079,.083],[.058,.034,.048]]),Q(_,i,[[-.293,.061,.069],[-.234,.074,.076],[-.146,.079,.086],[-.109,.074,.076]],{span:2.2,mid:x});let w=n<0?1.09:.94,T=Q(b,i,[[-.057,.128,.148,0,.007*n],[-.049,.13,.149,0,.007*n],[-.027,.129,.144,0,.005*n],[.009,.124,.136],[.051,.11,.119,0,-.009*n],[.077,.086,.102,0,-.019*n],[.098,.057,.068,0,-.031*n],[.107,.026,.043,0,-.038*n],[.111,.001,.001,0,-.04*n]],{steps:48,etch:6,shape:(e,t,r)=>{let i=Math.sin(t)*n,a=Math.sin(11*t+r*.85)*.0036*Math.sin(Math.PI*r);e[0]=e[0]*w+Math.sin(t)*a,e[2]=e[2]*w-Math.cos(t)*a,e[1]=e[1]*w+(.044*i-.023*Math.cos(2*t))*(1-r)**2+.011*Math.cos(9*t)*Math.sin(Math.PI*r)**2}});Bf(b,a,T,1,.0036,42);for(let e=0;e<13;e++)zf(b,l,T(2,n*(.036+e*.076)),.0048);for(let e=0;e<3;e++){let t=(.115-e*.011)*w,r=-.052-e*.046,o=Q(_,i,[[r-.059,t,t*1.15],[r-.052,t+.002,t*1.16],[r-.028,t-.002,t*1.144],[r+.029,t-.015,t]],{span:2.06,mid:x,shape:(e,t,r,i)=>{e[0]+=.013*n,e[1]+=.029*i*i-.014*Math.cos(i*5)*(1-r)}});Bf(_,e===2?a:s,o,0,.0031);for(let e of[-.76,0,.76])zf(_,l,o(1,e),.0045)}for(let e=0;e<4;e++)Rf(b,e===1?a:i,t=>{let r=t*5.96+1,i=Math.floor(r),a=(.22+e*.175)*n,o=T(i,a),s=T(i+1,a);return o.map((e,t)=>e+(s[t]-e)*(r-i))},.0031,9);Q(v,c,[[-.123,.056,.064],[0,.058,.062],[.072,.057,.057]]),Bf(v,a,Q(v,i,[[-.091,.064,.08],[-.052,.079,.089],[-.014,.081,.107,.01],[.019,.072,.095],[.06,.061,.073]],{mid:n*2.31,span:1.78,shape:(e,t,r,i)=>{e[1]*=1-.4*i*i,e[0]+=.021*n*Math.sin(r*Math.PI)}}),2,.0036),zf(v,l,[n*.103,-.015,.012],.009);let E=Q(v,i,[[-.262,.039,.043],[-.239,.042,.045],[-.202,.046,.048],[-.147,.057,.056],[-.091,.066,.07],[-.063,.067,.07],[-.048,.06,.069]],{shape:(e,t)=>{e[0]+=.008*n*Math.sin(t)**8}});for(let e of[1,4,5])Bf(v,e===5?a:o,E,e,e===5?.002:.005);return Gf(y,n,r),{s:n,thigh:m,shin:h,ankle:g,arm:_,cap:b,elbow:v,hand:y}}function Jf(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=((n/J+(t===1?0:.5))%1+1)%1,_=.49-.143*m-.117*o,v=J/(f*i),y=v*_*.5,b=P((g-_)/(1-_),0,1),x=h.boot(b),S=a*(g<_?y-v*g:-y+2*y*x[2]+.27*v*(x[2]-b)),C=Math.sin(r),w=.152+.055*p+.026*(1-a)+.034*s+.041*c+.063*l,T=.133+.038*s+.062*c+.116*l;e.x=t*w+S*C*(.69+.31*p),e.x=t*Math.max(.066,e.x*t),e.z=t*T*(1-a)-S*Math.cos(r);let E=a*(1-.55*p);e.pitch=x[1]*.68*E,e.y=Wf.sole+Math.max(x[0]*.92*E,-.209*Math.sin(e.pitch),.07*Math.sin(e.pitch)),t===1?(e.z+=.135*c-.163*d,e.y+=.099*u,e.pitch-=.28*u):(e.z-=.038*c+.115*d,e.y+=.077*d*(1-l))}function Yf(e=Wf){let t=new W,n=new Vn,r=new W(0,1,0),{thigh:i,shin:a,hip:o}=e;function s(e,n,i){return t.set(i.x-e.position.x,0,i.z-e.position.z).applyAxisAngle(r,-e.rotation.y).sub(c.set(n*o,0,0))}let c=new W;function l(e,n,r){return s(e,n,r),r.y+Math.sqrt(Math.max(.25,(i+a-.001)**2-t.x**2-t.z**2))}function u(e,{s:r,thigh:o,shin:c,ankle:l},u,d,f){s(e,r,u);let p=d-u.y,m=Math.atan2(t.x,p),h=P(Math.hypot(p,t.x,t.z),.35,i+a),g=Math.acos(P((h*h-i*i-a*a)/(2*i*a),-1,1)),_=Math.atan2(-t.z,Math.hypot(p,t.x)),v=Math.atan2(a*Math.sin(g),i+a*Math.cos(g));o.rotation.set(_+v+f*.23,0,m,`ZXY`),c.rotation.x=-g,n.copy(e.quaternion).multiply(o.quaternion).multiply(c.quaternion).invert(),l.rotation.set(u.pitch,-r*.129,0),l.quaternion.premultiply(n),f&&l.quaternion.slerp(n.identity(),f)}return{limit:l,solve:u}}var Xf={walk:{body:[[-11,-2,130,-50,-15,15,-26,7,-301,-290,-67,153,563,-86],[-7,-7,132,-46,-9,9,-32,13,-312,-311,-68,127,548,-74],[-3,-11,129,-44,3,2,-35,19,-309,-332,-71,91,503,-62],[-1,-12,114,-15,15,-3,-41,26,-301,-336,-68,62,417,-39],[2,-11,102,2,23,-4,-44,32,-280,-330,-64,43,297,-15],[6,-8,103,12,22,1,-40,45,-242,-313,-64,39,158,1],[9,-3,102,28,15,10,-34,59,-193,-287,-65,50,10,11],[11,1,88,35,7,20,-25,64,-137,-253,-64,58,-125,14],[13,4,57,38,0,23,-14,60,-73,-218,-59,49,-222,12],[14,5,23,38,-5,23,0,51,-11,-167,-47,22,-274,6],[14,3,-9,36,-11,20,10,41,42,-82,-26,-24,-282,1],[14,2,-32,39,-17,17,15,34,100,4,-2,-70,-273,4],[13,3,-56,40,-23,14,20,27,159,93,23,-111,-261,9],[11,4,-71,45,-28,10,22,24,209,191,48,-144,-254,21],[10,3,-87,48,-31,2,22,24,257,274,72,-168,-254,38],[8,1,-107,48,-32,-7,21,24,301,334,87,-181,-263,54],[6,-3,-121,53,-28,-13,22,20,329,378,96,-181,-284,66],[4,-6,-131,44,-19,-17,23,10,334,411,100,-169,-317,71],[2,-8,-131,39,-3,-19,23,-7,313,426,99,-155,-341,76],[1,-8,-115,33,13,-14,28,-25,270,421,85,-130,-359,69],[0,-6,-100,17,25,-5,33,-39,214,400,69,-97,-360,55],[-3,-2,-97,0,30,-5,35,-47,174,349,53,-68,-323,46],[-6,3,-98,-28,28,-18,28,-49,144,279,41,-42,-252,42],[-8,7,-87,-47,23,-25,26,-52,116,197,27,-14,-167,28],[-10,10,-68,-46,19,-27,17,-54,76,114,18,17,-75,16],[-12,11,-39,-40,15,-23,9,-60,26,41,9,50,23,-1],[-13,8,-7,-43,10,-15,2,-63,-27,-26,1,80,132,-19],[-13,5,25,-42,5,-10,-5,-61,-79,-90,-9,107,237,-38],[-13,5,53,-49,-1,0,-11,-53,-130,-150,-20,130,337,-56],[-13,5,79,-50,-8,9,-14,-38,-176,-206,-33,151,425,-72],[-13,4,102,-46,-12,13,-17,-24,-223,-247,-46,161,496,-85],[-13,3,119,-48,-14,15,-20,-9,-269,-272,-59,163,541,-91],[-11,-2,130,-50,-15,15,-26,7,-301,-290,-67,153,563,-86]],foot:[[0,0,0],[11,-103,5],[24,-233,13],[41,-401,26],[60,-624,49],[80,-897,82],[101,-1143,124],[120,-1240,170],[134,-1179,221],[140,-1078,276],[137,-983,336],[125,-896,398],[104,-800,464],[79,-684,534],[53,-544,608],[28,-413,687],[10,-275,767],[0,-131,842],[0,-24,909],[1,17,962],[0,0,1e3]]},jog:{body:[[2,9,103,-59,32,-33,-21,-14,-375,-110,-99,152,139,-56],[1,-3,86,-51,24,-26,-28,-10,-266,-88,-91,76,88,-44],[1,-18,62,-25,14,-20,-34,-5,-130,-56,-73,-2,26,-37],[0,-34,22,14,-1,-18,-41,-1,47,-15,-38,-74,-54,-32],[-2,-48,-34,60,-22,-22,-46,15,258,25,-2,-153,-135,-28],[-4,-56,-88,83,-36,-25,-41,24,458,69,14,-247,-197,-31],[-5,-56,-123,82,-42,-23,-33,20,612,124,16,-343,-239,-31],[-7,-49,-137,72,-40,-7,-28,14,714,187,20,-424,-268,-29],[-7,-35,-132,59,-34,17,-22,10,764,251,24,-488,-285,-22],[-7,-17,-116,49,-24,41,-19,5,759,313,33,-535,-289,-3],[-7,3,-99,45,-13,62,-19,0,713,360,41,-558,-285,28],[-7,22,-90,45,-4,79,-20,-2,642,377,49,-564,-273,68],[-6,36,-92,49,8,87,-19,-11,560,374,57,-555,-252,113],[-6,41,-98,56,20,88,-19,-25,470,352,69,-527,-228,156],[-5,41,-102,69,26,88,-14,-29,373,307,75,-472,-203,188],[-5,32,-96,79,24,88,-2,-23,274,247,67,-390,-173,201],[-4,17,-77,70,16,83,14,-16,175,171,53,-285,-132,197],[-2,-3,-48,32,3,73,30,-4,75,84,44,-151,-78,170],[0,-22,-11,-14,-19,68,44,21,-22,-16,33,22,-19,115],[2,-37,21,-54,-40,69,52,41,-120,-122,19,217,34,46],[4,-44,40,-67,-51,61,58,49,-217,-210,11,384,87,-13],[6,-41,59,-61,-51,34,58,47,-302,-269,18,496,151,-53],[7,-31,74,-46,-42,-5,53,37,-379,-299,30,557,214,-80],[8,-14,81,-36,-26,-47,43,24,-451,-309,40,577,260,-96],[7,5,83,-32,-7,-81,29,8,-515,-303,40,566,285,-102],[7,25,83,-32,13,-102,17,-8,-571,-287,22,534,293,-99],[7,42,88,-36,32,-108,11,-25,-614,-264,-13,495,291,-99],[6,53,97,-55,46,-105,9,-37,-639,-235,-52,453,285,-103],[5,57,104,-73,53,-100,7,-39,-638,-203,-81,401,275,-103],[4,54,111,-80,54,-90,1,-31,-614,-175,-102,341,259,-90],[4,44,114,-75,48,-73,-7,-20,-563,-151,-115,280,232,-73],[3,27,113,-69,41,-53,-15,-15,-482,-130,-112,217,191,-59],[2,9,103,-59,32,-33,-21,-14,-375,-110,-99,152,139,-56]],foot:[[0,0,0],[33,-298,20],[68,-534,44],[106,-653,68],[142,-745,97],[173,-822,136],[200,-818,184],[225,-775,241],[248,-747,308],[261,-764,380],[260,-813,451],[242,-811,521],[211,-659,592],[175,-447,664],[137,-220,737],[102,-10,809],[74,162,876],[56,261,928],[39,271,964],[17,189,986],[0,0,1e3]]},sprint:{body:[[-5,8,-44,-52,38,-159,-38,-39,-243,-69,-53,189,-1,-9],[-4,-7,-60,-32,39,-156,-45,-58,-179,-41,-34,125,-46,-2],[-2,-26,-74,-10,31,-156,-46,-59,-88,-2,-15,64,-86,4],[0,-43,-78,22,13,-143,-44,-36,36,32,-7,5,-115,10],[2,-54,-76,59,-12,-118,-41,1,163,61,-4,-52,-132,17],[3,-59,-65,74,-32,-79,-39,23,262,94,-5,-108,-138,19],[2,-55,-61,72,-37,-30,-40,17,318,135,-4,-168,-131,19],[1,-43,-64,74,-32,24,-38,6,339,181,-1,-228,-116,12],[-1,-25,-58,76,-22,76,-33,-10,331,222,3,-291,-99,4],[-3,-6,-32,73,-16,115,-28,-7,316,246,15,-348,-84,10],[-3,12,-10,73,-10,142,-23,4,297,253,32,-400,-67,27],[-3,26,3,79,-6,161,-16,16,276,246,50,-439,-47,45],[-2,38,16,84,-7,174,-10,28,253,228,67,-456,-23,60],[-1,44,17,92,-6,185,-3,28,222,194,76,-451,-3,67],[1,44,19,97,-4,194,7,21,186,141,73,-421,6,61],[2,38,35,87,-1,197,18,8,143,69,64,-366,4,49],[2,26,52,61,6,193,28,-15,95,-12,51,-293,-1,30],[3,10,65,33,8,180,36,-26,54,-87,40,-200,0,14],[3,-6,71,8,-1,158,41,-8,23,-142,29,-83,8,0],[1,-21,76,-30,-15,134,46,15,-12,-176,12,48,17,-14],[0,-30,71,-64,-26,108,49,32,-53,-193,-6,175,25,-25],[-1,-32,53,-70,-29,70,49,32,-95,-194,-18,276,34,-29],[-1,-27,44,-71,-28,18,50,29,-129,-184,-22,344,46,-32],[1,-16,46,-79,-22,-36,48,25,-162,-169,-21,378,62,-33],[2,-2,50,-82,-10,-87,41,16,-203,-151,-18,386,91,-36],[4,13,43,-74,4,-127,32,10,-246,-135,-18,382,121,-41],[3,24,22,-71,17,-155,22,-2,-289,-116,-22,372,134,-44],[1,33,11,-82,26,-173,13,-11,-323,-96,-30,363,138,-44],[0,39,1,-93,32,-180,6,-12,-341,-84,-44,348,136,-44],[-1,39,-12,-100,34,-180,-1,-10,-341,-81,-60,321,123,-41],[-2,33,-27,-86,33,-178,-12,-6,-323,-85,-67,285,95,-33],[-4,22,-36,-68,34,-172,-26,-13,-288,-84,-61,243,48,-20],[-5,8,-44,-52,38,-159,-38,-39,-243,-69,-53,189,-1,-9]],foot:[[0,0,0],[35,-297,17],[73,-612,39],[121,-715,63],[175,-660,89],[229,-598,122],[278,-465,166],[321,-355,217],[352,-296,275],[361,-292,340],[349,-391,407],[321,-602,471],[277,-872,537],[224,-903,605],[168,-641,678],[117,-377,756],[78,-137,833],[55,43,903],[38,164,954],[19,109,985],[0,0,1e3]]},roll:[[799,-305,-13,0,952,-91,-44,-75,992,510,23,-52,858,-1606,-67,3,18,998,1595,611,-101,-72,782,-1155,-79,-10,103,991,1025],[764,-349,-32,24,936,-97,-23,-93,991,673,15,-88,734,-1699,-17,21,25,999,1526,630,-85,-102,765,-1311,43,14,103,994,991],[739,-402,-48,27,914,-99,-7,-91,991,787,-13,-112,607,-1571,59,27,22,998,1500,646,-72,-106,753,-1416,172,43,108,978,966],[724,-459,-61,16,886,-98,5,-77,992,846,-49,-136,513,-1341,154,15,7,988,1528,655,-72,-93,747,-1464,282,64,127,949,1009],[712,-508,-96,-6,856,-103,23,-49,993,869,-56,-170,462,-1245,258,2,-12,966,1578,659,-58,-66,747,-1485,385,82,162,905,1062],[709,-555,-155,-27,817,-108,39,-18,993,878,-28,-192,438,-1362,354,7,-34,935,1623,655,-27,-30,755,-1425,492,110,195,841,1040],[730,-615,-199,-35,762,-102,51,-8,993,885,-1,-197,423,-1439,440,16,-66,895,1645,643,-21,-9,766,-1205,588,130,215,769,981],[770,-687,-217,-37,692,-86,69,-22,994,880,5,-188,436,-1367,523,20,-112,844,1615,621,-46,-5,782,-879,660,136,236,701,921],[815,-751,-203,-43,626,-67,77,-49,994,870,-13,-165,464,-1186,599,25,-173,781,1523,612,-80,5,787,-742,705,140,263,643,874],[867,-804,-189,-56,561,-56,84,-65,993,852,-18,-145,503,-924,666,42,-239,706,1394,624,-84,32,776,-889,747,150,292,579,811],[915,-854,-149,-72,494,-43,84,-95,991,829,-31,-125,544,-611,721,61,-285,629,1259,627,-116,41,769,-1120,784,152,307,518,742],[942,-891,-124,-80,430,-31,105,-111,988,819,-17,-97,566,-511,756,70,-307,574,1125,613,-144,38,776,-1311,804,146,302,491,706],[936,-920,-114,-90,365,-14,122,-115,986,830,-9,-75,553,-749,754,71,-334,561,1101,589,-177,43,787,-1403,800,143,288,506,745],[901,-940,-123,-97,302,-7,131,-114,985,829,0,-67,555,-1050,682,82,-371,625,1368,564,-209,63,796,-1436,761,134,266,576,941],[848,-957,-138,-90,240,-20,143,-134,980,811,15,-68,581,-1282,580,98,-403,702,1682,551,-245,89,793,-1469,713,137,269,633,1168],[796,-969,-157,-71,179,-45,150,-164,974,793,34,-73,605,-1459,457,97,-457,756,1920,564,-278,129,767,-1566,682,155,297,650,1250],[745,-976,-178,-47,116,-72,157,-193,966,786,60,-78,611,-1614,323,55,-509,796,2093,600,-303,184,717,-1697,666,174,329,647,1247],[686,-980,-193,-13,38,-96,183,-227,952,789,93,-93,601,-1745,230,-24,-454,860,2196,646,-319,227,655,-1776,659,193,372,624,1192],[615,-974,-219,21,-60,-120,197,-229,946,797,144,-105,578,-1835,216,-86,-331,915,2158,707,-315,249,582,-1787,658,206,421,590,1151],[534,-952,-243,56,-176,-154,158,-216,951,810,208,-122,535,-1898,250,-43,-239,937,2079,769,-295,227,520,-1765,664,216,469,541,1152],[455,-905,-254,101,-324,-177,110,-167,964,833,285,-153,448,-1962,318,67,-256,910,2031,844,-258,153,444,-1788,681,185,514,487,1203],[373,-838,-285,124,-448,-182,41,-98,978,842,343,-143,390,-2013,374,149,-336,851,1938,903,-223,100,353,-1888,667,91,549,496,1265],[272,-761,-303,112,-562,-162,-40,-84,982,856,332,-95,385,-2003,403,205,-400,797,1833,924,-236,51,298,-1971,627,15,535,566,1267],[177,-558,-552,246,-569,-54,-225,243,942,709,487,173,479,-1934,386,216,-464,768,1749,968,-17,192,160,-2050,503,-26,439,744,1347],[163,-500,-560,310,-583,-43,-275,278,919,618,465,232,590,-1973,383,206,-418,797,1690,941,-73,281,171,-2254,361,-35,367,857,1279],[176,-569,-368,290,-675,-160,-196,90,963,611,366,29,701,-1989,434,168,-349,813,1528,823,-267,232,443,-2273,297,-44,314,901,1091],[157,-549,-133,263,-782,-216,-58,-54,973,627,292,-212,690,-1963,453,123,-354,809,1320,695,-275,4,664,-2092,215,-43,259,941,1052],[137,-448,-24,229,-864,-199,-18,-128,971,683,202,-315,628,-1945,431,99,-382,811,1266,659,-290,-139,679,-2005,162,-40,237,957,1017],[136,-321,20,251,-913,-180,-3,-114,977,724,175,-334,578,-1949,433,74,-414,797,1304,669,-323,-187,642,-2050,148,-55,238,958,1010],[139,-190,39,270,-943,-164,-2,-78,983,781,177,-325,503,-1986,468,36,-460,754,1303,697,-362,-202,585,-2146,110,-87,225,964,1157],[145,-58,53,288,-954,-141,-20,-12,990,831,215,-296,418,-2024,505,-3,-523,686,1231,734,-383,-223,515,-2243,108,-88,185,973,1147],[153,66,79,288,-952,-117,-41,44,991,868,253,-266,335,-2062,541,-47,-577,610,1093,751,-393,-282,449,-2301,123,-64,153,978,1027],[164,170,105,241,-950,-105,-56,41,992,896,244,-256,268,-2087,572,-83,-586,568,941,752,-369,-358,411,-2308,156,-32,143,977,873],[185,244,119,178,-946,-116,-64,14,991,915,217,-270,208,-2138,604,-115,-540,575,796,748,-349,-398,400,-2317,206,-14,132,970,681],[219,299,113,158,-934,-123,-66,13,990,926,234,-247,162,-2228,626,-159,-452,616,655,750,-379,-376,391,-2369,247,-35,125,960,473],[256,350,86,150,-920,-127,-67,-8,990,939,251,-190,136,-2287,638,-172,-326,677,501,746,-441,-329,374,-2414,267,-64,142,951,340],[296,403,50,149,-902,-129,-84,-37,987,952,250,-126,126,-2294,647,-117,-152,738,404,750,-486,-280,352,-2430,282,-66,169,942,279],[336,458,32,157,-875,-124,-84,-55,987,957,249,-74,125,-2278,637,-101,-60,761,507,770,-484,-255,329,-2420,300,-77,192,931,235],[376,507,33,166,-845,-118,-58,-60,989,960,243,-41,135,-2244,646,-141,-48,748,534,806,-445,-245,305,-2396,331,-125,199,914,188],[416,545,48,164,-821,-121,-38,-62,990,961,227,-30,153,-2205,661,-159,-39,733,514,840,-386,-243,293,-2360,380,-167,184,891,164],[456,578,80,151,-798,-125,-36,-57,990,960,218,-43,172,-2156,668,-149,-65,726,514,870,-304,-255,293,-2318,442,-164,152,869,174],[493,605,119,129,-777,-117,-45,-53,991,956,216,-70,185,-2103,667,-118,-109,728,501,896,-211,-263,289,-2306,506,-105,139,845,190],[526,616,146,107,-766,-111,-61,-49,991,950,209,-92,212,-2037,665,-78,-136,730,447,920,-141,-235,279,-2332,540,29,184,821,271],[557,617,155,88,-767,-107,-70,-48,991,944,194,-104,247,-1960,675,-40,-126,726,360,940,-120,-170,269,-2323,561,100,189,799,393],[586,615,149,63,-772,-103,-69,-67,990,937,170,-112,283,-1877,678,-8,-112,726,323,950,-127,-92,271,-2198,575,113,168,793,504],[614,612,148,44,-776,-89,-40,-83,992,926,154,-123,321,-1786,657,-22,-133,742,398,946,-111,-30,303,-1960,561,103,167,804,597],[641,597,144,33,-789,-76,-9,-89,993,907,137,-135,375,-1697,608,-59,-169,774,530,923,-83,13,376,-1721,524,80,165,831,626],[664,568,134,22,-812,-65,15,-96,993,879,117,-146,439,-1620,538,-76,-172,822,683,883,-67,26,463,-1598,467,41,145,871,634],[690,530,121,14,-839,-59,34,-101,993,839,101,-151,513,-1533,457,-77,-148,873,841,842,-63,23,535,-1533,396,-8,119,911,656],[721,486,99,8,-868,-52,36,-112,992,788,83,-145,592,-1420,368,-67,-116,920,952,787,-69,25,613,-1448,319,-56,93,942,664],[759,441,74,1,-894,-44,29,-125,991,724,60,-137,673,-1276,274,-54,-89,956,1029,715,-77,28,694,-1321,249,-100,71,961,649],[798,396,56,-2,-917,-35,22,-128,991,645,32,-131,752,-1113,181,-46,-72,980,1089,634,-73,32,769,-1172,190,-124,59,972,626],[832,350,53,-4,-935,-28,24,-124,992,557,8,-130,820,-955,93,-45,-62,993,1144,547,-56,32,835,-1014,137,-123,57,981,618],[858,305,58,-7,-950,-25,32,-117,992,464,-15,-130,876,-811,14,-48,-54,997,1185,459,-39,31,887,-868,93,-102,59,989,621],[875,260,65,-8,-963,-25,40,-109,993,371,-34,-129,919,-690,-57,-53,-46,996,1213,371,-30,32,927,-743,56,-63,63,994,634],[884,218,70,-12,-973,-24,44,-104,993,294,-48,-127,946,-609,-117,-58,-37,991,1239,295,-28,33,955,-647,28,-17,65,997,657],[887,186,71,-18,-980,-20,42,-103,994,237,-55,-129,961,-564,-161,-61,-33,984,1265,234,-30,30,971,-581,15,14,61,998,689]],cut:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,45,-29,-1,41,-9,-7,-3,26,-14,-5,-21,-4],[-1,0,86,-23,-1,85,-20,-14,-10,34,-20,-7,-44,-8],[-3,0,139,-23,-5,141,-22,-28,-23,35,-25,-9,-66,-15],[-3,-1,209,-19,-12,216,-32,-43,-36,20,-20,-13,-80,-22],[-4,-1,305,3,-22,306,-40,-54,-50,16,-23,-18,-77,-37],[-4,-2,411,14,-33,419,-57,-68,-59,-5,-13,-20,-92,-29],[-2,-3,540,23,-52,556,-72,-78,-62,-19,-10,-25,-87,-31],[1,-5,684,37,-78,723,-78,-85,-57,-32,-6,-29,-79,-35],[6,-7,839,59,-105,905,-69,-92,-48,-46,-19,-25,-87,-44],[12,-9,998,63,-131,1101,-71,-99,-42,-69,-22,-13,-106,-55],[21,-13,1153,82,-158,1302,-68,-111,-36,-87,-39,-10,-106,-87],[30,-16,1285,85,-185,1504,-55,-111,-21,-113,-68,2,-125,-119],[40,-19,1382,89,-212,1700,-39,-107,-7,-154,-107,12,-131,-163],[50,-21,1446,97,-238,1884,-22,-97,1,-189,-136,33,-155,-220],[57,-23,1491,95,-255,2052,-2,-94,-20,-220,-162,47,-195,-272],[61,-23,1533,104,-267,2200,15,-89,-55,-231,-177,58,-233,-318],[64,-23,1568,103,-271,2320,32,-84,-95,-236,-188,44,-244,-364],[66,-22,1599,105,-265,2409,57,-91,-126,-253,-197,27,-248,-394],[66,-22,1631,111,-255,2462,80,-100,-146,-273,-200,8,-246,-420],[66,-21,1660,107,-240,2498,107,-120,-149,-292,-196,-23,-218,-437],[65,-22,1685,114,-229,2514,125,-137,-152,-287,-180,-32,-211,-434],[64,-22,1705,118,-218,2513,140,-141,-157,-281,-168,-53,-173,-432],[63,-23,1713,118,-211,2487,145,-141,-165,-276,-151,-84,-114,-444],[62,-24,1702,108,-200,2453,155,-144,-170,-269,-130,-104,-54,-434]],return:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0],[-1,3,-53,7,11,-59,26,2,11,-49,18,-60,120,7],[-2,5,-112,9,23,-124,51,5,41,-91,38,-116,243,31],[-3,7,-170,19,26,-197,75,18,93,-103,66,-154,341,44],[-3,7,-235,19,30,-269,91,23,151,-91,98,-193,422,64],[-4,8,-304,20,31,-342,110,30,215,-73,122,-213,467,72],[-5,8,-384,21,31,-411,122,27,264,-50,146,-228,474,81],[-6,8,-475,20,27,-489,134,28,309,-39,161,-228,451,81],[-8,9,-572,14,22,-594,134,24,322,-42,163,-235,418,71],[-11,10,-688,6,15,-711,128,15,310,-46,167,-239,398,77],[-16,10,-824,-9,8,-855,111,4,293,-48,174,-238,394,91],[-24,11,-967,-23,2,-1023,92,-7,262,-46,181,-228,373,97],[-32,12,-1115,-37,-4,-1213,71,-18,251,-40,189,-208,358,98],[-41,12,-1250,-54,-3,-1412,42,-30,240,-32,200,-165,319,103],[-50,13,-1369,-60,-8,-1620,25,-32,244,-23,203,-98,262,110],[-57,13,-1457,-58,-12,-1820,17,-37,256,2,226,-24,200,125],[-63,12,-1512,-63,-19,-1994,26,-40,267,35,263,52,128,160],[-67,11,-1575,-60,-19,-2140,35,-23,271,60,300,109,74,207],[-68,11,-1660,-58,-12,-2271,46,-7,256,68,298,134,46,228],[-67,12,-1751,-61,0,-2364,51,3,226,76,295,131,41,239],[-67,13,-1826,-62,13,-2437,54,9,190,82,278,124,34,240],[-66,16,-1876,-74,28,-2481,48,12,147,91,261,102,48,239],[-67,17,-1901,-90,42,-2498,36,14,103,109,261,76,62,245],[-69,17,-1898,-82,51,-2487,33,28,55,129,249,58,55,260],[-74,15,-1865,-88,58,-2463,7,59,25,133,251,58,6,318]],heavy:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0],[-11,-11,48,-21,-16,6,-21,24,30,43,-29,23,-66,34],[-23,-20,93,-33,-36,15,-10,49,47,106,-68,48,-115,33],[-33,-29,131,-30,-79,62,13,73,79,137,-101,69,-156,31],[-43,-38,193,-38,-129,111,44,91,99,140,-129,87,-181,7],[-49,-45,273,-34,-197,185,65,82,108,97,-147,98,-197,-20],[-53,-52,377,-35,-278,292,59,75,108,56,-149,100,-203,-41],[-54,-58,500,-50,-371,414,24,88,115,16,-151,125,-226,-63],[-51,-64,631,-60,-479,559,-35,93,132,-27,-131,158,-262,-85],[-43,-68,770,-74,-576,709,-113,94,154,-74,-147,192,-305,-115],[-32,-72,891,-90,-664,879,-199,89,180,-126,-147,228,-354,-168],[-18,-74,995,-112,-734,1038,-299,88,212,-207,-167,256,-403,-248],[-2,-75,1089,-124,-782,1157,-380,82,196,-276,-201,266,-455,-371],[12,-76,1155,-128,-826,1323,-461,93,186,-324,-223,261,-492,-466],[25,-73,1227,-124,-855,1466,-528,94,153,-371,-232,233,-449,-541],[37,-71,1294,-121,-875,1616,-573,102,118,-392,-233,199,-433,-581],[47,-68,1362,-113,-881,1739,-592,105,85,-409,-231,165,-436,-605],[57,-64,1420,-105,-873,1827,-591,104,60,-392,-213,136,-457,-615],[64,-61,1478,-113,-853,1879,-570,99,44,-379,-196,102,-488,-619],[70,-56,1524,-88,-832,1918,-533,98,46,-358,-176,58,-386,-610],[75,-52,1548,-64,-805,1931,-488,100,55,-329,-151,-1,-248,-598],[80,-48,1552,-44,-772,1934,-430,93,78,-321,-133,-66,-82,-603],[83,-43,1539,-18,-737,1929,-366,78,106,-326,-124,-132,96,-613],[85,-38,1508,13,-702,1919,-296,55,130,-341,-127,-196,254,-630],[87,-32,1452,38,-667,1912,-231,20,167,-353,-129,-244,346,-631]],raise:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0],[-1,0,-7,1,-2,-5,0,-2,9,41,7,27,45,-14],[-2,0,-15,1,-5,-12,0,-4,20,86,14,56,92,-27],[-3,0,-22,2,-8,-19,1,-5,33,135,21,87,139,-38],[-4,0,-29,4,-11,-27,1,-7,49,188,28,120,187,-48],[-6,0,-35,5,-15,-36,2,-8,67,246,33,155,237,-56],[-7,1,-41,7,-19,-45,4,-9,90,307,37,193,289,-62],[-8,1,-48,9,-23,-55,6,-10,117,373,38,233,342,-64],[-10,2,-54,10,-27,-65,8,-12,149,441,37,276,397,-64],[-11,2,-61,11,-32,-76,11,-14,187,511,33,321,454,-60],[-13,2,-68,12,-36,-88,13,-16,232,581,25,369,513,-52],[-15,2,-76,14,-40,-101,16,-18,284,648,15,420,572,-41],[-18,2,-83,16,-44,-115,19,-21,342,709,1,472,631,-27],[-20,3,-91,18,-47,-130,21,-24,405,764,-18,526,687,-10],[-23,3,-100,20,-51,-146,23,-28,472,812,-42,580,739,10],[-26,3,-108,21,-54,-161,25,-32,540,853,-70,633,785,32],[-29,3,-117,21,-57,-176,27,-35,607,889,-100,685,824,57],[-32,3,-125,19,-60,-189,29,-39,670,922,-129,737,855,83],[-35,3,-132,17,-63,-200,31,-42,728,953,-158,788,880,109],[-38,3,-137,14,-66,-209,33,-46,781,981,-184,836,900,133],[-42,3,-140,13,-68,-216,35,-49,829,1006,-208,882,916,156],[-46,3,-141,13,-70,-222,37,-53,871,1027,-228,923,930,176],[-49,3,-141,14,-71,-228,38,-57,909,1045,-245,960,939,193],[-53,2,-141,16,-72,-232,40,-62,942,1060,-259,993,946,205],[-58,2,-139,17,-72,-236,41,-68,971,1074,-270,1021,949,212]],parry:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0],[-8,-2,17,9,3,12,-4,-6,-8,21,25,-17,-4,-43],[-17,-5,38,17,7,28,-9,-11,-19,41,55,-44,-8,-91],[-27,-7,62,23,9,47,-15,-12,-32,56,86,-80,-13,-142],[-36,-10,87,28,10,73,-22,-11,-46,68,120,-125,-18,-193],[-45,-13,112,31,9,103,-31,-7,-63,81,156,-177,-28,-246],[-54,-15,134,35,8,137,-39,-2,-86,95,190,-236,-46,-301],[-62,-18,153,40,4,171,-47,5,-114,111,222,-300,-75,-358],[-70,-21,167,45,-1,204,-51,16,-146,125,249,-370,-115,-418],[-77,-23,176,48,-11,233,-53,32,-176,136,270,-443,-167,-477],[-84,-26,179,48,-23,260,-50,54,-203,141,282,-517,-235,-533],[-89,-28,180,48,-38,284,-43,77,-223,137,286,-582,-330,-582],[-94,-30,180,50,-51,306,-35,95,-236,122,283,-632,-464,-622],[-98,-32,179,52,-62,321,-26,109,-241,101,275,-668,-628,-653],[-102,-34,178,53,-72,329,-16,120,-239,83,262,-701,-784,-678],[-105,-36,178,52,-81,335,-6,131,-232,76,251,-734,-880,-700],[-108,-38,179,50,-90,344,2,141,-223,81,244,-758,-905,-723],[-110,-40,182,49,-96,355,7,148,-213,93,241,-761,-891,-744],[-111,-41,187,50,-99,366,6,149,-202,103,240,-745,-870,-756],[-112,-42,193,53,-100,371,0,146,-187,108,238,-727,-857,-756],[-113,-42,197,56,-99,366,-9,145,-170,105,233,-714,-852,-746],[-113,-41,198,60,-99,356,-18,148,-154,99,225,-702,-850,-732],[-113,-40,196,61,-98,346,-23,151,-142,94,215,-686,-845,-721],[-112,-38,191,60,-96,337,-25,155,-134,92,206,-669,-833,-713],[-110,-36,184,57,-94,327,-24,157,-129,93,197,-657,-812,-708]],stumble:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0],[-15,-12,3,10,-22,7,-20,-19,111,238,115,-182,41,54],[-34,-23,-7,29,-41,14,-35,-35,342,443,207,-353,-31,103],[-54,-28,-51,37,-63,37,-51,-40,686,572,274,-446,-252,143],[-80,-24,-109,42,-83,74,-72,-57,1086,600,315,-506,-489,156],[-115,-12,-155,81,-92,132,-98,-50,1431,581,332,-581,-588,129],[-159,5,-188,160,-96,167,-137,-32,1675,550,329,-670,-580,100],[-216,16,-203,296,-117,166,-186,2,1761,513,295,-736,-580,52],[-284,-3,-242,424,-153,117,-217,57,1689,381,184,-819,-583,-19],[-348,-53,-329,448,-198,40,-220,60,1458,194,57,-941,-545,-107],[-408,-82,-358,364,-249,-26,-245,58,1150,24,27,-908,-493,-248],[-472,-75,-291,333,-332,-113,-245,82,825,-41,66,-864,-401,-359],[-537,-51,-230,260,-386,-199,-184,103,580,-111,89,-930,-286,-455],[-613,-23,-179,206,-425,-245,-118,124,359,-197,101,-1079,-184,-540],[-700,-7,-121,149,-456,-298,-17,150,139,-283,118,-1135,-177,-557],[-790,-22,-34,94,-294,-225,89,108,-187,-286,24,-755,-204,-557],[-865,-52,-27,213,-88,-149,228,89,-468,-258,-71,-386,-250,-517],[-952,-46,-124,363,160,-106,431,76,-565,-314,-88,-120,-387,-476],[-1040,-21,-112,471,411,-101,609,80,-555,-280,-97,122,-391,-411],[-1133,-10,-65,539,545,-151,708,95,-539,-182,-81,335,-395,-250],[-1234,-22,-81,557,570,-234,739,120,-515,-45,-34,414,-397,-16],[-1319,-41,-171,520,585,-320,749,154,-406,111,54,414,-310,181],[-1403,-18,-242,591,587,-367,747,166,-289,258,149,387,-132,278],[-1486,29,-304,560,607,-401,749,124,-227,330,251,276,49,314],[-1563,79,-257,542,645,-338,746,82,-260,376,330,133,185,311]]};function Zf(e,t,n,r=1){let i=P(t,0,1)*(e.length-1),a=Math.min(e.length-2,Math.floor(i)),o=e[a],s=e[a+1];for(let e=0;e<o.length;e++){let t=(o[e]+(s[e]-o[e])*(i-a))*.001;n[e]+=(t-n[e])*r}}function Qf(){let e=new Float32Array(14),t=new Float32Array(3),n=new Float32Array(14),r=new Float32Array(14),i=new Float32Array(14),a=new Float32Array(14),o=0,s=0,c=Xf.cut;return{body:e,foot:t,swing:n,guard:r,parry:i,recoil:a,stride(t,n,r){o=n,s=r;let i=t/J-Math.floor(t/J);Zf(Xf.walk.body,i,e),Zf(Xf.jog.body,i,e,o),s>1e-4&&Zf(Xf.sprint.body,i,e,s)},boot(e){return Zf(Xf.walk.foot,e,t),Zf(Xf.jog.foot,e,t,o),s>1e-4&&Zf(Xf.sprint.foot,e,t,s),t},stroke(e,t,r){c=e?Xf.return:t?Xf.heavy:Xf.cut,Zf(c,r,n)},progress(e,t){let r=c[12][e],i=t<.5?0:r,a=t<.5?r:c[24][e];return P((n[e]*1e3-i)/(a-i),0,1)+(t<.5?0:1)},brace(e,t){Zf(Xf.raise,e,r),Zf(Xf.parry,t,i)},flinch(e){Zf(Xf.stumble,e,a)}}}function $f({root:e,pivot:t,chest:n,head:r,limbs:i,blade:a}){let o=new xr(0,0,0,`YXZ`),s=new Float32Array(29),c=new Vn,l=new W;function u(e,t,n){e.quaternion.slerp(c.fromArray(s,t).normalize(),n)}function d(e){return e.getWorldPosition(l).y}let f=new W,p=new W,m=new W,h=new Vn;function g(e,t,n){if(!t||d(t)>=n)return;e.getWorldPosition(p);let r=l.sub(p).length(),i=P((n-p.y)/r,-.995,.995);m.copy(l),m.y=0,m.lengthSq()<1e-4&&(m.x=.01),m.setLength(Math.sqrt(1-i*i)),m.y=i,e.parent.getWorldQuaternion(h).invert(),c.setFromUnitVectors(l.normalize().applyQuaternion(h),m.applyQuaternion(h)),e.quaternion.premultiply(c)}function _(e,t){return e.localToWorld(f.copy(t)).y}let v=new W(0,-.085,-.214),y=new W(0,-.085,.065);return l=>{let f=F(l,0,.183)*(1-F(l,.762,1));if(f<=0)return;let p=.814*l+.186*l*l*l;Zf(Xf.roll,p,s),t.position.y+=(Math.max(.185,s[0]+.027)-t.position.y)*f,u(t,1,f),u(n,5,f),r.rotation.x+=(-.46-r.rotation.x)*f,r.rotation.y*=1-f;let m=Math.min(d(r)-.191,d(t)-.218);for(let e=0;e<2;e++){let{arm:n,elbow:r,hand:a,thigh:o,shin:p,ankle:h,cap:b}=i[e],x=9+10*e;u(o,x,f),p.rotation.x+=(s[x+4]-p.rotation.x)*f,h.quaternion.slerp(c.identity(),f*.84);let S=Math.max(1-F(l,.1,.217),F(l,.51,.645));S>0&&(c.copy(t.quaternion).multiply(o.quaternion).multiply(p.quaternion).invert(),h.quaternion.slerp(c,S)),u(n,x+5,f*.92),r.rotation.x+=(s[x+9]-r.rotation.x)*f;let C=F(l,.423,.64)*(1-F(l,.76,.968));r.rotation.x+=C*(e?.73:.22),g(n,a,e?.243:.287),b&&b.quaternion.slerp(n.quaternion,.38*f),m=Math.min(m,d(n)-.156,d(p)-.107,d(r)-.093,_(h,v),_(h,y)),a&&(m=Math.min(m,d(a)-.111))}let b=F(l,0,.19)*(1-F(l,.759,1));(a.parent??e).getWorldQuaternion(h).invert(),c.setFromEuler(o.set(.031+.144*Math.sin(l*Math.PI),-.78-.42*Math.sin(l*Math.PI),.23-.38*f)),c.premultiply(e.quaternion).premultiply(h),a.quaternion.slerp(c,b),m=Math.min(m,d(a)-.137),e.position.y+=Math.max(-.024*f,-m)}}var ep=[{...Wf,scale:1,neck:.73,forward:.046,shoulderY:.504,stance:0,width:1,tip:[0,0,-1.32],clearance:.018},{scale:1.19,thigh:.41,shin:.388,hip:.139,shoulder:.305,shoulderY:.498,upperArm:.349,forearm:.321,neck:.635,forward:.172,stance:.081,width:1.35,tip:[0,0,-1.176],clearance:.235},{scale:1.12,thigh:.508,shin:.508,hip:.088,shoulder:.178,shoulderY:.557,upperArm:.367,forearm:.347,neck:.834,forward:.086,stance:.018,width:.76,tip:[0,0,-1.558],clearance:.056},{scale:1.67,thigh:.487,shin:.459,hip:.126,shoulder:.289,shoulderY:.563,upperArm:.385,forearm:.352,neck:.756,forward:.131,stance:.055,width:1.19,tip:[.334,0,-1.741],clearance:.063}];function tp(e,t,n){let r=P((e-t)/(n-t),0,1);return r*r*(1.6-.6*r)}function np(e,t){return F(e,t,t+.082)-F(e,t+.082,t+.24)}function rp({id:e,pivot:t,chest:n,head:r,limbs:i,blade:a,root:o}){let s=ep[e],c=e===1,l=e===2,u=oe[e],d=new xr(0,0,0,`YXZ`),f=new Vn,p=new Vn,m=new W,h=new W,g=new W;function _(e,t,r,i){if(!t||(t.getWorldPosition(h),h.y>=r*s.scale))return;e.getWorldPosition(m),h.sub(m);let a=P((r*s.scale-m.y)/h.length(),-.999,.999);g.set(h.x,0,h.z),g.lengthSq()<1e-4&&g.set(i,0,-1),g.setLength(Math.sqrt(1-a*a)),g.y=a,n.getWorldQuaternion(p).invert(),f.setFromUnitVectors(h.normalize().applyQuaternion(p),g.applyQuaternion(p)),e.quaternion.premultiply(f)}return(e,f)=>{let m=1-F(e,.14,.47),h=tp(e,l?.48:.18,u),g=np(e,u),v=F(e,u+.04,u+(c?.41:.52)),y=F(e,u+.12,u+.55),b=l?F(e,.04,.51)*(1-F(e,.62,1.18)):0,x=f*(.24*m-.12*h),S=(c?.38:l?.27:.69)*F(e,.02,u-.086),C=s.thigh+s.shin+.035-s.stance,w=c?.41:l?.5:.51,T=C+.065*b-(C-w)*h+.055*g-(c?.16:l?.21:.115)*v;t.position.set(.081*x+(c?-.23:.05)*v,T,S+.12*m+.074*h+(c?-.091:.023)*v),t.rotation.set(0,x+(c?-.43:.08)*v,0),c?(n.rotation.set(.17*m-.46*h-.49*v+.13*g,x-.31*v,.21*h+.93*v-.115*np(e,u+.41)),r.rotation.set(.29*m-.23*y,-x*1.52,-.25*v)):l?(n.rotation.set(.22*m+.51*b-.46*h-.23*v,-.23+.54*b,-.27*x-.32*v),r.rotation.set(.52*b+.16*m-.63*y,-x,.26*y)):(n.rotation.set(.36*m-.17*h-.73*v+.15*g,x-.23*h,-.16*m+.18*v),r.rotation.set(.2*m+.16*h-.79*y,-x,-.16*y));for(let{s:t,arm:n,cap:r,elbow:a,hand:o,thigh:d,shin:f,ankle:p}of i){let i=t>0,y=tp(e,l?.48:.18,u-(i?0:c?.126:.038)),x=t*(.13+.26*h+.22*v),S=Math.sin(Math.PI*F(e,i?.17:.04,u-(i?.018:.133))),C=-.39-1.16*y+.049*g-.17*S,w=.085+.064*y+.132*S+s.shin*Math.cos(C),E=Math.acos(P((T-w)/s.thigh,-1,1));d.rotation.set(E,-x,0,`YXZ`),f.rotation.x=C-E,p.rotation.set(-C-.36*y,-.07*t,0);let D=F(e,i?.16:.26,u+(i?.13:.27)),O=c?i?.7:1.03:l?.43:i?.35:.85;n.position.set(s.shoulder*t,s.shoulderY-.043*D+.06*b,-.045*v),n.rotation.set(.59*m+.17*b+O*v+.16*g,t*(-.29+.21*D),t*(.41+.63*m+(i?1.14:1.75)*b+O*.47*v),`YXZ`),a.rotation.set(.67-.46*D+.25*g+(i?.14:.32)*v+(i?.57:.28)*b,0,0),o&&o.rotation.set(-.32*D,0,t*.16*D),_(n,a,.096,t),_(n,o,.131,t),r&&(r.position.copy(n.position),r.quaternion.identity().slerp(n.quaternion,.49))}a.parent&&(a.parent.getWorldQuaternion(p).invert(),d.set(.31*m+.72*b-.38*h-.081*g,-.84-.82*h+.37*v,.19*m+.056*h),a.quaternion.setFromEuler(d).premultiply(o.quaternion).premultiply(p))}}var ip={lead:.268,load:.139,crush:.11,keys:[[.13,-.61,2.36,-.52,.87,-1.39,-.23],[-.412,.274,1.548,-.082,.39,-1.47,.07],[-.83,.61,.772,.26,.68,-1.17,.21]],balance:[[.58,.21,1.22,-.27,-.56,.43,.19],[.28,.51,.31,.42,-.91,.41,-.18],[.19,.79,-.68,.53,-.77,.96,-.22]]},ap={lead:.27,load:.171,crush:.07,keys:[[-.62,-.65,.035,-.81,.39,-1.68,-.38],[-.39,.21,1.31,-.09,.48,-1.36,.16],[-.21,.86,1.06,.71,.84,-1.38,.39]],balance:[[.87,-.42,.66,-.43,-.47,1.25,.23],[.41,.26,.26,.02,-.74,.97,-.08],[.26,.81,-.17,.42,-.91,.54,-.21]]},op={lead:.259,load:.082,crush:.049,keys:[[-.095,.64,1.42,.91,1.32,-1.19,.37],[-.299,.336,1.37,.177,.41,-1.68,.37],[-.34,-.51,.871,-.59,.548,-1.53,-.21]],balance:[[.19,.16,-.32,.11,-.73,.52,-.25],[.33,-.23,.68,-.36,-1.09,.65,.12],[.62,-.79,1.14,-.19,-.28,1.05,.26]]},sp={lead:.131,load:.109,crush:.042,keys:[[.08,-.67,-.31,-.64,1.72,-1.17,.62],[-.47,.17,1.64,-.04,.21,-1.609,-.082],[-.534,.495,1.57,.127,.51,-1.43,.046]],balance:[[.39,.45,1.1,-.06,-.38,.75,.13],[.14,.94,-.34,.4,-.95,.34,-.09],[.19,.69,-.63,.5,-.74,.58,-.19]]},cp={lead:.32,load:.138,crush:.121,keys:[[-.193,-.76,1.524,-.78,.804,-1.36,-.349],[-.34,.19,1.239,-.119,.41,-1.352,.194],[-.513,.819,.943,.714,.631,-1.57,.39]],balance:[[.52,.992,.66,-.2,-.42,1.46,.243],[.36,.58,.01,.35,-1.1,.73,-.113],[.15,.11,-.43,.09,-.98,.49,-.305]]},lp={lead:.206,load:.104,crush:.073,keys:[[-.54,.61,.88,.725,.77,-1.97,.52],[-.399,.315,1.24,.176,.33,-1.52,.369],[-.192,-.591,1.426,-.539,.47,-1.53,-.196]],balance:[[.33,.38,-.162,.23,-.973,.38,-.27],[.19,.59,.504,-.09,-.57,.73,.106],[.48,1.293,.89,-.32,-.25,1.185,.21]]},up={lead:.307,load:.158,crush:.166,keys:[[.209,-.418,2.589,-.057,.86,-1.531,-.022],[-.581,.26,1.29,-.074,.368,-1.486,.128],[-.912,.299,.7,-.117,.61,-1.212,.212]],balance:[[.28,1.46,2.16,.15,-.7,.47,.094],[.21,1.31,.77,.32,-1.25,.56,-.114],[.106,1.39,-.41,.118,-.878,.79,-.119]]},dp={lead:.402,load:.255,crush:.013,keys:[[-.72,.418,.658,.523,.93,-1.835,.213],[.137,-.259,1.607,-.612,.631,-1.277,-.323],[.074,-.457,1.743,-.692,.81,-1.43,-.359]],balance:[[.19,.93,1.036,-.616,-.3,1.407,.064],[.8,.71,1.7,.58,-1.15,.463,-.041],[.943,.23,1.491,.815,-1.265,.729,-.003]]};function fp(e){return e.action===`ascend`?dp:e.id===1?e.pattern%2==0?ap:ip:e.id===2?e.action===`light`?sp:op:e.action===`slam`?up:e.action===`light`?lp:cp}var pp=[[-.18,-.42,.197,.97,-1.264,-.332,.21,.13,.11,-.17,.62],[.126,-.64,.429,1.029,-1.544,-.196,.31,.23,.28,-.38,.92],[.071,-.61,.384,1.38,.142,-.128,-.313,.39,-.34,-.396,1.37],[-.275,-.633,.423,1.112,-1.618,-.454,.464,.04,.36,-.481,.841]];function mp(e,t,n){let r=n<0?n+1:n,i=n<0?t[0]:t[1],a=n<0?t[1]:t[2],o=r*r*(3-2*r);for(let t=0;t<e.length;t++)e[t]=i[t]+(a[t]-i[t])*o}var hp={slash:[[-.19,-.55,1.25,-1.07,.67,-1.33,-.33],[-.23,.17,1.33,-.12,.35,-1.49,.1],[-.29,.78,1.19,.89,.59,-1.82,.48]],return:[[-.27,.61,1.26,.86,.96,-2.22,.57],[-.16,.09,1.21,-.06,.43,-1.41,.16],[-.07,-.76,1.71,-.82,.42,-1.27,-.44]],cleave:[[.098,-.66,2.26,-.37,.82,-1.28,-.34],[-.32,.16,1.44,.04,.36,-1.49,.1],[-.54,.76,.76,.59,.53,-1.39,.22]],crush:[[.22,-.39,2.57,-.13,.49,-1.13,-.19],[-.47,.27,1.19,-.12,.48,-1.45,.26],[-.71,.32,.78,-.07,.39,-1.28,.18]]},gp=(e,t,n)=>e+(t-e)*n,_p=[.1,.14,.034,.048,-.035,-.063,-.052];function vp({limbs:e,head:t,root:n,pivot:r,chest:i,blade:a,tip:o,cape:s,id:c}){let l=!c,u=ep[c],d=Qf(),f=d.body,p=$f({root:n,pivot:r,chest:i,head:t,limbs:e,blade:a}),m=!l&&rp({id:c,pivot:r,chest:i,head:t,limbs:e,blade:a,root:n}),h=0,g=0,_=0,v=0,y=pp[c],b=new Float32Array(7),x=[2.16,2.68,1.57,1.94][c],S=0,C=0,w=0,T=0,E=ue(c,0),D=0,O,k=-1,A=new Float32Array(7),j=Yf(u),M=e.map(()=>({})),N=n.scale.x,ee=u.clearance*N,ne,re,ie=0,ae=0,oe=0,se=0,ce=0,le=[0,0],de=new W,fe=new W,I=new W,pe=new Vn,me=new Vn,he=e[1],ge=new xr(0,0,0,`YXZ`),_e=0,ve=0,ye=0,be=new Set([i,t,a,he.arm,he.cap,he.elbow,he.hand]),xe=[r,i,t,a,...e.flatMap(e=>[e.arm,e.cap,e.elbow,e.hand,e.thigh,e.shin,e.ankle])].filter(Boolean).map(e=>({bone:e,q:new Vn,p:new W})),L=0,Se=!1;return(R,Ce,z,we=!1)=>{if(O!==R&&(h=g=v=0,_=te(R.yaw,R.travel??R.yaw),T=w=C=S=0,E=ue(c,R.speed),O=R,k=-1,D=R.yaw,se=ce=0,_e=ve=ye=0,L=0,Se=!1,le.fill(0),ne=R.action,re=R.t,ie=ae=oe=0),n.visible=!(R.action===`dead`&&R.t>1.6),!n.visible||Ce===k)return;let B=k<0?.016:P(Ce-k,0,.085);if(R.action!==ne||R.t<re){if(L={parried:.195,hurt:.104,dead:l?.254:.164,ascend:.193}[R.action]??0,Se=l&&(ne===`light`||ne===`idle`&&re<.17&&R.chain>0)&&(R.action===`idle`||R.action===`light`||R.action===`heavy`),!l&&[`light`,`heavy`].includes(ne)&&[`light`,`heavy`,`slam`].includes(R.action)&&(L=.15),Se&&(L=R.action===`idle`?.17:.112),L)for(let{bone:e,q:t,p:n}of xe)t.copy(e.quaternion),n.copy(e.position);ne===`roll`&&(se=.42),ne=R.action}re=R.t,se*=Math.exp(-B*13),k=Ce;let V=R.action===`hurt`||R.action===`parried`?F(R.t,0,.093)*(1-F(R.t,.122,R.dur)):0,Te=!l&&R.action===`dead`,Ee=l&&R.action===`dead`?F(R.t,.05,1.07):0,De=R.action===`heal`?F(R.t,0,.47)-F(R.t,.71,1.1):0,Oe=R.action===`chant`?F(R.t,0,.82)*(1-F(R.t,1.32,2.14)):0,ke=R.action===`chant`?F(R.t,0,.99)*(1-F(R.t,1.13,1.57)):0,Ae=R.action===`parried`||!l&&R.action===`hurt`&&R.dur>1?F(R.t,.13,.46)*(1-F(R.t,R.dur*.57,R.dur)):0,je=R.action===`roll`?R.t/R.dur:0,Me=Math.sin(Math.PI*je),Ne=[`slam`,`ascend`].includes(R.action),Pe=Ne||R.action===`light`||R.action===`heavy`,Fe=R.action===`heavy`||R.chain===2,Ie=l||!Pe?null:fp(R),Le=Ie?Ie.keys:Ne?hp.crush:Fe?hp.cleave:(l?R.chain===1:R.action===`light`)?hp.return:hp.slash,Re=Ie?Ie.lead*(c===3?1.122:1.065):Ne?.269:Fe?Math.min(R.hit*.54,.241):.118;Ie&&mp(b,Ie.balance,P((R.t-R.hit)/Re,-1,1));let ze=R.t-R.hit,Be=Pe?F(R.t,0,Math.max(.05,R.hit-Re*.73)):0,Ve=Pe?1-F(ze,Re*.75,R.dur-R.hit):0,He=Be*Ve,Ue=(l&&R.action===`light`&&R.chain<2?.72:R.follow?.57:0)*(1-Ve),We=He+Ue,Ge=Pe?F(ze,.012,Re)*(1-F(ze,Re,R.dur-R.hit)):0,Ke=Pe?F(ze,Re*.6,R.dur-R.hit):0,qe=4*Ke*(1-Ke)*(1-Ue),Je=Pe?P(.5+.5*ze/Re,0,1):0,Ye=l?R.chain===1:c===2?R.action===`heavy`:R.action===`light`;Pe&&d.stroke(Ye,Ne||Fe,Je);let Xe=l?.82:c===3?.32:.52,Ze=Pe?Xe*(d.progress(2,Je)-Je*2):0,Qe=Pe?Xe*(d.progress(5,Je)-Je*2):0,$e=d.swing,et=He*F(Math.abs(Je-.5),0,.32);for(let e=0;e<A.length;e++){let t=P(1+(ze+_p[e]*Re)/Re+Qe*(e<2?.67:.41),0,2),n=t<1,r=n?t:t-1,i=Le[+!n][e],a=Le[n?1:2][e],o=(Le[2][e]-Le[0][e])*(Fe||Ne?.91:.77);A[e]=gp(i,a,r*r*(3-2*r))+o*(n?r*r*(r-1):r*(1-r)**2)}let tt=Ce-(R.impactAt??-1),nt=l&&tt>=0&&tt<.38&&!V&&!Ee,rt=nt&&R.deflected,it=nt&&!rt?F(tt,0,.074)*(1-F(tt,.088,.33)):0,at=rt?F(tt,0,.077)*(1-F(tt,.082,.238)):0,ot=R.action===`hurt`||R.action===`parried`,st=Ce-(R.struckAt??-2),ct=ot?R.t:st,lt=R.side??1,ut=ot?(R.force||1)*1.05:(R.force??0)*.57,dt=ut*F(ct,0,.052)*(1-F(ct,.058,.192)),ft=ut*F(ct,.024,.128)*(1-F(ct,.15,ot?.368:.25));d.flinch(P(ct/.352,0,1));let pt=d.recoil,mt=Number(!!R.guarding||nt&&tt<(rt?.063:.12));g=P(g+B*(mt?6.9:-4.97),0,1),d.brace(g,P(tt/.107,0,1));let ht=d.guard,gt=d.parry;S=ht[11]*.98,ae=ht[12]*1.052,ie=gp(ie,S,1-Math.exp(-B*22)),oe=gp(oe,ie,1-Math.exp(-B*25));let _t=ie*(1-He),vt=S*(1-He),yt=ae*(1-He),bt=P((ae-ie)*.73,-.3,.4),xt=1-Math.exp(-B*13);v=gp(v,R.speed,1-Math.exp(-B*9));let St=P((R.speed-v)*.21,-1,1)*(1-He)*(1-Me)*(1-V)*(1-Ee);C=gp(C,F(R.speed,.09,l?1.68:.68),xt),R.speed>0&&(h=gp(h,F(R.speed,2.04,3.86),xt),E=gp(E,ue(c,R.speed),xt),_+=te(_,te(D,R.travel??D))*(1-Math.exp(-B*22))),T=gp(T,Number(!l&&R.speed>0&&R.speed<1),xt),D+=te(D,R.yaw)*(1-Math.exp(-B*(Pe?34:19))),R.speed>0&&(w=gp(w,F(R.speed,4.17,6.8),xt)),ce=gp(ce,P(te(D,R.yaw),-.39,.39),1-Math.exp(-B*15));let Ct=R.stride;d.stride(Ct,h,w);let wt=C*(1-.54*T)*(1-He),Tt=w*C,Et=Ce*x+c,Dt=(1-He)*(1-Me)*(1-Ee)*(1-V),Ot=Math.sin(Et)*(.028+(c===1?.022:0)),kt=Math.sin(Et*.491+.37*c)*Dt*(1-C),At=f[0]*wt,jt=(f[5]-f[2])*wt,Mt=l&&(we||mt)?1:0;_e=gp(_e,Mt,1-Math.exp(-B*(Mt?10:4.8)));let Nt=_e*(1-.79*Tt);ve=gp(ve,Nt,1-Math.exp(-B*9)),ye=gp(ye,ce+.34*St+.17*jt,1-Math.exp(-B*11));let Pt=l?Dt*(1-De)*(1-Ae)*(1-ft):0,Ft=Pt*(1-C)*Math.sin(Et*.67+Math.sin(Ce*.4)),It=f[8]*wt,Lt=Pe?Math.sin(Math.PI*F(ze,-Re*1.26,.03))*He:0,Rt=Pe?F(ze,.015,Re*.83)*(1-F(ze,Re*.83,R.dur-R.hit)):0,zt=Pe?Math.sin(Math.PI*Be)*(.036+(l?0:.064)):0,Bt=F(ze+Re*Ze*.64,-Re*1.26,Re*.23),Vt=He*(1-Bt),Ht=He*Bt,Ut=Pe?F(ze,-Re*.51,.054)*(1-F(ze,.068,Math.min(.41,R.dur-R.hit))):0,Wt=Pe?F(ze,-Re*1.04,-.016)*(1-F(ze,.058,R.dur-R.hit)):0,Gt=Pe?Math.sin(Math.PI*F(ze,-Re*.65,Re*.97))*He:0,Kt=Pt*.043*Nt+_t*.071+it*.077+at*.036+V*.068+ft*(.072-.21*pt[1])+Vt*(Ie?.load??(Fe?.096:.057))+zt+Ht*(R.action===`ascend`?.015:Ne?.136:.069)+Ut*(Ie?.crush??(Fe||Ne?.091:.046))+.062*se+.083*Ae;n.position.set(R.x,-Math.max(0,R.t-1.02)*Ee,R.z),n.rotation.y=-D;let qt=u.thigh+u.shin+.053-u.stance-Kt-C*(.027+.051*h+.021*w)+f[1]*wt*1.11+.004*Math.sin(Et-.3)+.003*kt+.028*Oe;r.position.set(.034*Ft+(c===1?2.2:1.38)*At+f[3]*wt*.26+.018*kt-.019*_t+ht[0]*.32+gt[0]*at*.48+lt*ft*.069+et*$e[0]*.39+.067*Vt-.056*Ht+.026*ce+.05*it-.031*at,qt,.081*Vt-.047*St+.014*kt+.042*zt-.093*Ht-.03*Ut+.041*V+.064*dt-.039*ft-.038*_t+.077*it-.046*at),r.rotation.set(-Ee*1.36,f[2]*wt+.04*kt+.151*(1-C)*(1-He)-.054*_t+ht[2]*.54+lt*pt[2]*ft*.46+.13*it-.18*at+gp(Le[0][1],Le[2][1],F(ze+Re*Ze*.66,-Re*1.35,Re*.37))*He*.32,.28*Ee);let Jt=_;for(let t=0;t<e.length;t++){let n=M[t],i=e[t].s;if(Jf(n,i,Ct,Jt,N,C,w,oe*(1-He),Vt,Ht,Gt,Wt,E,T,h,d),Pe&&!Ne){let e=F(ze,-Math.min(.21,R.hit),-.037),t=e*(1-F(ze,.081,R.dur-R.hit));i<0?(n.y+=Math.sin(Math.PI*e)*.087,n.z-=t*(Fe?.16:.107)*(1-F(ze,-.037,.117)),n.pitch+=.21*Math.sin(Math.PI*e)):(n.z+=t*(Fe?.107:.073)*(1-F(ze,-.082,.073)),n.pitch-=.17*Gt)}if(ot){let e=F(R.t,i>0?.016:.127,i>0?.15:.293),t=Math.sin(Math.PI*e);n.y+=t*(i>0?.122:.071),n.pitch+=t*.22*i,n.z+=i*.128*t}if(nt&&!rt&&i>0){let e=Math.sin(Math.PI*F(tt,.012,.18));n.y+=e*.07,n.pitch-=e*.185}n.x+=i*(u.hip-.099)*1.48,n.x+=i*Pt*(1-C)*(.042*Nt-.019),n.z+=i*Pt*(1-C)*(.069*Nt-.026),c===2&&(n.y=.085+(n.y-.085)*.52,n.pitch*=.59),qt=Math.min(qt,j.limit(r,i,n))}r.position.y=qt-.648*Ee;let Yt=[-.107,-.341,-.062,-.198][c]-St*.117-(l?.055+.064*h:.027)*C-.092*Nt*Pt+f[4]*wt*.93-.085*Tt-.148*_t-.119*Ut-.21*se+Ot;i.rotation.set(gp(Yt,A[0],We)-.12*Me-.326*V+.29*dt-.172*ft+.23*pt[4]*ft+$e[4]*et*.198+ht[4]*.54-.233*Ae+.26*De+Ee*.16+.154*it-.078*at-.08*Ge-.077*zt+.136*Oe+.023*jt,gp([-.32,-.217,-.279,-.348][c]+Pt*(.14*C-.205*Nt)+jt*.86-.138*vt-.21*ce+.045*kt+.32*Oe,A[1]*.78,We)+.221*it+ht[5]*.43+gt[5]*at*.56+lt*(dt*.224+ft*pt[5]*.73)-.146*at,f[6]*wt*1.27+Pt*(.054-.108*Nt+.042*It)-.06*Ft+.039*kt+(Ie?b[6]*He:.073*Lt-.049*Rt)-lt*.145*V+pt[6]*ft*.47+et*$e[6]*.155+ht[6]*.58+.156*De-.094*Ht+.085*Vt-.24*ce+.107*vt-.155*it),t.rotation.set(-i.rotation.x*.64-Ot+.12*V+.19*dt-.242*ft+ft*pt[7]+ht[7]*.61-.29*Ae-.145*Me-.083*_t-.092*it-.049*Lt+.111*Oe-.032*jt-f[7]*wt*.68,-i.rotation.y*(.72+.22*Nt)-r.rotation.y*.73-.37*ce+.052*kt-.059*Lt+.077*Ft*(1-Nt),.158*lt*dt-.081*lt*ft-.48*i.rotation.z+.035*kt);for(let t=0;t<e.length;t++){let{s:n,arm:i,elbow:o,hand:s,cap:d}=e[t],p=n===1;j.solve(r,e[t],M[t],qt,Ee),i.rotation.order=`YXZ`,p?(i.rotation.set(gp(y[0]+Pt*(-.095+.37*Nt-.22*Tt+.124*St)+It*(l?.72-.32*Nt:c===2?.16:.42)*(1-.68*vt)-.12*Tt+.026*Math.sin(Et-.35)+.31*ie-.162*V+pt[8]*ft*.247+ht[8]*.148,A[2],We)-.17*qe-.14*it+.06*Me-.38*V+.63*ke-.36*Ae,gp(y[1]+.33*ie+.064*kt+.081*jt+Pt*(.16*Nt-.29*Tt+.154*It),A[3],We)-.19*qe,gp(y[2]+.065*C+f[10]*wt*.33+.039*kt+Pt*(.115*Nt+.082*Tt-.16*ye),Ie?b[0]:.21+.28*Vt,He)+.18*V+.161*zt),o.rotation.x=gp(y[3]+Pt*(-.418+.72*Nt-.092*ye-.108*Tt)+(l?.22:.056)*C+f[9]*wt*.46+.15*Tt+.068*jt-.052*Math.sin(Et-.92)+.43*ie,A[4],We)+Me*.49+.35*qe+.138*it+.25*ke+$e[9]*et*.53+pt[9]*ft*.52-.41*Ae,a.rotation.set(gp(y[4]-(l?.46:c===2?.12:.24)*wt*(f[8]+f[9]*.62)+(c===2?.044:.15)*jt+.223*ie+.038*Math.sin(Et-1.21),A[5],We)-Me*.46-.22*qe-.108*Lt-.72*ke-.24*Ae,gp(y[5]+.43*ie+.068*kt,A[6],We)+.073*Ge,gp(y[6]+.067*At,Ie?b[1]:Fe?1.46:.31,He)+_t*.76+.17*Rt)):(i.rotation.set(gp(y[7]+Pt*(.204*Nt-.134*It)*(1-vt)+(c===2?.42:.91)*f[11]*wt*(1-vt*.91)+.049*Math.cos(Et),b[2],Ie?He:0)+.86*vt+gt[11]*at*.24+pt[11]*ft*.51+$e[11]*et*.42+.2*bt-.26*it+.23*at+.73*De+Oe*1.74+(l?.68*Vt-.45*Ht:0)+Me*.09,gp(y[8]-.065*kt,b[3],Ie?He:0)-.54*vt+ht[13]*.29-gt[13]*at*.45-.25*De+.29*at+.081*it-.23*Oe,gp(y[9]-.119*C+f[13]*wt*.34,b[4],Ie?He:0)-(l?.51*Ht:0)-.14*it-.43*at-.26*Oe),o.rotation.x=gp(y[10]+f[12]*wt*.61*(1-yt)+.43*Tt+.11*jt+.047*Math.sin(Et-1.2),b[5],Ie?He:0)+1.16*yt+gt[12]*at*.29+$e[12]*et*.46+pt[12]*ft*.49+1.69*De+(l?.49*Vt:0)+Me*.58+.28*it-.37*at-.97*Oe-.33*Ae,o.rotation.y=.69*yt-.29*at+.092*it+.29*Oe),i.rotation.z+=n*(dt*.185+.083*ft),s&&(s.rotation.x=-.173*ft+.067*dt+.096*et*$e[9]);let m=P((i.rotation.x-.48)*.46,0,.8);i.position.y=u.shoulderY+Pt*n*(-.024+.041*Nt+.027*It)+.063*m+.017*jt*n+.01*Math.sin(Et-.28*n)*Dt-.024*Ut,i.position.x=n*(u.shoulder+.014*Math.sin(Et)*Dt+.016*m),i.position.z=Pt*n*(.038*(1-Nt)-.065*It)-.049*m-.025*Ht*n+(p?-.023*Ge:-.044*vt+.041*it-.041*at),d&&(d.position.copy(i.position),le[t]=gp(le[t],i.rotation.x,1-Math.exp(-B*26)),d.rotation.set(.45*le[t],i.rotation.y*.52,n*(.048+m*.52),`YXZ`)),s&&(s.rotation.z=n*(-.09+.16*vt+.097*Ht+.12*Ge))}if(Pt>0&&a.parent){let e=he.hand,t=.149*It+.095*jt-.29*ye;e&&(e.rotation.x+=Pt*(-.194+.33*ve+t),e.rotation.z+=Pt*(-.095-.193*ve)),ge.set(-.514+1.417*ve+.14*Tt+.153*_t+t+.069*Math.sin(Et-1.6)+.036*Ft-.26*it,-.884-.81*Tt-.25*C+.52*ye+.083*kt+.156*It,.91-.56*ve+.267*It-.13*kt+.22*ye),a.parent.getWorldQuaternion(me).invert(),pe.setFromEuler(ge).premultiply(n.quaternion).premultiply(me),a.quaternion.slerp(pe,Pt*(1-Ue))}if(je&&p(je),Te&&m(R.t,lt),L&&R.t<L){let e=1-F(R.t,0,L);for(let{bone:t,q:n,p:r}of xe)(!Se||be.has(t))&&(t.quaternion.slerp(n,e),t.position.lerp(r,e))}if(!l)for(let{hem:t,thigh:n,shin:i,s:a}of e){if(!t)continue;let e=P(i.rotation.x*(c===2?.43:.16)-.11*n.rotation.x,-.81,.21),o=1-Math.exp(-B*(c===2?14:19));t.rotation.x=gp(t.rotation.x,e-.083*C+.033*Math.sin(Ce*3+a),o),t.rotation.z=gp(t.rotation.z,a*(.061*Ht+.04*C)+.047*ce,o),c===2&&(t.scale.y=P((r.position.y-.056)/.965,Te?.36:.72,1))}if(o&&!Ee&&(o.getWorldPosition(de),de.y<ee)){a.getWorldPosition(fe),de.sub(fe);let e=P((ee-fe.y)/de.length(),-.99999,.99999);de.normalize(),I.set(de.x,0,de.z),I.lengthSq()<1e-7&&(I.z=-1),I.setLength(Math.sqrt(1-e*e)),I.y=e,a.parent.getWorldQuaternion(me).invert(),pe.setFromUnitVectors(de.applyQuaternion(me),I.applyQuaternion(me)),a.quaternion.premultiply(pe)}s(Ce,C*(.39+.61*h),Te?.46*F(R.t,0,.72):Me,(i.rotation.y+r.rotation.y+ce)*(1-Me),B,Ut+it*.8+at*.54)}}function yp(e,t,n,r,{iron:i,cloth:a,leather:o,trim:s,steel:c}){let l=r===2,u=r===1,d=l?.935:u?.45:.615,f=l?.143:u?.175:.164,p=Q(e,u?o:a,[[-d,f*1.37,f*1.81],[-d+.038,f*1.35,f*1.78],[-d*.67,f*1.23,f*1.48],[-d*.36,f*1.12,f*1.21],[.033,f,f*1.19]],{mid:n*1.42,span:1.995,steps:46,shape:(e,t,r,i)=>{let a=Math.cos(t*14+n*.31+r*2)*.014+Math.sin(t*21+r)*.005;e[0]+=Math.sin(t)*a+.035*n*(1-r),e[2]-=Math.cos(t)*a+.018,e[1]+=(1-r)**3*(.135*i*i+.038*Math.sin(7*t)+.021*Math.sin(23*t))}});if(Bf(e,u?i:s,p,1,.004,36),l){let t=Q(e,o,[[-.832,.079,.031,-.213],[-.38,.074,.029,-.19],[-.08,.071,.032,-.165],[.021,.051,.035,-.146]],{shape:(e,t,r)=>{e[0]+=.046*n*(1-r),e[1]+=.061*Math.sin(t)**2*(1-r),e[2]+=.006*Math.sin(t*6)}});for(let n of[-.36,.36])for(let r=0;r<3;r++)Z(e,s,t(r,n),t(r+1,n),.003)}else for(let e=0;e<(u?2:4);e++){let r=-.024-.083*e,a=f+.018+e*.008,o=Q(t,u?i:c,[[r-.14,a,a*1.24],[r-.123,a+.007,a*1.24],[r-.055,a,a*1.21],[r,a-.006,a*1.16]],{steps:18,mid:n*1.12,span:u?.76:1.32,etch:u?0:3,shape:(e,t,n,r)=>{e[1]+=(.085*r*r-.068*(1-Math.abs(r)))*(1-n)}});Bf(t,s,o,0,.006,16);for(let e of[-.62,.62])zf(t,s,o(1,e),.011)}}function bp(e,t,{iron:n,trim:r,steel:i},a){let o=a===2?.147:.126;Q(e,n,[[.018,.043,.047],[-.041,.051,.067],[-.097,.042,.078],[-.121,.023,.066]]);for(let t=0;t<5;t++){let a=t===4,s=a?-.063:(t-1.5)*.042,c=a?.085:o*(1-.11*Math.abs(t-1)),l=a?-.036:-.089,u=[[0,l,s],[a?.055:-.018,l-c*.49,s*1.34],[a?.085:0,l-c*.88,s*1.64],[a?.081:.029,l-c,s*1.72],[a?.06:.066,l-c*.97,s*1.57]];for(let t=0;t<4;t++)Z(e,t===3?r:i,u[t],u[t+1],.019-t*.003,t===3?.001:.016-t*.003,6),t<3&&zf(e,n,u[t],.021-t*.003)}}function xp(e,t,n,{steel:r,trim:i,iron:a,leather:o,cloth:s}){if(n===2)for(let n=0;n<3;n++){let r=.13-.009*n;Bf(e,i,Q(e,n===1?o:s,[[-.23+.086*n,r*1.19,r*1.33],[-.112+.061*n,r,r*1.16],[.044,r*.83,r],[.084,.037,.051],[.092,.002]],{mid:t*1.57,span:2.24,steps:28,shape:(e,t,n,r)=>{e[0]+=.011*Math.sin(t*11+n),e[1]+=(r*r*.07+.032*Math.sin(t*4))*(1-n)}}),0,.004)}else if(n===1){let n=t<0?.223:.157,s=Q(e,t<0?r:o,[[-.132,n,n*1.12],[-.11,n+.014,n*1.16],[.028,n*.91,n],[.097,n*.69,n*.72],[.137,n*.32,n*.43],[.154,.004]],{steps:36,etch:t<0?7:0,shape:(e,n,r)=>{e[1]+=.079*Math.sin(n)*t*(1-r),e[0]+=t*.019}});for(let t of[0,1,3])Bf(e,t===1?i:a,s,t,.011,32);for(let t=0;t<14;t++)zf(e,i,s(2,t/7-1),.013);if(t<0)for(let t=0;t<6;t++){let n=t*.58;Z(e,a,s(2,-n/Math.PI),[-.22-.083*Math.sin(n),.156+.067*Math.sin(n),-.22*Math.cos(n)],.043,.004,6)}}else for(let n=0;n<4;n++){let o=.004+.068*n,s=.17+n*.008,c=Q(e,r,[[o-.204,s,s*1.19],[o-.163,s*1.03,s*1.26],[o-.069,s*.95,s],[o-.019,s*.59,s*.77],[o,.01]],{mid:t*1.57,span:2.31,steps:26,etch:4,shape:(e,r,i,a)=>{let o=(t<0?.213:.108)*(1-a*a)*(1-i)*n/3;e[0]+=t*(o+.027),e[1]+=.121*(1-i)*(1-a*a)+o*1.27,e[2]-=.016*Math.sin(7*r)}});Bf(e,i,c,0,.006,24);for(let r=-2;r<=2;r++){let o=c(1,r*.208);zf(e,i,o,.009),n===3&&Z(e,r%2?a:i,o,[o[0]+t*.074,o[1]+.112+.077*Math.cos(r),o[2]+.053],.033,.001,5)}}}function Sp(e,t,n,r,i){let{steel:a,trim:o,iron:s,mail:c,leather:l,cloth:u}=i,d=ep[r],{hip:f,upperArm:p,forearm:m,width:h}=d,g=r===1,_=r===2,v=Y(t,n*f,0,0),y=Y(v,0,-d.thigh,0),b=Y(y,0,-d.shin,0),x=Y(e,n*d.shoulder,d.shoulderY,0),S=Y(e,n*d.shoulder,d.shoulderY,0),C=Y(x,0,-p,0),w=Y(C,0,-m,0),T=Y(v);yp(T,v,n,r,i),Q(v,c,[[-d.thigh-.04,.07*h,.089*h],[-.21,.089*h,.112*h],[.051,.103*h,.122*h]]);let E=Q(y,_?l:a,[[-d.shin,.053*h,.069*h],[-d.shin+.053,.059*h,.064*h],[-.19,.07*h,.094*h,.018],[-.091,.074*h,.089*h],[.013,.086*h,.109*h],[.058,.082*h,.081*h]],{etch:_?0:3,shape:(e,t,n)=>{e[2]-=.019*Math.max(0,Math.cos(t))**8*n}});for(let e of[1,3,5])Bf(y,e===5?o:s,E,e,.009,16);_||(Df(y,s,0,-.019,-.089*h,.082*h,.113,.056),zf(y,o,[0,-.017,-.143*h],.023)),Bf(b,s,Q(b,l,[[-.085,.062*h,.149,-.071],[-.069,.07*h,.165,-.072],[-.031,.066*h,.171,-.072],[.015,.056*h,.089,-.011],[.086,.061*h,.077]]),1,.012),_||Df(b,s,0,-.041,-.156,.069*h,.042,.095),xp(S,n,r,i);let D=.081*h;if(Bf(x,l,Q(x,_?u:c,[[-p-.036,D*.9,D],[-p+.027,D*1.08,D*1.16],[-.176,D*1.16,D*1.28],[-.053,D*1.24,D*1.34],[.044,D,D]],{shape:(e,t,n)=>{e[2]+=.009*Math.sin(t*12+n*4)}}),1,.017),g)for(let e=0;e<3;e++){let t=kf(x,e===1?o:l,0,-.177-.052*e,0,D*1.12,.016);t.rotation.x=Math.PI/2-.164}let O=.067*h,k=Q(C,_?u:a,[[-m-.007,O*.96,O*.98],[-m+.026,O,O],[-.153,O*1.04,O*1.22],[-.062,O*1.33,O*1.39],[-.017,O*1.46,O*1.47],[.053,O,O]],{steps:24,etch:_?0:3,shape:(e,t,r)=>{e[1]+=.065*r*r*Math.sin(t)*n,e[2]+=.009*Math.sin(9*t+r)}});for(let e of[0,1,4])Bf(C,e===1?s:o,k,e,.008,18);return _&&Bf(C,o,Q(C,u,[[-.29,.116,.157,.092],[-.242,.093,.139,.066],[-.107,.084,.104,.029],[.016,.067,.079]],{shape:(e,t,n)=>{e[0]+=.016*Math.sin(t*12+n),e[1]-=(1-n)**3*(.217*(1-Math.cos(t))+.041*Math.sin(13*t))}}),0,.004),n===1||g?Gf(w,n,i):bp(w,n,i,r),{s:n,thigh:v,shin:y,ankle:b,arm:x,cap:S,elbow:C,hand:w,hem:T}}function Cp(e,t,n,{steel:r,trim:i,leather:a,iron:o,mail:s,fire:c,voidMat:l}){let u=Q(e,r,[[-.094,.211,.189],[-.057,.249,.219],[.077,.299,.258,-.023],[.186,.317,.283,-.032],[.303,.315,.272,-.024],[.411,.306,.239],[.505,.276,.207,.018],[.595,.226,.167,.061],[.642,.12,.105,.086],[.66,.021,.046,.087]],{steps:54,etch:9,shape:(e,t,n)=>{e[2]-=.01*Math.cos(16*t)*Math.sin(Math.PI*n)}});for(let t of[1,2,4,5,7]){Bf(e,t===4?a:o,u,t,t===4?.034:.016,44);for(let n=0;n<18;n++)zf(e,i,u(t,n/9-1),.019)}for(let t of[-1,1]){for(let n=1;n<7;n++){let r=t*(.102+.031*n);Z(e,a,u(n,r),u(n+1,r+t*.031),.029)}for(let n=0;n<2;n++)Vf(e,i,e=>[t*(.221-.177*e),.532-n*.05-.31*e-.085*Math.sin(e*Math.PI),-.154-.18*Math.sin(e*1.74)],18,.014);Df(e,s,t*.291,.448,0,.117,.128,.13)}kf(e,o,0,.218,-.336,.063,.015),Z(e,i,[0,.273,-.34],[0,.157,-.34],.015),Q(t,a,[[-.172,.216,.203],[-.031,.232,.21],[.07,.209,.208]]);let d=Q(t,a,[[-.59,.292,.318],[-.52,.294,.317],[-.341,.277,.288],[-.094,.269,.234],[.025,.216,.229]],{steps:28,span:.74,shape:(e,t,n,r)=>{e[1]+=(.16*r*r+.027*Math.sin(13*t)+.041*r)*(1-n)**2,e[2]+=.012*Math.sin(14*t+n*3)}});Bf(t,i,d,1,.005);for(let e of[-1,1])for(let n=0;n<4;n++)Z(t,o,d(n,e*.89),d(n+1,e*.89),.011);Q(n,l,[[-.118,.087,.138,-.024],[.051,.134,.161,-.027],[.136,.128,.157,-.022],[.172,.064,.077]]);let f=Q(n,r,[[.028,.178,.211,-.017],[.051,.181,.214,-.018],[.087,.158,.181,-.019],[.188,.124,.139],[.211,.09,.102],[.227,.054,.066],[.225,.006]],{steps:42,etch:8,shape:(e,t,n)=>{e[1]+=.04*Math.cos(t)*(1-n)**2}});Bf(n,i,f,1,.012),Bf(n,o,f,3,.01);let p=Q(n,r,[[-.183,.117,.154,-.023],[-.158,.145,.19,-.014],[-.117,.149,.206,-.024],[-.091,.162,.206,-.022]],{steps:40});Bf(n,i,p,2,.013);for(let e=-10;e<10;e++){let t=(e+.5)/10;Z(n,o,f(0,t),p(3,t),.013,.009,6),zf(n,i,f(2,t),.009)}for(let e of[-1,1])Df(n,c,e*.058,.019,-.184,.028,.009,.009).rotation.z=e*.29,kf(n,i,e*.164,-.051,-.005,.066,.012).rotation.y=Math.PI/2;return kf(n,o,0,.248,0,.047,.013),null}function wp(e,t,n,{steel:r,iron:i,trim:a,cloth:o,leather:s,fire:c,voidMat:l,bone:u}){Q(e,o,[[-.115,.148,.133],[.003,.143,.132],[.162,.117,.1],[.36,.158,.126],[.522,.205,.13],[.614,.142,.111],[.792,.068,.064,-.062]],{steps:44,shape:(e,t,n)=>{e[0]+=.012*Math.sin(13*t+n*2),e[2]+=.011*Math.cos(14*t-n*4)}}),Q(t,o,[[-.34,.212,.198],[-.083,.163,.166],[.094,.146,.133]],{steps:32,shape:(e,t,n)=>{e[2]+=.014*Math.sin(14*t+n*2)}});let d=Q(e,r,[[.048,.158,.141],[.081,.148,.129],[.158,.133,.112],[.22,.139,.124],[.265,.146,.134]],{etch:5,shape:(e,t,n)=>{e[1]-=.054*Math.max(0,Math.cos(t))**4}});for(let t of[0,1,4])Bf(e,a,d,t,.004);for(let t=0;t<4;t++){let n=.47+t*.055;Bf(e,a,Q(e,t===2?r:o,[[n-.043,.264,.222],[n,.248,.206],[n+.078,.156,.151],[n+.13,.104,.109]],{steps:40,etch:t===2?5:0,shape:(e,t,n)=>{e[1]-=(.11*Math.cos(t)+.081*Math.max(0,Math.cos(t))**5+.018*Math.sin(t*8))*(1-n),e[2]+=.008*Math.sin(t*12+n)}}),0,.005,36)}for(let t=-9;t<=9;t++){let n=t*.142,i=Math.sin(n),a=Math.cos(n),o=.059+.08*a+.048*Math.cos(t*4);Z(e,r,[.206*i,.64,.153*a],[.326*i,.708+o,.231*a],.032,.002,5)}for(let t of[-1,1])Vf(e,a,e=>[t*(.211-.18*e),.556-.289*Math.sin(e*1.57),-.129-.114*Math.sin(e*1.43)],19,.011),Rf(e,s,e=>[t*(.039+.097*e),.127+e*.396,-.141-.088*Math.sin(e*2.15)],.012);kf(e,a,0,.254,-.246,.041,.007),zf(e,c,[0,.244,-.243],.017),Df(n,l,0,.007,0,.111,.162,.137);let f=Q(n,u,[[-.208,.009,.034,-.139],[-.123,.049,.073,-.109],[-.06,.081,.103,-.072],[.004,.099,.101,-.049],[.069,.105,.122,-.023],[.162,.093,.111],[.211,.061,.078]],{steps:38,span:1.84,shape:(e,t,n)=>{e[2]-=.048*Math.exp(-Math.abs(6*t))*Math.sin(Math.PI*n),e[1]+=.021*Math.cos(3*t)*Math.sin(Math.PI*n),e[0]+=.029*(1-n)**5}});for(let e of[-1,1]){Df(n,l,e*.051,.027,-.148,.033,.013,.022).rotation.z=e*.52,Df(n,c,e*.044,.024,-.17,.004,.007,.004);for(let t=0;t<3;t++){let r=e*(.226+t*.082);Z(n,i,f(3,r),f(2,r*.97),.0037,.0017,5),Z(n,i,f(2,r*.97),f(1,r*1.18),.0017,6e-4,5)}Z(n,a,[e*.016,.01,-.187],[e*.083,.057,-.131],.004,.008,6),Z(n,a,f(2,e*.07),f(0,e*.21),.004,.001,5)}let p=Q(n,o,[[-.338,.188,.196,.059],[-.204,.162,.188,.028],[.05,.147,.193],[.157,.138,.174],[.236,.112,.146,.025],[.383,.064,.09,.068],[.465,.004,.018,.102]],{steps:42,mid:Math.PI,span:2.46,shape:(e,t,n,r)=>{e[2]+=.013*Math.sin(19*t+n*4)-.067*Math.abs(r)**6,e[1]+=.047*Math.cos(t*8)*(1-n)**3}});for(let e of[-1,1])for(let t=0;t<6;t++)Z(n,a,p(t,e),p(t+1,e),.006);let m=Q(n,r,[[.084,.134,.175],[.109,.14,.181],[.175,.128,.171],[.252,.101,.131,.008],[.338,.071,.089,.047],[.486,.002,.019,.088]],{span:1.56,steps:28,etch:2,shape:(e,t,n,r)=>{e[1]+=(.056*r*r-.049*Math.exp(-Math.abs(t*5)))*(1-n)}});for(let e of[0,1])Bf(n,a,m,e,.006);for(let e=0;e<5;e++)Z(n,a,m(e,0),m(e+1,0),.009);return null}function Tp(e,t,n,{iron:r,steel:i,mail:a,trim:o,cloth:s,fire:c,bone:l,voidMat:u}){Q(t,a,[[-.216,.244,.191],[-.069,.208,.177],[.138,.171,.151]]);let d=Q(t,i,[[-.112,.23,.214],[-.074,.239,.216],[.038,.218,.181],[.066,.211,.178]],{etch:7,shape:(e,t,n)=>{e[1]-=.067*Math.max(0,Math.cos(t))**6*(1-n)}});for(let e of[0,1,3])Bf(t,o,d,e,.006);Q(e,r,[[-.046,.207,.174],[.118,.173,.136],[.241,.207,.16],[.4,.276,.191],[.528,.319,.167],[.606,.216,.153],[.736,.089,.106,-.094]]);for(let t=0;t<6;t++){let n=.035+.083*t,r=.195+t*.026;Bf(e,o,Q(e,i,[[n-.016,r*.97,r*.72],[n+.012,r*1.03,r*.748],[n+.06,r,r*.746],[n+.132,r*.87,r*.643]],{steps:42,etch:6,shape:(e,n,r)=>{e[1]-=(.034+.053*Math.sin(t*.7))*Math.exp(-Math.abs(4*n))-.066*Math.sin(n)**2,e[2]-=.03*Math.exp(-Math.abs(6*n))+.011*Math.cos(12*n)}}),1,.007,32)}Df(e,u,0,.397,-.254,.077,.144,.029),Df(e,c,0,.39,-.285,.035,.099,.014);for(let t of[-1,1]){for(let n=0;n<5;n++){let r=.267+.052*n;Rf(e,o,e=>[t*(.008+.214*e),r+.068*Math.sin(e*2.76),-.306+.163*e*e],.008,10)}Df(e,s,t*.237,.589,.026,.178,.099,.202),Vf(e,o,e=>[t*(.311-.249*e),.568-.21*e-.106*Math.sin(e*Math.PI),-.138-.128*e],22,.013)}Q(n,l,[[-.156,.041,.049,-.07],[-.133,.078,.082,-.045],[-.076,.08,.094,-.041],[-.043,.118,.112,-.026],[.004,.116,.109,-.017],[.067,.126,.14],[.122,.101,.119],[.163,.068,.086],[.174,.002]],{steps:32,shape:(e,t,n)=>{e[2]-=.013*Math.cos(4*t)*Math.sin(Math.PI*n)}}),Df(n,u,0,-.09,-.142,.068,.041,.023);for(let e=-5;e<=5;e++){let t=e*.011;Z(n,l,[t,-.059,-.163+t*t*5],[t*.94,-.085-.011*Math.cos(e*4.1),-.171+t*t*5],.006,.004,6),Z(n,o,[t,-.119,-.153+t*t*5],[t*1.14,-.169-.048*Math.cos(e*.4),-.167+t*t*5],.006,.002,5)}for(let e of[-1,1]){Df(n,u,e*.057,.006,-.129,.046,.035,.03).rotation.z=e*.27,Df(n,c,e*.054,.004,-.159,.012,.006,.008).rotation.z=e*.32,Z(n,l,[e*.012,.022,-.158],[e*.099,.044,-.102],.009,.021),Z(n,l,[e*.078,-.042,-.124],[e*.108,-.003,-.085],.021,.014),Z(n,u,[e*.047,-.036,-.131],[e*.087,-.073,-.103],.004,.014),Z(n,l,[e*.022,-.045,-.165],[e*.107,-.023,-.084],.011,.036);let t=Q(n,i,[[-.198,.064,.103,-.016],[-.135,.109,.143],[.003,.132,.14],[.08,.14,.163]],{mid:e*1.27,span:.686,steps:12,etch:4,shape:(t,n,r,i)=>{t[1]+=.042*e*i*(1-r),t[2]-=.033*(1-r)}});for(let r=0;r<3;r++)Z(n,o,t(r,-e),t(r+1,-e),.006);Z(n,u,[e*.004,-.014,-.151],[e*.015,-.054,-.168],.004,.012,6)}let f=Q(n,i,[[.046,.134,.157],[.096,.151,.166],[.138,.147,.157],[.181,.158,.167]],{steps:52,etch:8,shape:(e,t,n)=>{e[1]-=.049*Math.exp(-Math.abs(t)*5)*(1-n)}});for(let e of[0,2,3])Bf(n,o,f,e,.009);for(let e=0;e<13;e++){let t=e/6.5-1,i=f(3,t),a=[i[0]*1.37,.288+.094*Math.sin(7*e)+.03*Math.cos(5*e),i[2]*1.24];Z(n,o,i,a,.035,.001,5),Z(n,r,f(1,t-.052),a,.016,.001,4),zf(n,o,f(1,t),.014)}let p=[];for(let t of[-1,1]){let n=Y(e,0,.657,.185);p.push(n);for(let e of[.356,.42])Rf(n,o,n=>[t*e*Math.sin(.14+1.68*n),e*Math.cos(.14+1.68*n),0],.012,28);for(let e=0;e<10;e++){let r=.16+.168*e,a=(e,n=0)=>[t*e*Math.sin(r+n),e*Math.cos(r+n),.029*(1+e)],s=.49+.088*Math.sin(e*4.48)+.053*Math.cos(2*e);Z(n,i,a(.345),a(s),.026,.002,5);for(let e of[-1,1])Z(n,o,a(.361,e*.079),a(.49),.008,.005,5);e%2==0&&zf(n,c,a(.427),.01)}Z(n,r,[t*.164,-.115,-.06],[t*.357,.102,0],.032,.014)}return(e,t)=>{for(let n=0;n<2;n++){let r=n?1:-1;p[n].rotation.z=-r*(.06+e*.42+.025*Math.sin(t*2.1)),p[n].rotation.y=r*(.18-e*.5)}}}function Ep(e,t,n,r,i){return[null,Cp,wp,Tp][e](t,n,r,i)}function Dp(e,t,{trim:n,burnish:r,iron:i,leather:a},o){let s=Ef(0xc6d4dc,.85,.29,{normalMap:o.pittingN,normalScale:new U(.085,.085),vertexColors:!0}),c=[[.132,.041,.018],[.238,.055,.017],[.268,.047,.016],[.81,.037,.013],[t-.16,.024,.009],[t,2e-4,2e-4]],l=[[-1,0],[-.66,.84],[-.25,1],[-.16,.66],[.16,.66],[.25,1],[.66,.84],[1,0]],u=[1.37,.76,.46,.14,.46,.76,1.37],d=[],f=[],p=[],m=[];for(let e of[-1,1])for(let t=0;t<u.length;t++){let n=u[t];for(let[r,[i,a,o]]of c.entries()){let s=d.length/3;for(let[r,s]of[l[t],l[t+1]])d.push(r*a*e,s*o*e,-i),f.push(n,n,n),p.push(.5+r*.09,i);r&&m.push(s-2,s-1,s,s,s-1,s+1)}}let h=new Vi;h.setAttribute(`position`,new K(d,3)),h.setAttribute(`uv`,new K(p,2)),h.setAttribute(`color`,new K(f,3)),h.setIndex(m),h.computeVertexNormals(),X(e,h,s),Z(e,a,[0,0,.235],[0,0,-.14],.022,.027,10);for(let t=0;t<13;t++){let r=kf(e,t%4?i:n,0,0,.219-.028*t,.024,.003);r.rotation.y=.137}Df(e,i,0,0,.257,.046,.041,.071),kf(e,r,0,0,.257,.045,.005),Z(e,n,[0,0,.294],[0,0,.343],.035,.003,7),Df(e,i,0,0,-.149,.067,.042,.074);for(let t of[-1,1]){let i=e=>[t*(.034+.197*e),0,-.158+.065*Math.sin(2.43*e)-.047*e];for(let t=0;t<8;t++)Z(e,n,i(t/8),i((t+1)/8),.029-t*.002,.028-t*.002,6);Rf(e,r,e=>[t*(.017+.15*e),0,-.249+.119*Math.sqrt(e)],.007),Z(e,r,i(1),[.261*t,0,-.227],.025,.001,5);let a=kf(e,r,0,.036*t,-.151,.034,.006);a.rotation.x=Math.PI/2,X(e,new gs(.033),n,0,.03*t,-.151).scale.set(.68,.54,1.27);for(let n=0;n<7;n++){let i=.255+.063*n;X(e,new gs(.006),r,0,t*(.012-i*.003),-i).scale.set(1,.5,n===0?5:2)}}}function Op(e,t,n,r=!1){let i=e.onBeforeCompile,a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+`/ash`,e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.ashLevel=t,a.uniforms.coal=n,a.vertexShader=`varying vec3 stone;
`+a.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
stone=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`
    varying vec3 stone;
    uniform vec3 coal;
    uniform float ashLevel;
    float salt(vec2 p) {
      vec3 q=fract(p.xyx*vec3(.127,.109,.113));
      q+=dot(q,q.yzx+19.19);
      return fract((q.x+q.y)*q.z);
    }
    float cinder(vec2 p) {
      vec2 b=floor(p), f=fract(p);
      f*=f*(3.-2.*f);
      return mix(mix(salt(b),salt(b+vec2(1.,0.)),f.x),
                 mix(salt(b+vec2(0.,1.)),salt(b+1.),f.x),f.y);
    }
    `+a.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
      float crust=1.;
      if(ashLevel>0.){
        vec2 p=vec2(stone.x+.63*stone.z,stone.y-.39*stone.z+.26*stone.x);
        crust=.235*stone.y+.58*cinder(p*6.)+.26*cinder(p*26.)+.14*salt(floor(p*170.))-ashLevel;
        if(crust<0.) discard;
      }`),r||(a.fragmentShader=a.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(coal,outgoingLight*smoothstep(.043,.24,crust),smoothstep(.0,.071,crust));
       #include <opaque_fragment>`))}}function kp(e,t,n){let r={value:0},i={value:new G().setRGB(...[null,[3.6,.64,.081],[.7,2.4,3],[.1,1.45,2.7]][t])},a=new Fs({depthPacking:Kt});Op(a,r,i,!0);let o=new Set;e.traverse(e=>{e.isMesh&&(o.add(e.material),e.customDepthMaterial=a)});for(let e of o)Op(e,r,i);let s=Nf(110+t),c=t===3?360:217,l=new Vi,u=new Di(new Float32Array(c*3),3),d=new Di(new Float32Array(c*3),3);l.setAttribute(`position`,u),l.setAttribute(`color`,d);let f=new Ao(l,new To({size:.018*e.scale.x,transparent:!0,depthWrite:!1,vertexColors:!0,blending:2})),p=n.map(()=>new W),m=Array.from({length:c},()=>({angle:s()*J,lift:.47+s()*1.24,birth:s()*.62,radius:.22*s()}));e.add(f),f.visible=f.frustumCulled=!1;let h=new dr,g=i.value;return i=>{let a=t===1?.91:1.01,o=(i-a)/(1.6-a);if(r.value=1.65*F(o,0,.98),f.visible=o>0&&o<1,f.visible){e.updateWorldMatrix(!0,!1),h.copy(e.matrixWorld).invert();for(let e=0;e<n.length;e++)n[e].getWorldPosition(p[e]).applyMatrix4(h);for(let e=0;e<c;e++){let{angle:t,lift:n,birth:r,radius:i}=m[e],a=Math.max(0,o-r),s=p[e%p.length],c=i+.54*a;u.setXYZ(e,s.x+Math.sin(t+a)*c-.41*a,s.y+a*a*2.14*n,s.z+Math.cos(t+a)*c);let l=F(a,0,.085)*(1-F(a,.21,.63))*(1-F(o,.76,1))*n;d.setXYZ(e,g.r*l,g.g*l,g.b*l)}u.needsUpdate=d.needsUpdate=!0}}}function Ap(e){let t=new As({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{tint:{value:new G},age:{value:0},light:{value:1},salt:{value:0}},vertexShader:`varying vec2 circle;
    void main(){circle=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 circle;
    uniform float age, light, salt;
    uniform vec3 tint;
    void main(){
      float r=length(circle);
      float a=atan(circle.y,circle.x)/6.2831853;
      float count=mix(16.,9.,salt);
      float spoke=abs(fract(a*count)-.5)*2.;
      float teeth=abs(fract(a*count*6.)-.5)*2.;
      float edge=abs(r-1.);
      float line=1.-smoothstep(.004,.011,edge);
      float groove=abs(r-.936+.071*spoke);
      float rune=1.-smoothstep(.001,.006,min(groove,abs(r-.855-.076*spoke)));
      float studs=(1.-smoothstep(.05,.23,teeth))*(1.-smoothstep(.013,.029,abs(r-.96)));
      float pulse=abs(r-age);
      float wave=1.-smoothstep(.002,.014,pulse);
      float glow=.34*exp(-edge*31.)+.23*exp(-pulse*26.);
      float energy=glow+line+.59*wave+.63*studs+rune*(.39+.25*salt);
      gl_FragColor=vec4(tint*(1.33+.71*line),light*energy);
    }`}),n=new ja(new vs(.01,1.075,128),t);return n.rotation.x=-Math.PI/2,e.add(n),n}function jp(e){let t=Nf(e?464:951),n=[],r=[];function i(e,t,i,a,o,s){n.push(...e,...t,...i);for(let e of[a,o,s])r.push(e,e,e)}function a(n,r,a,o,s,c){let l=e?[[-.1,.93],[.69,.88],[.83,.73],[1,.035]]:[[-.08,1],[.33,.87],[.37,.85],[.81,.59],[1,.06]],u;for(let d=0;d<l.length;d++){let[f,p]=l[d],m=[];for(let i=0;i<c;i++){let l=J*i/c,u=f+(t()-.5)*(e?.081:.25);m.push([n+s*u+Math.cos(l)*o*p,a*u,r+Math.sin(l)*o*p])}if(u)for(let n=0;n<c;n++){let r=(n+1)%c,a=!e&&d===2,o=d===l.length-1,s=a?1.4:e?.23+t()*.7:.025+t()*.13,f=s*(d===1?.27:1),p=o?e?1.65:.42:s;i(u[n],m[n],m[r],f,p,p),i(u[n],m[r],u[r],f,p,f)}u=m}}e?(a(0,0,1,.094,.044,6),a(.057,.034,.58,.062,.185,5),a(-.041,-.04,.45,.07,-.081,5)):(a(0,0,1,.235,.15,5),a(-.11,.085,.48,.159,-.07,4));let o=new Vi;return o.setAttribute(`position`,new K(n,3)),o.setAttribute(`color`,new K(r,3)),o.computeVertexNormals(),o}function Mp(e){let t=Ap(e),n=jp(!0),r=jp(!1),i=new ro(r,new Ms({metalness:.33,roughness:.39,vertexColors:!0,transparent:!0,depthWrite:!1}),36);i.frustumCulled=!1,e.add(i);let a=new Rr;return(e,o)=>{let s=e.action===`chant`;if(t.visible=s||e.action===`slam`||e.action===`ascend`,i.visible=!1,!t.visible)return;let c=s?e.sigil:e,l=t.material.uniforms,u=F(e.t,0,e.hit);t.position.set(c.x,.066,c.z),t.scale.setScalar(e.reach),l.age.value=.06+.94*u,l.light.value=(.48+.52*u)*(1-F(e.t,e.hit,e.hit+.41)),l.tint.value.copy(o),l.salt.value=Number(s);let d=e.t-e.hit;if(!(d<-.075||d>.65)){i.visible=!0,i.geometry=s?n:r,i.material.color.copy(o).lerp(Np,s?.27:.42).multiplyScalar(s?1.5:1),i.material.emissive.copy(o).multiplyScalar(s?.201:.036),i.material.opacity=(s?.79:.96)*(1-F(d,.28,.61));for(let t=0;t<36;t++){let n=J*t/36+.058*Math.sin(t*35),r=.59+.34*Math.sin(t*132.34),o=e.reach*r,l=d-(s?1-r:r)*.105,u=Math.max(.001,F(l,-.075,.093)*(1-F(l,.248,.6))),f=.76+.31*Math.cos(t*72),p=(s?-.44:.49)*(.66+.36*Math.sin(t*19));a.position.set(c.x+Math.sin(n)*o,-.015,c.z+Math.cos(n)*o),a.rotation.set(p,n,.17*Math.sin(21*t),`YXZ`),a.scale.set(f*u,u*(.94+.46*Math.sin(t*17))*(s?1:1.45),f*u),a.updateMatrix(),i.setMatrixAt(t,a.matrix)}i.instanceMatrix.needsUpdate=!0}}}var Np=new G(0xffffff);function Pp(e){_(e.p,e.journey,le(e.gifts))}function Fp(e){for(let t of[7,5,3.6])for(let n=0;n<12;n++){let r=e.p.yaw+(n%2?-1:1)*Math.ceil(n/2)*Math.PI/6,i={x:e.p.x+Math.sin(r)*t,z:e.p.z-Math.cos(r)*t};if(k(e.map,i.x,i.z,e.open,1.3)&&A(e.map,e.p,i,e.open))return i}return e.map.foes[e.stage]}function Ip(e){let{region:t,stage:i,kind:o,wave:s}=e,c=o===`hunt`,l=r[t],u=e.line[s]??1,d=c&&s===e.line.length-1;e.index=u-1;let f=fe([],e.cycle).enemies;for(let e of f)(e.id!==u||o===`roam`)&&Object.assign(e,{action:`dead`,hp:0,t:8}),e.region=t;if(e.enemies=f,o===`roam`)return;let p=f[e.index];if(p.name=l.names[d?3:u-1],p.champion=d,p.z=n[i],e.map&&Object.assign(p,s?Fp(e):e.map.foes[i]),s&&!e.map){p.z=P(e.p.z-7,i===2?-35:i===1?-11:2,i===2?-19:i===1?-6:7);let n=a(t,p.z);p.x=P(e.p.x+(e.p.x>0?-4:4),-n+1,n-1)}s&&(p.active=!0,p.cool=.92,e.lock=p,e.p.sp=100,e.p.hp=Math.min(e.p.maxHP,e.p.hp+Math.round(e.p.maxHP*.16)),e.events.push({type:`wave`,actor:p})),p.maxHP=p.hp=Math.round(p.maxHP*(1+t*.23)*(d&&u!==3?1.46:1)),d&&p.limit++,p.tempo=1+.026*t+(d?.11:0),p.pattern=t?(t+s+u)%3:0,p.affix=d?(t+2)%5+1:t,p.cooldown=d?2:4,e.lock=s?p:null,e.mode=`play`,e.buffer=null}function Lp(t,n=`story`,a=u(t.journey)){let s=t.journey;if(!r[a]||a>u(s))throw Error(`Region is sealed`);if(n===`story`&&(s.done>=i||a!==u(s)))throw Error(`No story at this frontier`);let c=n===`story`?s.done%3:n===`hunt`?2:0,l=fe(n===`story`?t.gifts:[],t.cycle),d=r[a],p=n===`hunt`?null:E[a];return Object.assign(l,{map:p,open:!!(s.discoveries[a]&4),journey:s,region:a,kind:n,stage:c,wave:0,line:n===`story`?d.waves[c]:n===`hunt`?d.hunt:[],sites:p?.memories??o(a),wards:n===`story`&&c===1&&a!==0?[...p.wards]:[],startXP:f(s),title:n===`story`?d.missions[c]:n===`hunt`?d.names[3]:d.keepsake}),Object.assign(l.p,p?p.landings[c]:{z:e[c]}),Pp(l),Ip(l),l}function Rp(e){let t=[...e.wards,...e.sites.filter(t=>!(e.journey.found[e.region]&1<<t.index))];if(e.map){let n=e.journey.discoveries[e.region];for(let r of e.map.switches)n&1<<r.index||t.push(r);e.open&&!(n&8)&&t.push(e.map.chest),n&16||t.push(e.map.heirloom)}return t}function zp(e){let t=null;for(let n of Rp(e))(!t||re(e.p,n)<re(e.p,t))&&(t=n);return t}function Bp(e){if(e.mode!==`play`||e.p.action!==`idle`||e.p.hp<=0)return;let t=zp(e);!t||re(e.p,t)>1.95||(t.type===`altar`?e.wards.splice(e.wards.indexOf(t),1):t.type===`memory`?e.journey.found[e.region]|=1<<t.index:e.journey.discoveries[e.region]|=t.type===`brazier`?1<<t.index:t.type===`relic`?8:16,e.events.push({type:t.type,actor:e.p,amount:t.index}),Pp(e))}function Vp(e){let{map:t,region:n,p:r}=e;if(!t||e.open||e.duel||e.enemies[e.index].active||(e.journey.discoveries[n]&3)!=3||re(r,t.hall)>7.7||e.mode!==`play`||r.hp<=0)return;e.duel={index:e.index,enemies:e.enemies,wards:e.wards},e.wards=[],e.enemies=fe([],e.cycle).enemies,e.index=n%2;for(let[t,n]of e.enemies.entries())t!==e.index&&Object.assign(n,{action:`dead`,hp:0,t:8});let i=e.enemies[e.index];Object.assign(i,t.hall,{name:[`The Turnkey`,`Bramble Widow`,`The Chained Voice`,`Spine Collector`,`Dust Arbiter`,`The Astronomer`][n],champion:!0,region:n,active:!0,cool:.95,affix:n,cooldown:3,tempo:1+.018*n}),re(r,i)<5&&(i.x+=r.x>i.x?-5:5),i.maxHP=i.hp=Math.round(i.maxHP*(1.28+n*.21)),i.limit++,e.lock=i,e.events.push({type:`wave`,actor:i})}function Hp(e,t,n){let r=e.events.length;Vp(e),z(e,t,n);for(let t=r;t<e.events.length;t++){let n=e.events[t];g(e.journey,e.region,n.type)&&(n.trial=!0,Pp(e))}e.mode===`unseal`?(Object.assign(e,e.duel),e.duel=null,e.open=!0,e.mode=`play`,e.journey.discoveries[e.region]|=4,e.p.sp=100,e.events.push({type:`unseal`,actor:e.p})):e.mode===`wave`&&(e.wave++,Ip(e))}function Up(e,t,n){let r=e.journey;if(t.mode!==`won`&&t.mode!==`gift`)return!1;if(t.kind===`hunt`)r.hunts[t.region]=1;else if(t.kind===`story`&&r.done===t.region*3+t.stage){if(t.stage!==2&&![0,1,2].includes(n))return!1;e.gifts=t.stage===2?[]:[...e.gifts,n],r.done++,e.won=r.done===i}else return!1;return t.mode=`complete`,!0}function Wp(e,t,n){let r=Ef(0xb69354,.72,.37,{normalMap:n.pittingN}),i=Ef(3355196,.61,.51,{normalMap:n.rockN}),a=Array.from({length:8},()=>{let n=Y(e),a=Y(n,0,1.16,0),o=new ya;Z(n,i,[0,0,0],[0,.65,0],.21,.064,7);for(let e of[.055,.51,.66])Z(n,r,[0,e,0],[0,e+.042,0],.168,.148);kf(a,r,0,0,0,.337,.016),kf(a,o,0,0,0,.257,.009).rotation.y=Math.PI/2,X(a,new gs(.138),o).scale.y=2;for(let e=0;e<8;e++){let t=e*J/8;Z(a,r,[Math.cos(t)*.32,Math.sin(t)*.32,0],[Math.cos(t)*.445,Math.sin(t)*.445,0],.045,.001,4)}jf(n,!0);let s=new fa(new Qi({map:t,transparent:!0,depthWrite:!1,blending:2}));a.add(s);let c=X(n,new Ro(.005,.023,3.51,5),o,0,2.9);return c.castShadow=!1,{base:n,compass:a,core:o,spark:s}}),o=Ap(e),s=Ap(e);function c(e,t,n,r,i,a,o){e.position.set(t,.032,n),e.scale.setScalar(r);let s=e.material.uniforms;s.tint.value.setHex(i),s.age.value=a,s.light.value=o}return e=>{let t=e.journey?Rp(e):[];for(let n=0;n<a.length;n++){let{base:r,compass:i,spark:o,core:s}=a[n],c=t[n];r.visible=!!c,c&&(r.position.set(c.x,0,c.z),i.rotation.y=e.time*1.28+n,i.position.y=1.16+.09*Math.sin(2*e.time+n),s.color.setHex({altar:0xffaa26,memory:5890047,brazier:0xff531d,heirloom:9764797,relic:0xd590ff}[c.type]).multiplyScalar(3.25),o.material.color.copy(s.color),o.scale.setScalar(2.14+.35*Math.cos(e.time*3)))}let n=e.hazard;o.visible=!!n,n&&c(o,n.x,n.z,n.radius,0xff552d,1-n.left/n.delay,1.38);let r=e.p;s.visible=!!(r.aegis||r.renewal||r.comet),s.visible&&c(s,r.x,r.z,.73,r.comet?0xff9c32:r.aegis?7261439:5242791,e.time*1.2%1,.9)}}function Gp(e,t,{trim:n,iron:r,fire:i}){let a=[];for(let o=1;o<=5;o++){let s=Y(e,0,t===1?.144:.19,.045);if(a.push(s),o===1)for(let e of[-1,1]){let t=[e*.36,.21,0],i=[e*.26,.58,.072];Z(s,r,[e*.1,0,0],t,.062,.035,6),Z(s,r,t,i,.046,.002,6);for(let t of[.22,.48,.75])Z(s,n,[e*(.36-.1*t),.21+.37*t,.072*t],[e*(.53-.13*t),.35+.37*t,0],.026,.002,4)}else if(o===2)for(let e=-4;e<=4;e++)Z(s,e%3==0?i:n,[e*.052,0,.04],[e*.103,.29+.23*Math.cos(e*2),.136],.062,.003,4);else if(o===3)for(let e=0;e<12;e++){let t=J*e/12,a=.26*Math.cos(t),o=.26*Math.sin(t);Z(s,r,[0,.1,0],[a,.086,o],.061,.026),X(s,new ys(.087,8,5),e%3?n:i,a,.137,o).scale.y=.55,Z(s,r,[a,.09,o],[a*1.46,-.27-.13*Math.sin(e*5),o],.029,.004)}else{for(let e of[.31,.41])kf(s,n,0,.037,.168,e,.023);let e=o===4?16:6;for(let t=0;t<e;t++){let a=t*J/e,c=Math.cos(a),l=Math.sin(a);Z(s,o===4?n:r,[c*.32,l*.32,.17],[c*.57,l*.57,.17],.058,.002,4),o===5&&X(s,new gs(.064),i,c*.52,l*.52,.17)}}jf(s),s.visible=!1}return(e,t)=>{for(let n=0;n<a.length;n++)a[n].visible=n+1===(t?e%5+1:e),a[n].scale.setScalar(t?1.35:1)}}function Kp(e,{steel:t,trim:n,iron:r,fire:i}){let a=Q(e,t,[[.55,.037],[.59,.117],[.637,.169],[.713,.181],[.853,.202],[.946,.241],[1.018,.296],[1.059,.301],[1.074,.264],[1.011,.239],[.851,.179],[.706,.128],[.655,.012]],{steps:48,etch:9,shape:(e,t,n)=>{e[1]+=.007*Math.sin(7*t),e[0]+=.011*Math.sin(t*8)*Math.sin(n*Math.PI)}});for(let t of[1,3,5,6,7])Bf(e,t===7||t===3?r:n,a,t,.014,40);for(let t=0;t<12;t++){let o=t/6-1;Z(e,r,a(2,o),a(5,o),.018,.024,6),zf(e,n,a(4,o),.026),t%3==0&&Z(e,i,a(5,o),a(7,o+.032),.004,.002,4)}Z(e,n,[0,.65,0],[0,1.032,0],.049,.038),Df(e,r,0,1.039,0,.104,.137,.104)}function qp(e,{steel:t,trim:n,iron:r,fire:i}){let a=(e,t=.245)=>[t*Math.sin(4.62*e-.42),1.222-t*Math.cos(4.62*e-.42),.038*Math.sin(5*e)],o=new Zo(Array.from({length:28},(e,t)=>new W(...a(t/27)))),s=new xs(o,36,.042,9),c=s.attributes.position;for(let e=0;e<=36;e++){let t=e/36,n=o.getPointAt(t);for(let r=0;r<=9;r++){let i=e*10+r,a=new W().fromBufferAttribute(c,i).sub(n);a.multiplyScalar(1.23*(1-t**3)*(1+.17*Math.sin(t*27))+.022),a.z*=.53,a.add(n),c.setXYZ(i,a.x,a.y,a.z)}}s.computeVertexNormals(),X(e,s,t),Rf(e,n,e=>a(e,.277-.032*e**3),.008,32);for(let t=0;t<7;t++){let i=.16+t*.099;Z(e,t%2?n:r,a(i,.259),a(i+.077,.38-.07*i),.029,.002,5)}kf(e,n,0,1.221,0,.111,.009);for(let t of[-1,1])Z(e,i,[0,1.2,0],[.012*t,1.208+t*.17,0],.049,.001,5);for(let t of[-1,1])Rf(e,n,e=>[t*.118*Math.sin(e*Math.PI),.77+.324*e,.018],.013)}function Jp(e,{steel:t,iron:n,trim:r,fire:i}){let a=[[.18,-.059,.055],[.254,-.097,.113],[.327,-.114,.144],[.42,-.098,.163],[.69,-.118,.171],[.71,-.06,.176],[.807,-.135,.183],[1.02,-.131,.192],[1.089,-.093,.196],[1.191,-.149,.213],[1.276,-.159,.226],[1.391,-.241,.247],[1.477,-.213,.249],[1.518,-.098,.26],[1.578,-.11,.277],[1.637,.124,.298],[1.741,.334,.336]],o=(t,n,r,i,o)=>{let s=[],c=[],l=[];for(let e of[-1,1])a.forEach(([t,a,u],d)=>{let f=s.length/3,p=1-(t/1.745)**7;s.push(a+(u-a)*n,t,i*e*p,a+(u-a)*r,t,o*e*p),c.push(0,t,1,t),d&&l.push(f-2,f-1,f,f,f-1,f+1)});let u=new Vi;u.setAttribute(`position`,new K(s,3)),u.setAttribute(`uv`,new K(c,2)),u.setIndex(l),u.computeVertexNormals(),X(e,u,t)};o(n,0,.19,.001,.049),o(t,.19,.83,.049,.038),o(r,.83,1,.038,.001);for(let t of[-1,1]){let n=e=>[.017+.072*e+.038*Math.sin(18*e)+.017*Math.cos(39*e),.247+1.302*e,t*(.054-.02*e**4)];Rf(e,i,n,.0055,32);for(let i=0;i<6;i++){let a=.12+.122*i;Z(e,r,n(a),[.139+.036*a,.378+1.29*a,.04*t],.009,.002,5)}}for(let n of[-1,1])Rf(e,r,e=>[n*(.034+.298*e),.194+.14*e*e-.069*Math.sin(e*3),0],.026),Z(e,t,[n*.192,.19,0],[n*.36,.46,0],.041,.002,6);kf(e,r,0,.212,0,.104,.017),zf(e,i,[0,.213,-.059],.041)}function Yp(e,t,n,r){let{iron:i,leather:a,trim:o,steel:s}=r,c=Y(e);c.rotation.x=-Math.PI/2;let l=[0,.641,1.034,.211][n],u=[0,-.28,-.569,-.373][n];Z(c,a,[0,u,0],[0,l,0],.031,.041,10);for(let e of[u,u+.036,-.123,.122,l-.067,l])Z(c,o,[0,e-.011,0],[0,e+.011,0],.049,.048,10);if(Df(c,s,0,u,0,.059,.088,.059),n===1){let e=Y(t,0,-.069,0);Vf(e,i,e=>[.037*Math.sin(e*5),-.421*e,.013],12,.029),kf(e,o,0,-.459,0,.071,.018),Df(e,i,-.03,-.546,0,.073);let n=new Vn,a=new W(0,-1,0),s=new W,l=new W,u=-1,d=new Vn,f=new W,p=new W;return Kp(c,r),(r,i)=>{t.getWorldQuaternion(n).invert(),e.getWorldPosition(f),t.getWorldScale(p),(u<0||r<u||l.distanceToSquared(f)>4)&&l.copy(f);let o=Bn.clamp(r-u,0,.085);u=r,l.lerp(f,1-Math.exp(-o*6.5)),s.subVectors(l,f).multiplyScalar(1/p.y),s.y=0,s.z+=.053+.045*Math.sin(r*2.8)+i*.107,s.x+=.042*Math.cos(r*2.33);let c=Bn.clamp((f.y/p.y-.09)/.546,0,1),m=Math.min(.87,s.length()),h=Math.min(c,Math.sqrt(1-m*m));s.lengthSq()<1e-5&&(s.z=.01),s.setLength(Math.sqrt(1-h*h)),s.y=-h,d.setFromUnitVectors(a,s),e.quaternion.copy(n).multiply(d)}}n===2?qp(c,r):Jp(c,r)}function Xp(){let e=Mf(256,256,e=>{e.fillStyle=`#161515`,e.fillRect(0,0,256,256);for(let t=-1;t<=17;t++)for(let n=-1;n<=9;n++){let r=n*32+t%2*16,i=t*16;e.beginPath(),e.ellipse(r,i,13,9,t%2?.62:-.62,0,J);let a=e.createLinearGradient(r-12,i-10,r+6,i+13);a.addColorStop(0,`#d6ccbb`),a.addColorStop(.33,`#595757`),a.addColorStop(.64,`#aaa392`),a.addColorStop(1,`#2b2a2a`),e.strokeStyle=`#141211`,e.lineWidth=8,e.stroke(),e.strokeStyle=a,e.lineWidth=4,e.stroke()}});return e.wrapS=e.wrapT=B,e.repeat.set(8,2.8),e}var Zp;function Qp(e,t){Zp??=Xp();let n=Ef(0x9b9390,.61,.64,{map:Zp,bumpMap:Zp,bumpScale:.005}),r=Ef(9728091,.05,.68,{map:e.hide,normalMap:e.hideN,normalScale:new U(.48,.48),side:2}),i=Ef([0x9c825c,8802615,9343882,9990973][t],.72,.47,{normalMap:e.pittingN,normalScale:new U(.37,.37),side:2});i.onBeforeCompile=t=>{t.uniforms.tarnish={value:e.pitting},t.fragmentShader=`uniform sampler2D tarnish;
`+t.fragmentShader.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
      vec3 film=texture2D(tarnish,vNormalMapUv*vec2(.92,.58)).rgb;
      float dull=smoothstep(.023,.23,film.r+.47*film.b);
      roughnessFactor=.35+.37*dull;
      metalnessFactor-=.37*dull;
      diffuseColor.rgb*=mix(vec3(1.05),vec3(.19,.235,.185),dull);`)};let a=Ef(0xbca379,.81,.39),o=Ef([7897994,9724488,8488833,4609122][t],.86,.41,{normalMap:e.pittingN,normalScale:new U(.72,.72),side:2});o.onBeforeCompile=n=>If(n,t,e.pitting,e.rock);let s=Ef([0xb36057,7956576,0xb09c7e,5470093][t],.015,.9,{map:e.rock,normalMap:e.hideN,normalScale:new U(.83,.83),side:2});return{steel:o,leather:r,mail:n,trim:i,burnish:a,iron:Ef(3289655,.58,.56,{normalMap:e.pittingN,normalScale:new U(.32,.32),side:2}),cloth:s}}function $p(e,t,n){let r=Nf(264+t),i=Mf(768,1024,(e,t,n)=>{e.fillStyle=`white`,e.fillRect(0,0,t,n),e.fillStyle=`#000`;for(let i=0;i<135;i++){let i=r()*t,a=18+r()**4*179;e.beginPath(),e.moveTo(i-6,n),e.lineTo(i-3,n-a*.5),e.lineTo(i+5,n-a),e.lineTo(i+4,n),e.fill()}for(let i=0;i<360;i++)e.beginPath(),e.ellipse(r()*t,n-r()**2*380,1+r()*4,2+r()*8,r()*.6,0,J),e.fill()}),a=Ef([0xdac0ad,9529421,0xb6a697,7373187][t],.02,.79,{side:2,map:n.seraph,alphaMap:i,alphaTest:.53,bumpMap:n.seraph,bumpScale:.003});a.onBeforeCompile=e=>{e.uniforms.dust={value:n.rock},e.uniforms.coldThread={value:Number(t>1)},e.fragmentShader=`uniform sampler2D dust;uniform float coldThread;
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.bgr*vec3(.8,1.6,.92),coldThread*(1.-smoothstep(.05,.28,diffuseColor.g)));
   float rain=texture2D(dust,vMapUv*vec2(1.8,1.34)).r;
   float ash=1.-smoothstep(.04,.46,vMapUv.y-rain*.86);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.079,.055,.038),ash*min(1.,.13+rain*2.1));
   // Worn double braid along the seamed edges of the mantle.
   float edgeDist=min(vMapUv.x,1.-vMapUv.x);
   float thread=min(abs(edgeDist-.028),abs(edgeDist-.051)*1.7);
   float filigree=1.-smoothstep(.001,.006+fwidth(edgeDist),thread);
   float stitches=.69+.25*sin(vMapUv.y*382.+edgeDist*297.);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.31,.108),filigree*stitches*(1.-ash)*smoothstep(.01,.07,rain));`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`float nap=pow(1.-abs(clamp(dot(normal,normalize(vViewPosition)),-1.,1.)),3.);
       outgoingLight+=nap*sqrt(max(diffuseColor.rgb,vec3(0.)))*vec3(.27,.21,.19);
       #include <opaque_fragment>`)};let o=new _s(1,1,54,34),s=o.attributes.position,c=X(e,o,a,t===0?-.074:0,.577,.112);c.frustumCulled=!1,c.userData.dynamic=!0;let l=new Float32Array(35),u=Array.from({length:55},(e,t)=>r()*.044+.037*Math.cos(t*.68)+.066*Math.sin(.31*t));return(e,n,r,i,a,d=0)=>{let f=1-Math.exp(-a*67);l[0]=i;for(let e=1;e<=34;e++)l[e]+=(l[e-1]-l[e])*f;for(let a=0;a<s.count;a++){let o=a%55,c=Math.floor(a/55),f=o/54-.5,p=c/34,m=Math.sin(4*p-2.45*e+2.4*f)+.27*Math.sin(7*p-3.4*e),h=l[c]-i,g=(.38+p*.39)*[.79,.89,1.12,1.31][t],_=.019*Math.sin(53*f+1.2*m)+(.032+.032*p)*Math.sin(f*27+m),v=p*([1.02,.78,1.19,1.32][t]-.25*Math.abs(f)-.21*f)+u[o]*p**4,y=n*.47+r*.37+d*.21,b=f*g-p**1.7*(.23+.12*m+.11*n),x=Math.exp(-p*11),S=.078-(.109+.045*f*f)*x+.069*Math.sin(Math.PI*p)+p*(.19+y*1.1)+_*(1-x*.9)+.047*m*p;b+=Math.sin(h)*(.15+.41*p),s.setXYZ(a,b,-.051*x*(f+.5)-v*(1-.26*n-.51*r)+p*p*(.077*m+_),S)}if(r>0){c.updateWorldMatrix(!0,!1);let e=c.matrixWorld.elements,t=1/(e[1]*e[1]+e[5]*e[5]+e[9]*e[9]),n=s.array;for(let r=0;r<n.length;r+=3){let i=.026-e[13]-n[r]*e[1]-n[r+1]*e[5]-n[r+2]*e[9];i<=0||(n[r]+=i*e[1]*t,n[r+1]+=i*e[5]*t,n[r+2]+=i*e[9]*t)}}s.needsUpdate=!0,o.computeVertexNormals()}}function em(e,t){let n=Nf(422+t),r=Ef(0xffffff,.02,.96,{side:2,vertexColors:!0}),i=[],a=[],o=[],s=[];for(let e=0;e<2140;e++){let e=n()*J,r=Math.sin(e),c=Math.cos(e),l=n(),u=.111+.071*l+(.034+.044*l)*r*r,d=.037+n()*.053+(t===3?.063:0),f=.002+.008*n(),p=.593+.025*Math.cos(e*4)+.024*n()-.036*l,m=new G([5590598,4274484,9078395,5396826][t]);m.multiplyScalar(.28+1.36*n());let h=i.length/3,g=(n()-.5)*.069;for(let[e,t]of[[0,-1],[0,1],[.49,-.75],[.49,.75],[1,0]]){let n=u+d*(.59*e+.13*Math.sin(e*Math.PI)),o=t*f+e*g;i.push(r*n+c*o,p-e*e*d+.011*Math.sin(e*3.1),c*n-r*o);let l=.36+e*.82;a.push(m.r*l,m.g*l,m.b*l),s.push(.5+t*.5,e)}o.push(h,h+1,h+2,h+1,h+3,h+2,h+2,h+3,h+4)}let c=new Vi;c.setIndex(o);for(let[e,t,n]of[[`position`,i,3],[`color`,a,3],[`uv`,s,2]])c.setAttribute(e,new K(t,n));c.computeVertexNormals(),X(e,c,r)}function tm(e,t,n){let i=t===0,a=t===3,o=Y(e),s=ep[t],c=s.scale;o.scale.setScalar(c);let l=Qp(n,t),{steel:u,trim:d}=l,f=new ya({color:a?7339007:0xff8a39}),p=Y(o,0,.947,0),m=Y(p),h=Y(m,0,s.neck,-s.forward),g;i?(Hf(h,l),Uf(m,p,l)):(l.fire=f,l.voidMat=Ef(460036,.04,.96),l.bone=Ef(a?0xa29070:0xc8b595,.12,.69,{map:n.rock,normalMap:n.pittingN,normalScale:new U(.91,.91),side:2}),l.bone.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
        vec3 grain=texture2D(map,vMapUv).rgb;
        diffuseColor.rgb*=clamp(vec3(.115)+grain*3.24,.11,.83);
      `)},g=Ep(t,m,p,h,l),a&&em(m,t));let _=[-1,1].map(e=>i?qf(m,p,e,l):Sp(m,p,e,t,l));if(i){let e=Y(_[0].elbow,-.084,-.166,-.046);e.rotation.z=Math.PI/2,Q(e,u,[[-.023,.001],[-.023,.227],[.016,.234],[.045,.168],[.057,.077],[.094,.044],[.101,.002]],{steps:48,etch:9});for(let[t,n]of[[.232,.012],[.195,.035],[.083,.057]])kf(e,d,0,n,0,t,.005).rotation.x=Math.PI/2;for(let t=0;t<18;t++){let n=t*Math.PI/9;X(e,new hs(.0065,0),d,.214*Math.sin(n),.031,.214*Math.cos(n))}}let v=Y(_[1].hand,0,-.055,0),y=i?null:Yp(v,_[0].hand,t,l);i&&Dp(v,-s.tip[2],l,n);let b=Y(v,...s.tip),x=t===1?()=>{}:$p(m,t,n),S=!i&&Gp(h,t,l),C=u.color.clone(),w=d.color.clone(),T=new G;Lf(o,u,t),jf(o,!0);let E=[],D=[];o.traverse(e=>{if(!e.isMesh)return;let t=e.material===d||e.material===l.burnish;t||e.material.vertexColors||e.material===l.leather?(e.layers.set(1),(t||e.material.vertexColors)&&(e.castShadow=!1)):D.push(e),!i&&(t||e.material.vertexColors)&&e.parent!==h&&e.parent.parent!==v&&e.parent.parent!==m&&E.push(e)});let O=vp({limbs:_,head:h,root:o,pivot:p,chest:m,blade:v,tip:b,cape:x,id:t}),k=i?null:kp(o,t,[p,h,_[0].arm,_[1].arm,_[0].hand,_[1].hand,_[0].shin,_[1].shin,b]),A=0,j=!1,M,N=-1;return{root:o,pivot:p,limbs:_,tip:b,blade:v,update(e,n,a,s=0,l=!1){let p=!i&&!e.active&&e.action===`idle`&&s>13;if(p!==j){j=p;for(let e of D)e.layers.set(+!!p)}if(p&&e===M&&n>=N&&n-N<1/15)return;if(M!==e&&(M=e,N=-1,!i)){let t=e.region??0;S(t,e.champion),T.set(r[t].color),u.color.copy(C).lerp(T,e.champion?.58:t?.27:0),d.color.copy(w).lerp(T,e.champion?.7:t?.49:0)}if(O(e,n,a,l),!o.visible)return;if(n!==N){A=e.phase===2?Math.min(1,A+Math.max(0,Math.min(.08,n-N))*1.12):0;let t=e.action===`dead`?e.t:0;g?.(A*A*(3-2*A)*(1-F(t,.19,.97)),n),y?.(n,Math.min(1,e.speed/2.2)),k?.(t),N=n}for(let e of E)e.visible=s<11*c;let m=e.hit>0;u.emissive.setHex(e.flash>0?0xcc5429:e.phase===2?869974:0),u.emissiveIntensity=e.flash>0?e.flash*.55:.22,i||(e.region&&!m?f.color.copy(T).multiplyScalar(e.champion?3.3:1.9):f.color.setHex(e.phase===2||t===2?5634815:m?0xff5c18:0xffc373),e.action===`dead`&&f.color.multiplyScalar(1-F(e.t,.15,.81)))}}}function nm(e,t){let n=3*t.length,r=new _s(1,1);r.rotateX(-Math.PI/2);let i=new Ya(new Float32Array(n),1);r.setAttribute(`strength`,i);let a=new ro(r,new As({transparent:!0,depthWrite:!1,vertexShader:`
      attribute float strength;
      varying vec3 patchUV;
      void main(){
        patchUV=vec3(uv*2.-1.,strength);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 patchUV;
      void main(){
        float a=max(0.,1.-dot(patchUV.xy,patchUV.xy));
        gl_FragColor=vec4(0.,0.,0.,a*a*a*patchUV.z);
      }`}),n);a.frustumCulled=!1,a.renderOrder=-2,e.add(a);let o=new dr,s=new W,c=new W,l=new W(0,1,0),u=new Vn;function d(e,t,n,r){s.y=.008,o.compose(s,u,c.set(t,1,n)),a.setMatrixAt(e,o),i.setX(e,r)}return e=>{let n=0;for(let r=0;r<t.length;r++){let{root:i,pivot:a,limbs:o}=t[r];if(!i.visible)continue;let c=e[r],f=c.action===`dead`?1-F(c.t,1.12,1.45):1,p=i.scale.x;u.setFromAxisAngle(l,i.rotation.y),a.getWorldPosition(s);let m=1-F(s.y/p,.32,1);d(n++,1.57*p,1.78*p,f*(.42+.38*m));for(let{ankle:e,shin:t}of o){c.id&&c.action===`dead`&&c.t>.86?t.getWorldPosition(s):e.localToWorld(s.set(0,-.072,-.067));let r=F(s.y/p,.01,.26);d(n++,p*(.49+.18*r),p*.83,f*(.74-.71*r))}}a.count=n,a.instanceMatrix.needsUpdate=i.needsUpdate=!0}}function rm(e,t){e.onBeforeCompile=e=>{e.uniforms.pores={value:t.pitting},e.vertexShader=`varying vec3 masonry;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    masonry=(modelMatrix*vec4(transformed,1.)).xyz;
   `),e.fragmentShader=`varying vec3 masonry;uniform sampler2D pores;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
    #include <roughnessmap_fragment>
    vec2 planar=vec2(masonry.x+masonry.z*.611,masonry.y+.282*masonry.z);
    vec3 age=texture2D(pores,planar*vec2(.53,.126)).rgb;
    float runnel=texture2D(pores,planar*vec2(.23,.038)+age.gb*.042).r;
    float cracks=1.-smoothstep(.052,.23,texture2D(map,vMapUv).g);
    float moss=smoothstep(.069,.26,age.g+age.r*.67)*(.39+.61*cracks);
    float damp=1.-smoothstep(.34,3.4,masonry.y+age.g*3.);
    float soot=1.-smoothstep(.49,1.89,length(vec2(abs(masonry.x)-5.16,mod(masonry.z-3.5+5.,10.)-5.)));
    float lichen=smoothstep(.066,.26,runnel*.76+age.g*.87+cracks*.036);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.22,.29,.17),max(moss*(.53+damp*.47),lichen));
    diffuseColor.rgb*=mix(1.,.45,smoothstep(.035,.21,age.r+cracks*.11));
    diffuseColor.rgb+=vec3(.052,.049,.032)*smoothstep(.19,.36,age.g+runnel*.5)*cracks;
    diffuseColor.rgb*=1.-.29*damp-.38*soot*smoothstep(.5,1.4,masonry.y)*(1.-smoothstep(1.6,4.2,masonry.y));
    roughnessFactor=clamp(roughnessFactor-.28*damp+.19*moss,.37,1.);
   `)}}function im(e){let t=Nf(496),n=Mf(256,768,(e,n,r)=>{e.fillStyle=`#fff`,e.fillRect(0,0,n,r),e.fillStyle=`black`;for(let i=0;i<290;i++){let i=t()*n,a=t()**3*320;e.beginPath(),e.ellipse(i,r-a,t()*3,3+t()*10,.21*t(),0,J),e.fill()}for(let i=0;i<52;i++){let i=t()*n,a=34+t()**3*186;e.beginPath(),e.moveTo(i-6,r),e.lineTo(i+1,r-a),e.lineTo(i+8,r),e.fill()}});return Ef(0xd1ae96,.02,.89,{map:e.seraph,alphaTest:.45,alphaMap:n,side:2,normalMap:e.hideN,normalScale:new U(.36,.36)})}function am(e,t,n,r,i,a){for(let[i,a,o]of[[.056,.934,.112],[.146,.868,.072],[.511,.81,.05],[.59,.88,.069],[.64,.94,.033]])Of(e,r,t,i,n,a,o,a);for(let r=0;r<4;r++){let o=r*J/4,s=Math.sin(o),c=Math.cos(o),l=(e,r,i)=>[t+s*i+e*c,r,n+c*i-e*s];for(let t of[-1,1])Z(e,a,l(t*.34,.18,.404),l(t*.34,.505,.404),.031,.022),Z(e,i,l(t*.14,.72,.16),l(t*.304,1.04,.223),.016,.022);let u=kf(e,i,...l(0,.342,.405),.142,.012);u.rotation.y=o;for(let t=0;t<4;t++){let n=t*J/4,r=kf(e,i,...l(Math.cos(n)*.072,.342+Math.sin(n)*.072,.41),.059,.008);r.rotation.y=o}}Af(e,i,t,.672,n,[[0,.264],[.029,.258],[.044,.194],[.116,.206],[.164,.248],[.18,.228]],.036,26);for(let[r,o]of[[.838,.25],[1.05,.328],[1.139,.373]])kf(e,r>1.1?a:i,t,r,n,o,.022).rotation.x=Math.PI/2}function om(e,t,n,r,i,a){for(let o of[-1,1])for(let s=0;s<5;s++){let c=n+(s-2)*a*.34,l=r+o*a*1.021,u=i-a*2.31;Of(e,t,c,u-a*.56,l,.185*a,a*1.21,.05*a),Z(e,t,[c,u,l],[c,u+.269*a,l],a*.128,0,4)}}function sm(e,t,n,r,i,a){let{stone:o,block:s,iron:c,gilt:l,glow:u,halo:d,rock:f,tree:p,shard:m,pillar:h,cap:g,lamps:_,flame:v,r:y}=a,{side:b,depth:C,axis:T,id:E}=e,O=T*4,k=Y(t),A=Y(t),j=Y(t),M=Ef(9011577,.31,.63,{map:i.pitting,normalMap:i.pittingN}),N=Ef([0x9d2825,0xb63617,5541834,3968625,0xd49035,7754934][E],.14,.73,{map:i.seraph,side:2}),ee=Ef(0xcab79e,.15,.72,{map:i.cantor,bumpMap:i.cantor,bumpScale:.04}),P=new ya({color:new G(0xff9b42).multiplyScalar(2.15)}),te=Ef([2506570,3612182,6591927,674110,0xc99462,3681367][E],.31,.36,{map:i.rock,normalMap:i.rockN}),ne=X(r,new _s(338,320),te,0,E===5?-25:-3.6,-30);ne.rotation.x=-Math.PI/2;let re=ne.geometry.attributes.uv;for(let e=0;e<re.count;e++)re.setXY(e,re.getX(e)*39,re.getY(e)*36);let ie=new Map;function F(e,t,n,r,i,a,o=0xffffff){let s=e[Math.floor(y(0,e.length))];ie.has(s)||ie.set(s,[]);let c=new Rr;c.position.set(t,n,r),c.rotation.y=a,c.scale.setScalar(i),c.updateMatrix(),ie.get(s).push([c.matrix,o])}let[ae,oe,se]=i.scenery,ce=[0xa29b68,0xe66b38,0xb0deff,8847291,0xeeb969,0xca96eb][E];function le(e,t,n,r,i,a,o,s){let c=Of(e,t,n,r,i,a,o,s),l=c.geometry.attributes.uv;for(let e=0;e<l.count;e++){let t=Math.floor(e/8);l.setXY(e,l.getX(e)*(t===0?s:a)/2.5+n*.24,l.getY(e)*(t===1?s:o)/2.5+(r+i)*.12)}return c}function ue(e,t,n,r,i,a=0){for(let[o,s]of[[1,M],[.91,l],[.31,u]])kf(e,s,t,n,r,i*o,.04*i).rotation.y=a;for(let o=0;o<8;o++){let s=o*J/8,c=e=>[t+Math.sin(s)*e*Math.cos(a),n+Math.cos(s)*e,r-Math.sin(s)*e*Math.sin(a)];Z(e,l,c(i*.29),c(i),.047,.085,5),kf(e,M,...c(i*.63),i*.235,.037).rotation.y=a}}let de=[];function fe(e,n,r,i=1.42){Z(e,M,[n,-.18,r],[n,i-.35,r],.236,.103),Z(e,c,[n,i-.39,r],[n,i,r],.127,.35);for(let t=0;t<6;t++){let a=t*J/6;Z(e,l,[n,i-.49,r],[n+Math.sin(a)*.39,i+.17,r+Math.cos(a)*.39],.055,.017,4)}Z(e,l,[n,i-.08,r],[n,i,r],.35,.36),Z(e,P,[n,i,r],[n,i+.22,r],.28,.017);let a=X(t,new _s(1.14,1.27),v,n,i+.46,r);a.castShadow=a.receiveShadow=!1;let o=new fa(d);o.position.set(n,i+.23,r),o.scale.setScalar(3.85),t.add(o),de.push([o,a]),_.push(o)}function I(e,t,n,r,i,a){for(let[o,c,u]of[[s,.28,i],[l,.047,i-.3]]){let i=X(e,new bs(u,c,5,16,Math.PI),o,t,r,n);i.rotation.y=a}}function pe(e,t,n,r,i,a){let o=new _s(a*.34,a,4,7),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setZ(e,.12*Math.sin(e*2.55)+.07*Math.cos(e)),e>=35&&s.setY(e,s.getY(e)-.45*(1-Math.abs(e-37)/2));o.computeVertexNormals(),X(e,o,N,t,n,r).rotation.y=i;let c=Math.cos(i)*a*.224,u=-Math.sin(i)*a*.224;Z(e,l,[t-c,n+a*.5,r-u],[t+c,n+a*.5,r+u],.046)}function me(e,t,n,r){le(A,s,e,n*.5-1,t,r,n+2,r);for(let i of[.38*n,.75*n,n])le(A,o,e,i,t,r+.7,.37,r+.7),Of(A,l,e,i+.21,t,r+.73,.063,r+.73);for(let i of[-1,1]){for(let a of[-1,1]){let s=e+i*r*.47,l=t+a*r*.47;Z(A,o,[s,0,l],[s,n+1,l],.54,.37,8),Z(A,c,[s,n,l],[s,n+3.1,l],.65,.02,6)}for(let a=0;a<3;a++)for(let o of[-.19,0,.19]){let s=e+r*o,l=t+i*r*.505,d=n*(.23+a*.29);Of(A,c,s,d,l,.6,2.55,.11),Of(A,a===1?u:P,s,d,l+i*.081,.21,1.9,.075)}}E===4?X(A,new ys(r*.55,15,10),l,e,n,t).scale.y=1.26:Z(A,c,[e,n,t],[e,n+1.57*r,t],r*.73,.045,8);for(let i=0;i<8;i++){let a=i*J/8;Z(A,l,[e+Math.cos(a)*r*.73,n,t+Math.sin(a)*r*.73],[e,n+r*1.59,t],.09,.02,5)}}function he(e,t,n,r,i,a){let u=Math.cos(i),d=-Math.sin(i),f=(r,i,a,o,s)=>le(e,r,t,i,n,Math.abs(u)>.5?a:s,o,Math.abs(u)>.5?s:a);for(let i of[-1,1]){let a=t+i*u*r*.5,o=n+i*d*r*.5;Z(e,s,[a,-.4,o],[a,5.1,o],.43,.32);for(let t of[.34,4.63,5.1])Z(e,M,[a,t,o],[a,t+.19,o],.48,.48)}let p=e===j?.43:1;for(let a of[s,l]){let o=X(e,new bs(r*.5-(a===s?0:.3),a===s?.31:.067,6,20,Math.PI),a,t,4.84,n);o.scale.y=p,o.rotation.y=i}let m=4.84+r*.5*p;if(a>m&&f(s,(a+m)/2,r+.58,a-m,1.35),f(l,m,r+.78,.13,1.46),f(o,a,r+.81,.36,1.55),r>=10&&a>10){let s=t-d*.76,l=n+u*.76;for(let t of[-1,1]){let n=s+t*u*(r*.5-.1),o=l+t*d*(r*.5-.1);Z(e,M,[n,4.86,o],[n,a+.9,o],.4,.32,7),Z(e,c,[n,a+.9,o],[n,a+3,o],.63,.018,6),a>14&&pe(e,n-t*u*1.33,a-2.62,o-t*d*1.33,i,4.26)}for(let r=-4;r<=4;r++)Of(e,o,t+u*r*1.37,a+.52,n+d*r*1.37,.72,1.11,.73);e===j&&ue(e,s,9.45,l,1.72,i)}for(let a of[-1,1])fe(e,t+u*a*(r*.5-.32)+Math.sin(i)*.39,n+d*a*(r*.5-.32)+Math.cos(i)*.39)}let ge=0,_e=0;for(let t of e.cells.values()){let{x:i,z:a,zone:d}=t,_=S(d),v=w(d),b=[`court`,`throne`,`gallery`,`gate`].includes(d),C=_?j:b?A:n,T=_?6.9:d===`throne`?13:9.4;if(v&&(le(C,o,i,T+.28,a,4.01,.56,4.01),(t.i+t.j)%2==0))for(let e of[-1,1])Z(C,M,[i-2,T,a+e*2],[i+2,T,a-e*2],.12,.12,6);for(let[t,S]of x){if(D(e,i+t*4,a+S*4))continue;ge++;let x=(e,n)=>[i+t*(2+n)+S*e,a+S*(2+n)-t*e],[w,k]=x(0,0),A=Math.atan2(-t,-S),j=(e,n,r,i,a,o=0)=>{let[s,c]=x(0,o);le(C,e,s,n,c,t?a:r,i,t?r:a)};if(v||b){j(s,T*.5-1,4.29,T+2,.54,.23),j(o,.35,4,.64,.32,.025),j(M,.79,4,.106,.38),j(M,T-.25,4,.5,.74,.21);let[e,n]=x(1.85,-.01);Z(C,o,[e,.65,n],[e,T-.1,n],.32,.23,7);for(let t of[1.04,4.2,T-.7])Z(C,l,[e,t,n],[e,t+.13,n],.328,.32,7);if(b)for(let e=-1;e<=1;e++){let[t,n]=x(e*1.38,.21);Of(C,o,t,T+.44,n,.75,1,.75)}let[r,f]=x(0,-.18);if(ge%4==0)X(C,new _s(2.78,4.21),ee,r,3.1,f).rotation.y=A,I(C,r,f,4.17,1.41,A);else if(ge%3==0&&b)pe(C,r,4.4,f,A,5.64);else{I(C,r,f,3.97,1.86,A);for(let e of[-1,1]){let[n,r]=x(e*.61,-.065);Of(C,c,n,3.03,r,t?.103:.61,2.34,t?.61:.103),Of(C,_?P:u,n-t*.073,3.06,r-S*.073,t?.055:.127,1.86,t?.127:.055)}}if(ge%3==0&&fe(C,...x(-.85,-.28)),d!==`passage`&&ge%4==1&&b&&!(d===`throne`&&a<-94&&Math.abs(i-O)<4)){let[e,t]=x(.09,-.1);le(C,M,e,.205,t,1.14,.46,1.14),F(ae,e,.42,t,3.48,A)}if(_)for(let e=0;e<3;e++){let[e,t]=x(y(-1.8,1.8),-.064);Z(C,o,[e,T,t],[e,y(4.1,6.74),t],.36,.017,5)}}else{j(s,-1.9,4.04,4.42,.64,.28),j(o,.37,4.01,.16,.77,.24);let[u,_]=x(0,2);if(d!==`passage`&&ge%3==0&&fe(C,...x(-.96,.09)),d===`passage`&&(j(l,.55,4,.096,.26),j(c,.78,4,.09,.1),Z(C,l,[w,.31,k],[w,1,k],.086,.053,6)),d!==`passage`&&ge%4==1&&!(Math.abs(i)<5&&a<=0&&a>-38)){let[e,t]=x(.97,.4);le(C,o,e,.67,t,1.55,1.49,1.55),F(ae,e,1.38,t,y(2.63,5.84),A)}let[v,b]=x(y(-1.51,1.51),-.29);if(F(oe,v,-.05,b,y(.35,1.13),y(0,J),ce),F(se,w,-.19,k,y(.68,1.51),y(0,J)),d!==`passage`&&!(Math.abs(u)<7&&_<1&&_>-40)&&!D(e,u+t*4,_+S*4)&&!D(e,u+S*4,_-t*4)&&!D(e,u-S*4,_+t*4)){if(_e++,E===1&&_e%2==1&&p(u,_,y(5,11),t||1),E===2)for(let e=0;e<4;e++)m(n,u+y(-.72,.72),_+y(-.56,.58),y(.83,8.14),y(.23,.95),t*1.25);if(E===3)for(let e=0;e<3;e++)g(u+y(-.9,.9),_+y(-.8,.8),y(.8,6.4));E!==4&&E!==5&&E||_e%3!=0||h(n,u,_,y(2,10),1.47),E===5&&f(r,o,u+t*2,y(3,12),_+S*2,1.33,1.81,1.24),E!==5&&F(se,u,-1.6,_,y(3.5,5.6),y(0,J))}}if(ge%2==0)for(let e=0;e<5;e++){let[e,t]=x(y(-1.7,1.7),y(-1.38,-.24));f(C,o,e,.027,t,y(.062,.19),.079,.14)}}}he(A,O,-44,12,0,16.5),ue(A,O,13.33,-43.24,2.53);for(let e of[-1,1]){me(O+e*10,-44,E===5?23:19,6.24),me(O+e*18,-95,24,5.66),pe(A,O+e*10,9,-40.69,0,7),he(A,O+e*14,-56,4,Math.PI*.5,9.5);for(let t of[-64,-77,-92]){let n=O+e*13.49;le(A,M,n,.21,t,1.85,.52,1.9),F(ae,n,.45,t,5.85,-e*1.12),fe(A,n,t+1.65)}}he(A,O,-68,12,0,12.4),ue(A,O,8.03,-97.46,3.72),le(A,c,O,2.23,-97.55,2.48,4.8,.64),Of(A,N,O,2.38,-97.18,1.71,3.35,.15),le(A,M,O,.44,-97.35,3,.85,1.26),Of(A,l,O,.86,-97.32,3.1,.14,1.37);for(let e of[-1,1]){pe(A,O+e*5.54,7.59,-97.17,0,8),fe(A,O+e*3.67,-97.32,2);for(let t=0;t<4;t++){let n=O+e*(1.09+.39*t),r=5.8-.75*t;Z(A,c,[n,.04,-97.22],[n,r,-97.22],.23,.14,7),Z(A,l,[n,r,-97.22],[n,r+.95,-97.22],.27,.01,6);for(let e of[1.31,r-.32])Z(A,l,[n,e,-97.22],[n,e+.12,-97.22],.26,.27,7)}}ue(A,O,3.6,-96.96,.69);for(let e of[-88,-56,8]){let t=e===8?0:O;for(let n of[5.25,5.48,6.17])kf(k,l,t,.016,e,n,.033).rotation.x=Math.PI*.5}let ve=C*4,ye=Y(t,b*74,0,ve);le(ye,s,0,3.47,0,.45,7,4),ue(ye,-b*.26,2.54,0,1.19,-b*Math.PI*.5);let be=Y(t,e.returnGate.x,0,-72);le(be,s,0,4.76,0,.43,9.56,4),ue(be,-b*.26,2.54,0,1.19,-b*Math.PI*.5),jf(be),jf(ye),he(j,b*46,ve,12,-b*Math.PI*.5,11.5);for(let e of[-1,1]){for(let t of[50,58,67,73]){let n=ve+e*10.66;f(r,o,b*t,3.1,n,2.18,5.6,1.22)}fe(j,64*b,ve+e*9.46)}for(let e=0;e<44;e++){let t=e*J/44,n=110*Math.cos(t),i=-34+86*Math.sin(t);(E===5||E===0)&&e%2?h(r,n,i,y(4,23),y(2,5)):f(r,o,n,-4,i,y(5,11),y(7,26),y(4,9))}for(let[e,n]of ie){let r=new ro(e.geometry,e.material,n.length);r.castShadow=ae.includes(e),r.receiveShadow=!0,n.forEach(([e,t],n)=>{r.setMatrixAt(n,e),r.setColorAt(n,new G(t))}),t.add(r)}for(let e of[k,A,j])jf(e);let xe=null,L=!0;return{move(e,t,n){n?xe===null&&(xe=L?e-1:e):xe=null;let r=n?Math.max(0,Math.min(1,(e-xe)/.85)):0;ye.position.y=7.3*r*r*(3-2*r),be.position.y=ye.position.y,be.visible=ye.visible=ye.position.y<7,L=!1;for(let[e,n]of de){let r=t.x-e.position.x,i=t.z-e.position.z;e.visible=n.visible=r*r+i*i<484}},dispose(){for(let e of[M,N,ee,P,te])e.dispose()}}}var cm=[[4344144,0xffdc9c,0x9a9188,7106678,0xffffff,0xff7026],[6898238,0xffac60,8147270,0xa57c5b,0xffa875,0xff491e],[5865617,0xc8efff,8567775,0xbaceec,9494527,5431295],[2638919,0xa5f7bc,5469036,5468776,7334842,5701556],[0xb78557,0xffd492,0xe6a963,0xecc68b,0xffcc75,0xff943e],[4077661,0xc6aaff,8222364,6577797,0xb984ff,0xae6bff]];function lm(e,[t,n,r],i,o){let s=new Map,c=new Rr;function l(e,t,n,r,i,a,l,u){let d=e[Math.floor(o(0,e.length))];s.has(d)||s.set(d,[]),c.position.set(t,n,r),c.rotation.set(l,a,0,`YXZ`),c.scale.setScalar(i),c.updateMatrix(),s.get(d).push([c.matrix.clone(),u])}let u=[0,0xff8452,9689855,8847312,0xdd9844,0xb698fa][i];for(let e of[-1,1]){for(let t=0;t<40;t++){let s=19-t*1.46+o(-.6,.6),c=a(i,s),d=e*(c-o(.15,1.24));(i===1||i===3||t%3==0)&&l(n,d,-.05,s,o(.32,1.24),o(0,J),o(-.18,.18),u);let f=o(.4,1.35);l(r,d+e*.23,-f*.13,s+.45,f,o(0,J),o(-.2,.24),cm[i][4]),t%3==0&&l(r,e*(c+4),-1.18,s,o(4.6,9),o(0,J),o(-.14,.22),cm[i][4])}for(let n of[e>0?8:3.3,e>0?-13:-20,-34]){let r=(i>=4?7:4.3)*o(.85,1.26);l(t,e*(a(i,n)+1.28),-.1,n,r,-e*o(.74,1.47),.02,cm[i][4])}}for(let[n,r]of s){let i=new ro(n.geometry,n.material,r.length);i.castShadow=t.includes(n),i.receiveShadow=!0,r.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,new G(t).multiplyScalar(1.32))}),e.add(i)}}function um(e,t,n,i,o,s){let c=Y(e),l=Y(c),u=Y(c),d=Nf(9342+n*367),f=(e,t)=>e+(t-e)*d(),p=Ef(cm[n][2],.12,.75,{map:t.rock,normalMap:t.rockN}),m=Ef(cm[n][2],.18,.67,{map:t.stone,normalMap:t.stoneN}),h=Ef(4273728,.73,.44,{normalMap:t.pittingN}),g=Ef(n===2?9551052:0xce9e5a,.76,.34,{normalMap:t.pittingN}),_=new ya({color:new G(r[n].color).multiplyScalar(2.9)}),v=Ef(n===1?6043440:n===3?0xb8aa85:5789530,.01,.87,{map:t.rock,normalMap:t.rockN}),y=Ef(n===1?0xbb391c:2591092,.06,.71,{map:t.rock,side:2,emissive:n===1?4460804:80940}),b=Ef(n===2?7977960:0xa482f1,.32,.24,{map:t.rock,normalMap:t.rockN,normalScale:new U(.4,.4),emissive:n===2?399401:1445682,flatShading:!0});b.onBeforeCompile=e=>{e.vertexShader=`varying vec3 frost;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      frost=(modelMatrix*vec4(transformed,1.)).xyz;
      #include <project_vertex>`),e.fragmentShader=`varying vec3 frost;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 grain=vec2(frost.x*.53+frost.z*.44, frost.y*.25-frost.x*.13);
      vec3 vein=texture2D(map,grain).rgb;
      float f=smoothstep(.08,.36,vein.r+texture2D(map,grain.yx*2.3).r*.3);
      diffuseColor.rgb*=.13+f*.69+smoothstep(.4,8.,frost.y)*.32;
      diffuseColor.rgb+=smoothstep(3.,9.,frost.y+f*4.)*vec3(.095,.12,.12);
    `)};let x=new Qi({color:cm[n][5],map:i,transparent:!0,depthWrite:!1,blending:2}),S=[];rm(m,t),n===1&&rm(v,t);let C=new Vo(1,1),w=C.attributes.position;for(let e=0;e<w.count;e++){let t=new W().fromBufferAttribute(w,e),n=.95+.14*Math.sin(t.x*9+t.y*3)*Math.cos(t.z*6);w.setXYZ(e,t.x*n,t.y*n,t.z*n)}C.computeVertexNormals();function T(e,t,n,r,i,a,o,s){let c=X(e,C,t,n,r,i);return c.scale.set(a,o,s),c.rotation.set(f(-.17,.17),f(-1,1),f(-.26,.26)),c}function E(e,t,n){let r=new fa(x);r.position.set(e,t,n),r.scale.setScalar(3.7),c.add(r),S.push(r),X(l,new gs(.102),_,e,t,n).scale.y=2.25;for(let r of[-1,1]){let i=[e+r*.227,t-.05,n];Z(l,h,[e,t-.32,n],i,.053,.029,5),Z(l,g,i,[e,t+.32,n],.027,.011,5),kf(l,g,e,t+r*.25,n,.126,.024).rotation.x=Math.PI*.5}Z(l,h,[e,t+.27,n],[e,t+.63,n],.082,.004,6),Z(l,p,[e,-.14,n],[e,.64,n],.26,.145,7),Z(l,g,[e,t-.26,n],[e,t-.37,n],.19,.06),Z(l,h,[e,-.19,n],[e,t-.33,n],.13,.058),kf(l,g,e,t,n,.38,.022)}function D(e,t,n,r,i,a){let o=f(-.35,.08),s=[t,o,n],c=[t+a*.74,o+r*.74,n+.12];Z(e,b,s,c,i,i*.83,5),Z(e,b,c,[t+a,o+r,n+.13],i*.83,.001,5),r>2&&Z(e,_,s,[t+a*.76,o+r*.73,n+i*.87],.013,.026,4)}function O(e,t,r,i,a){let o=Of(e,m,t,i*.46,r,a,i,a).geometry.attributes.uv;for(let e=0;e<o.count;e++)o.setY(e,o.getY(e)*i*.52);for(let n of[.04,.82,.95])Of(e,p,t,i*n,r,a*1.23,.25,a*1.23),Of(e,g,t,i*n+.15,r,a*1.26,.045,a*1.26);for(let n of[-1,1])Of(e,h,t+n*a*.39,i*.45,r+a*.502,.06,i*.75,.055);let s=n===5?a*1.92:a*1.26,c=i*.95+.14;Z(e,m,[t,c,r],[t,c+s,r],.74*a,.055,8);for(let n=0;n<8;n++){let i=J*n/8,o=Math.sin(i)*a,l=Math.cos(i)*a;Z(e,g,[t+o*.74,c,r+l*.74],[t,c+s,r],.052,.019,5)}Z(e,g,[t,c+s-.12,r],[t,c+s+.62,r],.11,.002,6);for(let n of[-1,1]){let o=t+n*a*.46;for(let t of[-1,1]){let n=r+t*a*.46;Z(e,p,[o,0,n],[o,i*.83,n],.16,.114),Z(e,g,[o,i*.83,n],[o,i*.94,n],.135,.016)}let s=r+n*(a*.5+.018);Of(e,h,t,i*.64,s,a*.33,i*.26,.065),Of(e,_,t,i*.66,s+n*.039,.057,i*.157,.024),kf(e,g,t,i*.73,s+n*.062,a*.113,.027)}}let k=new Ps({map:t.oak,alphaTest:.46,side:2,emissive:5837571,emissiveMap:t.oak}),A=new _s(1,1,2,2);A.attributes.position.setZ(4,.14);function j(e,t){let n=X(l,A,k,...e);n.rotation.set(f(-1.6,1.55),f(-2,2),f(-1.4,1.4)),n.scale.set(t,t*.76,t)}function M(e,t,n,r){let i=[e-r*f(.1,1.1),n,t+.4];Z(l,v,[e,-.4,t],i,.69,.15,9);for(let i=0;i<7;i++){let a=i*J/7;Z(l,v,[e+Math.sin(a)*1.32,-.19,t+Math.cos(a)*1.32],[e,1.34,t],.25,.31,6);let o=[e+Math.cos(a)*2.32,n*f(.62,1.08),t+Math.sin(a)*2.9],s=[e,n*f(.31,.62),t];Z(l,v,s,o,.265,.079,6);let c=[o[0]-r*f(.25,1.69),o[1]+f(.39,2.03),o[2]+.65];Z(l,v,o,c,.11,.025,5);for(let e=0;e<3;e++)j(c,f(2.2,4.3));for(let e=0;e<5;e++){let e=[o[0]+f(-2,2),o[1]+f(-.4,1),o[2]+f(-1.8,1.8)];Z(l,v,o,e,.053,.002,4),j(e,f(1.43,2.9))}}}function N(e,t,n){let r=n*f(.31,.53);Z(l,v,[e,0,t],[e,n,t],n*.16,n*.052,9);let i=X(l,new ys(r,14,6,0,J,0,Math.PI/2),y,e,n,t);i.scale.y=.65;let a=X(l,new zo(r*.99,r*.39,18),v,e,n-.194*r,t);if(a.rotation.x=Math.PI,kf(l,_,e,n-.03,t,r*.93,.017).rotation.x=Math.PI/2,n>1.5)for(let i=0;i<14;i++){let a=i*J/14,o=Math.cos(a)*r,s=Math.sin(a)*r;Z(l,g,[e,n-r*.37,t],[e+o,n,t+s],.019,.031,4);let c=f(.12,1.41);Z(l,y,[e+o,n,t+s],[e+o+.03,n-c,t+s],.024,.003,4),X(l,new gs(.044),_,e+o,n-c,t+s)}}let ee=Y(c,-17,9,-39),P;if(o)P=sm(o,c,l,u,t,{stone:p,block:m,iron:h,gilt:g,glow:_,halo:x,rock:T,tree:M,shard:D,pillar:O,cap:N,lamps:S,flame:s,r:f});else{for(let e of[-1,1]){for(let t=-40;t<24;t+=1.44){let r=e*(a(n,t)+1.15);T(l,p,r,-.36,t,1.37,f(.61,1.96),1.83);for(let n=0;n<5;n++){let n=f(.13,.39);T(l,p,r-e*f(.29,1.05),.03,t+f(-.93,.93),n,n*f(.53,1.52),n)}let i=r+e*1.3;if(n===2)for(let n=0;n<3;n++)D(l,i+e*f(-.85,3),t+f(-1,1),f(.67,n===0?7:3.8),f(.19,1.07),e*f(-1.6,2.35));else if(n===3)f(0,1)>.44&&N(i,t,f(1.4,6.7)),N(r,t+.31,f(.51,1.48)),T(u,p,i+e*4,1,t,3.26,f(2,7),3.13);else if(n===5){let n=f(1.45,6.4);T(u,p,r+e*6,n,t,1.86,1.5,2.65),D(l,r,t,f(.6,1.6),.33,e*.39)}}for(let t=0;t<13;t++){let r=20-t*4.8,i=e*(a(n,r)+1.6);if(n===1){M(i+e*f(.16,2.29),r,f(6.5,12.6),e);for(let t=0;t<6;t++)j([i-e*f(1.1,1.83),f(.13,.46),r+f(-2,2)],f(.69,1.62))}if(n===4||n===5){if(O(l,i,r,n===5?5.7:t%3==2?f(3,6):f(8.6,11),n===5?.85:1.49),n===4&&t%3==0&&t<12){let t=e*(a(n,r-4.8)+1.6)-i,o=Math.hypot(4.8,t),s=Math.atan2(-t,4.8),c=X(l,new bs(o*.5,.28,7,23,Math.PI),p,i+t*.5,4.37,r-2.4);c.rotation.y=s+Math.PI*.5;for(let[e,n,a]of[[m,7.12,.68],[g,7.5,.083]])Of(l,e,i+t*.5,n,r-2.4,1.14,a,o).rotation.y=s}n===5&&(kf(l,g,i,8,r,1.13,.07).rotation.y=Math.PI/2)}t%2==1&&E(i-e*1.21,1.51,r)}for(let t=0;t<28;t++){let t=e*f(19,48),r=f(-76,28);n===1?Z(u,v,[t,-2,r],[t+f(-4,4),f(5,14),r+2],f(.3,1.6),.18):T(u,p,t,n===5?f(2,10):-3,r,f(2,7),n===5?f(.4,1.9):f(4,13),f(3,7))}}for(let e of[-1,1]){let t=e===1?-39.5:21.7;for(let e=-11;e<=11;e++){let r=e*1.1,i=.23+Math.abs(r)*.047+f(-.11,.23);n===1||n===3||n===2?T(l,p,r,-.06,t,.94,i,1.21):(Of(l,m,r,-.2,t,1.07,i+1,.82),Of(l,g,r,.31+i*.5,t,1.09,.034,.94)),Math.abs(e)%5==2&&E(r,1.16,t)}for(let r=-9;r<=9;r++){let i=r*5.6+1.3,a=t-e*(22+Math.cos(r*.47)*5),o=1.54+Math.abs(r)*.52+Math.sin(r*.6)*1.43;if((n!==5||r%3!=1)&&(Of(u,m,i,o-6.5,a,1.5,13,2),Of(u,p,i,o,a,2.03,.41,2.45),r%3!=0&&(Of(u,m,i+2.8,o-.45,a,5.6,.8,1.5),X(u,new bs(2.8,.47,5,14,Math.PI),p,i+2.8,o-3.42,a)),r%2!=0)){let t=f(.8,3.9);Z(u,p,[i,o,a],[i,o+t,a],.72,.54,8),Z(u,g,[i,o+t,a],[i,o+t+1.97,a],.77,0,8),Of(u,_,i,o+t-.55,a+e*.57,.16,.61,.13)}}}for(let e=-5;e<=5;e++){if(Math.abs(e)<4)continue;let t=e*.255,r=Math.sin(t)*10,i=Math.cos(t)*10;n===2?D(u,r,-43,i+1,1.57,r*.39):n===3?N(r,-43,i+2):n===1?M(r,-43,i+2,Math.sign(r)):O(u,r,-42,i+1,1.3)}if(n>=4){for(let e of[1,1.17,1.6])kf(ee,e===1?_:g,0,0,0,e*2.7,e===1?.044:.13);for(let e=0;e<24;e++){let t=e*J/24,n=Math.sin(t),r=Math.cos(t);Z(ee,g,[n*2.9,r*2.9,0],[n*(e%3?4.4:5.33),r*(e%3?4.4:5.33),0],.27,.004,4)}if(n===5)for(let e=0;e<4;e++)kf(ee,e%2?_:g,0,0,0,6+e,.047).rotation.set(e*.63,e*.71,0)}for(let e=0;e<540;e++){let t=f(-37,19),r=a(n,t)*f(.53,1)*(e%2?1:-1),i=X(l,new hs(f(.045,.18),0),n===1?y:p,r,.019,t);i.scale.set(.76,.18,1.5),i.rotation.y=f(0,J)}}for(let e of[u,l,ee])jf(e);for(let e of u.children)e.castShadow=e.receiveShadow=!1;return o||lm(c,t.scenery,n,f),{lamps:S,move(e,t,n){P?.move(e,t,n),ee.rotation.z=e*.039},dispose(){P?.dispose(),c.removeFromParent(),c.traverse(e=>{e.isInstancedMesh?e.dispose():e.isMesh&&e.geometry.dispose()});for(let e of[p,m,h,g,_,v,y,k,b,x])e.dispose()}}}function dm(e,t){return e<0&&t===11?2.18:e>0&&t===1?3.06:e<0&&t===-9?1.63:e>0&&t===-27?2.42:e<0&&t===-21.5?3.55:0}function fm(e,t,n,r,i,a,o,s){let c=new Ro(a*.96,a,o,18,2),l=c.attributes.position,u=J*s();for(let e=0;e<l.count;e++){if(l.getY(e)<o*.49)continue;let t=l.getX(e),n=l.getZ(e),r=Math.sin(t*29+n*51+u)*Math.cos(n*17-t*18);l.setY(e,l.getY(e)+t*.48-n*.31+a*.36*r)}return c.computeVertexNormals(),X(e,c,t,n,r+o/2,i)}function pm(e,{stone:t,trim:n,brick:r,roof:i,gilt:a},o){let s=Nf(7489),c=Y(e),l=(e,t)=>e+(t-e)*s(),u=[],d=[];function f(e,t,n,r){for(let i=0;i<r;i++){let r=J*s(),i=n*s()**.68,a=e+Math.sin(r)*i,o=t+Math.cos(r)*i*1.52,c=s()<.32,f=l(.013,c?.093:.143)*(1.15-.65*i/n),p=Math.min(.063,l(.11,.43)*f),m=c?l(-1,1)+.22*Math.sin(o):l(0,J),h=Math.sin(m)*f,g=Math.cos(m)*f,_=new G(c?s()>.5?0x9a6230:6635564:s()<.3?6578264:3222825);_.multiplyScalar(l(.44,1.23));let v=[a-h,.004,o-g],y=[a+h,.002,o+g],b=[a,p,o];for(let e of[-1,1]){let t=e*l(.22,.72),n=[a+g*t,.007,o-h*t];u.push(...v,...b,...n,...n,...b,...y);for(let e=0;e<6;e++)d.push(_.r,_.g,_.b)}}}function p(e,s,u,d){let f=Y(c,e,-.067,s);f.rotation.set(l(-.3,.31),-u*l(.35,1.15),l(-.51,.49)),f.scale.setScalar(d),Of(f,r,0,.365,0,.45,.75,.152),Of(f,n,0,.16,0,.54,.12,.24),Of(f,t,0,.724,0,.48,.043,.177);for(let e of[-1,1])Z(f,n,[.24*e,.73,0],[0,.94,0],.079,.047,5),Z(f,t,[e*.177,.18,.09],[e*.177,.714,.09],.023,.019,5);kf(f,a,0,.601,.078,.082,.011),Z(f,i,[0,.32,.082],[0,.69,.082],.021,.012,4);for(let e=0;e<4;e++)Of(f,i,0,.42-.046*e,.076,l(.089,.23),.011,.008);f.updateMatrix();for(let e of[...f.children])e.applyMatrix4(f.matrix),c.add(e);c.remove(f),o(e,s,d*1.24,d*.94)}for(let[e,t,n]of[[-4.66,15.9,5],[4.88,6.09,4],[4.49,-4.58,6],[-4.87,-12,3],[-10.97,-29,7],[11.5,-19,4]]){for(let r=0;r<n;r++)p(e-Math.sign(e)*l(-.24,.44),t+(r-n*.5)*.54,Math.sign(e),l(.59,1.31));f(e*.84,t,1.46,87)}for(let[e,i,a,u]of[[-4.61,11,1,2.69],[4.82,1,-1,1.89],[-4.74,-9,1,2.22],[11.76,-27,-1,3.7],[-11.72,-21.5,-1,3.22]]){let d=Math.sign(e),p=e+d*.46,m=d*(Math.abs(p)<6?4.76:11.67),h=i+a*u*.958,g=fm(c,t,p,.47-u/2,i,.456,u,s),_=new W(m-p,-.21,h-i).normalize();g.quaternion.setFromUnitVectors(new W(0,1,0),_),g.position.addScaledVector(_,u/2);for(let e=0;e<8;e++){let t=.451*Math.sin(J*e/8),r=.45*Math.cos(J*e/8);Z(c,n,[p+t,.47+r,i],[m+t,.26+r,h-a*l(.17,.63)],.064,.077,7)}for(let e of[.065,.17])kf(c,n,p+(m-p)*e,.47-.21*e,i+(h-i)*e,.5,.066).quaternion.setFromUnitVectors(new W(0,0,1),_);o((p+m)*.5,(i+h)*.5,2.72,u*1.86);for(let e=0;e<22;e++){let t=m-d*l(-.58,.81),i=h+l(-.85,.82),a=l(.08,.39);Of(c,e%3?r:n,t,a*.112,i,a*1.3,a*.65,a*l(.7,1.82)).rotation.set(l(-.25,.57),l(-3,3),l(-.6,.62))}f(m,h,2.4,143)}for(let e=0;e<26;e++){let t=l(-38,19);f((t<-15?10.6:4.42)*(e%2?1:-1)*l(.62,1.06),t,l(.61,2.17),Math.floor(l(16,57)))}f(3.38,16.37,2.29,174),f(-1.96,14.92,1.31,62),f(2.47,20.78,1.45,129),f(-3.27,20.36,1.73,110),jf(c);let m=new Vi;m.setAttribute(`position`,new K(u,3)),m.setAttribute(`color`,new K(d,3)),m.computeVertexNormals();let h=X(c,m,Ef(0xffffff,.01,.91,{side:2,vertexColors:!0}));h.castShadow=!1}function mm(e,t,{stone:n,trim:r,brick:i,gilt:a,roof:o}){let s=Nf(10614),c=(e,t)=>e+(t-e)*s(),l=Y(e),u=Y(e),d=Ef(0xcebc9f,.15,.81,{map:t.cantor,bumpMap:t.cantor,bumpScale:.017});rm(d,t);let f=Ef(3681831,.05,.96,{map:t.rock}),p=Ef(5263413,.05,.85,{side:2}),m=Ef(9724211,.08,.81,{side:2}),h=Ef(7889733,.66,.64,{map:t.stone,normalMap:t.pittingN,normalScale:new U(.25,.25)}),g=Y(e),_=new _s(.057,.116,2,1);_.attributes.position.setX(0,-.006),_.attributes.position.setX(2,.006),_.attributes.position.setZ(1,.02);function v(e,t,n,r,i){let a=[e,t,n],o,l=c(0,J);for(let d=1;d<=8;d++){o=[e+Math.sin(d*.8+l)*.073*i,t-r*d/8,n+Math.cos(d*.59+l)*.15],Z(u,f,a,o,.013-d*9e-4,.01-d*.001,4);for(let e=0;e<3;e++){let t=e/3,n=X(u,_,s()>.24?p:m,o[0]+c(-.052,.052),o[1]*(1-t)+a[1]*t,o[2]+c(-.07,.07));n.rotation.set(c(-.8,.8),c(0,3),c(-1,1)),n.scale.setScalar(c(.46,1.52))}a=o}}function y(e,t,o,s){let c=Y(l,e,0,t);c.rotation.y=o,c.scale.setScalar(s),Of(c,i,0,2.76,.47,1.32,3.16,.64),X(c,new _s(1.29,2.81),d,0,2.76,.799);for(let e of[-1,1]){let t=.69*e;Z(c,r,[t,1.21,.71],[t,4.23,.71],.096,.092),Z(c,n,[t,4.27,.71],[t,4.97,.71],.174,.007);for(let e of[1.26,1.42,4.12,4.24])Z(c,n,[t,e,.71],[t,e+.058,.71],.14,.14);Z(c,r,[t,4.27,.71],[0,4.87,.71],.13,.092),Z(c,a,[t,4.14,.8],[0,4.74,.8],.021,.035)}for(let[e,t]of[[1.21,1.75],[1.32,1.59],[4.21,1.66]])Of(c,r,0,e,.57,t,.101,.77);kf(c,h,0,4.46,.746,.17,.04),Z(c,h,[0,4.76,.71],[0,5.25,.71],.085,0),c.updateMatrix();for(let e of[...c.children])e.applyMatrix4(c.matrix),l.add(e);l.remove(c)}function b(e,t,n,r,i,a){let o=i,l=s()*J,u=a?4:3,d=[e,t,n];for(let e=1;e<=u;e++){o+=c(-.26,.26);let t=r*.023*(1-.83*(e-1)/u),n=[d[0]+r*Math.sin(o)*Math.cos(l)/u,d[1]+r*Math.cos(o)/u,d[2]+r*Math.sin(o)*Math.sin(l)/u];Z(g,f,d,n,t,t*.69,5),a&&e>=2&&b(...n,r*c(.38,.7),c(.44,1.28)*(e%2?-1:1),a-1),d=n}}function x(e,t,n){for(let r=0;r<=34;r++){let i=r/34,a=e.map((e,n)=>e+(t[n]-e)*i),o=X(l,new bs(.082,.019,4,8),h,a[0],a[1]-Math.sin(i*Math.PI)*n,a[2]);o.scale.set(1,1.59,1);let s=new W(t[0]-e[0],t[1]-e[1]-Math.PI*n*Math.cos(Math.PI*i),t[2]-e[2]);o.quaternion.setFromUnitVectors(new W(0,1,0),s.normalize()),o.rotateY(r%2*Math.PI/2)}}for(let e of[-1,1]){for(let t=0;t<8;t++){let n=5.9*e,i=21-5*t;if(dm(e,i)){b(n+e*.47,.29,i,e<0?5.31:4.37,-.32*e,3);for(let t=0;t<9;t++)v(e*5.33,dm(e,i)-.32,i+c(-.56,.56),c(.52,1.49),e)}else{(e>0?[2,6,7]:[1,5]).includes(t)&&y(n,i,-e*c(.79,1.21),c(.93,1.08));for(let[e,t]of[[1.43,.608],[1.51,.62],[4.95,.591],[5.1,.576],[5.41,.64],[5.66,.631],[5.84,.743]])Z(l,e===5.1?h:r,[n,e,i],[n,e+.068,i],t,t+.039,16);if(t&&(t%2==0||dm(e,i+5))&&x([n,5.7,i],[n,dm(e,i+5)?.99:5.9,i+5],c(.72,1.78)),t%2==0||e===1)for(let t=0;t<6;t++)v(e*(5.18+s()*.15),5.75,i+c(-.6,.6),c(.69,4.1),e);if(t<7)for(let t=0;t<9;t++){let t=i-2.62+c(-1.85,1.85),n=c(.22,.87);Z(l,o,[e*5.18,.35,t],[e*5.18,n+.4,t],.026,.026,5),Z(l,h,[e*5.18,n+.39,t],[e*5.18,n+.54,t],.058,0,4)}}}for(let t=0;t<5;t++){let n=-16-5.5*t;if(!dm(e,n)){(t%2==0||e<0)&&y(12.85*e,n,-e*1.27,1.23);for(let t=0;t<7;t++)v(e*12.33,7.86,n+c(-.81,.81),c(1.4,5.6),e);t&&x([12.31*e,6.33,n],[12.31*e,dm(e,n+5.5)?1.03:6.33,n+5.5],1.8)}}for(let t=0;t<9;t++){let t=c(-42,21);b(e*((t<-15?17:9.35)+c(0,4)),-3.36,t,c(5.8,10),c(-.53,.58),3)}for(let t=0;t<170;t++){let t=c(-37,19),n=e*((t<-15?11.95:5.12)-s()**2*2),r=c(.15,.72);for(let e=0;e<6;e++){let e=X(u,_,s()>.58?m:p,n+c(-.13,.13),r*.27,t+c(-.12,.12));e.scale.set(c(.14,.39),c(2,5.9)*r,1),e.rotation.set(c(-.86,.86),s()*J,c(-.89,.89))}}}for(let e=0;e<4;e++){b(-3.77-e*.97,-1.05,23.2+e*.77,3.25+e*.74,-.51,3);for(let t=0;t<5;t++)v(4.8-e*.25,1.28,21.32+c(-.15,.08),c(.32,1.2),-1)}x([-4.3,1.5,21.38],[-.1,1.51,21.38],.79);for(let e of[-1,1]){let t=e*6.72,n=-38.45;y(t,-39,.08,1.32);for(let e of[-.6,.6])x([t+e*.3,7.08,n],[t+e*2.9,10.1,n],.7);Af(l,h,t,5.4,n,[[0,1.04],[.108,1.11],[.22,.96],[.4,.81],[1.21,.611],[1.34,.58],[1.45,.32],[1.46,0]],.009,48);for(let[e,r]of[[5.54,1.073],[5.73,.865],[6.59,.621],[6.78,.531]])kf(l,a,t,e,n,r,.035).rotation.x=Math.PI/2;Z(l,o,[t,5.1,n],[t,7.21,n],.075),kf(l,a,t,7,n,.224,.068)}jf(l),jf(u),jf(g),g.children.forEach(e=>e.castShadow=!1)}function hm(e){let t=new Map,n=new Map,r=e.clone();return gm(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function gm(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)gm(e.children[r],t.children[r],n)}var _m=class extends fc{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new wm(e)}),this.register(function(e){return new Tm(e)}),this.register(function(e){return new Em(e)}),this.register(function(e){return new Fm(e)}),this.register(function(e){return new Im(e)}),this.register(function(e){return new Lm(e)}),this.register(function(e){return new Om(e)}),this.register(function(e){return new km(e)}),this.register(function(e){return new Am(e)}),this.register(function(e){return new jm(e)}),this.register(function(e){return new Cm(e)}),this.register(function(e){return new Mm(e)}),this.register(function(e){return new Dm(e)}),this.register(function(e){return new Pm(e)}),this.register(function(e){return new Nm(e)}),this.register(function(e){return new xm(e)}),this.register(function(e){return new Rm(e,bm.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Rm(e,bm.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new zm(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Bc.extractUrlBase(e);a=Bc.resolveURL(t,this.path)}else a=Bc.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new hc(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Bm){try{a[bm.KHR_BINARY_GLTF]=new Um(e)}catch(e){r&&r(e);return}i=JSON.parse(a[bm.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new hh(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case bm.KHR_MATERIALS_UNLIT:a[t]=new Sm;break;case bm.KHR_DRACO_MESH_COMPRESSION:a[t]=new Wm(i,this.dracoLoader);break;case bm.KHR_TEXTURE_TRANSFORM:a[t]=new Gm;break;case bm.KHR_MESH_QUANTIZATION:a[t]=new Km;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function vm(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function ym(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var bm={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},xm=class{constructor(e){this.parser=e,this.name=bm.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Jt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new zc(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Ic(s),o.distance=c;break;case`spot`:o=new Pc(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),sh(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Sm=class{constructor(){this.name=bm.KHR_MATERIALS_UNLIT}getMaterialType(){return ya}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Jt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,qt))}return Promise.all(r)}},Cm=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wm=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},Tm=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Em=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Dm=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Om=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_SHEEN}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,qt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},km=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Am=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_VOLUME}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],Jt),Promise.all(r)}},jm=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_IOR}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mm=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],Jt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,qt)),Promise.all(r)}},Nm=class{constructor(e){this.parser=e,this.name=bm.EXT_MATERIALS_BUMP}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Pm=class{constructor(e){this.parser=e,this.name=bm.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ym(this.parser,e,this.name)===null?null:Ns}extendMaterialParams(e,t){let n=ym(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Fm=class{constructor(e){this.parser=e,this.name=bm.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Im=class{constructor(e){this.parser=e,this.name=bm.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Lm=class{constructor(e){this.parser=e,this.name=bm.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Rm=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},zm=class{constructor(e){this.name=bm.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Xm.TRIANGLES&&e.mode!==Xm.TRIANGLE_STRIP&&e.mode!==Xm.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new dr,n=new W,a=new Vn,s=new W(1,1,1),c=new ro(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Ya(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Vi,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Ya(t.array,t.itemSize,t.normalized))}Rr.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Bm=`glTF`,Vm=12,Hm={JSON:0x4e4f534a,BIN:5130562},Um=class{constructor(e){this.name=bm.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vm),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bm)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Vm,i=new DataView(e,Vm),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Hm.JSON){let r=new Uint8Array(e,Vm+a,t);this.content=n.decode(r)}else if(r===Hm.BIN){let n=Vm+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Wm=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=bm.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=th[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=th[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Zm[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Jt,n)})})}},Gm=class{constructor(){this.name=bm.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Km=class{constructor(){this.name=bm.KHR_MESH_QUANTIZATION}},qm=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Jm=new Vn,Ym=class extends qm{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Jm.fromArray(i).normalize().toArray(i),i}},Xm={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zm={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qm={9728:Ee,9729:ke,9984:De,9985:Ae,9986:Oe,9987:je},$m={33071:V,33648:Te,10497:B},eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},th={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},nh={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},rh={CUBICSPLINE:void 0,LINEAR:Rt,STEP:Lt},ih={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ah(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Ms({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function oh(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function sh(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ch(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function lh(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function uh(e){let t,n=e.extensions&&e.extensions[bm.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+dh(n.attributes):e.indices+`:`+dh(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+dh(e.targets[n]);return t}function dh(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function fh(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function ph(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var mh=new dr,hh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new vc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Hc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hc(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return oh(i,a,r),sh(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bm.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Bc.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=eh[r.type],t=Zm[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Di(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=eh[r.type],o=Zm[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Hi(f,u/s),t.cache.add(n,c)),p=new Gi(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Di(f,a,d);if(r.sparse!==void 0){let t=eh.SCALAR,n=Zm[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Di(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Qm[n.magFilter]||1006,t.minFilter=Qm[n.minFilter]||1008,t.wrapS=$m[n.wrapS]||1e3,t.wrapT=$m[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ar(e);t.needsUpdate=!0,n(t)}),t.load(Bc.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),sh(e,a),e.userData.mimeType=a.mimeType||ph(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[bm.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[bm.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[bm.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new To,Zi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new uo,Zi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Ms}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[bm.KHR_MATERIALS_UNLIT]){let e=r[bm.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Jt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,qt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||ih.OPAQUE;if(l===ih.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===ih.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ya&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ya&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ya){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],Jt)}return i.emissiveTexture!==void 0&&a!==ya&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,qt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),sh(n,i),t.associations.set(n,{materials:e}),i.extensions&&oh(r,n,i),n})}createUniqueName(e){let t=il.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[bm.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return _h(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=uh(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[bm.KHR_DRACO_MESH_COMPRESSION]?i(o):_h(new Vi,o,t),o.mode===Xm.TRIANGLE_STRIP?e=e.then(e=>Tf(e,1)):o.mode===Xm.TRIANGLE_FAN&&(e=e.then(e=>Tf(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?ah(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Xm.TRIANGLES||u.mode===Xm.TRIANGLE_STRIP||u.mode===Xm.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Ua(l,f):new ja(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Xm.LINES)d=new Co(l,f);else if(u.mode===Xm.LINE_STRIP)d=new yo(l,f);else if(u.mode===Xm.LINE_LOOP)d=new wo(l,f);else if(u.mode===Xm.POINTS)d=new Ao(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&lh(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),sh(d,i),u.extensions&&oh(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&oh(r,c[0],i),c[0];let l=new zr;i.extensions&&oh(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Mc(Bn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Lc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),sh(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new dr;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Ja(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new oc(i,void 0,l);return sh(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,mh)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Wa:t.length>1?new zr:t.length===1?t[0]:new Rr,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),sh(o,i),i.extensions&&oh(n,o,i),i.matrix!==void 0){let e=new dr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new zr;n.name&&(i.name=r.createUniqueName(n.name)),sh(i,n),n.extensions&&oh(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(hm(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Zi||e instanceof ar)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}nh[i.path]===nh.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(nh[i.path]){case nh.weights:l=tc;break;case nh.rotation:l=rc;break;case nh.translation:case nh.scale:l=ac;break;default:l=n.itemSize===1?tc:ac}let u=r.interpolation===void 0?Rt:rh[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+nh[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=fh(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof rc?Ym:qm)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gh(e,t,n){let r=t.attributes,i=new li;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=fh(Zm[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=fh(Zm[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Ni;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function _h(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=th[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Yn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yn.workingColorSpace}" not supported.`),sh(e,t),gh(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ch(e,t.targets,n)})}async function vh(){let e=new _m;return Promise.all([`cantors`,`ferns`,`talus`].map(async t=>{let{scene:n}=await e.loadAsync(`./`+t+`.glb`),r=[];return n.updateMatrixWorld(!0),n.traverse(e=>{if(!e.isMesh)return;let n=e.geometry.applyMatrix4(e.matrixWorld);n.computeBoundingBox();let i=n.boundingBox,a=i.getSize(new W),o=i.getCenter(new W);n.translate(-o.x,-i.min.y,-o.z);let s=t===`talus`?Math.max(a.x,a.z):a.y;n.scale(1/s,1/s,1/s),e.material.color.multiplyScalar(t===`ferns`?.39:t===`talus`?.61:.79),e.material.roughness=.92,e.material.map.anisotropy=4,t===`ferns`&&(e.material.side=2),r.push({geometry:n,material:e.material,poses:[]})}),r}))}function yh(e,[t,n,r],i){let{trim:a,stone:o}=i,s=Nf(448);function c(e,t,n,r,i,a,o=0){let c=new Rr;c.position.set(t,n,r),c.scale.setScalar(i),c.rotation.set(o,a,0,`YXZ`),c.updateMatrix(),e[Math.floor(s()*e.length)].poses.push(c.matrix)}let l=Y(e),u=new ya({map:Mf(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,63);t.addColorStop(0,`#090806cf`),t.addColorStop(.43,`#0909096d`),t.addColorStop(1,`#0c090600`),e.fillStyle=t,e.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}),d=Y(e);function f(e,t,n,r){let i=X(d,new _s(n,r),u,e,.005,t);i.rotation.x=-Math.PI/2}for(let e of[-1,1]){let i=e===1?[13.28,-10.8]:[8.46,-6.44];for(let n of i){let r=e*5.73,i=2.95+s()*1.1,u=.46+s()*.28;for(let[e,t,i]of[[1.76,-2,2+u],[1.89,u,.103],[1.69,u+.103,.09]])Of(l,t<0?o:a,r,t+i*.5,n,e,i,e);c(t,r,u+.188,n,i,e*(-1.25+s()*.34),.065*(s()-.5)),f(r,n,3.9,3.8)}for(let n of e>0?[-22.1,-33.1]:[-33.1]){let r=e*13.26;Of(l,o,r,-.78,n,2.74,3.2,2.92),Of(l,a,r,.84,n,2.93,.27,3.01),c(t,r,.95,n,5.54,-e*(n<-28?1.06:1.91))}for(let t=0;t<32;t++){let i=19-t*1.78+s()*.86,a=i<-15?11.98:5.13,o=s()**1.86,l=e*(a-.27-.74*o);if(t%4!=0){let e=.14+o*.49+s()*.22;c(n,l,-.04,i,e,J*s(),.2*s()),f(l,i,e*2.2,e*2)}for(let e=0;e<4;e++){let t=(e===0?.35+s()*.62:.06+s()*.3)*(1.04-.39*o),n=l+(.45-s())*.98,a=i-.4+s()*.82;c(r,n,-t*.21,a,t,J*s(),.35*s()),t>.15&&f(n,a,t*1.66,t*1.47)}}for(let t=0;t<16;t++){let t=-40+s()*58;c(r,e*((t<-15?15.5:8.9)+s()*6),-3.92,t,3.3+s()*6.1,s()*J,s()*.41)}}for(let e=0;e<24;e++)c(r,(s()-.5)*22.7,-.17,-38.21+s()*.46,.37+.88*s(),s()*J);pm(e,i,f),jf(l),jf(d),d.children[0].castShadow=!1,d.children[0].receiveShadow=!1;for(let i of[...t,...n,...r]){if(!i.poses.length)continue;let n=new ro(i.geometry,i.material,i.poses.length);i.poses.forEach((e,t)=>{n.setMatrixAt(t,e),n.setColorAt(t,new G().setScalar(.61+s()*.61))}),n.castShadow=t.includes(i),n.receiveShadow=!0,e.add(n)}}async function bh(){let e=new vc,t={},n={sky:`sky.webp`,horizons:`horizons.webp`,vaults:`vaults.webp`,oak:`emberoak.webp`,seraph:`seraph.webp`,cantor:`cantor.webp`,hide:`brown_leather_albedo_1k.webp`,hideN:`brown_leather_nor_gl_1k.webp`,pitting:`rusty_metal_05_diff_1k.webp`,pittingN:`rusty_metal_05_nor_gl_1k.webp`,erosion:`causeway.webp`};for(let[e,t]of Object.entries({floor:`monastery_stone_floor`,stone:`medieval_blocks_03`,rock:`rock_wall_02`}))n[e]=t+`_d.webp`,n[e+`N`]=t+`_n.jpg`;n.arm=`monastery_stone_floor_a.jpg`;let r=vh();return await Promise.all(Object.entries(n).map(async([n,r])=>{let i=await e.loadAsync(`./`+r);!n.endsWith(`N`)&&![`arm`,`erosion`].includes(n)&&(i.colorSpace=qt),i.wrapS=i.wrapT=B,[`seraph`,`cantor`,`erosion`,`horizons`,`vaults`,`oak`].includes(n)&&(i.wrapS=i.wrapT=V),i.anisotropy=6,t[n]=i})),t.scenery=await r,t}function xh(){return Mf(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.07,.8],[.23,.29],[.48,.09],[1,0]])t.addColorStop(e,`rgba(255,255,255,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,128,128)})}function Sh(e,t,n,r,i,a,o,s=1){let c=new fa(new Qi({map:t,blending:2,depthWrite:!1,color:o,opacity:s,transparent:!0}));return c.position.set(n,r,i),c.scale.setScalar(a),e.add(c),c}function Ch(e,t){let n=X(e,new ys(149,64,48),new As({depthWrite:!1,side:1,uniforms:{image:{value:t.sky},vista:{value:t.horizons},band:{value:new or},tide:{value:0},tint:{value:new G}},vertexShader:`varying vec3 ray;
   void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   uniform sampler2D image, vista;
   uniform float tide;
   uniform vec3 tint;
   uniform vec4 band;
   varying vec3 ray;
   void main(){
    vec3 d=normalize(ray);
    float a=atan(d.x,-d.z);
    float h=asin(clamp(d.y,-1.,1.));
    // Two continuous arcs meet at the flanks. Keep the primary landmark in
    // front of the approach, and put the return arc behind the player.
    float u=asin(clamp(sin(a+.59*sin(a)+band.z),-1.,1.))*.31830989+.5;
    float v=clamp((h+.09)*2.33,0.,1.);
    vec3 ridge=texture2D(vista,vec2(.005+.99*u,band.x+band.y*v)).rgb;
    vec3 sky=texture2D(image,vec2(.5+.49*sin(a+.72),clamp(.785+.94*(h-.28),.72,.985))).rgb;
    sky=mix(vec3(dot(sky,vec3(.31,.57,.12))),sky,.52)*tint*.58;
    float haze=1.-smoothstep(-.16,.19,h);
    ridge=mix(ridge*band.w,vec3(.096,.12,.16)*tint,haze*.89);
    vec3 c=mix(ridge,sky,smoothstep(.252,.339,h));
    c=mix(vec3(.028,.035,.053)*tint,c,smoothstep(-.18,-.034,h));
    c=mix(c,c.bgr*vec3(.47,.9,1.21),tide*.66);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}));n.castShadow=n.receiveShadow=!1,n.renderOrder=-100;let r=t.sky.clone();return r.mapping=303,r.needsUpdate=!0,e.environment=r,e.environmentIntensity=.93,n}function wh(e,t){let n=new cr(640,360,{type:ze}),r=new Mc,i=new dr,a={value:0},o={value:.32},s={value:new or},c=Ef(7106678,.06,.91,{map:t.floor,normalMap:t.floorN,roughnessMap:t.arm,normalScale:new U(1.08,1.08)});c.onBeforeCompile=e=>{Object.assign(e.uniforms,{lake:{value:n.texture},erosion:{value:t.erosion},scree:{value:t.rock},matrixReflect:{value:i},clock:a,wet:o,earth:s}),e.vertexShader=`attribute float margin; varying float verge; varying vec4 refl; varying vec3 floorPos;uniform mat4 matrixReflect;
`+e.vertexShader.replace(`#include <project_vertex>`,`
    floorPos=(modelMatrix*vec4(transformed,1.)).xyz;
    verge=margin;
    refl=matrixReflect*vec4(floorPos,1.);
    #include <project_vertex>`),e.fragmentShader=`uniform sampler2D lake, erosion, scree;uniform float clock, wet;uniform vec4 earth;varying float verge;varying vec4 refl;varying vec3 floorPos;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
    #include <roughnessmap_fragment>
    vec2 erode=vec2(floorPos.x/24.8+.5,(22.-floorPos.z)/61.);
    vec3 drift=texture2D(erosion,1.-abs(mod(erode,2.)-1.)).rgb;
    vec3 gravel=texture2D(scree,floorPos.xz*.458).rgb;
    float sediment=smoothstep(.16,.71,drift.r+gravel.g*.87);
    float pool=smoothstep(.16,.76,drift.b+.18*texture2D(roughnessMap,vRoughnessMapUv).r-.53*sediment);
    float crack=smoothstep(.38,.96,drift.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,gravel*vec3(.31,.25,.175),sediment);
    float trail=abs(floorPos.x+1.15*sin(.37*floorPos.z+earth.w*6.));
    if(verge>=0.)trail=verge*4.6;
    float cover=earth.w*smoothstep(.8,5.6,trail+gravel.r*4.+drift.g*2.3);
    diffuseColor.rgb=mix(diffuseColor.rgb,earth.rgb*(.13+gravel*.73),cover);
    pool*=1.-.84*cover;
    diffuseColor.rgb*=1.-pool*.41;
    roughnessFactor=clamp(roughnessFactor+.139+sediment*.33-pool*.43,.28,.98);
    `).replace(`#include <opaque_fragment>`,`
    vec2 screen=refl.xy/refl.w*.5+.5;
    vec2 n=texture2D(normalMap,vNormalMapUv).rg-.5;
    float ripple=sin(vMapUv.x*215.+sin(vMapUv.y*63.)+clock*2.)*.002;
    vec3 reflection=texture2D(lake,clamp(screen+n*(.126-.08*pool)+ripple,.001,.999)).rgb;
    float f=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
    outgoingLight=mix(outgoingLight,reflection,wet*(.044+pool*(.71+.98*f))*(1.-.93*sediment));
    outgoingLight*=max(.048,1.-.53*drift.g-.58*crack-.21*sediment);
    #include <opaque_fragment>`)};let l=Y(e);function u(e,t,n){let r=new _s(e,t);r.setAttribute(`margin`,new K([-1,-1,-1,-1],1));let i=r.attributes.uv;for(let n=0;n<i.count;n++)i.setXY(n,i.getX(n)*e/4,i.getY(n)*t/4);let a=X(l,r,c,0,0,n);a.rotation.x=-Math.PI/2,a.castShadow=!1}u(11,37,3.5),u(24.8,24,-27);let d=new W,f=[new Yi(new W(0,1,0),.01)],p=new W,m=-1,h=-1,g;return(t,u,_,v,y,b,x)=>{if(h!==(x??b)){h=x??b,g&&=(g.removeFromParent(),g.geometry.dispose(),null);for(let e of l.children)e.visible=!x;if(x){let e=[],t=[],n=[],r=[];for(let{x:i,z:a}of x.cells.values()){let o=e.length/3;for(let[n,o]of[[-2,-2],[-2,2],[2,2],[2,-2]]){e.push(i+n,0,a+o),t.push((i+n)/4,-(a+o)/4);let s=!D(x,i+n*2,a)||!D(x,i,a+o*2)||!D(x,i+n*2,a+o*2);r.push(+!!s)}n.push(o,o+1,o+2,o,o+2,o+3)}let i=new Vi;i.setAttribute(`position`,new K(e,3)),i.setAttribute(`uv`,new K(t,2)),i.setAttribute(`margin`,new K(r,1)),i.setIndex(n),i.computeVertexNormals(),g=X(l,i,c),g.castShadow=!1}m=-1,c.color.setHex(cm[b][3]);let e=new G([0,0x9b5030,0xc2e4ff,5534520,0xe2a25f,7955140][b]);s.value.set(e.r,e.g,e.b,[0,.9,.86,.84,.93,.55][b]);let t=b?2.28:1,n=l.children[0].geometry.attributes.uv;for(let e=0;e<n.count;e++)n.setX(e,e%2*t*11/4);n.needsUpdate=!0,c.normalScale.setScalar([1.08,.73,.41,.81,.46,1.11][b]),l.children[0].scale.x=t}if(a.value=_,o.value=v===0?0:[.275,.09,.48,.35,.025,.38][b],!v)return;let S=v===2?768:416;u.getWorldDirection(d),d.y*=-1,_>=m&&_-m<1/24&&n.width===S&&n.height===Math.round(S/u.aspect)&&Math.abs(r.position.x-u.position.x)+Math.abs(r.position.y+u.position.y)+Math.abs(r.position.z-u.position.z)<.001&&Math.abs(r.projectionMatrix.elements[5]-u.projectionMatrix.elements[5])<.001&&d.dot(r.getWorldDirection(p))>.999999||(m=_,(n.width!==S||n.height!==Math.round(S/u.aspect))&&n.setSize(S,Math.round(S/u.aspect)),r.position.copy(u.position),r.position.y*=-1,r.lookAt(d.add(r.position)),r.projectionMatrix.copy(u.projectionMatrix),r.updateMatrixWorld(),i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),l.visible=!1,y.position.copy(r.position),t.shadowMap.autoUpdate=!1,t.setRenderTarget(n),t.clippingPlanes=f,t.render(e,r),t.clippingPlanes=[],t.setRenderTarget(null),t.shadowMap.autoUpdate=!0,l.visible=!0)}}function Th(e,t,n){let r=Ch(e,t),i=wh(e,t),a=new Set(e.children),o=Nf(437),s=(e,t)=>e+o()*(t-e),c=Ef(0xaca18d,.04,.91,{map:t.stone,normalMap:t.stoneN}),l=Ef(6577234,.14,.74,{map:t.rock,normalMap:t.rockN}),u=Ef(7301219,.1,.91,{map:t.stone,normalMap:t.stoneN}),d=Ef(2568248,.34,.73,{map:t.rock,normalMap:t.rockN}),f=Ef(0x9e7343,.74,.55,{normalMap:t.pittingN,normalScale:new U(.52,.52)}),p=im(t);for(let e of[c,l,u])rm(e,t);let m=new zc(0xffdc9c,4.31);m.castShadow=!0,m.shadow.mapSize.set(2048,2048),Object.assign(m.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:66}),m.shadow.normalBias=.017,m.shadow.bias=-18e-5,m.shadow.radius=2,e.add(m,m.target,new bc(0xd0dbe2,5325368,.55));let h=new zc(0xb5d4ff,1.83);h.position.set(-7,3,2),e.add(h),e.fog=new qr(4146504,.013);let g=Y(e),_=Y(e),v=Y(e),y=Y(e),b=[],x=[];function S(e,t,n,r,i,a,o,s){let c=Of(e,t,n,r,i,a,o,s),l=c.geometry.attributes.uv;for(let e=0;e<l.count;e++){let t=Math.floor(e/8);l.setXY(e,l.getX(e)*(t===0?s:a)/2.6+n*.3,l.getY(e)*(t===1?s:o)/2.6+r*.4)}return c}function C(e,t,n,r,i,a){Z(e,d,[t,n,r],[t,n+a,r],i,.025,8),Z(e,f,[t,n+a-.33,r],[t,n+a+.77,r],.081,.009);for(let o=1;o<=3;o++){let s=n+o/4*a,c=i*(1-o/4)+.05;Z(e,l,[t,s,r],[t,s+.094,r],c,c*.98)}}let T=[0xfcad50,0xffdc98].map(e=>new ya({color:e,fog:!1})),E=Nf(2051);function O(e,t,n,r){for(let i of[-1,1])for(let a=n-r*.9;a>1;a-=2.55)for(let n=-2;n<=2;n++){if(E()>.54)continue;let o=n*r*.27,s=T[+(E()>.81)],c=.066+r*.025,l=.36+E()*.71;Of(g,s,e+o,a,t+i*(r+.06),c,l,.04),E()>.4&&Of(g,s,e+i*(r+.06),a,t+o,.04,l,c)}om(g,d,e,t,n,r),S(g,u,e,n*.5-5,t,r*2,n+10,r*2);for(let i=-1;i<=1;i+=2){for(let a=-1;a<=1;a+=2){let o=e+i*r,s=t+a*r;S(g,c,o,n*.47,s,r*.32,n*1.13,r*.32),C(g,o,n*1.03,s,r*.28,r*1.54)}for(let a=-1;a<=1;a++)S(g,d,e+a*r*.52,n-r*1.12,t+r*i,r*.2,r*1.44,.08),S(g,d,e+r*i,n-r*1.12,t+a*r*.52,.08,r*1.44,r*.2)}for(let i of[n,n-.43,n-r*2.08])S(g,l,e,i,t,r*2.4,.29,r*2.4);C(g,e,n,t,r*1.34,r*s(2.5,4.8))}function k(e,t,n,r,i,a=!1){function o(e,r,i){return a?[t+i,r,n+e]:[t+e,r,n+i]}for(let t of[-1,1])for(let n=0;n<8;n++){let a=(e,n=0)=>o(t*(i-(i+n)*(e/8)**1.85),r+i*e/7,n*.4);Z(e,c,a(n),a(n+1),.265,.257),Z(e,l,a(n,.28),a(n+1,.28),.077,.077)}}function A(e,t,n,r=0){let i=.53;if(S(y,u,e,-2.7,t,1.74,5.4,1.74),S(y,u,e,.49,t,1.5,.98,1.5),r){S(y,l,e,.14,t,1.87,.28,1.78),S(y,l,e,.94,t,1.68,.124,1.72),fm(y,c,e,.97,t,.56,r-.97,o);for(let n=0;n<8;n++){let a=e+i*Math.cos(J*n/8),o=t+i*Math.sin(J*n/8);Z(y,l,[a,.97,o],[a,r-s(.04,.47),o],.113,.082,6)}}else{for(let[r,i,a]of[[.12,1.84,.23],[.92,1.67,.2],[1.13,1.45,.22],[n-.13,1.4,.3],[n+.15,1.63,.19]])S(y,l,e,r,t,i,a,i);Z(y,c,[e,1,t],[e,n,t],i,i*.86,12);for(let r=0;r<8;r++){let a=e+i*Math.cos(r*J/8),o=t+i*Math.sin(r*J/8);Z(y,l,[a,1,o],[a,n,o],.102)}C(y,e,n+.18,t,.76,s(2,4))}}function j(t,n,r){let i=X(e,new _s(1.45,4.35,10,20),p,t,r-2.31,n);x.push(i),Z(y,f,[t-1,r-.1,n],[t+1,r-.1,n],.045)}let M={value:0},N=new As({uniforms:{time:M},transparent:!0,side:2,depthWrite:!1,blending:2,vertexShader:`varying vec2 v;varying float seed;
  void main(){
   v=uv;
   seed=modelMatrix[3].z+modelMatrix[3].x;
   vec4 pos=modelViewMatrix*vec4(0.,0.,0.,1.);
   pos.xy+=position.xy;
   gl_Position=projectionMatrix*pos;
  }`,fragmentShader:`uniform float time;varying vec2 v;varying float seed;
  float h(vec2 p){return fract(sin(dot(p,vec2(73.3,119.6)))*4123.13);}
  float noise(vec2 p){
   vec2 f=fract(p),i=floor(p);
   f=f*f*(3.-2.*f);
   return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);
  }
  void main(){
   float y=v.y, x=(v.x-.5)*2.;
   vec2 p=vec2(x*4.+seed,y*4.-time*3.);
   float n=noise(p)*.58+noise(p*2.)*.29+noise(p*4.)*.13;
   float width=.47-.48*y+.48*(n-.48);
   float a=width-abs(x+sin(y*7.-time*3.+seed)*.1*y)+.34*n-.22*y;
   vec3 c=mix(vec3(1.,.14,.01),vec3(1.,.93,.46),smoothstep(.04,.52,a));
   gl_FragColor=vec4(c*2.65,smoothstep(.008,.145,a)*smoothstep(0.,.13,y)*(1.-smoothstep(.7,.97,y)));
  }`});function ee(t,r,i=!0){am(v,t,r,l,f,d),S(v,l,t,.31,r,.8,.62,.8),Z(v,d,[t,.6,r],[t,1.2,r],.139,.36,16);for(let e=0;e<12;e++){let n=Math.sin(e*J/12),i=Math.cos(e*J/12);Z(v,f,[t+n*.151,.61,r+i*.151],[t+n*.42,1.31,r+i*.42],.023,.01)}if(Z(v,f,[t,1.13,r],[t,1.23,r],.37,.4),!i)return;let a=X(e,new _s(1.17,1.16),N,t,1.63,r);a.castShadow=a.receiveShadow=!1,b.push(Sh(e,n,t,1.38,r,3.65,0xff6219))}for(let e of[-1,1]){for(let t=0;t<25;t++)O(e*s(16,52),s(-75,43),s(6,27),s(1.25,3.3));for(let t=0;t<8;t++){let n=21-t*5,r=dm(e,n);A(e*5.9,n,6.45,r),t<7&&!r&&!dm(e,n-5)&&k(y,e*5.9,n-2.5,6.47,2.5,!0),(e>0?[1,5]:[3,7]).includes(t)&&j(e*4.86,n,6.3),t%2==0&&ee(e*4.72,n-2.5,!(t===4&&e<0))}for(let t=0;t<43;t++){let n=21-t*.84,r=s(.25,.49);S(_,c,e*5.24,r/2,n,.58,r,.82),S(_,l,e*5.24,r,n,.66,.085,.83)}for(let t=0;t<5;t++){let n=-16-t*5.5;A(e*12.85,n,8.3,dm(e,n)),t<4&&!dm(e,n)&&!dm(e,n-5.5)&&k(y,e*12.85,-18.75-t*5.5,8.31,2.75,!0),t%2==0&&!dm(e,n)&&ee(e*11.67,-17-t*4.84)}S(_,u,e*12.34,.46,-27,.48,.92,24),S(_,u,e*9,.43,-15,7,.86,.55);for(let t=0;t<3;t++){let n=e*(2.3+t*4.4);A(n,-39,8.3),t<2&&k(y,n+2.2*e,-39,8.3,2.2),ee(n,-37.94,t!==(e>0?2:1))}S(_,c,e*8.2,-.03,-16,5,.1,2),O(e*22,-45,16,3.2);for(let t=0;t<12;t++)O(e*s(21,43),-s(55,78),s(6,22),s(1,3.5))}mm(e,t,{stone:c,trim:l,brick:u,gilt:f,roof:d}),yh(e,t.scenery,{stone:c,trim:l,brick:u,roof:d,gilt:f});let P=t.rockN.clone();P.repeat.set(24,66);let te=X(e,new _s(190,190),Ef(2307910,.47,.24,{normalMap:P,normalScale:new U(.19,.19)}),0,-3.2,0);te.rotation.x=-Math.PI/2,te.castShadow=!1,S(_,u,0,-2.1,-27,24.76,4.18,24),S(_,u,0,-2.1,3.5,10.97,4.18,37),S(_,c,0,.42,21.7,11,.84,.56),S(_,c,0,.36,-38.88,25,.72,.66),k(y,0,-39,8.31,2.3);for(let e of[2.95,3.12,3.93,4.1])kf(v,f,0,5.1,-40,e,.07);for(let e=0;e<24;e++){let t=Math.sin(e*J/24),n=Math.cos(e*J/24);kf(v,f,t*3.5,5.1+n*3.5,-40,.423,.048),Z(v,f,[t*3,5.1+n*3,-40],[t*4.63,5.1+n*4.63,-40],.093,.01)}for(let e=0;e<3;e++)kf(v,f,0,.009,-26,7+e*.23,.016).rotation.x=Math.PI/2;for(let e=0;e<340;e++){let t=s(-38,19),n=t<-16?12:5.38,r=(o()>.5?1:-1)*(n-o()**3*2.26),i=s(.035,.23),a=X(_,new Vo(i),o()>.5?l:u,r,i*.12,t);if(a.scale.set(1,.43,s(.5,1.42)),a.rotation.set(s(0,.55),o()*J,0),e%3==0)for(let e=0;e<7;e++){let e=r+s(-.17,.17);Z(_,d,[e,0,t],[e+s(-.19,.19),s(.18,.56),t+.12],.017,0,3)}}for(let e=-3;e<=3;e++){let t=6.6*e,n=38+.77*e;if(S(g,u,t,.45,n,1.85,10,2.2),S(g,l,t,4.59,n,2.26,.44,2.59),e===-2||e===1)for(let e=0;e<3;e++)S(g,e===1?l:u,t+.83+e*.36,5.11+e*.027,n+.06,.48,.8-.17*e,1.64).rotation.z=-e*.15;else e<3&&(k(g,t+3.3,n+.4,1.6,3.3),S(g,c,t+3.3,5.36,n+.4,6.88,1.08,1.76));e%2==0?e===0?C(g,t,5.77,n,.49,2.68):fm(g,c,t,4.86,n,.7,1.3,o):O(t,n+1.4,11+Math.cos(e*4)*2.5,1.71)}for(let e=-4;e<=4;e++)O(e*6.9+2,51+Math.sin(e*3.6)*5,19+Math.sin(2.57*e)*9,1.9+.69*Math.cos(e*7));for(let e=-4;e<=4;e++){let t=e*1.13;S(_,l,t,.85,21.68,1.12,.106,.77),e%2==0&&(S(_,c,t,.974,21.68,.39,.34,.56),e===2||e===-2?fm(_,c,t,1.12,21.68,.166,.13,o):(Z(_,l,[t,1.11,21.68],[t,1.65,21.68],.24,.156,8),Z(_,u,[t,1.65,21.68],[t,1.91,21.68],.16,.024,6),kf(_,f,t,1.42,21.68,.212,.021).rotation.x=Math.PI*.5))}for(let e of[g,y,_,v])jf(e);g.children.forEach(e=>{e.castShadow=!1,e.receiveShadow=!1});let ne=b.slice(0,3).map(()=>{let t=new Ic(0xff7026,8,5);return e.add(t),t}),re=Mf(256,128,(e,t,n)=>{for(let r=0;r<180;r++){let r=s(45,t-45),i=s(45,n-45),a=s(12,44),o=e.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,`#c6d4de28`),o.addColorStop(1,`#94b1c500`),e.fillStyle=o,e.fillRect(0,0,t,n)}}),ie=[];for(let t=0;t<34;t++){let n=new fa(new Qi({map:re,transparent:!0,opacity:s(.065,.16),depthWrite:!1}));n.position.set((t%2?1:-1)*s(7,18),s(-.3,2.6),s(-42,21)),n.scale.set(s(10,19),s(2.9,5.3),1),e.add(n),ie.push(n)}let F=new G(0xffdc9c),ae=new G(7585023),oe=new G(4344144),se=new G(2505549),ce=Y(e);for(let t of[...e.children])!a.has(t)&&t!==ce&&!t.isLight&&t!==m.target&&ce.add(t);let le=-1,ue;return{draw(a,o,s,c,l,u,d,f,p=0,g,_){if(le!==(g??p)){le=g??p,ue?.dispose(),ce.visible=!p&&!g,ue=p||g?um(e,t,p,n,g,N):null;let[i,a,,,o,s]=cm[p];F.setHex(a),oe.setHex(i),r.material.uniforms.tint.value.setHex(o);let c=p%3;r.material.uniforms.vista.value=p<3?t.horizons:t.vaults,r.material.uniforms.band.value.set([.673,.341,.009][c],.316,[.657,.147,.548,.212,-.115,.024][p],[.89,.69,.65,.72,.7,.79][p]),e.fog.density=[.013,.018,.015,.019,.015,.014][p],g&&(e.fog.density*=.62),ne.forEach(e=>e.color.setHex(s)),h.color.setHex([0xb5d4ff,0xffc8ad,0xbddfff,7464149,0xffe7bb,0xc9abff][p]),r.material.uniforms.tide.value=0}ue?.move(c,s,_);let v=g&&w(D(g,s.x,s.z)?.zone),y=1-Math.exp(-d*6);m.intensity+=((v?.46:4.31)-m.intensity)*y,h.intensity+=((v?.95:1.83)-h.intensity)*y,e.environmentIntensity+=((v?.67:.93)-e.environmentIntensity)*y,P.offset.y=c*.021;let S=r.material.uniforms.tide;S.value=u?Math.min(1,S.value+d*.76):0,m.color.lerpColors(F,ae,S.value),e.fog.color.lerpColors(oe,se,S.value),M.value=c,m.position.set(s.x+6,12,s.z-22),m.target.position.set(s.x,0,s.z);let C=[...ue?.lamps??b].sort((e,t)=>o.position.distanceToSquared(e.position)-o.position.distanceToSquared(t.position));ne.forEach((e,t)=>{e.position.copy(C[t].position),e.intensity=21+Math.sin(c*9+t)*2+Math.sin(c*13.7-t)*.96,e.distance=g?9:5,g&&(e.color.setHex(v?0xff913f:cm[p][5]),e.intensity*=v?1.8:1.12)}),ce.visible&&ie.forEach((e,t)=>e.position.x=Math.sign(e.position.x)*(12+2.6*Math.sin(c*.19+t*19))),ce.visible&&b.forEach((e,t)=>e.material.opacity=.87+.12*Math.sin(c*13+t*4)),ce.visible&&x.forEach((e,t)=>{let n=s.x-o.position.x,r=s.z-o.position.z,i=e.position.x-o.position.x,a=e.position.z-o.position.z,l=Bn.clamp((n*i+r*a)/Math.max(.01,n*n+r*r),0,1);if(e.visible=Math.hypot(i-l*n,a-l*r)>1.18,!e.visible||i*i+a*a>784)return;let u=e.geometry.attributes.position;for(let e=0;e<u.count;e++){let n=Math.floor(e/11)/20,r=e%11/10;u.setZ(e,Math.sin(r*14+c*2+n*3)*.073+n*.35*Math.cos(n*6-c*2+t)),u.setX(e,(r-.5)*1.45+n*.45*Math.sin(n*6+c*1.8+t)),u.setY(e,(.5-n)*4.35+n**6*.32*Math.sin(r*22))}u.needsUpdate=!0,e.geometry.computeVertexNormals()}),i(a,o,c,a.extensions.has(`EXT_color_buffer_float`)?l:0,r,p,g),r.position.copy(o.position),f(e,o,c,l)}}}function Eh(e){let t=new Di(new Float32Array(186),3),n=new Vi,r=[],i=[];n.setAttribute(`position`,t);for(let e=0;e<31;e++){let t=e*2;i.push(0,e/30,1,e/30),e>0&&r.push(t-2,t-1,t,t,t-1,t+1)}n.setIndex(r),n.setAttribute(`uv`,new K(i,2));let a=new G,o=X(e,n,new As({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{tint:{value:a}},vertexShader:`varying vec2 ribbonUV;
  void main(){ribbonUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 ribbonUV; uniform vec3 tint;
  void main(){
    float u=ribbonUV.x,v=ribbonUV.y;
    float tip=smoothstep(.1,.92,u)*(1.-smoothstep(.97,1.,u));
    float filaments=pow(abs(sin(u*103.+cos(23.*u)*2.+v)),24.);
    float trail=(1.-v)*(1.-v);
    float core=exp(-abs(u-.933)*118.);
    gl_FragColor=vec4(tint*(.58+core+filaments*.33),trail*tip*(.53+.45*core));
  }`}));o.castShadow=o.receiveShadow=o.frustumCulled=!1;let s=new W,c=new W,l=new W,u=Array.from({length:32},()=>({base:new W,dir:new W,at:0})),d=0,f=-1;return(e,n)=>{let r=e.t-e.hit,i=[`light`,`heavy`,`slam`,`ascend`].includes(e.action)&&r>-.143&&r<.283;if((!i||r<f)&&(d=0,o.visible=!1),!i||f===r)return;f=r,n.blade.getWorldPosition(s),n.tip.getWorldPosition(c);let p=c.distanceTo(s),m=u.pop();if(m.base.copy(s),m.dir.copy(c).sub(s).normalize(),m.at=r,u.unshift(m),d=Math.min(d+1,u.length),d<2)return;o.visible=!0;let h=Math.min(e.action===`light`?.101:.146,r-u[d-1].at),g=1;for(let e=0;e<31;e++){let n=r-h*e/30;for(;g<d-1&&u[g].at>n;)g++;let i=u[g-1],a=u[g],o=P((i.at-n)/Math.max(1e-4,i.at-a.at),0,1);s.lerpVectors(i.base,a.base,o),l.lerpVectors(i.dir,a.dir,o).normalize(),c.copy(s).addScaledVector(l,p),t.setXYZ(e*2,s.x,s.y,s.z),t.setXYZ(e*2+1,c.x,c.y,c.z)}a.setHex(e.phase===2||e.id===2?5889279:e.id?0xff7f37:0xe8e4cb).multiplyScalar((e.id?1.9:1.14)*(1-P((r-.063)/.189,0,1))),t.needsUpdate=!0}}function Dh(){let e=Nf(639);return Mf(128,128,(t,n,r)=>{for(let i=0;i<120;i++){let i=64+(e()-.5)*68,a=64+(e()-.5)*55,o=8+e()*21,s=t.createRadialGradient(i,a,0,i,a,o);s.addColorStop(0,`#ffffff46`),s.addColorStop(1,`#fff0`),t.fillStyle=s,t.fillRect(0,0,n,r)}let i=t.createRadialGradient(64,64,6,64,64,61);i.addColorStop(0,`#fff`),i.addColorStop(.48,`#ffffff95`),i.addColorStop(1,`#fff0`),t.globalCompositeOperation=`destination-in`,t.fillStyle=i,t.fillRect(0,0,n,r)})}function Oh(e){let t=new fa(new Qi({map:Mf(256,256,e=>{e.translate(128,128);for(let[t,n,r]of[[126,7,1],[57,4,.72],[39,41,.85],[99,23,.41]]){e.save(),t===57&&e.rotate(Math.PI*.5),e.scale(t,n);let i=e.createRadialGradient(0,0,0,0,0,1);i.addColorStop(0,`#fff`),i.addColorStop(.35,`#ffffff65`),i.addColorStop(1,`#ffffff00`),e.globalAlpha=r,e.fillStyle=i,e.fillRect(-1,-1,2,2),e.restore()}}),blending:2,transparent:!0,depthWrite:!1}));t.visible=!1,e.add(t);let n=0,r=0,i=0;return{show(e,a,o,s,c,l){t.position.set(e,a,o),t.material.color.setHex(s).multiplyScalar(2.1),t.material.rotation=l*.44,t.visible=!0,n=0,r=.095+.047*c,i=.87+c*.62},draw(e,a){if(!t.visible)return;let o=n/r;if(n+=e,o>=1){t.visible=!1;return}let s=t.position.distanceTo(a.position);t.scale.setScalar(Math.min(.44*s,i*(.68+.32*Math.sin(o*Math.PI)))),t.material.opacity=(1-o)**2*P((s-.55)*1.45,0,1)},clear(){t.visible=!1}}}function kh(e){let t=Oh(e),n=Nf(11),r=new Di(new Float32Array(1920),3),i=new Di(new Float32Array(1920),3),a=new Vi;a.setAttribute(`position`,r),a.setAttribute(`color`,i);let o=new Co(a,new uo({vertexColors:!0,blending:2,transparent:!0,depthWrite:!1}));e.add(o),o.frustumCulled=!1;let s=Array.from({length:320},()=>({pos:new W,velocity:new W,life:0})),c=Dh(),l=Array.from({length:32},()=>{let t=new fa(new Qi({map:c,depthWrite:!1,opacity:0,transparent:!0}));return t.visible=!1,e.add(t),{sp:t,age:0,move:new W}}),u=0,d=0;function f({type:e,actor:r,weight:i=1,at:a}){let o=e===`quake`,c={cut:20+i*23,break:53,crack:37,slip:29,wound:43,parry:112,block:74,slain:42,collapse:r.id===3?43:14,quake:180,phase:146,step:0,roll:0}[e];if(c===void 0)return;let f=e===`collapse`,p=e===`slip`||e===`block`||r.phase===2||e===`parry`||(o||f)&&r.id===2,m=o||f||e===`step`||e===`roll`,h=o?r.radius??r.reach??(r.id===2?2.1:5.15):f?.49:0,g=m?.07:e===`slip`?.55:a?.y??(r.id===3?1.97:1.21),_=a?.x??r.x,v=a?.z??r.z;a&&t.show(_,g,v,p?8841983:e===`wound`?0xff6630:0xffcf75,e===`parry`?3:i,r.side);let y=Math.sin(r.yaw||0),b=-Math.cos(r.yaw||0);for(let t=0;t<c;t++){let t=s[u++%320],i=n()*J,a=Math.cos(i),o=Math.sin(i),c=h*(.34+.63*n()),l=2+n()**2*9;if(t.life=t.span=.22+.64*n(),t.cold=p,t.pos.set(_+a*c,g+n()*.14,v+o*c),t.velocity.set((a+y*.29)*l,(n()-(m?0:.31))*8,(o+b*.29)*l),e===`cut`){let e=(n()-.5)*l*1.37;t.velocity.x+=b*e,t.velocity.z-=y*e,t.velocity.y+=r.side*e*.42}f&&t.velocity.multiplyScalar(.38)}let x=o?2.72:f?r.id===3?1.81:1.19:m?.72:1.21,S=o?24:e===`step`?1:e===`roll`?4:6;for(let e=0;e<S;e++){let t=l[d++%l.length],r=J*e/S+n()*.29,i=Math.cos(r),a=Math.sin(r);t.sp.position.set(_+h*.76*i,g,v+h*.76*a),t.age=0,t.span=o?1.06:.41+n()*.23,t.size=x,t.opacity=o?.59:m?.29:.41,t.ground=m,t.move.set(i*(h*.62+.65),.32+n()*(o?1.53:.57),a*(h*.62+.65)),t.sp.visible=!0;let s=n();t.sp.material.rotation=m?(s-.5)*.44:s*J,t.sp.material.color.setHex(p?0x9bd9ff:m?0xbfb9a9:0xab8464)}}function p(e,n){t.draw(e,n);let c=0;for(let t of s){if((t.life-=e)<=0)continue;let n=t.pos,a=t.velocity;a.y-=14.8*e,a.multiplyScalar(Math.exp(-e*2.32)),n.addScaledVector(a,e),n.y<0&&(n.y=.014,a.y=Math.abs(a.y)*.46,a.x*=.77,a.z*=.77);let o=t.life/t.span,s=c++*2,l=.007+.021*o;r.setXYZ(s,n.x,n.y,n.z),r.setXYZ(s+1,n.x-a.x*l,n.y-a.y*l,n.z-a.z*l);let u=o*o;i.setXYZ(s,(t.cold?1.5:7)*u,(t.cold?4:2.5)*u,(t.cold?7:.37)*u),i.setXYZ(s+1,0,0,0)}a.setDrawRange(0,c*2),o.visible=c>0,r.needsUpdate=i.needsUpdate=!0;for(let t of l){if(!t.sp.visible)continue;let r=(t.age+=e)/t.span;r>=1?t.sp.visible=!1:(t.sp.position.addScaledVector(t.move,e*(1-r)),t.sp.scale.setScalar(t.size*(.45+r)),t.ground&&(t.sp.scale.y*=.63,t.sp.position.y=Math.max(t.sp.position.y,t.sp.scale.y*.395)),t.sp.material.rotation+=e*.25,t.sp.material.opacity=P(t.sp.position.distanceTo(n.position)/t.size-.47,0,1)*t.opacity*Math.min(1,r*10)*(1-r)**1.7)}}return{emit:f,update:p,clear(){t.clear(),s.forEach(e=>e.life=0),l.forEach(e=>e.sp.visible=!1)}}}async function Ah(e){let t=new vf({canvas:e,antialias:!0,powerPreference:`high-performance`});t.shadowMap.enabled=!0,t.shadowMap.type=1,t.toneMapping=4,t.toneMappingExposure=1.07;let n=Sf(t),i=new Jr,o=new Mc(57,1,.075,190);o.layers.enable(1);let s=await bh(),c=xh(),l=Th(i,s,c),u=Array.from({length:4},(e,t)=>tm(i,t,s)),d=nm(i,u),f=Wp(i,c,s),p=new G,m=new G(0xfff3ca),h=kh(i),g=u.map(()=>Eh(i)),_=new Ic(0xff9933,0,5);i.add(_);let v=0,y=null,b=0,x=0,S=Nf(655),C=new Di(new Float32Array(2340),3),w=new Di(new Float32Array(2340),3),T=new Vi;T.setAttribute(`position`,C),T.setAttribute(`color`,w);let E=new Ao(T,new To({vertexColors:!0,map:c,blending:2,transparent:!0,depthWrite:!1,size:.19}));E.frustumCulled=!1,i.add(E);let D=Array.from({length:780},(e,t)=>({x:S()*27-13.5,y:S()*9,z:S()*64-41,t:+(t<450)})),O=450;function A(e,t,n){for(let r=0;r<t;r++){let t=D[O++];O===780&&(O=450),Object.assign(t,{x:e.x,y:e.y??(e.id===3?1.9:1.23),z:e.z,dx:S()*9-4.5,dy:S()*6-1,dz:S()*9-4.5,t:.28+S()*.47,c:n})}}let j=Sh(i,c,0,0,0,1.2,0xff6600),M=Mp(i),N=new W,ee=new W,ie=!1,ae=-1;function oe(n){let r=e.clientWidth||innerWidth,i=e.clientHeight||innerHeight;o.aspect=r/i,o.updateProjectionMatrix();let a=Math.min(devicePixelRatio,[960,1440,2160][n]/r);t.setSize(r*a,i*a,!1),ae=n}let se=1,ce=0,le=0;function ue(e,t){let{type:n,actor:r}=e;if([`gather`,`raise`,`lower`,`swing`].includes(n))return;let i={cut:[0,.38,.65,.93][e.weight],wound:r.force*.73,parry:1,block:.48,quake:.91,slain:.94,break:.81,crack:.86,collapse:r.id===3?.78:.38}[n];if(i&&(se>.04||i>=ce)&&(ce=i,se=0,le=n===`quake`?0:(r.side??1)*(n===`wound`?-1:1)),n===`cut`||n===`parry`||n===`block`||n===`wound`){let r=t.enemies[t.index],i=t.p,a=ne(i,r),o=n===`cut`?Math.max(.4,re(i,r)-(r.id===3?.52:.34)):n===`wound`?.31:.77;e.at={x:i.x+Math.sin(a)*o,y:n===`cut`&&r.id===3?1.73:1.28,z:i.z-Math.cos(a)*o}}if(h.emit(e),n===`collapse`){b=r.id===3?.093:.041;return}let a=new G([`parry`,`phase`,`block`,`slip`].includes(n)||n===`quake`&&(r.id===2||r.phase===2)?7922687:n===`wound`?0xff341f:0xff9936),o={cut:18+e.weight*19,slip:22,break:52,parry:140,block:42,slain:61,phase:150,heal:75,wound:55,quake:155,bless:120}[n];if(o){let t=e.at??r;A(t,o,a),_.position.set(t.x,t.y??(r.id===3?2.5:1.55),t.z),_.color.copy(a),x=Math.max(x,o*.124),i&&(b=Math.max(b,i*.091))}}function de(e,i,s,c){s!==ae&&oe(s),h.update(c,o);let S=e.p,T=e.enemies[e.index],E=e.time,O=[S,...e.enemies];O.forEach((t,n)=>{u[n].update(t,E,c,Math.hypot(t.x-S.x,t.z-S.z),!!e.lock),g[n](t,u[n])}),d(O),f(e);let A=y===T&&T.action===`dead`&&S.hp>0;A||(y=e.lock);let ue=e.lock||(A?T:null),de=A?1-F(T.t,1.07,1.64):Number(!!e.lock);e.lock&&(i.yaw+=te(i.yaw,ne(S,e.lock))*(1-Math.exp(-c*7)),i.pitch+=(.21-i.pitch)*(1-Math.exp(-c*5)));let fe=i.yaw,I=Math.cos(fe),pe=Math.sin(fe),me=ue?.id===3,he=ue?de*(1-F(re(S,ue),1.52,4.08)):0;v+=(he-v)*(1-Math.exp(-c*7));let ge=(3.56+de*(me?1.3:.62)-.73*v)*Math.cos(i.pitch),_e=.68+.52*de+v*1.59,ve=S.z+I*ge+pe*_e,ye=e.map?ve:P(ve,-38.08,22.8),be=e.region?a(e.region,ye)-.33:ye<-15.7?10.95:3.68,xe=S.x-pe*ge+I*_e,L=e.map?xe:P(xe,-be,be),Se=Math.hypot(L-S.x,ye-S.z),R=Math.max(0,2.65-Se),Ce=1.365+de*(me?.485:ue?.id===2?.14:0),z=Ce+Math.sin(i.pitch)*Se+R*.43;if(ee.set(L,Math.max(1.05,z),ye),ie||=(o.position.copy(ee),!0),o.position.lerp(ee,1-Math.exp(-c*20)),e.map){let t=o.position.x-S.x,n=o.position.z-S.z,r=Math.ceil(Math.hypot(t,n)/.14);for(let i=1;i<=r;i++){let a=.38+.63*i/r;if(!k(e.map,S.x+t*i/r,S.z+n*i/r,e.open,a)){let e=(i-1)/r;o.position.x=S.x+t*e,o.position.z=S.z+n*e,R=Math.max(0,2.65-e*Se),o.position.y=Math.max(o.position.y,z+R*.46);break}}}let we=i.shake?b:0,B=se*16,V=i.shake?ce*B*Math.exp(1-B):0,Te=P((o.position.x-S.x)*I+(o.position.z-S.z)*pe,-_e,_e)*(1-.72*de);N.set(S.x+pe*(.6+R)+I*Te,Ce-.19-Math.sin(i.pitch)*.8-(A?.355*de*F(T.t,.2,.94):0),S.z-I*(.6+R)+pe*Te);let Ee=V*le*.081+we*Math.sin(se*107+.39);N.x+=I*Ee,N.z+=pe*Ee,N.y+=V*.086+we*Math.cos(se*133),o.lookAt(N),o.rotateZ(le*V*.013),se+=c,o.fov+=(54+3*F(S.speed,4.1,6.8)-3.35*V-o.fov)*(1-Math.exp(-c*(V>.2?22:9))),o.updateProjectionMatrix(),b*=Math.exp(-c*13),x*=Math.exp(-c*11),_.intensity=x;let De=e.region??0;p.set(De?r[De].color:0xff9c59);for(let t=0;t<780;t++){let n=D[t];if(t<450){C.setXYZ(t,(e.map?S.x:0)+n.x+Math.sin(E*.64+t)+Math.sin(n.y*2+E)*.24,De===2?9-(n.y+E*1.21)%9:(n.y+E*.38)%9,(e.map?S.z:0)+n.z+1.3*Math.cos(E*.38+t));let r=(.6+.4*Math.sin(E*2+t))**2;w.setXYZ(t,r*2.3*p.r,r*2.3*p.g,r*2.3*p.b)}else if(n.t>0){n.x+=n.dx*c,n.y+=n.dy*c,n.z+=n.dz*c,n.dy-=8.8*c,n.t-=c,C.setXYZ(t,n.x,n.y,n.z);let e=n.t*6;w.setXYZ(t,e*n.c.r,e*n.c.g,e*n.c.b)}else w.setXYZ(t,0,0,0)}if(C.needsUpdate=w.needsUpdate=!0,j.visible=T.hit>0&&!T.struck,j.visible){T.action===`chant`?j.position.set(T.sigil.x,.24,T.sigil.z):u[T.id].tip.getWorldPosition(j.position);let e=T.action===`light`||T.action===`heavy`,t=e?1-F(T.hit-T.t,.12,.23):0;j.material.color.setHex(e?T.follow?0xff9441:0xff5822:T.phase===2||T.id===2?5635327:0xff4218),j.material.color.lerp(m,t*.96),j.scale.setScalar(.54+T.t/T.hit*1.71+t*.92)}return M(T,j.material.color),l.draw(t,o,S,E,s,T.phase===2,c,n,De,e.map,e.open),N.set(T.x,T.id===3?2.42:T.id===2?1.69:1.313,T.z).project(o),{x:(N.x+1)*50,y:(1-N.y)*50,visible:N.z<1&&N.z>0,draws:t.info.render.calls}}return{draw:de,fx:ue,resize:oe,reset(){h.clear(),y=null,v=0,ie=!1,b=x=ce=0,se=1,D.slice(450).forEach(e=>e.t=0)}}}var jh=[`I`,`II`,`III`,`IV`,`V`,`VI`],Mh=[`M5 31L20 4l15 27-15-7z M20 4v31m-7-4 7 5 7-5`,`M20 3l14 6v11q-1 10-14 17Q7 30 6 20V9z M20 8l8 5v7l-8 10-8-10v-7z`,`M20 3Q-7 36 20 36T20 3z M20 14v15m-7-8h14`,`M6 34L32 8m-3 0 6-3-3 6-16 17-4-4z M8 19l13 13M5 30l5 5`,`M20 35Q-7 17 9 8q6-3 11 6 5-9 11-6 16 9-11 27z M4 21h10l4-5 4 11 4-6h10`,`M6 14h21a5 5 0 1 0-5-5 M3 20h29a4 4 0 1 1-4 4 M7 26h11a4 4 0 1 1-4 4`,`M20 3v33M6 12l14-5 14 5M8 12l-5 12h10zM32 12l-5 12h10zM10 36h20`,`M6 34V8l5 4 4-4 5 4 5-4 4 4 5-4v26zM15 34V23q5-9 10 0v11`,`M4 32L19 19Q23 6 36 5L29 16l-7 1 5 3-8 7-7 1zM3 22l8-2M7 13l8-1`],Nh=e=>`<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" aria-hidden="true"><path d="`+Mh[e]+`"/></svg>`;function Ph(e,t){let n=p(e);return`<div class="bookhead"><svg><use href="#seal"/></svg><h2>${t}</h2>
 <div class="rank">Level ${n} <span>${n===28?`Mastered`:f(e)%100+` / 100 XP`}</span>
 <div style="--fill:${n===28?100:f(e)%100}%"></div></div></div>`}var Fh=[[13,75],[36,61],[23,29],[52,18],[68,48],[88,21]],Ih=[`M-23 13h46m-42 0V-9l5-8 5 8v22m18 0V-9l5-8 5 8v22M-9 4Q0-6 9 4M-24 19q12-4 24 0t24 0`,`M0 21V8L-17-5l-3-11 10 10 5-15L0-8 8-22l3 13 12-7-6 14L4 8 0 21M-10 21h20`,`M-25 17l14-26 7 9 9-22 20 39zM-10 14L5-22 8 0l6-4M-12-6l3 14`,`M-8 19h16L4-3q32 4 9-13Q0-25-13-16q-23 17 9 13zM-20-5q22-7 40 0M-8-11l3-3m8 3 3-3`,`M-24 17L-3-16l8 12 5-6 15 27zM-3-16l-2 33m10-21 12 21M9-17a6 6 0 1 1 9 4`,`M-24 0q24-12 48 0-24 12-48 0M0-24Q12 0 0 24-12 0 0-24M16 0a16 16 0 1 1-32 0 16 16 0 1 1 32 0`];function Lh(e,t){let n=`M13 75Q22 59 36 61C50 39 33 28 23 29Q33 10 52 18C68 19 64 31 68 48Q72 22 88 21`;return`<div class="chart">
 <div class="atlas-view"><img alt="" src="./${t<3?`horizons`:`vaults`}.webp" style="transform:translateY(-${t%3*100/3}%)"></div>
 <svg class="maplines" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
 ${Array.from({length:14},(e,t)=>`<path stroke="#e8c071" opacity=".13" stroke-width=".12" d="M-1 ${36+t*3}Q23 ${52+t*5} 33 ${35+t*4}T64 ${28+t*4}T105 ${14+t*6}"/>`).join(``)}
 <path d="${n}" stroke="#ffdb8a" opacity=".22" stroke-width=".49" stroke-dasharray="1 1.2"/>
 <path d="${n}" stroke="#ffdf90" stroke-width=".36" pathLength="100" stroke-dasharray="${[0,18,40,57,77,100][u(e)]} 100"/>
 </svg>
 ${Fh.map(([n,i],a)=>`<button data-go="r${a}" class="pin ${a===t?`viewed`:``} ${a>u(e)?`sealed`:``}" style="left:${n}%;top:${i}%;--ink:${r[a].color}">
 <svg viewBox="-31 -31 62 62" fill="none" stroke="currentColor" stroke-width="1.6"><circle r="29" stroke-width=".7"/><path d="${Ih[a]}"/></svg>
 <span>${jh[a]} · ${r[a].name}</span><em>${a>u(e)?`Sealed`:e.done>=3*a+3?`Bell restored`:`Frontier`}</em></button>`).join(``)}
 <div class="compass">✧</div><small>${e.done} / ${i} main quests</small>
 </div>`}function Rh(e,t){let n=r[t],i=t<=u(e),a=(e,t,n,r,i)=>`<div class="sidequest ${t===n?`solved`:``}"><b>${t===n?`✓ `:``}${e}</b><span>${t}/${n}</span><div>${r} · ${i} XP</div></div>`;return Ph(e,`Atlas of the Six Bells`)+`<div class="folio">${Lh(e,t)}
 <div class="entries" style="--ink:${n.color}"><h3>${n.name}</h3><p>${n.story}</p>
 ${n.missions.map((n,r)=>`<div class="entry ${e.done===t*3+r?`current`:``}">${e.done>t*3+r?`✓`:e.done===t*3+r?`◆`:`◇`} &nbsp; ${n}</div>`).join(``)}
 <h4>Side quests</h4>
 ${a(n.keepsake,l(e.found[t]),3,`Recover the three blue memories`,50)}
 ${a(n.trial[0],e.trials[t],n.trial[3],n.trial[1],40)}
 ${a(n.names[3],e.hunts[t],1,`Win the hunt · `+n.hunt.length+` waves`,60)}
 ${i?`<div class="excursions"><button data-go="roam">Explore</button><button data-go="hunt">Begin hunt</button></div>`:`<p>Restore the previous bell to enter.</p>`}
 </div></div>`}function zh(e){return Ph(e,`Pilgrim arts`)+`<div class="branches">${[`Steel`,`Sanctuary`,`Spirit`].map((t,n)=>`
 <section><h3>${t}</h3>${[n,n+3,n+6].map(t=>{let[n,r,i]=s[t];return`<button data-go="s${t}" class="talent ${e.ranks[t]?`known`:``}">
   ${Nh(t)}<div><h4>${n}<span>${`◆`.repeat(e.ranks[t])}${`◇`.repeat(3-e.ranks[t])}</span></h4>
   <strong>${i?`Key `+(t+1)+` · `+i+`s cooldown`:`Passive`}</strong>
   <p>${r}</p></div></button>`}).join(``)}</section>`).join(``)}</div>
 <div class="points">${m(e)} skill points available &nbsp; · &nbsp; ${m(e)?`Choose an art to spend one point`:`Earn a point each level`}</div>`}var Bh={memory:`Recover memory`,brazier:`Kindle the brazier`,relic:`Take the heartstone`,heirloom:`Claim the heirloom`},Vh={memory:`#70dcff`,brazier:`#ff8956`,relic:`#cb96ff`,heirloom:`#87ffbd`,altar:`#ffcb67`,enemy:`#fa7d69`,castle:`#eed09a`},Hh=[`quest`,`dungeon`,`heirloom`,`memory`,`castle`];function Uh(e){let t=e.map,n=e.journey.discoveries[e.region],r=Rp(e),i=e.enemies[e.index],a=n&8?null:n&4?t.chest:r.find(e=>e.type===`brazier`)??{...t.hall,type:`enemy`};return[e.wards[0]??(i.hp>0?{x:i.x,z:i.z,type:`enemy`}:null),a,r.find(e=>e.type===`heirloom`),r.find(e=>e.type===`memory`),{...t.foes[2],type:`castle`}]}function Wh(e){let t=e.journey.discoveries[e.region];return[e.duel?e.enemies[e.index].name:e.wards.length?`Golden seals`:e.title,t&8?e.map.secret:t&4?`Hidden chamber`:(t&3)==3?`Vault warden`:e.map.crypt,`Royal heirloom`,`Blue memories`,e.map.keep]}function Gh(e){let t=e.map,n=D(t,e.p.x,e.p.z),r=Uh(e),i=Hh.indexOf(e.tracking);r[i]||(i=-1),i===4&&re(e.p,r[4])<2&&(i=-1),e.duel&&r[0]&&(i=0),i<0&&(i=S(n.zone)&&r[1]?1:r[0]?0:n.zone===`gallery`&&r[2]?2:r[3]?3:r[1]?1:r[2]?2:4);let a=r[i],o=M(t,e.p,a,e.open),s=0,c=e.p;for(let e of o)s+=re(c,e),c=e;return{path:o,distance:s,goal:a,label:Wh(e)[i],area:ee(t,n),index:i}}var Kh=new WeakMap;function qh(e){let t=e.map;Kh.has(t)||Kh.set(t,[]);let n=Kh.get(t),r=Number(e.open);if(!n[r]){let i=[``,``,``,``],a=``;for(let n of t.cells.values()){if(C(n.zone)&&!e.open)continue;let r=n.zone===`passage`?3:S(n.zone)?2:+!![`court`,`gallery`,`throne`,`gate`].includes(n.zone);i[r]+=`M`+(n.x-2)+` `+(n.z-2)+`h4v4h-4z`;for(let[r,i]of[[1,0],[0,1],[-1,0],[0,-1]]){let o=D(t,n.x+4*r,n.z+4*i);(!o||!e.open&&C(o.zone))&&(a+=`M`+(n.x+r*2-i*2)+` `+(n.z+i*2+r*2)+`l`+i*4+` `+-r*4)}}n[r]=i.map((e,t)=>`<path fill="`+[`#3a4240`,`#604c35`,`#513433`,`#493c5e`][t]+`" d="`+e+`"/>`).join(``)+`<path d="`+a+`" fill="none" stroke="#c3ad80" stroke-width=".55"/>`}return n[r]}function Jh(e,t){let n=Rp(e),r=e.enemies[e.index];return r.hp>0&&n.push({x:r.x,z:r.z,type:`enemy`}),`<polyline points="`+[e.p,...t.path].map(e=>[e.x,e.z].join(`,`)).join(` `)+`" fill="none" stroke="#ffe1a1" stroke-width=".7" stroke-dasharray="1.4 .85"/>`+n.map(({x:e,z:t,type:n})=>`<path transform="translate(`+e+` `+t+`)" fill="`+Vh[n]+`" stroke="#14110a" stroke-width=".46" d="M0 -2.5L1.9 0 0 2.5 -1.9 0Z"/>`).join(``)+`<circle cx="`+t.goal.x+`" cy="`+t.goal.z+`" r="3" stroke="#fff5b2" stroke-width=".42" fill="none"/>`}function Yh(e,t){return`<path transform="translate(`+e.p.x+` `+e.p.z+`) rotate(`+t*180/Math.PI+`)" fill="#fff6dc" stroke="#161006" stroke-width=".5" d="M0 -3.2L2.3 2.1 0 1.25 -2.3 2.1Z"/>`}function Xh(e,t){let n=e.region,i=e.journey.discoveries[n],a=e.map,o=Uh(e),s=Gh(e),c=[`Current objective`,i&8?`Heartstone recovered`:i&4?`The wall has risen`:(i&3)==3?`Return to the central hall`:`Kindle both fires · `+((i&1)+(i>>1&1))+`/2`,i&16?`Heirloom recovered`:`Royal gallery · +2% power`,`Seek the blue beacons`,`Walk to the throne hall`],l=Wh(e).map((t,n)=>n===0&&e.kind===`roam`&&!e.duel?``:`<button class="map-target `+(s.index===n?`tracked`:``)+`" `+(o[n]?`data-go="`+Hh[n]+`"`:`disabled`)+`><b style="color:`+Vh[o[n]?.type]+`">`+(o[n]?`◆ `:`✓ `)+t+`</b><small>`+c[n]+`</small></button>`).join(``),u=a.side===1?-53:-96,d=(e,t,n)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="4" fill="#e2cba0" letter-spacing=".15">${n}</text>`;return`<div class="bookhead"><svg><use href="#seal"/></svg><h2>${r[n].name}</h2><div class="rank">${s.area}</div></div>
 <div class="folio"><section class="local-chart">
 <img alt="" src="./${n<3?`horizons`:`vaults`}.webp" style="top:-${n%3*100}%">
 <svg viewBox="${u} -106 149 143">${qh(e)}${Jh(e,s)}${Yh(e,t)}${d(a.axis*4,-100.5,a.keep)}${d(a.side*64,a.depth*4+35,a.crypt)}${e.open?d(a.side*65,-77,`High Walk`):``}</svg><i>✧ N</i>
 <small>${s.label} · ${Math.ceil(s.distance)} m</small></section>
 <section class="entries"><h3>Track a destination</h3>${l}</section></div>`}function Zh(e,t){e.tracking=t}function Qh(e,t,n,r){let i=e.enemies[e.index].active;if(n.hidden=!e.map||i,n.hidden||e.nextUpdate>e.time&&e.compass===n.firstElementChild&&e.prevTrack===e.tracking)return;e.compass&&e.compass===n.firstElementChild&&e.door===e.open||(n.innerHTML=`<svg><g>`+qh(e)+`</g><g></g></svg><span></span>`,e.compass=n.firstElementChild,e.door=e.open),e.prevTrack=e.tracking,e.nextUpdate=e.time+.105;let a=Gh(e),o=a.path[0]??a.goal,s=te(t,ne(e.p,o)),c=[`↑`,`↗`,`→`,`↘`,`↓`,`↙`,`←`,`↖`][(Math.round(s*4/Math.PI)+8)%8];e.compass.setAttribute(`viewBox`,[e.p.x-32,e.p.z-32,64,64].join(` `)),e.compass.lastElementChild.innerHTML=Jh(e,a)+Yh(e,t),n.lastElementChild.textContent=a.area+` · M`,r.textContent=c+`　`+a.label+` · `+Math.ceil(a.distance)+` m`}var $h={step:[`footstep_concrete_000`,`footstep_concrete_001`,`footstep_concrete_003`],steel:[`impactMetal_heavy_001`,`impactMetal_heavy_003`],buckle:[`impactMetal_light_000`,`impactMetal_light_002`],chain:[`chain-rattle-00`,`chain-rattle-05`],guard:[`impactPlate_medium_002`],ring:[`impactPlate_light_001`],body:[`impactPunch_heavy_001`],rock:[`impactMining_002`],leather:[`dropLeather`],toll:[`impactBell_heavy_004`]};function eg(e){let t=e.sampleRate,n=e.createBuffer(1,Math.floor(.58*t),t),r=n.getChannelData(0);for(let e=0;e<42;e++){let n=321+((e+.35*Math.random())/42)**1.48*6230,i=2*Math.PI*n/t,a=Math.exp(-1/(t*(.036+.11*Math.random())*(1-.48*e/42))),o=2*Math.cos(i)*a,s=a*a,c=0,l=0;for(let e=0;e<r.length;e++){let n=e<t*.01?(Math.random()-.5)*(1-e/(t*.01)):0,a=o*c-s*l+n*Math.sin(i);r[e]+=a,l=c,c=a}}let i=0;for(let e of r)i=Math.max(Math.abs(e),i);for(let e=0;e<r.length;e++)r[e]=r[e]/i;return n}var tg=class{constructor(){this.buffers={},this.sequence={},this.assets=Object.values($h).flat().map(async e=>{try{let t=await fetch(`./audio/`+e+`.ogg`);if(t.ok)return[e,await t.arrayBuffer()]}catch{}}),this.volume=.72,this.last=-1,this.mute=!1}start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}if(!window.AudioContext)return;let e=this.ctx=new AudioContext,t=this.bus=e.createGain();this.music=e.createGain(),this.music.connect(t),this.master=e.createGain();let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,t.connect(n),n.connect(this.master);let r=e.createGain();r.gain.value=.25;let i=e.createWaveShaper();i.curve=Float32Array.from({length:4097},(e,t)=>{let n=(t-2048)/512,r=Math.abs(n)-.62;return r<=0?n:Math.sign(n)*(.62+.23*Math.tanh(r/.23))}),this.master.connect(r),r.connect(i),i.connect(e.destination);let a=e.createConvolver(),o=e.sampleRate*2,s=e.createBuffer(2,o,e.sampleRate);for(let e=0;e<2;e++){let t=s.getChannelData(e);for(let e=0;e<o;e++)t[e]=(Math.random()*2-1)*(1-e/o)**3}a.buffer=s;let c=e.createGain();c.gain.value=.24,t.connect(c),c.connect(a),a.connect(n),this.noise=e.createBuffer(1,o,e.sampleRate),this.clang=eg(e);let l=this.noise.getChannelData(0);for(let e=0;e<l.length;e++)l[e]=Math.random()*2-1;for(let t of this.assets)t.then(async t=>{if(!t)return;let[n,r]=t;this.buffers[n]=await e.decodeAudioData(r)}).catch(()=>{});this.level()}level(){this.ctx&&this.master.gain.setTargetAtTime(this.mute?0:this.volume,this.ctx.currentTime,.05)}voice(e,t,n,r=e,i=0,a=`sine`,o=.008,s=this.bus){if(!this.ctx||this.mute||this.ctx.state===`closed`)return;let c=this.ctx,l=c.currentTime+i,u=c.createGain(),d,f;if(a===`wind`){d=c.createBufferSource(),d.buffer=this.noise,d.loop=!0;let e=c.createBiquadFilter();e.type=`bandpass`,e.Q.value=.76,d.connect(e),e.connect(u),f=e.frequency}else d=c.createOscillator(),d.type=a,d.connect(u),f=d.frequency;f.setValueAtTime(e,l),f.exponentialRampToValueAtTime(r,l+n),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(t,l+o),u.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(s),d.start(l,a===`wind`?Math.random()*1.7:0),d.stop(l+n+.02)}bell(e,t=1,n=this.bus){[1,2.005,2.71,3.97,5.4,6.73].forEach((r,i)=>this.voice(r*e,t*.12/(i+1),3.5-i*.42,r*e*.998,.001*i,`sine`,.008,n))}score(e,t,n=!1){if(!this.ctx)return;let r=Math.floor(e*.999*(t?2:1.38));if(r===this.last)return;this.last=r;let i=(e,t,n,r,i,a,o)=>this.voice(e,t,n,r,i,a,o,this.music),a=[73.42,58.27,65.41,55][Math.floor(r/8)%4];if(r%4==0){if(i(270,.184,5,98,0,`wind`,1.28),i(1310,.043,6.1,290,0,`wind`,1.71),t)for(let e of[3,4,6,8]){let t=a*e;i(t,.041,3.65,t*1.003,.12,`sine`,.57),i(t*.996,.031,3.45,t*.991,.22,`sine`,.68)}for(let e of[1,1.004,1.5,2.003,3,3.992])i(a*e,.088/e,5.9,a*e*.997,0,`triangle`,.89)}if(r%8==0&&this.bell(a*(t?1:4),.43,this.music),[1,3,5,6].includes(r%8)){let e=[2,3,4,4.5,4,3,2.38,1.5][Math.floor(r/2)%8]*a;i(e,.038,2.7,e*1.002,0,`sine`,.11)}t&&n&&(i(72,.155,.33,36,.25),r%4==2&&i(a*6,.059,1.64,a*5.04,0,`triangle`,.245)),t&&r%3!=2&&(i(95,.25,.65,32),i(230,.23,.56,56,0,`wind`))}sample(e,t,n,r=0,i=0,a=1.5){if(!this.ctx||this.mute)return;let o=this.clang;if(e!==`clang`){let t=$h[e],n=this.sequence[e]??0;this.sequence[e]=(n+1)%t.length,o=this.buffers[t[n]]}if(!o)return;let s=this.ctx,c=s.currentTime+i,l=s.createBufferSource(),u=s.createGain(),d=s.createStereoPanner();l.buffer=o,l.playbackRate.value=n*(.94+Math.random()*.12),d.pan.value=Math.max(-1,Math.min(1,r)),u.gain.setValueAtTime(t,c),e===`chain`&&(u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(t,c+.009)),u.gain.setTargetAtTime(0,c+a*.47,a*.17),l.connect(u),u.connect(d),d.connect(this.bus),l.start(c,e===`chain`?Math.min(o.duration*.23,.144+Math.random()*.18):0),l.stop(c+a*1.17)}sweep(e,t,n,r){if(!this.ctx||this.mute)return;let i=this.ctx,a=i.currentTime,o=r===2,s=o?.132:.075,c=r<0?-1:1,l=(e===3?.69:e?.88:1)*(o?.79:1),u=i.createStereoPanner(),d=e?.095:o?.144:.36,f=e=>Math.max(-1,Math.min(1,e));u.pan.setValueAtTime(f(t+d*c),a),u.pan.linearRampToValueAtTime(f(t-d*c),a+s*1.73),u.connect(this.bus);for(let[e,t,r,c,d]of[[1570,.38,1.21,.15,-.015],[463,.78,.73,.216,0],[181,.66,.58,.27,.008]]){let f=i.createBufferSource(),p=i.createBiquadFilter(),m=i.createGain(),h=a+s+d,g=e*l*(.92+Math.random()*.16);f.buffer=this.noise,p.type=`bandpass`,p.Q.value=r,p.frequency.setValueAtTime(g*.33,a),p.frequency.exponentialRampToValueAtTime(g,h),p.frequency.exponentialRampToValueAtTime(g*.24,h+c),m.gain.setValueAtTime(1e-4,a),m.gain.linearRampToValueAtTime(t*n*(o?1.28:1),h),m.gain.exponentialRampToValueAtTime(1e-4,h+c),f.connect(p).connect(m).connect(u),f.start(a,Math.random()*1.46),f.stop(h+c+.01)}}play(e,t=0,n=0,r=0,i=0,a=1){if(!this.ctx||this.mute||this.ctx.state===`closed`)return;let o=t===3,s=o?.68:t?.87:1,c=1/(1+Math.max(r-1,0)*.123);if([`parry`,`block`,`cut`,`wound`,`quake`,`break`,`slip`].includes(e)){let t=this.ctx.currentTime,n=this.music.gain;n.cancelScheduledValues(t),n.setTargetAtTime(e===`parry`?.38:.57,t,.009),n.setTargetAtTime(1,t+.117,.094)}let l=(e,t,r=1,i=0,a=1.5)=>this.sample(e,t*c,r*s,n,i,a);switch(e){case`step`:l(`step`,o?.85:.56,.87),l(`chain`,.24,.87,.014,.19),l(`clang`,.038,1.07,.04,.093),o&&this.voice(91,.18*c,.35,29);break;case`raise`:l(`leather`,.32,1.28,0,.21),l(`clang`,.18,.71,.041,.12),l(`chain`,.24,1.27,.039,.17);break;case`lower`:l(`leather`,.16,.87,0,.19),l(`clang`,.09,.64,.072,.14);break;case`gather`:l(`leather`,.21,i===2?.78:1.11,0,.19),l(`chain`,.106,1.12,.025,.18);break;case`swing`:this.sweep(t,n,c,i),l(`chain`,.21,1.02,.021,.22);break;case`roll`:l(`leather`,.61,.82),l(`chain`,.27,.94,.046,.46),l(`step`,.56,.63,.303);break;case`parry`:l(`clang`,.84,1.24),l(`ring`,.53,1.19),l(`buckle`,.075,1.1,.017,.12),l(`toll`,.21,1.39,.038),l(`chain`,.24,1.33,.092,.32);break;case`block`:l(`guard`,.83,i===3?.59:.78,0,.47),l(`body`,.54,.72,.006,.23),l(`clang`,.62,.54,.001,.28),l(`clang`,.2,.96,.037,.14),l(`chain`,.44,.94,.047,.27),l(`step`,.27,.68,.142,.22);break;case`cut`:case`wound`:e===`cut`&&a>1&&(l(`guard`,.33,.64,.008,.22),this.voice(116,.23*c,.27,31,.022,`sine`,.007),a===3&&(l(`toll`,.32,.85,.041,.91),l(`ring`,.28,1.42,.023,.67),this.voice(920,.08*c,.73,904,.028))),l(`steel`,i>40?.21:.17,e===`cut`?.97:.74,0,.16),l(`clang`,i>40?.65:.53,e===`cut`?1.14:.73,0,.32),l(`clang`,.19,1.37,.026,.21),l(`body`,e===`wound`?.84:.67,i>40?.68:.85,.011),l(`chain`,.42,1.22,.057,.27);break;case`break`:case`crack`:l(`guard`,.61,.53,0,.42),l(`buckle`,.24,.68,.019,.32),l(`chain`,.45,.73,.048,.51),e===`break`&&l(`ring`,.32,.83,.038,.88),this.voice(184,.35*c,.45,36,0,`sine`,.004),this.voice(2130,.17*c,.32,147,.01,`wind`);break;case`slip`:this.voice(1870,.19,.34,108,0,`wind`,.055),this.voice(277,.071,.47,587,.035),l(`ring`,.19,1.58,.05,.38);break;case`tell`:i===2&&l(`ring`,.22,1.23,.01,.29),i===3&&l(`rock`,.37,.56,.02,.79),l(`clang`,.146,.64,.026,.18),l(`chain`,.33,.75,.046,.33);break;case`slain`:l(`chain`,.31,.82,.142);break;case`collapse`:l(`body`,t===3?.91:.6,t===3?.56:.87),l(`chain`,.48,t===2?1.27:.72,.038),t===1&&l(`toll`,.41,.73,.22),t===2&&l(`leather`,.36,.63,.11),t===3&&l(`rock`,.64,.69,.026),l(`guard`,.28,.71,.413);break;case`death`:l(`body`,.68,.69,.42),l(`chain`,.52,.88,.55),l(`guard`,.39,.66,.57);break;case`phase`:case`quake`:l(`rock`,.93,.79),l(`rock`,.61,1.38,.119),l(`guard`,.3,.41,.24);break;case`engage`:case`chant`:case`bless`:l(`toll`,.38,.62);break;case`lift`:l(`leather`,.26,1.21)}let u=this.voice.bind(this);switch(e){case`enter`:case`engage`:case`bless`:this.bell(e===`bless`?220:82),u(122,.36,1.54,34);break;case`hover`:u(540,.037,.19,360),u(225,.045,.18,170);break;case`step`:u(145,.051*c,.17,56),u(1540,.028*c,.18,490,0,`wind`);break;case`roll`:u(270,.31,.38,960,0,`wind`,.064),u(168,.098,.26,35);break;case`tell`:u(470,.14,.7,1590,0,`wind`,.23),u(90,.094,.63,170,0,`triangle`,.33);break;case`chant`:this.bell(187,.68),u(235,.28,1.36,1650,0,`wind`,1.18);break;case`cut`:case`wound`:u(e===`wound`?116:153,(i>40?.39:.24)*c,.34,38,0,`sine`,.004),u(2860,.31*c,.15,216,0,`wind`,.003),u(797*s,.04*c,.201,664*s);break;case`parry`:{let e=.98+Math.random()*.04;u(137,.3,.25,45,0,`sine`,.003),u(4180,.29,.14,725,0,`wind`,.003);for(let[t,n,r]of[[686,.094,.58],[1133,.065,.89],[1716,.052,.35],[2675,.025,.21]])u(t*e,n,r,t*e*.997,0,`sine`,.003);break}case`block`:u(122,.42,.313,39,0,`sine`,.003),u(1470,.32,.19,164,0,`wind`,.002),u(293,.12,.33,287,0,`sine`,.003),u(573,.052,.218,568);break;case`phase`:case`slain`:case`death`:case`quake`:u(160,.66,1.4,29),u(540,.72,2.3,40,0,`wind`),this.bell(e===`death`?62:110,.85);break;case`heal`:case`lift`:case`won`:[294,440,587,740,881].forEach((e,t)=>u(e,.071,1.33,e*1.002,t*.096))}}},ng=`dreadbell.progress.1`;async function rg(){}function ig(e){let t=JSON.stringify(e);try{localStorage.setItem(ng,t)}catch{}}function ag(){let e;try{e=void 0}catch{}try{let t=JSON.parse(e||localStorage.getItem(ng)||`null`);if(t&&Array.isArray(t.gifts)&&t.gifts.length<=2&&t.gifts.every(e=>[0,1,2].includes(e))&&Number.isInteger(t.cycle)&&t.cycle>0)return t}catch{}return{gifts:[],cycle:1,deaths:0}}var og=e=>document.querySelector(e),sg=og(`#menu`),cg=og(`#panel`),lg=og(`#hud`),ug=og(`#scene`),dg=cg.innerHTML,fg=og(`.crest`).outerHTML,pg=new Set,mg=new tg,hg={yaw:0,pitch:.086,x:0,z:0,block:!1,run:!1,walk:!1,shake:!0,sensitivity:1},gg,$,_g,vg=[],yg=0,bg=`loading`,xg=null,Sg=2,Cg=!1,wg=!1,Tg=!1,Eg=!1,Dg=!1,Og=0,kg=0,Ag=0,jg=0,Mg=()=>bg===`play`;function Ng(){mg.mute=Cg||wg||document.hidden,mg.level(),og(`#sound`).setAttribute(`aria-label`,wg?`Enable sound`:`Mute sound`),og(`#sound`).innerHTML=`<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7"><path d="M2 9h4l6-5v16l-6-5H2Z"/>`+(wg?`<path d="M16 9l6 6m0-6-6 6"/>`:`<path d="M15 8q4 4 0 8m3-11q7 7 0 14"/>`)+`</svg>`}function Pg(){Object.assign(_g,{quality:Sg,manualMuted:wg,volume:mg.volume,sensitivity:hg.sensitivity,shake:hg.shake}),ig(_g)}for(let e=0;e<63;e++){let e=document.createElement(`i`);e.style.cssText=`left:`+Math.random()*100+`%;animation-delay:-`+Math.random()*18+`s;animation-duration:`+(6+Math.random()*13)+`s`,og(`.ash`).appendChild(e)}og(`#sound`).onclick=()=>{wg=!wg,Ng(),mg.start(),_g&&Pg(),mg.play(`hover`)},Ng();function Fg(){pg.clear(),Tg=Eg=!1,hg.walk=hg.run=hg.block=!1}function Ig(e,t=!0){vg.length&&(yg=(e+vg.length)%vg.length,vg.forEach((e,t)=>e.classList.toggle(`selected`,t===yg)),t&&mg.play(`hover`))}function Lg(e,t,n,r,i){bg=e,Fg(),document.pointerLockElement&&document.exitPointerLock(),sg.hidden=!1;let a=e===`atlas`||e===`talents`||e===`local`;sg.className=e===`title`?`title`:a?`book`:``,lg.hidden=!0,cg.innerHTML=e===`title`?dg:a?n+`<nav id="options"></nav>`:fg+`<h2>`+t+`</h2><div class="rule"></div>`+n+`<nav id="options"></nav>`;let o=og(`#options`);o.replaceChildren(),vg=r.map(([e,t],n)=>{let r=document.createElement(`button`);return r.innerHTML=e,r.onpointerenter=()=>Ig(n),r.onfocus=()=>Ig(n,!1),r.onclick=()=>{mg.start(),mg.play(`hover`),t()},o.appendChild(r),r}),Ig(0,!1),xg=i}function Rg(e){for(let t of cg.querySelectorAll(`[data-go]`)){let n=vg.push(t)-1;t.onpointerenter=()=>Ig(n),t.onfocus=()=>Ig(n,!1),t.onclick=()=>{mg.play(`hover`),e(t.dataset.go)}}}function zg(e,t=u(_g.journey)){let n=_g.journey,r=[[e===Kg?`Resume`:`Back`,e],[`Skills · `+m(n),()=>Bg(()=>zg(e,t))]];_g.won||e===Kg&&$.kind===`story`||r.push([`Continue story`,()=>qg(!1)]),Lg(`atlas`,``,Rh(n,t),r,e),Rg(n=>{if(/^r\d$/.test(n))return zg(e,+n[1]);e===Kg&&$.kind===`story`&&($.enemies[$.index].active||$.wave||$.p.hp<$.p.maxHP)?Lg(`leave`,`Leave this encounter?`,`<p>You will return at the last story checkpoint. Side quests and skills are saved.</p>`,[[`Stay`,()=>zg(e,t)],[`Travel`,()=>Jg(n,t)]],()=>zg(e,t)):Jg(n,t)})}function Bg(e){let t=_g.journey;Lg(`talents`,``,zh(t),[[`Back`,e]],e),Rg(n=>{let r=+n.slice(1);h(t,r)&&($?.journey===t&&Pp($),Pg(),mg.play(`bless`),Bg(e),Ig(vg.findIndex(e=>e.dataset.go===n),!1))})}function Vg(e){Lg(`local`,``,Xh($,hg.yaw),[[`Resume`,Kg],[`Auto track`,()=>{Zh($,null),Kg()}],[`World atlas`,()=>zg(Kg,$.region)]],e),Rg(e=>{Zh($,e),Kg()})}function Hg(){let e=[],t=!_g.won&&(_g.cycle>1||_g.journey.done>0||_g.deaths>0||_g.journey.found.some(Boolean)||_g.journey.trials.some(Boolean)||_g.journey.hunts.some(Boolean)||_g.journey.discoveries.some(Boolean));t&&e.push([`Continue`,()=>qg(!1)]),_g.won&&e.push([`Next pilgrimage · `+(_g.cycle+1),()=>qg(!0,_g.cycle+1)]),e.push([`New game`,()=>t||_g.won?Lg(`confirm`,`Begin anew?`,`<p>This will replace your current pilgrimage.</p>`,[[`Keep progress`,Hg],[`Start over`,()=>qg(!0)]],Hg):qg(!0)],[`World atlas`,()=>zg(Hg)],[`Controls`,()=>Ug(Hg)],[`Settings`,()=>Wg(Hg)]),Lg(`title`,``,``,e,null)}function Ug(e){Lg(`controls`,`Controls`,`<div class="grid">`+[[`Move`,`W A S D`],[`Camera`,`Mouse / ← →`],[`Quick strike`,`LMB / J`],[`Heavy strike`,`F / K`],[`Guard`,`RMB / L`],[`Evade`,`Space`],[`Walk / Sprint`,`C / Shift`],[`Heal`,`R`],[`Target lock`,`Q`],[`Pause`,`Esc / P`],[`Local map / Atlas / Skills`,`M / Tab / G`],[`Interact`,`E`],[`Active arts`,`1 · 2 · 3`]].map(([e,t])=>`<div>`+e+`<kbd>`+t+`</kbd></div>`).join(``)+`</div><p>Time a guard or fill the gold bar to expose a foe. Strike once for bonus damage.<br>Roll through shockwaves. A late dodge restores stamina and empowers your next hit.</p>`,[[`Back`,e]],e)}function Wg(e){Lg(`settings`,`Settings`,`
   <label>Graphics<select id="quality"><option value="0">Performance</option><option value="1">Balanced</option><option value="2">High</option></select></label>
   <label>Master volume<input type="range" min="0" max="100" id="volume"></label>
   <label>Mouse sensitivity<input type="range" min="20" max="230" id="mouse"></label>
   <label>Camera shake<input type="checkbox" id="shake"></label><p>Changes are saved automatically.</p>`,[[`Back`,e]],e),og(`#quality`).value=Sg,og(`#volume`).value=Math.round(mg.volume*100),og(`#mouse`).value=hg.sensitivity*100,og(`#shake`).checked=hg.shake;for(let e of cg.querySelectorAll(`input,select`))e.oninput=()=>{Sg=+og(`#quality`).value,mg.volume=og(`#volume`).value/100,hg.sensitivity=og(`#mouse`).value/100,hg.shake=og(`#shake`).checked,mg.level(),Pg()}}function Gg(){$&&$.mode===`play`&&Lg(`pause`,`Paused`,`<p>`+r[$.region].name+` · Level `+p($.journey)+` &nbsp; · &nbsp; `+_g.deaths+` deaths</p>`,[[`Resume`,Kg],...$.map?[[`Local map`,()=>Vg(Gg)]]:[],[`World atlas`,()=>zg(Kg,$.region)],[`Pilgrim arts`,()=>Bg(Gg)],[`Controls`,()=>Ug(Gg)],[`Settings`,()=>Wg(Gg)],[`Return to title`,Hg]],Kg)}function Kg(){if(bg=`play`,vg=[],Fg(),sg.hidden=!0,lg.hidden=!1,Ag=performance.now(),jg=0,mg.start(),ug.requestPointerLock)try{ug.requestPointerLock()?.catch(()=>{})}catch{}}function qg(e,t=1){e&&(Object.assign(_g,{cycle:t,gifts:[],won:!1,deaths:0,journey:null}),d(_g),Pg()),Jg(`story`,u(_g.journey))}function Jg(e,t){$=Lp(_g,e,t),og(`#quest`).dataset.index=``,og(`#arts`).innerHTML=s.slice(0,3).map((e,t)=>`<div>`+Nh(t)+`<b></b><kbd>`+(t+1)+`</kbd></div>`).join(``),hg.yaw=0,hg.pitch=.086,gg.reset(),Og=0,kg=0,og(`#notice`).textContent=``,og(`#keytips`).style.opacity=0,og(`#interact`).textContent=``,og(`#banner`).style.opacity=0,Kg(),mg.play(`enter`),Xg(r[t].name,2.2),e===`roam`&&Yg(`M to track a destination · E to interact · Tab to travel`,4),$.wards.length&&Yg(r[t].rite+` · Find both golden seals`,4)}function Yg(e,t=1.3){og(`#notice`).textContent=e,Og=$.time+t}function Xg(e,t=2.7){og(`#banner`).textContent=e,kg=$.time+t}function Zg(){switch($.mode){case`lost`:_g.deaths++,Pg(),Lg(`lost`,`Claimed by the tide`,`<p>`+[`Strike while the keeper recovers.`,`A well-timed guard leaves the vicar exposed.`,`Roll as the king strikes the ground.`][$.enemies[$.index].id-1]+`</p>`,[[`Retry checkpoint`,()=>Jg($.kind,$.region)],[`World atlas`,()=>zg(Hg,$.region)],[`Return to title`,Hg]],Hg);break;case`gift`:Lg(`gift`,`Choose a blessing`,`<p>`+$.title+` · 100 XP<br>Your wounds close at the next checkpoint.</p>`,se.map((e,t)=>[e+`<small>`+ce[t]+`</small>`,()=>{Up(_g,$,t),Pg(),qg(!1),Yg(`Level `+p(_g.journey)+` · Checkpoint saved · G to spend skill points`,3.5)}]),null);break;case`won`:{let e=$.journey,t=$.region,n=$.kind===`hunt`;Up(_g,$),Pg(),mg.play(`won`);let a=_g.won?[`Next pilgrimage`,()=>qg(!0,_g.cycle+1)]:[n?`Continue story`:`Travel to `+r[u(e)].name,()=>qg(!1)];Lg(n?`hunted`:_g.won?`won`:`crossing`,n?`Hunt complete`:_g.won?`The six bells rise`:`Bell restored`,`<p>`+$.title+` · `+(f(e)-$.startXP)+` XP earned<br>`+(_g.won?`All six bells ring above the waking sea.`:r[u(e)].story)+`<br>Level `+p(e)+` · `+e.done+` / `+i+` main quests</p>`,[a,[`World atlas`,()=>zg(Hg,t)],[`Pilgrim arts`,()=>Bg(()=>zg(Hg,t))],[`Return to title`,Hg]],Hg);break}}}var Qg={KeyJ:`light`,KeyK:`heavy`,KeyF:`heavy`,Space:`roll`,KeyR:`heal`,Digit1:`comet`,Digit2:`aegis`,Digit3:`renewal`};window.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.code;if(!Mg()){if(e.repeat)return;if((t===`Escape`||bg===`local`&&t===`KeyM`||bg===`atlas`&&t===`Tab`||bg===`talents`&&t===`KeyG`)&&xg){e.preventDefault(),xg();return}if([`INPUT`,`SELECT`].includes(e.target.tagName)||!vg.length)return;[`ArrowUp`,`KeyW`,`ArrowDown`,`KeyS`].includes(t)?(e.preventDefault(),Ig(yg+([`ArrowUp`,`KeyW`].includes(t)?-1:1)),vg[yg].focus()):t===`Enter`&&e.target!==og(`#sound`)&&!e.repeat&&(e.preventDefault(),vg[yg].click())}else if([`Tab`,`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(t)&&e.preventDefault(),!e.repeat){if(t===`Escape`||t===`KeyP`)Gg();else{if($.p.hp>0){if(t===`KeyM`&&$.map)return Vg(Kg);if(t===`Tab`||t===`KeyM`)return zg(Kg,$.region);if(t===`KeyG`)return Bg(Kg);if(t===`KeyE`)return Bp($)}pg.add(t),t===`KeyQ`&&(ve($),$.lock||Yg(`Free camera`,.75)),Qg[t]&&ye($,Qg[t])}}}),window.addEventListener(`keyup`,e=>pg.delete(e.code)),ug.addEventListener(`mousedown`,e=>{Mg()&&(e.button===0&&(Eg=!0,ye($,`light`)),e.button===2&&(Tg=!0),e.button===1&&ve($))}),window.addEventListener(`mouseup`,e=>{e.button===2&&(Tg=!1),e.button===0&&(Eg=!1)}),window.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{Mg()&&!$.lock&&(Dg||Eg||Tg)&&(hg.yaw+=P(e.movementX,-250,250)*.0028*hg.sensitivity,hg.pitch=P(hg.pitch+e.movementY*.002*hg.sensitivity,-.07,.62))}),document.addEventListener(`pointerlockchange`,()=>{let e=Dg;Dg=document.pointerLockElement===ug,e&&!Dg&&Mg()&&Gg()}),window.addEventListener(`blur`,()=>{Fg(),Mg()&&Gg()}),document.addEventListener(`visibilitychange`,()=>{Ng(),document.hidden&&Mg()&&Gg()}),window.addEventListener(`resize`,()=>gg?.resize(Sg)),ug.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),r_(`Graphics connection lost. Reload to return to your checkpoint.`)});function $g(){for(let e of $.events){let{type:t,actor:n}=e,i=r[$.region];if(e.trial){Pg();let e=$.journey.trials[$.region];Yg(i.trial[0]+` · `+e+` / `+i.trial[3]+(e===i.trial[3]?` · +40 XP`:``),2)}if([`counter`,`evade`,`finish`,`heavy`].includes(t))continue;if(t===`memory`){Pg();let t=$.journey.found[$.region]===7;Yg(i.memories[e.amount],4),t&&Xg(i.keepsake+` · +50 XP`,2.8)}if(t===`altar`&&Yg($.wards.length?`One golden seal remains`:`The way is open`,1.6),[`brazier`,`unseal`,`heirloom`,`relic`].includes(t)){Pg();let e=$.journey.discoveries[$.region];t===`brazier`&&Yg((e&3)==3?`The warden awaits in the central hall`:`One more fire in the opposite wing`,3.4),t===`unseal`&&(Xg($.map.secret,2),Yg(`The hidden wall has risen · High Walk open`,3.2)),t===`heirloom`&&Yg(`Royal heirloom · +2% attack power this pilgrimage`,3.8),t===`relic`&&Yg(`Heartstone · +5 HP · Take the High Walk to the castle`,3.8),$.nextUpdate=0}t===`warning`&&Yg([``,`Flame underfoot`,`Frost drains stamina`,`Leeching roots`,`Mirage flare`,`Starfall`][e.amount],.92),t===`wave`&&Xg(n.name,1.3),t===`unlearned`&&Yg(`Unlock this art with G`),t===`cooling`&&Yg(`Recharging · `+e.amount+`s`,.72),t===`art`&&Yg(s[e.amount][0],.8);let a={art:e.amount===0?`phase`:`heal`,absorb:`parry`,memory:`bless`,brazier:`bless`,relic:`bless`,heirloom:`bless`,unseal:`won`,altar:`bless`,wave:`engage`,warning:`tell`}[t]??t;gg.fx({...e,type:a},$);let o=n.x-$.p.x,c=n.z-$.p.z,l=Math.hypot(o,c),u=(o*Math.cos(hg.yaw)+c*Math.sin(hg.yaw))/Math.max(2,l);mg.play(a,n.id,u*.83,l,e.amount,e.weight),t===`break`&&Yg(`Stance broken  ·  Strike now`,1.15),t===`crack`&&Yg(`Guard broken`,.85),t===`slip`&&!$.events.some(e=>e.trial)&&Yg(`Perfect evade  ·  Strike now`,1.45),t===`cut`&&e.opening&&!$.events.some(e=>e.trial)&&Yg((e.opening===`counter`?`Riposte`:e.opening===`breach`?`Crushing blow`:`Reversal`)+`  ·  `+e.amount,.76),t===`parry`&&!e.trial&&Yg(`Perfect guard  ·  Strike now`,1.28),t===`chant`&&Yg(`Leave the marked ground`,1.27),t===`phase`&&Xg([`The tide awakens`,`The forest burns`,`Winter descends`,`The roots awaken`,`The sun goes dark`,`The last eclipse`][$.region],1.48),t===`slain`&&Xg($.duel?`Warden defeated`:$.wave+1<$.line.length?`Wave cleared`:$.title,1.28),t===`tired`&&Yg(`Low stamina`,.6),t===`empty`&&Yg($.p.vials?`Health full`:`No vials left`,.8),t===`engage`&&(kg=0)}$.events.length=0}function e_(e,t){og(e).style.setProperty(`--val`,t)}function t_(e){let t=$.p,n=$.enemies[$.index],i=n.id===3,a=n.active&&n.hp>0;e_(`.health`,t.hp/t.maxHP),e_(`.stamina`,t.sp/100),og(`#shade`).style.setProperty(`--hurt`,t.flash*2.6),og(`#count`).textContent=t.vials;let o=og(`#quest`),s=$.journey,c=r[$.region],u=[$.region,$.stage,$.wave,$.wards.length,s.found[$.region],f(s),m(s),!!$.duel].join(`-`);if(o.dataset.index!==u){o.dataset.index=u;let e=$.wards.length?c.rite+` · `+(2-$.wards.length)+`/2`:$.kind===`roam`?`Memories · `+l(s.found[$.region])+`/3`:n.name+($.line.length>1?` · `+($.wave+1)+`/`+$.line.length:``);o.innerHTML=($.duel?$.map.crypt:$.title)+`<small>`+($.duel?n.name:e)+`</small><small>`+($.map?`M · Map　`:``)+`Tab · Atlas　 G · Skills</small>`,og(`#level`).textContent=`Lv `+p(s)+`　`+f(s)+` XP`+(m(s)?`　◆ `+m(s)+` unspent`:``)}for(let[e,n]of[...og(`#arts`).children].entries())n.hidden=!s.ranks[e],n.querySelector(`b`).textContent=Math.ceil(t.timers[e])||``,n.className=t.timers[e]?`cooling`:``;let d=zp($),h=og(`#interact`),g=d&&re(t,d)<1.95,_=$.wards[0]??($.kind===`roam`?d:null),v=og(`#radar`);if(Qh($,hg.yaw,v,h),g)h.textContent=`E　`+(d.type===`altar`?c.rite:Bh[d.type]),$.nextUpdate=0;else if($.map)v.hidden&&(h.textContent=``);else if(_){let e=te(hg.yaw,ne(t,_));h.textContent=[`↑`,`↗`,`→`,`↘`,`↓`,`↙`,`←`,`↖`][(Math.round(e*4/Math.PI)+8)%8]+`　`+(_.type===`altar`?`Golden seal`:`Memory`)+` · `+Math.ceil(re(t,_))+` m`}else h.textContent=$.kind===`roam`?`Memories restored · Tab to travel`:``;og(`#notice`).style.opacity=+($.time<Og),og(`#banner`).style.opacity=+($.time<kg),og(`#lock`).hidden=!$.lock||!e.visible,og(`#foe`).hidden=i||!a||!e.visible,og(`#boss`).hidden=!i||!a;for(let t of[`#foe`,`#lock`])og(t).style.left=e.x+`%`,og(t).style.top=Math.max(7,e.y-(t===`#foe`?n.id===2?17:12:0))+`%`;if(a){let e=i?`#boss`:`#foe`;og(e+` span`).textContent=n.name,e_(e+` .gauge`,n.hp/n.maxHP);let r=og(e+` .stance`);r.classList.toggle(`open`,!!n.opening),r.style.setProperty(`--strain`,n.opening?1:n.poise/n.limit),og(`#lock`).classList.toggle(`ready`,!!n.opening||t.reprisal>0)}let y=og(`#keytips`);y.style.opacity=i&&a||$.time>18||h.textContent?0:1;let b=a?`<kbd>LMB</kbd> Strike　<kbd>F</kbd> Heavy　<kbd>RMB</kbd> Guard　<kbd>Space</kbd> Roll`:`<kbd>WASD</kbd> Move　<kbd>Shift</kbd> Sprint　<kbd>Q</kbd> Lock on　<kbd>R</kbd> Heal`;y.innerHTML!==b&&(y.innerHTML=b)}function n_(e){if(Mg()){let t=Math.max(0,Math.min(.1,(e-Ag)/1e3));Ag=e;let n=e=>Number(pg.has(e));for(hg.x=n(`KeyD`)-n(`KeyA`),hg.z=n(`KeyW`)-n(`KeyS`),hg.block=Tg||pg.has(`KeyL`),hg.walk=pg.has(`KeyC`),hg.run=!hg.walk&&(pg.has(`ShiftLeft`)||pg.has(`ShiftRight`)),hg.yaw+=(n(`ArrowRight`)-n(`ArrowLeft`))*t*2.42,hg.pitch=P(hg.pitch+(n(`ArrowDown`)-n(`ArrowUp`))*t,-.07,.62),jg+=t;jg>=1/120;)Hp($,hg,1/120),jg-=1/120;$g(),mg.score($.time,$.index===2&&$.enemies[2].active,$.enemies[$.index].phase===2),t_(gg.draw($,hg,Sg,t)),$.mode!==`play`&&Zg()}requestAnimationFrame(n_)}function r_(e){document.documentElement.dataset.bootError=`true`,Lg(`error`,`The mist lingers`,`<p>`+e+`</p>`,[[`Reload`,()=>location.reload()]],null)}try{let e=rg(e=>{Cg=e,Ng()});gg=await Ah(ug),await e,_g=ag(),d(_g),Sg=_g.quality??2,mg.volume=_g.volume??.72,wg=_g.manualMuted??!1,hg.sensitivity=_g.sensitivity??1,hg.shake=_g.shake??!0,Ng(),gg.resize(Sg),gg.draw(fe(),hg,Sg,0),Hg(),requestAnimationFrame(n_)}catch(e){console.error(e),r_(`Check your connection and enable WebGL 2 in your browser.`)}