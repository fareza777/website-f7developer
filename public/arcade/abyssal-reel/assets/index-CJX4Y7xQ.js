(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const yf={research:'<path fill="#1db9eb" stroke="#92ffff" d="M1.5 9 7 3H17L22.5 9 12 21Z"/><path stroke="#b3fffc" stroke-width="1.5" d="M2 9H22M12 21 8 9 12 3 16 9 12 21"/>',vault:'<rect x="2" y="3" width="20" height="18" rx="3"/><circle cx="12" cy="12" r="5"/><path d="M9 9 15 15M9 15 15 9M19 8H22M19 16H22"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.2-6.2 3.2L7 14 2 9.3l6.9-1Z"/>',route:'<path d="M2 5 8 3 16 5 22 3V19L16 21 8 19 2 21ZM8 3V19M16 5V21"/>',mission:'<rect x="4" y="4" width="16" height="18" rx="2"/><path d="M9 2H15V6H9ZM8 14 11 17 16 11"/>',station:'<path d="M2 21H22M5 21V4H18V21M2 7H22M9 21V16H14V21M9 11H14"/>',ocean:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12H22M5 6H19M5 18H19"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15V17"/>',sound:'<path fill="currentColor" d="M3 9H7L13 4V20L7 15H3Z"/><path d="M16.5 8q4 4 0 8M19 5q7 7 0 14"/>',mute:'<path fill="currentColor" d="M3 9H7L13 4V20L7 15H3Z"/><path d="m17 10 5 5m0-5-5 5"/>',settings:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M9.5 1H14.5L15 4 17 5 20 4 22.5 8.4 20 10.5V13.5L22.5 15.6 20 20 17 19 15 20 14.5 23H9.5L9 20 7 19 4 20 1.5 15.6 4 13.5V10.5L1.5 8.4 4 4 7 5 9 4ZM8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12"/>',pause:'<path stroke-width="5" d="M8 5V19M16 5V19"/>',book:'<path d="M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4 3L12 13v.5M12 17h.01"/>',close:'<path d="M5 5L19 19M5 19L19 5"/>',bolt:'<path fill="currentColor" d="M14 2 4 14H11L10 22 20 10H13Z"/>',cargo:'<path d="M3 7 12 2 21 7V17L12 22 3 17ZM3 7 12 12 21 7M12 12V22M7.5 4.5 16.5 9.5"/>',coin:'<circle cx="12" cy="12" r="10" fill="#f6a111" stroke="#ffe370"/><path d="M14 7H11C7 7 7 12 11 12H13C17 12 17 17 13 17H9M12 5V19" stroke="#fff4aa"/>',magnet:'<path d="M4 3V13A8 8 0 0 0 20 13V3H15V13A3 3 0 0 1 9 13V3ZM4 8H9M15 8H20"/>',sonar:'<circle cx="12" cy="12" r="10"/><path d="M12 12 19 5M17 12A5 5 0 1 1 12 7"/><circle cx="12" cy="12" r="1"/>',up:'<path d="M12 21V3L4 11M12 3L20 11"/>',down:'<path d="M12 3V21L4 13M12 21L20 13"/>',hull:'<path d="M4 6 12 2 20 6 19 16 12 22 5 16ZM12 3V21"/>',prop:'<circle cx="12" cy="12" r="2"/><path d="M11 10Q5 1 12 2Q19 2 13 10M14 12Q25 11 21 17Q17 23 13 14M10 12Q0 11 3 17Q7 23 11 14"/>',drone:'<rect x="5" y="8" width="17" height="9" rx="4.5"/><path d="M5 12 2 8V17L5 12M12 8V4H15"/><circle cx="17" cy="12.5" r="2"/>',film:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9 15 12 10 15Z" fill="currentColor"/>',anchor:'<circle cx="12" cy="5" r="3"/><path d="M12 8V21M7 11H17M3 15Q12 27 21 15M3 18V14H6M21 18V14H18"/>',check:'<path d="M4 12 10 18 21 6"/>'},le=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+yf[i]+"</svg>";function Mf(){document.querySelectorAll("[data-icon]").forEach(i=>i.outerHTML=le(i.dataset.icon))}const ci=["Sunlit Shallows","Crystal Canyon","Lost Atlantis","Shipwreck Graveyard","Volcanic Abyss","Frozen Trench","Cosmic Rift"],He=[150,400,800,1400,2e3,3500,5e3],Xo=["Yellow Scout","Nautilus MK-II","Titan Explorer","Abyss Hunter","Leviathan X","Astra Omega","Voidbreaker"],ki=["Azure Pacific","Frozen Arctic","Midnight Atlantic","Crimson Rift","The Endless Abyss"],Ga=["Common","Uncommon","Rare","Epic","Legendary","Mythic"],yi=["#bceaff","#41ffa9","#3eb4ff","#cf7cff","#ffb324","#ff4676"],Sf=["Captain’s Chest|Harbor Anchor|Brass Compass|Tide Clock|Quartz Geode|Iron Strongbox|Engine Core|Survey Globe|Star Fragment|Galleon Key|Copper Diving Bell|Postal Crate|Coastal Sextant|Steam Rotor|Brass Circlet","Mariner’s Cache|Reef Anchor|Navy Compass|Ship Clock|Cobalt Quartz|Cargo Safe|Titanium Core|Golden Astrolabe|Iron Meteorite|Sextant Key|Salvage Diving Bell|Survey Container|Royal Sextant|Canyon Impeller|Azurite Diadem","Temple Coffer|Stone Anchor|Sun Compass|Astral Clock|Moonstone Geode|Royal Vault|Ion Cell|Solar Astrolabe|Comet Shard|Atlantean Key|Temple Diving Bell|Archive Capsule|Celestial Sextant|Aqueduct Wheel|Crown of Atlantis","Admiral’s Chest|Galleon Anchor|Gyrocompass|Deck Chronometer|Storm Crystal|Dreadnought Safe|Fusion Core|Eclipse Orrery|Meteor Heart|Cabin Key|Iron Pressure Bell|Armored Cargo|Navigating Arc|Titan Turbine|Coronation Crown","Obsidian Coffer|Titan Anchor|Lava Compass|Doomsday Clock|Inferno Geode|Imperial Safe|Magma Core|Celestial Atlas|Abyssal Singularity|Caldera Key|Thermal Diving Bell|Thermal Container|Solar Arc|Geothermal Rotor|Volcanic Crown","Icebound Chest|Frost Anchor|Pole Finder|Winter Clock|Glacial Geode|Arctic Locker|Cryogenic Core|Polar Astrolabe|Frozen Meteor|Boreal Key|Insulated Diving Bell|Ice Sample Case|Prism Sextant|Glacier Pump|Aurora Crown","Stellar Casket|Gravity Anchor|Void Compass|Epoch Clock|Nebula Quartz|Deep Space Vault|Pulsar Cell|Galaxy Orrery|Rift Meteorite|Zenith Key|Orbital Pressure Bell|Probe Crate|Parallax Sextant|Warp Turbine|Crown of Stars"].map(i=>i.split("|")),Cc=[["Quick",34,72,"Lockplates guard a surviving route ledger."],["Balance",320,174,"Cast flukes held a ship steady in a cross-current."],["Quick",2,19,"A calibrated dial preserves its last magnetic heading."],["Quick",4,28,"Steel springs drove its tide markers for decades."],["Jet",40,61,"Pressure sealed a lattice of crystals inside this rock."],["Safe",170,87,"Three precision tumblers protect the contents."],["Balance",112,96,"Ceramic shields once protected its power assembly."],["Balance",18,49,"Nested brass circles trace a forgotten star chart."],["Jet",57,44,"A fusion crust formed on entry through the atmosphere."],["Quick",1,21,"The toothed shaft bears a maker’s mark from a lost foundry."],["Giant",1820,265,"An airtight shell protected instruments on early survey runs."],["Giant",940,386,"A sealed hold preserved supplies from an abandoned expedition."],["Quick",3,29,"A silver mirror measured angles between distant points of light."],["Jet",235,128,"The angled fins converted water flow into mechanical power."],["Safe",7,37,"Three concealed catches hold a ring of hand-cut stones."]],bf=[[0,0,0,1,1,1,2,2,3,0,1,1,2,1,3],[1,0,1,1,2,2,2,3,3,1,2,2,3,2,3],[1,2,2,2,3,3,3,4,4,2,3,2,3,3,4],[2,2,3,3,3,4,4,4,5,2,3,3,4,4,4],[3,3,4,4,4,4,5,5,5,3,4,3,4,4,5],[3,4,4,4,5,4,5,5,5,3,4,4,4,4,5],[4,4,4,5,5,4,5,5,5,4,4,4,5,4,5]],Oe=[];for(let i=0;i<ci.length;i++)for(let t=0;t<Cc.length;t++){const e=i<5?t<9?i*9+t:45+i*6+t-9:75+(i-5)*15+t,[n,s,r,a]=Cc[t],o=bf[i][t],l=Math.round([95,245,580,1510,3900,8750,18400][i]*[1,1.2,1.62,2.24,3.25,5][o]*(1+t*.035)/5)*5,c=Math.round(s*(1+.123*i+.05*o)*10)/10,h=Math.round(r*(1+.05*i+.04*o));Oe[e]={name:Sf[i][t],z:i,k:t,id:e,rarity:o,value:l,kind:n,weight:c,size:h,lore:a}}const Zi=ci.map((i,t)=>Oe.filter(e=>e.z===t).sort((e,n)=>e.k-n.k)),ye=i=>Math.floor(i).toLocaleString("en-US"),Mn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ve=i=>Number.isFinite(i)?Math.max(0,Math.floor(i)):0,cu=i=>[0,5,20,70,205,560][i],Ef=[["Research Lab",480,4,"Earn 1 more material per find per level."],["Drone Hangar",580,4,"Deploy 1 more drone and earn 20% more scrap per level."],["Trading Center",675,5,"Sell for 8% more per level."],["Sonar Tower",820,5,"Add 18 m of range per level. Level 3 reveals hidden signals nearby."],["Refinery",865,5,"Recycle each sold relic into 1 material per level."],["Museum",350,3,"New finds grant extra cash equal to 25% of base value per level."],["Shipyard",1090,7,"Save 10% on future hull upgrades per level."]],Pc=[["Shallow Patrol",10,520,1,0,"520 cash · 1 material"],["Canyon Survey",30,0,9,0,"9 materials from titanium"],["Wreck Recovery",60,0,6,1,"1 blueprint · 6 materials"],["Crystal Mining",120,0,28,0,"28 crystal materials"],["Abyss Expedition",240,0,60,2,"2 blueprints · 60 materials"]],Tf=[["Ancient Navigation",[[0,2],[0,3],[0,12],[1,2],[1,7]],"+10% sonar range"],["Lost Royal Treasury",[[0,0],[0,14],[1,5],[1,14],[2,14]],"+8% sale value"],["Industrial Revolution",[[0,6],[0,13],[1,6],[2,6],[3,13]],"+10% winch power"],["Crystal Collection",[[0,4],[1,4],[2,4],[3,4],[4,4]],"+12% battery life"],["Cosmic Fragments",[[0,8],[2,8],[3,8],[4,8],[5,8],[6,8]],"+15% drone income"]].map(([i,t,e])=>({name:i,bonus:e,ids:t.map(([n,s])=>Zi[n][s].id)})),wf=[["Sunken Galleon",132,-12,[[0,9],[0,2]],850,6,"Galleon Key + Brass Compass"],["Lost Atlantis",665,12,[[2,9],[1,7],[2,4]],12750,20,"Atlantean Key + Golden Astrolabe + Moonstone Geode"],["Titanium Research Station",1120,-12,[[1,6],[2,6],[3,6]],48600,36,"Titanium Core + Ion Cell + Fusion Core"],["Volcanic Treasury",1740,13,[[3,9],[3,4],[4,4]],122500,55,"Cabin Key + Storm Crystal + Inferno Geode"],["Abyssal Vault",1970,0,[[0,9],[2,9],[3,9],[1,6],[3,6],[1,7]],375e3,88,"Three keys, two cores and a Golden Astrolabe"]],qo=wf.map(([i,t,e,n,s,r],a)=>({name:i,d:t,x:e,items:n.map(([o,l])=>Zi[o][l]),cash:s,mats:r,id:Zi[He.findIndex(o=>t<=o)][5].id,vault:a+1})),Lc=[["Survey the sunlit Pacific and open the old vaults.",-1],["Polar cold costs 10% battery life. Crystals sell for 35% more.",4],["Sonar range falls 15%. All clocks sell for 35% more.",3],["A lateral current shifts your course. Cores sell for 35% more.",6],["Faster tension cycles. Meteorites sell for 35% more.",8]],Af=864e5;function Ca(i){return{key:i,finds:0,perfect:0,rare:0,unique:0,scans:0,sold:0,claimed:[]}}function Dc(i,t){if(i?.key!==t)return Ca(t);const e=Ca(t);for(const n of["finds","perfect","rare","unique","scans","sold"])e[n]=Ve(i[n]);return e.claimed=Array.isArray(i.claimed)?i.claimed.filter(Number.isInteger):[],e}function hu(i){const t=Math.floor(i/Af);return{day:t,week:Math.floor((t+3)/7)}}function er(i,t,e=Number.MAX_SAFE_INTEGER){return Array.from({length:t},(n,s)=>Math.min(e,Ve(i?.[s])))}function Rf(i,t){const e=hu(t),n=Math.min(4,Ve(i.prestige)),s={};for(const[r,a]of Object.entries(i.locations||{}))Number.isInteger(+r)&&Oe[r]&&a&&(s[r]={ocean:Math.min(n,Ve(a.ocean)),d:Math.min(5e3,Ve(a.d))});return{buildings:er(i.buildings,7,3),timers:er(i.timers,5),materials:Ve(i.materials),blueprints:Ve(i.blueprints),xp:Ve(i.xp),locations:s,opened:er(i.opened,5,1),ocean:Math.min(n,Ve(i.ocean)),prestige:n,oceanFinds:er(i.oceanFinds,5),oceanBest:er(i.oceanBest,5,5e3),day:Dc(i.day,e.day),week:Dc(i.week,e.week),cargoBoost:!!i.cargoBoost,magnet:Mn(Ve(i.magnet),0,300),cargoPremium:Ve(i.cargoPremium),recordStreak:Ve(i.recordStreak)}}const Ka=[["Recover 8 relics","finds",8,500,0,0,"500 cash"],["Recover 3 Rare or better","rare",3,0,10,0,"10 research materials"],["Complete 3 perfect salvages","perfect",3,0,0,1,"1 blueprint"],["Use sonar 5 times","scans",5,250,4,0,"250 cash · 4 materials"],["Sell 6 relics","sold",6,400,4,0,"400 cash · 4 materials"]],Cf=["Starforge project · Recover 40 relics","finds",40,2500,10,5,"5 blueprints · 2,500 cash · 10 materials"];class Pf{get buildings(){return Ef.map(([t,e,n,s],r)=>{const a=this.data.buildings[r];return{name:t,level:a,description:s,max:3,cost:e*([1,12,90][a]||0),mats:n*([1,3,9][a]||0)}})}build(t){const e=this.buildings[t],n=this.data;return this.mode!=="dock"||!e||e.level===e.max?!1:e.cost>n.cash||e.mats>n.materials?this.notice("Earn cash and materials by salvaging"):(n.cash-=e.cost,n.materials-=e.mats,n.buildings[t]++,this.commit(e.name+" · Level "+(e.level+1)))}get collections(){return Tf.map(t=>({...t,complete:t.ids.every(e=>this.data.found.includes(e))}))}refreshSets(){this.bonuses=this.collections.map(t=>t.complete)}get droneIncome(){return cu(this.levels[6])*(1+.2*this.data.buildings[1])*(this.bonuses[4]?1.15:1)}get droneCount(){return this.levels[6]?1+this.data.buildings[1]:0}get expeditions(){const t=Date.now(),e=this.data,n=this.droneCount-e.timers.filter(Boolean).length;return Pc.map(([s,r,,,,a],o)=>({name:s,minutes:r,reward:a,remaining:e.timers[o]?Math.max(0,Math.ceil((e.timers[o]-t)/1e3)):-1,available:!e.timers[o]&&n>0}))}sendDrone(t){const e=this.expeditions[t];return this.mode!=="dock"||!e?.available?!1:(this.data.timers[t]=Date.now()+e.minutes*6e4,this.commit(e.name+" underway"))}collectDrone(t,e=!1){const n=this.expeditions[t],s=this.data;return this.mode!=="dock"||!n||n.remaining<0||!e&&n.remaining>0?!1:(s.timers[t]=0,this.credit(...Pc[t].slice(2,5)),this.commit(n.reward,"sell"))}get vaults(){return qo.map(t=>{const e=t.items.filter(a=>!this.data.found.includes(a.id)),n=He.findIndex(a=>t.d<=a),s=!!this.data.opened[t.vault-1],r=e.map(a=>a.name);return this.levels[0]<n&&r.push(ye(He[n])+" m hull"),{...t,ready:!r.length&&!s,opened:s,requirements:s?"Vault recovered":r.length?r.join(" + "):"Ready · Fire magnet at vault",reward:ye(t.cash)+" cash · "+t.mats+" materials"}})}openVault(t){const e=this.vaults[t];return!e?.ready||this.phase!=="haul"||this.target?.vault!==e.vault?!1:(this.data.opened[t]=1,this.credit(e.cash,e.mats,0),this.events("happy"),e.name+" opened · "+e.reward)}get routes(){return ki.map((t,e)=>({name:t,description:Lc[e][0],unlocked:this.data.prestige>=e,current:this.data.ocean===e}))}routeMultiplier(t){return t.k===Lc[this.data.ocean][1]?1.35:1}get canAscend(){const{ocean:t,prestige:e,oceanBest:n,oceanFinds:s,cargo:r}=this.data;return t<4&&t===e&&n[t]===5e3&&s[t]>=10&&!r.length}get ascendHint(){const{ocean:t,prestige:e,oceanBest:n,oceanFinds:s,cargo:r}=this.data;return e===4?"All oceans unlocked":t!==e?"Sail to "+ki[e]+" first":r.length?"Sell cargo before advancing":this.canAscend?"Unlock "+ki[e+1]+" · Keep all upgrades":ye(n[t])+" / 5,000 m · "+Math.min(10,s[t])+" / 10 finds here"}ascend(){return this.mode!=="dock"||!this.canAscend?!1:(this.data.ocean=++this.data.prestige,this.events("happy"),this.commit(ki[this.data.ocean]+" unlocked · +10% permanent sales"))}travel(t){return this.mode!=="dock"||!Number.isInteger(t)||t<0||t>this.data.prestige?!1:this.data.cargo.length?this.notice("Sell your hold before switching oceans"):(this.data.ocean=t,this.commit("Now sailing · "+ki[t]))}syncCalendar(){const{day:t,week:e}=hu(Date.now()),n=this.data;t!==n.day.key&&(n.day=Ca(t)),e!==n.week.key&&(n.week=Ca(e))}record(t,e=1){this.syncCalendar(),this.data.day[t]+=e,this.data.week[t]+=e}get missions(){this.syncCalendar();const t=this.data.day;return[Ka[0],Ka[1+t.key%2*2],Ka[2+t.key%2*2],Cf].map((e,n)=>{const[s,r,a,o,l,c,h]=e,u=n===3?this.data.week:t;return{name:s,progress:Math.min(a,u[r]),total:a,reward:h,claimed:u.claimed.includes(n),weekly:n===3,cash:o,mats:l,prints:c}})}claimMission(t){const e=this.missions[t];return!Number.isInteger(t)||!e||e.claimed||e.progress<e.total?!1:((e.weekly?this.data.week:this.data.day).claimed.push(t),this.credit(e.cash,e.mats,e.prints),this.commit(e.reward,"sell"))}credit(t,e,n){const s=this.data;s.cash+=t,s.materials+=e,s.blueprints<5&&s.blueprints+n>=5&&this.events("happy"),s.blueprints+=n}notice(t){return this.events("toast",t),!1}commit(t,e="latch"){return this.save(),this.events("fx",e),this.events("toast",t),!0}boostCargo(){return this.mode!=="dock"||this.data.cargoBoost?!1:(this.data.cargoBoost=!0,this.commit("Next dive · 5 extra cargo slots"))}boostMagnet(){return this.data.magnet=300,this.commit("Enhanced magnet · 5 min")}}const pr=(i,t,e,n=4.5)=>Math.abs(i-e.x)<n&&Math.abs(t-e.d)<n*6;function Ic(i,t){return{...i,id:t.id,hidden:t.k===7||t.k===8||t.k===14||t.k===6&&t.z>1}}const Lf=[[-12.8,55,1],[-5,68,2],[6.2,55,9],[14.25,62,3],[-15.5,89,10],[-7.5,96,4],[4.46,88,5],[12.54,94,12],[-3.47,119,6],[5.65,115,11],[14.46,120,13],[-5.7,145,7],[3.61,146,8],[12.81,146,14]];function Df(i=0,t=[]){const e=[{id:0,first:!0,x:.62,d:36}];for(const[s,r,a]of Lf)e.push(Ic({x:s,d:r},Zi[0][a]));const n=qo.filter(s=>!t[s.vault-1]);for(let s=1;s<He.length;s++){const r=He[s-1],a=He[s]-r,o=Math.max(4,Math.round(a/(s>4?64:56))),l=o*4;for(let c=0;c<l;c++){const h=Math.floor(c/4),u=c%4,f=c+s*71+i*133,d=(c*7+s+i*4)%15,g=-14.25+9.5*u+1.9*Math.sin(f*3.3),v=Math.round(r+(h+.5+Math.sin(f*2.83)*.24)*a/o);e.push(Ic({x:g,d:v},Zi[s][d]))}}for(const s of qo){const r=e.filter(a=>pr(a.x,a.d,s,18));for(const a of r){if(!pr(a.x,a.d,s,4.9))continue;const o=He.findIndex(u=>u>=a.d);let l=1/0,c=a.x,h=a.d;for(let u=-16.5;u<=16.5;u+=1)for(let f=a.d-48;f<=a.d+48;f+=6){if(f<=(He[o-1]||0)||f>He[o]||pr(u,f,s,4.9))continue;const d=Math.hypot(u-a.x,(f-a.d)/6);d>=l||r.some(g=>a!==g&&pr(u,f,g,4.2))||(c=u,h=f,l=d)}a.x=c,a.d=h}}for(const{vault:s,id:r,x:a,d:o}of n)e.push({vault:s,id:r,x:a,d:o});return e}const If=[["Calm waters","Standard conditions"],["Meteor Shower","Fresh meteorites · double recovery value"],["Ancient Signal","Sonar reveals a cache of relics"],["Treasure Current","Drifting chests · double recovery value"],["Golden Tide","All relics exposed · 50% extra sale value"],["Volcanic Eruption","Rare geodes · double materials"],["Lost Cargo","Drifting containers · double recovery value"],["Magnetic Storm","Double magnet range"]],uu=[0,180,240,180,300,240,300,180],Pa=330,fu=90;function du(i){if(i.golden>0)return 4;const t=i.elapsed-fu;if(t<0)return 0;const e=Math.floor(t/Pa)%7+1;return t%Pa<uu[e]?e:0}function Uf(i){const t=i.elapsed-fu,e=du(i);return i.golden>0?Math.ceil(i.golden):Math.ceil(t<0?-t:(e?uu[e]:Pa)-t%Pa)}const Nf=i=>If[i];function Ff(i){i.spots=i.spots.filter(t=>!t.event||t===i.target&&i.phase!=="pilot"),i.seededTide=i.tide,i.nextTideSite=0}function Of(i){const t=i.tide,e=[null,8,7,0,null,4,11,null][t];if(e===null||i.first)return;let n=0;if(i.spots=i.spots.filter(r=>!r.event||r===i.target?!0:r.taken||Math.abs(i.d-r.d)>180||r.event!==t?!1:(n++,!0)),n>=2)return;const s=Mn(i.x,-10,10);for(let r=0;r<12;r++){const a=Mn(s+Math.sin(r*2.4+i.data.elapsed*.34+t)*12,-16.7,16.7),o=Mn(Math.round(i.d+10+r*5),24,i.limit-4);if(i.spots.some(c=>!c.taken&&pr(a,o,c,3.4)))continue;const l=He.findIndex(c=>c>=o);i.spots.push({event:t,x:a,d:o,originX:a,born:i.data.elapsed,id:Zi[l][e].id,hidden:t===2});return}}function Bf(i,t){if(i.seededTide!==i.tide&&Ff(i),i.nextTideSite-=t,i.nextTideSite<=0&&(Of(i),i.nextTideSite=7),!(i.tide!==3&&i.tide!==6))for(const e of i.spots)!e.event||e.taken||e===i.target&&i.phase!=="pilot"||(e.x=Mn(e.originX+Math.sin((i.data.elapsed-e.born)*.65)*1.8,-17,17))}function zf(i){const t=i.target,e=Oe[t.id],n=i.first&&t.first,s=t.vault?"Giant":e.kind,r=e.rarity,a=i.levels[1]+(i.data.magnet>0?3:0),o=Mn(.36-r*.036+a*.05,.18,.59),l=(1+.115*a)*(i.bonuses[2]?1.1:1)*(1+.01*Math.min(25,Math.floor(i.data.xp/1e3))),c=s==="Giant"||s==="Safe"?3:s==="Jet"?2:1;i.phase="reel",i.reel={assist:n,rarity:r,kind:s,width:s==="Quick"?.59:o,stage:1,stages:c,power:l,t:0,tick:0,lock:.45,speed:0,goal:s==="Jet"?.05:.48,hit:!1,progress:0,lost:0,hint:"Hold to reel",mistakes:0,wasHeld:!0,outside:0,perfect:!1},i.events("fx","latch")}function kf(i,t,e){t.tick-=e,t.tick<=0&&(i.events("fx","click"),t.tick=.12)}function Qa(i,t){t.stage++,t.progress=(t.stage-1)/t.stages,t.stage<=t.stages&&i.events("fx","latch")}function Hf(i,t,e){const n=i.reel,s=n.rarity,r=n.tapQueued||e&&!n.wasHeld;n.tapQueued=!1,n.wasHeld=e,n.t+=t;let a=!1;if(n.kind==="Quick")n.hint=n.assist?"Hold to reel in your first catch":"Hold steady to reel it in",n.lock=.5,n.goal=.28+n.progress*.44,n.hit=e,e&&(a=!0,n.progress+=t*(n.assist?1.23:n.power/(1.52+.13*s)));else if(n.kind==="Safe"){if(n.lock=[.68,.32,.54][n.stage-1],n.goal=.5+.43*Math.sin(n.t*(1.88+s*.17)),n.hit=Math.abs(n.goal-n.lock)<n.width*.5,n.hint="Pin "+n.stage+"/3 · "+(e?"Release, then tap in the band":"Tap when the diamond enters the band"),r&&(n.hit?(Qa(i,n),i.events("fx","click")):(n.mistakes++,i.events("fx","slip"))),n.mistakes===2&&(n.hint="Final try · Tap inside the band"),n.mistakes>=3||n.t>30){i.drop();return}n.lost=0}else if(n.kind==="Jet"){if(n.lock=n.stage===1?.64:.49,n.goal=Mn(n.goal+t*(e?.44+.041*s:-.8),.05,.95),n.hit=Math.abs(n.goal-n.lock)<n.width/2,n.hint="Jet "+n.stage+"/2 · Hold pressure, release in the band",n.goal>.91?(n.hint="Overpressure · Release to vent",n.lost+=t):n.goal<.24&&(n.hint="Hold to build pressure",n.lost=Math.max(0,n.lost-t)),e?(n.jetReady=!0,n.hit&&(a=!0)):n.jetReady&&(n.jetReady=!1,n.hit?(Qa(i,n),i.events("fx","click")):(n.mistakes++,i.events("fx","slip")),n.goal=.05),n.mistakes>=4||n.t>26){i.drop();return}}else{const o=n.kind==="Giant",l=n.t*(1.53+.18*s)*(i.data.ocean===4?1.13:1);n.goal=o?[.26,.72,.42][n.stage-1]+.11*Math.sin(l*1.37):.5+(.2+.022*s)*Math.sin(l)+.084*Math.sin(2.65*l+s*.08),n.speed=Mn(n.speed+(e?3.68:-3.68)*t,-1.01,1.01),n.lock=Mn(n.lock+t*n.speed,n.width/2,1-n.width/2),n.hit=Math.abs(n.lock-n.goal)<n.width/2,n.hint=(o?"Link "+n.stage+"/3 · ":"")+"Hold for right · Release for left",n.hit?(a=!0,n.progress+=t*n.power/(o?4.7+s*.6:2.34+s*.84),o&&n.progress>=n.stage/3&&Qa(i,n)):n.progress=Math.max((n.stage-1)/n.stages,n.progress-.048*t)}if(a&&kf(i,n,t),n.kind!=="Jet"&&n.kind!=="Safe"&&!n.assist&&(n.hit?n.lost=Math.max(0,n.lost-t*1.8):(n.lost+=t,n.outside+=t),n.lost>1&&(n.hint=n.kind==="Quick"?"Hold to regain the lock!":"Losing lock! Follow the diamond")),n.lost>2.25){i.drop();return}n.progress>=1&&(n.progress=1,n.stage=n.stages,n.perfect=!n.assist&&n.mistakes===0&&n.outside/n.t<.185&&n.lost<.1,n.hint=n.perfect?"Perfect salvage!":"Magnet locked",i.phase="haul",i.events("fx","latch"))}const Uc="abyssal-reel-v1",_a=[["Pressure Hull","hull",[1250,7600,38400,185e3,73e4,225e4],i=>ye(He[i])+" m"],["Magnet Winch","magnet",[95,630,2650,10700,49500,152e3],i=>"Lock +"+i*5+"%"],["Lights & Sonar","sonar",[160,850,4250,19e3,79e3],i=>84+i*24+" m"],["Propeller Thrusters","prop",[240,1250,5400,21500,97e3],i=>36+9*i+" m/s"],["Cargo Bay","cargo",[295,1500,7400,35800,14e4],i=>3+2*i+" slots"],["Battery Reserve","bolt",[180,1240,6600,3e4,125e3],i=>76+24*i+" sec"],["Salvage Drone","drone",[435,2220,9800,48e3,191e3],i=>i?cu(i)+"/min":"Offline"],["Relic Appraisal","coin",[370,2120,10400,42500,18e4],i=>100+i*15+"%"]],Vf=[24,56,180,340,700,1300],Nc=[350,1e3,2800,5800,12e3,24e3,51e3,115e3,35e4,41e4,51e4,62e4,73e4,86e4,99e4,11e5,14e5,165e4,18e5,22e5,35e5].map((i,t)=>[5*(t+1),i]),Fc=i=>Array.isArray(i)?i.filter(t=>Number.isInteger(t)&&Oe[t]):[],to=i=>Number.isFinite(i)?Math.max(0,i):0;class Gf extends Pf{constructor(t=()=>{}){super(),this.events=t;const e=Date.now();let n={};try{n=JSON.parse(localStorage.getItem(Uc))||{}}catch{this.temporary=!0}const s=_a.map((a,o)=>Math.min(Ve(n.levels?.[o]),a[2].length));this.levels=s;const r=this.data={...Rf(n,e),levels:s,cargo:Fc(n.cargo),cash:Ve(n.cash),dives:Ve(n.dives),found:[...new Set(Fc(n.found))],volume:Mn(n.volume??.7),mute:!!n.mute,quality:Math.min(4,Ve(n.quality??1)),golden:Math.min(300,to(n.golden)),offline:Ve(n.offline),scrap:to(n.scrap),elapsed:to(n.elapsed),best:Math.min(5e3,Ve(n.best))};n.materials==null&&(r.materials=r.found.length*2),n.oceanBest==null&&(r.oceanBest[0]=r.best),r.cargo.length||(r.cargoPremium=0),this.refreshSets(),r.offline+=Math.floor(this.droneIncome*Mn((e-(Ve(n.stamp)||e))/6e4,0,120)),this.mode="home",this.reset(),this.save()}save(){this.data.stamp=Date.now();try{localStorage.setItem(Uc,JSON.stringify(this.data))}catch{this.temporary=!0}}reset(){Object.assign(this,{x:0,d:0,vx:0,vy:0,dir:1,cast:0,sonar:{age:10},battery:1,spots:Df(this.data.ocean,this.data.opened),target:null,nearest:null,reel:null,signal:null,phase:"pilot",cooldown:0,departed:!1,harvest:!1,streak:0,visited:1,seededTide:-1})}get first(){return!this.data.found.length}get limit(){return He[this.levels[0]]}get capacity(){return 3+2*this.levels[4]+(this.data.cargoBoost?5:0)}get full(){return this.data.cargo.length>=this.capacity}get zone(){return He.findIndex(t=>this.d<=t)}get golden(){return this.data.golden>0}get tide(){return du(this.data)}get tideLeft(){return Uf(this.data)}get condition(){return Nf(this.tide)}get streakBonus(){const t=this.streak;return t>=10?75:t>=8?50:t>=5?35:t>=3?20:t>=2?10:0}get sonarRange(){return(14+4*this.levels[2]+this.data.buildings[3]*3)*(this.bonuses[0]?1.1:1)*(this.data.ocean===2?.85:1)}get value(){const t=this.data,e=t.cargo.reduce((s,r)=>s+Oe[r].value,t.cargoPremium),n=1+.15*this.levels[7]+.08*t.buildings[2]+(this.bonuses[1]?.08:0)+.1*t.prestige+(t.blueprints>=5?.1:0);return Math.round(e*n*(this.golden?1.5:1))}get goal(){const t=Nc.find(([e])=>e>this.data.found.length);return t?this.data.found.length+" / "+t[0]+" finds for +"+ye(t[1]):"All "+Oe.length+" relics catalogued"}quote(t,e=!1){const n=_a[t][2],s=this.levels[t],r=this.data;let a=0,o=0,l=0;for(let c=s;c<n.length;c++){const h=t?n[c]:Math.round(n[c]*(1-r.buildings[6]*.1)),u=t?0:Vf[c];if(o>0&&(!e||a+h>r.cash||l+u>r.materials))break;a+=h,l+=u,o++}return{cost:a,n:o,l:s,mats:l}}purchase(t,e=!1){if(this.mode!=="dock"||!Number.isInteger(t)||!_a[t])return!1;const{cost:n,n:s,mats:r}=this.quote(t,e);return!s||n>this.data.cash?!1:r>this.data.materials?this.notice("Recover more relics for research materials"):(this.data.cash-=n,this.levels[t]+=s,this.data.materials-=r,this.events("fx","latch"),t||(this.events("happy"),this.events("evolve",this.levels[0]),this.events("toast",ci[this.levels[0]]+" unlocked")),this.save(),!0)}sell(t=1){const e=this.data;if(this.mode!=="dock"||!e.cargo.length)return!1;const n=this.value*(t===2?2:1);e.cash+=n,this.record("sold",e.cargo.length);const s=e.cargo.length*e.buildings[4];return e.materials+=s,e.cargo=[],e.cargoPremium=0,this.receipt="Cargo sold  +"+ye(n)+(s?" · +"+s+" materials":""),this.events("fx","sell"),this.save(),!0}canLaunch(t){return Number.isInteger(t)&&t>=0&&t<=this.levels[0]&&(t===0||this.data.best>He[t-1])}launch(t=0){this.reset(),this.mode="play",this.receipt="",t&&this.canLaunch(t)&&(this.d=He[t-1]+1,this.departed=!0,this.visited|=1<<t,this.events("zone",t)),this.focus()}dock(t=!1){const e=this.harvest||this.departed;e&&(this.data.dives++,this.data.cargoBoost=!1),this.reset(),this.mode="dock",t?(this.sell(),this.receipt="First catch sold  +"+ye(Oe[0].value)):this.events("fx","latch"),this.save(),this.events("dock",e&&this.data.dives%4===0)}recall(){if(!(this.mode!=="play"||this.phase!=="pilot")){if(this.d<8){this.dock();return}this.phase="return",this.target=null,this.vx=this.vy=0,this.events("fx","zip")}}focus(t){let e=1/0,n=1/0,s=1/0;this.target=this.nearest=this.signal=null;const r=this.tide,a=this.sonar,o=this.sonarRange,l=this.data.buildings[3]===3,c=(7.14+this.levels[1]*.25+(this.data.magnet?3:0))*(r===7?2:1),h=this.limit;for(const u of this.spots){if(u.taken||u.d>h||Math.abs(u.d-this.d)>360)continue;const f=Math.hypot(u.x-this.x,(u.d-this.d)/6);if(u.hidden&&!u.seen)if(r===4||l&&f<6||a.age<1.26&&Math.hypot(u.x-a.x,(u.d-a.d)/6)<=a.range*Math.min(1,a.age/1.25))u.seen=!0;else{f<s&&f<o&&(this.signal=u,s=f);continue}if(f<e&&(e=f,this.nearest=u),f>c)continue;const d=t?t(u):f;d<n&&(this.target=u,n=d)}}ping(){this.phase!=="pilot"||this.mode!=="play"||this.sonar.age<4.5||(this.sonar={age:0,x:this.x,d:this.d,range:this.sonarRange},this.record("scans"),this.events("fx","ping"))}fire(t){if(this.phase==="reel"&&this.reel?.kind==="Safe"){this.reel.tapQueued=!0;return}if(!(this.mode!=="play"||this.phase!=="pilot"||this.cooldown>0)){if(this.full&&!this.target?.vault)return this.notice("Cargo full · Winch up to sell");if(this.focus(t),!this.target)return this.notice(this.signal?"Hidden signal · Use sonar":"Move closer to a glowing relic");if(this.target.vault){const e=this.vaults[this.target.vault-1];if(!e.ready)return this.notice("Vault needs "+e.requirements)}this.vx=this.vy=0,this.phase="cast",this.cast=0,this.first&&this.target.first&&(this.d=Math.max(this.d,3)),this.events("fx","zip")}}startReel(){zf(this)}tug(t,e){Hf(this,t,e)}drop(){this.phase="pilot",this.cast=0,this.reel=null,this.cooldown=.28,this.streak=0,this.events("toast","Lock lost · Try again"),this.events("fx","slip")}collect(){const t=this.target,e=Oe[t.id],n=this.data,{assist:s,perfect:r}=this.reel;t.taken=!0,this.harvest=!0,this.streak++,n.recordStreak=Math.max(this.streak,n.recordStreak),n.oceanFinds[n.ocean]++,this.record("finds"),e.rarity>=2&&this.record("rare"),r&&this.record("perfect"),t.vault||n.cargo.push(t.id);const o=(1+this.streakBonus*.01+(r?.25:0))*(t.event?2:1)*this.routeMultiplier(e);t.vault||(n.cargoPremium+=Math.round(e.value*(o-1)));const l=(1+Math.floor(e.rarity/2)+n.buildings[0]+(r?1:0))*(t.event===5?2:1);n.materials+=l,n.xp+=10+e.rarity*5+(r?10:0);let c=(r?"Perfect · ":"")+e.name+" · +"+l+" materials";const h=!t.vault&&!n.found.includes(t.id);if(h){n.found.push(t.id),this.record("unique"),n.locations[t.id]={d:t.d,ocean:n.ocean},this.refreshSets(),c="New · "+c;const u=Nc.find(([f])=>f===n.found.length);u&&(n.cash+=u[1],c+=" · +"+ye(u[1])+" bonus"),n.cash+=Math.round(e.value*.25*n.buildings[5]),e.rarity>=4&&this.events("happy")}if(t.vault&&(c=this.openVault(t.vault-1)||c),this.phase="pilot",this.target=null,this.reel=null,this.cooldown=.32,this.save(),s){this.dock(!0);return}this.events("toast",c),r&&this.events("perfect",t.id),h&&this.events("discovery",t.id),this.focus()}steer(t,e){const n=this.data,s=6+this.levels[3]*1.5,r=1-Math.exp(-t*7.8),a=n.ocean===3?Math.sin(n.elapsed*.76)*.94:0;if(this.vx+=(e.x*s*1.31+a-this.vx)*r,this.vy+=(e.y*s-this.vy)*r,e.x&&(this.dir=Math.sign(e.x)),this.x=Mn(this.x+this.vx*t,-17,17),this.d=Mn(this.d+this.vy*t*6,0,this.limit),this.d>15&&(this.departed=!0),(this.departed||this.harvest)&&this.d<=.5&&e.y<0){this.dock();return}(this.d===this.limit||!this.d)&&(this.vy=0);const o=Math.floor(this.d),l=this.zone;this.visited&1<<l||(this.visited|=1<<l,this.events("zone",l)),n.best=Math.max(o,n.best),o>n.oceanBest[n.ocean]&&(n.oceanBest[n.ocean]=o,o===5e3&&(this.events("happy"),this.events("toast","The rift floor · 5,000 m"),this.save())),this.focus()}update(t,e){if(this.mode!=="play")return;const n=this.data,s=this.tide;if(n.elapsed+=t,n.golden=Math.max(0,n.golden-t),n.magnet=Math.max(0,n.magnet-t),s!==this.tide&&this.events("toast",this.condition.join(" · ")),this.sonar.age+=t,this.cooldown-=t,this.levels[6]&&(n.scrap+=t*this.droneIncome/60,n.scrap>=5)){const r=Math.floor(n.scrap);n.cash+=r,n.scrap-=r}if(this.phase==="return"){this.d=Math.max(0,this.d-t*(110+this.d*.41)),this.x*=Math.exp(-t*3),this.d||this.dock();return}if(Bf(this,t),this.phase==="cast"?(this.cast=Math.min(1,this.cast+t*4.6),this.cast===1&&this.startReel()):this.phase==="reel"?this.tug(t,e.held):this.phase==="haul"?(this.cast=Math.max(0,this.cast-t*3.76),this.cast||this.collect()):this.steer(t,e),this.mode==="play"&&this.d>5){const r=(1+.32*this.d/5e3)*(n.ocean===1?1.1:1),a=(76+24*this.levels[5])*(this.bonuses[3]?1.12:1);this.battery=Math.max(0,this.battery-t*r/a),this.battery||(this.phase="pilot",this.reel=null,this.cast=0,this.streak=0,this.recall(),this.events("toast","Battery empty · Emergency winch engaged"))}}}const Gl="180",Wf=0,Oc=1,Xf=2,pu=1,qf=2,ri=3,Mi=0,pn=1,yn=2,_i=0,Ds=1,ji=2,Bc=3,zc=4,$f=5,Hi=100,Yf=101,Zf=102,jf=103,Jf=104,Kf=200,Qf=201,td=202,ed=203,$o=204,Yo=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,Zo=0,jo=1,Jo=2,Fs=3,Ko=4,Qo=5,tl=6,el=7,Wl=0,ud=1,fd=2,xi=0,dd=1,pd=2,md=3,Xl=4,gd=5,vd=6,_d=7,mu=300,Os=301,Bs=302,La=303,nl=304,Wa=306,yr=1e3,Wi=1001,il=1002,bn=1003,xd=1004,Vr=1005,qn=1006,eo=1007,Xi=1008,Jn=1009,gu=1010,vu=1011,Mr=1012,ql=1013,Ji=1014,$n=1015,Fr=1016,$l=1017,Yl=1018,Sr=1020,_u=35902,xu=35899,yu=1021,Mu=1022,zn=1023,br=1026,Er=1027,Zl=1028,jl=1029,Su=1030,Jl=1031,Kl=1033,xa=33776,ya=33777,Ma=33778,Sa=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,vl=37814,_l=37815,xl=37816,yl=37817,Ml=37818,Sl=37819,bl=37820,El=37821,Tl=36492,wl=36494,Al=36495,Rl=36283,Cl=36284,Pl=36285,Ll=36286,yd=3200,Md=3201,Ql=0,Sd=1,ai="",dn="srgb",zs="srgb-linear",Da="linear",ge="srgb",os=7680,kc=519,bd=512,Ed=513,Td=514,bu=515,wd=516,Ad=517,Rd=518,Cd=519,Dl=35044,Pd=35048,Hc="300 es",Yn=2e3,Ia=2001;class Xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],no=Math.PI/180,Ua=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Ld(i,t){return(i%t+t)%t}function ba(i,t,e){return(1-e)*i+e*t}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Dd={lerp:ba};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Or{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),A=Math.atan2(R,p*b);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}const y=o*b;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new D,Vc=new Or;class Qt{constructor(t,e,n,s,r,a,o,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],S=s[4],y=s[7],R=s[2],A=s[5],C=s[8];return r[0]=a*v+o*b+l*R,r[3]=a*m+o*S+l*A,r[6]=a*p+o*y+l*C,r[1]=c*v+h*b+u*R,r[4]=c*m+h*S+u*A,r[7]=c*p+h*y+u*C,r[2]=f*v+d*b+g*R,r[5]=f*m+d*S+g*A,r[8]=f*p+d*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const so=new Qt;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){const i=Na("canvas");return i.style.display="block",i}const Gc={};function Tr(i){i in Gc||(Gc[i]=!0,console.warn(i))}function Ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Wc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){const i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const ue=Nd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class Fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Na("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Na("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Od=0;class tc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ro(s[a].image)):r.push(ro(s[a]))}else r=ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bd=0;const ao=new D;class tn extends Xs{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Wi,s=Wi,r=qn,a=Xi,o=zn,l=Jn,c=tn.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=oi(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=mu;tn.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(d+1)/2,R=(p+1)/2,A=(h+f)/4,C=(u+v)/4,L=(g+m)/4;return S>y&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=C/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zd extends Xs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new tn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new tc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tu extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Wr.subVectors(this.max,nr),cs.subVectors(t.a,nr),hs.subVectors(t.b,nr),us.subVectors(t.c,nr),fi.subVectors(hs,cs),di.subVectors(us,hs),Pi.subVectors(cs,us);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Pi.z,Pi.y,fi.z,0,-fi.x,di.z,0,-di.x,Pi.z,0,-Pi.x,-fi.y,fi.x,0,-di.y,di.x,0,-Pi.y,Pi.x,0];return!oo(e,cs,hs,us,Wr)||(e=[1,0,0,0,1,0,0,0,1],!oo(e,cs,hs,us,Wr))?!1:(Xr.crossVectors(fi,di),e=[Xr.x,Xr.y,Xr.z],oo(e,cs,hs,us,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new D,new D,new D,new D,new D,new D,new D,new D],Un=new D,Gr=new Ei,cs=new D,hs=new D,us=new D,fi=new D,di=new D,Pi=new D,nr=new D,Wr=new D,Xr=new D,Li=new D;function oo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);const o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Hd=new Ei,ir=new D,lo=new D;class qs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(lo)),this.expandByPoint(ir.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new D,co=new D,qr=new D,pi=new D,ho=new D,$r=new D,uo=new D;class wu{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){co.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(co);const r=t.distanceTo(e)*.5,a=-this.direction.dot(qr),o=pi.dot(this.direction),l=-pi.dot(qr),c=pi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(co).addScaledVector(qr,f),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){ho.subVectors(e,t),$r.subVectors(n,t),uo.crossVectors(ho,$r);let a=this.direction.dot(uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pi.subVectors(this.origin,t);const l=o*this.direction.dot($r.crossVectors(pi,$r));if(l<0)return null;const c=o*this.direction.dot(ho.cross(pi));if(c<0||l+c>a)return null;const h=-o*pi.dot(uo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Gd)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),mi.crossVectors(n,vn),mi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),mi.crossVectors(n,vn)),mi.normalize(),Yr.crossVectors(vn,mi),s[0]=mi.x,s[4]=Yr.x,s[8]=vn.x,s[1]=mi.y,s[5]=Yr.y,s[9]=vn.y,s[2]=mi.z,s[6]=Yr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],S=n[7],y=n[11],R=n[15],A=s[0],C=s[4],L=s[8],_=s[12],x=s[1],T=s[5],F=s[9],z=s[13],k=s[2],H=s[6],X=s[10],j=s[14],G=s[3],ft=s[7],Et=s[11],Tt=s[15];return r[0]=a*A+o*x+l*k+c*G,r[4]=a*C+o*T+l*H+c*ft,r[8]=a*L+o*F+l*X+c*Et,r[12]=a*_+o*z+l*j+c*Tt,r[1]=h*A+u*x+f*k+d*G,r[5]=h*C+u*T+f*H+d*ft,r[9]=h*L+u*F+f*X+d*Et,r[13]=h*_+u*z+f*j+d*Tt,r[2]=g*A+v*x+m*k+p*G,r[6]=g*C+v*T+m*H+p*ft,r[10]=g*L+v*F+m*X+p*Et,r[14]=g*_+v*z+m*j+p*Tt,r[3]=b*A+S*x+y*k+R*G,r[7]=b*C+S*T+y*H+R*ft,r[11]=b*L+S*F+y*X+R*Et,r[15]=b*_+S*z+y*j+R*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,S=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,R=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,A=e*b+n*S+s*y+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=b*C,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*C,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*C,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*C,t[4]=S*C,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*C,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*C,t[8]=y*C,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*C,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*C,t[12]=R*C,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*C,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*C,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,b=l*c,S=l*h,y=l*u,R=n.x,A=n.y,C=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+y)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+S)*C,s[9]=(m-b)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);const c=1/r,h=1/a,u=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Yn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ia)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Yn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ia)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fs=new D,Nn=new de,Vd=new D(0,0,0),Gd=new D(1,1,1),mi=new D,Yr=new D,vn=new D,qc=new de,$c=new Or;class kn{constructor(t=0,e=0,n=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wd=0;const Yc=new D,ds=new Or,ni=new de,Zr=new D,sr=new D,Xd=new D,qd=new Or,Zc=new D(1,0,0),jc=new D(0,1,0),Jc=new D(0,0,1),Kc={type:"added"},$d={type:"removed"},ps={type:"childadded",child:null},fo={type:"childremoved",child:null};class Ue extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new D,e=new kn,n=new Or,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zr.copy(t):Zr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(sr,Zr,this.up):ni.lookAt(Zr,sr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ni),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($d),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new D(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new D,ii=new D,po=new D,si=new D,ms=new D,gs=new D,Qc=new D,mo=new D,go=new D,vo=new D,_o=new _e,xo=new _e,yo=new _e;class Dn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ii.subVectors(n,e),po.subVectors(t,e);const a=Fn.dot(Fn),o=Fn.dot(ii),l=Fn.dot(po),c=ii.dot(ii),h=ii.dot(po),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _o.setScalar(0),xo.setScalar(0),yo.setScalar(0),_o.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),yo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_o,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ii.subVectors(t,e),Fn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,n),gs.subVectors(r,n),mo.subVectors(t,n);const l=ms.dot(mo),c=gs.dot(mo);if(l<=0&&c<=0)return e.copy(n);go.subVectors(t,s);const h=ms.dot(go),u=gs.dot(go);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);vo.subVectors(t,r);const d=ms.dot(vo),g=gs.dot(vo);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gs,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Qc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Qc,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Ld(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mo(a,r,t+1/3),this.g=Mo(a,r,t),this.b=Mo(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ue.workingToColorSpace(Je.copy(this),t),Math.round(se(Je.r*255,0,255))*65536+Math.round(se(Je.g*255,0,255))*256+Math.round(se(Je.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=dn){ue.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(jr);const n=ba(gi.h,jr.h,e),s=ba(gi.s,jr.s,e),r=ba(gi.l,jr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Zt;Zt.NAMES=Ru;let Yd=0;class Ti extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ds,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Yo,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Hn extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new D,Jr=new ot;let Zd=0;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class Cu extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pu extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let jd=0;const Rn=new de,So=new Ue,vs=new D,_n=new Ei,rr=new Ei,Xe=new D;class Ne extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?Pu:Cu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(_n.min,rr.min),_n.expandByPoint(Xe),Xe.addVectors(_n.max,rr.max),_n.expandByPoint(Xe)):(_n.expandByPoint(rr.min),_n.expandByPoint(rr.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),Xe.add(vs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,u=new D,f=new ot,d=new ot,g=new ot,v=new D,m=new D;function p(L,_,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),o[L].add(v),o[_].add(v),o[x].add(v),l[L].add(m),l[_].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,_=b.length;L<_;++L){const x=b[L],T=x.start,F=x.count;for(let z=T,k=T+F;z<k;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new D,y=new D,R=new D,A=new D;function C(L){R.fromBufferAttribute(s,L),A.copy(R);const _=o[L];S.copy(_),S.sub(R.multiplyScalar(R.dot(_))).normalize(),y.crossVectors(A,_);const T=y.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,T)}for(let L=0,_=b.length;L<_;++L){const x=b[L],T=x.start,F=x.count;for(let z=T,k=T+F;z<k;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new en(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const th=new de,Di=new wu,Kr=new qs,eh=new D,Qr=new D,ta=new D,ea=new D,bo=new D,na=new D,nh=new D,ia=new D;class Sn extends Ue{constructor(t=new Ne,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(bo.fromBufferAttribute(u,t),a?na.addScaledVector(bo,h):na.addScaledVector(bo.sub(e),h))}e.add(na)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Kr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Kr,eh)===null||Di.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),Di.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,R=S;y<R;y+=3){const A=o.getX(y),C=o.getX(y+1),L=o.getX(y+2);s=sa(this,p,t,n,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const b=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=sa(this,a,t,n,c,h,u,b,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,R=S;y<R;y+=3){const A=y,C=y+1,L=y+2;s=sa(this,p,t,n,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const b=m,S=m+1,y=m+2;s=sa(this,a,t,n,c,h,u,b,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Jd(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Mi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Qr),i.getVertexPosition(l,ta),i.getVertexPosition(c,ea);const h=Jd(i,t,e,n,Qr,ta,ea,nh);if(h){const u=new D;Dn.getBarycoord(nh,Qr,ta,ea,u),s&&(h.uv=Dn.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=Dn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};Dn.getNormal(Qr,ta,ea,f.normal),h.face=f,h.barycoord=u}return h}class ts extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(v,m,p,b,S,y,R,A,C,L,_){const x=y/C,T=R/L,F=y/2,z=R/2,k=A/2,H=C+1,X=L+1;let j=0,G=0;const ft=new D;for(let Et=0;Et<X;Et++){const Tt=Et*T-z;for(let Wt=0;Wt<H;Wt++){const At=Wt*x-F;ft[v]=At*b,ft[m]=Tt*S,ft[p]=k,c.push(ft.x,ft.y,ft.z),ft[v]=0,ft[m]=0,ft[p]=A>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(Wt/C),u.push(1-Et/L),j+=1}}for(let Et=0;Et<L;Et++)for(let Tt=0;Tt<C;Tt++){const Wt=f+Tt+H*Et,At=f+Tt+H*(Et+1),Dt=f+(Tt+1)+H*(Et+1),xt=f+(Tt+1)+H*Et;l.push(Wt,At,xt),l.push(At,Dt,xt),G+=6}o.addGroup(d,G,_),d+=G,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){const t={};for(let e=0;e<i.length;e++){const n=ks(i[e]);for(const s in n)t[s]=n[s]}return t}function Kd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Qd={clone:ks,merge:rn};var tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Du extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new D,ih=new ot,sh=new ot;class an extends Du{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(no*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,xs=1;class np extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(_s,xs,t,e);s.layers=this.layers,this.add(s);const r=new an(_s,xs,t,e);r.layers=this.layers,this.add(r);const a=new an(_s,xs,t,e);a.layers=this.layers,this.add(a);const o=new an(_s,xs,t,e);o.layers=this.layers,this.add(o);const l=new an(_s,xs,t,e);l.layers=this.layers,this.add(l);const c=new an(_s,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Iu extends tn{constructor(t=[],e=Os,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ip extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Iu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:_i});r.uniforms.tEquirect.value=e;const a=new Sn(s,r),o=e.minFilter;return e.minFilter===Xi&&(e.minFilter=qn),new np(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Rs extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sp={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Rs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ec{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new ec(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nc extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new D;class Fa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ic extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const ar=new D,Ms=new D,Ss=new D,bs=new ot,or=new ot,Uu=new de,ra=new D,lr=new D,aa=new D,rh=new ot,To=new ot,ah=new ot;class Nu extends Ue{constructor(t=new ic){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rp(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Fa(n,3,0,!1)),ys.setAttribute("uv",new Fa(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;oa(ra.set(-.5,-.5,0),Ss,a,Ms,s,r),oa(lr.set(.5,-.5,0),Ss,a,Ms,s,r),oa(aa.set(.5,.5,0),Ss,a,Ms,s,r),rh.set(0,0),To.set(1,0),ah.set(1,1);let o=t.ray.intersectTriangle(ra,lr,aa,!1,ar);if(o===null&&(oa(lr.set(-.5,.5,0),Ss,a,Ms,s,r),To.set(0,1),o=t.ray.intersectTriangle(ra,aa,lr,!1,ar),o===null))return;const l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:Dn.getInterpolation(ar,ra,lr,aa,rh,To,ah,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oa(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=r*bs.x-s*bs.y,or.y=s*bs.x+r*bs.y):or.copy(bs),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(Uu)}class ap extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=bn,h=bn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oh extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new de,lh=new de,la=[],ch=new Ei,op=new de,cr=new Sn,hr=new qs;class lp extends Sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),ch.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(ch)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),hr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),lh.multiplyMatrices(n,Es),cr.matrixWorld=lh,cr.raycast(t,la);for(let a=0,o=la.length;a<o;a++){const l=la[a];l.instanceId=r,l.object=this,e.push(l)}la.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ap(new Float32Array(s*this.count),s,this.count,Zl,$n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wo=new D,cp=new D,hp=new Qt;class Oi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wo.subVectors(n,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hp.getNormalMatrix(t),s=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new qs,up=new ot(.5,.5),ca=new D;class sc{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],S=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,p-g,R-b).normalize(),s[1].setComponents(c+a,d+h,p+g,R+b).normalize(),s[2].setComponents(c+o,d+u,p+v,R+S).normalize(),s[3].setComponents(c-o,d-u,p-v,R-S).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,R-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,R-y).normalize(),e===Yn)s[5].setComponents(c+l,d+f,p+m,R+y).normalize();else if(e===Ia)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=up.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fp extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const hh=new de,Il=new wu,ha=new qs,ua=new D;class dp extends Ue{constructor(t=new Ne,e=new fp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;hh.copy(s).invert(),Il.copy(t.ray).applyMatrix4(hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);ua.fromBufferAttribute(u,m),uh(ua,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)ua.fromBufferAttribute(u,g),uh(ua,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function uh(i,t,e,n,s,r,a){const o=Il.distanceSqToPoint(i);if(o<e){const l=new D;Il.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class pp extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rc extends tn{constructor(t,e,n=Ji,s,r,a,o=bn,l=bn,c,h=br,u=1){if(h!==br&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fu extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ac extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Br extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;b(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function b(){const y=new D,R=new D;let A=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const _=[],x=L/r,T=x*(e-t)+t;for(let F=0;F<=s;F++){const z=F/s,k=z*l+o,H=Math.sin(k),X=Math.cos(k);R.x=T*H,R.y=-x*n+m,R.z=T*X,u.push(R.x,R.y,R.z),y.set(H,C,X).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-x),_.push(g++)}v.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){const x=v[_][L],T=v[_+1][L],F=v[_+1][L+1],z=v[_][L+1];(t>0||_!==0)&&(h.push(x,T,z),A+=3),(e>0||_!==r-1)&&(h.push(T,F,z),A+=3)}c.addGroup(p,A,0),p+=A}function S(y){const R=g,A=new ot,C=new D;let L=0;const _=y===!0?t:e,x=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;const T=g;for(let F=0;F<=s;F++){const k=F/s*l+o,H=Math.cos(k),X=Math.sin(k);C.x=_*X,C.y=m*x,C.z=_*H,u.push(C.x,C.y,C.z),f.push(0,x,0),A.x=H*.5+.5,A.y=X*.5*x+.5,d.push(A.x,A.y),g++}for(let F=0;F<s;F++){const z=R+F,k=T+F;y===!0?h.push(k,k+1,z):h.push(k+1,k,z),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xa extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new D,y=new D,R=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],S),d(e[A+1],y),d(e[A+2],R),l(S,y,R,b)}function l(b,S,y,R){const A=R+1,C=[];for(let L=0;L<=A;L++){C[L]=[];const _=b.clone().lerp(y,L/A),x=S.clone().lerp(y,L/A),T=A-L;for(let F=0;F<=T;F++)F===0&&L===A?C[L][F]=_:C[L][F]=_.clone().lerp(x,F/T)}for(let L=0;L<A;L++)for(let _=0;_<2*(A-L)-1;_++){const x=Math.floor(_/2);_%2===0?(f(C[L][x+1]),f(C[L+1][x]),f(C[L][x])):(f(C[L][x+1]),f(C[L+1][x+1]),f(C[L+1][x]))}}function c(b){const S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(b),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){const b=new D;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];const y=m(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;a.push(y,1-R)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const S=a[b+0],y=a[b+2],R=a[b+4],A=Math.max(S,y,R),C=Math.min(S,y,R);A>.9&&C<.1&&(S<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,S){const y=b*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){const b=new D,S=new D,y=new D,R=new D,A=new ot,C=new ot,L=new ot;for(let _=0,x=0;_<r.length;_+=9,x+=6){b.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),A.set(a[x+0],a[x+1]),C.set(a[x+2],a[x+3]),L.set(a[x+4],a[x+5]),R.copy(b).add(S).add(y).divideScalar(3);const T=m(R);v(A,x+0,b,T),v(C,x+2,S,T),v(L,x+4,y,T)}}function v(b,S,y,R){R<0&&b.x===1&&(a[S]=b.x-1),y.x===0&&y.z===0&&(a[S]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.vertices,t.indices,t.radius,t.details)}}class zr extends Xa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zr(t.radius,t.detail)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new de;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class oc extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mp extends oc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const fa=new D,Ao=new lc,Ro=new lc,Co=new lc;class Ou extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fa.subVectors(s[0],s[1]).add(s[0]),c=fa);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ao.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Ro.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Co.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ro.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Co.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ao.calc(l),Ro.calc(l),Co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function gp(i,t){const e=1-i;return e*e*t}function vp(i,t){return 2*(1-i)*i*t}function _p(i,t){return i*i*t}function _r(i,t,e,n){return gp(i,t)+vp(i,e)+_p(i,n)}function xp(i,t){const e=1-i;return e*e*e*t}function yp(i,t){const e=1-i;return 3*e*e*i*t}function Mp(i,t){return 3*(1-i)*i*i*t}function Sp(i,t){return i*i*i*t}function xr(i,t,e,n,s){return xp(i,t)+yp(i,e)+Mp(i,n)+Sp(i,s)}class Bu extends Qn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bp extends Qn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y),xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zu extends Qn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ep extends Qn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends Qn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends Qn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y),_r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vu extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(fh(o,l.x,c.x,h.x,u.x),fh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Oa=Object.freeze({__proto__:null,ArcCurve:mp,CatmullRomCurve3:Ou,CubicBezierCurve:Bu,CubicBezierCurve3:bp,EllipseCurve:oc,LineCurve:zu,LineCurve3:Ep,QuadraticBezierCurve:ku,QuadraticBezierCurve3:Hu,SplineCurve:Vu});class Tp extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Oa[s.type]().fromJSON(s))}return this}}class dh extends Tp{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zu(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ku(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Bu(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Vu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new oc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gu extends dh{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new dh().fromJSON(s))}return this}}function wp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Wu(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Lp(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return wr(r,a,e,o,l,c,0),a}function Wu(i,t,e,n,s){let r;if(s===Vp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ph(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ph(a/n|0,i[a],i[a+1],r);return r&&Hs(r,r.next)&&(Rr(r),r=r.next),r}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Rp(i,n,s,r):Ap(i)){t.push(l.i,i.i,c.i),Rr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cp(Ki(i),t),wr(i,t,e,n,s,r,2)):a===2&&Pp(i,t,e,n,s,r):wr(Ki(i),t,e,n,s,r,1);break}}}function Ap(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&mr(s,o,r,l,a,c,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rp(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ce(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),p=Ul(d,g,t,e,n),b=Ul(v,m,t,e,n);let S=i.prevZ,y=i.nextZ;for(;S&&S.z>=p&&y&&y.z<=b;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&mr(o,h,l,u,c,f,S.x,S.y)&&Ce(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&mr(o,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&mr(o,h,l,u,c,f,S.x,S.y)&&Ce(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&mr(o,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Hs(n,s)&&qu(n,e,e.next,s)&&Ar(n,s)&&Ar(s,n)&&(t.push(n.i,e.i,s.i),Rr(e),Rr(e.next),e=i=s),e=e.next}while(e!==i);return Ki(e)}function Pp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zp(a,o)){let l=$u(a,o);a=Ki(a,a.next),l=Ki(l,l.next),wr(a,t,e,n,s,r,0),wr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Lp(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bp(c))}s.sort(Dp);for(let r=0;r<s.length;r++)e=Ip(s[r],e);return e}function Dp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ip(i,t){const e=Up(i,t);if(!e)return t;const n=$u(e,i);return Ki(n,n.next),Ki(e,e.next)}function Up(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Hs(i,e))return e;do{if(Hs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Ar(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Np(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Np(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Fp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function mr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xu(i,t,e,n,s,r,a,o)}function zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kp(i,t)&&(Ar(i,t)&&Ar(t,i)&&Hp(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||Hs(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hs(i,t){return i.x===t.x&&i.y===t.y}function qu(i,t,e,n){const s=pa(Ce(i,t,e)),r=pa(Ce(i,t,n)),a=pa(Ce(e,n,i)),o=pa(Ce(e,n,t));return!!(s!==r&&a!==o||s===0&&da(i,e,t)||r===0&&da(i,n,t)||a===0&&da(e,i,n)||o===0&&da(e,t,n))}function da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pa(i){return i>0?1:i<0?-1:0}function kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ar(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function Hp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $u(i,t){const e=Nl(i.i,i.x,i.y),n=Nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ph(i,t,e,n){const s=Nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Gp{static triangulate(t,e,n=2){return wp(t,e,n)}}class Cs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Cs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];mh(t),gh(n,t);let a=t.length;e.forEach(mh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,gh(n,e[l]);const o=Gp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function mh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class cc extends Ne{constructor(t=new Gu([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Wp;let S,y=!1,R,A,C,L;p&&(S=p.getSpacedPoints(h),y=!0,f=!1,R=p.computeFrenetFrames(h,!1),A=new D,C=new D,L=new D),f||(m=0,d=0,g=0,v=0);const _=o.extractPoints(c);let x=_.shape;const T=_.holes;if(!Cs.isClockWise(x)){x=x.reverse();for(let nt=0,J=T.length;nt<J;nt++){const tt=T[nt];Cs.isClockWise(tt)&&(T[nt]=tt.reverse())}}function z(nt){const tt=10000000000000001e-36;let K=nt[0];for(let vt=1;vt<=nt.length;vt++){const lt=vt%nt.length,dt=nt[lt],qt=dt.x-K.x,Ht=dt.y-K.y,w=qt*qt+Ht*Ht,M=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(K.x),Math.abs(K.y)),B=tt*M*M;if(w<=B){nt.splice(lt,1),vt--;continue}K=dt}}z(x),T.forEach(z);const k=T.length,H=x;for(let nt=0;nt<k;nt++){const J=T[nt];x=x.concat(J)}function X(nt,J,tt){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(J,tt)}const j=x.length;function G(nt,J,tt){let K,vt,lt;const dt=nt.x-J.x,qt=nt.y-J.y,Ht=tt.x-nt.x,w=tt.y-nt.y,M=dt*dt+qt*qt,B=dt*w-qt*Ht;if(Math.abs(B)>Number.EPSILON){const $=Math.sqrt(M),rt=Math.sqrt(Ht*Ht+w*w),Z=J.x-qt/$,Nt=J.y+dt/$,V=tt.x-w/rt,ut=tt.y+Ht/rt,pt=((V-Z)*w-(ut-Nt)*Ht)/(dt*w-qt*Ht);K=Z+dt*pt-nt.x,vt=Nt+qt*pt-nt.y;const Y=K*K+vt*vt;if(Y<=2)return new ot(K,vt);lt=Math.sqrt(Y/2)}else{let $=!1;dt>Number.EPSILON?Ht>Number.EPSILON&&($=!0):dt<-Number.EPSILON?Ht<-Number.EPSILON&&($=!0):Math.sign(qt)===Math.sign(w)&&($=!0),$?(K=-qt,vt=dt,lt=Math.sqrt(M)):(K=dt,vt=qt,lt=Math.sqrt(M/2))}return new ot(K/lt,vt/lt)}const ft=[];for(let nt=0,J=H.length,tt=J-1,K=nt+1;nt<J;nt++,tt++,K++)tt===J&&(tt=0),K===J&&(K=0),ft[nt]=G(H[nt],H[tt],H[K]);const Et=[];let Tt,Wt=ft.concat();for(let nt=0,J=k;nt<J;nt++){const tt=T[nt];Tt=[];for(let K=0,vt=tt.length,lt=vt-1,dt=K+1;K<vt;K++,lt++,dt++)lt===vt&&(lt=0),dt===vt&&(dt=0),Tt[K]=G(tt[K],tt[lt],tt[dt]);Et.push(Tt),Wt=Wt.concat(Tt)}let At;if(m===0)At=Cs.triangulateShape(H,T);else{const nt=[],J=[];for(let tt=0;tt<m;tt++){const K=tt/m,vt=d*Math.cos(K*Math.PI/2),lt=g*Math.sin(K*Math.PI/2)+v;for(let dt=0,qt=H.length;dt<qt;dt++){const Ht=X(H[dt],ft[dt],lt);Ct(Ht.x,Ht.y,-vt),K===0&&nt.push(Ht)}for(let dt=0,qt=k;dt<qt;dt++){const Ht=T[dt];Tt=Et[dt];const w=[];for(let M=0,B=Ht.length;M<B;M++){const $=X(Ht[M],Tt[M],lt);Ct($.x,$.y,-vt),K===0&&w.push($)}K===0&&J.push(w)}}At=Cs.triangulateShape(nt,J)}const Dt=At.length,xt=g+v;for(let nt=0;nt<j;nt++){const J=f?X(x[nt],Wt[nt],xt):x[nt];y?(C.copy(R.normals[0]).multiplyScalar(J.x),A.copy(R.binormals[0]).multiplyScalar(J.y),L.copy(S[0]).add(C).add(A),Ct(L.x,L.y,L.z)):Ct(J.x,J.y,0)}for(let nt=1;nt<=h;nt++)for(let J=0;J<j;J++){const tt=f?X(x[J],Wt[J],xt):x[J];y?(C.copy(R.normals[nt]).multiplyScalar(tt.x),A.copy(R.binormals[nt]).multiplyScalar(tt.y),L.copy(S[nt]).add(C).add(A),Ct(L.x,L.y,L.z)):Ct(tt.x,tt.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const J=nt/m,tt=d*Math.cos(J*Math.PI/2),K=g*Math.sin(J*Math.PI/2)+v;for(let vt=0,lt=H.length;vt<lt;vt++){const dt=X(H[vt],ft[vt],K);Ct(dt.x,dt.y,u+tt)}for(let vt=0,lt=T.length;vt<lt;vt++){const dt=T[vt];Tt=Et[vt];for(let qt=0,Ht=dt.length;qt<Ht;qt++){const w=X(dt[qt],Tt[qt],K);y?Ct(w.x,w.y+S[h-1].y,S[h-1].x+tt):Ct(w.x,w.y,u+tt)}}}q(),et();function q(){const nt=s.length/3;if(f){let J=0,tt=j*J;for(let K=0;K<Dt;K++){const vt=At[K];ht(vt[2]+tt,vt[1]+tt,vt[0]+tt)}J=h+m*2,tt=j*J;for(let K=0;K<Dt;K++){const vt=At[K];ht(vt[0]+tt,vt[1]+tt,vt[2]+tt)}}else{for(let J=0;J<Dt;J++){const tt=At[J];ht(tt[2],tt[1],tt[0])}for(let J=0;J<Dt;J++){const tt=At[J];ht(tt[0]+j*h,tt[1]+j*h,tt[2]+j*h)}}n.addGroup(nt,s.length/3-nt,0)}function et(){const nt=s.length/3;let J=0;_t(H,J),J+=H.length;for(let tt=0,K=T.length;tt<K;tt++){const vt=T[tt];_t(vt,J),J+=vt.length}n.addGroup(nt,s.length/3-nt,1)}function _t(nt,J){let tt=nt.length;for(;--tt>=0;){const K=tt;let vt=tt-1;vt<0&&(vt=nt.length-1);for(let lt=0,dt=h+m*2;lt<dt;lt++){const qt=j*lt,Ht=j*(lt+1),w=J+K+qt,M=J+vt+qt,B=J+vt+Ht,$=J+K+Ht;Jt(w,M,B,$)}}}function Ct(nt,J,tt){l.push(nt),l.push(J),l.push(tt)}function ht(nt,J,tt){ie(nt),ie(J),ie(tt);const K=s.length/3,vt=b.generateTopUV(n,s,K-3,K-2,K-1);P(vt[0]),P(vt[1]),P(vt[2])}function Jt(nt,J,tt,K){ie(nt),ie(J),ie(K),ie(J),ie(tt),ie(K);const vt=s.length/3,lt=b.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);P(lt[0]),P(lt[1]),P(lt[3]),P(lt[1]),P(lt[2]),P(lt[3])}function ie(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function P(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oa[s.type]().fromJSON(s)),new cc(n,t.options)}}const Wp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(f,1-g),new ot(v,1-p)]:[new ot(o,1-l),new ot(h,1-u),new ot(d,1-g),new ot(m,1-p)]}};function Xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class hc extends Xa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hc(t.radius,t.detail)}}class uc extends Ne{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new ot,d=new D,g=new D,v=new D;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=e;b++){const S=n+b*h*s,y=Math.sin(S),R=Math.cos(S);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*R,a.push(u.x,u.y,u.z),f.x=b/e,f.y=A/(t.length-1),o.push(f.x,f.y);const C=l[3*A+0]*y,L=l[3*A+1],_=l[3*A+0]*R;c.push(C,L,_)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){const y=S+b*t.length,R=y,A=y+t.length,C=y+t.length+1,L=y+1;r.push(R,A,L),r.push(C,L,A)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.points,t.segments,t.phiStart,t.phiLength)}}class wi extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*f-a;for(let S=0;S<c;S++){const y=S*u-r;g.push(y,-b,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const S=b+c*p,y=b+c*(p+1),R=b+1+c*(p+1),A=b+1+c*p;d.push(S,y,A),d.push(y,R,A)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.width,t.height,t.widthSegments,t.heightSegments)}}class fc extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const b=[],S=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const A=R/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+y,1-S),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const S=h[p][b+1],y=h[p][b],R=h[p+1][b],A=h[p+1][b+1];(p!==0||a>0)&&d.push(S,y,A),(p!==n-1||l<Math.PI)&&d.push(y,R,A)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dc extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;a.push(v,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pc extends Ne{constructor(t=new Hu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new ot;let h=new D;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),b(),p()}function m(S){h=t.getPointAt(S/e,h);const y=a.normals[S],R=a.binormals[S];for(let A=0;A<=s;A++){const C=A/s*Math.PI*2,L=Math.sin(C),_=-Math.cos(C);l.x=_*y.x+L*R.x,l.y=_*y.y+L*R.y,l.z=_*y.z+L*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){const R=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),C=(s+1)*S+y,L=(s+1)*(S-1)+y;g.push(R,A,L),g.push(A,C,L)}}function b(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pc(new Oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class mc extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gc extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qp extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $p extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qa extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Yu extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Po=new de,vh=new D,_h=new D;class vc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Yp extends vc{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ua*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Zp extends qa{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const xh=new de,ur=new D,Lo=new D;class jp extends vc{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),Lo.copy(n.position),Lo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Lo),n.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh,n.coordinateSystem,n.reversedDepth)}}class Jp extends qa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _c extends Du{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kp extends vc{constructor(){super(new _c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ba extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Qp extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function yh(i,t,e,n){const s=tm(n);switch(e){case yu:return i*t;case Zl:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case Su:return i*t*2/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case sl:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case wl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tm(i){switch(i){case Jn:case gu:return{byteLength:1,components:1};case Mr:case vu:case Fr:return{byteLength:2,components:1};case $l:case Yl:return{byteLength:2,components:4};case Ji:case ql:case $n:return{byteLength:4,components:1};case _u:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gl);function Zu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ym=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,t0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,k0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bg=`#define PHONG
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
}`,Eg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ig=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:am,alphatest_pars_fragment:om,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:xm,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:bm,color_vertex:Em,common:Tm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Dm,colorspace_pars_fragment:Im,envmap_fragment:Um,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Ym,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Hm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:$m,lights_toon_fragment:Zm,lights_toon_pars_fragment:jm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Km,lights_physical_fragment:Qm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:o0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:v0,morphtarget_vertex:_0,normal_fragment_begin:x0,normal_fragment_maps:y0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:b0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:I0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:k0,skinbase_vertex:H0,skinning_pars_vertex:V0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:$0,tonemapping_pars_fragment:Y0,transmission_fragment:Z0,transmission_pars_fragment:j0,uv_pars_fragment:J0,uv_pars_vertex:K0,uv_vertex:Q0,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:hg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:vg,meshlambert_frag:_g,meshmatcap_vert:xg,meshmatcap_frag:yg,meshnormal_vert:Mg,meshnormal_frag:Sg,meshphong_vert:bg,meshphong_frag:Eg,meshphysical_vert:Tg,meshphysical_frag:wg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ig,sprite_frag:Ug},bt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Gn={basic:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:rn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:rn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:rn([bt.points,bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:rn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:rn([bt.common,bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:rn([bt.sprite,bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:rn([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:rn([bt.lights,bt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Gn.physical={uniforms:rn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const ma={r:0,b:0,g:0},Ui=new kn,Ng=new de;function Fg(i,t,e,n,s,r,a){const o=new Zt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function v(S){let y=!1;const R=g(S);R===null?p(o,l):R&&R.isColor&&(p(R,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===Wa)?(h===void 0&&(h=new Sn(new ts(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ks(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(y.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Ui)),h.material.toneMapped=ue.getTransfer(R.colorSpace)!==ge,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Sn(new wi(2,2),new En({name:"BackgroundMaterial",uniforms:ks(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(R.colorSpace)!==ge,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(ma,Lu(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:v,addToRenderList:m,dispose:b}}function Og(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,T,F,z,k){let H=!1;const X=u(z,F,T);r!==X&&(r=X,c(r.object)),H=d(x,z,F,k),H&&g(x,z,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(x,T,F,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,T,F){const z=F.wireframe===!0;let k=n[x.id];k===void 0&&(k={},n[x.id]=k);let H=k[T.id];H===void 0&&(H={},k[T.id]=H);let X=H[z];return X===void 0&&(X=f(l()),H[z]=X),X}function f(x){const T=[],F=[],z=[];for(let k=0;k<e;k++)T[k]=0,F[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:z,object:x,attributes:{},index:null}}function d(x,T,F,z){const k=r.attributes,H=T.attributes;let X=0;const j=F.getAttributes();for(const G in j)if(j[G].location>=0){const Et=k[G];let Tt=H[G];if(Tt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(Tt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(Tt=x.instanceColor)),Et===void 0||Et.attribute!==Tt||Tt&&Et.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function g(x,T,F,z){const k={},H=T.attributes;let X=0;const j=F.getAttributes();for(const G in j)if(j[G].location>=0){let Et=H[G];Et===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(Et=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(Et=x.instanceColor));const Tt={};Tt.attribute=Et,Et&&Et.data&&(Tt.data=Et.data),k[G]=Tt,X++}r.attributes=k,r.attributesNum=X,r.index=z}function v(){const x=r.newAttributes;for(let T=0,F=x.length;T<F;T++)x[T]=0}function m(x){p(x,0)}function p(x,T){const F=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;F[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),k[x]!==T&&(i.vertexAttribDivisor(x,T),k[x]=T)}function b(){const x=r.newAttributes,T=r.enabledAttributes;for(let F=0,z=T.length;F<z;F++)T[F]!==x[F]&&(i.disableVertexAttribArray(F),T[F]=0)}function S(x,T,F,z,k,H,X){X===!0?i.vertexAttribIPointer(x,T,F,k,H):i.vertexAttribPointer(x,T,F,z,k,H)}function y(x,T,F,z){v();const k=z.attributes,H=F.getAttributes(),X=T.defaultAttributeValues;for(const j in H){const G=H[j];if(G.location>=0){let ft=k[j];if(ft===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor)),ft!==void 0){const Et=ft.normalized,Tt=ft.itemSize,Wt=t.get(ft);if(Wt===void 0)continue;const At=Wt.buffer,Dt=Wt.type,xt=Wt.bytesPerElement,q=Dt===i.INT||Dt===i.UNSIGNED_INT||ft.gpuType===ql;if(ft.isInterleavedBufferAttribute){const et=ft.data,_t=et.stride,Ct=ft.offset;if(et.isInstancedInterleavedBuffer){for(let ht=0;ht<G.locationSize;ht++)p(G.location+ht,et.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht);i.bindBuffer(i.ARRAY_BUFFER,At);for(let ht=0;ht<G.locationSize;ht++)S(G.location+ht,Tt/G.locationSize,Dt,Et,_t*xt,(Ct+Tt/G.locationSize*ht)*xt,q)}else{if(ft.isInstancedBufferAttribute){for(let et=0;et<G.locationSize;et++)p(G.location+et,ft.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let et=0;et<G.locationSize;et++)m(G.location+et);i.bindBuffer(i.ARRAY_BUFFER,At);for(let et=0;et<G.locationSize;et++)S(G.location+et,Tt/G.locationSize,Dt,Et,Tt*xt,Tt/G.locationSize*et*xt,q)}}else if(X!==void 0){const Et=X[j];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(G.location,Et);break;case 3:i.vertexAttrib3fv(G.location,Et);break;case 4:i.vertexAttrib4fv(G.location,Et);break;default:i.vertexAttrib1fv(G.location,Et)}}}}b()}function R(){L();for(const x in n){const T=n[x];for(const F in T){const z=T[F];for(const k in z)h(z[k].object),delete z[k];delete T[F]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const T=n[x.id];for(const F in T){const z=T[F];for(const k in z)h(z[k].object),delete z[k];delete T[F]}delete n[x.id]}function C(x){for(const T in n){const F=n[T];if(F[x.id]===void 0)continue;const z=F[x.id];for(const k in z)h(z[k].object),delete z[k];delete F[x.id]}}function L(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Bg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Jn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==$n&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:R,maxSamples:A}}function kg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Oi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,S=b*4;let y=p.clippingState||null;l.value=y,y=h(g,f,S,d);for(let R=0;R!==S;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=d;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Hg(i){let t=new WeakMap;function e(a,o){return o===La?a.mapping=Os:o===nl&&(a.mapping=Bs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===La||o===nl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ip(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ps=4,Mh=[.125,.215,.35,.446,.526,.582],Vi=20,Do=new _c,Sh=new Zt;let Io=null,Uo=0,No=0,Fo=!1;const Bi=(1+Math.sqrt(5))/2,Ts=1/Bi,bh=[new D(-Bi,Ts,0),new D(Bi,Ts,0),new D(-Ts,0,Bi),new D(Ts,0,Bi),new D(0,Bi,-Ts),new D(0,Bi,Ts),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Vg=new D;class Eh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Vg}=r;Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Uo,No),this._renderer.xr.enabled=Fo,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Fr,format:zn,colorSpace:zs,depthBuffer:!1},s=Th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Wg(r,t,e)}return s}_compileMaterial(t){const e=new Sn(this._lodPlanes[0],t);this._renderer.compile(e,Do)}_sceneToCubeUV(t,e,n,s,r){const l=new an(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Sh),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Hn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new Sn(new ts,v);let p=!1;const b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(Sh),p=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const R=this._cubeSize;ga(s,y*R,S>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Os||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Sn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ga(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Do)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bh[(s-r-1)%bh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Sn(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);const p=[];let b=0;for(let C=0;C<Vi;++C){const L=C/v,_=Math.exp(-L*L/2);p.push(_),C===0?b+=_:C<m&&(b+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const y=this._sizeLods[s],R=3*y*(s>S-Ps?s-S+Ps:0),A=4*(this._cubeSize-y);ga(e,R,A,3*y,2*y),l.setRenderTarget(e),l.render(u,Do)}}function Gg(i){const t=[],e=[],n=[];let s=i;const r=i-Ps+1+Mh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ps?l=Mh[a-i+Ps-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),S=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let A=0;A<d;A++){const C=A%3*2/3-1,L=A>2?0:-1,_=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(_,v*g*A),S.set(f,m*g*A);const x=[A,A,A,A,A,A];y.set(x,p*g*A)}const R=new Ne;R.setAttribute("position",new en(b,v)),R.setAttribute("uv",new en(S,m)),R.setAttribute("faceIndex",new en(y,p)),t.push(R),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Th(i,t,e){const n=new Si(i,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wg(i,t,e){const n=new Float32Array(Vi),s=new D(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function wh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Ah(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function xc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===La||l===nl,h=l===Os||l===Bs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Eh(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Eh(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function qg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $g(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let S=0,y=b.length;S<y;S+=3){const R=b[S+0],A=b[S+1],C=b[S+2];f.push(R,A,A,C,C,R)}}else if(g!==void 0){const b=g.array;v=g.version;for(let S=0,y=b.length/3-1;S<y;S+=3){const R=S+0,A=S+1,C=S+2;f.push(R,A,A,C,C,R)}}else return;const m=new(Eu(f)?Pu:Cu)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Yg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t,e){const n=new WeakMap,s=new _e;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let x=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*A*4*u),L=new Tu(C,R,A,u);L.type=$n,L.needsUpdate=!0;const _=y*4;for(let T=0;T<u;T++){const F=p[T],z=b[T],k=S[T],H=R*A*4*T;for(let X=0;X<F.count;X++){const j=X*_;g===!0&&(s.fromBufferAttribute(F,X),C[H+j+0]=s.x,C[H+j+1]=s.y,C[H+j+2]=s.z,C[H+j+3]=0),v===!0&&(s.fromBufferAttribute(z,X),C[H+j+4]=s.x,C[H+j+5]=s.y,C[H+j+6]=s.z,C[H+j+7]=0),m===!0&&(s.fromBufferAttribute(k,X),C[H+j+8]=s.x,C[H+j+9]=s.y,C[H+j+10]=s.z,C[H+j+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new ot(R,A)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const ju=new tn,Rh=new rc(1,1),Ju=new Tu,Ku=new kd,Qu=new Iu,Ch=[],Ph=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Ih=new Float32Array(4);function $s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $a(i,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function nv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),We(e,n)}}function iv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),We(e,n)}}function sv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),We(e,n)}}function rv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function cv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function dv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=bu,r=Rh):r=ju,e.setTexture2D(t||r,s)}function pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ku,s)}function mv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qu,s)}function gv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ju,s)}function vv(i){switch(i){case 5126:return Kg;case 35664:return Qg;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function _v(i,t){i.uniform1fv(this.addr,t)}function xv(i,t){const e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function yv(i,t){const e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function Mv(i,t){const e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){const e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bv(i,t){const e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ev(i,t){const e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tv(i,t){i.uniform1iv(this.addr,t)}function wv(i,t){i.uniform2iv(this.addr,t)}function Av(i,t){i.uniform3iv(this.addr,t)}function Rv(i,t){i.uniform4iv(this.addr,t)}function Cv(i,t){i.uniform1uiv(this.addr,t)}function Pv(i,t){i.uniform2uiv(this.addr,t)}function Lv(i,t){i.uniform3uiv(this.addr,t)}function Dv(i,t){i.uniform4uiv(this.addr,t)}function Iv(i,t,e){const n=this.cache,s=t.length,r=$a(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ju,r[a])}function Uv(i,t,e){const n=this.cache,s=t.length,r=$a(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ku,r[a])}function Nv(i,t,e){const n=this.cache,s=t.length,r=$a(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Qu,r[a])}function Fv(i,t,e){const n=this.cache,s=t.length,r=$a(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ju,r[a])}function Ov(i){switch(i){case 5126:return _v;case 35664:return xv;case 35665:return yv;case 35666:return Mv;case 35674:return Sv;case 35675:return bv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return wv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Fv}}class Bv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vv(e.type)}}class zv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ov(e.type)}}class kv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function Hv(i,t,e){const n=i.name,s=n.length;for(Oo.lastIndex=0;;){const r=Oo.exec(n),a=Oo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uh(e,c===void 0?new Bv(o,i,t):new zv(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new kv(o),Uh(e,u)),e=u}}}class Ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Nh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vv=37297;let Gv=0;function Wv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Fh=new Qt;function Xv(i){ue._getMatrix(Fh,ue.workingColorSpace,i);const t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wv(i.getShaderSource(t),o)}else return r}function qv(i,t){const e=Xv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $v(i,t){let e;switch(t){case dd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case Xl:e="ACESFilmic";break;case vd:e="AgX";break;case _d:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const va=new D;function Yv(){ue.getLuminanceCoefficients(va);const i=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function jv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function gr(i){return i!==""}function Bh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(Kv,t_)}const Qv=new Map;function t_(i,t){let e=te[t];if(e===void 0){const n=Qv.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}const e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(e_,n_)}function n_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function i_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function s_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Bs:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function a_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wl:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function o_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function l_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=i_(e),c=s_(e),h=r_(e),u=a_(e),f=o_(e),d=Zv(e),g=jv(r),v=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?te.tonemapping_pars_fragment:"",e.toneMapping!==xi?$v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,qv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),a=Fl(a),a=Bh(a,e),a=zh(a,e),o=Fl(o),o=Bh(o,e),o=zh(o,e),a=kh(a),o=kh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=b+m+a,y=b+p+o,R=Nh(s,s.VERTEX_SHADER,S),A=Nh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(T){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(R)||"",k=s.getShaderInfoLog(A)||"",H=F.trim(),X=z.trim(),j=k.trim();let G=!0,ft=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,A);else{const Et=Oh(s,R,"vertex"),Tt=Oh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+Et+`
`+Tt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||j==="")&&(ft=!1);ft&&(T.diagnostics={runnable:G,programLog:H,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(R),s.deleteShader(A),L=new Ea(s,v),_=Jv(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Vv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let c_=0;class h_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new u_(t),e.set(t,n)),n}}class u_{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}}function f_(i,t,e,n,s,r,a){const o=new Au,l=new h_,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,x,T,F,z){const k=F.fog,H=z.geometry,X=_.isMeshStandardMaterial?F.environment:null,j=(_.isMeshStandardMaterial?e:t).get(_.envMap||X),G=j&&j.mapping===Wa?j.image.height:null,ft=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const Et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Tt=Et!==void 0?Et.length:0;let Wt=0;H.morphAttributes.position!==void 0&&(Wt=1),H.morphAttributes.normal!==void 0&&(Wt=2),H.morphAttributes.color!==void 0&&(Wt=3);let At,Dt,xt,q;if(ft){const ce=Gn[ft];At=ce.vertexShader,Dt=ce.fragmentShader}else At=_.vertexShader,Dt=_.fragmentShader,l.update(_),xt=l.getVertexShaderID(_),q=l.getFragmentShaderID(_);const et=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ct=z.isInstancedMesh===!0,ht=z.isBatchedMesh===!0,Jt=!!_.map,ie=!!_.matcap,P=!!j,nt=!!_.aoMap,J=!!_.lightMap,tt=!!_.bumpMap,K=!!_.normalMap,vt=!!_.displacementMap,lt=!!_.emissiveMap,dt=!!_.metalnessMap,qt=!!_.roughnessMap,Ht=_.anisotropy>0,w=_.clearcoat>0,M=_.dispersion>0,B=_.iridescence>0,$=_.sheen>0,rt=_.transmission>0,Z=Ht&&!!_.anisotropyMap,Nt=w&&!!_.clearcoatMap,V=w&&!!_.clearcoatNormalMap,ut=w&&!!_.clearcoatRoughnessMap,pt=B&&!!_.iridescenceMap,Y=B&&!!_.iridescenceThicknessMap,mt=$&&!!_.sheenColorMap,Ot=$&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,yt=!!_.specularColorMap,$t=!!_.specularIntensityMap,U=rt&&!!_.transmissionMap,at=rt&&!!_.thicknessMap,gt=!!_.gradientMap,Rt=!!_.alphaMap,ct=_.alphaTest>0,Q=!!_.alphaHash,It=!!_.extensions;let Yt=xi;_.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const pe={shaderID:ft,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:Dt,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ht,batchingColor:ht&&z._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&z.instanceColor!==null,instancingMorph:Ct&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:zs,alphaToCoverage:!!_.alphaToCoverage,map:Jt,matcap:ie,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:G,aoMap:nt,lightMap:J,bumpMap:tt,normalMap:K,displacementMap:f&&vt,emissiveMap:lt,normalMapObjectSpace:K&&_.normalMapType===Sd,normalMapTangentSpace:K&&_.normalMapType===Ql,metalnessMap:dt,roughnessMap:qt,anisotropy:Ht,anisotropyMap:Z,clearcoat:w,clearcoatMap:Nt,clearcoatNormalMap:V,clearcoatRoughnessMap:ut,dispersion:M,iridescence:B,iridescenceMap:pt,iridescenceThicknessMap:Y,sheen:$,sheenColorMap:mt,sheenRoughnessMap:Ot,specularMap:Lt,specularColorMap:yt,specularIntensityMap:$t,transmission:rt,transmissionMap:U,thicknessMap:at,gradientMap:gt,opaque:_.transparent===!1&&_.blending===Ds&&_.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ct,alphaHash:Q,combine:_.combine,mapUv:Jt&&v(_.map.channel),aoMapUv:nt&&v(_.aoMap.channel),lightMapUv:J&&v(_.lightMap.channel),bumpMapUv:tt&&v(_.bumpMap.channel),normalMapUv:K&&v(_.normalMap.channel),displacementMapUv:vt&&v(_.displacementMap.channel),emissiveMapUv:lt&&v(_.emissiveMap.channel),metalnessMapUv:dt&&v(_.metalnessMap.channel),roughnessMapUv:qt&&v(_.roughnessMap.channel),anisotropyMapUv:Z&&v(_.anisotropyMap.channel),clearcoatMapUv:Nt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:V&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&v(_.sheenRoughnessMap.channel),specularMapUv:Lt&&v(_.specularMap.channel),specularColorMapUv:yt&&v(_.specularColorMap.channel),specularIntensityMapUv:$t&&v(_.specularIntensityMap.channel),transmissionMapUv:U&&v(_.transmissionMap.channel),thicknessMapUv:at&&v(_.thicknessMap.channel),alphaMapUv:Rt&&v(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(K||Ht),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(Jt||Rt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Wt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Jt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:It&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&_.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)x.push(T),x.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(b(x,_),S(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function b(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function S(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){const x=g[_.type];let T;if(x){const F=Gn[x];T=Qd.clone(F.uniforms)}else T=_.uniforms;return T}function R(_,x){let T;for(let F=0,z=h.length;F<z;F++){const k=h[F];if(k.cacheKey===x){T=k,++T.usedTimes;break}}return T===void 0&&(T=new l_(i,x,_,r),h.push(T)),T}function A(_){if(--_.usedTimes===0){const x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function C(_){l.remove(_)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function d_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||p_),n.length>1&&n.sort(f||Vh),s.length>1&&s.sort(f||Vh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function m_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Zt};break;case"SpotLight":e={position:new D,direction:new D,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function v_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let __=0;function x_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y_(i){const t=new g_,e=v_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new de,a=new de;function o(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,S=0,y=0,R=0,A=0,C=0;c.sort(x_);for(let _=0,x=c.length;_<x;_++){const T=c[_],F=T.color,z=T.intensity,k=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(T.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(T.sh.coefficients[X],z);C++}else if(T.isDirectionalLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,G=e.get(T);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=T.shadow.matrix,b++}n.directional[d]=X,d++}else if(T.isSpotLight){const X=t.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(F).multiplyScalar(z),X.distance=k,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,n.spot[v]=X;const j=T.shadow;if(T.map&&(n.spotLightMap[R]=T.map,R++,j.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[v]=j.matrix,T.castShadow){const G=e.get(T);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=H,y++}v++}else if(T.isRectAreaLight){const X=t.get(T);X.color.copy(F).multiplyScalar(z),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=X,m++}else if(T.isPointLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){const j=T.shadow,G=e.get(T);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=X,g++}else if(T.isHemisphereLight){const X=t.get(T);X.skyColor.copy(T.color).multiplyScalar(z),X.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==R||L.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=R,L.numLightProbes=C,n.version=__++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const S=c[p];if(S.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Wh(i){const t=new y_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Wh(i),t.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E_(i,t,e){let n=new sc;const s=new ot,r=new ot,a=new _e,o=new qp({depthPacking:Md}),l=new $p,c={},h=e.maxTextureSize,u={[Mi]:pn,[pn]:Mi,[yn]:yn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:S_,fragmentShader:b_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Sn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pu;let p=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const _=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(_i),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=p!==ri&&this.type===ri,k=p===ri&&this.type!==ri;for(let H=0,X=A.length;H<X;H++){const j=A[H],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ft=G.getFrameExtents();if(s.multiply(ft),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,G.mapSize.y=r.y)),G.map===null||z===!0||k===!0){const Tt=this.type!==ri?{minFilter:bn,magFilter:bn}:{};G.map!==null&&G.map.dispose(),G.map=new Si(s.x,s.y,Tt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const Et=G.getViewportCount();for(let Tt=0;Tt<Et;Tt++){const Wt=G.getViewport(Tt);a.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),F.viewport(a),G.updateMatrices(j,Tt),n=G.getFrustum(),y(C,L,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===ri&&b(G,L),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,x,T)};function b(A,C){const L=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Si(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,L,d,v,null)}function S(A,C,L,_){let x=null;const T=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)x=T;else if(x=L.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=x.uuid,z=C.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let H=k[z];H===void 0&&(H=x.clone(),k[z]=H,C.addEventListener("dispose",R)),x=H}if(x.visible=C.visible,x.wireframe=C.wireframe,_===ri?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:u[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=i.properties.get(x);F.light=L}return x}function y(A,C,L,_,x){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===ri)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const z=t.update(A),k=A.material;if(Array.isArray(k)){const H=z.groups;for(let X=0,j=H.length;X<j;X++){const G=H[X],ft=k[G.materialIndex];if(ft&&ft.visible){const Et=S(A,ft,_,x);A.onBeforeShadow(i,A,C,L,z,Et,G),i.renderBufferDirect(L,null,z,Et,A,G),A.onAfterShadow(i,A,C,L,z,Et,G)}}}else if(k.visible){const H=S(A,k,_,x);A.onBeforeShadow(i,A,C,L,z,H,null),i.renderBufferDirect(L,null,z,H,A,null),A.onAfterShadow(i,A,C,L,z,H,null)}}const F=A.children;for(let z=0,k=F.length;z<k;z++)y(F[z],C,L,_,x)}function R(A){A.target.removeEventListener("dispose",R);for(const L in c){const _=c[L],x=A.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const T_={[Zo]:jo,[Jo]:tl,[Ko]:el,[Fs]:Qo,[jo]:Zo,[tl]:Jo,[el]:Ko,[Qo]:Fs};function w_(i,t){function e(){let U=!1;const at=new _e;let gt=null;const Rt=new _e(0,0,0,0);return{setMask:function(ct){gt!==ct&&!U&&(i.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){U=ct},setClear:function(ct,Q,It,Yt,pe){pe===!0&&(ct*=Yt,Q*=Yt,It*=Yt),at.set(ct,Q,It,Yt),Rt.equals(at)===!1&&(i.clearColor(ct,Q,It,Yt),Rt.copy(at))},reset:function(){U=!1,gt=null,Rt.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,gt=null,Rt=null,ct=null;return{setReversed:function(Q){if(at!==Q){const It=t.get("EXT_clip_control");Q?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),at=Q;const Yt=ct;ct=null,this.setClear(Yt)}},getReversed:function(){return at},setTest:function(Q){Q?et(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Q){gt!==Q&&!U&&(i.depthMask(Q),gt=Q)},setFunc:function(Q){if(at&&(Q=T_[Q]),Rt!==Q){switch(Q){case Zo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ct!==Q&&(at&&(Q=1-Q),i.clearDepth(Q),ct=Q)},reset:function(){U=!1,gt=null,Rt=null,ct=null,at=!1}}}function s(){let U=!1,at=null,gt=null,Rt=null,ct=null,Q=null,It=null,Yt=null,pe=null;return{setTest:function(ce){U||(ce?et(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ce){at!==ce&&!U&&(i.stencilMask(ce),at=ce)},setFunc:function(ce,Pe,Le){(gt!==ce||Rt!==Pe||ct!==Le)&&(i.stencilFunc(ce,Pe,Le),gt=ce,Rt=Pe,ct=Le)},setOp:function(ce,Pe,Le){(Q!==ce||It!==Pe||Yt!==Le)&&(i.stencilOp(ce,Pe,Le),Q=ce,It=Pe,Yt=Le)},setLocked:function(ce){U=ce},setClear:function(ce){pe!==ce&&(i.clearStencil(ce),pe=ce)},reset:function(){U=!1,at=null,gt=null,Rt=null,ct=null,Q=null,It=null,Yt=null,pe=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,S=null,y=null,R=null,A=null,C=new Zt(0,0,0),L=0,_=!1,x=null,T=null,F=null,z=null,k=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=j>=2);let ft=null,Et={};const Tt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),At=new _e().fromArray(Tt),Dt=new _e().fromArray(Wt);function xt(U,at,gt,Rt){const ct=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<gt;It++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(at+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return Q}const q={};q[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(Fs),tt(!1),K(Oc),et(i.CULL_FACE),nt(_i);function et(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function _t(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ct(U,at){return u[U]!==at?(i.bindFramebuffer(U,at),u[U]=at,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function ht(U,at){let gt=d,Rt=!1;if(U){gt=f.get(at),gt===void 0&&(gt=[],f.set(at,gt));const ct=U.textures;if(gt.length!==ct.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,It=ct.length;Q<It;Q++)gt[Q]=i.COLOR_ATTACHMENT0+Q;gt.length=ct.length,Rt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(gt)}function Jt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const ie={[Hi]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};ie[jf]=i.MIN,ie[Jf]=i.MAX;const P={[Kf]:i.ZERO,[Qf]:i.ONE,[td]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(U,at,gt,Rt,ct,Q,It,Yt,pe,ce){if(U===_i){v===!0&&(_t(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),U!==$f){if(U!==m||ce!==_){if((p!==Hi||y!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,y=Hi),ce)switch(U){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,S=null,R=null,A=null,C.set(0,0,0),L=0,m=U,_=ce}return}ct=ct||at,Q=Q||gt,It=It||Rt,(at!==p||ct!==y)&&(i.blendEquationSeparate(ie[at],ie[ct]),p=at,y=ct),(gt!==b||Rt!==S||Q!==R||It!==A)&&(i.blendFuncSeparate(P[gt],P[Rt],P[Q],P[It]),b=gt,S=Rt,R=Q,A=It),(Yt.equals(C)===!1||pe!==L)&&(i.blendColor(Yt.r,Yt.g,Yt.b,pe),C.copy(Yt),L=pe),m=U,_=!1}function J(U,at){U.side===yn?_t(i.CULL_FACE):et(i.CULL_FACE);let gt=U.side===pn;at&&(gt=!gt),tt(gt),U.blending===Ds&&U.transparent===!1?nt(_i):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Rt=U.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function K(U){U!==Wf?(et(i.CULL_FACE),U!==T&&(U===Oc?i.cullFace(i.BACK):U===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),T=U}function vt(U){U!==F&&(X&&i.lineWidth(U),F=U)}function lt(U,at,gt){U?(et(i.POLYGON_OFFSET_FILL),(z!==at||k!==gt)&&(i.polygonOffset(at,gt),z=at,k=gt)):_t(i.POLYGON_OFFSET_FILL)}function dt(U){U?et(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function qt(U){U===void 0&&(U=i.TEXTURE0+H-1),ft!==U&&(i.activeTexture(U),ft=U)}function Ht(U,at,gt){gt===void 0&&(ft===null?gt=i.TEXTURE0+H-1:gt=ft);let Rt=Et[gt];Rt===void 0&&(Rt={type:void 0,texture:void 0},Et[gt]=Rt),(Rt.type!==U||Rt.texture!==at)&&(ft!==gt&&(i.activeTexture(gt),ft=gt),i.bindTexture(U,at||q[U]),Rt.type=U,Rt.texture=at)}function w(){const U=Et[ft];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(U){At.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),At.copy(U))}function Ot(U){Dt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Dt.copy(U))}function Lt(U,at){let gt=c.get(at);gt===void 0&&(gt=new WeakMap,c.set(at,gt));let Rt=gt.get(U);Rt===void 0&&(Rt=i.getUniformBlockIndex(at,U.name),gt.set(U,Rt))}function yt(U,at){const Rt=c.get(at).get(U);l.get(at)!==Rt&&(i.uniformBlockBinding(at,Rt,U.__bindingPointIndex),l.set(at,Rt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ft=null,Et={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,S=null,y=null,R=null,A=null,C=new Zt(0,0,0),L=0,_=!1,x=null,T=null,F=null,z=null,k=null,At.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:_t,bindFramebuffer:Ct,drawBuffers:ht,useProgram:Jt,setBlending:nt,setMaterial:J,setFlipSided:tt,setCullFace:K,setLineWidth:vt,setPolygonOffset:lt,setScissorTest:dt,activeTexture:qt,bindTexture:Ht,unbindTexture:w,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:pt,texImage3D:Y,updateUBOMapping:Lt,uniformBlockBinding:yt,texStorage2D:V,texStorage3D:ut,texSubImage2D:$,texSubImage3D:rt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Nt,scissor:mt,viewport:Ot,reset:$t}}function A_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return d?new OffscreenCanvas(w,M):Na("canvas")}function v(w,M,B){let $=1;const rt=Ht(w);if((rt.width>B||rt.height>B)&&($=B/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor($*rt.width),Nt=Math.floor($*rt.height);u===void 0&&(u=g(Z,Nt));const V=M?g(Z,Nt):u;return V.width=Z,V.height=Nt,V.getContext("2d").drawImage(w,0,0,Z,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Z+"x"+Nt+")."),V}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,M,B,$,rt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=M;if(M===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),M===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){const Nt=rt?Da:ue.getTransfer($);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=Nt===ge?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(w,M){let B;return w?M===null||M===Ji||M===Sr?B=i.DEPTH24_STENCIL8:M===$n?B=i.DEPTH32F_STENCIL8:M===Mr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ji||M===Sr?B=i.DEPTH_COMPONENT24:M===$n?B=i.DEPTH_COMPONENT32F:M===Mr&&(B=i.DEPTH_COMPONENT16),B}function R(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==bn&&w.minFilter!==qn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){const M=w.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&h.delete(M)}function C(w){const M=w.target;M.removeEventListener("dispose",C),x(M)}function L(w){const M=n.get(w);if(M.__webglInit===void 0)return;const B=w.source,$=f.get(B);if($){const rt=$[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&_(w),Object.keys($).length===0&&f.delete(B)}n.remove(w)}function _(w){const M=n.get(w);i.deleteTexture(M.__webglTexture);const B=w.source,$=f.get(B);delete $[M.__cacheKey],a.memory.textures--}function x(w){const M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let rt=0;rt<M.__webglFramebuffer[$].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[$][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=w.textures;for(let $=0,rt=B.length;$<rt;$++){const Z=n.get(B[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(w)}let T=0;function F(){T=0}function z(){const w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function k(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function H(w,M){const B=n.get(w);if(w.isVideoTexture&&dt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){const $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,w,M);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function X(w,M){const B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){q(B,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function j(w,M){const B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){q(B,w,M);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function G(w,M){const B=n.get(w);if(w.version>0&&B.__version!==w.version){et(B,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}const ft={[yr]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},Et={[bn]:i.NEAREST,[xd]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Tt={[bd]:i.NEVER,[Cd]:i.ALWAYS,[Ed]:i.LESS,[bu]:i.LEQUAL,[Td]:i.EQUAL,[Rd]:i.GEQUAL,[wd]:i.GREATER,[Ad]:i.NOTEQUAL};function Wt(w,M){if(M.type===$n&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===qn||M.magFilter===eo||M.magFilter===Vr||M.magFilter===Xi||M.minFilter===qn||M.minFilter===eo||M.minFilter===Vr||M.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ft[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ft[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ft[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Et[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Et[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bn||M.minFilter!==Vr&&M.minFilter!==Xi||M.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function At(w,M){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));const $=M.source;let rt=f.get($);rt===void 0&&(rt={},f.set($,rt));const Z=k(M);if(Z!==w.__cacheKey){rt[Z]===void 0&&(rt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),rt[Z].usedTimes++;const Nt=rt[w.__cacheKey];Nt!==void 0&&(rt[w.__cacheKey].usedTimes--,Nt.usedTimes===0&&_(M)),w.__cacheKey=Z,w.__webglTexture=rt[Z].texture}return B}function Dt(w,M,B){return Math.floor(Math.floor(w/B)/M)}function xt(w,M,B,$){const Z=w.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,$,M.data);else{Z.sort((Y,mt)=>Y.start-mt.start);let Nt=0;for(let Y=1;Y<Z.length;Y++){const mt=Z[Nt],Ot=Z[Y],Lt=mt.start+mt.count,yt=Dt(Ot.start,M.width,4),$t=Dt(mt.start,M.width,4);Ot.start<=Lt+1&&yt===$t&&Dt(Ot.start+Ot.count-1,M.width,4)===yt?mt.count=Math.max(mt.count,Ot.start+Ot.count-mt.start):(++Nt,Z[Nt]=Ot)}Z.length=Nt+1;const V=i.getParameter(i.UNPACK_ROW_LENGTH),ut=i.getParameter(i.UNPACK_SKIP_PIXELS),pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Y=0,mt=Z.length;Y<mt;Y++){const Ot=Z[Y],Lt=Math.floor(Ot.start/4),yt=Math.ceil(Ot.count/4),$t=Lt%M.width,U=Math.floor(Lt/M.width),at=yt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,$t,U,at,gt,B,$,M.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,V),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function q(w,M,B){let $=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=i.TEXTURE_3D);const rt=At(w,M),Z=M.source;e.bindTexture($,w.__webglTexture,i.TEXTURE0+B);const Nt=n.get(Z);if(Z.version!==Nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+B);const V=ue.getPrimaries(ue.workingColorSpace),ut=M.colorSpace===ai?null:ue.getPrimaries(M.colorSpace),pt=M.colorSpace===ai||V===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Y=v(M.image,!1,s.maxTextureSize);Y=qt(M,Y);const mt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type);let Lt=S(M.internalFormat,mt,Ot,M.colorSpace,M.isVideoTexture);Wt($,M);let yt;const $t=M.mipmaps,U=M.isVideoTexture!==!0,at=Nt.__version===void 0||rt===!0,gt=Z.dataReady,Rt=R(M,Y);if(M.isDepthTexture)Lt=y(M.format===Er,M.type),at&&(U?e.texStorage2D(i.TEXTURE_2D,1,Lt,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,Lt,Y.width,Y.height,0,mt,Ot,null));else if(M.isDataTexture)if($t.length>0){U&&at&&e.texStorage2D(i.TEXTURE_2D,Rt,Lt,$t[0].width,$t[0].height);for(let ct=0,Q=$t.length;ct<Q;ct++)yt=$t[ct],U?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,yt.width,yt.height,mt,Ot,yt.data):e.texImage2D(i.TEXTURE_2D,ct,Lt,yt.width,yt.height,0,mt,Ot,yt.data);M.generateMipmaps=!1}else U?(at&&e.texStorage2D(i.TEXTURE_2D,Rt,Lt,Y.width,Y.height),gt&&xt(M,Y,mt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Lt,Y.width,Y.height,0,mt,Ot,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Lt,$t[0].width,$t[0].height,Y.depth);for(let ct=0,Q=$t.length;ct<Q;ct++)if(yt=$t[ct],M.format!==zn)if(mt!==null)if(U){if(gt)if(M.layerUpdates.size>0){const It=yh(yt.width,yt.height,M.format,M.type);for(const Yt of M.layerUpdates){const pe=yt.data.subarray(Yt*It/yt.data.BYTES_PER_ELEMENT,(Yt+1)*It/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Yt,yt.width,yt.height,1,mt,pe)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,Y.depth,mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Lt,yt.width,yt.height,Y.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,Y.depth,mt,Ot,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Lt,yt.width,yt.height,Y.depth,0,mt,Ot,yt.data)}else{U&&at&&e.texStorage2D(i.TEXTURE_2D,Rt,Lt,$t[0].width,$t[0].height);for(let ct=0,Q=$t.length;ct<Q;ct++)yt=$t[ct],M.format!==zn?mt!==null?U?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,yt.width,yt.height,mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Lt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,yt.width,yt.height,mt,Ot,yt.data):e.texImage2D(i.TEXTURE_2D,ct,Lt,yt.width,yt.height,0,mt,Ot,yt.data)}else if(M.isDataArrayTexture)if(U){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Lt,Y.width,Y.height,Y.depth),gt)if(M.layerUpdates.size>0){const ct=yh(Y.width,Y.height,M.format,M.type);for(const Q of M.layerUpdates){const It=Y.data.subarray(Q*ct/Y.data.BYTES_PER_ELEMENT,(Q+1)*ct/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,Y.width,Y.height,1,mt,Ot,It)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,mt,Ot,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,Y.width,Y.height,Y.depth,0,mt,Ot,Y.data);else if(M.isData3DTexture)U?(at&&e.texStorage3D(i.TEXTURE_3D,Rt,Lt,Y.width,Y.height,Y.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,mt,Ot,Y.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,Y.width,Y.height,Y.depth,0,mt,Ot,Y.data);else if(M.isFramebufferTexture){if(at)if(U)e.texStorage2D(i.TEXTURE_2D,Rt,Lt,Y.width,Y.height);else{let ct=Y.width,Q=Y.height;for(let It=0;It<Rt;It++)e.texImage2D(i.TEXTURE_2D,It,Lt,ct,Q,0,mt,Ot,null),ct>>=1,Q>>=1}}else if($t.length>0){if(U&&at){const ct=Ht($t[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Lt,ct.width,ct.height)}for(let ct=0,Q=$t.length;ct<Q;ct++)yt=$t[ct],U?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,Ot,yt):e.texImage2D(i.TEXTURE_2D,ct,Lt,mt,Ot,yt);M.generateMipmaps=!1}else if(U){if(at){const ct=Ht(Y);e.texStorage2D(i.TEXTURE_2D,Rt,Lt,ct.width,ct.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ot,Y)}else e.texImage2D(i.TEXTURE_2D,0,Lt,mt,Ot,Y);m(M)&&p($),Nt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function et(w,M,B){if(M.image.length!==6)return;const $=At(w,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);const Z=n.get(rt);if(rt.version!==Z.__version||$===!0){e.activeTexture(i.TEXTURE0+B);const Nt=ue.getPrimaries(ue.workingColorSpace),V=M.colorSpace===ai?null:ue.getPrimaries(M.colorSpace),ut=M.colorSpace===ai||Nt===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const pt=M.isCompressedTexture||M.image[0].isCompressedTexture,Y=M.image[0]&&M.image[0].isDataTexture,mt=[];for(let Q=0;Q<6;Q++)!pt&&!Y?mt[Q]=v(M.image[Q],!0,s.maxCubemapSize):mt[Q]=Y?M.image[Q].image:M.image[Q],mt[Q]=qt(M,mt[Q]);const Ot=mt[0],Lt=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),$t=S(M.internalFormat,Lt,yt,M.colorSpace),U=M.isVideoTexture!==!0,at=Z.__version===void 0||$===!0,gt=rt.dataReady;let Rt=R(M,Ot);Wt(i.TEXTURE_CUBE_MAP,M);let ct;if(pt){U&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,$t,Ot.width,Ot.height);for(let Q=0;Q<6;Q++){ct=mt[Q].mipmaps;for(let It=0;It<ct.length;It++){const Yt=ct[It];M.format!==zn?Lt!==null?U?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,Yt.width,Yt.height,Lt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,$t,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,Yt.width,Yt.height,Lt,yt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,$t,Yt.width,Yt.height,0,Lt,yt,Yt.data)}}}else{if(ct=M.mipmaps,U&&at){ct.length>0&&Rt++;const Q=Ht(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,$t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Y){U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,mt[Q].width,mt[Q].height,Lt,yt,mt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,mt[Q].width,mt[Q].height,0,Lt,yt,mt[Q].data);for(let It=0;It<ct.length;It++){const pe=ct[It].image[Q].image;U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,pe.width,pe.height,Lt,yt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,$t,pe.width,pe.height,0,Lt,yt,pe.data)}}else{U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Lt,yt,mt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,Lt,yt,mt[Q]);for(let It=0;It<ct.length;It++){const Yt=ct[It];U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,Lt,yt,Yt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,$t,Lt,yt,Yt.image[Q])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Z.__version=rt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function _t(w,M,B,$,rt,Z){const Nt=r.convert(B.format,B.colorSpace),V=r.convert(B.type),ut=S(B.internalFormat,Nt,V,B.colorSpace),pt=n.get(M),Y=n.get(B);if(Y.__renderTarget=M,!pt.__hasExternalTextures){const mt=Math.max(1,M.width>>Z),Ot=Math.max(1,M.height>>Z);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Z,ut,mt,Ot,M.depth,0,Nt,V,null):e.texImage2D(rt,Z,ut,mt,Ot,0,Nt,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,Y.__webglTexture,0,vt(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,Y.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(w,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){const $=M.depthTexture,rt=$&&$.isDepthTexture?$.type:null,Z=y(M.stencilBuffer,rt),Nt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=vt(M);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,Z,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,w)}else{const $=M.textures;for(let rt=0;rt<$.length;rt++){const Z=$[rt],Nt=r.convert(Z.format,Z.colorSpace),V=r.convert(Z.type),ut=S(Z.internalFormat,Nt,V,Z.colorSpace),pt=vt(M);B&&lt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,ut,M.width,M.height):lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);const rt=$.__webglTexture,Z=vt(M);if(M.depthTexture.format===br)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===Er)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Jt(w){const M=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const $=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=$}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const $=w.texture.mipmaps;$&&$.length>0?ht(M.__webglFramebuffer[0],w):ht(M.__webglFramebuffer,w)}else if(B){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=i.createRenderbuffer(),Ct(M.__webglDepthbuffer[$],w,!1);else{const rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Z)}}else{const $=w.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ct(M.__webglDepthbuffer,w,!1);else{const rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(w,M,B){const $=n.get(w);M!==void 0&&_t($.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Jt(w)}function P(w){const M=w.texture,B=n.get(w),$=n.get(M);w.addEventListener("dispose",C);const rt=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=M.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let V=0;V<6;V++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[V]=[];for(let ut=0;ut<M.mipmaps.length;ut++)B.__webglFramebuffer[V][ut]=i.createFramebuffer()}else B.__webglFramebuffer[V]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let V=0;V<M.mipmaps.length;V++)B.__webglFramebuffer[V]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let V=0,ut=rt.length;V<ut;V++){const pt=n.get(rt[V]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&lt(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let V=0;V<rt.length;V++){const ut=rt[V];B.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[V]);const pt=r.convert(ut.format,ut.colorSpace),Y=r.convert(ut.type),mt=S(ut.internalFormat,pt,Y,ut.colorSpace,w.isXRRenderTarget===!0),Ot=vt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,B.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,M);for(let V=0;V<6;V++)if(M.mipmaps&&M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)_t(B.__webglFramebuffer[V][ut],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ut);else _t(B.__webglFramebuffer[V],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let V=0,ut=rt.length;V<ut;V++){const pt=rt[V],Y=n.get(pt);let mt=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(mt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Y.__webglTexture),Wt(mt,pt),_t(B.__webglFramebuffer,w,pt,i.COLOR_ATTACHMENT0+V,mt,0),m(pt)&&p(mt)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(V=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,$.__webglTexture),Wt(V,M),M.mipmaps&&M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)_t(B.__webglFramebuffer[ut],w,M,i.COLOR_ATTACHMENT0,V,ut);else _t(B.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,V,0);m(M)&&p(V),e.unbindTexture()}w.depthBuffer&&Jt(w)}function nt(w){const M=w.textures;for(let B=0,$=M.length;B<$;B++){const rt=M[B];if(m(rt)){const Z=b(w),Nt=n.get(rt).__webglTexture;e.bindTexture(Z,Nt),p(Z),e.unbindTexture()}}}const J=[],tt=[];function K(w){if(w.samples>0){if(lt(w)===!1){const M=w.textures,B=w.width,$=w.height;let rt=i.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(w),V=M.length>1;if(V)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const ut=w.texture.mipmaps;ut&&ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[pt]);const Y=n.get(M[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,rt,i.NEAREST),l===!0&&(J.length=0,tt.length=0,J.push(i.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(J.push(Z),tt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[pt]);const Y=n.get(M[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function vt(w){return Math.min(s.maxSamples,w.samples)}function lt(w){const M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dt(w){const M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function qt(w,M){const B=w.colorSpace,$=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==zs&&B!==ai&&(ue.getTransfer(B)===ge?($!==zn||rt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Ht(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=ie,this.setupRenderTarget=P,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=lt}function R_(i,t){function e(n,s=ai){let r;const a=ue.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===vu)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===zn)return i.RGBA;if(n===br)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Su)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===xa||n===ya||n===Ma||n===Sa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===_l||n===xl||n===yl||n===Ml||n===Sl||n===bl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===wl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Fu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Sn(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D_ extends Xs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new L_,p={},b=e.getContextAttributes();let S=null,y=null;const R=[],A=[],C=new ot;let L=null;const _=new an;_.viewport=new _e;const x=new an;x.viewport=new _e;const T=[_,x],F=new Qp;let z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=R[q];return et===void 0&&(et=new Eo,R[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=R[q];return et===void 0&&(et=new Eo,R[q]=et),et.getGripSpace()},this.getHand=function(q){let et=R[q];return et===void 0&&(et=new Eo,R[q]=et),et.getHandSpace()};function H(q){const et=A.indexOf(q.inputSource);if(et===-1)return;const _t=R[et];_t!==void 0&&(_t.update(q.inputSource,q.frame,c||a),_t.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let q=0;q<R.length;q++){const et=A[q];et!==null&&(A[q]=null,R[q].disconnect(et))}z=null,k=null,m.reset();for(const q in p)delete p[q];t.setRenderTarget(S),d=null,f=null,u=null,s=null,y=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ct=null,ht=null;b.depth&&(ht=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=b.stencil?Er:br,Ct=b.stencil?Sr:Ji);const Jt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Si(f.textureWidth,f.textureHeight,{format:zn,type:Jn,depthTexture:new rc(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Si(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(q){for(let et=0;et<q.removed.length;et++){const _t=q.removed[et],Ct=A.indexOf(_t);Ct>=0&&(A[Ct]=null,R[Ct].disconnect(_t))}for(let et=0;et<q.added.length;et++){const _t=q.added[et];let Ct=A.indexOf(_t);if(Ct===-1){for(let Jt=0;Jt<R.length;Jt++)if(Jt>=A.length){A.push(_t),Ct=Jt;break}else if(A[Jt]===null){A[Jt]=_t,Ct=Jt;break}if(Ct===-1)break}const ht=R[Ct];ht&&ht.connect(_t)}}const G=new D,ft=new D;function Et(q,et,_t){G.setFromMatrixPosition(et.matrixWorld),ft.setFromMatrixPosition(_t.matrixWorld);const Ct=G.distanceTo(ft),ht=et.projectionMatrix.elements,Jt=_t.projectionMatrix.elements,ie=ht[14]/(ht[10]-1),P=ht[14]/(ht[10]+1),nt=(ht[9]+1)/ht[5],J=(ht[9]-1)/ht[5],tt=(ht[8]-1)/ht[0],K=(Jt[8]+1)/Jt[0],vt=ie*tt,lt=ie*K,dt=Ct/(-tt+K),qt=dt*-tt;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qt),q.translateZ(dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ht[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ht=ie+dt,w=P+dt,M=vt-qt,B=lt+(Ct-qt),$=nt*P/w*Ht,rt=J*P/w*Ht;q.projectionMatrix.makePerspective(M,B,$,rt,Ht,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let et=q.near,_t=q.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),F.near=x.near=_.near=et,F.far=x.far=_.far=_t,(z!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,k=F.far),F.layers.mask=q.layers.mask|6,_.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;const Ct=q.parent,ht=F.cameras;Tt(F,Ct);for(let Jt=0;Jt<ht.length;Jt++)Tt(ht[Jt],Ct);ht.length===2?Et(F,_,x):F.projectionMatrix.copy(_.projectionMatrix),Wt(q,F,Ct)};function Wt(q,et,_t){_t===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(_t.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ua*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let At=null;function Dt(q,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ct=!1;_t.length!==F.cameras.length&&(F.cameras.length=0,Ct=!0);for(let P=0;P<_t.length;P++){const nt=_t[P];let J=null;if(d!==null)J=d.getViewport(nt);else{const K=u.getViewSubImage(f,nt);J=K.viewport,P===0&&(t.setRenderTargetTextures(y,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(y))}let tt=T[P];tt===void 0&&(tt=new an,tt.layers.enable(P),tt.viewport=new _e,T[P]=tt),tt.matrix.fromArray(nt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(nt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(J.x,J.y,J.width,J.height),P===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ct===!0&&F.cameras.push(tt)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const P=u.getDepthInformation(_t[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<_t.length;P++){const nt=_t[P].camera;if(nt){let J=p[nt];J||(J=new Fu,p[nt]=J);const tt=u.getCameraImage(nt);J.sourceTexture=tt}}}}for(let _t=0;_t<R.length;_t++){const Ct=A[_t],ht=R[_t];Ct!==null&&ht!==void 0&&ht.update(Ct,et,c||a)}At&&At(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const xt=new Zu;xt.setAnimationLoop(Dt),this.setAnimationLoop=function(q){At=q},this.dispose=function(){}}}const Ni=new kn,I_=new de;function U_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),S=b.envMap,y=b.envMapRotation;S&&(m.envMap.value=S,Ni.copy(y),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(Ni)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const y=S.program;n.uniformBlockBinding(b,y)}function c(b,S){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(b,R);const A=t.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function h(b){const S=u();b.__bindingPointIndex=S;const y=i.createBuffer(),R=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const S=s[b.id],y=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,C=y.length;A<C;A++){const L=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,x=L.length;_<x;_++){const T=L[_];if(d(T,A,_,R)===!0){const F=T.__offset,z=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let H=0;H<z.length;H++){const X=z[H],j=v(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+k,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,S,y,R){const A=b.value,C=S+"_"+y;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{const L=R[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(b){const S=b.uniforms;let y=0;const R=16;for(let C=0,L=S.length;C<L;C++){const _=Array.isArray(S[C])?S[C]:[S[C]];for(let x=0,T=_.length;x<T;x++){const F=_[x],z=Array.isArray(F.value)?F.value:[F.value];for(let k=0,H=z.length;k<H;k++){const X=z[k],j=v(X),G=y%R,ft=G%j.boundary,Et=G+ft;y+=ft,Et!==0&&R-Et<j.storage&&(y+=R-Et),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=j.storage}}}const A=y%R;return A>0&&(y+=R-A),b.__size=y,b.__cache={},this}function v(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){const S=b.target;S.removeEventListener("dispose",m);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class tf{constructor(t={}){const{canvas:e=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=dn;let A=0,C=0,L=null,_=-1,x=null;const T=new _e,F=new _e;let z=null;const k=new Zt(0);let H=0,X=e.width,j=e.height,G=1,ft=null,Et=null;const Tt=new _e(0,0,X,j),Wt=new _e(0,0,X,j);let At=!1;const Dt=new sc;let xt=!1,q=!1;const et=new de,_t=new D,Ct=new _e,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function ie(){return L===null?G:1}let P=n;function nt(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gl}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),P===null){const O="webgl2";if(P=nt(O,E),P===null)throw nt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,tt,K,vt,lt,dt,qt,Ht,w,M,B,$,rt,Z,Nt,V,ut,pt,Y,mt,Ot,Lt,yt,$t;function U(){J=new qg(P),J.init(),Lt=new R_(P,J),tt=new zg(P,J,t,Lt),K=new w_(P,J),tt.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),vt=new Zg(P),lt=new d_,dt=new A_(P,J,K,lt,tt,Lt,vt),qt=new Hg(y),Ht=new Xg(y),w=new em(P),yt=new Og(P,w),M=new $g(P,w,vt,yt),B=new Jg(P,M,w,vt),Y=new jg(P,tt,dt),V=new kg(lt),$=new f_(y,qt,Ht,J,tt,yt,V),rt=new U_(y,lt),Z=new m_,Nt=new M_(J),pt=new Fg(y,qt,Ht,K,B,d,l),ut=new E_(y,B,tt),$t=new N_(P,vt,tt,K),mt=new Bg(P,J,vt),Ot=new Yg(P,J,vt),vt.programs=$.programs,y.capabilities=tt,y.extensions=J,y.properties=lt,y.renderLists=Z,y.shadowMap=ut,y.state=K,y.info=vt}U();const at=new D_(y,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(X,j,!1))},this.getSize=function(E){return E.set(X,j)},this.setSize=function(E,O,W=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,j=O,e.width=Math.floor(E*G),e.height=Math.floor(O*G),W===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(X*G,j*G).floor()},this.setDrawingBufferSize=function(E,O,W){X=E,j=O,G=W,e.width=Math.floor(E*W),e.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(Tt)},this.setViewport=function(E,O,W,I){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,O,W,I),K.viewport(T.copy(Tt).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,O,W,I){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,O,W,I),K.scissor(F.copy(Wt).multiplyScalar(G).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(E){K.setScissorTest(At=E)},this.setOpaqueSort=function(E){ft=E},this.setTransparentSort=function(E){Et=E},this.getClearColor=function(E){return E.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,W=!0){let I=0;if(E){let N=!1;if(L!==null){const st=L.texture.format;N=st===Kl||st===Jl||st===jl}if(N){const st=L.texture.type,St=st===Jn||st===Ji||st===Mr||st===Sr||st===$l||st===Yl,Pt=pt.getClearColor(),wt=pt.getClearAlpha(),kt=Pt.r,Xt=Pt.g,zt=Pt.b;St?(g[0]=kt,g[1]=Xt,g[2]=zt,g[3]=wt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=kt,v[1]=Xt,v[2]=zt,v[3]=wt,P.clearBufferiv(P.COLOR,0,v))}else I|=P.COLOR_BUFFER_BIT}O&&(I|=P.DEPTH_BUFFER_BIT),W&&(I|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),pt.dispose(),Z.dispose(),Nt.dispose(),lt.dispose(),qt.dispose(),Ht.dispose(),B.dispose(),yt.dispose(),$t.dispose(),$.dispose(),at.dispose(),at.removeEventListener("sessionstart",Le),at.removeEventListener("sessionend",Ri),un.stop()};function gt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=vt.autoReset,O=ut.enabled,W=ut.autoUpdate,I=ut.needsUpdate,N=ut.type;U(),vt.autoReset=E,ut.enabled=O,ut.autoUpdate=W,ut.needsUpdate=I,ut.type=N}function ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const O=E.target;O.removeEventListener("dispose",Q),It(O)}function It(E){Yt(E),lt.remove(E)}function Yt(E){const O=lt.get(E).programs;O!==void 0&&(O.forEach(function(W){$.releaseProgram(W)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,I,N,st){O===null&&(O=ht);const St=N.isMesh&&N.matrixWorld.determinant()<0,Pt=ss(E,O,W,I,N);K.setMaterial(I,St);let wt=W.index,kt=1;if(I.wireframe===!0){if(wt=M.getWireframeAttribute(W),wt===void 0)return;kt=2}const Xt=W.drawRange,zt=W.attributes.position;let ee=Xt.start*kt,me=(Xt.start+Xt.count)*kt;st!==null&&(ee=Math.max(ee,st.start*kt),me=Math.min(me,(st.start+st.count)*kt)),wt!==null?(ee=Math.max(ee,0),me=Math.min(me,wt.count)):zt!=null&&(ee=Math.max(ee,0),me=Math.min(me,zt.count));const De=me-ee;if(De<0||De===1/0)return;yt.setup(N,I,Pt,W,wt);let be,Me=mt;if(wt!==null&&(be=w.get(wt),Me=Ot,Me.setIndex(be)),N.isMesh)I.wireframe===!0?(K.setLineWidth(I.wireframeLinewidth*ie()),Me.setMode(P.LINES)):Me.setMode(P.TRIANGLES);else if(N.isLine){let Vt=I.linewidth;Vt===void 0&&(Vt=1),K.setLineWidth(Vt*ie()),N.isLineSegments?Me.setMode(P.LINES):N.isLineLoop?Me.setMode(P.LINE_LOOP):Me.setMode(P.LINE_STRIP)}else N.isPoints?Me.setMode(P.POINTS):N.isSprite&&Me.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Me.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Vt=N._multiDrawStarts,Te=N._multiDrawCounts,he=N._multiDrawCount,mn=wt?w.get(wt).bytesPerElement:1,as=lt.get(I).currentProgram.getUniforms();for(let gn=0;gn<he;gn++)as.setValue(P,"_gl_DrawID",gn),Me.render(Vt[gn]/mn,Te[gn])}else if(N.isInstancedMesh)Me.renderInstances(ee,De,N.count);else if(W.isInstancedBufferGeometry){const Vt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Vt);Me.renderInstances(ee,De,Te)}else Me.render(ee,De)};function pe(E,O,W){E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,is(E,O,W),E.side=Mi,E.needsUpdate=!0,is(E,O,W),E.side=yn):is(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),p=Nt.get(W),p.init(O),S.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==W&&E.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const I=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const st=N.material;if(st)if(Array.isArray(st))for(let St=0;St<st.length;St++){const Pt=st[St];pe(Pt,W,N),I.add(Pt)}else pe(st,W,N),I.add(st)}),p=S.pop(),I},this.compileAsync=function(E,O,W=null){const I=this.compile(E,O,W);return new Promise(N=>{function st(){if(I.forEach(function(St){lt.get(St).currentProgram.isReady()&&I.delete(St)}),I.size===0){N(E);return}setTimeout(st,10)}J.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ce=null;function Pe(E){ce&&ce(E)}function Le(){un.stop()}function Ri(){un.start()}const un=new Zu;un.setAnimationLoop(Pe),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(E){ce=E,at.setAnimationLoop(E),E===null?un.stop():un.start()},at.addEventListener("sessionstart",Le),at.addEventListener("sessionend",Ri),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,L),p=Nt.get(E,S.length),p.init(O),S.push(p),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Dt.setFromProjectionMatrix(et,Yn,O.reversedDepth),q=this.localClippingEnabled,xt=V.init(this.clippingPlanes,q),m=Z.get(E,b.length),m.init(),b.push(m),at.enabled===!0&&at.isPresenting===!0){const st=y.xr.getDepthSensingMesh();st!==null&&hi(st,O,-1/0,y.sortObjects)}hi(E,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ft,Et),Jt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Jt&&pt.addToRenderList(m,E),this.info.render.frame++,xt===!0&&V.beginShadows();const W=p.state.shadowsArray;ut.render(W,E,O),xt===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();const I=m.opaque,N=m.transmissive;if(p.setupLights(),O.isArrayCamera){const st=O.cameras;if(N.length>0)for(let St=0,Pt=st.length;St<Pt;St++){const wt=st[St];Zs(I,N,E,wt)}Jt&&pt.render(E);for(let St=0,Pt=st.length;St<Pt;St++){const wt=st[St];ui(m,E,wt,wt.viewport)}}else N.length>0&&Zs(I,N,E,O),Jt&&pt.render(E),ui(m,E,O);L!==null&&C===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(y,E,O),yt.resetDefaultState(),_=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],xt===!0&&V.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function hi(E,O,W,I){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Dt.intersectsSprite(E)){I&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(et);const St=B.update(E),Pt=E.material;Pt.visible&&m.push(E,St,Pt,W,Ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Dt.intersectsObject(E))){const St=B.update(E),Pt=E.material;if(I&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ct.copy(St.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(et)),Array.isArray(Pt)){const wt=St.groups;for(let kt=0,Xt=wt.length;kt<Xt;kt++){const zt=wt[kt],ee=Pt[zt.materialIndex];ee&&ee.visible&&m.push(E,St,ee,W,Ct.z,zt)}}else Pt.visible&&m.push(E,St,Pt,W,Ct.z,null)}}const st=E.children;for(let St=0,Pt=st.length;St<Pt;St++)hi(st[St],O,W,I)}function ui(E,O,W,I){const N=E.opaque,st=E.transmissive,St=E.transparent;p.setupLightsView(W),xt===!0&&V.setGlobalState(y.clippingPlanes,W),I&&K.viewport(T.copy(I)),N.length>0&&ns(N,O,W),st.length>0&&ns(st,O,W),St.length>0&&ns(St,O,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Zs(E,O,W,I){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[I.id]===void 0&&(p.state.transmissionRenderTarget[I.id]=new Si(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Fr:Jn,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const st=p.state.transmissionRenderTarget[I.id],St=I.viewport||T;st.setSize(St.z*y.transmissionResolutionScale,St.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget(),wt=y.getActiveCubeFace(),kt=y.getActiveMipmapLevel();y.setRenderTarget(st),y.getClearColor(k),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&pt.render(W);const Xt=y.toneMapping;y.toneMapping=xi;const zt=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),p.setupLightsView(I),xt===!0&&V.setGlobalState(y.clippingPlanes,I),ns(E,W,I),dt.updateMultisampleRenderTarget(st),dt.updateRenderTargetMipmap(st),J.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let me=0,De=O.length;me<De;me++){const be=O[me],Me=be.object,Vt=be.geometry,Te=be.material,he=be.group;if(Te.side===yn&&Me.layers.test(I.layers)){const mn=Te.side;Te.side=pn,Te.needsUpdate=!0,Hr(Me,W,I,Vt,Te,he),Te.side=mn,Te.needsUpdate=!0,ee=!0}}ee===!0&&(dt.updateMultisampleRenderTarget(st),dt.updateRenderTargetMipmap(st))}y.setRenderTarget(Pt,wt,kt),y.setClearColor(k,H),zt!==void 0&&(I.viewport=zt),y.toneMapping=Xt}function ns(E,O,W){const I=O.isScene===!0?O.overrideMaterial:null;for(let N=0,st=E.length;N<st;N++){const St=E[N],Pt=St.object,wt=St.geometry,kt=St.group;let Xt=St.material;Xt.allowOverride===!0&&I!==null&&(Xt=I),Pt.layers.test(W.layers)&&Hr(Pt,O,W,wt,Xt,kt)}}function Hr(E,O,W,I,N,st){E.onBeforeRender(y,O,W,I,N,st),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(y,O,W,I,E,st),N.transparent===!0&&N.side===yn&&N.forceSinglePass===!1?(N.side=pn,N.needsUpdate=!0,y.renderBufferDirect(W,O,I,N,E,st),N.side=Mi,N.needsUpdate=!0,y.renderBufferDirect(W,O,I,N,E,st),N.side=yn):y.renderBufferDirect(W,O,I,N,E,st),E.onAfterRender(y,O,W,I,N,st)}function is(E,O,W){O.isScene!==!0&&(O=ht);const I=lt.get(E),N=p.state.lights,st=p.state.shadowsArray,St=N.state.version,Pt=$.getParameters(E,N.state,st,O,W),wt=$.getProgramCacheKey(Pt);let kt=I.programs;I.environment=E.isMeshStandardMaterial?O.environment:null,I.fog=O.fog,I.envMap=(E.isMeshStandardMaterial?Ht:qt).get(E.envMap||I.environment),I.envMapRotation=I.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Q),kt=new Map,I.programs=kt);let Xt=kt.get(wt);if(Xt!==void 0){if(I.currentProgram===Xt&&I.lightsStateVersion===St)return Js(E,Pt),Xt}else Pt.uniforms=$.getUniforms(E),E.onBeforeCompile(Pt,y),Xt=$.acquireProgram(Pt,wt),kt.set(wt,Xt),I.uniforms=Pt.uniforms;const zt=I.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=V.uniform),Js(E,Pt),I.needsLights=Qs(E),I.lightsStateVersion=St,I.needsLights&&(zt.ambientLightColor.value=N.state.ambient,zt.lightProbe.value=N.state.probe,zt.directionalLights.value=N.state.directional,zt.directionalLightShadows.value=N.state.directionalShadow,zt.spotLights.value=N.state.spot,zt.spotLightShadows.value=N.state.spotShadow,zt.rectAreaLights.value=N.state.rectArea,zt.ltc_1.value=N.state.rectAreaLTC1,zt.ltc_2.value=N.state.rectAreaLTC2,zt.pointLights.value=N.state.point,zt.pointLightShadows.value=N.state.pointShadow,zt.hemisphereLights.value=N.state.hemi,zt.directionalShadowMap.value=N.state.directionalShadowMap,zt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,zt.spotShadowMap.value=N.state.spotShadowMap,zt.spotLightMatrix.value=N.state.spotLightMatrix,zt.spotLightMap.value=N.state.spotLightMap,zt.pointShadowMap.value=N.state.pointShadowMap,zt.pointShadowMatrix.value=N.state.pointShadowMatrix),I.currentProgram=Xt,I.uniformsList=null,Xt}function js(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Ea.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Js(E,O){const W=lt.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function ss(E,O,W,I,N){O.isScene!==!0&&(O=ht),dt.resetTextureUnits();const st=O.fog,St=I.isMeshStandardMaterial?O.environment:null,Pt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:zs,wt=(I.isMeshStandardMaterial?Ht:qt).get(I.envMap||St),kt=I.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),zt=!!W.morphAttributes.position,ee=!!W.morphAttributes.normal,me=!!W.morphAttributes.color;let De=xi;I.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(De=y.toneMapping);const be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=be!==void 0?be.length:0,Vt=lt.get(I),Te=p.state.lights;if(xt===!0&&(q===!0||E!==x)){const nn=E===x&&I.id===_;V.setState(I,E,nn)}let he=!1;I.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Te.state.version||Vt.outputColorSpace!==Pt||N.isBatchedMesh&&Vt.batching===!1||!N.isBatchedMesh&&Vt.batching===!0||N.isBatchedMesh&&Vt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Vt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Vt.instancing===!1||!N.isInstancedMesh&&Vt.instancing===!0||N.isSkinnedMesh&&Vt.skinning===!1||!N.isSkinnedMesh&&Vt.skinning===!0||N.isInstancedMesh&&Vt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Vt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Vt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Vt.instancingMorph===!1&&N.morphTexture!==null||Vt.envMap!==wt||I.fog===!0&&Vt.fog!==st||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==V.numPlanes||Vt.numIntersection!==V.numIntersection)||Vt.vertexAlphas!==kt||Vt.vertexTangents!==Xt||Vt.morphTargets!==zt||Vt.morphNormals!==ee||Vt.morphColors!==me||Vt.toneMapping!==De||Vt.morphTargetsCount!==Me)&&(he=!0):(he=!0,Vt.__version=I.version);let mn=Vt.currentProgram;he===!0&&(mn=is(I,O,N));let as=!1,gn=!1,tr=!1;const we=mn.getUniforms(),wn=Vt.uniforms;if(K.useProgram(mn.program)&&(as=!0,gn=!0,tr=!0),I.id!==_&&(_=I.id,gn=!0),as||x!==E){K.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),we.setValue(P,"projectionMatrix",E.projectionMatrix),we.setValue(P,"viewMatrix",E.matrixWorldInverse);const fn=we.map.cameraPosition;fn!==void 0&&fn.setValue(P,_t.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&we.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,gn=!0,tr=!0)}if(N.isSkinnedMesh){we.setOptional(P,N,"bindMatrix"),we.setOptional(P,N,"bindMatrixInverse");const nn=N.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),we.setValue(P,"boneTexture",nn.boneTexture,dt))}N.isBatchedMesh&&(we.setOptional(P,N,"batchingTexture"),we.setValue(P,"batchingTexture",N._matricesTexture,dt),we.setOptional(P,N,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",N._indirectTexture,dt),we.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",N._colorsTexture,dt));const An=W.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&Y.update(N,W,mn),(gn||Vt.receiveShadow!==N.receiveShadow)&&(Vt.receiveShadow=N.receiveShadow,we.setValue(P,"receiveShadow",N.receiveShadow)),I.isMeshGouraudMaterial&&I.envMap!==null&&(wn.envMap.value=wt,wn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),I.isMeshStandardMaterial&&I.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),gn&&(we.setValue(P,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&Ks(wn,tr),st&&I.fog===!0&&rt.refreshFogUniforms(wn,st),rt.refreshMaterialUniforms(wn,I,G,j,p.state.transmissionRenderTarget[E.id]),Ea.upload(P,js(Vt),wn,dt)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Ea.upload(P,js(Vt),wn,dt),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&we.setValue(P,"center",N.center),we.setValue(P,"modelViewMatrix",N.modelViewMatrix),we.setValue(P,"normalMatrix",N.normalMatrix),we.setValue(P,"modelMatrix",N.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const nn=I.uniformsGroups;for(let fn=0,Ja=nn.length;fn<Ja;fn++){const Ci=nn[fn];$t.update(Ci,mn),$t.bind(Ci,mn)}}return mn}function Ks(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Qs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,O,W){const I=lt.get(E);I.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=O,lt.get(E.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:W,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const W=lt.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const rs=P.createFramebuffer();this.setRenderTarget=function(E,O=0,W=0){L=E,A=O,C=W;let I=!0,N=null,st=!1,St=!1;if(E){const wt=lt.get(E);if(wt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(P.FRAMEBUFFER,null),I=!1;else if(wt.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(wt.__hasExternalTextures)dt.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const zt=E.depthTexture;if(wt.__boundDepthTexture!==zt){if(zt!==null&&lt.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}const kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(St=!0);const Xt=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?N=Xt[O][W]:N=Xt[O],st=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?N=lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?N=Xt[W]:N=Xt,T.copy(E.viewport),F.copy(E.scissor),z=E.scissorTest}else T.copy(Tt).multiplyScalar(G).floor(),F.copy(Wt).multiplyScalar(G).floor(),z=At;if(W!==0&&(N=rs),K.bindFramebuffer(P.FRAMEBUFFER,N)&&I&&K.drawBuffers(E,N),K.viewport(T),K.scissor(F),K.setScissorTest(z),st){const wt=lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,W)}else if(St){const wt=O;for(let kt=0;kt<E.textures.length;kt++){const Xt=lt.get(E.textures[kt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+kt,Xt.__webglTexture,W,wt)}}else if(E!==null&&W!==0){const wt=lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wt.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(E,O,W,I,N,st,St,Pt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt){K.bindFramebuffer(P.FRAMEBUFFER,wt);try{const kt=E.textures[Pt],Xt=kt.format,zt=kt.type;if(!tt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-I&&W>=0&&W<=E.height-N&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt),P.readPixels(O,W,I,N,Lt.convert(Xt),Lt.convert(zt),st))}finally{const kt=L!==null?lt.get(L).__webglFramebuffer:null;K.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,I,N,st,St,Pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt)if(O>=0&&O<=E.width-I&&W>=0&&W<=E.height-N){K.bindFramebuffer(P.FRAMEBUFFER,wt);const kt=E.textures[Pt],Xt=kt.format,zt=kt.type;if(!tt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt),P.readPixels(O,W,I,N,Lt.convert(Xt),Lt.convert(zt),0);const me=L!==null?lt.get(L).__webglFramebuffer:null;K.bindFramebuffer(P.FRAMEBUFFER,me);const De=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ud(P,De,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(ee),P.deleteSync(De),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,W=0){const I=Math.pow(2,-W),N=Math.floor(E.image.width*I),st=Math.floor(E.image.height*I),St=O!==null?O.x:0,Pt=O!==null?O.y:0;dt.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,St,Pt,N,st),K.unbindTexture()};const Za=P.createFramebuffer(),ja=P.createFramebuffer();this.copyTextureToTexture=function(E,O,W=null,I=null,N=0,st=null){st===null&&(N!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=N,N=0):st=0);let St,Pt,wt,kt,Xt,zt,ee,me,De;const be=E.isCompressedTexture?E.mipmaps[st]:E.image;if(W!==null)St=W.max.x-W.min.x,Pt=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,kt=W.min.x,Xt=W.min.y,zt=W.isBox3?W.min.z:0;else{const An=Math.pow(2,-N);St=Math.floor(be.width*An),Pt=Math.floor(be.height*An),E.isDataArrayTexture?wt=be.depth:E.isData3DTexture?wt=Math.floor(be.depth*An):wt=1,kt=0,Xt=0,zt=0}I!==null?(ee=I.x,me=I.y,De=I.z):(ee=0,me=0,De=0);const Me=Lt.convert(O.format),Vt=Lt.convert(O.type);let Te;O.isData3DTexture?(dt.setTexture3D(O,0),Te=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(dt.setTexture2DArray(O,0),Te=P.TEXTURE_2D_ARRAY):(dt.setTexture2D(O,0),Te=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const he=P.getParameter(P.UNPACK_ROW_LENGTH),mn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),as=P.getParameter(P.UNPACK_SKIP_PIXELS),gn=P.getParameter(P.UNPACK_SKIP_ROWS),tr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,zt);const we=E.isDataArrayTexture||E.isData3DTexture,wn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const An=lt.get(E),nn=lt.get(O),fn=lt.get(An.__renderTarget),Ja=lt.get(nn.__renderTarget);K.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),K.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ja.__webglFramebuffer);for(let Ci=0;Ci<wt;Ci++)we&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,N,zt+Ci),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(O).__webglTexture,st,De+Ci)),P.blitFramebuffer(kt,Xt,St,Pt,ee,me,St,Pt,P.DEPTH_BUFFER_BIT,P.NEAREST);K.bindFramebuffer(P.READ_FRAMEBUFFER,null),K.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||lt.has(E)){const An=lt.get(E),nn=lt.get(O);K.bindFramebuffer(P.READ_FRAMEBUFFER,Za),K.bindFramebuffer(P.DRAW_FRAMEBUFFER,ja);for(let fn=0;fn<wt;fn++)we?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,An.__webglTexture,N,zt+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,An.__webglTexture,N),wn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,st,De+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,st),N!==0?P.blitFramebuffer(kt,Xt,St,Pt,ee,me,St,Pt,P.COLOR_BUFFER_BIT,P.NEAREST):wn?P.copyTexSubImage3D(Te,st,ee,me,De+fn,kt,Xt,St,Pt):P.copyTexSubImage2D(Te,st,ee,me,kt,Xt,St,Pt);K.bindFramebuffer(P.READ_FRAMEBUFFER,null),K.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else wn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Te,st,ee,me,De,St,Pt,wt,Me,Vt,be.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Te,st,ee,me,De,St,Pt,wt,Me,be.data):P.texSubImage3D(Te,st,ee,me,De,St,Pt,wt,Me,Vt,be):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,ee,me,St,Pt,Me,Vt,be.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,ee,me,be.width,be.height,Me,be.data):P.texSubImage2D(P.TEXTURE_2D,st,ee,me,St,Pt,Me,Vt,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,he),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,as),P.pixelStorei(P.UNPACK_SKIP_ROWS,gn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,tr),st===0&&O.generateMipmaps&&P.generateMipmap(Te),K.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),K.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,K.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const fr=new D;function Cn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fr.copy(t),fr[n]=0,fr.normalize();const c=.5*a/(a+o),h=1-fr.angleTo(i)/l;return Math.sign(fr[e])===1?h*c:o/(a+o)+c+c*(1-h)}class yc extends ts{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new D,m=.5/a;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[b+0]=Cn(v,c,"z","y",r,n),d[b+1]=1-Cn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[b+0]=1-Cn(v,c,"z","y",r,n),d[b+1]=1-Cn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[b+0]=1-Cn(v,c,"x","z",r,t),d[b+1]=Cn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[b+0]=1-Cn(v,c,"x","z",r,t),d[b+1]=1-Cn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[b+0]=1-Cn(v,c,"x","y",r,t),d[b+1]=1-Cn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[b+0]=Cn(v,c,"x","y",r,t),d[b+1]=1-Cn(v,c,"y","x",r,e);break}}static fromJSON(t){return new yc(t.width,t.height,t.depth,t.segments,t.radius)}}function F_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ne;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Xh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const g=Xh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Xh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new en(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const oe=Math.PI,Ye=2*oe,Qe=(...i)=>new D(...i),qe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));function Kn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function es(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new pp(n);return s.colorSpace=dn,s}function Bo(i){const t=Kn(183),e=es(512,512,(n,s,r)=>{if(n.fillStyle="#fafafa",n.fillRect(0,0,s,r),i==="wood")for(let a=0;a<8;a++)n.fillStyle=["#ffaa68","#db885c","#ffbe81"][a%3],n.fillRect(0,a*64,s,61),n.fillStyle="#481900",n.fillRect(0,a*64+61,s,3);for(let a=0;a<4200;a++){const o=t()*s,l=t()*r;n.fillStyle="rgba(35,20,10,"+t()*(i==="wood"?.28:.09)+")",n.fillRect(o,l,t()*(i==="steel"?5:85),t()*1.8)}if(i==="steel")for(let a=0;a<512;a+=128){n.fillStyle="#786e5a",n.fillRect(a,0,1,512),n.fillStyle="#ffffff",n.fillRect(a+1,0,2,512);for(let o=14;o<512;o+=30)n.fillStyle="#9e9585",n.beginPath(),n.arc(a+7,o,2.1,0,Ye),n.fill(),n.fillStyle="#fff",n.fillRect(a+6,o-2,2,2)}});return e.wrapS=e.wrapT=yr,e}const O_={steel:Bo("steel"),brass:Bo("brass"),wood:Bo("wood")},Us=new Map,zo=new Map;function Cr(i,t){return zo.has(i)||zo.set(i,t()),zo.get(i)}function ae(i,t=.24,e=.36,n){let s=[i,t,e,n].join();return Us.has(s)||Us.set(s,new mc({color:i,metalness:t,roughness:e,map:O_[n]||null})),Us.get(s)}function Tn(i){return Us.has(i)||Us.set(i,new Hn({color:i,toneMapped:!1})),Us.get(i)}const Mc=ae(16756224,.18,.24,"steel"),Ae=ae(16759350,.58,.28,"brass"),Ut=ae(1319737,.54,.32),Ln=ae(530214,.06,.58),ne=ae(7048353,.68,.28,"brass"),In=ae(13033453,.62,.25),on=ae(15201786),Bn=ae(16726050,.3,.3),On=ae(9848098,.06,.7,"wood");Mc.emissive.set(16081920);Mc.emissiveIntensity=.31;function Ft(i,t=0,e=0,n=0){const s=new Rs;return i?.add(s),s.position.set(t,e,n),s}function Be(i,t,e,n=0,s=0,r=0){const a=new Sn(t,e?.isMaterial?e:ae(e));return i.add(a),a.position.set(n,s,r),a}function Se(i,t,e,n,s,r,a=r,o=r,l=24){const c=Be(i,Cr("s"+l,()=>new fc(1,l,Math.ceil(l*.66))),t,e,n,s);return c.scale.set(r,a,o),c}function Mt(i,t,e,n,s,r,a,o,l=0){if(l)return Be(i,Cr([r,a,o,l].join(),()=>new yc(r,a,o,2,l)),t,e,n,s);const c=Be(i,Cr("b",()=>new ts),t,e,n,s);return c.scale.set(r,a,o),c}function it(i,t,e,n,s,r,a,o="y",l=r,c=24){const h=l/r,u=Be(i,Cr("c"+c+","+h,()=>new Br(h,1,1,c)),t,e,n,s);return u.scale.set(r,a,r),o==="x"&&(u.rotation.z=-oe/2),o==="z"&&(u.rotation.x=oe/2),u}function jt(i,t,e,n,s,r,a,o="z",l=Ye){const c=Be(i,Cr("t"+[a/r,l].join(),()=>new dc(1,a/r,8,48,l)),t,e,n,s);return c.scale.setScalar(r),o==="x"&&(c.rotation.y=oe/2),o==="y"&&(c.rotation.x=-oe/2),c}function Kt(i,t,e,n,s,r=10){const a=Qe(...e),o=Qe(...n),l=a.clone().lerp(o,.5),c=it(i,t,...l,s,a.distanceTo(o),"y",s,r);return c.quaternion.setFromUnitVectors(Qe(0,1,0),o.sub(a).normalize()),c}function Ol(i,t,e,n){return Be(i,new pc(new Ou(e.map(s=>Qe(...s))),e.length*5,n,8),t)}function $e(i,t,e,n,s=0,r=.02){const a=new Gu(e.map(l=>new ot(...l))),o=new cc(a,{depth:n,bevelSegments:2,bevelSize:r,bevelThickness:r});return Be(i,o,t,0,0,s-n/2)}function Ze(i){const t=new Map;i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh||n.material.transparent)return;const s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.applyMatrix4(new de().multiplyMatrices(e,n.matrixWorld)),t.has(n.material)||t.set(n.material,[]),t.get(n.material).push([s,n])});for(const[n,s]of t){if(s.length<2)continue;const r=F_(s.map(a=>a[0]));if(r){for(const[a,o]of s)a.dispose(),o.removeFromParent();r.userData.sector=!0,Be(i,r,n)}}return i}const Sc=es(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);for(const[e,n]of[[0,1],[.14,.74],[.35,.34],[.64,.085],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});function xe(i,t,e,n,s,r,a=.8,o=r,l=Sc){const c=new ic({map:l,color:t,opacity:a,transparent:!0,blending:ji,depthWrite:!1,toneMapped:!1,fog:!1}),h=new Nu(c);return i.add(h),h.position.set(e,n,s),h.scale.set(r,o,1),h}const ef=es(128,128,i=>{i.fillStyle="white",i.beginPath(),i.moveTo(64,0);for(let t=0;t<4;t++)i.quadraticCurveTo(68,60,128,64),i.translate(64,64),i.rotate(oe/2),i.translate(-64,-64);i.fill()});function bc(i,t,e,n,s,r,a,o="#ffffff"){const l=es(512,128,h=>{h.fillStyle=o,h.textAlign="center",h.font="900 112px Arial",h.fillText(t,256,105,500)}),c=new Hn({map:l,transparent:!0,toneMapped:!1,depthWrite:!1});return Be(i,new wi(r,a),c,e,n,s)}function nf(){const i=es(512,256,(t,e,n)=>{let s=t.createLinearGradient(0,0,0,n);["#ddfbff","#90deff","#448dbd","#103057","#03223c","#46a7ab"].forEach((r,a)=>s.addColorStop(a/5,r)),t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="white";for(const[r,a,o,l]of[[66,37,145,35],[240,28,66,59],[320,50,87,8],[460,98,15,55],[35,170,125,6]])t.fillRect(r,a,o,l)});return i.mapping=La,i}const Ta=Tn(7929855),B_=Tn(16776930),za=Tn(16737291),qh=new En({uniforms:{clock:{value:0}},vertexShader:`varying vec3 N; varying vec3 E;
  void main(){N=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);E=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform float clock; varying vec3 N; varying vec3 E;
  void main(){
    vec3 n=normalize(N);n.y+=.025*sin(clock*2.+6.*n.x)*(.5+n.y);float fres=1.-abs(dot(n,normalize(E)));
    vec3 c=mix(vec3(.005,.056,.135),vec3(.0,.68,.91),pow(abs(n.y-.13),1.6));
    c+=vec3(.0,.59,.7)*pow(fres,1.7);
    c+=vec3(.04,.32,.51)*smoothstep(.21,.58,n.y);
    c+=vec3(.0,.13,.22)*smoothstep(.46,.5,n.y+.06*sin(7.*n.x));
    c+=vec3(.42,.89,.99)*smoothstep(.955,.99,dot(n,normalize(vec3(-.4,.84,.68))));
    c+=vec3(.28,.55,.72)*smoothstep(.93,.985,dot(n,normalize(vec3(.8,.8,.57))));
    c+=vec3(.69,.92,1.)*smoothstep(.977,.997,dot(n,normalize(vec3(.02,.63,.95))));
    c+=vec3(.09,.94,1.)*pow(max(0.,-n.y),6.);
    gl_FragColor=vec4(c,1.);
  }`});function z_(){return new En({transparent:!0,blending:ji,depthWrite:!1,side:yn,uniforms:{power:{value:1}},vertexShader:`varying vec2 v;varying float edge;
    void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);edge=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 v;varying float edge;uniform float power;
    void main(){gl_FragColor=vec4(mix(vec3(1.,.99,.65),vec3(.65,.99,1.),v.y),power*.18*pow(1.-v.y,2.)*smoothstep(0.,.52,edge));}`})}const k_=[Mc,ae(16742432,.28,.24,"steel"),ae(9418443,.55,.26,"steel"),ae(2638953,.33,.3,"steel"),ae(1579561,.49,.34,"steel"),ae(14744319,.29,.27,"steel"),ae(4340333,.53,.25,"steel")],H_=[ae(16759810,.26,.26),ae(16764202),In,ae(16737844),Ae,ae(447730),ae(12675839)],V_=[7929855,8519679,4566271,16748568,16772998,589810,15434239];function wa(i=!1,t=0){const e=Ft(),n=Ft(e),s=Ft(e,-2.83,0,0),r=Ft(e,.14,-1.12,0),a=z_(),o=H_[t],l=k_[t],c=V_[t],h=Tn(c),u=[],f=[],d=[],g=[];function v(_,x,T,F){const z=Ft(e,x,T,F);return u.push({part:z,side:_,x,y:T,z:F}),z}const m=[[-2.63,.29],[-2.49,.47],[-2.1,.77],[-1.6,1.05],[-1.22,1.17],[-.95,1.21],[.07,1.23],[.8,1.21],[1.15,1.16],[1.57,.99],[1.86,.68],[1.96,0]],p=new uc(m.map(([_,x])=>new ot(x,_)),48);Be(n,p,l).rotation.z=-oe/2;for(const[_,x,T,F]of[[-2.45,.55,.28,Ut],[-1.57,1.055,.18,Ut],[-1.39,1.115,.07,on],[-1.28,1.145,.04,Ln],[-.95,1.222,.023,Ae],[.66,1.22,.025,Ae],[1.01,1.197,.06,o]])it(n,F,_,0,0,x,T,"x",x+T*(_<-1.2?.54:0),48);it(n,ne,-2.68,0,0,.18,.46,"x"),it(s,Ae,-.08,0,0,.17,.42,"x",.23);for(let _=0;_<5;_++){const x=Ft(s);x.rotation.x=Ye*_/5;const T=Se(x,Ae,0,.57,.1,.065,.51,.18,14);T.rotation.y=.56,T.rotation.x=.24}jt(n,Ut,-2.84,0,0,1.05,.093,"x"),jt(n,o,-2.91,0,0,1.05,.045,"x"),$e(n,o,[[-2.39,.37],[-2.59,1.36],[-2.16,1.36],[-1.47,.8]],.17,0,.055),$e(n,Ut,[[-2.59,1.38],[-2.16,1.38],[-2.25,1.5],[-2.57,1.5]],.19),$e(n,Ut,[[-2.44,-.37],[-2.53,-1.02],[-2.19,-1.02],[-1.56,-.75]],.17),it(n,Ut,1.51,0,0,1.085,.38,"x",1.04,48),jt(n,ne,1.66,0,0,1.005,.11,"x"),it(n,ne,1.735,0,0,1.043,.13,"x",1.02,48),jt(n,Ln,1.794,0,0,.902,.066,"x"),jt(n,h,1.812,0,0,.861,.026,"x"),Se(n,qh,1.71,0,0,.81,.872,.872,48);for(let _=0;_<18;_++){const x=_*Ye/18;it(n,_%3===0?In:Ut,1.815,.976*Math.sin(x),.976*Math.cos(x),.048,.046,"x",.046,6)}for(const _ of[-1,1]){Ol(n,ne,[[-1.43,-.63,_*.67],[-1.22,-1.27,_*.72],[.87,-1.31,_*.72],[1.34,-1.14,_*.68],[1.5,-.77,_*.61]],.072),Mt(n,Ln,-.14,-1.35,_*.72,2.66,.16,.23,.065),Mt(n,Ut,-1.99,-.04,_*.98,1.11,.12,1.1,.06).rotation.y=-_*.33,Mt(n,o,-2.08,-.015,_*1.32,.86,.16,.51,.07).rotation.y=-_*.33;for(let T=0;T<5;T++)Mt(n,Ut,-1.16+T*.135,.05,_*(1.197+T*.013),.072,.54,.07,.034).rotation.z=-.16;for(const T of[-.51,.5])for(let F=0;F<10;F++)Se(n,Ae,-.9+F*.24,Math.sin(T)*1.205,_*Math.cos(T)*1.215,.035,.035,.035,8);const x=Ft(n,1.19,-.65,_*.95);if(x.rotation.z=-.23,it(x,Ut,0,0,0,.277,1.08,"x",.265),it(x,o,-.04,0,0,.291,.69,"x"),it(x,In,.48,0,0,.267,.18,"x"),it(x,B_,.582,0,0,.217,.053,"x"),!i){xe(x,16774308,.7,0,0,1.14,.8);const T=Be(x,new Br(1.37,.19,7,32,1,!0),a,4.1,0,0);T.rotation.z=-oe/2,T.renderOrder=2}Mt(n,Ut,-.06,.85,_*.91,1.2,.15,.19,.064),Mt(n,h,.03,.87,_*.982,.72,.067,.09,.03),it(n,Ut,.79,0,_*1.154,.155,.143,"z"),it(n,h,.79,0,_*1.233,.095,.02,"z")}bc(n,"A–0"+(t||7),.057,.053,1.242,1.17,.34,t>2?"#ffffff":"#142437"),Mt(n,Ut,-.18,1.19,0,1.46,.28,.95,.14),Mt(n,o,-.19,1.35,0,1.23,.36,.8,.14),it(n,Ut,-.39,1.53,0,.34,.1),it(n,ne,-.39,1.73,0,.135,.38),Ol(n,o,[[-.39,1.78,0],[-.39,2.01,0],[-.31,2.12,0],[.07,2.12,0]],.153),it(n,Ut,.11,2.12,0,.185,.19,"x"),it(n,h,.21,2.12,0,.131,.03,"x"),it(n,Ln,-.97,1.39,0,.081,.48),it(n,ne,-.97,1.85,0,.03,.76),Se(n,za,-.97,2.23,0,.065),it(n,ne,.225,1.56,.02,.166,.12),Se(n,za,.225,1.65,.02,.133,.15,.133);const b=xe(n,16736256,.225,1.72,.1,.76);it(r,Ut,0,-.13,0,.38,.33),it(r,ne,0,-.4,0,.15,.49),it(r,Ut,0,-.6,0,.235,.24,"z"),it(r,Ae,0,-.6,.132,.148,.04,"z");const S=Ft(r,0,-.33,0);for(const _ of[-1,1])it(S,ne,_*.177,0,0,.047,.47),it(S,o,_*.177,.1,0,.069,.27),it(r,Ut,_*.177,-.56,0,.073,.24,"z");const y=Be(e,new ac(.97,24),new Hn({color:16761420,opacity:0,transparent:!0,side:yn,depthWrite:!1}),-2.82);y.rotation.y=Math.PI/2;const R=Ft(e);if(!i){for(const _ of[-1,1]){const x=Ft(R,0,.15,_*1.225);for(let T=0;T<3;T++)Mt(x,Tn(16768353),-.23+T*.21,-.34,0,.09,.19,.055).rotation.z=-.54;xe(x,16767841,0,-.34,_*.06,.86,.58,.34)}Ze(R),R.visible=!1;for(let _=0;_<3;_++){const x=Ft(e,-1.31+.46*_,.69,.9);Mt(x,Ut,0,0,0,.44,.45,.36,.052),Mt(x,_===1?Ae:o,0,.04,.19,.36,.3,.05,.025);for(const T of[-1,1])Mt(x,ne,.11*T,.015,.01,.039,.46,.46);Mt(x,h,0,.09,.23,.106,.07,.028),x.visible=!1,g.push(Ze(x))}if(t){for(const x of[-1,1]){const T=v(x,-1.51,.04,x*1.25),F=t>=3?.51:.36;it(T,Ut,0,0,0,F,1.59,"x",F*.8),it(T,o,.02,0,0,F*1.04,1.02,"x",F*.91),it(T,l,.67,0,0,F*.89,.67,"x",F*.44),it(T,ne,-.79,0,0,F*1.05,.23,"x"),it(T,Ln,-.913,0,0,F*.86,.025,"x"),jt(T,h,-.921,0,0,F*.88,.035,"x"),Mt(T,h,.06,0,x*F,.73,.065,.06);const z=Ft(null,-.98);for(let k=0;k<5;k++){const H=Ft(z);H.rotation.x=k*Ye/5,Se(H,Ae,0,F*.42,0,.041,F*.39,.074,8).rotation.y=.32}if(Ze(z),f.push(z),d.push(xe(T,c,-1.11,0,0,1.36,.64,.98)),t>=2&&($e(T,l,[[-1.03,.33],[-1.41,.85],[.12,.85],[.97,.48],[1,.11]],.106,.021*x,.064),Kt(T,o,[-1.41,.85,.062*x],[.12,.85,.062*x],.062),Mt(T,h,-.5,.66,x*.17,1.04,.08,.06)),t>=3&&(it(T,ne,-.33,0,0,F*1.073,.16,"x"),Kt(T,ne,[1.69,.57,-.25*x],[2.54,.61,-.51*x],.12),it(T,l,2.136,.56,-.33*x,.17,1.08,"x"),it(T,h,2.69,.56,-.33*x,.135,.085,"x")),t>=4){for(let k=0;k<4;k++)Mt(T,o,1.41+k*.2,.1,-.004,.096,.59,.11,.039).rotation.z=-.32;Kt(T,h,[1.32,-.33,.05*x],[2.12,-.33,.05*x],.036),Kt(T,o,[1.21,-.38,.02*x],[2.29,-.38,.02*x],.051)}if(t>=5){$e(T,Ut,[[-.25,-.48],[-1.6,-1.01],[-.89,-.14],[.53,.04]],.16,0,.039),Kt(T,h,[-.24,-.51,.07*x],[-1.62,-1.03,.07*x],.047);for(let k=0;k<3;k++)jt(T,k===1?h:ne,-1.11-k*.23,0,0,F*(1.07-.14*k),.055,"x")}if(t===6){const k=Ft(T,-1.54,.58,.07*x);k.rotation.z=-.18,$e(k,l,[[-.25,.3],[-.8,1.26],[.46,.49],[.94,.13]],.11,0),Kt(k,h,[-.78,1.26,.07*x],[.38,.48,.07*x],.057),Se(k,h,-.24,.54,.13*x,.154),xe(k,11226879,-.24,.54,.17*x,.83,.85)}Ze(T),T.add(z)}const _=v(0,-.93,1.05,0);if(it(_,Ut,0,.1,0,.32,.36),it(_,o,0,.29,0,.28,.09),t>=2&&jt(_,h,0,.37,0,.264,.034,"y"),t>=4){for(let x=0;x<4;x++)it(_,x%2===0?ne:h,0,.37+x*.123,0,.19,.1);Se(_,h,0,.86,0,.137)}Ze(_)}}const A=Ft(e,.61,.36,1.171);for(let _=0;_<8;_++)Kt(A,Ln,[_*.032,-_*.019,0],[.07*_-.17,.23-_*.033,-.046],.012,5);A.visible=!1,Ze(A),Ze(n),Ze(s),Ze(S);function C(_){for(const{part:x,side:T,x:F,y:z,z:k}of u){const H=1-Math.max(0,Math.min(1,_*(T?1.57:1.38)-(T<0?.2:T===0?.38:0)));x.position.set(F-H*.92,z+H*H*(T?.33:1.66),k+T*H*H*2.4),x.rotation.y=T*H*.51}s.position.x=-2.83-1.57*(1-_)**2,r.position.y=-1.12-.82*(1-_)}function L(_,x,T,F,z,k,H,X){qh.uniforms.clock.value=_;const j=x*(6+T*2.44);s.rotation.x+=j,f.forEach(G=>G.rotation.x-=j*1.4);for(const G of d)G.scale.x=1.1+T*.074,G.material.opacity=.52+.4*Math.min(T/9,1);y.material.opacity=Math.min(.22,T*.02),R.visible=X,g.forEach((G,ft)=>G.visible=k>ft/3),b.scale.setScalar(z<.22?1.68+.66*Math.sin(_*11):.76),A.visible=H>.83,S.scale.y=1+F*.58,r.rotation.z=.25*Math.sin(_*5.7)*F*(1-F)}return{root:e,prop:s,winch:r,beamMat:a,setAssembly:C,animate:L}}function G_(){const i=Ft();jt(i,ne,0,.36,0,.134,.048),it(i,Ut,0,.175,0,.16,.19),it(i,Bn,0,.015,0,.44,.24,"y",.33),it(i,Ut,0,-.137,0,.48,.106),it(i,In,0,-.2,0,.477,.079),it(i,Ta,0,-.253,0,.431,.041);for(let t=0;t<12;t++){const e=Ft(i);e.rotation.y=Ye*t/12,Mt(e,Ln,0,0,.393,.108,.215,.02).rotation.set(.41,0,-.28)}return Ze(i)}function sf(i=[]){const t=Ft(),e=ae(1192793,.23),n=ae(16747018),s=ae(1459304);$e(t,Bn,[[-5.25,.46],[5.33,.48],[4.19,-.85],[-4.71,-.85]],1.91),$e(t,e,[[-5.36,.99],[2,.99],[2.46,1.41],[5.94,1.64],[5.13,.19],[-5.24,.19]],2),$e(t,on,[[-5.37,1],[2,1],[2.46,1.42],[5.95,1.65],[5.89,1.49],[2.48,1.28],[2,.9],[-5.36,.9]],2.04);for(let r=0;r<9;r++)it(t,Ln,1.82+r*.365,.76,1.03,.094,.04,"z");for(let r=0;r<5;r++)jt(t,Ln,-4.8+r*1.21,.76,1.07,.236,.099),Kt(t,ne,[-4.8+r*1.21,1,1],[-4.8+r*1.21,1.32,1],.026);Mt(t,on,1.44,1.74,0,3.26,1.44,1.81,.08),Mt(t,n,1.44,1.46,0,3.29,.25,1.84),Mt(t,e,1.66,2.42,0,3.51,.17,2),Mt(t,on,1.84,2.85,0,2.91,.8,1.74,.075),Mt(t,Bn,1.84,3.26,0,3.2,.135,1.95);for(let r=0;r<6;r++)Mt(t,s,.65+r*.475,2.87,.878,.366,.48,.042),Mt(t,s,.22+r*.456,1.99,.92,.294,.32,.06);for(let r=0;r<3;r++)Mt(t,s,3.304,2.87,.56-r*.56,.05,.47,.43);it(t,e,.8,3.65,0,.29,.7),it(t,Bn,.8,3.64,0,.3,.28),it(t,ne,2.12,3.95,0,.05,1.51),Kt(t,Ut,[1.49,4.15,0],[2.72,4.15,0],.041),Se(t,za,2.12,4.72,0,.084),$e(t,Bn,[[2.1,4.57],[1.36,4.68],[1.41,4.36],[2.1,4.27]],.012);for(const r of[-.82,.82]){Mt(t,n,-2.25,1.95,r,.45,1.95,.36),Kt(t,n,[-1.74,1,r],[-2.25,2.42,r],.116),Kt(t,n,[-2.3,2.53,r],[-5.84,4.35,r],.15),Kt(t,n,[-2.25,3.18,r],[-5.84,4.35,r],.093),Kt(t,Ut,[-1.29,1.1,r],[-2.25,3.2,r],.033);for(let a=0;a<7;a++)Kt(t,n,[-2.25-a*.46,2.54+a*.23,r],[-2.7-a*.46,3.32+a*.15,r],.049);for(let a=0;a<11;a++)Kt(t,on,[-5.22+a*.49,1,r],[-5.22+a*.49,1.4,r],.025);Kt(t,on,[-5.22,1.4,r],[-.32,1.4,r],.027),Kt(t,Ut,[-5.84,4.35,r],[-5.84,2.42,r],.036)}it(t,Ut,-5.84,4.35,0,.17,1.99,"z"),Mt(t,n,-5.84,2.38,0,.39,.45,1.85),jt(t,Ut,-5.84,1.98,0,.18,.044);for(let r=0;r<2;r++)Mt(t,r?Bn:n,-3.53,1.31+r*.57,0,1.61,.55,1.34);bc(t,"ASTRA",3.96,1.135,1.045,1.77,.345),Ze(t);for(let r=0;r<7;r++)i[r]&&t.add(rf(r));return t.rotation.y=-.23,t}const ko=[];function rf(i){if(ko[i])return ko[i].clone();const t=Ft(),e=ae(16747538),n=ae(554665,.58,.21);if(i===0){const s=Ft(t,3.84,1.56,.14);it(s,on,0,.44,0,.68,.92,"y",.61),it(s,Ut,0,.83,0,.67,.14),Se(s,n,0,.9,0,.59,.74,.59);for(let r=0;r<6;r++){const a=Ft(s);a.rotation.y=r*oe/3,Kt(a,In,[0,.86,.62],[0,1.58,.17],.043)}jt(s,Ta,0,1.16,0,.567,.038,"y"),xe(s,2293759,0,1.28,.57,1.26,.6)}if(i===1){const s=Ft(t,-4.36,1.05,.72);Mt(s,Ut,0,.47,0,1.58,.97,1.39,.11);for(let r=0;r<3;r++)it(s,e,r*.43-.43,.43,.69,.19,.36,"z"),it(s,Ta,r*.43-.43,.43,.91,.14,.07,"z");Mt(s,e,0,1.02,0,1.71,.18,1.54),Mt(s,Ta,0,1.06,.797,1.14,.061,.052)}if(i===2){const s=Ft(t,-.84,1.18,.94);Mt(s,on,0,.45,0,1.33,1.04,.89,.08),Mt(s,n,0,.57,.44,1.14,.36,.08);for(let r=0;r<7;r++)Mt(s,r%2?on:Bn,r*.211-.632,1,.25,.206,.121,1.42).rotation.x=.13;bc(s,"TRADE",0,.15,.46,.86,.22,"#15314a")}if(i===3){const s=Ft(t,-.64,1.11,-.67);it(s,Ut,0,1.5,0,.126,3),it(s,on,0,2.36,0,.27,.42);const r=Ft(s,0,3.15,0);r.rotation.z=.85,it(r,on,0,0,0,.27,.53,"y",.84),it(r,Ut,0,.276,0,.77,.02),it(r,ne,0,.51,0,.05,.53),Se(r,za,0,.78,0,.098),xe(r,16737843,0,.78,0,.96)}if(i===4){const s=Ft(t,-2.71,1.13,-.9);for(const r of[-1,1]){const a=2.08+.34*r;it(s,In,r*.38,a/2,0,.31,a);for(let o=0;o<3;o++)it(s,o%2?on:Bn,r*.38,a-o*.22,0,.33,.206);it(s,ne,r*.38,a+.18,0,.39,.16),it(s,Ln,r*.38,a+.28,0,.32,.06)}Ol(s,e,[[-.49,1.1,.24],[-.5,1.45,.47],[.51,1.42,.47],[.53,.21,.42]],.08)}if(i===5){const s=Ft(t,1.14,1.03,1.31);Mt(s,Ut,0,.11,0,2.31,.27,.78,.08),Mt(s,n,0,.5,0,2.03,.69,.62,.12);for(let r=0;r<6;r++)Kt(s,Ae,[r*.39-.975,.15,.32],[r*.39-.975,.9,.32],.041);Mt(s,Ae,0,.84,0,2.3,.15,.73,.064),jt(s,Tn(16777086),0,.49,.38,.23,.043)}if(i===6){const s=Ft(t,4.86,1.52,-.52);for(const r of[-1,1])Kt(s,e,[r*.32,0,0],[0,1.6,0],.11),Kt(s,e,[0,1.51,0],[r*.69,1.94,0],.12);Mt(s,Ut,.69,1.93,0,2.77,.16,.33);for(let r=0;r<2;r++)it(s,Ae,1.5+r*.43,1.18,0,.031,1.37);Mt(s,e,1.71,.51,0,.66,.35,.48),jt(s,Ut,1.71,.22,0,.13,.047)}return ko[i]=Ze(t),t.clone()}const qi=ae(16756751,.48,.27,"brass");function W_(i,t,e){Mt(i,e,0,-.21,0,1.91,.89,1.19,.056);const n=Ft(i,0,.34,-.57);n.rotation.x=-.16;const s=[[-.62,0],[.62,0]];for(let a=0;a<=12;a++)s.push([.62*Math.cos(a*oe/12),.48*Math.sin(a*oe/12)+.03]);const r=$e(n,e,s,1.9);r.rotation.y=oe/2,r.position.set(-.95,0,.57);for(let a of[-1,1]){for(let o of[-.6,.19])Mt(i,t,0,o,0,2.02,.136,1.29,.028);Mt(n,t,0,.03,.57,2.04,.12,1.31,.03);for(let o of[.61*a,.941*a]){Mt(i,t,o,-.2,0,.127,.79,1.277,.025);const l=$e(n,t,s.map(([c,h])=>[c*1.064,h*1.1]),.113);l.rotation.y=oe/2,l.position.set(o-.056,0,.57);for(let c of[-.47,-.12,.135])Se(i,Ut,o,c,.654,.028);Se(n,Ut,o,.185,1.214,.029)}jt(i,qi,a*1.016,-.18,0,.166,.044,"x")}Mt(i,Tn(16772467),0,.36,0,1.89,.226,1.16,.05),Mt(i,Ut,0,.165,.653,.55,.565,.104,.059),Mt(i,qi,0,.16,.716,.442,.477,.115,.056),it(i,Ln,0,.206,.779,.087,.031,"z"),Mt(i,Ln,0,.119,.78,.08,.136,.04),xe(i,16748800,0,.404,.79,3.32,1,.85),xe(i,16755217,0,.6,0,3.3,.49)}function Qi(i,t,e,n,s,r){const a=Ft(i,t,e,n);return it(a,r,0,s*.36,0,s*.165,s*.72,"y",s*.143,5),it(a,r,0,s*.86,0,s*.143,s*.28,"y",0,5),a}const Ho=new Map;function af(i){if(Ho.has(i.id))return Ho.get(i.id).clone();const t=Ft(),{z:e,k:n,rarity:s}=i,r=[Ae,In,qi,Ae,qi,In,ae(16764926,.54,.16)][e],a=[On,ae(1336703),ae(1354390),ae(7420257),Ut,ae(7523819),ae(5972345)][e],o=new mc({color:yi[s],emissive:yi[s],emissiveIntensity:.43,metalness:.42,roughness:.18,flatShading:!0});switch(n){case 0:W_(t,r,a);break;case 1:jt(t,r,0,.82,0,.202,.068),Kt(t,ne,[0,.63,0],[0,-.74,0],.101),Kt(t,r,[-.56,.39,0],[.56,.39,0],.073),jt(t,ne,0,.01,0,.76,.086,"z",oe).rotation.z=oe;for(let l of[-1,1])$e(t,r,[[l*.93,-.25],[l*.57,-.32],[l*.8,.19]],.12);break;case 2:case 3:it(t,r,0,0,0,.742,.28,"z"),it(t,n===2?Ut:on,0,0,.153,.628,.033,"z"),n===3&&(Mt(t,a,0,-.675,0,1.33,.2,.64,.09),Mt(t,a,0,-.07,-.27,1.42,1.4,.51,.23)),jt(t,Ut,0,0,.18,.612,.034),jt(t,r,0,.808,0,.128,.045);for(let l=0;l<12;l++){const c=Ft(t);c.rotation.z=l*oe/6,Mt(c,n===2?Ae:Ut,0,.51,.184,.048,.122,.03)}for(let l of[0,1]){const c=Ft(t);c.rotation.z=l?n===2?oe+.67:.78:-.67,$e(c,l?Bn:n===2?on:Ut,[[-.089,0],[0,.53],[.089,0]],.038,.23)}Se(t,Ae,0,0,.25,.094);break;case 4:Se(t,ne,0,-.52,0,.83,.31,.59,7);for(let l=-2;l<=2;l++)Qi(t,l*.157,-.48,Math.cos(l*5)*.23,1.48-.24*Math.abs(l),o).rotation.z=-l*.39;break;case 5:Mt(t,ne,0,0,0,1.61,1.53,1.28,.12),Mt(t,Ut,0,0,.64,1.41,1.33,.16,.058),Mt(t,a,0,0,.727,1.29,1.231,.12,.059);for(let l of[-1,1])it(t,r,.66,l*.39,.78,.08,.331);jt(t,r,0,0,.937,.362,.04),it(t,In,0,0,.854,.117,.24,"z");for(let l=0;l<3;l++)Mt(t,ne,0,0,.931,.067,.82,.083).rotation.z=l*oe/3;break;case 6:it(t,o,0,0,0,.46,1.48);for(const l of[-1,1]){it(t,Ut,0,l*.62,0,.604,.32),it(t,r,0,l*.7,0,.621,.12);for(let c=0;c<3;c++)Mt(t,ne,.49*l,0,0,.13,1.26,.13).rotation.y=c}break;case 7:for(let l=0;l<4;l++)jt(t,r,0,0,0,.86-l*.061,.04).rotation.set(l*.847,l*.74,.43);Se(t,o,0,0,0,.29),Kt(t,r,[-.44,-.92,0],[.44,.92,0],.045),it(t,r,0,-.78,0,.49,.16,"y",.35);break;case 8:Be(t,new zr(.67),Ut);for(let l=0;l<9;l++){const c=Ft(t);c.rotation.set(l*2.4,l*1.74,l*.38),Qi(c,0,.38,0,.65,o),jt(c,o,0,0,0,.63,.017)}break;case 9:{const l=Ft(t);l.rotation.z=-.57,jt(l,r,0,.66,0,.303,.09),jt(l,r,-.23,.6,0,.17,.065),jt(l,r,.23,.6,0,.17,.065),Se(l,o,0,.64,.08,.14),it(l,r,0,-.28,0,.084,1.22);for(const c of[.17,.26,-.88])it(l,qi,0,c,0,.133,.068);for(let c=0;c<3;c++)Mt(l,r,.14,-.77+c*.126,0,c===1?.25:.49,.095,.174,.02);break}case 10:it(t,r,0,-.21,0,.65,.89,"y",.54);for(let l=0;l<8;l++){const c=Ft(t);c.rotation.y=l*oe/4,Kt(c,Ut,[0,-.62,.64],[0,.32,.52],.028)}for(const l of[-.65,.25])it(t,ne,0,l,0,l<0?.71:.58,.093);Se(t,r,0,.25,0,.53,.55,.53),it(t,Ut,0,.01,.57,.32,.24,"z"),jt(t,r,0,.01,.713,.283,.052),Se(t,o,0,.01,.72,.238,.24,.087),jt(t,Ae,0,.84,0,.118,.046);break;case 11:Mt(t,a,0,0,0,1.88,1.32,1.35,.067);for(const l of[-1,1]){for(let c=0;c<10;c++)Mt(t,ne,-.84+c*.18,0,l*.686,.074,1.21,.075);Mt(t,r,.93*l,0,0,.115,1.4,1.45),Mt(t,r,0,.628*l,0,1.96,.114,1.45),Mt(t,r,.52*l,0,0,.124,1.41,1.48)}Mt(t,Ut,0,0,.736,.58,.58,.12,.052),Mt(t,o,0,.03,.829,.34,.34,.09).rotation.z=oe/4;break;case 12:{const l=Ft(t,0,.78,0);l.rotation.z=-.15,jt(l,r,0,0,0,1.33,.137,"z",1.47).rotation.z=-oe/2-.735;for(let c=0;c<15;c++){const h=Ft(l);h.rotation.z=-.7+c*.1,Mt(h,Ut,0,-1.336,.134,.031,c%3===0?.19:.106,.034)}for(const c of[-.68,.68,.15]){const h=Ft(l);h.rotation.z=c,Mt(h,r,0,-.72,0,.123,1.49,.11)}jt(l,r,0,-.788,0,.72,.06,"z",2.1).rotation.z=-.526,Kt(l,ne,[-.86,-.71,0],[.88,-.71,0],.051),it(l,r,0,-.52,.16,.126,.86,"x"),it(l,Ut,.41,-.52,.16,.163,.17,"x"),it(l,o,0,0,0,.165,.35,"z");break}case 13:it(t,a,0,0,0,.84,.61,"z");for(const l of[-1,1]){jt(t,r,0,0,.33*l,.82,.075);for(let c=0;c<8;c++){const h=Ft(t,0,0,.367*l);h.rotation.z=c*Ye/8,$e(h,In,[[-.136,.17],[.15,.15],[.29,.71],[.086,.72]],.072,.03)}}it(t,Ut,0,0,0,.275,1,"z"),it(t,o,0,0,0,.186,1.07,"z");break;case 14:it(t,r,0,-.45,0,.67,.38,"y",.69);for(const l of[-.65,-.26])jt(t,qi,0,l,0,.68,.057,"y");for(let l=0;l<8;l++){const c=Ft(t);c.rotation.y=l*oe/4;const h=l%2===0?.73:.43;$e(c,r,[[-.32,-.31],[0,h],[.32,-.31]],.106,.634),Se(c,o,0,h,.63,.106),Se(c,o,0,-.44,.67,.117,.127,.077,8)}break}return Ze(t),Ho.set(i.id,t),t.clone()}function X_(i,t,e,n){const s=[];for(let r=0;r<e;r++){const a=xe(i,n,(t()-.5)*2.68,.45+t()*1.35,(t()-.3)*1.33,.33,1,.33,ef);s.push(a)}return s}const Vo=new Map,of=[0,16763987,3538879,5494783,16738348,14719743];function lf(i=1){if(Vo.has(i))return Vo.get(i).clone();const t=Ft(),e=of[i],n=Tn(e),s=ae(e,.41,.31,"brass"),r=ae(4547948,.17,.69),a=[Ut,On,r,ne,ae(3747911,.21,.56),Ut][i],o=[In,Ae,qi,In,ae(10052170),Ae][i],l=Ft(t);if(it(l,a,0,-1.77,0,2.75,.37,"y",2.48,10).scale.z=1.37,it(l,o,0,-1.59,0,2.59,.16,"y",2.59,10).scale.z=1.28,it(l,Ut,0,0,0,1.76,1.87,"z",1.76,16),it(l,a,0,0,0,1.89,1.52,"z",1.89,12),jt(l,o,0,0,.78,1.66,.13),jt(l,n,0,0,.83,1.485,.038),i===1){for(const h of[-1,1]){Kt(l,On,[h*1.88,-1.43,-.62],[h*2.79,1.62,-.87],.19,7),Kt(l,o,[h*2.32,.47,-.83],[h*2.47,1.03,-.86],.207);for(let u=0;u<5;u++)Kt(l,On,[h*1.49,-1.22+u*.49,-.54],[h*(2.17+.14*u),-1.13+u*.53,-.67],.24,6);jt(l,o,h*2.17,.26,-.39,.34,.064),it(l,Ut,h*2.17,.26,-.41,.314,.073,"z"),Se(l,n,h*2.17,.26,-.33,.176,.176,.092)}Kt(l,On,[0,.72,-.91],[0,3.01,-.89],.11),Kt(l,Ae,[-1.84,2.21,-.89],[1.84,2.21,-.89],.087),$e(l,Bn,[[0,2.92],[1.58,2.68],[.05,2.42]],.085,-.84)}else if(i===2){for(const h of[-1,1]){const u=Ft(l,h*2.06,0,-.11);it(u,a,0,.13,0,.48,3.28,"y",.411,8);for(let f=0;f<6;f++){const d=Ft(u);d.rotation.y=f*oe/3,Kt(d,o,[0,-1.37,.425],[0,1.61,.373],.039)}for(const f of[-1.36,1.62])Mt(u,r,0,f,0,1.07,.34,1.08),it(u,o,0,f-.14,0,.62,.13,"y",.62,8)}$e(l,a,[[-2.72,1.8],[0,2.94],[2.72,1.8]],.98,-.18);for(const h of[-1,1])Kt(l,o,[h*2.73,1.8,.36],[0,2.97,.36],.112);Mt(l,n,0,2.23,.41,.38,.38,.18).rotation.z=oe/4}else if(i===3){Mt(l,a,0,0,-.91,5.17,3.41,.86,.19);for(const h of[-1,1]){it(l,Ut,h*2.16,.1,0,.46,3.62);for(let u=0;u<6;u++)it(l,u%2?o:n,h*2.16,-1.24+u*.461,0,.48,.111);it(l,Bn,h*2.16,1.85,0,.44,.13),Se(l,n,h*2.16,1.96,0,.21),it(l,ne,h*.84,1.84,-.46,.053,.94)}Mt(l,Ut,0,1.87,-.17,2.98,.29,.74,.09),Mt(l,n,0,1.87,.21,2.36,.066,.096),Se(l,on,0,2.11,-.3,.46)}else if(i===4)for(let h=0;h<16;h++){const u=Ft(l);u.rotation.z=h*oe/8,Qi(u,0,1.45,-.35,1.07+.32*Math.sin(h*3.6),a),h%2===0&&Qi(u,0,1.46,.17,1.02,n)}else{for(let h=0;h<3;h++)jt(l,h===1?n:o,0,0,-.67,2.41+h*.227,h===1?.052:.082).rotation.set(.36*h,.68-.34*h,.34*h);for(let h=0;h<8;h++){const u=Ft(l);u.rotation.z=h*oe/4,Mt(u,a,0,1.92,-.07,.62,.88,.86,.138),Mt(u,n,0,1.96,.37,.29,.29,.082).rotation.z=oe/4}}for(let h=0;h<18;h++){const u=Ft(l);u.rotation.z=h*Ye/18,it(u,ne,0,1.65,.92,.068,.087,"z",.067,6)}Ze(l);const c=Ft(t,0,0,1.06);c.name="Door",it(c,a,0,0,0,1.36,.212,"z",1.36,24),jt(c,o,0,0,.17,1.24,.086),jt(c,n,0,0,.17,1.016,.035);for(let h=0;h<8;h++){const u=Ft(c);u.rotation.z=h*oe/4,Mt(u,o,0,.78,.16,.189,.76,.161,.035),Mt(u,s,0,1.17,.23,.29,.189,.108,.027)}return it(c,Ut,0,0,.24,.56,.264,"z",.56,12),it(c,o,0,0,.41,.422,.12,"z",.422,12),Se(c,n,0,.076,.496,.157,.176,.065),Mt(c,n,0,-.098,.497,.161,.26,.075),xe(c,e,0,0,.56,2.41,.64),Ze(c),Vo.set(i,t),t.clone()}let Aa,Wn,ws,Vs,Ls,Bl,As=0,Ec=0,ka=0,zi,$h,Yh;const dr=new Map,$i=i=>document.getElementById(i);function q_(){Wn=new tf({antialias:!0,alpha:!0}),Wn.toneMapping=Xl,Wn.toneMappingExposure=1.24,Aa=new nc,Aa.environment=nf(),ws=new an(32,1,.1,100);const i=new Ba(16772548,4.85);i.position.set(-4,5,5);const t=new Ba(6876671,3.6);t.position.set(4,3,-4),Vs=new Rs,Aa.add(Vs,i,t,new Yu(14546687,4688864,1.51));const e=Wn.domElement;e.setAttribute("aria-label","Drag to rotate the 3D model"),e.addEventListener("pointerdown",n=>{zi={x:n.clientX,y:n.clientY},e.setPointerCapture(n.pointerId)}),e.addEventListener("pointermove",n=>{zi&&(Ec+=(n.clientX-zi.x)*.017,ka=qe(ka+(n.clientY-zi.y)*.01,-1.15,1.15),zi={x:n.clientX,y:n.clientY})}),e.onlostpointercapture=()=>zi=null}function $_(i,t,e){const n=i+":"+(i==="ship"?e.data.buildings.join("-"):t);if(!dr.has(n)){let s;i==="sub"?s=wa(!1,t):s={root:i==="ship"?sf(e.data.buildings):i==="vault"?lf(t):af(Oe[t])},s.root.traverse(o=>{o.material?.isShaderMaterial&&o.material.transparent&&(o.visible=!1)});const r=new Ei;s.root.updateMatrixWorld(!0),s.root.traverseVisible(o=>{!o.isMesh||o.material.transparent||(o.geometry.boundingBox||o.geometry.computeBoundingBox(),r.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)))});const a=r.getSize(new D);if(s.root.position.sub(r.getCenter(new D)),s.size=a,i==="ship")for(const o of dr.keys())o.startsWith("ship:")&&dr.delete(o);dr.set(n,s)}Bl!==n&&(zi=null,Bl=n,As=0,Ec=0,ka=0,Ls=dr.get(n),Vs.clear(),Vs.add(Ls.root))}function Ys(i,t){return'<div class="viewport" data-model="'+i+'" data-n="'+t+'"></div>'}let xn=null,Ra=0;function Y_(){xn=null,$i("reveal").hidden=!0,$i("reveal").innerHTML=""}function Z_(i,t){if(i==="zone"){if(t<=0)return;const r=$i("announce");r.innerHTML="<span>Depth zone 0"+(t+1)+" &nbsp; / &nbsp; "+(He[t-1]+1).toLocaleString("en-US")+" m</span><b>"+ci[t]+"</b>",r.hidden=!1,Ra=1.8;return}const e=i==="evolve",n=Oe[t];if(!e&&n.rarity<4)return;const s=$i("reveal");s.hidden=!1,s.style.setProperty("--aura",e?"#5bffff":yi[n.rarity]),s.innerHTML='<div class="beam-ring"></div><div class="prize"><span>'+(e?"Hull upgrade · Tier 0"+(t+1):Ga[n.rarity]+" discovery")+"</span>"+Ys(e?"sub":"relic",t)+"<h2>"+(e?Xo[t]:n.name)+"</h2><b>"+(e?"Certified to "+He[t].toLocaleString("en-US")+" m":n.weight+" kg &nbsp; · &nbsp; "+n.value.toLocaleString("en-US")+" credits")+"</b></div>",Bl=null,xn={evolution:e,age:0,duration:e?2.3:2.05}}function j_(){return xn&&!xn.evolution?.24:1}function J_(i,t,e){Ra>0&&(Ra-=t,$i("announce").hidden=Ra<=0||!!e||!!i.target?.vault),xn&&(xn.age+=t,(xn.age>xn.duration||!xn.evolution&&e||xn.evolution&&e!=="dock")&&Y_());const n=xn?$i("reveal").querySelector("[data-model]"):e&&$i("modal").querySelector("[data-model]");if(!n)return;Wn||q_(),Wn.domElement.parentElement!==n&&n.append(Wn.domElement);const{model:s,n:r}=n.dataset;$_(s,+r,i);const a=n.clientWidth,o=n.clientHeight;if(!a||!o)return;($h!==a||Yh!==o)&&(Wn.setPixelRatio(Math.min(devicePixelRatio,1.65)),Wn.setSize(a,o,!1),ws.aspect=a/o,ws.updateProjectionMatrix(),$h=a,Yh=o),As+=t;const{size:l}=Ls,c=s==="sub",h=s==="relic",u=Math.max(l.y*1.11,l.x/ws.aspect);ws.position.z=u*(c?2.06:h?2.14:2.19);const f=xn?.evolution?qe(As/1.45):1;Ls.setAssembly?.(f),Ls.prop&&(Ls.prop.rotation.x+=t*4);const d=c?-.58:s==="ship"?-.14:-.32;Vs.rotation.set(ka+.135,Ec+d+(h?As*(xn?2.9:.39):Math.sin(As*.84)*.18)+(1-f)*2.2,c?-.057:0,"YXZ"),Vs.position.y=Math.sin(As*1.9)*l.y*.025,Wn.render(Aa,ws)}const Ha=i=>le("coin")+ye(i),Tc=i=>'<span class="gems">'+le("research")+ye(i)+"</span>",Ie=(i,t,e="",n=!1)=>'<button class="'+e+'" data-action="'+i+'" '+(n?"disabled":"")+">"+t+"</button>",K_=(i,t)=>i+(t?'<em class="badge">'+t+"</em>":""),cf=(i,t)=>'<div class="meter"><div style="width:'+Math.min(100,i/t*100)+'%"></div></div>',Q_=i=>String(i).padStart(2,"0"),wc=i=>[Math.floor(i/3600)||null,Math.floor(i/60)%60,Math.ceil(i)%60].filter(t=>t!==null).map(Q_).join(":"),t1=[["sub","drone","Shipyard"],["base","station","Base"],["tasks","mission","Missions"],["drones","prop","Drones"],["vaults","vault","Vaults"],["routes","ocean","Oceans"]],fe={section:"sub",entry:0,display:0,shelf:0,vault:0};function e1(i){const t=i.missions.filter(n=>!n.claimed&&n.progress>=n.total).length,e=i.expeditions.filter(n=>n.remaining===0).length;return'<nav class="navigation">'+t1.map(([n,s,r])=>Ie("port-"+n,le(s)+K_(r,n==="tasks"?t:n==="drones"?e:0),fe.section===n?"selected":"")).join("")+"</nav>"}function n1(i){return'<div class="wallet"><b class="money">'+Ha(i.data.cash)+"</b>"+Tc(i.data.materials)+"</div>"}function i1(i,t){const e=i.data,n=i.levels[0],s=e.cargo.length>0,r=i.quote(0,!1),a=e.dives===1&&!i.levels[1]&&e.cash>=95;return`<div class="sale">
      <div><strong>${s?e.cargo.length+" relic"+(e.cargo.length===1?"":"s")+" aboard":i.receipt||"Ready to dive"}</strong>
      <small>${s?e.cargo.map(o=>Oe[o].name).join(" · "):a?"Try a stronger magnet for your next dive.":i.goal}</small></div>
      <div class="saleBtns">${s?Ie("sell","Sell "+Ha(i.value),"gold")+Ie("double",le("film")+" Sell ×2","reward"):i.golden?"<b>Golden tide · "+Math.ceil(e.golden/60)+" min</b>":Ie("tide",le("film")+" Golden tide · 5 min","reward")}</div>
    </div>
    <div class="split">
      <div class="console ship-card">
        <label>Active hull &nbsp; / &nbsp; 0${n+1}</label>
        ${Ys("sub",n)}
        <h3>${Xo[n]}</h3>
        <small>${ye(i.limit)} m limit · ${i.capacity} slots</small>
        ${n<6?`<div class="nextHull">Next · ${Xo[n+1]}
          ${cf(e.materials,Math.max(1,r.mats))}<small>${ye(e.materials)} / ${ye(r.mats)} research</small></div>`:'<div class="nextHull">Maximum depth unlocked</div>'}
      </div>
      <section>
        <div class="row"><h3>Sub upgrades</h3><div class="tabs">${Ie("one","1×",t?"":"chosen")}${Ie("max","Max",t?"chosen":"")}</div></div>
        <div class="upgrades">${_a.map(([o,l,c,h],u)=>{const{l:f,n:d,cost:g,mats:v}=i.quote(u,t),m=d&&e.cash>=g&&e.materials>=v;return`<button class="upgrade ${a&&u===1?"suggest":""}" data-action="buy-${u}" ${m?"":"disabled"}>
          ${le(l)}<div><b>${o}</b><small>Lv ${f} · ${h(f)}${d?" → "+h(f+d):""}</small></div>
          <span class="price">${d?(d>1?"×"+d+" ":"")+Ha(g)+(v?Tc(v):""):"MAX"}</span>
          </button>`}).join("")}</div>
      </section>
    </div>
    <div class="perkbar">
      ${e.cargoBoost?"<span>+5 cargo slots ready</span>":Ie("cargoBoost",le("film")+" +5 cargo · 1 dive","reward")}
      ${e.magnet>0?"<span>Power winch · "+wc(e.magnet)+"</span>":Ie("magnetBoost",le("film")+" Power winch · 5 min","reward")}
    </div>`}function s1(i){const t=i.data,e=i.buildings;return`<div class="split">
    <div class="console"><label>Salvage station</label>${Ys("ship",0)}
      <h3>ASTRA</h3><small>${e.reduce((n,s)=>n+s.level,0)} facility upgrades</small>
      <div class="nextHull">Research materials<small>Recover relics and complete missions or drone trips to fund construction.</small></div>
    </div>
    <div class="facilities">${e.map(({name:n,level:s,cost:r,mats:a,description:o,max:l},c)=>`
      <div class="job"><div><b>${n} &nbsp; <i>Lv ${s}</i></b><small>${o}</small></div>
      ${s>=l?"<b>MAX</b>":Ie("facility-"+c,Ha(r)+(a?Tc(a):""),"fund",t.cash<r||t.materials<a)}</div>`).join("")}
    </div>
  </div>`}function r1(i){return`<div class="row subhead"><h3>Expedition log</h3><small>${ye(i.data.xp)} XP &nbsp; / &nbsp; ${i.data.blueprints} blueprints</small></div>
  <div class="contracts">${i.missions.map(({name:t,progress:e,total:n,reward:s,claimed:r,weekly:a},o)=>`
  <div class="job contract"><div><label>${a?"Weekly project":"Daily mission"} &nbsp; / &nbsp; ${Math.min(e,n)} of ${n}</label><b>${t}</b>${cf(e,n)}<small>${s}</small></div>
  ${Ie("mission-"+o,r?le("check")+" Claimed":"Claim",!r&&e>=n?"gold":"",r||e<n)}</div>`).join("")}</div>
  <div class="job"><div><b>Starforge blueprint</b><small>Collect 5 blueprints for a hull finish and a permanent 10% sale bonus.</small></div><b>${i.data.blueprints>=5?"Unlocked":i.data.blueprints+" / 5"}</b></div>`}function a1(i){return`<div class="split">
    <div class="console"><label>Autonomous recovery</label>${Ys("sub",0)}
      <h3>Scout drones</h3><small>${i.levels[6]?"Offline scrap collection · 2 h limit":"Unlock the Salvage Drone in Shipyard."}</small>
      <div class="nextHull">Remote trips<small>Send a drone before signing off. Return to collect its cargo.</small></div>
    </div>
    <div>${i.expeditions.map(({name:t,minutes:e,reward:n,remaining:s,available:r},a)=>`
      <div class="job"><div><b>${t}</b><small>${e} min · ${n}</small></div>
      ${s<0?Ie("send-"+a,"Send","",!r):s===0?Ie("collect-"+a,"Collect","gold"):'<div class="timer"><b data-trip="'+a+'">'+wc(s)+"</b>"+Ie("instant-"+a,le("film")+" Finish","reward")+"</div>"}</div>`).join("")}</div>
  </div>`}function o1(i){const t=i.vaults,e=t[fe.vault];return`<div class="split">
    <div class="console"><label>Site 0${fe.vault+1} &nbsp; / &nbsp; ${ye(e.d)} m</label>${Ys("vault",fe.vault+1)}
      <h3>${e.name}</h3><small>${e.requirements}</small>
      <div class="nextHull">${e.opened?"Recovered":e.reward}</div>
      ${e.opened?"":Ie("pin-"+fe.vault,le("route")+(i.pin===fe.vault?"Stop tracking":"Track site"),"tracksite")}
    </div>
    <div>${t.map(({name:n,d:s,reward:r,ready:a,opened:o},l)=>Ie("vault-"+l,le(o?"check":a?"vault":"lock")+"<div><b>"+n+"</b><small>"+ye(s)+" m · "+(o?"Recovered":a?"Ready to open":r)+"</small></div>",fe.vault===l?"site picked":"site")).join("")}</div>
  </div>`}function l1(i){return`<div class="subhead row"><h3>Ocean chart</h3><small>Prestige ${i.data.prestige} / 4</small></div>
    ${i.routes.map(({name:t,description:e,unlocked:n,current:s},r)=>`<div class="job route r${r}">${le("ocean")}<div><b>${t}</b><small>${e}</small></div>
      ${s?'<span class="aboard">Current</span>':n?Ie("ocean-"+r,"Travel"):le("lock")}</div>`).join("")}
    ${i.data.prestige<4?`<div class="job"><div><b>Unlock the next ocean</b><small>${i.ascendHint}. Your hull, upgrades and collection travel with you.</small></div>${Ie("prestige","Prestige","gold",!i.canAscend)}</div>`:"<h3>All oceans charted</h3>"}`}function c1(i,t){const e={sub:i1,base:s1,tasks:r1,drones:a1,vaults:o1,routes:l1}[fe.section];i.canLaunch(fe.entry)||(fe.entry=0);const n=ci.map((s,r)=>i.canLaunch(r)?'<option value="'+r+'" '+(fe.entry===r?"selected":"")+">"+s+" · "+(r?ye(He[r-1]+1):0)+" m</option>":"").join("");return e1(i)+'<div class="bay">'+e(i,t)+`</div><div class="foot">
    ${Ie("index",le("book")+" Museum")}
    ${i.canLaunch(1)?'<select id="entry" aria-label="Launch depth">'+n+"</select>":'<small class="region">'+ki[i.data.ocean]+"</small>"}
    ${Ie("play","DIVE "+le("down"),"gold")}</div>`}function h1(i){const t=Oe[fe.display],e=i.data.found.includes(t.id),n=i.data.locations[t.id],s=n?ki[n.ocean]+" · "+ye(n.d)+" m":ci[t.z];return`<div class="console exhibit" style="--tier:${yi[t.rarity]}">
    <label>${Ga[t.rarity]} &nbsp; / &nbsp; ${t.kind}</label>
    ${e?Ys("relic",t.id):'<div class="unseen">'+le("lock")+"</div>"}
    <h3>${t.name}</h3><small>${e?t.weight+" kg · "+t.size+" cm · "+ye(t.value)+" credits":s}</small>
    <div class="nextHull">${e?"Found in "+s:"Undiscovered"}
    <small>${e?t.lore:"Recover this relic to add it to your museum."}</small></div>
    ${e?"<small>Drag to rotate</small>":""}
    ${Ie("track-"+t.id,le("route")+(i.tracked===t.id?"Stop tracking":"Track relic"),"tracksite")}</div>`}function u1(i){const t=i.data;return`<div class="row subhead"><div class="tabs">${Ie("shelf-0","Relics",fe.shelf?"":"chosen")}${Ie("shelf-1","Sets",fe.shelf?"chosen":"")}</div>
    <b class="money">${t.found.length} / ${Oe.length} finds</b></div>
    <div class="split museum">${h1(i)}<div class="museum-list">${fe.shelf?i.collections.map(n=>`
    <section class="set"><h3>${n.name}</h3><small>${n.complete?"Active · ":""}${n.bonus}</small>
      <div class="grid">${n.ids.map(e).join("")}</div></section>`).join(""):Zi.map((n,s)=>`<section>
      <h3>${ci[s]} <small>${s?ye(He[s-1]+1):0} – ${ye(He[s])} m</small></h3>
      <div class="grid">${n.map(r=>e(r.id)).join("")}</div></section>`).join("")}</div></div>`;function e(n){const s=Oe[n],r=t.found.includes(n);return`<button data-action="view-${n}" style="--tier:${yi[s.rarity]}" class="record ${r?"known":""} ${fe.display===n?"picked":""}">
      ${le(r?"check":"lock")}<div><b>${s.name}</b><small>${Ga[s.rarity]} · ${ye(s.value)}</small></div></button>`}}function f1(i){const t=new Ne,e=19,n=6,s=new Float32Array((e+1)*n*3),r=[],a=[];for(let v=0;v<=e;v++)for(let m=0;m<n;m++){const p=.6+.36*Math.cos(m*Ye/n+v*1.31),b=v*n+m,S=v*n+(m+1)%n;a.push(p*.56,p*.85,p),v<e&&r.push(b,S,S+n,b,S+n,b+n)}t.setAttribute("position",new en(s,3).setUsage(Pd)),t.setAttribute("color",new re(a,3)),t.setIndex(r);const o=Be(i,t,new Hn({color:3625073,vertexColors:!0,side:yn}));o.frustumCulled=!1;const l=Qe(),c=Qe(),h=Qe(),u=Qe(0,1,0),f=Qe(1,0,0),d=Qe(),g=Qe();return(v,m,p,b,S)=>{l.subVectors(m,v);const y=l.length();if(y<.01){o.visible=!1;return}o.visible=!0,l.normalize(),c.crossVectors(l,Math.abs(l.y)>.91?f:u).normalize(),h.crossVectors(c,l).normalize();for(let R=0;R<=e;R++){const A=R/e,C=Math.sin(Math.PI*A);d.lerpVectors(v,m,A),d.y-=y*.104*C*(1-b*.81),d.x+=C*(.047*Math.sin(A*4+p*4)-.022*S),d.z+=C*.072*Math.sin(A*6+p*7);for(let L=0;L<n;L++){const _=L*Ye/n;g.copy(d).addScaledVector(c,.042*Math.cos(_)).addScaledVector(h,.042*Math.sin(_)),g.toArray(s,3*(R*n+L))}}t.attributes.position.needsUpdate=!0}}const d1=[6090751,5699071,6553492,16764719,14384127,16741565],p1=[4380927,16745535,7143416,7991295,16757813,16729871,16764504,11700735];function m1(i,t){const e=Kn(421),n=xe(t,4251135,0,-.23,.29,1.91,0,.8),s=jt(t,Tn(16764493),0,-.21,0,.49,.035,"y"),r=jt(i,new Hn({transparent:!0,opacity:0,depthWrite:!1,blending:ji}),0,0,0,1,.025),a=new ic({map:Sc,transparent:!0,color:16045981,depthWrite:!1,opacity:.28}),o=Array.from({length:9},()=>{const b=new Nu(a);return i.add(b),b}),l=Array.from({length:19},()=>xe(i,16777108,0,0,0,.22,.92,.22,ef)),c=Array.from({length:17},()=>xe(i,10156799,0,0,0,.21,.91)),h=Array.from({length:10},()=>xe(i,16750883,0,0,0,.09,.95)),u=Array.from({length:4},()=>xe(i,16756818,0,0,0,1,0)),f=jt(i,new Hn({depthWrite:!1,transparent:!0,blending:ji}),0,0,0,1,.007),d=Array.from({length:55},()=>[e(),e(),e()]);let g=0,v=2;const m=Qe(),p=Qe();return(b,S,y,R,A,C)=>{const{tide:L,streak:_,levels:x,reel:T,target:F,d:z,x:k}=b,H=-z/6;_>g&&(v=0,m.copy(t.position)),g=_,v+=y;const X=b.data.magnet>0||L===7;n.material.color.set(X?13071871:d1[Math.min(5,Math.floor(_*.66))]),n.material.opacity=X||_>1?.85+.15*Math.sin(S*9):.24,s.visible=x[0]>=3,t.scale.setScalar(1+Math.max(0,x[0]-2)*.083+(X?.11:0));const j=v<.73,G=v/.73;r.visible=j,j&&(r.position.copy(m),r.scale.setScalar(.33+3.9*Math.sqrt(G)),r.material.color.set(_>2?16762148:5307135),r.material.opacity=.89*(1-G));for(let At=0;At<l.length;At++){const Dt=l[At],xt=d[At],q=At<4&&(X||_>1);if(Dt.visible=j||q,!Dt.visible)continue;const et=j?G:(xt[0]+S*.98)%1,_t=Ye*xt[1],Ct=j?(1+xt[2]*3)*Math.sqrt(et):.26+et*.4;Dt.position.copy(j?m:t.position),Dt.position.x+=Ct*Math.sin(_t+S*.42),Dt.position.y+=Ct*Math.cos(_t+S*.42)+et*.41,Dt.position.z+=.67,Dt.scale.setScalar((j?.32:.19)*(1-et))}const ft=T?.kind==="Jet"&&T.wasHeld,Et=F&&Math.abs(F.x-k)<3.83&&F.d>=z&&F.d<z+23;for(let At=0;At<o.length;At++){const Dt=o[At];if(Dt.visible=!!(Et||ft),!Dt.visible)continue;const xt=d[At],q=(xt[0]+S*.65)%1;Dt.position.set(F.x+(xt[1]-.5)*6*q,-F.d/6-.68+q*(.28+xt[2]),-2.32+.46*xt[1]),Dt.scale.setScalar((ft?2.9:1.72)*Math.sin(Math.PI*q))}for(let At=0;At<c.length;At++){const Dt=c[At];if(Dt.visible=!!ft,!ft)continue;const xt=d[At],q=(xt[0]+S*3)%1;Dt.position.copy(t.position).lerp(p.set(F.x+(xt[1]-.5)*1.98,-F.d/6-.71,-2.79),q),Dt.scale.setScalar(.13+.17*q)}const Tt=L>0&&b.mode==="play",Wt=p1[L];for(let At=0;At<u.length;At++){const Dt=u[At];if(Dt.visible=Tt&&L!==2&&L!==7,!Dt.visible)continue;const xt=d[At+31],q=(xt[1]+S*(L===1?.46:.16))%1,et=L===3||L===6,_t=L===1||L===6,Ct=(et?q-.5:xt[0]-.5+(_t?.21*q:0))*A,ht=(L===3?xt[2]-.5:(q-.5)*(_t?-1:1))*C;Dt.position.set(k+Ct,Math.min(4,H+ht),-1.31),Dt.material.rotation=et?1.4:_t?.39:0,Dt.material.color.set(Wt),Dt.material.opacity=(L===4?.23:.72)*Math.sin(Math.PI*q),Dt.scale.set(_t?.47:1.04,et?6:4.5,1)}for(let At=0;At<h.length;At++){const Dt=h[At];if(Dt.visible=Tt||b.zone===4||b.zone===6,!Dt.visible)continue;const xt=d[At+19],q=(xt[0]+S*(.23+xt[2]*.29))%1;Dt.position.set(k+A*(xt[1]-.5)+Math.sin(S+At)*1.29,Math.min(4.09,H+(q-.5)*C*(L===1?-1:1)),.28+1.6*xt[2]),Dt.material.color.set(Tt?Wt:b.zone===4?16744499:12219647),Dt.scale.setScalar((.1+.21*xt[2])*Math.sin(q*Math.PI))}if(f.visible=Tt&&(L===2||L===7),f.visible){const At=S*.43%1;f.position.copy(R),f.material.color.set(Wt),f.material.opacity=.58*(1-At),f.scale.setScalar(.34+At*17.8)}}}function g1(i,t,e){let n;const s=new nc,r=new _c(-1,1,1,-1,0,1),a={colorMap:{value:null},depthMap:{value:null},time:{value:0},texel:{value:new ot},strength:{value:0},warmth:{value:0}},o=new En({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D colorMap,depthMap;
      uniform float time,strength,warmth;
      uniform vec2 texel;
      float viewDistance(vec2 uv){
        float z=texture2D(depthMap,uv).r;
        return 13./max(.1,130.-z*129.9);
      }
      void main(){
        vec2 p=v+strength*.00056*vec2(sin(time*.94+31.*v.y+cos(v.x*16.)),cos(time*.61+24.*v.x));
        vec3 color=texture2D(colorMap,p).rgb;
        float distance=viewDistance(p);
        float occlusion=0.;
        vec3 bloom=vec3(0.);
        for(int i=0;i<8;i++){
          float a=float(i)*2.39996;
          vec2 d=vec2(cos(a),sin(a))*texel*(3.+float(i));
          float height=distance-viewDistance(p+d);
          occlusion+=smoothstep(.09,.48,height)*(1.-smoothstep(.57,2.2,height));
          vec3 light=texture2D(colorMap,p+d*1.65).rgb;
          bloom+=light*smoothstep(.75,1.,dot(light,vec3(.23,.63,.14)));
        }
        color*=1.-.038*occlusion;
        color+=bloom*.024;
        color*=mix(vec3(1.),vec3(.98,.996,1.038),strength);
        color+=warmth*vec3(.061,.032,0.);
        color*=1.-.15*strength*pow(length(v-.5)*1.4,3.);
        gl_FragColor=vec4(color,1.);
      }`});Be(s,new wi(2,2),o);const l=new ot;return(c,h,u,f)=>{if(!c){n&&(n.dispose(),n=null),i.render(t,e);return}i.getDrawingBufferSize(l),n||(n=new Si(l.x,l.y,{samples:2,depthTexture:new rc(l.x,l.y)}),n.texture.colorSpace=dn,n.texture.internalFormat="RGBA8",n.isXRRenderTarget=!0),(l.x!==n.width||l.y!==n.height)&&n.setSize(l.x,l.y),a.colorMap.value=n.texture,a.depthMap.value=n.depthTexture,a.texel.value.set(1/l.x,1/l.y),a.time.value=h,a.strength.value=qe(u/225,.15,1),a.warmth.value=f===4?1:0,i.setRenderTarget(n),i.render(t,e),i.setRenderTarget(null),i.render(s,r)}}const v1=`varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.99998,1.);}`,_1=`
varying vec2 v;
uniform vec2 size,center;
uniform float time, depth,shift,boatX; uniform vec3 hue; uniform vec2 wash;
uniform sampler2D noiseMap;
uniform vec3 water;
float noise(vec2 p){return texture2D(noiseMap,p/256.).x;}
float fbm(vec2 p){return noise(p)*.52+noise(p*2.1)*.25+noise(p*4.3)*.14+noise(p*8.3)*.09;}
float heightAt(float x){
  return 4.83+sin(x*1.83+time*1.55)*.07+sin(x*3.41-time*1.26)*.053+(fbm(vec2(x*2.,time*.63))-.5)*.21;
}
`;function x1(i){const t=Kn(42),e=es(256,256,a=>{const o=a.createImageData(256,256);for(let l=0;l<o.data.length;l+=4)o.data[l]=255*t(),o.data[l+3]=255;a.putImageData(o,0,0)});e.colorSpace=ai,e.wrapS=e.wrapT=yr;const n={hue:{value:new Zt},wash:{value:new ot},boatX:{value:0},shift:{value:0},time:{value:0},depth:{value:0},size:{value:new ot},center:{value:new ot},water:{value:new Zt},noiseMap:{value:e}};function s(a,o){const l=new Sn(new wi(2,2),new En({vertexShader:v1,fragmentShader:_1+a,uniforms:n,depthTest:!1,depthWrite:!1,transparent:o}));l.frustumCulled=!1,l.renderOrder=o?1:-100,i.add(l)}s(`
  void main(){
    vec2 q=(v-.5)*size+center-vec2(0.,shift);float x=q.x;float y=q.y;float t=time*.35;
    float d=heightAt(x)-y;
    vec3 c;
    if(d<0.){
      float h=y-5.24;
      float sx=x-center.x+size.x*.23;
      c=mix(vec3(.86,1.,1.),vec3(.065,.64,.985),clamp(h*.36+.22,0.,1.));
      float n=fbm(vec2(x*.8+t*.34,y*1.4))+fbm(vec2(x*1.86+t*.38,y*2.7))*.28;
      c=mix(c,vec3(1.),smoothstep(.56,.7,n-h*.044)*.91);
      c+=vec3(1.,.73,.28)*(.5/(.68+length(vec2(sx,h-1.17)))+.88*smoothstep(.4,.25,length(vec2(sx,h-1.17))));
      for(int i=0;i<2;i++){
        float k=float(i);
        float mountain=fbm(vec2(x*.43,12.+13.*k))*1.36+fbm(vec2(x*1.3,41.+3.*k))*.45;
        float top=(mountain-.26)*(smoothstep(4.,14.,abs(x-1.))+ .22)-k*.25;
        c=mix(c,mix(vec3(.44,.8,.91),vec3(.18,.65,.79),k),smoothstep(top+.04,top-.03,h));
      }
      if(h<.0){
        float surf=fbm(vec2(2.5*x,y*55.+time*1.5));
        c=mix(vec3(.016,.61,.8),vec3(.93,1.,1.),smoothstep(.42,.74,surf+.12*cos(sx*.58)));
      }
    }else{
      float a=clamp(d/14.,0.,1.);
      vec3 shallow=mix(vec3(.025,.735,.842),vec3(.0,.31,.586),smoothstep(0.,.6,a));
      shallow=mix(shallow,vec3(.012,.105,.278),smoothstep(.4,1.,a));
      float s=1.-smoothstep(7.,48.,d);
      c=mix(water*(.67+.56*v.y),shallow,s);
      float nearSurface=exp(-d*1.32);
      float surf=fbm(vec2(2.3*x,18.*log(.2+d)+t*2.3));
      c+=vec3(.52,.83,.87)*nearSurface*(.12+smoothstep(.33,.81,surf));
      float aRay=(x+4.)/(15.+d)*29.+.25*sin(t*.42+x*.43);
      float rays=fbm(vec2(aRay*.78,t*.15))+noise(vec2(aRay*3.7,t*.33))*.17;
      float strength=(.92-.87*a)*s+.25*(1.-smoothstep(70.,850.,depth));
      c+=vec3(.54,.91,.99)*strength*(pow(rays,3.)*.64+.31*pow(noise(vec2(aRay*.24,t*.12)),4.));
      c+=vec3(.29,.63,.57)*s*exp(-length(vec2((x-center.x+size.x*.23)*.21,d*.26)));
      c*=1.-.28*pow(abs(v.x-.5)*2.,3.)-.15*(1.-v.y);
      c=mix(c,hue*(.54+.48*v.y),wash.x);
      c+=vec3(.055,.14,.21)*smoothstep(120.,440.,depth)*(.38+pow(rays,2.))*v.y;
      c+=wash.y*vec3(.19,.103,.008)*(.27+.5*rays+.16*sin(aRay));
    }
    c+=.009*(noise(gl_FragCoord.xy)-.5);
    gl_FragColor=vec4(c,1.);
  }`,!1),s(`
    void main(){
      vec2 q=(v-.5)*size+center-vec2(0.,shift);float x=q.x;float d=heightAt(x)-q.y;
      if(d<-.06||d>1.45)discard;
      float f=fbm(vec2(x*5.+time,d*18.+time));
      float foam=smoothstep(.12,-.045,abs(d)-.17*(f-.43));
      float sh=smoothstep(5.6,3.4,abs(x-boatX))*smoothstep(1.,.3,d);
      vec3 c=mix(vec3(.03,.81,.89),vec3(.013,.23,.37),sh*.91);
      c+=.19*vec3(.53,.81,.89)*f;
      c=mix(c,vec3(.94,1.,1.),foam+smoothstep(.67,.8,f)*exp(-d*2.4));
      gl_FragColor=vec4(c,max(foam,smoothstep(1.32,.43,d)*smoothstep(-.02,.05,d)*(.31+.69*sh)));
    }`,!0);const r=[31380,7257855,1456779,13389388,7942842];return(a,o,l,c,h,u,f,d,g,v,m)=>{n.hue.value.set(r[v]||r[0]),n.wash.value.set(v?.25:0,m===4?1:m===5?.47:0),n.boatX.value=g,n.shift.value=d,n.time.value=a,n.size.value.set(c,h),n.center.value.set(o,l),n.depth.value=u,n.water.value.copy(f)}}function y1(i,t,e){return i.onBeforeCompile=n=>{n.uniforms.clock=t,n.uniforms.level=e,n.vertexShader=`varying vec3 wp;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wp=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=`uniform float clock,level; varying vec3 wp;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=(wp.xy+.57*wp.z)*2.18;
      float a=clock*.72;
      p+=.48*sin(p.yx*1.77+a*.71);
      float f=abs(sin(p.x+a)+sin(p.y+a*.81)+.7*sin(1.32*(p.x+p.y)-a));
      float bed=wp.y*5.34+1.46*sin(.87*wp.x+.65*wp.z)+sin(wp.x*2.96+.3*wp.y);
      outgoingLight*=.94+.055*cos(bed)+.029*sin(bed*3.6);
      outgoingLight+=vec3(.01,.03,.046)*(.46+.5*normal.y)*(.75+.25*cos(.28*wp.y));
      outgoingLight+=vec3(.04,.2,.29)*level*(.032/(.045+f*f))*max(.07,normal.y);
      #include <opaque_fragment>`).replace("#include <fog_fragment>",`
      #include <fog_fragment>
      float haze=smoothstep(4.,14.,-wp.z);
      gl_FragColor.rgb=mix(gl_FragColor.rgb, fogColor*(.77+.36*level), .84*haze);
    `)},i}const Ac={value:0},hf={value:1};function M1(i,t){Ac.value=i,hf.value=Math.max(0,1-t/360)}const Rc=y1(new gc({vertexColors:!0,flatShading:!0}),Ac,hf),Gs=[847871,5348095,1376172,12280831,16730386,9166847,14043647].map(i=>new mc({color:i,emissive:i,emissiveIntensity:.55,metalness:.29,roughness:.23,flatShading:!0})),S1=new hc(1,0),b1=new zr(1,0),zl=Array.from({length:14},(i,t)=>{const e=Kn(11+t),n=(t%2?S1:b1).clone(),s=n.attributes.position,r=[];for(let a=0;a<s.count;a++){const o=s.getX(a),l=s.getY(a),c=s.getZ(a),h=1+.17*Math.cos(6*o+5*l+t*3+2*c);s.setXYZ(a,o*h,Math.min(.74,l)*h,c*h);const u=new Zt(t%3===0?1586263:t%3===1?2119284:1588835);u.multiplyScalar(.59+.52*l),l>.48&&u.lerp(new Zt(3706269),.18+e()*.13),r.push(...u.toArray())}return n.setAttribute("color",new re(r,3)),n.computeVertexNormals(),n});function Re(i,t,e,n,s,r,a,o){const l=Be(i,zl[Math.floor(t()*zl.length)],Rc,e,n,s);return l.rotation.y=t()*oe,l.rotation.z=t()*.44-.22,l.scale.set(r,a,o),l}function Yi(i,t,e,n,s,r,a,o){for(let l=0;l<r;l++){const c=t()-.5,h=Qi(i,e+c*a*.73,n,s+t()*.76,a*(.33+t()*.73),Gs[o]);h.rotation.z=-c*1.67,h.rotation.x=t()*.61-.32}xe(i,Gs[o].color,e,n+a*.41,s+.73,a*2,.39)}const uf=[2379637,1191777,2181449,3747921,4073021,6209501,3937874],ff=[16768674,6859950,6928798,7892355,11227458,13631487,9991100];function E1(i,t,e,n){const a=[];for(let h=0;h<=11;h++){const u=e+6-18*h/11;for(let f=0;f<=23;f++){const d=(f/23-.5)*71,g=-23+3.6*Math.sin(.23*d+.15*u)+1.7*Math.cos(.38*u+.48*d)+1.33*Math.sin(.18*d+u*.72);a.push(d,u,g)}}const o=new Ne,l=[],c=[];o.userData.sector=!0;for(let h=0;h<11;h++)for(let u=0;u<23;u++){const f=h*24+u,d=f+23+1;l.push(f,d,f+1,f+1,d,d+1)}for(let h=0;h<a.length;h+=3){const u=new Zt(uf[n]).multiplyScalar(.42+.04*(a[h+2]+24)+t()*.23);c.push(...u.toArray())}o.setAttribute("position",new re(a,3)),o.setAttribute("uv",new re(new Float32Array(a.length*2/3),2)),o.setAttribute("color",new re(c,3)),o.setIndex(l),o.computeVertexNormals(),Be(i,o,Rc)}const T1=ff.map(i=>{const t=new gc({color:i,flatShading:!0});return t.onBeforeCompile=e=>{e.uniforms.clock=Ac,e.vertexShader=`varying vec3 shore;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      shore=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`uniform float clock; varying vec3 shore;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float ridge=sin(21.*shore.z+2.6*sin(3.4*shore.x+.6*shore.z));
      float grain=fract(sin(dot(floor(shore.xz*110.),vec2(2.34,14.1)))*12354.);
      diffuseColor.rgb*=.71+ridge*.135+.19*grain+.09*sin(5.1*shore.x+clock*.75);
    `)},t});function w1(i,t,e,n,s){const o=[],l=[],c=[];for(let f=0;f<=10;f++){const d=f/10,g=Math.pow(d,1.31);for(let v=0;v<=10;v++){const m=v/10*2-1,p=-.22-g*(7.6+1.75*Math.abs(m))+.18*Math.sin(v*.92+5*d)+.32*t(),b=m*(2.56*e+.89*d+2.64*g)+n*2.53*g+.26*t(),S=.85-18*d-.87*m*m;o.push(b,p,S);const y=new Zt(uf[s]).multiplyScalar(.65+t()*.46);if(c.push(...y.toArray()),v<10&&f<10){const R=f*11+v,A=R+10+1;l.push(R,R+1,A,R+1,A+1,A)}}}const h=new Ne;h.setAttribute("position",new re(o,3)),h.setAttribute("uv",new re(new Float32Array(o.length*2/3),2)),h.setAttribute("color",new re(c,3)),h.setIndex(l),h.computeVertexNormals(),Be(i,h,Rc);const u=Se(i,T1[s],0,-.06,.27,2.39*e,.22,1.42,15);u.rotation.x=.072}function A1(i,t,e,n){const r=zl[4],a=new lp(r,R1,84),o=new Ue,l=n===5;for(let c=0;c<84;c++){const h=(t()>.5?1:-1)*(18.71+t()*5.61);o.position.set(h,e-t()*18,-1.9-t()*3.85),o.rotation.set(t()*.54,t()*oe,t()*.33);const u=.08+.53*t();o.scale.set(u,u*(l?2.63:.86),u*.72),o.updateMatrix(),a.setMatrixAt(c,o.matrix),a.setColorAt(c,new Zt(ff[n]).multiplyScalar(.56+t()*.76))}i.add(a)}const R1=new gc({flatShading:!0});function C1(i,t,e,n,s){const r=Ft(i,e,n,-10);r.rotation.z=(t()-.5)*.47;const a=6.6+t()*1.9;for(let l=0;l<21;l++){const c=Ye*l/21,h=Math.cos(c)*a,u=5.85*Math.sin(c),f=Re(r,t,h,u,0,1.41+t()*1.76,1.67,1.78);f.rotation.z=c,l%3===0&&Math.abs(h)>4&&Yi(r,t,h,u+.17,1,4,1.7,s)}const o=Be(r,new Br(a,1.93,16,24,2,!0),Zh,0,0,-7.5);o.geometry.userData.sector=!0,o.rotation.x=oe*.5,o.scale.z=.77,it(r,Zh,0,0,-10,4.6,.096,"z"),xe(r,Gs[s].color,0,0,-8.2,6.1,.17)}const Zh=new Hn({color:134693,side:yn});function jh(i,t,e,n){for(let s=0;s<8;s++){const r=Qi(i,e+t()*6-3,n+t()*.65,-8+t(),2.52+t()*5.49,Gs[5]);r.rotation.z=oe+(t()-.5)*.41}Re(i,t,e,n+.88,-9.6,5.21,2.69,4.23),xe(i,8249343,e,n-1.51,-7.29,8.72,.51)}function Jh(i,t,e,n){const s=Ft(i,e,n,-12);s.rotation.set(.15,.28,.76);for(let r=0;r<3;r++)jt(s,ne,0,0,0,4.2+r*.49,.11).rotation.y=r*.46,jt(s,Tn(10975487),0,0,0,4.12+r*.49,.042).rotation.y=r*.46;for(let r=0;r<9;r++){const a=Ye*r/9,o=Re(s,t,Math.sin(a)*5.23,Math.cos(a)*5.23,0,.89,1.43,1.12);o.rotation.z=-a}Be(s,new zr(1.68),Gs[6]),xe(s,12209151,0,0,1.55,10,.67)}function Kh(i,t,e=!1){const n=Kn(i+5),s=Ft(),r=i%2===0?1:-1,a=e?1:.64+n()*.65;Re(s,n,0,-1.38,0,2.53*a,1.72,2.06),Re(s,n,0,-2.7,-2.29,2.35*a,2.48,2.61),Re(s,n,-r*1.13,-3.9,-5.65,2.94*a,4.32,4.7),Re(s,n,r*1.95,-3.61,-5.15,2.74*a,3.49,3.42),Re(s,n,r*2.4,-5.5,-9.56,3.74*a,4.49,4.92),w1(s,Kn(i*727),a,r,t);for(let o=0;o<19;o++){const l=(n()-.48)*5.66*a,c=.21+n()*.87;Re(s,n,l,-.36-c*.51,n()*2.5-.78,c*1.34,c,c*1.14)}for(let o=0;o<22;o++)Re(s,n,n()*4-2,-.15,.74+n(),.21*n()+.07,n()*.23+.05,.21);if(e){for(let o=0;o<46;o++){const l=(n()-.56)*3.77;it(s,Ae,l,-.054+n()*.13,.65+n()*.68,.06+n()*.091,.052,"y",void 0,10).rotation.x=n()*.76}Yi(s,n,2.48,-.32,-.72,9,1.87,0),Yi(s,n,-1.94,-.36,.07,6,1.18,0)}else Yi(s,n,r*a*1.85,-.35,-.64,4+i%4,.76+n()*1.26,t);return Ze(s)}function Qh(i,t,e,n,s,r){const a=Ft(i,e,n,s);a.scale.setScalar(r),a.rotation.y=-.36;for(let o=0;o<13;o++){const l=oe*o/12,c=Re(a,t,4.12*Math.cos(l),4.4*Math.sin(l),0,1.39+t()*.53,1.22,1.69);c.rotation.z=l}for(const o of[-1,1])for(let l=0;l<5;l++)Re(a,t,o*4.12,-l*1.69,0,1.43+t(),1.92,2.25)}function Go(i,t,e,n,s){const r=Ft(i,t,e,n);r.scale.setScalar(s),r.rotation.z=t<0?.28:-.39,r.rotation.y=t<0?.38:-.54;for(let a=0;a<13;a++){const o=a*.81-5,l=Math.cos(o*.23);for(const c of[-1,1])Kt(r,On,[o,0,0],[o,.64,1.44*c*l],.153,6),Kt(r,On,[o,.64,1.44*c*l],[o,1.74+Math.sin(a*2.14+c)*.62,1.83*c*l],.129,6)}for(let a=0;a<5;a++)Mt(r,On,0,.23*a,a*.28,10.61-.55*a,.212,.15);Kt(r,On,[.71,0,0],[1.15,7.53,0],.151),Kt(r,On,[-1.64,5.17,0],[3.49,5.17,0],.11),Kt(r,Ut,[-4,.6,0],[1.15,7.54,0],.036),Kt(r,Ut,[4.6,.9,0],[1.15,7.54,0],.036),Kt(r,On,[4,0,0],[5.43,2.27,0],.23)}function P1(i,t,e,n,s){for(let r=0;r<4;r++){const a=Ft(i,e+r*2.88,n,s+r*.63);a.rotation.z=r===2?-.29:.062;const o=r===2?3:6;it(a,ne,0,o/2,0,.74,o,"y",.58,12);for(const l of[0,o])Mt(a,ne,0,l,0,1.67,.44,1.67),it(a,ne,0,l-.27,0,.75,.31)}Mt(i,ne,e+1.2,n+6.71,s,5.28,1,1.63);for(let r=0;r<4;r++)Mt(i,r%2?ne:Ae,e+3.8,n-.37*r,s,11.8+r*.88,.47,3.04+r*.33);for(let r=0;r<2;r++){const a=e+1.44+r*5.76;jt(i,Ae,a,n+4.87,s,.82,.071),Mt(i,Tn(4259763),a,n+4.87,s,.59,.59,.37).rotation.z=oe/4,xe(i,2815130,a,n+4.82,s+.57,3.7,.64)}for(let r=0;r<8;r++){const a=Ft(i,e-1.5+r*1.47,n-1,s-7.4),o=7.5+t()*6;it(a,ne,0,o/2,0,.64,o,"y",.46,8),Qi(a,0,o,0,1.83,Gs[2])}}function tu(i,t,e,n){const s=Ft(i,e,n,-6.7),r=Tn(16740632);s.scale.setScalar(.64+t()*.78);for(let a=0;a<9;a++){const o=a*Ye/9,l=Math.sin(o),c=Math.cos(o);Re(s,t,l,-1.3,c,1.27,1.28+t(),1.35),Re(s,t,l*.74,.27,c*.74,.62,1.67,.61),c>.1&&(Kt(s,r,[l*.89,1.44,c*.89],[l*1.35,.83,c*1.35],.048),Kt(s,r,[l*1.35,.83,c*1.35],[l*1.71,-.4,c*1.65],.032))}it(s,r,0,1.4,0,.94,.18),xe(s,16725760,0,1.88,1.06,6.2,1),xe(s,16742408,0,1.62,.88,3.26,.93,1.54),xe(s,16733969,0,2.7,1,1.56,.49,6.2),Re(i,t,e,n-4,-8.62,3.47,4.24,3.6),Re(i,t,e+1.4,n-7,-12.6,4.59,5.26,4.29),i.userData.vents.push(s)}function eu(i,t=0){const e=Ft(),n=Kn(i*32614+893+t*539);e.userData.vents=[];const s=-i*18,r=s<=-584?6:s<=-334?5:s<=-234?4:s<=-134?3:s<=-67?2:s<=-25?1:0;i&&E1(e,Kn(439*i),s,r);for(let a=0;a<(i?1:2);a++)for(let o=-5;o<=5;o++){let l=4+n()*7;const c=o*7+n()*2,h=-18-a*14+n()*3;Re(e,n,c,Math.min(-l*.89-6,s-11+3*n()),h,4.45+n()*4,l,4.63)}for(const a of[-1,1]){for(let o=0;o<12;o++)Re(e,n,a*(23+n()*6),Math.min(-6,s+4)-n()*21,-n()*8-6,n()*7+3,4+n()*7,5);for(let o=0;o<4;o++){const l=Math.min(-6,s)-o*4.45;Re(e,n,a*(21+n()*2.7),l,-3.41,3.1+n()*2,3+n()*2.7,3),Yi(e,n,a*19.81,l,-2.61,6,1.67+n(),r)}}if(i){const a=(n()-.5)*15;(r===3||i===3)&&Go(e,a,s-6.55,-11,1.59+n()*.84),r===5&&jh(e,n,(i%2*2-1)*(9+n()*5),s+2),r===6&&i%3!==0&&Jh(e,n,a*1.45,s-3),(r===1||i%5===1)&&C1(e,n,a,s-2,r),t===1&&i%2===1&&r!==5&&jh(e,n,13,s+1),t===2&&i%3===0&&r!==3&&Go(e,-13,s-3,-15,1.29),t===3&&i%2===0&&r!==4&&tu(e,n,-15,s-3),t===4&&i%3===2&&r!==6&&Jh(e,n,13,s-3),r===2&&P1(e,n,a-4,s-4,-8),i%5===4&&Qh(e,n,a-1,s-3,-12,2.04);for(let o=0;o<5;o++){const l=-16+o*8+n()*5-2.5;Re(e,n,l,s-10-n()*3,-14,6,5.23,4),Re(e,n,l+1,s-9.56,-11.75,2.87,2.26,2.57),Yi(e,n,l+1,s-8.46,-11,6,2.28,r),r===4&&o%2===i%2&&tu(e,n,l,s-9+n()*12)}}else{Qh(e,n,3.32,-14.74,-11,1.38),Go(e,-12,-12,-8,1.06);for(let a=0;a<8;a++)Re(e,n,7+a*2.25,-14+n()*3,-9,3.39,3.34+n()*4,3);for(let a=0;a<4;a++)Re(e,n,7.12+a*1.22,-8.46+n(),-3.43,2.71,2.2+n()*2,2.1);Yi(e,n,6.23,-6.7,-2.96,10,2.56,0)}return Ze(e),i&&A1(e,n,s,r),e}const Vn=6,Pn=Dd.lerp;function nu(i,t){const e=Kn(154),n=t?57:550,s=new Float32Array(n*3),r=new Float32Array(n),a=Array.from({length:n},()=>[e(),e(),e(),e()]),o=new Ne;o.setAttribute("position",new en(s,3)),o.setAttribute("factor",new en(r,1));const l=es(64,64,u=>{t?(u.lineWidth=2.4,u.strokeStyle="#c0fcff",u.beginPath(),u.arc(32,32,27,0,Ye),u.stroke(),u.fillStyle="white",u.beginPath(),u.ellipse(22,14,8,4,-.54,0,Ye),u.fill(),u.fillStyle="#6efeff87",u.beginPath(),u.arc(32,32,23,.62,2.03),u.fill()):(u.fillStyle="white",u.beginPath(),u.arc(32,32,23,0,Ye),u.fill())}),c=new En({uniforms:{map:{value:l},size:{value:1}},transparent:!0,depthWrite:!1,blending:ji,vertexShader:`attribute float factor;uniform float size;varying float a;
    void main(){vec4 w=modelMatrix*vec4(position,1.);vec4 p=viewMatrix*w;
      a=step(w.y,4.72)*min(1.,factor*1.3);
      gl_PointSize=size*factor*20./-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying float a;uniform sampler2D map;void main(){gl_FragColor=texture2D(map,gl_PointCoord)*vec4(.7,.97,1.,a);}"}),h=new dp(o,c);return h.frustumCulled=!1,i.add(h),(u,f,d,g,v,m,p,b,S=0)=>{c.uniforms.size.value=(t?.028:.006)*m*16/v;for(let y=0;y<n;y++){const[R,A,C,L]=a[y],_=y*3;if(t){const x=(u*(.32+R*.31)+A)%1;s[_]=p.x-b*(2.24+x*(3+C*6+S*.27))+.28*Math.sin(5*x+u+R*8),s[_+1]=p.y+.34+x*(1+3*R)+(.61+.026*S)*Math.sin(u*2+L*51),s[_+2]=p.z-1.55+2*C,r[y]=(.14+L*.93)*Math.sin(x*3.14)**.6}else s[_]=f+(R-.5)*g*1.64+Math.sin(u*.42+A*86)*.56,s[_+1]=((A*70+u*(.25+C*.4)-d)%(v*1.6)+v*1.6)%(v*1.6)+d-v*.8,s[_+2]=C*17-11,r[y]=L*.98}o.attributes.position.needsUpdate=o.attributes.factor.needsUpdate=!0}}function L1(i){const t=new tf({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});t.toneMapping=Xl,t.toneMappingExposure=1.18;const e=new nc,n=new an(45,1,.1,130);e.environment=nf(),e.environmentIntensity=.91,e.fog=new ec(553118,.031);const s=new Yu(15203071,5806021,1.52),r=new Ba(16770219,3.34),a=new Ba(4587007,3.24);r.position.set(-2,7,6),a.position.set(-3,4,-4);const o=new Zp(15400959,36,12,.52,.96,1.55),l=new Jp(16755496,6,5);e.add(s,r,a,o,o.target,l);const c=x1(e),h=nu(e,!0),u=nu(e,!1);let f=wa(),d=0,g=0,v="home",m=8,p=8;const b=sf(),S=G_(),y=wa(!0),R=[f],A=[],C=[],L=g1(t,e,n),_=m1(e,S),x=new Hn({map:Sc,transparent:!0,color:70435,depthWrite:!1,opacity:.86}),T=new wi(3.1,2.16),F=f1(e);e.add(f.root,b,S,y.root),y.root.scale.setScalar(.288);const z=xe(e,3407830,0,2.18,-1,4,0,3),k=Ft(e,0,3.39,0);jt(k,Tn(5636074),0,0,0,3.51,.044,"y").rotation.x=-1.28,xe(k,5439487,0,0,0,10,.75,1.41);const H=jt(e,new Hn({color:9371647,transparent:!0,depthWrite:!1}),0,0,0,1,.008),X=new Map,j=new Map,G=[Kh(0,0,!0)],ft=Kn(131);function Et(V){return G[V]??=Kh(311+V*131,(V-1)%7)}function Tt(V,ut){e.remove(ut),ut.traverse(pt=>{pt.isSprite&&pt.material.dispose(),pt.isInstancedMesh&&pt.dispose(),pt.geometry?.userData?.sector&&pt.geometry.dispose()}),j.delete(V)}let Wt=0;function At(){const V=Math.min(48,Wt+2);for(let ut=Wt;ut<=V;ut++)if(!j.has(ut)){const pt=eu(ut,g);pt.visible=!1,e.add(pt),j.set(ut,pt);break}setTimeout(At,480)}setTimeout(At,1100);function Dt(V){const ut=Oe[V.id],pt=Ft(e,V.x,-V.d/Vn,-.4),Y=(V.first?G[0]:Et(1+ut.z+7*(V.id%3))).clone();Y.position.y=V.vault?-1.73:-.89,pt.add(Y),Y.visible=!V.event;const mt=Be(pt,T,x,0,Y.position.y+.19,.17);mt.rotation.x=-1.4;const Ot=V.vault?lf(V.vault):af(ut),Lt=V.vault&&Ot.getObjectByName("Door");Ot.rotation.set(.09,V.vault?-.13:-.36,0),pt.add(Ot);const yt=V.first?16756763:V.vault?of[V.vault]:yi[ut.rarity],$t=xe(Ot,yt,0,.31,-.35,4,.57,3.75),U=xe(Ot,yt,0,1,-.44,.73,.65,5.7),at=X_(Ot,ft,V.first?11:4,V.first?16772480:yt);return{g:pt,model:Ot,shine:$t,beam:U,sparks:at,stand:Y,hatch:Lt,shadow:mt}}let xt=1,q=0,et=0,_t=1,Ct=-.78,ht=0,Jt=1,ie,P,nt=1,J=205e4,tt=0,K=0;function vt(V){nt=V,J=[77e4,J,283e4,145e4,47e5][nt]||205e4,nt===1&&(J=qe(J,89e4,205e4)),ie=i.clientWidth,P=i.clientHeight,_t=ie/P,Jt=Math.min(devicePixelRatio,[1,1.5,1.8,1.35,2.25][nt],Math.sqrt(J/(ie*P))),t.setPixelRatio(Jt),t.setSize(ie,P,!1),n.aspect=_t,n.updateProjectionMatrix()}vt(1);const lt=[[0,293271],[95,414087],[315,1059711],[590,482140],[765,1065036],[945,3418201],[1310,2102345],[1600,5248056],[1930,3936554],[2070,2121350],[2460,2654120],[3420,1787756],[3620,4924023],[4320,3281494],[5e3,1641779]],dt=new Zt,qt=new Zt,Ht=Qe(),w=Qe(),M=Qe(),B=[163999,5422308,726860,10104906,5706885],$=[0,16741153,2555836,2543086,16767810,16732194,5360895,12932351];function rt(V,ut){const pt=V.data;if(nt===1&&ut>0&&ut<.12&&(tt+=ut,K++,K>=82)){const Y=tt/K,mt=qe(J*(Y>.021?.76:Y<.0176?1.11:1),64e4,205e4);mt!==J&&(mt<ie*P*devicePixelRatio**2||Jt<devicePixelRatio)&&(J=mt,Jt=Math.min(devicePixelRatio,1.5,Math.sqrt(J/(ie*P))),t.setPixelRatio(Jt),t.setSize(ie,P,!1)),tt=K=0}if(g!==pt.ocean){g=pt.ocean;for(const[Y,mt]of j)Tt(Y,mt)}d!==V.levels[0]&&(d=V.levels[0],e.remove(f.root),f=R[d]??=wa(!1,d),e.add(f.root));for(let Y=0;Y<7;Y++){if(pt.buildings[Y]&&!A[Y]){const mt=rf(Y);b.add(mt),A[Y]=mt}A[Y]&&(A[Y].visible=!!pt.buildings[Y])}V.mode!==v&&(V.mode==="dock"&&(m=0),V.mode==="play"&&(p=v==="dock"?0:8,V.d>50&&(et=-V.d/Vn-2.16,q=V.x)),v=V.mode),m+=ut,p+=ut}function Z(V,ut){const{x:pt,d:Y,dir:mt,vx:Ot,vy:Lt,mode:yt,spots:$t,target:U,cast:at,sonar:gt,levels:Rt}=V;rt(V,ut);const ct=yt==="play"?V.tide:0;ht+=ut,xt=Pn(xt,yt==="home"?1:0,1-Math.exp(-ut*4.6));const Q=_t<=1,It=_t<1.25,Yt=Q?Math.max(22,11/_t):Math.max(16,19.5/_t),pe=Q?Math.min(42,22/_t):Math.max(22,28/_t),ce=V.phase==="haul"&&U&&Oe[U.id].rarity>=4,Pe=Pn(pe*(ce?1-.096*Math.sin(Math.PI*at):1),Yt,xt),Le=Pe*_t,Ri=-Y/Vn;q=Pn(q,pt+Ot*.18,1-Math.exp(-ut*5.7)),et=Pn(et,Ri-2.16-Lt*.19,1-Math.exp(-ut*7.3));const un=Pn(q,Q?0:-Le*.199,xt),hi=Pn(et,Q?Yt*.005:4.83-Pe*.303,xt);n.position.set(pt,hi,Pe*1.2071),n.setViewOffset(ie,P,(un-pt)/Le*ie,0,ie,P),n.updateMatrixWorld();let ui=1;for(;ui<lt.length-1&&Y>lt[ui][0];)ui++;const[Zs,ns]=lt[ui-1],[Hr,is]=lt[ui];dt.set(ns).lerp(qt.set(is),qe((Y-Zs)/(Hr-Zs))),g&&dt.lerp(qt.set(B[g]),.26*(1-xt)),ct&&dt.lerp(qt.set($[ct]),ct===4?.095:.042),e.fog.color.copy(dt),e.fog.density=.67/n.position.z,e.fog.density*=.42+.46*qe(Y/500);const js=Q?xt*(Pe*.353-4.83):0,Js=Q?0:Pn(-Math.min(7,Le*.247),-Le*.058,xt);c(ht,un,hi,Le,Pe,Y,dt,js,Js,g,ct),M1(ht,Y);const ss=qe(Y/990),Ks=qe((Y-1960)/340)*qe((3600-Y)/270);s.intensity=1.46-ss*1.05,r.intensity=4.48-ss*3.55,a.intensity=3-ss*1.13,a.color.set(4587007),Y>1400&&a.color.lerp(qt.set(16741443),qe((Y-1400)/241)*(1-Ks)),Y>3450&&a.color.lerp(qt.set(14383615),qe((Y-3450)/230)),s.intensity+=Ks*.51,b.position.set(Js,js+4.57+.079*Math.sin(1.6*ht),-.19),b.rotation.z=.016*Math.sin(1.64*ht),b.scale.setScalar(Q?Math.min(.65,Le*.059):.584),b.visible=Ri>-22,k.visible=xt<.2&&Ri>-20,k.position.x=0,k.scale.setScalar(.96+.04*Math.sin(ht*3));const Qs=Math.max(0,Math.floor((Y/Vn-Pe*.91)/18)),rs=Math.min(48,Math.floor((Y/Vn+Pe*.88+8)/18));Wt=rs;for(const[I,N]of j)N.visible=I>=Qs&&I<=rs,(I<Qs-7||I>rs+5)&&Tt(I,N);for(let I=Qs;I<=rs;I++){if(!j.has(I)){let N=eu(I,g);e.add(N),j.set(I,N)}for(const N of j.get(I).userData.vents){const st=N.children.at(-1);st.scale.y=6.3+1.5*Math.sin(3*ht+N.position.x),st.material.opacity=.57+.15*Math.sin(ht*5+N.position.x)}}for(const[I,N]of X)(!$t.includes(I)||Math.abs(I.d-Y)>Pe*5.1||Math.abs(I.x-un)>Le*.64+4)&&(e.remove(N.g),N.shine.material.dispose(),N.beam.material.dispose(),N.sparks.forEach(st=>st.material.dispose()),X.delete(I));for(const I of $t){if(Math.abs(I.d-Y)>Pe*5.1||Math.abs(I.x-un)>Le*.64+4||xt>.99&&!I.first)continue;X.has(I)||X.set(I,Dt(I));const N=X.get(I),st=!I.taken&&(!I.hidden||I.seen);N.g.visible=I.first||xt<.92;const St=V.phase==="haul"&&I===U,Pt=Oe[I.id].kind;if(N.g.position.set(I.x,-I.d/Vn,Pn(-3.22,-.4,xt)),N.shadow.visible=!!st&&!I.event&&!St,N.shadow.scale.x=I.vault?1.64:1,N.stand.rotation.y=I.first?0:Math.sin(I.id*83)*.24,N.stand.scale.x=I.first?1:I.vault?1.51:.79+.28*Math.cos(I.id*32),N.model.visible=!!st,!st)continue;const wt=I.first?1+xt*.34:Pt==="Giant"&&!I.vault?1.18:1;N.model.scale.setScalar(wt),N.model.position.set(0,(wt-1)*.62,0),I.event&&(N.model.position.y+=.21*Math.sin(ht*2.74+I.x),N.model.rotation.y=-.36+ht*.74),N.hatch&&(N.hatch.rotation.z=I===U&&V.reel?V.reel.progress*Ye:0),Pt==="Jet"&&!I.vault&&!I.event&&(N.model.position.y-=.25*(1-(I===U&&V.reel?V.reel.progress:0)));const kt=Oe[I.id].rarity;N.shine.material.opacity=.56+.045*kt+.1*Math.sin(ht*3.7),N.beam.scale.y=kt>=4||I.event?7.2:4.4,N.beam.material.opacity=I.first?.24:I.event?.87:.25+.1*kt,N.sparks.forEach((Xt,zt)=>{if(Xt.scale.setScalar((.06+.32*Math.pow(.5+.5*Math.sin(zt*5.04+ht*3.24),3))*(zt%3===0?1.34:.77)),kt>=3&&!I.first){const ee=zt*1.57+ht*2.37;Xt.position.set(Math.cos(ee)*1.17,.33+.56*Math.sin(ht*2+zt*2.7),Math.sin(ee)*1.17)}})}const Za=It?Q?1.27:1.18:1.37,ja=-.15*xt-qe(Lt*.033,-.33,.33)+.026*Math.sin(ht*1.68);f.root.scale.setScalar(Pn(.91,Za,xt));const E=yt==="dock"?qe(m*1.37):Math.max(0,1-p*1.64);f.root.position.set(pt,Ri+.118*Math.sin(ht*1.98)+xt*(Q?-.62:.04)+E*1.24,0),z.material.opacity=.51*E,z.scale.x=4.16+E*2.63,Ct=Pn(Ct,mt===1?-.67:-Math.PI+.67,1-Math.exp(-ut*8.2)),f.root.rotation.set(0,Ct-xt*.008,ja,"ZYX");const O=V.phase==="return"?13:Math.hypot(Ot,Lt);if(f.animate(ht,ut,O,at,V.battery,V.data.cargo.length/V.capacity,Y/V.limit,V.data.blueprints>=5),f.winch.position.y=-1.06-at*.42,f.beamMat.uniforms.power.value=1+Rt[2]*.18+Ks*.13,f.root.updateMatrixWorld(!0),o.position.copy(f.root.localToWorld(Ht.set(1.84,-.55,.54))),o.target.position.copy(f.root.localToWorld(Ht.set(6,-4,1))),U&&xt<.2&&o.target.position.lerp(Ht.set(U.x,-U.d/Vn,-3.22),1-xt*5),o.intensity=24+Rt[2]*9+ss*20,l.position.set(.78,-5.3,1.46),l.intensity=!$t[0].taken&&Y<80?6:0,f.winch.getWorldPosition(w),w.y-=f.root.scale.x*.53,M.copy(w),M.y-=.69+xt*(.89+.12*Math.sin(ht*1.82)),M.x+=xt*(.47+.104*Math.sin(ht*1.79)),U&&at>0){const I=V.reel?.kind==="Giant"&&[0,-.72,.72,0][V.reel.stage]||0;M.lerp(Ht.set(U.x+I,-U.d/Vn+(U.vault?.32:1.12),Pn(U.vault?-1.5:-3.22,-.4,xt)),at)}if(V.phase==="haul"&&X.has(U)){const I=X.get(U);I.model.position.copy(M).sub(I.g.position),I.model.position.y-=1.12,I.model.scale.setScalar(.45+.55*at)}S.position.copy(M),S.rotation.z=.11*xt*Math.sin(ht*1.79),F(w,M,ht,at,Ot),_(V,ht,ut,f.root.position,Le,Pe),y.root.visible=Rt[6]>0&&Y<108&&xt<.4,y.root.position.set(4.8*Math.sin(ht*.67),-5.5+Math.sin(ht*1.9)*1.56,-3),y.root.rotation.y=Math.cos(ht*.67)>0?-.55:-2.59,y.prop.rotation.x+=ut*17;const W=V.data.buildings[1];for(let I=0;I<W;I++){if(!C[I]){const St=y.root.clone();e.add(St),C.push(St)}const N=C[I],st=ht*.47+I*1.72;N.position.set(4.84*Math.cos(st),-9-I*2.87+1.62*Math.sin(st*1.35),-2.8),N.rotation.set(0,Math.sin(st)<0?-.55:-2.59,.16*Math.sin(st)),N.children[1].rotation.x+=ut*21,N.visible=y.root.visible}for(let I=W;I<C.length;I++)C[I].visible=!1;H.visible=gt.age<1.25,H.visible&&(H.position.set(gt.x,-gt.d/Vn,.2),H.scale.setScalar(gt.age*gt.range/1.25),H.material.opacity=.95-gt.age*.73),u(ht,un,hi,Le,Pe,P*Jt),h(ht,un,hi,Le,Pe,P*Jt,f.root.position,mt,O),L(nt===2||nt===4,ht,Y,ct)}function Nt(V){return Ht.set(V.x,-V.d/Vn,Pn(-3.22,-.4,xt)).project(n),[(Ht.x+1)*ie/2,(1-Ht.y)*P/2]}return{draw:Z,resize:vt,project:Nt}}class D1{start(){if(this.ctx){this.blocked||this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain();const n=e.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=8,this.master.connect(n).connect(e.destination);const s=this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=s.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;const a=(o,l)=>{const c=e.createBufferSource(),h=e.createBiquadFilter(),u=e.createGain();return c.buffer=s,c.loop=!0,h.type="lowpass",h.frequency.value=o,h.Q.value=l,u.gain.value=0,c.connect(h).connect(u).connect(this.master),c.start(0,Math.random()*2),{s:c,filter:h,g:u}};this.surf=a(510,1.3),this.motor=a(98,8),this.deep=a(126,4),this.sync()}sync(){if(!this.ctx)return;const t=this.ctx,e=this.blocked||this.muted?0:this.volume;this.master.gain.setValueAtTime(e||0,t.currentTime),this.blocked?t.suspend().catch(()=>{}):t.state==="suspended"&&t.resume().catch(()=>{})}mix(t,e){if(!this.ctx||this.blocked)return;const n=this.ctx.currentTime;n-(this.last||-1)<.06||(this.last=n,this.deep.g.gain.setTargetAtTime(.27+.06*Math.sin(n*.31),n,.18),this.surf.g.gain.setTargetAtTime((.21+.11*Math.sin(n*1.51))*Math.exp(-t*.046),n,.15),this.motor.g.gain.setTargetAtTime(.07+e*.16,n,.06),this.motor.filter.frequency.setTargetAtTime(80+e*64+Math.sin(n*22)*7,n,.08),e>.25&&Math.random()<.38&&this.hit(380+Math.random()*240,910,.062,.014))}hit(t,e,n,s,r=0,a=!1){const o=this.ctx,l=o.currentTime+r,c=a?o.createBufferSource():o.createOscillator(),h=o.createGain(),u=o.createBiquadFilter();a&&(c.buffer=this.noise,u.type="bandpass",u.Q.value=1.8);const f=a?u.frequency:c.frequency;f.setValueAtTime(t,l),f.exponentialRampToValueAtTime(e,l+n),h.gain.setValueAtTime(1e-5,l),h.gain.linearRampToValueAtTime(s,l+.004),h.gain.exponentialRampToValueAtTime(1e-5,l+n),a?c.connect(u).connect(h):c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.01)}fx(t){if(!this.ctx||this.blocked||this.muted)return;const e=this.hit.bind(this);switch(t){case"weld":for(let n=0;n<8;n++)e(4600,1140,.14,.16,.09+n*.114,!0);e(400,72,.52,.46,.88,!0),e(110,36,.48,.31,1.02),e(830,286,.25,.32,1.03,!0);break;case"perfect":e(2630,1860,.18,.31,0,!0),e(320,111,.17,.3),e(1670,1430,.24,.067,.065);break;case"ping":e(1240,1140,.43,.14),e(1180,1140,.56,.052,.22),e(1150,1140,.65,.022,.42);break;case"zip":e(2700,180,.63,.93,0,!0),e(180,46,.35,.28),e(560,1230,.19,.16,.033,!0);break;case"latch":e(160,38,.4,.52),e(1720,175,.24,.72,.023,!0),e(706,680,.19,.12,.03),e(130,67,.18,.23,.081);break;case"sell":for(let n=0;n<6;n++){const s=2600+Math.random()*870;e(s,s*.99,.236,.068,n*.06),e(s*1.47,s*1.45,.092,.044,n*.06),e(5120,2e3,.09,.16,n*.06,!0)}break;case"slip":e(980,87,.56,.46,0,!0);break;case"click":e(1700,480,.081,.37,0,!0),e(826+Math.random()*160,480,.054,.056);break;default:e(540,130,.074,.132),e(1540,362,.07,.13,0,!0)}}}class I1{busy=!1;muted=!1;sync(){}happy(){}ad(){}}const U1={A:[83,"M0 90 21 0H62L83 90H55L52 73H30L27 90ZM33 54H49L41 16Z"],B:[72,"M0 0H57L69 10V36L61 44 72 53V79L60 90H0ZM26 19V35H43V19ZM26 54V71H45V54Z"],Y:[78,"M0 0H29L39 32 50 0H78L52 56V90H25V56Z"],S:[69,"M2 11 14 0H57L68 10V29H42V19H27V34L57 38 68 48V79L57 90H12L0 80V61H26V71H42V56L13 52 2 42Z"],L:[61,"M0 0H27V68H61V90H0Z"],R:[76,"M0 0H59L71 11V50L60 59 76 90H46L34 62H27V90H0ZM27 20V42H45V20Z"],E:[62,"M0 0H61V20H27V34H57V54H27V70H62V90H0Z"]};function iu(i,t,e,n,s){let r=0,a="";for(const o of i){const[l,c]=U1[o];a+='<path transform="translate('+r+' 0)" d="'+c+'"/>',r+=l+6}return`<g transform="translate(${n} ${s}) scale(${e})" fill-rule="evenodd" stroke-linejoin="round">
    <defs><g id="${t}">${a}</g></defs>
    <use href="#${t}" fill="#031a32" stroke="#031a32" y="10" stroke-width="18"/>
    <use href="#${t}" fill="#092d4b" stroke="#092d4b" stroke-width="16"/>
    <use href="#${t}" fill="${t==="ice"?"#2979a1":"#b9450b"}" stroke="#071e36" stroke-width="3.5" y="6"/>
    <use href="#${t}" fill="url(#${t}Fill)" stroke="url(#${t}Edge)" stroke-width="2.6"/>
  </g>`}const N1=`<svg role="img" aria-label="Abyssal Reel" viewBox="0 0 600 287" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="iceFill" x2="0" y2="1"><stop stop-color="white"/><stop offset=".5" stop-color="#f1fdff"/><stop offset=".52" stop-color="#cff5ff"/><stop offset="1" stop-color="#7cdefa"/></linearGradient>
 <linearGradient id="iceEdge" x2="0" y2="1"><stop stop-color="white"/><stop offset=".6" stop-color="white"/><stop offset="1" stop-color="#50b7dc"/></linearGradient>
 <linearGradient id="sunFill" x2="0" y2="1"><stop stop-color="#fff18a"/><stop offset=".46" stop-color="#ffd739"/><stop offset=".49" stop-color="#ffbf0c"/><stop offset="1" stop-color="#ff8515"/></linearGradient>
 <linearGradient id="sunEdge" x2="0" y2="1"><stop stop-color="#fff996"/><stop offset=".56" stop-color="#ffe74a"/><stop offset="1" stop-color="#ffb12c"/></linearGradient>
 <linearGradient id="red" x2=".4" y2="1"><stop stop-color="#ff7742"/><stop offset=".51" stop-color="#ff3829"/><stop offset="1" stop-color="#bb1831"/></linearGradient>
 <path id="flare" d="M0 -25 Q2 -2 20 0 Q2 2 0 25 Q-2 2 -20 0 Q-2 -2 0 -25" fill="white"/>
</defs>
<g transform="translate(57,15) skewX(-8)">
${iu("ABYSSAL","ice",1,0,0)}
${iu("REEL","sun",1.48,7,99)}
</g>
<g transform="translate(497 179) rotate(27)" stroke="#06213c" stroke-width="8" stroke-linejoin="round">
 <path d="M-8 -43Q-54 -85 1 -83T5 -46" fill="none" stroke-width="16"/>
 <path d="M-8 -43Q-54 -85 1 -83T5 -46" fill="none" stroke="#9ec2cf" stroke-width="5"/>
 <path d="M-60 52V-6A60 60 0 0 1 60 -6V52H20V-6A20 20 0 0 0 -20 -6V52Z" transform="translate(1 6)" fill="#061731" stroke-width="15"/>
 <path d="M-60 52V-6A60 60 0 0 1 60 -6V52H20V-6A20 20 0 0 0 -20 -6V52Z" fill="url(#red)"/>
 <path d="M-50 0A48 48 0 0 1 -5 -55" stroke="#ffa373" stroke-width="7" stroke-linecap="round" fill="none"/>
 <path d="M-60 19H-20V53H-60ZM20 19H60V53H20Z" fill="url(#iceFill)" stroke-width="6"/>
 <path d="M-57 43H-23V50H-57ZM23 43H57V50H23Z" fill="#5e92b0" stroke="none"/>
</g>
<use href="#flare" x="98" y="14"/><use href="#flare" x="400" y="123"/><use href="#flare" transform="translate(155 230) scale(.65)"/>
</svg>`,Gt=i=>document.getElementById(i),su=i=>le("coin")+ye(i),Ke=(i,t,e="",n="")=>'<button class="'+e+'" data-action="'+i+'" '+n+">"+t+"</button>",Wo=i=>"<kbd>"+i+"</kbd>",ke=(i,t)=>{Gt(i).textContent!==String(t)&&(Gt(i).textContent=t)};function Zn(i){Gt("toast").textContent=i,Gt("toast").hidden=!1,clearTimeout(Zn.timer),Zn.timer=setTimeout(()=>Gt("toast").hidden=!0,2200)}function F1(){Gt("logo").innerHTML=N1,Mf(),Gt("hud").innerHTML=`
    <div class="vitals glass">
      <span class="power" id="power">${le("bolt")}<span id="energy"></span></span>
      <span>${le("cargo")}<span id="capacity"></span></span>
      <span class="money">${le("coin")}<span id="cash"></span></span>
    </div>
    <button id="refill" data-action="refill">${le("film")} Refill battery</button>
    <div class="depth glass"><b id="zone"></b><div><strong id="depth"></strong> <span id="limit"></span></div>
      <div class="track"><div id="depthFill"></div></div>
    </div>
    <span id="tide"></span>
    <div class="reticle" id="aim"><div></div><span id="targetName"></span></div>
    <div class="status-line"><span id="streak"></span><span id="extra"></span></div>
    <div id="pointer" hidden></div>
    <div id="returning">Winching to surface</div>
    <div id="leftBtns">${Ke("return",le("up")+'<span id="dockName"></span>'+Wo("R"))}${Ke("index",le("book")+"<span>Index</span>")}</div>
    <div id="joystick" aria-label="Steer and dive"><div></div></div>
    <div id="actions">
      ${Ke("sonar",le("sonar")+'<span id="ping">Sonar</span>'+Wo("E"))}
      ${Ke("fire",le("magnet")+'<span id="fireLabel">Magnet</span>'+Wo("Space"),"gold")}
    </div>
    <div id="hint" class="glass"></div>
    <div id="reel" class="glass">
      <div class="row"><b id="itemName"></b><strong id="percentage"></strong></div>
      <div id="method"></div>
      <div id="rail"><span id="lock"></span><i id="weight"></i></div>
      <div class="track"><div id="fill"></div></div>
      <div id="how"></div>
    </div>`}function df(i,t,e){const n=i.data,s=i.phase==="return",r=i.target,a=Oe[r?.id],o=i.reel;ke("cash",ye(n.cash)),ke("energy",Math.ceil(i.battery*100)+"%"),ke("capacity",n.cargo.length+" / "+i.capacity),Gt("power").classList.toggle("low",i.battery<=.25),ke("zone",ci[i.zone]),ke("limit","/ "+ye(i.limit)+" m"),ke("depth",ye(i.d)+" m"),Gt("depthFill").style.width=i.d/i.limit*100+"%";const l=Math.ceil(i.tideLeft);if(Gt("streak").hidden=i.streak<2,ke("streak",i.streak+"× streak  ·  +"+i.streakBonus+"%"),ke("extra",n.magnet>0?"Power winch · "+Math.ceil(n.magnet)+"s":""),Gt("extra").hidden=!n.magnet,Gt("pointer").hidden=!0,i.tracked!=null&&i.phase==="pilot"){const g=i.spots.filter(p=>!p.taken&&!p.vault&&p.id===i.tracked),v=p=>Math.hypot(p.x-i.x,(p.d-i.d)/6),m=g.reduce((p,b)=>!p||v(b)<v(p)?b:p,null);if(m){const p=m.x-i.x,b=(m.d-i.d)/6,S=["→","↘","↓","↙","←","↖","↑","↗"][(8+Math.round(Math.atan2(b,p)*4/Math.PI))%8],y=m.d>i.limit?"Upgrade hull":m.hidden&&!m.seen&&v(m)<i.sonarRange?"Ping sonar":Math.round(v(m)*6)+" m";ke("pointer",S+" "+Oe[i.tracked].name+" · "+y),Gt("pointer").hidden=!1}}if(i.pin!=null&&i.phase==="pilot"){const g=i.vaults[i.pin];if(g.opened)i.pin=null;else{const v=g.x-i.x,m=(g.d-i.d)/6,p=["→","↘","↓","↙","←","↖","↑","↗"][(8+Math.round(Math.atan2(m,v)*4/Math.PI))%8];ke("pointer",p+" "+g.name+" · "+Math.round(Math.hypot(v,m)*6)+" m"),Gt("pointer").hidden=!1}}ke("tide",i.tide?i.condition[0]+"  •  "+Math.floor(l/60)+":"+String(l%60).padStart(2,"0"):""),Gt("refill").hidden=i.battery>.65||i.phase!=="pilot",Gt("returning").hidden=!s;const c=i.phase==="pilot";Gt("leftBtns").hidden=Gt("joystick").hidden=!c,Gt("actions").hidden=s,ke("dockName",i.d>8?"Winch up":"Dock");const h=Math.max(0,(i.sonarCooldown??4.5)-i.sonar.age);ke("ping",h?h.toFixed(1)+"s":"Sonar");const u=document.querySelector('[data-action="sonar"]');if(u.disabled=!!h,u.hidden=!c,ke("fireLabel",c?"Magnet":o?.kind==="Safe"?"Tap":o?.kind==="Jet"?"Jet":"Reel"),document.querySelector('[data-action="fire"]').classList.toggle("active",e.held),Gt("aim").hidden=!r||!c||i.full&&!r.vault,!Gt("aim").hidden){const[g,v]=t.project(r),m=v<innerHeight*.255;Gt("aim").classList.toggle("below",m),Gt("aim").hidden=v<20||v>innerHeight-20,Gt("aim").style.left=g+"px",Gt("aim").style.top=v+"px",Gt("aim").style.setProperty("--tier",yi[a.rarity]),ke("targetName",r.vault?i.vaults[r.vault-1].name:a.name),Gt("targetName").style.marginLeft=2*(Math.max(87,Math.min(innerWidth-87,g))-g)+"px"}Gt("reel").hidden=!o,o&&(ke("itemName",r.vault?i.vaults[r.vault-1].name:a.name+" · "+Ga[a.rarity]),ke("method",({Quick:"Quick reel",Balance:"Balance tension",Safe:"Crack the lock",Jet:"Water jet",Giant:"Heavy lift"}[o.kind]||"Magnetic lock")+(o.stages>1?" · "+o.stage+" / "+o.stages:"")),Gt("reel").dataset.kind=o.kind,Gt("itemName").style.color=yi[a.rarity],ke("percentage",Math.min(100,Math.floor(o.progress*100))+"%"),Gt("lock").style.left=(o.lock-o.width*.5)*100+"%",Gt("lock").style.width=o.width*100+"%",Gt("weight").style.left=o.goal*100+"%",Gt("reel").classList.toggle("off",!o.hit),Gt("fill").style.width=Math.min(100,o.progress*100)+"%",ke("how",o.assist?"Hold to reel in your first catch":o.hint||"Hold right · Release left"));const f=document.body.classList.contains("touch");let d="";if(c)if(r?.vault&&!i.full)d=i.vaults[r.vault-1].requirements;else if(i.full)d="Cargo full · Winch up to sell";else if(i.d>=i.limit)d=i.limit===5e3?"Maximum depth · 5,000 m":"Depth limit · Upgrade your hull at dock";else if(r&&i.first&&r.first)d=f?"Hold MAGNET to salvage":"Hold SPACE or click to salvage";else if(i.signal&&!r)d=f?"Hidden signal · Tap Sonar":"Hidden signal · E for sonar";else if(!r&&i.nearest&&i.tracked==null&&i.pin==null){const g=i.nearest,v=g.x-i.x,m=(g.d-i.d)/6,p=Math.round(Math.atan2(m,v)*4/Math.PI);d=["→","↘","↓","↙","←","↖","↑","↗"][(8+p)%8]+"  Relic  "+Math.round(Math.hypot(v,m)*6)+" m"}else!r&&i.tracked==null&&i.pin==null?d="Use sonar or return to dock":i.d<4&&(d=f?"Use the stick to dive":"WASD or arrows to dive");Gt("hint").hidden=!d,ke("hint",d)}function O1(i){return`<div class="guide">${[["down","Explore the canyon",i?"Drag the left stick to steer.":"Steer with WASD or the arrow keys."],["sonar","Reveal hidden relics",(i?"Tap Sonar":"Press E")+" when you see a hidden signal. Move close to lock onto a find."],["magnet","Fire and reel",(i?"Hold Magnet":"Hold Space or click a nearby relic")+" to launch. Keep the diamond inside the lock. Hold to move right and release to move left."],["anchor","Sell at the mothership","Your first chest sells automatically. After that, ascend or "+(i?"tap Winch up":"press R")+" to dock, recharge and sell. An empty battery triggers a free tow."],["vault","Unlock the vaults","Track sites from the Vaults tab. Collect the required relics, then aim at the vault and crack its locks."],["research","Research and evolve","Recover relics to earn research materials. Spend these and cash on a new hull or facilities. Missions and drone trips pay extra."],["star","Build a streak","Chain catches in one dive and keep the lock steady for perfect bonuses. Tap on the diamond for safes and pulse the jet for buried finds."],["ocean","Explore five oceans","Reach 5,000 m and recover 10 relics in your current ocean. Sell your cargo, then prestige in Oceans. You keep your ship and collection."]].map(([t,e,n])=>"<div>"+le(t)+"<div><b>"+e+"</b><small>"+n+"</small></div></div>").join("")}</div>${Ke("close","Got it","gold wide")}`}function B1(i,t,e){const n=Gt("modal");if(n.hidden=!t,!t){n.innerHTML="";return}const s=i.data;let r="",a="";t==="dock"&&(r="Mothership",a=c1(i,e)),t==="index"&&(r="Relic Museum",a=u1(i)),t==="help"&&(r="How to Play",a=O1(document.body.classList.contains("touch"))),t==="pause"&&(r="Paused",a=`<div class="stack"><p>${ci[i.zone]} · ${ye(i.d)} m<br>${i.condition.join(" · ")}</p>
    ${Ke("close","Resume","gold")}${Ke("help","How to play")}${Ke("index","Relic index")}${Ke("settings","Settings")}${Ke("home","Title screen")}</div>`),t==="settings"&&(r="Settings",a=`<div class="stack">
      <div class="row"><b>Sound effects</b>${Ke("audio",le(s.mute?"mute":"sound")+(s.mute?"Off":"On"))}</div>
      <label class="row">Volume<input aria-label="Volume" type="range" min="0" max="100" value="${Math.round(s.volume*100)}" id="volume"></label>
      <div><b>Graphics</b><div class="tabs quality">${[0,3,2,4,1].map(d=>Ke("quality-"+d,["Low","Auto","High","Med","Ultra"][d],d===s.quality?"chosen":"")).join("")}</div></div>
      <p>${i.temporary?"Storage unavailable · Session only":"Local autosave enabled"}<br>Deepest dive · ${ye(s.best)} m</p>
      ${Ke("close","Done","gold")}
    </div>`),t==="offline"&&(r="Drone report",a=`<div class="stack"><p>Your drone salvaged scrap while you were away.</p>
      ${Ke("claim","Collect "+su(s.offline),"gold")}${Ke("twice",le("film")+" Double to "+su(s.offline*2),"reward")}</div>`);const o=n.querySelector(".panel"),l=t==="dock"?t+"-"+fe.section:t==="index"?t+"-"+fe.shelf:t,c=o?.dataset.view===l,h=c?o.scrollTop:0,u=c?o.querySelector(".bay,.museum-list")?.scrollTop:0;n.innerHTML=`<section role="dialog" aria-label="${r}" aria-modal="true" data-view="${l}" class="panel ${t}">
    <header><h2>${r}</h2>${t==="dock"?n1(i):""}
    ${t==="offline"?"":Ke("close",le("close"),"round",'aria-label="Close"')}</header>
    ${a}
  </section>`,n.querySelector(".panel").scrollTop=h;const f=n.querySelector(".bay,.museum-list");f&&(f.scrollTop=u||0)}F1();const ln=new D1,Ai=[],Ns=new Set,Gi={x:0,y:0,held:!1},jn={x:0,y:0},vr=new Map;let Pr=null,Lr=null,kl=!1,Dr=performance.now(),Ir=Dr,ru=Dr,Ur=!1,Va=0,au=0;const Bt=new Gf((i,t)=>{(i==="zone"||i==="evolve"||i==="discovery")&&(Z_(i,t),i==="evolve"&&ln.fx("weld")),i==="perfect"&&ln.fx("perfect"),i==="fx"&&ln.fx(t),i==="happy"&&cn.happy(),i==="toast"&&Zn(t),i==="dock"&&(Ai.length=0,fe.section="sub",Nr("dock"),Ur=!!t,Fe.cargo.length||pf())}),Fe=Bt.data,bi=L1(Gt("sea"));Va=Fe.elapsed;const cn=new I1(Ya,Zn),hn=()=>Ai.at(-1);function pf(){Ur&&Bt.mode==="dock"&&hn()==="dock"&&!Fe.cargo.length&&Fe.elapsed-Va>=270&&cn.sdk&&(Va=Fe.elapsed,cn.ad("midgame")),Ur=!1}function Fi(i){Ur=!1,cn.ad("rewarded",()=>{Va=Fe.elapsed,i()})}const Ws=()=>!hn()&&Bt.mode==="play"&&!cn.busy&&!document.hidden;function kr(){Ns.clear(),Pr=Lr=null,Gi.held=!1,jn.x=jn.y=0,Gt("joystick").firstElementChild.style.transform=""}function Ya(){cn.busy&&kr(),document.body.classList.toggle("ads",!!cn.sdk),ln.volume=Fe.volume,ln.muted=Fe.mute||cn.muted,ln.blocked=cn.busy||document.hidden,ln.sync(),cn.sync(!hn()&&Bt.mode==="play");const i=document.querySelector('.tools [data-action="audio"]');i.innerHTML=le(ln.muted?"mute":"sound"),i.setAttribute("aria-label",ln.muted?"Unmute sound":"Mute sound")}function Ee(){const i=Bt.mode==="play";Gt("home").hidden=Bt.mode!=="home",Gt("hud").hidden=!i,document.body.classList.toggle("play",i),document.querySelector(".tools").hidden=!!hn(),document.querySelector('[data-action="pause"]').hidden=!i,Gt("hud").inert=Gt("home").inert=!!hn(),B1(Bt,hn(),kl),Ya()}function Nr(i){Gt("toast").hidden=!0,i==="index"&&(fe.display=Fe.found.at(-1)??0,fe.shelf=0),kr(),Ai.push(i),Ee()}function mf(){kr(),Ai.length=0,Ur=!1,Bt.launch(fe.entry),Ee(),df(Bt,bi,Gi),Bt.temporary&&Zn("Storage unavailable · Session only")}function Hl(){if(hn()!=="offline"){if(hn()==="dock"){mf();return}Ai.pop(),Ee()}}function ou(i){Fe.cash+=Fe.offline*i,Fe.offline=0,Bt.save(),ln.fx("sell"),Ai.pop(),Ee()}function Vl(i){if(cn.busy)return;if(ln.start(),["audio","fire","sonar","return"].includes(i)||ln.fx("press"),["index","pause","settings","help"].includes(i)){Nr(i);return}const[t,e]=i.split("-");["port","shelf","vault","view"].includes(t)&&(Gt("toast").hidden=!0);const n=Number(e);if(t==="track"){Bt.tracked=Bt.tracked===n?null:n,Bt.pin=null,Zn(Bt.tracked===null?"Tracker cleared":"Relic tracked · Follow the marker during your dive"),Ee();return}if(t==="view"){fe.display=n,Ee();return}if(t==="shelf"){fe.shelf=n,Ee();return}if(hn()==="dock"){if(t==="port"){fe.section=e,Ee();return}if(t==="vault"){fe.vault=n,Ee();return}if(t==="pin"){Bt.tracked=null,Bt.pin=Bt.pin===n?null:n,fe.section="sub",Zn(Bt.pin==null?"Tracker cleared":"Tracking "+Bt.vaults[n].name),Ee();return}if(t==="instant"){Fi(()=>{Bt.collectDrone(n,!0),Ee()});return}const s={facility:"build",mission:"claimMission",send:"sendDrone",collect:"collectDrone",ocean:"travel",prestige:"ascend"};if(Object.hasOwn(s,t)){Bt[s[t]](n),(t==="ocean"||t==="prestige")&&(fe.entry=0),Ee();return}}if(i.startsWith("buy-")){Bt.purchase(Number(i.slice(4)),kl),Ee();return}if(i.startsWith("quality-")){Fe.quality=Number(i.slice(8)),bi.resize(Fe.quality),Bt.save(),Ee();return}switch(i){case"play":mf();break;case"home":Ai.length=0,Bt.mode="home",Bt.reset(),Bt.save(),Ee();break;case"close":Hl();break;case"one":case"max":kl=i==="max",Ee();break;case"audio":Fe.mute=!Fe.mute,Bt.save(),Ee(),ln.fx("press");break;case"sell":Bt.sell(),Ee(),pf();break;case"cargoBoost":Fi(()=>{Bt.boostCargo(),Ee()});break;case"magnetBoost":Fi(()=>{Bt.boostMagnet(),Ee()});break;case"double":Fi(()=>{Bt.sell(2),Ee()});break;case"claim":ou(1);break;case"twice":Fi(()=>ou(2));break;case"refill":Fi(()=>{Bt.battery=1,Zn("Battery recharged")});break;case"tide":Fi(()=>{Fe.golden=300,Bt.save(),Ee(),Zn("Golden tide · All relics visible · +50% sales")});break;case"return":Ws()&&Bt.recall();break;case"sonar":Ws()&&Bt.ping();break}}function gf(i){const t=Gt("joystick"),e=t.getBoundingClientRect(),n=i.clientX-e.left-e.width/2,s=i.clientY-e.top-e.height/2,r=e.width*.32,a=Math.max(Math.hypot(n,s),r);jn.x=n/a,jn.y=s/a,t.firstElementChild.style.transform="translate("+jn.x*r+"px,"+jn.y*r+"px)"}document.body.classList.toggle("touch",matchMedia("(pointer:coarse)").matches);document.addEventListener("pointerdown",i=>{if(!(cn.busy||i.button!==0)&&(vr.set(i.pointerId,i.target.closest("button")),vr.size>12&&vr.delete(vr.keys().next().value),i.pointerType==="touch"?document.body.classList.add("touch"):i.pointerType==="mouse"&&i.target===Gt("sea")&&document.body.classList.remove("touch"),ln.start(),!!Ws())){if(i.target.closest("#joystick")){Lr=i.pointerId,Gt("joystick").setPointerCapture(i.pointerId),gf(i);return}if(i.target.closest("button")?.dataset.action==="fire"||i.target===Gt("sea")){Pr=i.pointerId,i.target.setPointerCapture(i.pointerId);const t=i.target===Gt("sea")?e=>{const[n,s]=bi.project(e);return Math.hypot(n-i.clientX,s-i.clientY)}:null;Bt.fire(t)}}});document.addEventListener("pointermove",i=>{i.pointerId===Lr&&gf(i)});function vf(i){Pr===i.pointerId&&(Pr=null),Lr===i.pointerId&&(Lr=null,jn.x=jn.y=0,Gt("joystick").firstElementChild.style.transform="")}addEventListener("pointerup",vf);addEventListener("pointercancel",vf);document.addEventListener("click",i=>{const t=i.target.closest("button");i.detail&&i.pointerId!=null&&t!==vr.get(i.pointerId)||t&&!t.disabled&&(t.blur(),Vl(t.dataset.action))});document.addEventListener("input",i=>{i.target.id==="entry"&&(fe.entry=Number(i.target.value)),i.target.id==="volume"&&(Fe.volume=i.target.valueAsNumber/100,Ya(),Bt.save())});document.addEventListener("contextmenu",i=>i.preventDefault());const lu=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];addEventListener("keydown",i=>{if(cn.busy||i.metaKey||i.ctrlKey||i.altKey)return;const t=i.code;if(t==="Escape"||t==="KeyP"){i.preventDefault(),i.repeat||(hn()?Hl():Ws()&&Nr("pause"));return}if(t==="KeyM"&&!i.repeat){Vl("audio");return}if(t==="Tab"&&hn()==="dock"){i.preventDefault(),i.repeat||Hl();return}if(!hn()){if(Bt.mode==="home"){(t==="Space"||t==="Enter")&&document.activeElement===document.body&&(i.preventDefault(),i.repeat||Vl("play"));return}!Ws()||![...lu,"Space","KeyR","KeyE","Tab","KeyI"].includes(t)||(i.preventDefault(),!i.repeat&&(Ns.add(t),lu.includes(t)&&document.body.classList.remove("touch"),t==="Space"&&Bt.fire(),t==="KeyE"&&Bt.ping(),t==="KeyR"&&Bt.recall(),t==="KeyI"&&Nr("index"),t==="Tab"&&(Bt.d<=8&&Bt.phase==="pilot"?Bt.dock():Zn("Upgrades at the surface · R to winch up"))))}});addEventListener("keyup",i=>Ns.delete(i.code));addEventListener("blur",kr);function _f(){kr(),Bt.save(),Bt.mode==="play"&&!hn()&&!cn.busy&&Nr("pause")}document.addEventListener("visibilitychange",()=>{document.hidden&&_f(),Dr=Ir=performance.now(),Ya()});addEventListener("pagehide",_f);addEventListener("resize",()=>bi.resize(Fe.quality));function xf(i){requestAnimationFrame(xf);const t=i-Dr;if(t<1e3/60-.6)return;const e=qe((i-Ir)/1e3,0,.18);Ir=i,Dr+=t>100?t:Math.floor((t+.6)/(1e3/60))*(1e3/60),!(cn.busy||document.hidden)&&z1(e)}function z1(i,t){const e=Ws(),n=i;if(e){const s=(r,a)=>Number(Ns.has(r)||Ns.has(a));Gi.x=qe(s("KeyD","ArrowRight")-s("KeyA","ArrowLeft")+jn.x,-1,1),Gi.y=qe(s("KeyS","ArrowDown")-s("KeyW","ArrowUp")+jn.y,-1,1),Gi.held=Ns.has("Space")||Pr!==null,i*=j_();for(let r=i;r>0;r-=1/90)Bt.update(Math.min(r,1/90),Gi);Ir-ru>6e3&&(Bt.save(),ru=Ir)}if((e||Bt.mode!=="play")&&bi.draw(Bt,i),e&&Bt.mode==="play"&&df(Bt,bi,Gi),hn()==="dock"&&fe.section==="drones"&&(au+=i)>=.5){au=0;const s=Bt.expeditions;for(const r of document.querySelectorAll("[data-trip]")){const a=s[r.dataset.trip];if(a.remaining<=0){Ee();break}r.textContent=wc(a.remaining)}}J_(Bt,n,hn()),ln.mix(Bt.d,e?qe(Math.hypot(Bt.vx,Bt.vy)/8):0)}Fe.offline&&Ai.push("offline");bi.resize(Fe.quality);Ee();bi.draw(Bt,0);requestAnimationFrame(xf);
