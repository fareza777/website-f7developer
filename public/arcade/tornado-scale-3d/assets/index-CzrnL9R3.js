(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();let ph="disabled",bs=!1;const Qe={get environment(){return ph},get available(){return!1},async init(){return!1},get platformMuted(){return!1},onAdStart(s){},onAdEnd(s){},onPlatformMute(s){},loadingStart(){},loadingStop(){},gameplayStart(){bs||(bs=!0)},gameplayStop(){bs&&(bs=!1)},happytime(){},async requestAd(){return!0},dataGet(s){return null},dataSet(s,t){},dataRemove(s){}},ko="3.0.0",Gt=336,We=48,si=[{id:"city",name:"Sunny Block City",cashMul:1,weightMul:1,desc:"Parks, suburbs, industrial yards & downtown skyscrapers.",unlocked:()=>!0,req:"Default",badge:"#35d05a"},{id:"harbor",name:"Harbor & Container Port",cashMul:2.5,weightMul:1.35,desc:"x2.5 Cash · 1.35x Heavier! Ocean piers, fuel docks & Mega Cargo Ship.",unlocked:s=>s.bestTier>=5||s.rebirths>=1,req:"1 Storm Rebirth or Titan (40m)",badge:"#2e9df7"},{id:"apex",name:"Apex Megalopolis",cashMul:6.5,weightMul:1.85,desc:"x6.5 Cash · 1.85x Heavier! Dense glass supertalls, reactors & twin spires.",unlocked:s=>s.bestTier>=6||s.rebirths>=3,req:"3 Storm Rebirths or Apex (60m)",badge:"#a65cff"}],tn=[{name:"Dust Devil",min:1,a:16181192,b:11963730,accent:"#e9b765",dust:14268286,sky:[3117055,8375295,12905727],sunI:2.75,ambI:1.18,storm:0},{name:"Gale",min:4,a:15530495,b:5943014,accent:"#4cc3ff",dust:12769472,sky:[2523888,7389434,12511231],sunI:2.6,ambI:1.15,storm:.14},{name:"Twister",min:8,a:15660536,b:6454418,accent:"#3fd6c0",dust:12103838,sky:[2451652,6070230,11064040],sunI:2.4,ambI:1.1,storm:.3},{name:"Supercell",min:15,a:15920127,b:6967236,accent:"#a67cff",dust:11575753,sky:[2310543,5205685,10137307],sunI:2.15,ambI:1,storm:.52},{name:"Mega Cyclone",min:25,a:16771806,b:14243371,accent:"#ff7a45",dust:13211257,sky:[2503797,6316180,12426649],sunI:2.05,ambI:.98,storm:.7},{name:"Titan Vortex",min:40,a:16775382,b:14916372,accent:"#ffc928",dust:14729330,sky:[1845340,5525378,13216636],sunI:2.15,ambI:1,storm:.84},{name:"Apex Hurricane",min:60,a:14221296,b:1096065,accent:"#2ee8a5",dust:9101506,sky:[1257551,2778746,9029570],sunI:2.1,ambI:1,storm:.92},{name:"Solar Tempest",min:80,a:16774338,b:15744559,accent:"#ff5247",dust:15771253,sky:[4004925,9387599,15246450],sunI:2.25,ambI:1.02,storm:.96},{name:"Omega Singularity",min:100,a:16114687,b:9121013,accent:"#d27bff",dust:13082367,sky:[1445688,4401784,10386390],sunI:2.2,ambI:1,storm:1}],lr=[{id:"classic",name:"Tier Classic",swatch:["#7fcbff","#ffd83b"],desc:"Matches your current Tornado Tier",unlocked:()=>!0,req:"Default"},{id:"waterspout",name:"Ocean Spout",swatch:["#c4f8ff","#1696d2"],a:14220287,b:1480402,dust:9167615,unlocked:s=>s.bestTier>=1,req:"Reach Gale (4m)"},{id:"sandstorm",name:"Desert Gust",swatch:["#ffe5a3","#c87d28"],a:16772021,b:13139240,dust:14924399,unlocked:s=>s.absorbed>=300,req:"Absorb 300 objects"},{id:"emerald",name:"Emerald Gale",swatch:["#d1ffe6","#1ea866"],a:14483436,b:2009190,dust:8772008,unlocked:s=>s.bestTier>=3,req:"Reach Supercell (15m)"},{id:"volcanic",name:"Ember Cyclone",swatch:["#ffb880","#b8321a"],a:16765350,b:12071450,dust:10906200,unlocked:s=>s.bestTier>=4,req:"Reach Mega Cyclone (25m)"},{id:"solar",name:"Solar Gold",swatch:["#fffbe0","#f5a600"],a:16776419,b:16098816,dust:16769149,unlocked:s=>s.rebirths>=1,req:"Perform 1 Storm Rebirth"},{id:"aurora",name:"Aurora Vortex",swatch:["#7dffd4","#6b4dff"],a:12779497,b:7032319,dust:9368280,unlocked:s=>s.daily.streak>=3||s.rebirths>=2,req:"3-Day Streak or 2 Rebirths"},{id:"singularity",name:"Omega Plasma",swatch:["#f5c2ff","#7c1ff0"],a:16243711,b:8134640,dust:13147903,unlocked:s=>s.bestTier>=6||s.rebirths>=5,req:"Apex Hurricane (60m) or 5 Rebirths"}];function Bo(s){let t=0;for(let e=0;e<tn.length;e++)s>=tn[e].min-1e-6&&(t=e);return t}const ha=s=>1+.25*s+.0055*s*s+45e-6*s*s*s,Ho=s=>s<=40?s*.48+.3:19.5+(s-40)*.24,Qs=[{id:"size",name:"Funnel Size",icon:"size",base:18,growth:1.32,max:90,fx:s=>`${ha(s).toFixed(1)}m`,tip:"Grow bigger to lift heavier structures"},{id:"suction",name:"Suction Force",icon:"suction",base:32,growth:1.38,max:45,fx:s=>`${(100+s*8).toFixed(0)}% reach`,tip:"Pull objects from farther away"},{id:"speed",name:"Move Speed",icon:"speed",base:28,growth:1.42,max:35,fx:s=>`${(100+s*6).toFixed(0)}% speed`,tip:"Race across zones faster"},{id:"shred",name:"Shred Velocity",icon:"shred",base:45,growth:1.39,max:45,fx:s=>`${(100+s*9).toFixed(0)}% shred`,tip:"Spin & convert objects faster"},{id:"energy",name:"Energy Multiplier",icon:"energy",base:65,growth:1.35,max:80,fx:s=>`x${(1+s*.28).toFixed(2)} cash`,tip:"Earn more from every object"},{id:"minis",name:"Mini-Vortexes",icon:"minis",costs:[650,22e3,85e4,35e6,18e8,95e9],max:6,fx:s=>`${s} / 6 babies`,tip:"Autonomous baby tornados harvesting for you"},{id:"density",name:"Prop Density + Gold",icon:"density",base:180,growth:1.56,max:30,fx:s=>`${(100+s*10).toFixed(0)}% respawn · ${(3+s*1.1).toFixed(1)}% gold`,tip:"Faster respawns & more Golden Crates"},{id:"overdrive",name:"Supercell Overdrive",icon:"overdrive",base:2800,growth:2.05,max:20,fx:s=>s===0?"Locked":`x${(2+s*.3).toFixed(2)} cash · ${lo(s)}s CD`,tip:"Golden turbo storm burst"}],ua=[{id:"startSize",name:"Head Start",icon:"size",costs:[1,3,6,12,24,45],max:6,desc:"+2 starting Funnel Size levels after Rebirth",fx:s=>`+${s*2} start Lv`},{id:"autoBuy",name:"Auto-Upgrader",icon:"shred",costs:[3],max:1,desc:"Automatically buys affordable basic upgrades",fx:s=>s?"Unlocked":"Locked"},{id:"keepMinis",name:"Loyal Minis",icon:"minis",costs:[3,8,18,40,80,150],max:6,desc:"Keep Mini-Vortexes through Storm Rebirth",fx:s=>`Keep ${s}/6`},{id:"odExtend",name:"Storm Surge",icon:"overdrive",costs:[2,5,11,22,40],max:5,desc:"+3s Overdrive duration & +30% Overdrive cash",fx:s=>`+${s*3}s · +${s*30}%`},{id:"goldLuck",name:"Golden Radar",icon:"gold",costs:[2,4,9,18,35],max:5,desc:"+35% Golden Crate, Convoy & Landmark cash",fx:s=>`+${s*35}% gold`}],da=[{id:"rCash",name:"Vortex Core Density",icon:"cash",max:8,baseCash:1500,growth:4.5,durs:[120,300,900,1800,3600,7200,14400,28800],desc:"+25% Permanent Cash Multiplier across all Rebirths",fx:s=>`+${s*25}% cash`},{id:"rOffline",name:"Offline Storm Turbine",icon:"energy",max:6,baseCash:2500,growth:5,durs:[180,600,1800,3600,10800,21600],desc:"+15% Offline Rate & +2.5h Max Offline Cap (up to 23h!)",fx:s=>`${30+s*15}% · ${8+s*2.5}h`},{id:"rCombo",name:"Combo Stabilizer",icon:"speed",max:5,baseCash:4e3,growth:5.5,durs:[180,600,1800,5400,14400],desc:"+0.6s Combo window & unlocks x4.0 / x5.0 Mega Combos",fx:s=>`+${(s*.6).toFixed(1)}s · max x${(3+s*.4).toFixed(1)}`},{id:"rDash",name:"Dash Overcharger",icon:"dash",max:5,baseCash:3e3,growth:5,durs:[150,480,1500,3600,10800],desc:"-0.8s Vortex Dash cooldown & wider shockwave pull",fx:s=>`-${(s*.8).toFixed(1)}s CD`},{id:"rCores",name:"Core Condenser",icon:"rebirth",max:6,baseCash:15e3,growth:6,durs:[300,900,2400,5400,14400,28800],desc:"+20% more Storm Cores earned on every Rebirth",fx:s=>`+${s*20}% cores`},{id:"rMagnet",name:"Storm Magnetics",icon:"suction",max:6,baseCash:6e3,growth:5.2,durs:[240,720,1800,4800,10800,21600],desc:"+8% Permanent Move Speed & Suction Reach",fx:s=>`+${s*8}% spd/reach`}],fa=(s,t)=>Math.ceil(s.baseCash*Math.pow(s.growth,t)),Mc=(s,t)=>s.durs[Math.min(t,s.durs.length-1)],pa=s=>Math.floor(150*Math.pow(1.45,s)),lo=s=>Math.max(28,105-4*s),Go=12,mh=8,gh=.55,Vo={leaf:{name:"Leaf",minSize:1,value:1,mat:"soft"},cone:{name:"Traffic Cone",minSize:1,value:2,mat:"soft"},crate:{name:"Crate",minSize:1,value:3,mat:"wood"},hydrant:{name:"Fire Hydrant",minSize:1.6,value:6,mat:"metal"},fence:{name:"Fence",minSize:1.8,value:5,mat:"wood"},fuel:{name:"Fuel Barrel",minSize:2,value:18,mat:"metal",explosive:!0},barrel:{name:"Barrel",minSize:2.2,value:9,mat:"metal"},lamp:{name:"Streetlamp",minSize:2.6,value:14,mat:"metal"},bench:{name:"Bench",minSize:3,value:16,mat:"wood"},bin:{name:"Trash Bin",minSize:3.5,value:24,mat:"metal"},tree:{name:"Tree",minSize:4.5,value:48,mat:"wood"},fountain:{name:"Fountain",minSize:5.8,value:90,mat:"metal"},car:{name:"Car",minSize:6.5,value:105,mat:"metal"},shed:{name:"Shed",minSize:8.5,value:180,mat:"wood",shatter:1},truck:{name:"Truck",minSize:10.5,value:320,mat:"metal"},house:{name:"House",minSize:12.5,value:480,mat:"wood",shatter:1},container:{name:"Container",minSize:15.5,value:820,mat:"metal",shatter:1},silo:{name:"Silo",minSize:20.5,value:1750,mat:"metal",shatter:1,explosive:!0},crane:{name:"Crane",minSize:28,value:4800,mat:"metal",shatter:1},warehouse:{name:"Warehouse",minSize:33,value:8500,mat:"metal",shatter:1},skyscraper:{name:"Skyscraper",minSize:40,value:22e3,mat:"glass",shatter:1},lm_clock:{name:"Clock Tower",minSize:5.5,value:750,mat:"wood",shatter:1,landmark:1,bonus:"speed",bonusTxt:"+10% Move Speed"},lm_water:{name:"Water Tower",minSize:14,value:7500,mat:"metal",shatter:1,landmark:1,bonus:"suction",bonusTxt:"+15% Suction Reach"},lm_refin:{name:"Refinery Reactor",minSize:24,value:55e3,mat:"metal",shatter:1,landmark:1,explosive:!0,bonus:"shred",bonusTxt:"+20% Shred Speed"},lm_spire:{name:"Mega Spire",minSize:44,value:42e4,mat:"glass",shatter:1,landmark:1,bonus:"cash",bonusTxt:"+35% Run Cash"},lm_light:{name:"Harbor Lighthouse",minSize:6.5,value:1200,mat:"metal",shatter:1,landmark:1,bonus:"speed",bonusTxt:"+10% Move Speed"},lm_ship:{name:"Mega Cargo Ship",minSize:28,value:95e3,mat:"metal",shatter:1,landmark:1,bonus:"shred",bonusTxt:"+20% Shred Speed"},gold:{name:"Golden Crate",minSize:1,value:0,mat:"gold"}},Sr=[{size:2,name:"Explosive Fuel Barrels (Chain Blast!)"},{size:4.5,name:"Trees & Park Clock Tower"},{size:6.5,name:"Cars & Moving Traffic"},{size:10.5,name:"Heavy Trucks"},{size:12.5,name:"Suburban Houses"},{size:15.5,name:"Shipping Containers"},{size:20.5,name:"Explosive Industrial Silos"},{size:28,name:"Giant Cranes & Cargo Ships"},{size:40,name:"Downtown Skyscrapers!"},{size:44,name:"The Mega Spire Landmark!"}],Qi=[{minSize:6.5,zone:"suburb",label:"Suburbs Ready! (Cars & Houses)",r:120},{minSize:15.5,zone:"industrial",label:"Industrial Zone Ready! (Containers)",r:205},{minSize:40,zone:"downtown",label:"Downtown Ready! (Skyscrapers)",r:285}],yc={park:{name:"Park",bonus:"speed",val:.12,txt:"+12% Move Speed"},suburb:{name:"Suburb",bonus:"suction",val:.12,txt:"+12% Suction"},industrial:{name:"Industrial",bonus:"shred",val:.15,txt:"+15% Shred"},downtown:{name:"Downtown",bonus:"cash",val:.25,txt:"+25% Cash"}},tr=[{id:"first",name:"First Gust",desc:"Absorb your first object",icon:"leaf",test:s=>s.absorbed>=1},{id:"abs100",name:"Breezy",desc:"Absorb 100 objects",icon:"density",test:s=>s.absorbed>=100},{id:"abs1k",name:"Whirlwind",desc:"Absorb 1,000 objects",icon:"minis",test:s=>s.absorbed>=1e3},{id:"abs10k",name:"Unstoppable",desc:"Absorb 10,000 objects",icon:"shred",test:s=>s.absorbed>=1e4},{id:"combo3",name:"Frenzy Spin",desc:"Reach a x3.0 Combo Streak",icon:"speed",test:s=>s.bestCombo>=3},{id:"blast10",name:"Chain Reaction",desc:"Trigger 10 Fuel Chain Blasts",icon:"overdrive",test:s=>s.blasts>=10},{id:"lm1",name:"Monument Breaker",desc:"Destroy a Hero Landmark",icon:"crown",test:s=>s.landmarksCleared>=1},{id:"lm4",name:"City Demolisher",desc:"Destroy 4 Hero Landmarks",icon:"trophy",test:s=>s.landmarksCleared>=4},{id:"res1",name:"Storm Scientist",desc:"Complete 1 Timed Research",icon:"energy",test:s=>s.researchDone>=1},{id:"t1",name:"Gale Force",desc:"Evolve into a Gale",icon:"speed",test:s=>s.bestTier>=1},{id:"t2",name:"Twisted",desc:"Evolve into a Twister",icon:"size",test:s=>s.bestTier>=2},{id:"t3",name:"Supercell",desc:"Evolve into a Supercell",icon:"energy",test:s=>s.bestTier>=3},{id:"t4",name:"Mega Cyclone",desc:"Evolve into a Mega Cyclone",icon:"overdrive",test:s=>s.bestTier>=4},{id:"t5",name:"Titan Vortex",desc:"Become the Titan Vortex (40m)",icon:"crown",test:s=>s.bestTier>=5},{id:"t6",name:"Apex Hurricane",desc:"Reach Apex Hurricane (60m)",icon:"crown",test:s=>s.bestTier>=6},{id:"t7",name:"Solar Tempest",desc:"Reach Solar Tempest (80m)",icon:"overdrive",test:s=>s.bestTier>=7},{id:"t8",name:"Singularity",desc:"Reach Omega Singularity (100m)",icon:"crown",test:s=>s.bestTier>=8},{id:"gold10",name:"Gold Rush",desc:"Absorb 10 Golden Crates/Trucks",icon:"gold",test:s=>s.golds>=10},{id:"od",name:"Overdrive!",desc:"Trigger Supercell Overdrive",icon:"overdrive",test:s=>s.odUses>=1},{id:"minis4",name:"Storm Family",desc:"Own 4 Mini-Vortexes",icon:"minis",test:s=>s.lvls.minis>=4},{id:"sky",name:"Skyline Snatcher",desc:"Absorb a Skyscraper",icon:"trophy",test:s=>s.skyscrapers>=1},{id:"m1",name:"Millionaire Storm",desc:"Earn $1M in total",icon:"cash",test:s=>s.totalEarned>=1e6},{id:"b1",name:"Billion Gust",desc:"Earn $1B in total",icon:"cash",test:s=>s.totalEarned>=1e9},{id:"t1e12",name:"Trillion Tempest",desc:"Earn $1T in total",icon:"cash",test:s=>s.totalEarned>=1e12},{id:"reb1",name:"Reborn Storm",desc:"Perform a Storm Rebirth",icon:"rebirth",test:s=>s.rebirths>=1},{id:"reb5",name:"Eternal Tempest",desc:"Perform 5 Storm Rebirths",icon:"rebirth",test:s=>s.rebirths>=5}],bc=[1,1.5,2,3,4,5,8],Sc=[0,0,1,0,2,0,4],Ni=25,ma=(s,t=0)=>Math.floor(Math.pow(s/18e4,.45)*(1+.2*t)),li=.2;function le(s){if(!isFinite(s))return"∞";if(s<1e3)return Math.floor(s).toString();const t=["K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];let e=-1;for(;s>=1e3&&e<t.length-1;)s/=1e3,e++;return(s>=100?s.toFixed(0):s>=10?s.toFixed(1):s.toFixed(2))+t[e]}const Bi="tornadoScale3D_save_v1";function xh(){return{v:4,cash:0,totalEarned:0,runEarned:0,lvls:{size:0,suction:0,speed:0,shred:0,energy:0,minis:0,density:0,overdrive:0},cores:0,coresTotal:0,coreSkills:{startSize:0,autoBuy:0,keepMinis:0,odExtend:0,goldLuck:0},research:{rCash:0,rOffline:0,rCombo:0,rDash:0,rCores:0,rMagnet:0},activeResearch:null,researchDone:0,masteryLvl:0,masteryXp:0,dailyMissions:{day:"",items:[],chestClaimed:!1},autoBuyOn:!0,skin:"classic",map:"city",rebirths:0,absorbed:0,golds:0,blasts:0,landmarksCleared:0,skyscrapers:0,odUses:0,bestTier:0,bestCombo:1,runTier:0,questIdx:0,questProg:0,ach:{},daily:{last:"",streak:0},settings:{sound:!0,vol:.8,quality:"auto",theme:"light",hints:!0},hints:{},lastSeen:Date.now(),incomeRate:0,cash2x:0,odCd:0,playTime:0}}function Ec(s,t){if(!t||typeof t!="object")return s;for(const e of Object.keys(s)){if(!(e in t))continue;const n=s[e],i=t[e];n&&typeof n=="object"&&!Array.isArray(n)?s[e]=Ec(n,i):i===null&&n===null?s[e]=null:(typeof i==typeof n||n===null&&typeof i=="object")&&(s[e]=i)}return t.ach&&(s.ach={...t.ach}),t.hints&&(s.hints={...t.hints}),t.activeResearch&&typeof t.activeResearch=="object"&&(s.activeResearch={...t.activeResearch}),t.dailyMissions&&Array.isArray(t.dailyMissions.items)&&(s.dailyMissions={day:t.dailyMissions.day||"",items:t.dailyMissions.items.map(e=>({...e})),chestClaimed:!!t.dailyMissions.chestClaimed}),s}function _h(){let s=null;try{s=Qe.dataGet(Bi)}catch{}if(!s)try{s=localStorage.getItem(Bi)}catch{}const t=xh();if(s)try{const e=JSON.parse(s);Ec(t,e),t.coresTotal<t.cores&&(t.coresTotal=t.cores),t._loaded=!0}catch{}for(const e of["cash","totalEarned","runEarned","incomeRate"])(!isFinite(t[e])||t[e]<0)&&(t[e]=0);return Tc(t),t}function xe(s){s.lastSeen=Date.now();const t={...s};delete t._loaded;const e=JSON.stringify(t);try{localStorage.setItem(Bi,e)}catch{}try{Qe.dataSet(Bi,e)}catch{}}function vh(){try{localStorage.removeItem(Bi)}catch{}try{Qe.dataRemove(Bi)}catch{}}const Wo=Object.fromEntries(Qs.map(s=>[s.id,s])),Mh=Object.fromEntries(ua.map(s=>[s.id,s])),ga=Object.fromEntries(da.map(s=>[s.id,s]));function Xo(s,t){var e;return t>=s.max?1/0:s.costs?(e=s.costs[t])!=null?e:1/0:Math.ceil(s.base*Math.pow(s.growth,t))}function ds(s,t,e,n){let i=0,r=0;const a=n==="max"?1/0:n;for(;i<a&&t+i<s.max;){const o=Xo(s,t+i);if(n==="max"&&r+o>e)break;r+=o,i++}return n==="max"&&i===0&&t<s.max&&(i=1,r=Xo(s,t)),{n:i,cost:r,affordable:i>0&&r<=e}}function Hi(s=new Date){return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`}function wc(){const s=new Date;return s.setDate(s.getDate()-1),Hi(s)}function Tc(s){const t=Hi();if(s.dailyMissions&&s.dailyMissions.day===t&&s.dailyMissions.items.length===3)return;let e=0;for(let l=0;l<t.length;l++)e=(e<<5)-e+t.charCodeAt(l)|0;const n=Math.abs(e),i=1+Math.min(4,Math.floor(s.rebirths*.6)),r=[{kind:"absorb",target:150*i,label:`Absorb ${150*i} objects`,cores:1},{kind:"absorb",target:250*i,label:`Absorb ${250*i} objects`,cores:1},{kind:"veh",target:18*i,label:`Absorb ${18*i} Cars/Trucks`,cores:1}],a=[{kind:"dash",target:8,label:"Use Vortex Dash 8 times",cores:1},{kind:"blast",target:5,label:"Trigger 5 Fuel Chain Blasts",cores:1},{kind:"combo",target:2.5,label:"Reach a x2.5 Combo streak",cores:1}],o=[{kind:"gold",target:3,label:"Catch 3 Golden Crates/Trucks",cores:2},{kind:"lm",target:2,label:"Destroy 2 Hero Landmarks",cores:2},{kind:"od",target:2,label:"Trigger Overdrive 2 times",cores:2}],c=(l,h)=>({...l[(n+h)%l.length],prog:0,claimed:!1});s.dailyMissions={day:t,items:[c(r,0),c(a,1),c(o,2)],chestClaimed:!1}}class yh{constructor(){this.ctx=null,this.enabled=!0,this.platformMuted=!1,this.adMuted=!1,this.vol=.8,this.lastT={},this.wind=null}get audible(){return this.enabled&&!this.platformMuted&&!this.adMuted}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}this._build()}this.ctx.state==="suspended"&&!this.adMuted&&this.ctx.resume().catch(()=>{})}_build(){const t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.audible?this.vol:0;const e=t.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=12,e.ratio.value=4.5,e.attack.value=.003,e.release.value=.18,this.master.connect(e),e.connect(t.destination);const n=t.sampleRate*2.5;this.white=t.createBuffer(1,n,t.sampleRate);const i=this.white.getChannelData(0);for(let G=0;G<n;G++)i[G]=Math.random()*2-1;this.brown=t.createBuffer(1,n,t.sampleRate);const r=this.brown.getChannelData(0);let a=0;for(let G=0;G<n;G++)a=(a+.02*(Math.random()*2-1))/1.02,r[G]=a*3.6;this.rattle=t.createBuffer(1,n,t.sampleRate);const o=this.rattle.getChannelData(0);for(let G=0;G<n;G++)o[G]=Math.random()<.008?(Math.random()*2-1)*.9:o[Math.max(0,G-1)]*.86;const c=G=>{const Y=t.createBufferSource();return Y.buffer=G,Y.loop=!0,Y.start(0,Math.random()*1.5),Y},l=c(this.white),h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=820,h.Q.value=1;const u=t.createGain();u.gain.value=0,l.connect(h),h.connect(u),u.connect(this.master);const f=c(this.white),d=t.createBiquadFilter();d.type="bandpass",d.frequency.value=440,d.Q.value=8.5;const g=t.createGain();g.gain.value=0,f.connect(d),d.connect(g),g.connect(this.master);const M=c(this.white),m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=310,m.Q.value=6.5;const p=t.createGain();p.gain.value=0,M.connect(m),m.connect(p),p.connect(this.master);const v=c(this.brown),x=t.createBiquadFilter();x.type="lowpass",x.frequency.value=155;const _=t.createGain();_.gain.value=0,v.connect(x),x.connect(_),_.connect(this.master);const A=c(this.rattle),S=t.createBiquadFilter();S.type="bandpass",S.frequency.value=1250,S.Q.value=1.2;const T=t.createGain();T.gain.value=0,A.connect(S),S.connect(T),T.connect(this.master);const C=t.createOscillator();C.frequency.value=.23;const E=t.createGain();E.gain.value=135,C.connect(E),E.connect(d.frequency),C.start();const y=t.createOscillator();y.frequency.value=.11;const L=t.createGain();L.gain.value=220,y.connect(L),L.connect(h.frequency),y.start();const O=t.createOscillator();O.frequency.value=.37;const k=t.createGain();k.gain.value=90,O.connect(k),k.connect(m.frequency),O.start(),this.wind={hissBP:h,hissG:u,howlBP:d,howlG:g,howl2BP:m,howl2G:p,rumG:_,rumLP:x,debG:T,debBP:S}}_applyMaster(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.audible?this.vol:0,t,.04)}setEnabled(t){this.enabled=t,this._applyMaster()}setVolume(t){this.vol=t,this._applyMaster()}setPlatformMuted(t){this.platformMuted=t,this._applyMaster()}adPause(t){this.adMuted=t,this.ctx&&(t?(this.master.gain.value=0,this.ctx.suspend().catch(()=>{})):(this.ctx.resume().catch(()=>{}),this._applyMaster()))}setWind(t,e,n,i,r=0){if(!this.wind)return;const a=this.ctx.currentTime,o=this.wind,c=Math.min(t,70),l=n?1:0,h=Math.min(1,r/14);o.hissBP.frequency.setTargetAtTime(1250/(1+c*.065)+180+e*260+(i?300:0),a,.3),o.hissG.gain.setTargetAtTime(l*(.055+Math.min(.22,c*.006)+e*.06),a,.25),o.howlBP.frequency.setTargetAtTime(760/(1+c*.06)+95,a,.4),o.howlG.gain.setTargetAtTime(l*(.05+Math.min(.16,c*.005)+(i?.065:0)),a,.35),o.howl2BP.frequency.setTargetAtTime(520/(1+c*.055)+65,a,.45),o.howl2G.gain.setTargetAtTime(l*(.035+Math.min(.12,c*.004)+e*.04),a,.35),o.rumG.gain.setTargetAtTime(l*Math.min(.58,.05+c*.0135+(i?.1:0)),a,.4),o.debBP.frequency.setTargetAtTime(1500/(1+c*.035)+320,a,.25),o.debG.gain.setTargetAtTime(l*h*.16,a,.18)}_throttle(t,e){const n=performance.now();return this.lastT[t]&&n-this.lastT[t]<e?!1:(this.lastT[t]=n,!0)}_ok(){return this.ctx&&this.audible&&this.ctx.state==="running"}_noise(t,e,n,i,r,a=0,o=null,c=null){const l=this.ctx,h=l.currentTime+a,u=l.createBufferSource();u.buffer=c||this.white;const f=l.createBiquadFilter();f.type=e,f.frequency.setValueAtTime(n,h),f.Q.value=i,o&&f.frequency.exponentialRampToValueAtTime(o,h+t);const d=l.createGain();d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(r,h+Math.min(.018,t*.2)),d.gain.exponentialRampToValueAtTime(1e-4,h+t),u.connect(f),f.connect(d),d.connect(this.master),u.start(h,Math.random()*1.6),u.stop(h+t+.05)}_tone(t,e,n,i,r,a=0){const o=this.ctx,c=o.currentTime+a,l=o.createOscillator();l.type=t,l.frequency.setValueAtTime(e,c),n!==e&&l.frequency.exponentialRampToValueAtTime(n,c+i);const h=o.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(r,c+.005),h.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h),h.connect(this.master),l.start(c),l.stop(c+i+.05)}crunch(t,e=0){if(!this._ok()||!this._throttle("crunch",42))return;const n=1+e*.65;if(t==="soft"){this._noise(.11,"highpass",2600+Math.random()*1600,.8,.075);return}if(t==="wood"){for(let i=0;i<3;i++)this._noise(.055+Math.random()*.05,"bandpass",(540+Math.random()*750)/n,3.2,.24,i*.032);this._tone("sine",165/n,58/n,.16*n,.28*Math.min(1.5,n))}else{this._noise(.11*n,"bandpass",(2500+Math.random()*1300)/n,5.2,.2);for(let i=0;i<3;i++){const r=(360+Math.random()*760)/n;this._tone("square",r,r*.92,.11+Math.random()*.1,.036,Math.random()*.035)}e>.45&&this._tone("sine",115,42,.38,.38)}}whoosh(t=1){!this._ok()||!this._throttle("whoosh",80)||this._noise(.28,"bandpass",320*t,1.8,.17,0,2900*t)}coin(t=!1,e=1){if(!this._ok()||!this._throttle("coin",48))return;const n=Math.min(1.48,Math.max(.95,e)),i=((t?2400:1720)+Math.random()*320)*n;this._tone("triangle",i,i*1.02,.085,.075),this._tone("triangle",i*1.5,i*1.52,.15,.065,.045),t&&(this._tone("sine",i*2,i*2.04,.28,.06,.09),this._noise(.14,"highpass",6200,.9,.06,.04))}comboMilestone(t){if(!this._ok()||!this._throttle("cm",600))return;const e=360*(1+(t-1)*.35);this._noise(.36,"bandpass",e,2.2,.2,0,e*4.5),this._tone("triangle",e*2,e*3.2,.22,.09,.03)}spark(){!this._ok()||!this._throttle("spark",65)||this._noise(.075,"highpass",5400,.85,.055)}splash(){!this._ok()||!this._throttle("splash",130)||this._noise(.26,"bandpass",1550+Math.random()*700,1.3,.14,0,620)}convoyHorn(){this._ok()&&(this._tone("sawtooth",195,192,.28,.075),this._tone("sawtooth",246,242,.28,.065),this._tone("sawtooth",195,190,.45,.075,.34),this._tone("sawtooth",246,240,.45,.065,.34))}glassShatter(){if(!(!this._ok()||!this._throttle("glass",80))){for(let t=0;t<8;t++){const e=3400+Math.random()*4800;this._tone("triangle",e,e*.82,.055+Math.random()*.08,.055,t*.022)}this._noise(.32,"highpass",4200,1,.19)}}steelGroan(){!this._ok()||!this._throttle("groan",150)||(this._tone("sawtooth",148,86,.38,.1),this._tone("square",228,124,.3,.045,.04),this._noise(.22,"bandpass",1950,4.5,.16,.18))}blast(){!this._ok()||!this._throttle("blast",65)||(this._tone("sine",150,28,.55,.62),this._noise(.62,"lowpass",1050,.8,.54,0,95,this.brown),this._noise(.18,"bandpass",2600,1.4,.28),this._noise(.35,"highpass",4e3,.8,.12,.08))}dash(){this._ok()&&(this._tone("sine",190,52,.28,.35),this._noise(.48,"bandpass",260,1.5,.36,0,3400),this._tone("triangle",220,560,.2,.12,.02))}lightningCrack(){!this._ok()||!this._throttle("lcrack",450)||(this._noise(.09,"highpass",3200,.7,.28),this._noise(.22,"bandpass",1400,1.6,.22,.04,380))}thunderRoll(t=.28){!this._ok()||!this._throttle("thunder",2e3)||(this.lightningCrack(),this._noise(2.1,"lowpass",420,.8,.38,t,60,this.brown),this._tone("sine",66,26,1.3,.28,t))}boom(){if(this._ok()){this.lightningCrack(),this._tone("sine",128,26,1.7,.95),this._tone("sine",72,22,2.3,.65,.05),this._noise(2.8,"lowpass",640,.75,.9,0,68,this.brown);for(let t=0;t<6;t++)this._noise(.09+Math.random()*.2,"bandpass",320+Math.random()*950,1.5,.26,.1+Math.random()*.9)}}overdrive(){this._ok()&&(this.lightningCrack(),this._noise(1.3,"bandpass",180,2.2,.38,0,3600),this._tone("sawtooth",82,340,.95,.075),this._tone("sine",110,45,.5,.35))}click(){!this._ok()||!this._throttle("click",35)||this._tone("sine",960,640,.055,.11)}buy(){this._ok()&&(this._tone("triangle",920,1480,.11,.11),this._tone("sine",1480,1980,.14,.07,.05),this._noise(.14,"highpass",4200,.7,.045))}deny(){this._ok()&&this._tone("square",180,135,.15,.065)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const co="170",bh=0,$o=1,Sh=2,Ac=1,Rc=2,wn=3,qn=0,Le=1,$e=2,Xn=0,hi=1,ui=2,qo=3,Yo=4,Eh=5,ri=100,wh=101,Th=102,Ah=103,Rh=104,Ch=200,Ph=201,Lh=202,Dh=203,xa=204,_a=205,Ih=206,Uh=207,Nh=208,zh=209,Fh=210,Oh=211,kh=212,Bh=213,Hh=214,va=0,Ma=1,ya=2,Gi=3,ba=4,Sa=5,Ea=6,wa=7,Cc=0,Gh=1,Vh=2,$n=0,Wh=1,Xh=2,$h=3,qh=4,Yh=5,jh=6,Pc=7,Lc=300,Vi=301,Wi=302,Ta=303,Aa=304,mr=306,ms=1e3,ci=1001,Ra=1002,Ye=1003,Kh=1004,Ss=1005,hn=1006,Er=1007,Vn=1008,Rn=1009,Dc=1010,Ic=1011,gs=1012,ho=1013,di=1014,mn=1015,xs=1016,uo=1017,fo=1018,Xi=1020,Uc=35902,Nc=1021,zc=1022,un=1023,Fc=1024,Oc=1025,Oi=1026,$i=1027,po=1028,mo=1029,kc=1030,go=1031,xo=1033,er=33776,nr=33777,ir=33778,sr=33779,Ca=35840,Pa=35841,La=35842,Da=35843,Ia=36196,Ua=37492,Na=37496,za=37808,Fa=37809,Oa=37810,ka=37811,Ba=37812,Ha=37813,Ga=37814,Va=37815,Wa=37816,Xa=37817,$a=37818,qa=37819,Ya=37820,ja=37821,rr=36492,Ka=36494,Za=36495,Bc=36283,Ja=36284,Qa=36285,to=36286,Zh=3200,Jh=3201,Hc=0,Qh=1,Gn="",Ne="srgb",Yi="srgb-linear",gr="linear",ne="srgb",vi=7680,jo=519,tu=512,eu=513,nu=514,Gc=515,iu=516,su=517,ru=518,au=519,Ko=35044,zi=35048,Zo="300 es",Tn=2e3,cr=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wr=Math.PI/180,eo=180/Math.PI;function _s(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[s&255]+Ce[s>>8&255]+Ce[s>>16&255]+Ce[s>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Ae(s,t,e){return Math.max(t,Math.min(e,s))}function ou(s,t){return(s%t+t)%t}function Tr(s,t,e){return(1-e)*s+e*t}function ts(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,i,r,a,o,c,l){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],M=i[0],m=i[3],p=i[6],v=i[1],x=i[4],_=i[7],A=i[2],S=i[5],T=i[8];return r[0]=a*M+o*v+c*A,r[3]=a*m+o*x+c*S,r[6]=a*p+o*_+c*T,r[1]=l*M+h*v+u*A,r[4]=l*m+h*x+u*S,r[7]=l*p+h*_+u*T,r[2]=f*M+d*v+g*A,r[5]=f*m+d*x+g*S,r[8]=f*p+d*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(i*l-h*n)*M,t[2]=(o*n-i*a)*M,t[3]=f*M,t[4]=(h*e-i*c)*M,t[5]=(i*r-o*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ar.makeScale(t,e)),this}rotate(t){return this.premultiply(Ar.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ar.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ar=new Nt;function Vc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lu(){const s=hr("canvas");return s.style.display="block",s}const Jo={};function hs(s){s in Jo||(Jo[s]=!0,console.warn(s))}function cu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function uu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?gr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function An(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Qo=[.64,.33,.3,.6,.15,.06],tl=[.2126,.7152,.0722],el=[.3127,.329],nl=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Yi]:{primaries:Qo,whitePoint:el,transfer:gr,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Qo,whitePoint:el,transfer:ne,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let Mi;class du{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=hr("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fu=0;class Wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Rr(i[a].image)):r.push(Rr(i[a]))}else r=Rr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Rr(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pu=0;class De extends ji{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=ci,i=ci,r=hn,a=Vn,o=un,c=Rn,l=De.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=_s(),this.name="",this.source=new Wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Lc;De.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,A=(p+1)/2,S=(h+f)/4,T=(u+M)/4,C=(g+m)/4;return x>_&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=T/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=C/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=C/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-M)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mu extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new De(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends mu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xc extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gu extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class en{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],g=r[a+2],M=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=M;return}if(u!==M||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*M,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const A=Math.sqrt(x),S=Math.atan2(A,p*v);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A}const _=o*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+M*_,m===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cr.copy(this).projectOnVector(t),this.sub(Cr)}reflect(t){return this.sub(Cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cr=new P,sl=new en;class pi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),ws.subVectors(this.max,es),yi.subVectors(t.a,es),bi.subVectors(t.b,es),Si.subVectors(t.c,es),In.subVectors(bi,yi),Un.subVectors(Si,bi),Kn.subVectors(yi,Si);let e=[0,-In.z,In.y,0,-Un.z,Un.y,0,-Kn.z,Kn.y,In.z,0,-In.x,Un.z,0,-Un.x,Kn.z,0,-Kn.x,-In.y,In.x,0,-Un.y,Un.x,0,-Kn.y,Kn.x,0];return!Pr(e,yi,bi,Si,ws)||(e=[1,0,0,0,1,0,0,0,1],!Pr(e,yi,bi,Si,ws))?!1:(Ts.crossVectors(In,Un),e=[Ts.x,Ts.y,Ts.z],Pr(e,yi,bi,Si,ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vn=[new P,new P,new P,new P,new P,new P,new P,new P],an=new P,Es=new pi,yi=new P,bi=new P,Si=new P,In=new P,Un=new P,Kn=new P,es=new P,ws=new P,Ts=new P,Zn=new P;function Pr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Zn.fromArray(s,r);const o=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),c=t.dot(Zn),l=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const xu=new pi,ns=new P,Lr=new P;class mi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ns,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(Lr)),this.expandByPoint(ns.copy(t.center).sub(Lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new P,Dr=new P,As=new P,Nn=new P,Ir=new P,Rs=new P,Ur=new P;class xr{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dr.copy(t).add(e).multiplyScalar(.5),As.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(Dr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(As),o=Nn.dot(this.direction),c=-Nn.dot(As),l=Nn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const M=1/h;u*=M,f*=M,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Dr).addScaledVector(As,f),d}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),i=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,i,r){Ir.subVectors(e,t),Rs.subVectors(n,t),Ur.crossVectors(Ir,Rs);let a=this.direction.dot(Ur),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nn.subVectors(this.origin,t);const c=o*this.direction.dot(Rs.crossVectors(Nn,Rs));if(c<0)return null;const l=o*this.direction.dot(Ir.cross(Nn));if(l<0||c+l>a)return null;const h=-o*Nn.dot(Ur);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(t,e,n,i,r,a,o,c,l,h,u,f,d,g,M,m){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,f,d,g,M,m)}set(t,e,n,i,r,a,o,c,l,h,u,f,d,g,M,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),a=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-M*l,e[9]=-o*c,e[2]=M-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,M=l*u;e[0]=f+M*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=M+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,M=l*u;e[0]=f-M*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=M-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+M,e[1]=c*u,e[5]=M*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=M-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-M*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+M,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,vu)}lookAt(t,e,n){const i=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),zn.crossVectors(n,He),zn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),zn.crossVectors(n,He)),zn.normalize(),Cs.crossVectors(He,zn),i[0]=zn.x,i[4]=Cs.x,i[8]=He.x,i[1]=zn.y,i[5]=Cs.y,i[9]=He.y,i[2]=zn.z,i[6]=Cs.z,i[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],M=n[6],m=n[10],p=n[14],v=n[3],x=n[7],_=n[11],A=n[15],S=i[0],T=i[4],C=i[8],E=i[12],y=i[1],L=i[5],O=i[9],k=i[13],G=i[2],Y=i[6],X=i[10],J=i[14],W=i[3],rt=i[7],dt=i[11],St=i[15];return r[0]=a*S+o*y+c*G+l*W,r[4]=a*T+o*L+c*Y+l*rt,r[8]=a*C+o*O+c*X+l*dt,r[12]=a*E+o*k+c*J+l*St,r[1]=h*S+u*y+f*G+d*W,r[5]=h*T+u*L+f*Y+d*rt,r[9]=h*C+u*O+f*X+d*dt,r[13]=h*E+u*k+f*J+d*St,r[2]=g*S+M*y+m*G+p*W,r[6]=g*T+M*L+m*Y+p*rt,r[10]=g*C+M*O+m*X+p*dt,r[14]=g*E+M*k+m*J+p*St,r[3]=v*S+x*y+_*G+A*W,r[7]=v*T+x*L+_*Y+A*rt,r[11]=v*C+x*O+_*X+A*dt,r[15]=v*E+x*k+_*J+A*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],M=t[7],m=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+M*(+e*c*d-e*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],M=t[13],m=t[14],p=t[15],v=u*m*l-M*f*l+M*c*d-o*m*d-u*c*p+o*f*p,x=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,_=h*M*l-g*u*l+g*o*d-a*M*d-h*o*p+a*u*p,A=g*u*c-h*M*c-g*o*f+a*M*f+h*o*m-a*u*m,S=e*v+n*x+i*_+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=v*T,t[1]=(M*f*r-u*m*r-M*i*d+n*m*d+u*i*p-n*f*p)*T,t[2]=(o*m*r-M*c*r+M*i*l-n*m*l-o*i*p+n*c*p)*T,t[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*T,t[4]=x*T,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*T,t[6]=(g*c*r-a*m*r-g*i*l+e*m*l+a*i*p-e*c*p)*T,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*d+e*c*d)*T,t[8]=_*T,t[9]=(g*u*r-h*M*r-g*n*d+e*M*d+h*n*p-e*u*p)*T,t[10]=(a*M*r-g*o*r+g*n*l-e*M*l-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*T,t[12]=A*T,t[13]=(h*M*i-g*u*i+g*n*f-e*M*f-h*n*m+e*u*m)*T,t[14]=(g*o*i-a*M*i-g*n*c+e*M*c+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,M=a*h,m=a*u,p=o*u,v=c*l,x=c*h,_=c*u,A=n.x,S=n.y,T=n.z;return i[0]=(1-(M+p))*A,i[1]=(d+_)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+p))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(g+x)*T,i[9]=(m-v)*T,i[10]=(1-(f+M))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ei.set(i[0],i[1],i[2]).length();const a=Ei.set(i[4],i[5],i[6]).length(),o=Ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const l=1/r,h=1/a,u=1/o;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Tn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(o===Tn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===cr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Tn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*l,d=(n+i)*h;let g,M;if(o===Tn)g=(a+r)*u,M=-2*u;else if(o===cr)g=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=M,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new P,on=new Ot,_u=new P(0,0,0),vu=new P(1,1,1),zn=new P,Cs=new P,He=new P,rl=new Ot,al=new en;class ke{constructor(t=0,e=0,n=0,i=ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ke.DEFAULT_ORDER="XYZ";class _o{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mu=0;const ol=new P,wi=new en,yn=new Ot,Ps=new P,is=new P,yu=new P,bu=new en,ll=new P(1,0,0),cl=new P(0,1,0),hl=new P(0,0,1),ul={type:"added"},Su={type:"removed"},Ti={type:"childadded",child:null},Nr={type:"childremoved",child:null};class ye extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new P,e=new ke,n=new en,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ps.copy(t):Ps.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(is,Ps,this.up):yn.lookAt(Ps,is,this.up),this.quaternion.setFromRotationMatrix(yn),i&&(yn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(yn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Su),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ye.DEFAULT_UP=new P(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new P,bn=new P,zr=new P,Sn=new P,Ai=new P,Ri=new P,dl=new P,Fr=new P,Or=new P,kr=new P,Br=new ie,Hr=new ie,Gr=new ie;class cn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ln.subVectors(i,e),bn.subVectors(n,e),zr.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(bn),c=ln.dot(zr),l=bn.dot(bn),h=bn.dot(zr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Sn.x),c.addScaledVector(a,Sn.y),c.addScaledVector(o,Sn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Br.setScalar(0),Hr.setScalar(0),Gr.setScalar(0),Br.fromBufferAttribute(t,e),Hr.fromBufferAttribute(t,n),Gr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Br,r.x),a.addScaledVector(Hr,r.y),a.addScaledVector(Gr,r.z),a}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),bn.subVectors(t,e),ln.cross(bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),ln.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ai.subVectors(i,n),Ri.subVectors(r,n),Fr.subVectors(t,n);const c=Ai.dot(Fr),l=Ri.dot(Fr);if(c<=0&&l<=0)return e.copy(n);Or.subVectors(t,i);const h=Ai.dot(Or),u=Ri.dot(Or);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ai,a);kr.subVectors(t,r);const d=Ai.dot(kr),g=Ri.dot(kr);if(g>=0&&d<=g)return e.copy(r);const M=d*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ri,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return dl.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(dl,o);const p=1/(m+M+f);return a=M*p,o=f*p,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Vr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Et{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=ou(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vr(a,r,t+1/3),this.g=Vr(a,r,t),this.b=Vr(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Yt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Ae(Pe.r*255,0,255))*65536+Math.round(Ae(Pe.g*255,0,255))*256+Math.round(Ae(Pe.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,i=Pe.g,r=Pe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ne){Yt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,i=Pe.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Ls);const n=Tr(Fn.h,Ls.h,e),i=Tr(Fn.s,Ls.s,e),r=Tr(Fn.l,Ls.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Et;Et.NAMES=$c;let Eu=0;class gi extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=_s(),this.name="",this.blending=hi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=_a,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oe extends gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new P,Ds=new gt;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ko&&(t.usage=this.usage),t}}class qc extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yc extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wu=0;const Ze=new Ot,Wr=new ye,Ci=new P,Ge=new pi,ss=new pi,Ee=new P;class _e extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?Yc:qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Ge.min,ss.min),Ge.expandByPoint(Ee),Ee.addVectors(Ge.max,ss.max),Ge.expandByPoint(Ee)):(Ge.expandByPoint(ss.min),Ge.expandByPoint(ss.max))}Ge.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ee.fromBufferAttribute(o,l),c&&(Ci.fromBufferAttribute(t,l),Ee.add(Ci)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;const l=new P,h=new P,u=new P,f=new gt,d=new gt,g=new gt,M=new P,m=new P;function p(C,E,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(M),o[E].add(M),o[y].add(M),c[C].add(m),c[E].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,E=v.length;C<E;++C){const y=v[C],L=y.start,O=y.count;for(let k=L,G=L+O;k<G;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new P,_=new P,A=new P,S=new P;function T(C){A.fromBufferAttribute(i,C),S.copy(A);const E=o[C];x.copy(E),x.sub(A.multiplyScalar(A.dot(E))).normalize(),_.crossVectors(S,E);const L=_.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,E=v.length;C<E;++C){const y=v[C],L=y.start,O=y.count;for(let k=L,G=L+O;k<G;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?d=c[M]*o.data.stride+o.offset:d=c[M]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new Ot,Jn=new xr,Is=new mi,pl=new P,Us=new P,Ns=new P,zs=new P,Xr=new P,Fs=new P,ml=new P,Os=new P;class Pt extends ye{constructor(t=new _e,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Fs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Xr.fromBufferAttribute(u,t),a?Fs.addScaledVector(Xr,h):Fs.addScaledVector(Xr.sub(e),h))}e.add(Fs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(Is.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Is,pl)===null||Jn.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(fl.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=x;_<A;_+=3){const S=o.getX(_),T=o.getX(_+1),C=o.getX(_+2);i=ks(this,p,t,n,l,h,u,S,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const v=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);i=ks(this,a,t,n,l,h,u,v,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=x;_<A;_+=3){const S=_,T=_+1,C=_+2;i=ks(this,p,t,n,l,h,u,S,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const v=m,x=m+1,_=m+2;i=ks(this,a,t,n,l,h,u,v,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Tu(s,t,e,n,i,r,a,o){let c;if(t.side===Le?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===qn,o),c===null)return null;Os.copy(o),Os.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Os);return l<e.near||l>e.far?null:{distance:l,point:Os.clone(),object:s}}function ks(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Us),s.getVertexPosition(c,Ns),s.getVertexPosition(l,zs);const h=Tu(s,t,e,n,Us,Ns,zs,ml);if(h){const u=new P;cn.getBarycoord(ml,Us,Ns,zs,u),i&&(h.uv=cn.getInterpolatedAttribute(i,o,c,l,u,new gt)),r&&(h.uv1=cn.getInterpolatedAttribute(r,o,c,l,u,new gt)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};cn.getNormal(Us,Ns,zs,f.normal),h.face=f,h.barycoord=u}return h}class Cn extends _e{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(M,m,p,v,x,_,A,S,T,C,E){const y=_/T,L=A/C,O=_/2,k=A/2,G=S/2,Y=T+1,X=C+1;let J=0,W=0;const rt=new P;for(let dt=0;dt<X;dt++){const St=dt*L-k;for(let Bt=0;Bt<Y;Bt++){const se=Bt*y-O;rt[M]=se*v,rt[m]=St*x,rt[p]=G,l.push(rt.x,rt.y,rt.z),rt[M]=0,rt[m]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Bt/T),u.push(1-dt/C),J+=1}}for(let dt=0;dt<C;dt++)for(let St=0;St<T;St++){const Bt=f+St+Y*dt,se=f+St+Y*(dt+1),q=f+(St+1)+Y*(dt+1),et=f+(St+1)+Y*dt;c.push(Bt,se,et),c.push(se,q,et),W+=6}o.addGroup(d,W,E),d+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ue(s){const t={};for(let e=0;e<s.length;e++){const n=qi(s[e]);for(const i in n)t[i]=n[i]}return t}function Au(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function jc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const Ru={clone:qi,merge:Ue};var Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=Au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kc extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Tn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const On=new P,gl=new gt,xl=new gt;class Xe extends Kc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,gl,xl),e.subVectors(xl,gl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pi=-90,Li=1;class Lu extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(Pi,Li,t,e);i.layers=this.layers,this.add(i);const r=new Xe(Pi,Li,t,e);r.layers=this.layers,this.add(r);const a=new Xe(Pi,Li,t,e);a.layers=this.layers,this.add(a);const o=new Xe(Pi,Li,t,e);o.layers=this.layers,this.add(o);const c=new Xe(Pi,Li,t,e);c.layers=this.layers,this.add(c);const l=new Xe(Pi,Li,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zc extends De{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Du extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Xn});r.uniforms.tEquirect.value=e;const a=new Pt(i,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=hn),new Lu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const $r=new P,Iu=new P,Uu=new Nt;class Bn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$r.subVectors(n,e).cross(Iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($r),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Uu.getNormalMatrix(t),i=this.coplanarPoint($r).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new mi,Bs=new P;class vo{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],M=i[10],m=i[11],p=i[12],v=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+a,f+h,m+g,_+v).normalize(),n[3].setComponents(c-a,f-h,m-g,_-v).normalize(),n[4].setComponents(c-o,f-u,m-M,_-x).normalize(),e===Tn)n[5].setComponents(c+o,f+u,m+M,_+x).normalize();else if(e===cr)n[5].setComponents(o,u,M,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Bs.x=i.normal.x>0?t.max.x:t.min.x,Bs.y=i.normal.y>0?t.max.y:t.min.y,Bs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nu(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],M=u[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,u[f]=M)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const M=u[d];s.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class qe extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const v=p*f-a;for(let x=0;x<l;x++){const _=x*u-r;g.push(_,-v,0),M.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const x=v+l*p,_=v+l*(p+1),A=v+1+l*(p+1),S=v+1+l*p;d.push(x,_,S),d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.widthSegments,t.heightSegments)}}var zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fu=`#ifdef USE_ALPHAHASH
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
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gu=`#ifdef USE_AOMAP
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
#endif`,Vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ju=`#ifdef USE_IRIDESCENCE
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
#endif`,Ku=`#ifdef USE_BUMPMAP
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rd=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,od=`vec3 transformedNormal = objectNormal;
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
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sd=`#ifdef USE_GRADIENTMAP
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
}`,Ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Id=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Nd=`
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Od=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rf=`#ifdef USE_NORMALMAP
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
#endif`,af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yf=`float getShadowMask() {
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
}`,bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Tf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ff=`uniform sampler2D t2D;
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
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
}`,Vf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wf=`#define DISTANCE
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
}`,Xf=`#define DISTANCE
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`uniform float scale;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Kf=`#include <common>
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
}`,Zf=`uniform vec3 diffuse;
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
}`,Jf=`#define LAMBERT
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
}`,Qf=`#define LAMBERT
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
}`,tp=`#define MATCAP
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
}`,ep=`#define MATCAP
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
}`,np=`#define NORMAL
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
}`,ip=`#define NORMAL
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
}`,sp=`#define PHONG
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
}`,rp=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,op=`#define STANDARD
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
}`,lp=`#define TOON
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
}`,cp=`#define TOON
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
}`,hp=`uniform float size;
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,fp=`uniform vec3 color;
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
}`,pp=`uniform float rotation;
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
}`,mp=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:zu,alphahash_pars_fragment:Fu,alphamap_fragment:Ou,alphamap_pars_fragment:ku,alphatest_fragment:Bu,alphatest_pars_fragment:Hu,aomap_fragment:Gu,aomap_pars_fragment:Vu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:$u,beginnormal_vertex:qu,bsdfs:Yu,iridescence_fragment:ju,bumpmap_pars_fragment:Ku,clipping_planes_fragment:Zu,clipping_planes_pars_fragment:Ju,clipping_planes_pars_vertex:Qu,clipping_planes_vertex:td,color_fragment:ed,color_pars_fragment:nd,color_pars_vertex:id,color_vertex:sd,common:rd,cube_uv_reflection_fragment:ad,defaultnormal_vertex:od,displacementmap_pars_vertex:ld,displacementmap_vertex:cd,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:dd,colorspace_pars_fragment:fd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Rd,envmap_vertex:_d,fog_vertex:vd,fog_pars_vertex:Md,fog_fragment:yd,fog_pars_fragment:bd,gradientmap_pars_fragment:Sd,lightmap_pars_fragment:Ed,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Td,lights_pars_begin:Ad,lights_toon_fragment:Cd,lights_toon_pars_fragment:Pd,lights_phong_fragment:Ld,lights_phong_pars_fragment:Dd,lights_physical_fragment:Id,lights_physical_pars_fragment:Ud,lights_fragment_begin:Nd,lights_fragment_maps:zd,lights_fragment_end:Fd,logdepthbuf_fragment:Od,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:Hd,map_fragment:Gd,map_pars_fragment:Vd,map_particle_fragment:Wd,map_particle_pars_fragment:Xd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:qd,morphinstance_vertex:Yd,morphcolor_vertex:jd,morphnormal_vertex:Kd,morphtarget_pars_vertex:Zd,morphtarget_vertex:Jd,normal_fragment_begin:Qd,normal_fragment_maps:tf,normal_pars_fragment:ef,normal_pars_vertex:nf,normal_vertex:sf,normalmap_pars_fragment:rf,clearcoat_normal_fragment_begin:af,clearcoat_normal_fragment_maps:of,clearcoat_pars_fragment:lf,iridescence_pars_fragment:cf,opaque_fragment:hf,packing:uf,premultiplied_alpha_fragment:df,project_vertex:ff,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:xf,shadowmap_pars_fragment:_f,shadowmap_pars_vertex:vf,shadowmap_vertex:Mf,shadowmask_pars_fragment:yf,skinbase_vertex:bf,skinning_pars_vertex:Sf,skinning_vertex:Ef,skinnormal_vertex:wf,specularmap_fragment:Tf,specularmap_pars_fragment:Af,tonemapping_fragment:Rf,tonemapping_pars_fragment:Cf,transmission_fragment:Pf,transmission_pars_fragment:Lf,uv_pars_fragment:Df,uv_pars_vertex:If,uv_vertex:Uf,worldpos_vertex:Nf,background_vert:zf,background_frag:Ff,backgroundCube_vert:Of,backgroundCube_frag:kf,cube_vert:Bf,cube_frag:Hf,depth_vert:Gf,depth_frag:Vf,distanceRGBA_vert:Wf,distanceRGBA_frag:Xf,equirect_vert:$f,equirect_frag:qf,linedashed_vert:Yf,linedashed_frag:jf,meshbasic_vert:Kf,meshbasic_frag:Zf,meshlambert_vert:Jf,meshlambert_frag:Qf,meshmatcap_vert:tp,meshmatcap_frag:ep,meshnormal_vert:np,meshnormal_frag:ip,meshphong_vert:sp,meshphong_frag:rp,meshphysical_vert:ap,meshphysical_frag:op,meshtoon_vert:lp,meshtoon_frag:cp,points_vert:hp,points_frag:up,shadow_vert:dp,shadow_frag:fp,sprite_vert:pp,sprite_frag:mp},nt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},pn={basic:{uniforms:Ue([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ue([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ue([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ue([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ue([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ue([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ue([nt.points,nt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ue([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ue([nt.common,nt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ue([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ue([nt.sprite,nt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ue([nt.common,nt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ue([nt.lights,nt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};pn.physical={uniforms:Ue([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Hs={r:0,b:0,g:0},ti=new ke,gp=new Ot;function xp(s,t,e,n,i,r,a){const o=new Et(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function M(v){let x=!1;const _=g(v);_===null?p(o,c):_&&_.isColor&&(p(_,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===mr)?(h===void 0&&(h=new Pt(new Cn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:qi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ti.copy(x.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gp.makeRotationFromEuler(ti)),h.material.toneMapped=Yt.getTransfer(_.colorSpace)!==ne,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pt(new qe(2,2),new nn({name:"BackgroundMaterial",uniforms:qi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(Hs,jc(s)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:M,addToRenderList:m}}function _p(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,L,O,k,G){let Y=!1;const X=u(k,O,L);r!==X&&(r=X,l(r.object)),Y=d(y,k,O,G),Y&&g(y,k,O,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(y,L,O,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,L,O){const k=O.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let Y=G[L.id];Y===void 0&&(Y={},G[L.id]=Y);let X=Y[k];return X===void 0&&(X=f(c()),Y[k]=X),X}function f(y){const L=[],O=[],k=[];for(let G=0;G<e;G++)L[G]=0,O[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:k,object:y,attributes:{},index:null}}function d(y,L,O,k){const G=r.attributes,Y=L.attributes;let X=0;const J=O.getAttributes();for(const W in J)if(J[W].location>=0){const dt=G[W];let St=Y[W];if(St===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),dt===void 0||dt.attribute!==St||St&&dt.data!==St.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(y,L,O,k){const G={},Y=L.attributes;let X=0;const J=O.getAttributes();for(const W in J)if(J[W].location>=0){let dt=Y[W];dt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));const St={};St.attribute=dt,dt&&dt.data&&(St.data=dt.data),G[W]=St,X++}r.attributes=G,r.attributesNum=X,r.index=k}function M(){const y=r.newAttributes;for(let L=0,O=y.length;L<O;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const O=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;O[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),G[y]!==L&&(s.vertexAttribDivisor(y,L),G[y]=L)}function v(){const y=r.newAttributes,L=r.enabledAttributes;for(let O=0,k=L.length;O<k;O++)L[O]!==y[O]&&(s.disableVertexAttribArray(O),L[O]=0)}function x(y,L,O,k,G,Y,X){X===!0?s.vertexAttribIPointer(y,L,O,G,Y):s.vertexAttribPointer(y,L,O,k,G,Y)}function _(y,L,O,k){M();const G=k.attributes,Y=O.getAttributes(),X=L.defaultAttributeValues;for(const J in Y){const W=Y[J];if(W.location>=0){let rt=G[J];if(rt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){const dt=rt.normalized,St=rt.itemSize,Bt=t.get(rt);if(Bt===void 0)continue;const se=Bt.buffer,q=Bt.type,et=Bt.bytesPerElement,Mt=q===s.INT||q===s.UNSIGNED_INT||rt.gpuType===ho;if(rt.isInterleavedBufferAttribute){const at=rt.data,Rt=at.stride,Dt=rt.offset;if(at.isInstancedInterleavedBuffer){for(let Ht=0;Ht<W.locationSize;Ht++)p(W.location+Ht,at.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ht=0;Ht<W.locationSize;Ht++)m(W.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Ht=0;Ht<W.locationSize;Ht++)x(W.location+Ht,St/W.locationSize,q,dt,Rt*et,(Dt+St/W.locationSize*Ht)*et,Mt)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)p(W.location+at,rt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<W.locationSize;at++)m(W.location+at);s.bindBuffer(s.ARRAY_BUFFER,se);for(let at=0;at<W.locationSize;at++)x(W.location+at,St/W.locationSize,q,dt,St*et,St/W.locationSize*at*et,Mt)}}else if(X!==void 0){const dt=X[J];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(W.location,dt);break;case 3:s.vertexAttrib3fv(W.location,dt);break;case 4:s.vertexAttrib4fv(W.location,dt);break;default:s.vertexAttrib1fv(W.location,dt)}}}}v()}function A(){C();for(const y in n){const L=n[y];for(const O in L){const k=L[O];for(const G in k)h(k[G].object),delete k[G];delete L[O]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const O in L){const k=L[O];for(const G in k)h(k[G].object),delete k[G];delete L[O]}delete n[y.id]}function T(y){for(const L in n){const O=n[L];if(O[y.id]===void 0)continue;const k=O[y.id];for(const G in k)h(k[G].object),delete k[G];delete O[y.id]}}function C(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function vp(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let M=0;M<u;M++)g+=h[M]*f[M];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==un&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Rn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mn&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:S}}function yp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Bn,o=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,x=v*4;let _=p.clippingState||null;c.value=_,_=h(g,f,x,d);for(let A=0;A!==x;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const M=u!==null?u.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const p=d+M*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==M;++x,_+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function bp(s){let t=new WeakMap;function e(a,o){return o===Ta?a.mapping=Vi:o===Aa&&(a.mapping=Wi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ta||o===Aa)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Du(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Qc extends Kc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fi=4,_l=[.125,.215,.35,.446,.526,.582],ai=20,qr=new Qc,vl=new Et;let Yr=null,jr=0,Kr=0,Zr=!1;const ni=(1+Math.sqrt(5))/2,Di=1/ni,Ml=[new P(-ni,Di,0),new P(ni,Di,0),new P(-Di,0,ni),new P(Di,0,ni),new P(0,ni,-Di),new P(0,ni,Di),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class no{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Yr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yr,jr,Kr),this._renderer.xr.enabled=Zr,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:xs,format:un,colorSpace:Yi,depthBuffer:!1},i=yl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sp(r)),this._blurMaterial=Ep(r,t,e)}return i}_compileMaterial(t){const e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,qr)}_sceneToCubeUV(t,e,n,i){const o=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(vl),h.toneMapping=$n,h.autoClear=!1;const d=new Oe({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),g=new Pt(new Cn,d);let M=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,M=!0):(d.color.copy(vl),M=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const x=this._cubeSize;Gs(i,v*x,p>2?x:0,x,x),h.setRenderTarget(i),M&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Vi||t.mapping===Wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Gs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,qr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ml[(i-r-1)%Ml.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Pt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ai-1),M=r/g,m=isFinite(r)?1+Math.floor(h*M):ai;m>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ai}`);const p=[];let v=0;for(let T=0;T<ai;++T){const C=T/M,E=Math.exp(-C*C/2);p.push(E),T===0?v+=E:T<m&&(v+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const _=this._sizeLods[i],A=3*_*(i>x-Fi?i-x+Fi:0),S=4*(this._cubeSize-_);Gs(e,A,S,3*_,2*_),c.setRenderTarget(e),c.render(u,qr)}}function Sp(s){const t=[],e=[],n=[];let i=s;const r=s-Fi+1+_l.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Fi?c=_l[a-s+Fi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,M=3,m=2,p=1,v=new Float32Array(M*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let S=0;S<d;S++){const T=S%3*2/3-1,C=S>2?0:-1,E=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(E,M*g*S),x.set(f,m*g*S);const y=[S,S,S,S,S,S];_.set(y,p*g*S)}const A=new _e;A.setAttribute("position",new Te(v,M)),A.setAttribute("uv",new Te(x,m)),A.setAttribute("faceIndex",new Te(_,p)),t.push(A),i>Fi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yl(s,t,e){const n=new fi(s,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ep(s,t,e){const n=new Float32Array(ai),i=new P(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Mo(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function bl(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mo(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Sl(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Mo(){return`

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
	`}function wp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ta||c===Aa,h=c===Vi||c===Wi;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new no(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new no(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Tp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ap(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const M=f.morphAttributes[g];for(let m=0,p=M.length;m<p;m++)t.remove(M[m])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const M=d[g];for(let m=0,p=M.length;m<p;m++)t.update(M[m],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let M=0;if(d!==null){const v=d.array;M=d.version;for(let x=0,_=v.length;x<_;x+=3){const A=v[x+0],S=v[x+1],T=v[x+2];f.push(A,S,S,T,T,A)}}else if(g!==void 0){const v=g.array;M=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){const A=x+0,S=x+1,T=x+2;f.push(A,S,S,T,T,A)}}else return;const m=new(Vc(f)?Yc:qc)(f,1);m.version=M;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Rp(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,M){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,M,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*M[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Cp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Pp(s,t,e){const n=new WeakMap,i=new ie;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),M===!0&&(_=2),m===!0&&(_=3);let A=o.attributes.position.count*_,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*S*4*u),C=new Xc(T,A,S,u);C.type=mn,C.needsUpdate=!0;const E=_*4;for(let L=0;L<u;L++){const O=p[L],k=v[L],G=x[L],Y=A*S*4*L;for(let X=0;X<O.count;X++){const J=X*E;g===!0&&(i.fromBufferAttribute(O,X),T[Y+J+0]=i.x,T[Y+J+1]=i.y,T[Y+J+2]=i.z,T[Y+J+3]=0),M===!0&&(i.fromBufferAttribute(k,X),T[Y+J+4]=i.x,T[Y+J+5]=i.y,T[Y+J+6]=i.z,T[Y+J+7]=0),m===!0&&(i.fromBufferAttribute(G,X),T[Y+J+8]=i.x,T[Y+J+9]=i.y,T[Y+J+10]=i.z,T[Y+J+11]=G.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new gt(A,S)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const M=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Lp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class th extends De{constructor(t,e,n,i,r,a,o,c,l,h=Oi){if(h!==Oi&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=di),n===void 0&&h===$i&&(n=Xi),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=c!==void 0?c:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eh=new De,El=new th(1,1),nh=new Xc,ih=new gu,sh=new Zc,wl=[],Tl=[],Al=new Float32Array(16),Rl=new Float32Array(9),Cl=new Float32Array(4);function Ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=wl[i];if(r===void 0&&(r=new Float32Array(i),wl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _r(s,t){let e=Tl[t];e===void 0&&(e=new Int32Array(t),Tl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Dp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function Up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function Np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function zp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Cl.set(n),s.uniformMatrix2fv(this.addr,!1,Cl),Se(e,n)}}function Fp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Rl.set(n),s.uniformMatrix3fv(this.addr,!1,Rl),Se(e,n)}}function Op(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Al.set(n),s.uniformMatrix4fv(this.addr,!1,Al),Se(e,n)}}function kp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function Vp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function qp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(El.compareFunction=Gc,r=El):r=eh,e.setTexture2D(t||r,i)}function Yp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ih,i)}function jp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||sh,i)}function Kp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||nh,i)}function Zp(s){switch(s){case 5126:return Dp;case 35664:return Ip;case 35665:return Up;case 35666:return Np;case 35674:return zp;case 35675:return Fp;case 35676:return Op;case 5124:case 35670:return kp;case 35667:case 35671:return Bp;case 35668:case 35672:return Hp;case 35669:case 35673:return Gp;case 5125:return Vp;case 36294:return Wp;case 36295:return Xp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Yp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return Kp}}function Jp(s,t){s.uniform1fv(this.addr,t)}function Qp(s,t){const e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function t0(s,t){const e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function e0(s,t){const e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function n0(s,t){const e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function i0(s,t){const e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function s0(s,t){const e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function r0(s,t){s.uniform1iv(this.addr,t)}function a0(s,t){s.uniform2iv(this.addr,t)}function o0(s,t){s.uniform3iv(this.addr,t)}function l0(s,t){s.uniform4iv(this.addr,t)}function c0(s,t){s.uniform1uiv(this.addr,t)}function h0(s,t){s.uniform2uiv(this.addr,t)}function u0(s,t){s.uniform3uiv(this.addr,t)}function d0(s,t){s.uniform4uiv(this.addr,t)}function f0(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||eh,r[a])}function p0(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ih,r[a])}function m0(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||sh,r[a])}function g0(s,t,e){const n=this.cache,i=t.length,r=_r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||nh,r[a])}function x0(s){switch(s){case 5126:return Jp;case 35664:return Qp;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class _0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zp(e.type)}}class v0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x0(e.type)}}class M0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Jr=/(\w+)(\])?(\[|\.)?/g;function Pl(s,t){s.seq.push(t),s.map[t.id]=t}function y0(s,t,e){const n=s.name,i=n.length;for(Jr.lastIndex=0;;){const r=Jr.exec(n),a=Jr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Pl(e,l===void 0?new _0(o,s,t):new v0(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new M0(o),Pl(e,u)),e=u}}}class ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);y0(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ll(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const b0=37297;let S0=0;function E0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Dl=new Nt;function w0(s){Yt._getMatrix(Dl,Yt.workingColorSpace,s);const t=`mat3( ${Dl.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case gr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Il(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+E0(s.getShaderSource(t),a)}else return i}function T0(s,t){const e=w0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A0(s,t){let e;switch(t){case Wh:e="Linear";break;case Xh:e="Reinhard";break;case $h:e="Cineon";break;case qh:e="ACESFilmic";break;case jh:e="AgX";break;case Pc:e="Neutral";break;case Yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vs=new P;function R0(){Yt.getLuminanceCoefficients(Vs);const s=Vs.x.toFixed(4),t=Vs.y.toFixed(4),e=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function P0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function us(s){return s!==""}function Ul(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function io(s){return s.replace(D0,U0)}const I0=new Map;function U0(s,t){let e=Ft[t];if(e===void 0){const n=I0.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return io(e)}const N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(s){return s.replace(N0,z0)}function z0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vi:case Wi:t="ENVMAP_TYPE_CUBE";break;case mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function B0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Vh:t="ENVMAP_BLENDING_ADD";break}return t}function H0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G0(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=F0(e),l=O0(e),h=k0(e),u=B0(e),f=H0(e),d=C0(e),g=P0(r),M=i.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),p.length>0&&(p+=`
`)):(m=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),p=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Ft.tonemapping_pars_fragment:"",e.toneMapping!==$n?A0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,T0("linearToOutputTexel",e.outputColorSpace),R0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),a=io(a),a=Ul(a,e),a=Nl(a,e),o=io(o),o=Ul(o,e),o=Nl(o,e),a=zl(a),o=zl(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+a,_=v+p+o,A=Ll(i,i.VERTEX_SHADER,x),S=Ll(i,i.FRAGMENT_SHADER,_);i.attachShader(M,A),i.attachShader(M,S),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function T(L){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(M).trim(),k=i.getShaderInfoLog(A).trim(),G=i.getShaderInfoLog(S).trim();let Y=!0,X=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,A,S);else{const J=Il(i,A,"vertex"),W=Il(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+J+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||G==="")&&(X=!1);X&&(L.diagnostics={runnable:Y,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(A),i.deleteShader(S),C=new ar(i,M),E=L0(i,M)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(M,b0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=S,this}let V0=0;class W0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new X0(t),e.set(t,n)),n}}class X0{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}}function $0(s,t,e,n,i,r,a){const o=new _o,c=new W0,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,y,L,O,k){const G=O.fog,Y=k.geometry,X=E.isMeshStandardMaterial?O.environment:null,J=(E.isMeshStandardMaterial?e:t).get(E.envMap||X),W=J&&J.mapping===mr?J.image.height:null,rt=g[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,St=dt!==void 0?dt.length:0;let Bt=0;Y.morphAttributes.position!==void 0&&(Bt=1),Y.morphAttributes.normal!==void 0&&(Bt=2),Y.morphAttributes.color!==void 0&&(Bt=3);let se,q,et,Mt;if(rt){const ee=pn[rt];se=ee.vertexShader,q=ee.fragmentShader}else se=E.vertexShader,q=E.fragmentShader,c.update(E),et=c.getVertexShaderID(E),Mt=c.getFragmentShaderID(E);const at=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Dt=k.isInstancedMesh===!0,Ht=k.isBatchedMesh===!0,fe=!!E.map,$t=!!E.matcap,me=!!J,z=!!E.aoMap,je=!!E.lightMap,Vt=!!E.bumpMap,Wt=!!E.normalMap,Tt=!!E.displacementMap,ce=!!E.emissiveMap,wt=!!E.metalnessMap,R=!!E.roughnessMap,b=E.anisotropy>0,F=E.clearcoat>0,j=E.dispersion>0,Z=E.iridescence>0,$=E.sheen>0,yt=E.transmission>0,ot=b&&!!E.anisotropyMap,ft=F&&!!E.clearcoatMap,qt=F&&!!E.clearcoatNormalMap,Q=F&&!!E.clearcoatRoughnessMap,pt=Z&&!!E.iridescenceMap,At=Z&&!!E.iridescenceThicknessMap,Ct=$&&!!E.sheenColorMap,mt=$&&!!E.sheenRoughnessMap,Xt=!!E.specularMap,zt=!!E.specularColorMap,re=!!E.specularIntensityMap,I=yt&&!!E.transmissionMap,st=yt&&!!E.thicknessMap,V=!!E.gradientMap,K=!!E.alphaMap,ht=E.alphaTest>0,lt=!!E.alphaHash,It=!!E.extensions;let pe=$n;E.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(pe=s.toneMapping);const Re={shaderID:rt,shaderType:E.type,shaderName:E.name,vertexShader:se,fragmentShader:q,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:Mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ht,batchingColor:Ht&&k._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&k.instanceColor!==null,instancingMorph:Dt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Yi,alphaToCoverage:!!E.alphaToCoverage,map:fe,matcap:$t,envMap:me,envMapMode:me&&J.mapping,envMapCubeUVHeight:W,aoMap:z,lightMap:je,bumpMap:Vt,normalMap:Wt,displacementMap:f&&Tt,emissiveMap:ce,normalMapObjectSpace:Wt&&E.normalMapType===Qh,normalMapTangentSpace:Wt&&E.normalMapType===Hc,metalnessMap:wt,roughnessMap:R,anisotropy:b,anisotropyMap:ot,clearcoat:F,clearcoatMap:ft,clearcoatNormalMap:qt,clearcoatRoughnessMap:Q,dispersion:j,iridescence:Z,iridescenceMap:pt,iridescenceThicknessMap:At,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:mt,specularMap:Xt,specularColorMap:zt,specularIntensityMap:re,transmission:yt,transmissionMap:I,thicknessMap:st,gradientMap:V,opaque:E.transparent===!1&&E.blending===hi&&E.alphaToCoverage===!1,alphaMap:K,alphaTest:ht,alphaHash:lt,combine:E.combine,mapUv:fe&&M(E.map.channel),aoMapUv:z&&M(E.aoMap.channel),lightMapUv:je&&M(E.lightMap.channel),bumpMapUv:Vt&&M(E.bumpMap.channel),normalMapUv:Wt&&M(E.normalMap.channel),displacementMapUv:Tt&&M(E.displacementMap.channel),emissiveMapUv:ce&&M(E.emissiveMap.channel),metalnessMapUv:wt&&M(E.metalnessMap.channel),roughnessMapUv:R&&M(E.roughnessMap.channel),anisotropyMapUv:ot&&M(E.anisotropyMap.channel),clearcoatMapUv:ft&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:qt&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:At&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:mt&&M(E.sheenRoughnessMap.channel),specularMapUv:Xt&&M(E.specularMap.channel),specularColorMapUv:zt&&M(E.specularColorMap.channel),specularIntensityMapUv:re&&M(E.specularIntensityMap.channel),transmissionMapUv:I&&M(E.transmissionMap.channel),thicknessMapUv:st&&M(E.thicknessMap.channel),alphaMapUv:K&&M(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Wt||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(fe||K),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:fe&&E.map.isVideoTexture===!0&&Yt.getTransfer(E.map.colorSpace)===ne,decodeVideoTextureEmissive:ce&&E.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(E.emissiveMap.colorSpace)===ne,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===$e,flipSided:E.side===Le,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:It&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&E.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)y.push(L),y.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(y,E),x(y,E),y.push(s.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function v(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function x(E,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){const y=g[E.type];let L;if(y){const O=pn[y];L=Ru.clone(O.uniforms)}else L=E.uniforms;return L}function A(E,y){let L;for(let O=0,k=h.length;O<k;O++){const G=h[O];if(G.cacheKey===y){L=G,++L.usedTimes;break}}return L===void 0&&(L=new G0(s,y,E,r),h.push(L)),L}function S(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function T(E){c.remove(E)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function q0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ol(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,M,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:M,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=M,p.group=m),t++,p}function o(u,f,d,g,M,m){const p=a(u,f,d,g,M,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,M,m){const p=a(u,f,d,g,M,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Y0),n.length>1&&n.sort(f||Ol),i.length>1&&i.sort(f||Ol)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function j0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new kl,s.set(n,[a])):i>=r.length?(a=new kl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function K0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Et};break;case"SpotLight":e={position:new P,direction:new P,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Z0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let J0=0;function Q0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tm(s){const t=new K0,e=Z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,r=new Ot,a=new Ot;function o(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,M=0,m=0,p=0,v=0,x=0,_=0,A=0,S=0,T=0;l.sort(Q0);for(let E=0,y=l.length;E<y;E++){const L=l[E],O=L.color,k=L.intensity,G=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*k,u+=O.g*k,f+=O.b*k;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],k);T++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=X,d++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(O).multiplyScalar(k),X.distance=G,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[M]=X;const J=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,J.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[M]=J.matrix,L.castShadow){const W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=Y,_++}M++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(O).multiplyScalar(k),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const J=L.shadow,W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=X,g++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(k),X.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==M||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=M,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=T,n.version=J0++)}function c(l,h){let u=0,f=0,d=0,g=0,M=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const _=n.hemi[M];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),M++}}}return{setup:o,setupView:c,state:n}}function Bl(s){const t=new tm(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function em(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Bl(s),t.set(i,[o])):r>=a.length?(o=new Bl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class nm extends gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class im extends gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rm=`uniform sampler2D shadow_pass;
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
}`;function am(s,t,e){let n=new vo;const i=new gt,r=new gt,a=new ie,o=new nm({depthPacking:Jh}),c=new im,l={},h=e.maxTextureSize,u={[qn]:Le,[Le]:qn,[$e]:$e},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:sm,fragmentShader:rm}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ac;let p=this.type;this.render=function(S,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const E=s.getRenderTarget(),y=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Xn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const k=p!==wn&&this.type===wn,G=p===wn&&this.type!==wn;for(let Y=0,X=S.length;Y<X;Y++){const J=S[Y],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const rt=W.getFrameExtents();if(i.multiply(rt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||k===!0||G===!0){const St=this.type!==wn?{minFilter:Ye,magFilter:Ye}:{};W.map!==null&&W.map.dispose(),W.map=new fi(i.x,i.y,St),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const dt=W.getViewportCount();for(let St=0;St<dt;St++){const Bt=W.getViewport(St);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),O.viewport(a),W.updateMatrices(J,St),n=W.getFrustum(),_(T,C,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===wn&&v(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,y,L)};function v(S,T){const C=t.update(M);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new fi(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,C,d,M,null)}function x(S,T,C,E){let y=null;const L=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=y.uuid,k=T.uuid;let G=l[O];G===void 0&&(G={},l[O]=G);let Y=G[k];Y===void 0&&(Y=y.clone(),G[k]=Y,T.addEventListener("dispose",A)),y=Y}if(y.visible=T.visible,y.wireframe=T.wireframe,E===wn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=s.properties.get(y);O.light=C}return y}function _(S,T,C,E,y){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===wn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const k=t.update(S),G=S.material;if(Array.isArray(G)){const Y=k.groups;for(let X=0,J=Y.length;X<J;X++){const W=Y[X],rt=G[W.materialIndex];if(rt&&rt.visible){const dt=x(S,rt,E,y);S.onBeforeShadow(s,S,T,C,k,dt,W),s.renderBufferDirect(C,null,k,dt,S,W),S.onAfterShadow(s,S,T,C,k,dt,W)}}}else if(G.visible){const Y=x(S,G,E,y);S.onBeforeShadow(s,S,T,C,k,Y,null),s.renderBufferDirect(C,null,k,Y,S,null),S.onAfterShadow(s,S,T,C,k,Y,null)}}const O=S.children;for(let k=0,G=O.length;k<G;k++)_(O[k],T,C,E,y)}function A(S){S.target.removeEventListener("dispose",A);for(const C in l){const E=l[C],y=S.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const om={[va]:Ma,[ya]:Ea,[ba]:wa,[Gi]:Sa,[Ma]:va,[Ea]:ya,[wa]:ba,[Sa]:Gi};function lm(s,t){function e(){let I=!1;const st=new ie;let V=null;const K=new ie(0,0,0,0);return{setMask:function(ht){V!==ht&&!I&&(s.colorMask(ht,ht,ht,ht),V=ht)},setLocked:function(ht){I=ht},setClear:function(ht,lt,It,pe,Re){Re===!0&&(ht*=pe,lt*=pe,It*=pe),st.set(ht,lt,It,pe),K.equals(st)===!1&&(s.clearColor(ht,lt,It,pe),K.copy(st))},reset:function(){I=!1,V=null,K.set(-1,0,0,0)}}}function n(){let I=!1,st=!1,V=null,K=null,ht=null;return{setReversed:function(lt){if(st!==lt){const It=t.get("EXT_clip_control");st?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const pe=ht;ht=null,this.setClear(pe)}st=lt},getReversed:function(){return st},setTest:function(lt){lt?at(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(lt){V!==lt&&!I&&(s.depthMask(lt),V=lt)},setFunc:function(lt){if(st&&(lt=om[lt]),K!==lt){switch(lt){case va:s.depthFunc(s.NEVER);break;case Ma:s.depthFunc(s.ALWAYS);break;case ya:s.depthFunc(s.LESS);break;case Gi:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case Sa:s.depthFunc(s.GEQUAL);break;case Ea:s.depthFunc(s.GREATER);break;case wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=lt}},setLocked:function(lt){I=lt},setClear:function(lt){ht!==lt&&(st&&(lt=1-lt),s.clearDepth(lt),ht=lt)},reset:function(){I=!1,V=null,K=null,ht=null,st=!1}}}function i(){let I=!1,st=null,V=null,K=null,ht=null,lt=null,It=null,pe=null,Re=null;return{setTest:function(ee){I||(ee?at(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(ee){st!==ee&&!I&&(s.stencilMask(ee),st=ee)},setFunc:function(ee,sn,xn){(V!==ee||K!==sn||ht!==xn)&&(s.stencilFunc(ee,sn,xn),V=ee,K=sn,ht=xn)},setOp:function(ee,sn,xn){(lt!==ee||It!==sn||pe!==xn)&&(s.stencilOp(ee,sn,xn),lt=ee,It=sn,pe=xn)},setLocked:function(ee){I=ee},setClear:function(ee){Re!==ee&&(s.clearStencil(ee),Re=ee)},reset:function(){I=!1,st=null,V=null,K=null,ht=null,lt=null,It=null,pe=null,Re=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,v=null,x=null,_=null,A=null,S=null,T=new Et(0,0,0),C=0,E=!1,y=null,L=null,O=null,k=null,G=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=J>=2);let rt=null,dt={};const St=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),se=new ie().fromArray(St),q=new ie().fromArray(Bt);function et(I,st,V,K){const ht=new Uint8Array(4),lt=s.createTexture();s.bindTexture(I,lt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<V;It++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(st+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return lt}const Mt={};Mt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(Gi),Vt(!1),Wt($o),at(s.CULL_FACE),z(Xn);function at(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Rt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Dt(I,st){return u[I]!==st?(s.bindFramebuffer(I,st),u[I]=st,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=st),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=st),!0):!1}function Ht(I,st){let V=d,K=!1;if(I){V=f.get(st),V===void 0&&(V=[],f.set(st,V));const ht=I.textures;if(V.length!==ht.length||V[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,It=ht.length;lt<It;lt++)V[lt]=s.COLOR_ATTACHMENT0+lt;V.length=ht.length,K=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,K=!0);K&&s.drawBuffers(V)}function fe(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const $t={[ri]:s.FUNC_ADD,[wh]:s.FUNC_SUBTRACT,[Th]:s.FUNC_REVERSE_SUBTRACT};$t[Ah]=s.MIN,$t[Rh]=s.MAX;const me={[Ch]:s.ZERO,[Ph]:s.ONE,[Lh]:s.SRC_COLOR,[xa]:s.SRC_ALPHA,[Fh]:s.SRC_ALPHA_SATURATE,[Nh]:s.DST_COLOR,[Ih]:s.DST_ALPHA,[Dh]:s.ONE_MINUS_SRC_COLOR,[_a]:s.ONE_MINUS_SRC_ALPHA,[zh]:s.ONE_MINUS_DST_COLOR,[Uh]:s.ONE_MINUS_DST_ALPHA,[Oh]:s.CONSTANT_COLOR,[kh]:s.ONE_MINUS_CONSTANT_COLOR,[Bh]:s.CONSTANT_ALPHA,[Hh]:s.ONE_MINUS_CONSTANT_ALPHA};function z(I,st,V,K,ht,lt,It,pe,Re,ee){if(I===Xn){M===!0&&(Rt(s.BLEND),M=!1);return}if(M===!1&&(at(s.BLEND),M=!0),I!==Eh){if(I!==m||ee!==E){if((p!==ri||_!==ri)&&(s.blendEquation(s.FUNC_ADD),p=ri,_=ri),ee)switch(I){case hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ui:s.blendFunc(s.ONE,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ui:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,x=null,A=null,S=null,T.set(0,0,0),C=0,m=I,E=ee}return}ht=ht||st,lt=lt||V,It=It||K,(st!==p||ht!==_)&&(s.blendEquationSeparate($t[st],$t[ht]),p=st,_=ht),(V!==v||K!==x||lt!==A||It!==S)&&(s.blendFuncSeparate(me[V],me[K],me[lt],me[It]),v=V,x=K,A=lt,S=It),(pe.equals(T)===!1||Re!==C)&&(s.blendColor(pe.r,pe.g,pe.b,Re),T.copy(pe),C=Re),m=I,E=!1}function je(I,st){I.side===$e?Rt(s.CULL_FACE):at(s.CULL_FACE);let V=I.side===Le;st&&(V=!V),Vt(V),I.blending===hi&&I.transparent===!1?z(Xn):z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ce(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){y!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),y=I)}function Wt(I){I!==bh?(at(s.CULL_FACE),I!==L&&(I===$o?s.cullFace(s.BACK):I===Sh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),L=I}function Tt(I){I!==O&&(X&&s.lineWidth(I),O=I)}function ce(I,st,V){I?(at(s.POLYGON_OFFSET_FILL),(k!==st||G!==V)&&(s.polygonOffset(st,V),k=st,G=V)):Rt(s.POLYGON_OFFSET_FILL)}function wt(I){I?at(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function R(I){I===void 0&&(I=s.TEXTURE0+Y-1),rt!==I&&(s.activeTexture(I),rt=I)}function b(I,st,V){V===void 0&&(rt===null?V=s.TEXTURE0+Y-1:V=rt);let K=dt[V];K===void 0&&(K={type:void 0,texture:void 0},dt[V]=K),(K.type!==I||K.texture!==st)&&(rt!==V&&(s.activeTexture(V),rt=V),s.bindTexture(I,st||Mt[I]),K.type=I,K.texture=st)}function F(){const I=dt[rt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(I){se.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),se.copy(I))}function mt(I){q.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function Xt(I,st){let V=l.get(st);V===void 0&&(V=new WeakMap,l.set(st,V));let K=V.get(I);K===void 0&&(K=s.getUniformBlockIndex(st,I.name),V.set(I,K))}function zt(I,st){const K=l.get(st).get(I);c.get(st)!==K&&(s.uniformBlockBinding(st,K,I.__bindingPointIndex),c.set(st,K))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,dt={},u={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,v=null,x=null,_=null,A=null,S=null,T=new Et(0,0,0),C=0,E=!1,y=null,L=null,O=null,k=null,G=null,se.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Rt,bindFramebuffer:Dt,drawBuffers:Ht,useProgram:fe,setBlending:z,setMaterial:je,setFlipSided:Vt,setCullFace:Wt,setLineWidth:Tt,setPolygonOffset:ce,setScissorTest:wt,activeTexture:R,bindTexture:b,unbindTexture:F,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:pt,texImage3D:At,updateUBOMapping:Xt,uniformBlockBinding:zt,texStorage2D:qt,texStorage3D:Q,texSubImage2D:$,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:Ct,viewport:mt,reset:re}}function Hl(s,t,e,n){const i=cm(n);switch(e){case Nc:return s*t;case Fc:return s*t;case Oc:return s*t*2;case po:return s*t/i.components*i.byteLength;case mo:return s*t/i.components*i.byteLength;case kc:return s*t*2/i.components*i.byteLength;case go:return s*t*2/i.components*i.byteLength;case zc:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case xo:return s*t*4/i.components*i.byteLength;case er:case nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pa:case Da:return Math.max(s,16)*Math.max(t,8)/4;case Ca:case La:return Math.max(s,8)*Math.max(t,8)/2;case Ia:case Ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Va:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rr:case Ka:case Za:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bc:case Ja:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Qa:case to:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(s){switch(s){case Rn:case Dc:return{byteLength:1,components:1};case gs:case Ic:case xs:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case di:case ho:case mn:return{byteLength:4,components:1};case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function hm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):hr("canvas")}function M(R,b,F){let j=1;const Z=wt(R);if((Z.width>F||Z.height>F)&&(j=F/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const $=Math.floor(j*Z.width),yt=Math.floor(j*Z.height);u===void 0&&(u=g($,yt));const ot=b?g($,yt):u;return ot.width=$,ot.height=yt,ot.getContext("2d").drawImage(R,0,0,$,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+$+"x"+yt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(R,b,F,j,Z=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===s.RED&&(F===s.FLOAT&&($=s.R32F),F===s.HALF_FLOAT&&($=s.R16F),F===s.UNSIGNED_BYTE&&($=s.R8)),b===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.R8UI),F===s.UNSIGNED_SHORT&&($=s.R16UI),F===s.UNSIGNED_INT&&($=s.R32UI),F===s.BYTE&&($=s.R8I),F===s.SHORT&&($=s.R16I),F===s.INT&&($=s.R32I)),b===s.RG&&(F===s.FLOAT&&($=s.RG32F),F===s.HALF_FLOAT&&($=s.RG16F),F===s.UNSIGNED_BYTE&&($=s.RG8)),b===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.RG8UI),F===s.UNSIGNED_SHORT&&($=s.RG16UI),F===s.UNSIGNED_INT&&($=s.RG32UI),F===s.BYTE&&($=s.RG8I),F===s.SHORT&&($=s.RG16I),F===s.INT&&($=s.RG32I)),b===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.RGB8UI),F===s.UNSIGNED_SHORT&&($=s.RGB16UI),F===s.UNSIGNED_INT&&($=s.RGB32UI),F===s.BYTE&&($=s.RGB8I),F===s.SHORT&&($=s.RGB16I),F===s.INT&&($=s.RGB32I)),b===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&($=s.RGBA8UI),F===s.UNSIGNED_SHORT&&($=s.RGBA16UI),F===s.UNSIGNED_INT&&($=s.RGBA32UI),F===s.BYTE&&($=s.RGBA8I),F===s.SHORT&&($=s.RGBA16I),F===s.INT&&($=s.RGBA32I)),b===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),b===s.RGBA){const yt=Z?gr:Yt.getTransfer(j);F===s.FLOAT&&($=s.RGBA32F),F===s.HALF_FLOAT&&($=s.RGBA16F),F===s.UNSIGNED_BYTE&&($=yt===ne?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,b){let F;return R?b===null||b===di||b===Xi?F=s.DEPTH24_STENCIL8:b===mn?F=s.DEPTH32F_STENCIL8:b===gs&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===Xi?F=s.DEPTH_COMPONENT24:b===mn?F=s.DEPTH_COMPONENT32F:b===gs&&(F=s.DEPTH_COMPONENT16),F}function A(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==hn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){const b=R.target;b.removeEventListener("dispose",S),C(b),b.isVideoTexture&&h.delete(b)}function T(R){const b=R.target;b.removeEventListener("dispose",T),y(b)}function C(R){const b=n.get(R);if(b.__webglInit===void 0)return;const F=R.source,j=f.get(F);if(j){const Z=j[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(R),Object.keys(j).length===0&&f.delete(F)}n.remove(R)}function E(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const F=R.source,j=f.get(F);delete j[b.__cacheKey],a.memory.textures--}function y(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Z=0;Z<b.__webglFramebuffer[j].length;Z++)s.deleteFramebuffer(b.__webglFramebuffer[j][Z]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const F=R.textures;for(let j=0,Z=F.length;j<Z;j++){const $=n.get(F[j]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(F[j])}n.remove(R)}let L=0;function O(){L=0}function k(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function G(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){const F=n.get(R);if(R.isVideoTexture&&Tt(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,R,b);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+b)}function X(R,b){const F=n.get(R);if(R.version>0&&F.__version!==R.version){q(F,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+b)}function J(R,b){const F=n.get(R);if(R.version>0&&F.__version!==R.version){q(F,R,b);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+b)}function W(R,b){const F=n.get(R);if(R.version>0&&F.__version!==R.version){et(F,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+b)}const rt={[ms]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Ra]:s.MIRRORED_REPEAT},dt={[Ye]:s.NEAREST,[Kh]:s.NEAREST_MIPMAP_NEAREST,[Ss]:s.NEAREST_MIPMAP_LINEAR,[hn]:s.LINEAR,[Er]:s.LINEAR_MIPMAP_NEAREST,[Vn]:s.LINEAR_MIPMAP_LINEAR},St={[tu]:s.NEVER,[au]:s.ALWAYS,[eu]:s.LESS,[Gc]:s.LEQUAL,[nu]:s.EQUAL,[ru]:s.GEQUAL,[iu]:s.GREATER,[su]:s.NOTEQUAL};function Bt(R,b){if(b.type===mn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===hn||b.magFilter===Er||b.magFilter===Ss||b.magFilter===Vn||b.minFilter===hn||b.minFilter===Er||b.minFilter===Ss||b.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,rt[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,rt[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,rt[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==Ss&&b.minFilter!==Vn||b.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(R,b){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));const j=b.source;let Z=f.get(j);Z===void 0&&(Z={},f.set(j,Z));const $=G(b);if($!==R.__cacheKey){Z[$]===void 0&&(Z[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[$].usedTimes++;const yt=Z[R.__cacheKey];yt!==void 0&&(Z[R.__cacheKey].usedTimes--,yt.usedTimes===0&&E(b)),R.__cacheKey=$,R.__webglTexture=Z[$].texture}return F}function q(R,b,F){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);const Z=se(R,b),$=b.source;e.bindTexture(j,R.__webglTexture,s.TEXTURE0+F);const yt=n.get($);if($.version!==yt.__version||Z===!0){e.activeTexture(s.TEXTURE0+F);const ot=Yt.getPrimaries(Yt.workingColorSpace),ft=b.colorSpace===Gn?null:Yt.getPrimaries(b.colorSpace),qt=b.colorSpace===Gn||ot===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Q=M(b.image,!1,i.maxTextureSize);Q=ce(b,Q);const pt=r.convert(b.format,b.colorSpace),At=r.convert(b.type);let Ct=x(b.internalFormat,pt,At,b.colorSpace,b.isVideoTexture);Bt(j,b);let mt;const Xt=b.mipmaps,zt=b.isVideoTexture!==!0,re=yt.__version===void 0||Z===!0,I=$.dataReady,st=A(b,Q);if(b.isDepthTexture)Ct=_(b.format===$i,b.type),re&&(zt?e.texStorage2D(s.TEXTURE_2D,1,Ct,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,Ct,Q.width,Q.height,0,pt,At,null));else if(b.isDataTexture)if(Xt.length>0){zt&&re&&e.texStorage2D(s.TEXTURE_2D,st,Ct,Xt[0].width,Xt[0].height);for(let V=0,K=Xt.length;V<K;V++)mt=Xt[V],zt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,mt.width,mt.height,pt,At,mt.data):e.texImage2D(s.TEXTURE_2D,V,Ct,mt.width,mt.height,0,pt,At,mt.data);b.generateMipmaps=!1}else zt?(re&&e.texStorage2D(s.TEXTURE_2D,st,Ct,Q.width,Q.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,pt,At,Q.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,Q.width,Q.height,0,pt,At,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){zt&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Ct,Xt[0].width,Xt[0].height,Q.depth);for(let V=0,K=Xt.length;V<K;V++)if(mt=Xt[V],b.format!==un)if(pt!==null)if(zt){if(I)if(b.layerUpdates.size>0){const ht=Hl(mt.width,mt.height,b.format,b.type);for(const lt of b.layerUpdates){const It=mt.data.subarray(lt*ht/mt.data.BYTES_PER_ELEMENT,(lt+1)*ht/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,lt,mt.width,mt.height,1,pt,It)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,mt.width,mt.height,Q.depth,pt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Ct,mt.width,mt.height,Q.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,mt.width,mt.height,Q.depth,pt,At,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Ct,mt.width,mt.height,Q.depth,0,pt,At,mt.data)}else{zt&&re&&e.texStorage2D(s.TEXTURE_2D,st,Ct,Xt[0].width,Xt[0].height);for(let V=0,K=Xt.length;V<K;V++)mt=Xt[V],b.format!==un?pt!==null?zt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,mt.width,mt.height,pt,At,mt.data):e.texImage2D(s.TEXTURE_2D,V,Ct,mt.width,mt.height,0,pt,At,mt.data)}else if(b.isDataArrayTexture)if(zt){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Ct,Q.width,Q.height,Q.depth),I)if(b.layerUpdates.size>0){const V=Hl(Q.width,Q.height,b.format,b.type);for(const K of b.layerUpdates){const ht=Q.data.subarray(K*V/Q.data.BYTES_PER_ELEMENT,(K+1)*V/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,pt,At,ht)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,At,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,Q.width,Q.height,Q.depth,0,pt,At,Q.data);else if(b.isData3DTexture)zt?(re&&e.texStorage3D(s.TEXTURE_3D,st,Ct,Q.width,Q.height,Q.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,At,Q.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,Q.width,Q.height,Q.depth,0,pt,At,Q.data);else if(b.isFramebufferTexture){if(re)if(zt)e.texStorage2D(s.TEXTURE_2D,st,Ct,Q.width,Q.height);else{let V=Q.width,K=Q.height;for(let ht=0;ht<st;ht++)e.texImage2D(s.TEXTURE_2D,ht,Ct,V,K,0,pt,At,null),V>>=1,K>>=1}}else if(Xt.length>0){if(zt&&re){const V=wt(Xt[0]);e.texStorage2D(s.TEXTURE_2D,st,Ct,V.width,V.height)}for(let V=0,K=Xt.length;V<K;V++)mt=Xt[V],zt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,pt,At,mt):e.texImage2D(s.TEXTURE_2D,V,Ct,pt,At,mt);b.generateMipmaps=!1}else if(zt){if(re){const V=wt(Q);e.texStorage2D(s.TEXTURE_2D,st,Ct,V.width,V.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,At,Q)}else e.texImage2D(s.TEXTURE_2D,0,Ct,pt,At,Q);m(b)&&p(j),yt.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function et(R,b,F){if(b.image.length!==6)return;const j=se(R,b),Z=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+F);const $=n.get(Z);if(Z.version!==$.__version||j===!0){e.activeTexture(s.TEXTURE0+F);const yt=Yt.getPrimaries(Yt.workingColorSpace),ot=b.colorSpace===Gn?null:Yt.getPrimaries(b.colorSpace),ft=b.colorSpace===Gn||yt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const qt=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let K=0;K<6;K++)!qt&&!Q?pt[K]=M(b.image[K],!0,i.maxCubemapSize):pt[K]=Q?b.image[K].image:b.image[K],pt[K]=ce(b,pt[K]);const At=pt[0],Ct=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),Xt=x(b.internalFormat,Ct,mt,b.colorSpace),zt=b.isVideoTexture!==!0,re=$.__version===void 0||j===!0,I=Z.dataReady;let st=A(b,At);Bt(s.TEXTURE_CUBE_MAP,b);let V;if(qt){zt&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Xt,At.width,At.height);for(let K=0;K<6;K++){V=pt[K].mipmaps;for(let ht=0;ht<V.length;ht++){const lt=V[ht];b.format!==un?Ct!==null?zt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,lt.width,lt.height,Ct,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Xt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,lt.width,lt.height,Ct,mt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Xt,lt.width,lt.height,0,Ct,mt,lt.data)}}}else{if(V=b.mipmaps,zt&&re){V.length>0&&st++;const K=wt(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(Q){zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pt[K].width,pt[K].height,Ct,mt,pt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,pt[K].width,pt[K].height,0,Ct,mt,pt[K].data);for(let ht=0;ht<V.length;ht++){const It=V[ht].image[K].image;zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,It.width,It.height,Ct,mt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Xt,It.width,It.height,0,Ct,mt,It.data)}}else{zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,mt,pt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,Ct,mt,pt[K]);for(let ht=0;ht<V.length;ht++){const lt=V[ht];zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Ct,mt,lt.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Xt,Ct,mt,lt.image[K])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),$.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Mt(R,b,F,j,Z,$){const yt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),ft=x(F.internalFormat,yt,ot,F.colorSpace),qt=n.get(b),Q=n.get(F);if(Q.__renderTarget=b,!qt.__hasExternalTextures){const pt=Math.max(1,b.width>>$),At=Math.max(1,b.height>>$);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,$,ft,pt,At,b.depth,0,yt,ot,null):e.texImage2D(Z,$,ft,pt,At,0,yt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Wt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,Q.__webglTexture,0,Vt(b)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,Q.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,b,F){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const j=b.depthTexture,Z=j&&j.isDepthTexture?j.type:null,$=_(b.stencilBuffer,Z),yt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Vt(b);Wt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,$,b.width,b.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,$,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,$,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,R)}else{const j=b.textures;for(let Z=0;Z<j.length;Z++){const $=j[Z],yt=r.convert($.format,$.colorSpace),ot=r.convert($.type),ft=x($.internalFormat,yt,ot,$.colorSpace),qt=Vt(b);F&&Wt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,ft,b.width,b.height):Wt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,ft,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ft,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const Z=j.__webglTexture,$=Vt(b);if(b.depthTexture.format===Oi)Wt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(b.depthTexture.format===$i)Wt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Dt(R){const b=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Rt(b.__webglFramebuffer,R)}else if(F){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),at(b.__webglDepthbuffer[j],R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),at(b.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(R,b,F){const j=n.get(R);b!==void 0&&Mt(j.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Dt(R)}function fe(R){const b=R.texture,F=n.get(R),j=n.get(b);R.addEventListener("dispose",T);const Z=R.textures,$=R.isWebGLCubeRenderTarget===!0,yt=Z.length>1;if(yt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,a.memory.textures++),$){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let ft=0;ft<b.mipmaps.length;ft++)F.__webglFramebuffer[ot][ft]=s.createFramebuffer()}else F.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)F.__webglFramebuffer[ot]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ot=0,ft=Z.length;ot<ft;ot++){const qt=n.get(Z[ot]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Wt(R)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const ft=Z[ot];F.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);const qt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),pt=x(ft.internalFormat,qt,Q,ft.colorSpace,R.isXRRenderTarget===!0),At=Vt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,pt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),at(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,b);for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)Mt(F.__webglFramebuffer[ot][ft],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else Mt(F.__webglFramebuffer[ot],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,ft=Z.length;ot<ft;ot++){const qt=Z[ot],Q=n.get(qt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Bt(s.TEXTURE_2D,qt),Mt(F.__webglFramebuffer,R,qt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),m(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,j.__webglTexture),Bt(ot,b),b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)Mt(F.__webglFramebuffer[ft],R,b,s.COLOR_ATTACHMENT0,ot,ft);else Mt(F.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,ot,0);m(b)&&p(ot),e.unbindTexture()}R.depthBuffer&&Dt(R)}function $t(R){const b=R.textures;for(let F=0,j=b.length;F<j;F++){const Z=b[F];if(m(Z)){const $=v(R),yt=n.get(Z).__webglTexture;e.bindTexture($,yt),p($),e.unbindTexture()}}}const me=[],z=[];function je(R){if(R.samples>0){if(Wt(R)===!1){const b=R.textures,F=R.width,j=R.height;let Z=s.COLOR_BUFFER_BIT;const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(R),ot=b.length>1;if(ot)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const qt=n.get(b[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,F,j,0,0,F,j,Z,s.NEAREST),c===!0&&(me.length=0,z.length=0,me.push(s.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.resolveDepthBuffer===!1&&(me.push($),z.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const qt=n.get(b[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Vt(R){return Math.min(i.maxSamples,R.samples)}function Wt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Tt(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ce(R,b){const F=R.colorSpace,j=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Yi&&F!==Gn&&(Yt.getTransfer(F)===ne?(j!==un||Z!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function wt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Ht,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Wt}function um(s,t){function e(n,i=Gn){let r;const a=Yt.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===uo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return s.BYTE;if(n===Ic)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===ho)return s.INT;if(n===di)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===xs)return s.HALF_FLOAT;if(n===Nc)return s.ALPHA;if(n===zc)return s.RGB;if(n===un)return s.RGBA;if(n===Fc)return s.LUMINANCE;if(n===Oc)return s.LUMINANCE_ALPHA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===po)return s.RED;if(n===mo)return s.RED_INTEGER;if(n===kc)return s.RG;if(n===go)return s.RG_INTEGER;if(n===xo)return s.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Ua)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Fa||n===Oa||n===ka||n===Ba||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===$a||n===qa||n===Ya||n===ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rr||n===Ka||n===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rr)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Ja||n===Qa||n===to)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class dm extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Wn extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fm={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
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

}`;class gm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new De,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new nn({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xm extends ji{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const M=new gm,m=e.getContextAttributes();let p=null,v=null;const x=[],_=[],A=new gt;let S=null;const T=new Xe;T.viewport=new ie;const C=new Xe;C.viewport=new ie;const E=[T,C],y=new dm;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=x[q];return et===void 0&&(et=new Qr,x[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=x[q];return et===void 0&&(et=new Qr,x[q]=et),et.getGripSpace()},this.getHand=function(q){let et=x[q];return et===void 0&&(et=new Qr,x[q]=et),et.getHandSpace()};function k(q){const et=_.indexOf(q.inputSource);if(et===-1)return;const Mt=x[et];Mt!==void 0&&(Mt.update(q.inputSource,q.frame,l||a),Mt.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Y);for(let q=0;q<x.length;q++){const et=_[q];et!==null&&(_[q]=null,x[q].disconnect(et))}L=null,O=null,M.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,v=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new fi(d.framebufferWidth,d.framebufferHeight,{format:un,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,Mt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?$i:Oi,Mt=m.stencil?Xi:di);const Rt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Rt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new fi(f.textureWidth,f.textureHeight,{format:un,type:Rn,depthTexture:new th(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Y(q){for(let et=0;et<q.removed.length;et++){const Mt=q.removed[et],at=_.indexOf(Mt);at>=0&&(_[at]=null,x[at].disconnect(Mt))}for(let et=0;et<q.added.length;et++){const Mt=q.added[et];let at=_.indexOf(Mt);if(at===-1){for(let Dt=0;Dt<x.length;Dt++)if(Dt>=_.length){_.push(Mt),at=Dt;break}else if(_[Dt]===null){_[Dt]=Mt,at=Dt;break}if(at===-1)break}const Rt=x[at];Rt&&Rt.connect(Mt)}}const X=new P,J=new P;function W(q,et,Mt){X.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(Mt.matrixWorld);const at=X.distanceTo(J),Rt=et.projectionMatrix.elements,Dt=Mt.projectionMatrix.elements,Ht=Rt[14]/(Rt[10]-1),fe=Rt[14]/(Rt[10]+1),$t=(Rt[9]+1)/Rt[5],me=(Rt[9]-1)/Rt[5],z=(Rt[8]-1)/Rt[0],je=(Dt[8]+1)/Dt[0],Vt=Ht*z,Wt=Ht*je,Tt=at/(-z+je),ce=Tt*-z;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ce),q.translateZ(Tt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Rt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const wt=Ht+Tt,R=fe+Tt,b=Vt-ce,F=Wt+(at-ce),j=$t*fe/R*wt,Z=me*fe/R*wt;q.projectionMatrix.makePerspective(b,F,j,Z,wt,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function rt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let et=q.near,Mt=q.far;M.texture!==null&&(M.depthNear>0&&(et=M.depthNear),M.depthFar>0&&(Mt=M.depthFar)),y.near=C.near=T.near=et,y.far=C.far=T.far=Mt,(L!==y.near||O!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,O=y.far),T.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,y.layers.mask=T.layers.mask|C.layers.mask;const at=q.parent,Rt=y.cameras;rt(y,at);for(let Dt=0;Dt<Rt.length;Dt++)rt(Rt[Dt],at);Rt.length===2?W(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),dt(q,y,at)};function dt(q,et,Mt){Mt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(Mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=eo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let St=null;function Bt(q,et){if(h=et.getViewerPose(l||a),g=et,h!==null){const Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let at=!1;Mt.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let Dt=0;Dt<Mt.length;Dt++){const Ht=Mt[Dt];let fe=null;if(d!==null)fe=d.getViewport(Ht);else{const me=u.getViewSubImage(f,Ht);fe=me.viewport,Dt===0&&(t.setRenderTargetTextures(v,me.colorTexture,f.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(v))}let $t=E[Dt];$t===void 0&&($t=new Xe,$t.layers.enable(Dt),$t.viewport=new ie,E[Dt]=$t),$t.matrix.fromArray(Ht.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ht.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(fe.x,fe.y,fe.width,fe.height),Dt===0&&(y.matrix.copy($t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push($t)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Dt=u.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&M.init(t,Dt,i.renderState)}}for(let Mt=0;Mt<x.length;Mt++){const at=_[Mt],Rt=x[Mt];at!==null&&Rt!==void 0&&Rt.update(at,et,l||a)}St&&St(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const se=new Jc;se.setAnimationLoop(Bt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}}const ei=new ke,_m=new Ot;function vm(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,ei.copy(_),ei.x*=-1,ei.y*=-1,ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),m.envMapRotation.value.setFromMatrix4(_m.makeRotationFromEuler(ei)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(v,A);const S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){const x=u();v.__bindingPointIndex=x;const _=s.createBuffer(),A=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=i[v.id],_=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,T=_.length;S<T;S++){const C=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,y=C.length;E<y;E++){const L=C[E];if(d(L,S,E,A)===!0){const O=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let Y=0;Y<k.length;Y++){const X=k[Y],J=M(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,O+G,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,x,_,A){const S=v.value,T=x+"_"+_;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{const C=A[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(v){const x=v.uniforms;let _=0;const A=16;for(let T=0,C=x.length;T<C;T++){const E=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,L=E.length;y<L;y++){const O=E[y],k=Array.isArray(O.value)?O.value:[O.value];for(let G=0,Y=k.length;G<Y;G++){const X=k[G],J=M(X),W=_%A,rt=W%J.boundary,dt=W+rt;_+=rt,dt!==0&&A-dt<J.storage&&(_+=A-dt),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=J.storage}}}const S=_%A;return S>0&&(_+=A-S),v.__size=_,v.__cache={},this}function M(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class ym{constructor(t={}){const{canvas:e=lu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),M=new Int32Array(4);let m=null,p=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=$n,this.toneMappingExposure=1;const _=this;let A=!1,S=0,T=0,C=null,E=-1,y=null;const L=new ie,O=new ie;let k=null;const G=new Et(0);let Y=0,X=e.width,J=e.height,W=1,rt=null,dt=null;const St=new ie(0,0,X,J),Bt=new ie(0,0,X,J);let se=!1;const q=new vo;let et=!1,Mt=!1;const at=new Ot,Rt=new Ot,Dt=new P,Ht=new ie,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function me(){return C===null?W:1}let z=n;function je(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${co}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),z===null){const U="webgl2";if(z=je(U,w),z===null)throw je(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Vt,Wt,Tt,ce,wt,R,b,F,j,Z,$,yt,ot,ft,qt,Q,pt,At,Ct,mt,Xt,zt,re,I;function st(){Vt=new Tp(z),Vt.init(),zt=new um(z,Vt),Wt=new Mp(z,Vt,t,zt),Tt=new lm(z,Vt),Wt.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),ce=new Cp(z),wt=new q0,R=new hm(z,Vt,Tt,wt,Wt,zt,ce),b=new bp(_),F=new wp(_),j=new Nu(z),re=new _p(z,j),Z=new Ap(z,j,ce,re),$=new Lp(z,Z,j,ce),Ct=new Pp(z,Wt,R),Q=new yp(wt),yt=new $0(_,b,F,Vt,Wt,re,Q),ot=new vm(_,wt),ft=new j0,qt=new em(Vt),At=new xp(_,b,F,Tt,$,d,c),pt=new am(_,$,Wt),I=new Mm(z,ce,Wt,Tt),mt=new vp(z,Vt,ce),Xt=new Rp(z,Vt,ce),ce.programs=yt.programs,_.capabilities=Wt,_.extensions=Vt,_.properties=wt,_.renderLists=ft,_.shadowMap=pt,_.state=Tt,_.info=ce}st();const V=new xm(_,z);this.xr=V,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(X,J,!1))},this.getSize=function(w){return w.set(X,J)},this.setSize=function(w,U,B=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,J=U,e.width=Math.floor(w*W),e.height=Math.floor(U*W),B===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(X*W,J*W).floor()},this.setDrawingBufferSize=function(w,U,B){X=w,J=U,W=B,e.width=Math.floor(w*B),e.height=Math.floor(U*B),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(St)},this.setViewport=function(w,U,B,H){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,U,B,H),Tt.viewport(L.copy(St).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Bt)},this.setScissor=function(w,U,B,H){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,U,B,H),Tt.scissor(O.copy(Bt).multiplyScalar(W).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){Tt.setScissorTest(se=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(w=!0,U=!0,B=!0){let H=0;if(w){let N=!1;if(C!==null){const tt=C.texture.format;N=tt===xo||tt===go||tt===mo}if(N){const tt=C.texture.type,ct=tt===Rn||tt===di||tt===gs||tt===Xi||tt===uo||tt===fo,xt=At.getClearColor(),_t=At.getClearAlpha(),Lt=xt.r,Ut=xt.g,vt=xt.b;ct?(g[0]=Lt,g[1]=Ut,g[2]=vt,g[3]=_t,z.clearBufferuiv(z.COLOR,0,g)):(M[0]=Lt,M[1]=Ut,M[2]=vt,M[3]=_t,z.clearBufferiv(z.COLOR,0,M))}else H|=z.COLOR_BUFFER_BIT}U&&(H|=z.DEPTH_BUFFER_BIT),B&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ft.dispose(),qt.dispose(),wt.dispose(),b.dispose(),F.dispose(),$.dispose(),re.dispose(),I.dispose(),yt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Lo),V.removeEventListener("sessionend",Do),jn.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=ce.autoReset,U=pt.enabled,B=pt.autoUpdate,H=pt.needsUpdate,N=pt.type;st(),ce.autoReset=w,pt.enabled=U,pt.autoUpdate=B,pt.needsUpdate=H,pt.type=N}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){const U=w.target;U.removeEventListener("dispose",It),pe(U)}function pe(w){Re(w),wt.remove(w)}function Re(w){const U=wt.get(w).programs;U!==void 0&&(U.forEach(function(B){yt.releaseProgram(B)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,B,H,N,tt){U===null&&(U=fe);const ct=N.isMesh&&N.matrixWorld.determinant()<0,xt=uh(w,U,B,H,N);Tt.setMaterial(H,ct);let _t=B.index,Lt=1;if(H.wireframe===!0){if(_t=Z.getWireframeAttribute(B),_t===void 0)return;Lt=2}const Ut=B.drawRange,vt=B.attributes.position;let Kt=Ut.start*Lt,ae=(Ut.start+Ut.count)*Lt;tt!==null&&(Kt=Math.max(Kt,tt.start*Lt),ae=Math.min(ae,(tt.start+tt.count)*Lt)),_t!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,_t.count)):vt!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,vt.count));const he=ae-Kt;if(he<0||he===1/0)return;re.setup(N,H,xt,B,_t);let ze,Jt=mt;if(_t!==null&&(ze=j.get(_t),Jt=Xt,Jt.setIndex(ze)),N.isMesh)H.wireframe===!0?(Tt.setLineWidth(H.wireframeLinewidth*me()),Jt.setMode(z.LINES)):Jt.setMode(z.TRIANGLES);else if(N.isLine){let bt=H.linewidth;bt===void 0&&(bt=1),Tt.setLineWidth(bt*me()),N.isLineSegments?Jt.setMode(z.LINES):N.isLineLoop?Jt.setMode(z.LINE_LOOP):Jt.setMode(z.LINE_STRIP)}else N.isPoints?Jt.setMode(z.POINTS):N.isSprite&&Jt.setMode(z.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,_n=N._multiDrawCounts,Qt=N._multiDrawCount,rn=_t?j.get(_t).bytesPerElement:1,_i=wt.get(H).currentProgram.getUniforms();for(let Be=0;Be<Qt;Be++)_i.setValue(z,"_gl_DrawID",Be),Jt.render(bt[Be]/rn,_n[Be])}else if(N.isInstancedMesh)Jt.renderInstances(Kt,he,N.count);else if(B.isInstancedBufferGeometry){const bt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,_n=Math.min(B.instanceCount,bt);Jt.renderInstances(Kt,he,_n)}else Jt.render(Kt,he)};function ee(w,U,B){w.transparent===!0&&w.side===$e&&w.forceSinglePass===!1?(w.side=Le,w.needsUpdate=!0,ys(w,U,B),w.side=qn,w.needsUpdate=!0,ys(w,U,B),w.side=$e):ys(w,U,B)}this.compile=function(w,U,B=null){B===null&&(B=w),p=qt.get(B),p.init(U),x.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==B&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){const xt=tt[ct];ee(xt,B,N),H.add(xt)}else ee(tt,B,N),H.add(tt)}),x.pop(),p=null,H},this.compileAsync=function(w,U,B=null){const H=this.compile(w,U,B);return new Promise(N=>{function tt(){if(H.forEach(function(ct){wt.get(ct).currentProgram.isReady()&&H.delete(ct)}),H.size===0){N(w);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let sn=null;function xn(w){sn&&sn(w)}function Lo(){jn.stop()}function Do(){jn.start()}const jn=new Jc;jn.setAnimationLoop(xn),typeof self!="undefined"&&jn.setContext(self),this.setAnimationLoop=function(w){sn=w,V.setAnimationLoop(w),w===null?jn.stop():jn.start()},V.addEventListener("sessionstart",Lo),V.addEventListener("sessionend",Do),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,C),p=qt.get(w,x.length),p.init(U),x.push(p),Rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Rt),Mt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,Mt),m=ft.get(w,v.length),m.init(),v.push(m),V.enabled===!0&&V.isPresenting===!0){const tt=_.xr.getDepthSensingMesh();tt!==null&&br(tt,U,-1/0,_.sortObjects)}br(w,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,dt),$t=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,$t&&At.addToRenderList(m,w),this.info.render.frame++,et===!0&&Q.beginShadows();const B=p.state.shadowsArray;pt.render(B,w,U),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const tt=U.cameras;if(N.length>0)for(let ct=0,xt=tt.length;ct<xt;ct++){const _t=tt[ct];Uo(H,N,w,_t)}$t&&At.render(w);for(let ct=0,xt=tt.length;ct<xt;ct++){const _t=tt[ct];Io(m,w,_t,_t.viewport)}}else N.length>0&&Uo(H,N,w,U),$t&&At.render(w),Io(m,w,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(_,w,U),re.resetDefaultState(),E=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],et===!0&&Q.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function br(w,U,B,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){H&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);const ct=$.update(w),xt=w.material;xt.visible&&m.push(w,ct,xt,B,Ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const ct=$.update(w),xt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ht.copy(ct.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(xt)){const _t=ct.groups;for(let Lt=0,Ut=_t.length;Lt<Ut;Lt++){const vt=_t[Lt],Kt=xt[vt.materialIndex];Kt&&Kt.visible&&m.push(w,ct,Kt,B,Ht.z,vt)}}else xt.visible&&m.push(w,ct,xt,B,Ht.z,null)}}const tt=w.children;for(let ct=0,xt=tt.length;ct<xt;ct++)br(tt[ct],U,B,H)}function Io(w,U,B,H){const N=w.opaque,tt=w.transmissive,ct=w.transparent;p.setupLightsView(B),et===!0&&Q.setGlobalState(_.clippingPlanes,B),H&&Tt.viewport(L.copy(H)),N.length>0&&Ms(N,U,B),tt.length>0&&Ms(tt,U,B),ct.length>0&&Ms(ct,U,B),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Uo(w,U,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new fi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?xs:Rn,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[H.id],ct=H.viewport||L;tt.setSize(ct.z,ct.w);const xt=_.getRenderTarget();_.setRenderTarget(tt),_.getClearColor(G),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),$t&&At.render(B);const _t=_.toneMapping;_.toneMapping=$n;const Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),et===!0&&Q.setGlobalState(_.clippingPlanes,H),Ms(w,B,H),R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let vt=0,Kt=U.length;vt<Kt;vt++){const ae=U[vt],he=ae.object,ze=ae.geometry,Jt=ae.material,bt=ae.group;if(Jt.side===$e&&he.layers.test(H.layers)){const _n=Jt.side;Jt.side=Le,Jt.needsUpdate=!0,No(he,B,H,ze,Jt,bt),Jt.side=_n,Jt.needsUpdate=!0,Ut=!0}}Ut===!0&&(R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt))}_.setRenderTarget(xt),_.setClearColor(G,Y),Lt!==void 0&&(H.viewport=Lt),_.toneMapping=_t}function Ms(w,U,B){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=w.length;N<tt;N++){const ct=w[N],xt=ct.object,_t=ct.geometry,Lt=H===null?ct.material:H,Ut=ct.group;xt.layers.test(B.layers)&&No(xt,U,B,_t,Lt,Ut)}}function No(w,U,B,H,N,tt){w.onBeforeRender(_,U,B,H,N,tt),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(_,U,B,H,w,tt),N.transparent===!0&&N.side===$e&&N.forceSinglePass===!1?(N.side=Le,N.needsUpdate=!0,_.renderBufferDirect(B,U,H,N,w,tt),N.side=qn,N.needsUpdate=!0,_.renderBufferDirect(B,U,H,N,w,tt),N.side=$e):_.renderBufferDirect(B,U,H,N,w,tt),w.onAfterRender(_,U,B,H,N,tt)}function ys(w,U,B){U.isScene!==!0&&(U=fe);const H=wt.get(w),N=p.state.lights,tt=p.state.shadowsArray,ct=N.state.version,xt=yt.getParameters(w,N.state,tt,U,B),_t=yt.getProgramCacheKey(xt);let Lt=H.programs;H.environment=w.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(w.isMeshStandardMaterial?F:b).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",It),Lt=new Map,H.programs=Lt);let Ut=Lt.get(_t);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===ct)return Fo(w,xt),Ut}else xt.uniforms=yt.getUniforms(w),w.onBeforeCompile(xt,_),Ut=yt.acquireProgram(xt,_t),Lt.set(_t,Ut),H.uniforms=xt.uniforms;const vt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(vt.clippingPlanes=Q.uniform),Fo(w,xt),H.needsLights=fh(w),H.lightsStateVersion=ct,H.needsLights&&(vt.ambientLightColor.value=N.state.ambient,vt.lightProbe.value=N.state.probe,vt.directionalLights.value=N.state.directional,vt.directionalLightShadows.value=N.state.directionalShadow,vt.spotLights.value=N.state.spot,vt.spotLightShadows.value=N.state.spotShadow,vt.rectAreaLights.value=N.state.rectArea,vt.ltc_1.value=N.state.rectAreaLTC1,vt.ltc_2.value=N.state.rectAreaLTC2,vt.pointLights.value=N.state.point,vt.pointLightShadows.value=N.state.pointShadow,vt.hemisphereLights.value=N.state.hemi,vt.directionalShadowMap.value=N.state.directionalShadowMap,vt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,vt.spotShadowMap.value=N.state.spotShadowMap,vt.spotLightMatrix.value=N.state.spotLightMatrix,vt.spotLightMap.value=N.state.spotLightMap,vt.pointShadowMap.value=N.state.pointShadowMap,vt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function zo(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=ar.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Fo(w,U){const B=wt.get(w);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function uh(w,U,B,H,N){U.isScene!==!0&&(U=fe),R.resetTextureUnits();const tt=U.fog,ct=H.isMeshStandardMaterial?U.environment:null,xt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yi,_t=(H.isMeshStandardMaterial?F:b).get(H.envMap||ct),Lt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),vt=!!B.morphAttributes.position,Kt=!!B.morphAttributes.normal,ae=!!B.morphAttributes.color;let he=$n;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(he=_.toneMapping);const ze=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Jt=ze!==void 0?ze.length:0,bt=wt.get(H),_n=p.state.lights;if(et===!0&&(Mt===!0||w!==y)){const Ke=w===y&&H.id===E;Q.setState(H,w,Ke)}let Qt=!1;H.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==_n.state.version||bt.outputColorSpace!==xt||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==_t||H.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Q.numPlanes||bt.numIntersection!==Q.numIntersection)||bt.vertexAlphas!==Lt||bt.vertexTangents!==Ut||bt.morphTargets!==vt||bt.morphNormals!==Kt||bt.morphColors!==ae||bt.toneMapping!==he||bt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,bt.__version=H.version);let rn=bt.currentProgram;Qt===!0&&(rn=ys(H,U,N));let _i=!1,Be=!1,Zi=!1;const ue=rn.getUniforms(),fn=bt.uniforms;if(Tt.useProgram(rn.program)&&(_i=!0,Be=!0,Zi=!0),H.id!==E&&(E=H.id,Be=!0),_i||y!==w){Tt.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),hu(at),uu(at),ue.setValue(z,"projectionMatrix",at)):ue.setValue(z,"projectionMatrix",w.projectionMatrix),ue.setValue(z,"viewMatrix",w.matrixWorldInverse);const Ln=ue.map.cameraPosition;Ln!==void 0&&Ln.setValue(z,Dt.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Be=!0,Zi=!0)}if(N.isSkinnedMesh){ue.setOptional(z,N,"bindMatrix"),ue.setOptional(z,N,"bindMatrixInverse");const Ke=N.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ue.setValue(z,"boneTexture",Ke.boneTexture,R))}N.isBatchedMesh&&(ue.setOptional(z,N,"batchingTexture"),ue.setValue(z,"batchingTexture",N._matricesTexture,R),ue.setOptional(z,N,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",N._indirectTexture,R),ue.setOptional(z,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",N._colorsTexture,R));const Ji=B.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&Ct.update(N,B,rn),(Be||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,ue.setValue(z,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(fn.envMap.value=_t,fn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),Be&&(ue.setValue(z,"toneMappingExposure",_.toneMappingExposure),bt.needsLights&&dh(fn,Zi),tt&&H.fog===!0&&ot.refreshFogUniforms(fn,tt),ot.refreshMaterialUniforms(fn,H,W,J,p.state.transmissionRenderTarget[w.id]),ar.upload(z,zo(bt),fn,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ar.upload(z,zo(bt),fn,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(z,"center",N.center),ue.setValue(z,"modelViewMatrix",N.modelViewMatrix),ue.setValue(z,"normalMatrix",N.normalMatrix),ue.setValue(z,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ke=H.uniformsGroups;for(let Ln=0,Dn=Ke.length;Ln<Dn;Ln++){const Oo=Ke[Ln];I.update(Oo,rn),I.bind(Oo,rn)}}return rn}function dh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function fh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,B){wt.get(w.texture).__webglTexture=U,wt.get(w.depthTexture).__webglTexture=B;const H=wt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const B=wt.get(w);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,B=0){C=w,S=U,T=B;let H=!0,N=null,tt=!1,ct=!1;if(w){const _t=wt.get(w);if(_t.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(z.FRAMEBUFFER,null),H=!1;else if(_t.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(_t.__hasExternalTextures)R.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const vt=w.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&wt.has(vt)&&(w.width!==vt.image.width||w.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ct=!0);const Ut=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][B]:N=Ut[U],tt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?N=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[B]:N=Ut,L.copy(w.viewport),O.copy(w.scissor),k=w.scissorTest}else L.copy(St).multiplyScalar(W).floor(),O.copy(Bt).multiplyScalar(W).floor(),k=se;if(Tt.bindFramebuffer(z.FRAMEBUFFER,N)&&H&&Tt.drawBuffers(w,N),Tt.viewport(L),Tt.scissor(O),Tt.setScissorTest(k),tt){const _t=wt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,B)}else if(ct){const _t=wt.get(w.texture),Lt=U||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.__webglTexture,B||0,Lt)}E=-1},this.readRenderTargetPixels=function(w,U,B,H,N,tt,ct){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){Tt.bindFramebuffer(z.FRAMEBUFFER,xt);try{const _t=w.texture,Lt=_t.format,Ut=_t.type;if(!Wt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&B>=0&&B<=w.height-N&&z.readPixels(U,B,H,N,zt.convert(Lt),zt.convert(Ut),tt)}finally{const _t=C!==null?wt.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(w,U,B,H,N,tt,ct){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){const _t=w.texture,Lt=_t.format,Ut=_t.type;if(!Wt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-H&&B>=0&&B<=w.height-N){Tt.bindFramebuffer(z.FRAMEBUFFER,xt);const vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,vt),z.bufferData(z.PIXEL_PACK_BUFFER,tt.byteLength,z.STREAM_READ),z.readPixels(U,B,H,N,zt.convert(Lt),zt.convert(Ut),0);const Kt=C!==null?wt.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,Kt);const ae=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cu(z,ae,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,tt),z.deleteBuffer(vt),z.deleteSync(ae),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,B=0){w.isTexture!==!0&&(hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-B),N=Math.floor(w.image.width*H),tt=Math.floor(w.image.height*H),ct=U!==null?U.x:0,xt=U!==null?U.y:0;R.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,B,0,0,ct,xt,N,tt),Tt.unbindTexture()},this.copyTextureToTexture=function(w,U,B=null,H=null,N=0){w.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,B=null);let tt,ct,xt,_t,Lt,Ut,vt,Kt,ae;const he=w.isCompressedTexture?w.mipmaps[N]:w.image;B!==null?(tt=B.max.x-B.min.x,ct=B.max.y-B.min.y,xt=B.isBox3?B.max.z-B.min.z:1,_t=B.min.x,Lt=B.min.y,Ut=B.isBox3?B.min.z:0):(tt=he.width,ct=he.height,xt=he.depth||1,_t=0,Lt=0,Ut=0),H!==null?(vt=H.x,Kt=H.y,ae=H.z):(vt=0,Kt=0,ae=0);const ze=zt.convert(U.format),Jt=zt.convert(U.type);let bt;U.isData3DTexture?(R.setTexture3D(U,0),bt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),bt=z.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),bt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);const _n=z.getParameter(z.UNPACK_ROW_LENGTH),Qt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),rn=z.getParameter(z.UNPACK_SKIP_PIXELS),_i=z.getParameter(z.UNPACK_SKIP_ROWS),Be=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,he.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,he.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,_t),z.pixelStorei(z.UNPACK_SKIP_ROWS,Lt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ut);const Zi=w.isDataArrayTexture||w.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const fn=wt.get(w),Ji=wt.get(U),Ke=wt.get(fn.__renderTarget),Ln=wt.get(Ji.__renderTarget);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Dn=0;Dn<xt;Dn++)Zi&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,N,Ut+Dn),w.isDepthTexture?(ue&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.get(U).__webglTexture,N,ae+Dn),z.blitFramebuffer(_t,Lt,tt,ct,vt,Kt,tt,ct,z.DEPTH_BUFFER_BIT,z.NEAREST)):ue?z.copyTexSubImage3D(bt,N,vt,Kt,ae+Dn,_t,Lt,tt,ct):z.copyTexSubImage2D(bt,N,vt,Kt,ae+Dn,_t,Lt,tt,ct);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ue?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(bt,N,vt,Kt,ae,tt,ct,xt,ze,Jt,he.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(bt,N,vt,Kt,ae,tt,ct,xt,ze,he.data):z.texSubImage3D(bt,N,vt,Kt,ae,tt,ct,xt,ze,Jt,he):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,N,vt,Kt,tt,ct,ze,Jt,he.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,N,vt,Kt,he.width,he.height,ze,he.data):z.texSubImage2D(z.TEXTURE_2D,N,vt,Kt,tt,ct,ze,Jt,he);z.pixelStorei(z.UNPACK_ROW_LENGTH,_n),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,rn),z.pixelStorei(z.UNPACK_SKIP_ROWS,_i),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Be),N===0&&U.generateMipmaps&&z.generateMipmap(bt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,U,B=null,H=null,N=0){return w.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,B,H,N)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,Tt.reset(),re.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class yo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new yo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rh extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bm extends De{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Ye,h=Ye,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ii=new Ot,Vl=new Ot,Ws=[],Wl=new pi,Sm=new Ot,rs=new Pt,as=new mi;class Yn extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),Wl.copy(t.boundingBox).applyMatrix4(Ii),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),as.copy(t.boundingSphere).applyMatrix4(Ii),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ii),Vl.multiplyMatrices(n,Ii),rs.matrixWorld=Vl,rs.raycast(t,Ws);for(let a=0,o=Ws.length;a<o;a++){const c=Ws[a];c.instanceId=r,c.object=this,e.push(c)}Ws.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bm(new Float32Array(i*this.count),i,this.count,po,mn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ah extends gi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ur=new P,dr=new P,Xl=new Ot,os=new xr,Xs=new mi,ta=new P,$l=new P;class Em extends ye{constructor(t=new _e,e=new ah){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ur.fromBufferAttribute(e,i-1),dr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ur.distanceTo(dr);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(i),Xs.radius+=r,t.ray.intersectsSphere(Xs)===!1)return;Xl.copy(i).invert(),os.copy(t.ray).applyMatrix4(Xl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=d,m=g-1;M<m;M+=l){const p=h.getX(M),v=h.getX(M+1),x=$s(this,t,os,c,p,v);x&&e.push(x)}if(this.isLineLoop){const M=h.getX(g-1),m=h.getX(d),p=$s(this,t,os,c,M,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let M=d,m=g-1;M<m;M+=l){const p=$s(this,t,os,c,M,M+1);p&&e.push(p)}if(this.isLineLoop){const M=$s(this,t,os,c,g-1,d);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $s(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(ur.fromBufferAttribute(a,i),dr.fromBufferAttribute(a,r),e.distanceSqToSegment(ur,dr,ta,$l)>n)return;ta.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ta);if(!(c<t.near||c>t.far))return{distance:c,point:$l.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ql=new P,Yl=new P;class wm extends Em{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ql.fromBufferAttribute(e,i),Yl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ql.distanceTo(Yl);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tm extends gi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const jl=new Ot,so=new xr,qs=new mi,Ys=new P;class Am extends ye{constructor(t=new _e,e=new Tm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(i),qs.radius+=r,t.ray.intersectsSphere(qs)===!1)return;jl.copy(i).invert(),so.copy(t.ray).applyMatrix4(jl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,M=d;g<M;g++){const m=l.getX(g);Ys.fromBufferAttribute(u,m),Kl(Ys,m,c,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,M=d;g<M;g++)Ys.fromBufferAttribute(u,g),Kl(Ys,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kl(s,t,e,n,i,r,a){const o=so.distanceSqToPoint(s);if(o<e){const c=new P;so.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class xi extends De{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new gt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],r=[],a=[],o=new P,c=new Ot;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ae(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ae(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class oh extends Pn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Rm extends oh{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bo(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const js=new P,ea=new bo,na=new bo,ia=new bo;class ro extends Pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(js.subVectors(i[0],i[1]).add(i[0]),l=js);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(js.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),ea.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,M,m),na.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,M,m),ia.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),na.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ia.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ea.calc(c),na.calc(c),ia.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Cm(s,t){const e=1-s;return e*e*t}function Pm(s,t){return 2*(1-s)*s*t}function Lm(s,t){return s*s*t}function fs(s,t,e,n){return Cm(s,t)+Pm(s,e)+Lm(s,n)}function Dm(s,t){const e=1-s;return e*e*e*t}function Im(s,t){const e=1-s;return 3*e*e*s*t}function Um(s,t){return 3*(1-s)*s*s*t}function Nm(s,t){return s*s*s*t}function ps(s,t,e,n,i){return Dm(s,t)+Im(s,e)+Um(s,n)+Nm(s,i)}class zm extends Pn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,i.x,r.x,a.x,o.x),ps(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fm extends Pn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,i.x,r.x,a.x,o.x),ps(t,i.y,r.y,a.y,o.y),ps(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Om extends Pn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class km extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bm extends Pn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(fs(t,i.x,r.x,a.x),fs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends Pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(fs(t,i.x,r.x,a.x),fs(t,i.y,r.y,a.y),fs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hm extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Zl(o,c.x,l.x,h.x,u.x),Zl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var Gm=Object.freeze({__proto__:null,ArcCurve:Rm,CatmullRomCurve3:ro,CubicBezierCurve:zm,CubicBezierCurve3:Fm,EllipseCurve:oh,LineCurve:Om,LineCurve3:km,QuadraticBezierCurve:Bm,QuadraticBezierCurve3:lh,SplineCurve:Hm});class So extends _e{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ae(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new P,f=new gt,d=new P,g=new P,M=new P;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(g)}for(let v=0;v<=e;v++){const x=n+v*h*i,_=Math.sin(x),A=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*A,a.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);const T=c[3*S+0]*_,C=c[3*S+1],E=c[3*S+0]*A;l.push(T,C,E)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const _=x+v*t.length,A=_,S=_+t.length,T=_+t.length+1,C=_+1;r.push(A,S,C),r.push(T,C,S)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.points,t.segments,t.phiStart,t.phiLength)}}class Eo extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new P,h=new gt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vr extends _e{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const M=[],m=n/2;let p=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function v(){const _=new P,A=new P;let S=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const E=[],y=C/r,L=y*(e-t)+t;for(let O=0;O<=i;O++){const k=O/i,G=k*c+o,Y=Math.sin(G),X=Math.cos(G);A.x=L*Y,A.y=-y*n+m,A.z=L*X,u.push(A.x,A.y,A.z),_.set(Y,T,X).normalize(),f.push(_.x,_.y,_.z),d.push(k,1-y),E.push(g++)}M.push(E)}for(let C=0;C<i;C++)for(let E=0;E<r;E++){const y=M[E][C],L=M[E+1][C],O=M[E+1][C+1],k=M[E][C+1];(t>0||E!==0)&&(h.push(y,L,k),S+=3),(e>0||E!==r-1)&&(h.push(L,O,k),S+=3)}l.addGroup(p,S,0),p+=S}function x(_){const A=g,S=new gt,T=new P;let C=0;const E=_===!0?t:e,y=_===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const L=g;for(let O=0;O<=i;O++){const G=O/i*c+o,Y=Math.cos(G),X=Math.sin(G);T.x=E*X,T.y=m*y,T.z=E*Y,u.push(T.x,T.y,T.z),f.push(0,y,0),S.x=Y*.5+.5,S.y=X*.5*y+.5,d.push(S.x,S.y),g++}for(let O=0;O<i;O++){const k=A+O,G=L+O;_===!0?h.push(G,G+1,k):h.push(G+1,G,k),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wo extends vr{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new wo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vs extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new P,_=new P,A=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],x),d(e[S+1],_),d(e[S+2],A),c(x,_,A,v)}function c(v,x,_,A){const S=A+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const E=v.clone().lerp(_,C/S),y=x.clone().lerp(_,C/S),L=S-C;for(let O=0;O<=L;O++)O===0&&C===S?T[C][O]=E:T[C][O]=E.clone().lerp(y,O/L)}for(let C=0;C<S;C++)for(let E=0;E<2*(S-C)-1;E++){const y=Math.floor(E/2);E%2===0?(f(T[C][y+1]),f(T[C+1][y]),f(T[C][y])):(f(T[C][y+1]),f(T[C+1][y+1]),f(T[C+1][y]))}}function l(v){const x=new P;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const v=new P;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const _=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(_,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const x=a[v+0],_=a[v+2],A=a[v+4],S=Math.max(x,_,A),T=Math.min(x,_,A);S>.9&&T<.1&&(x<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const _=v*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const v=new P,x=new P,_=new P,A=new P,S=new gt,T=new gt,C=new gt;for(let E=0,y=0;E<r.length;E+=9,y+=6){v.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),S.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),A.copy(v).add(x).add(_).divideScalar(3);const L=m(A);M(S,y+0,v,L),M(T,y+2,x,L),M(C,y+4,_,L)}}function M(v,x,_,A){A<0&&v.x===1&&(a[x]=v.x-1),_.x===0&&_.z===0&&(a[x]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.vertices,t.indices,t.radius,t.details)}}class fr extends vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fr(t.radius,t.detail)}}class To extends vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new To(t.radius,t.detail)}}class Ao extends vs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class Mr extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/i,d=new P,g=new gt;for(let M=0;M<=i;M++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let M=0;M<i;M++){const m=M*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,_=v+n+1,A=v+n+2,S=v+1;o.push(x,_,S),o.push(_,A,S)}}this.setIndex(o),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ro extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const S=A/e;u.x=-t*Math.cos(i+S*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+S*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),m.push(S+_,1-x),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const x=h[p][v+1],_=h[p][v],A=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&d.push(x,_,S),(p!==n-1||c<Math.PI)&&d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yr extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const M=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const M=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,v=(i+1)*d+g;a.push(M,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pr extends _e{constructor(t=new lh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,c=new P,l=new gt;let h=new P;const u=[],f=[],d=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function M(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),p()}function m(x){h=t.getPointAt(x/e,h);const _=a.normals[x],A=a.binormals[x];for(let S=0;S<=i;S++){const T=S/i*Math.PI*2,C=Math.sin(T),E=-Math.cos(T);c.x=E*_.x+C*A.x,c.y=E*_.y+C*A.y,c.z=E*_.z+C*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){const A=(i+1)*(x-1)+(_-1),S=(i+1)*x+(_-1),T=(i+1)*x+_,C=(i+1)*(x-1)+_;g.push(A,S,C),g.push(S,T,C)}}function v(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pr(new Gm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Me extends gi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Co extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vm extends Co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sa=new Ot,Jl=new P,Ql=new P;class ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tc=new Ot,ls=new P,ra=new P;class Wm extends ch{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(ls),ra.copy(n.position),ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ra),n.updateMatrixWorld(),i.makeTranslation(-ls.x,-ls.y,-ls.z),tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc)}}class hh extends Co{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xm extends ch{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ec extends Co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Xm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $m{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=nc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nc(){return performance.now()}const ic=new Ot;class qm{constructor(t,e,n=0,i=1/0){this.ray=new xr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new _o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ic.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ic),this}intersectObject(t,e=!0,n=[]){return ao(t,this,n,e),n.sort(sc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ao(t[i],this,n,e);return n.sort(sc),n}}function sc(s,t){return s.distance-t.distance}function ao(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)ao(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:co}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=co);class Ym extends rh{constructor(){super();const t=new Cn;t.deleteAttribute("uv");const e=new Me({side:Le}),n=new Me,i=new hh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Pt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Pt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new Pt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Pt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Pt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Pt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Pt(t,Ui(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new Pt(t,Ui(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Pt(t,Ui(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const M=new Pt(t,Ui(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);const m=new Pt(t,Ui(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Pt(t,Ui(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ui(s){const t=new Oe;return t.color.setScalar(s),t}function jm(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new _e;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=rc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let M=0;M<a[h].length;++M)d.push(a[h][M][f]);const g=rc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function rc(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Te(a,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const M=h.getComponent(f,g);o.setComponent(f+u,g,M)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function dn(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function gn(s,{srgb:t=!0,repeat:e=1,aniso:n=4}={}){const i=new xi(s);return t&&(i.colorSpace=Ne),i.wrapS=i.wrapT=ms,i.repeat.set(e,e),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=Vn,i.magFilter=hn,i}function Km(s=4,t=!1){const[n,i]=dn(1024),[r,a]=dn(1024),[o,c]=dn(1024),l=h=>h/48*1024;i.fillStyle=t?"#454e5c":"#3f454f",i.fillRect(0,0,1024,1024),a.fillStyle="#808080",a.fillRect(0,0,1024,1024),c.fillStyle="#bcbcbc",c.fillRect(0,0,1024,1024);for(let h=0;h<6500;h++){const u=Math.random()*1024,f=Math.random()*1024;if(!(u<l(4.2)||u>l(43.8)||f<l(4.2)||f>l(43.8)))continue;const g=Math.random()<.5?255:0;i.fillStyle=`rgba(${g},${g},${g},0.055)`,i.fillRect(u,f,2,2),a.fillStyle=g?"#969696":"#6c6c6c",a.fillRect(u,f,2,2)}i.fillStyle="rgba(0,0,0,0.08)",i.fillRect(l(1.4),0,l(1.2),1024),i.fillRect(l(45.4),0,l(1.2),1024),i.fillRect(0,l(1.4),1024,l(1.2)),i.fillRect(0,l(45.4),1024,l(1.2)),i.fillStyle="#ffd53d";for(let h=8;h<=38;h+=6)i.fillRect(0,l(h),l(.32),l(3.2)),i.fillRect(1024-l(.32),l(h),l(.32),l(3.2)),i.fillRect(l(h),0,l(3.2),l(.32)),i.fillRect(l(h),1024-l(.32),l(3.2),l(.32));i.fillStyle="rgba(255,255,255,0.45)",i.fillRect(l(3.62),l(7.6),l(.16),l(32.8)),i.fillRect(l(44.22),l(7.6),l(.16),l(32.8)),i.fillRect(l(7.6),l(3.62),l(32.8),l(.16)),i.fillRect(l(7.6),l(44.22),l(32.8),l(.16)),i.fillStyle="#f2f6fa";for(let h=.6;h<3.6;h+=1)i.fillRect(l(h),l(4.6),l(.55),l(2.2)),i.fillRect(l(48-h-.55),l(4.6),l(.55),l(2.2)),i.fillRect(l(h),l(41.2),l(.55),l(2.2)),i.fillRect(l(48-h-.55),l(41.2),l(.55),l(2.2)),i.fillRect(l(4.6),l(h),l(2.2),l(.55)),i.fillRect(l(4.6),l(48-h-.55),l(2.2),l(.55)),i.fillRect(l(41.2),l(h),l(2.2),l(.55)),i.fillRect(l(41.2),l(48-h-.55),l(2.2),l(.55));i.fillStyle="rgba(255,255,255,0.85)",i.fillRect(l(.3),l(7.2),l(3.4),l(.45)),i.fillRect(l(44.3),l(40.35),l(3.4),l(.45)),i.fillRect(l(40.35),l(.3),l(.45),l(3.4)),i.fillRect(l(7.2),l(44.3),l(.45),l(3.4)),i.fillStyle="rgba(15,20,30,0.38)",i.fillRect(l(3.7),l(3.7),l(40.6),l(40.6)),i.fillStyle="#cfd7e0",i.fillRect(l(4),l(4),l(40),l(40)),i.fillStyle="#e8edf2",i.fillRect(l(4.35),l(4.35),l(39.3),l(39.3)),a.fillStyle="#c8c8c8",a.fillRect(l(4),l(4),l(40),l(40)),c.fillStyle="#dedede",c.fillRect(l(4),l(4),l(40),l(40)),i.strokeStyle="rgba(120,132,148,0.42)",i.lineWidth=2,a.strokeStyle="#606060",a.lineWidth=2;for(let h=4;h<=44;h+=2)i.beginPath(),i.moveTo(l(h),l(4)),i.lineTo(l(h),l(6)),i.moveTo(l(h),l(42)),i.lineTo(l(h),l(44)),i.stroke(),a.beginPath(),a.moveTo(l(h),l(4)),a.lineTo(l(h),l(6)),a.moveTo(l(h),l(42)),a.lineTo(l(h),l(44)),a.stroke(),i.beginPath(),i.moveTo(l(4),l(h)),i.lineTo(l(6),l(h)),i.moveTo(l(42),l(h)),i.lineTo(l(44),l(h)),i.stroke(),a.beginPath(),a.moveTo(l(4),l(h)),a.lineTo(l(6),l(h)),a.moveTo(l(42),l(h)),a.lineTo(l(44),l(h)),a.stroke();i.fillStyle="#38404a";for(const[h,u]of[[4.05,16],[4.05,32],[43.55,16],[43.55,32]])i.fillRect(l(h),l(u),l(.42),l(1.2));if(i.fillStyle=t?"#b9c2cc":"#73d64b",i.fillRect(l(6),l(6),l(36),l(36)),c.fillStyle=t?"#d8d8d8":"#f4f4f4",c.fillRect(l(6),l(6),l(36),l(36)),a.fillStyle="#909090",a.fillRect(l(6),l(6),l(36),l(36)),t){i.strokeStyle="rgba(70,82,96,0.25)",i.lineWidth=2;for(let h=6;h<=42;h+=4)i.beginPath(),i.moveTo(l(h),l(6)),i.lineTo(l(h),l(42)),i.moveTo(l(6),l(h)),i.lineTo(l(42),l(h)),i.stroke();i.strokeStyle="rgba(255,210,48,0.65)",i.lineWidth=4,i.strokeRect(l(7.5),l(7.5),l(33),l(33))}else{for(let h=6;h<42;h+=3)i.fillStyle=(h/3|0)%2===0?"rgba(255,255,210,0.09)":"rgba(30,110,25,0.07)",i.fillRect(l(h),l(6),l(3),l(36));for(let h=0;h<1800;h++){const u=l(6.4+Math.random()*35.2),f=l(6.4+Math.random()*35.2);i.fillStyle=Math.random()<.5?"rgba(42,145,32,0.22)":"rgba(175,245,105,0.26)",i.fillRect(u,f,3,7),a.fillStyle="#a8a8a8",a.fillRect(u,f,3,6)}for(let h=0;h<160;h++){const u=l(7+Math.random()*34),f=l(7+Math.random()*34);Math.abs(u-1024/2)<l(2.2)||Math.abs(f-1024/2)<l(2.2)||(i.fillStyle=h%3===0?"rgba(255,248,160,0.65)":h%3===1?"rgba(255,255,255,0.55)":"rgba(130,235,90,0.45)",i.fillRect(u,f,4,4))}i.fillStyle="#dcc896",i.fillRect(l(6),l(22.3),l(36),l(3.4)),i.fillRect(l(22.3),l(6),l(3.4),l(36)),i.fillStyle="#efe0b4",i.fillRect(l(6),l(22.65),l(36),l(2.7)),i.fillRect(l(22.65),l(6),l(2.7),l(36)),i.strokeStyle="rgba(160,136,88,0.35)",i.lineWidth=2;for(let h=6;h<=42;h+=1.8)i.beginPath(),i.moveTo(l(h),l(22.65)),i.lineTo(l(h),l(25.35)),i.stroke(),i.beginPath(),i.moveTo(l(22.65),l(h)),i.lineTo(l(25.35),l(h)),i.stroke()}return i.strokeStyle="rgba(50,70,50,0.25)",i.lineWidth=3,i.strokeRect(l(6),l(6),l(36),l(36)),{map:gn(n,{srgb:!0,repeat:14,aniso:s}),bumpMap:gn(r,{srgb:!1,repeat:14,aniso:s}),roughnessMap:gn(o,{srgb:!1,repeat:14,aniso:s})}}function Zm(s=4){const[e,n]=dn(512),[i,r]=dn(512);n.fillStyle="#f8f8f8",n.fillRect(0,0,512,512),r.fillStyle="#888888",r.fillRect(0,0,512,512);const a=8,o=512/a;for(let c=0;c<a;c++){const l=c*o,h=244+c%3*4;n.fillStyle=`rgb(${h},${h},${h})`,n.fillRect(0,l,512,o),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,l,512,3),r.fillStyle="#404040",r.fillRect(0,l,512,4);for(let u=0;u<28;u++){const f=l+4+Math.random()*(o-8);n.fillStyle=Math.random()<.5?"rgba(0,0,0,0.035)":"rgba(255,255,255,0.08)",n.fillRect(0,f,512,1.5+Math.random()*2),r.fillStyle=Math.random()<.5?"#787878":"#969696",r.fillRect(0,f,512,2)}}return{map:gn(e,{srgb:!0,repeat:1,aniso:s}),bumpMap:gn(i,{srgb:!1,repeat:1,aniso:s})}}function Jm(s=4){const[e,n]=dn(512),[i,r]=dn(512),[a,o]=dn(512);n.fillStyle="#ffffff",n.fillRect(0,0,512,512),r.fillStyle="#848484",r.fillRect(0,0,512,512),o.fillStyle="#323232",o.fillRect(0,0,512,512),n.strokeStyle="rgba(0,0,0,0.09)",n.lineWidth=2,r.strokeStyle="#484848",r.strokeWidth=2,r.lineWidth=2,o.strokeStyle="#9a9a9a",o.lineWidth=4;for(let l=0;l<=4;l++){const h=l*512/4;n.beginPath(),n.moveTo(h,0),n.lineTo(h,512),n.moveTo(0,h),n.lineTo(512,h),n.stroke(),r.beginPath(),r.moveTo(h,0),r.lineTo(h,512),r.moveTo(0,h),r.lineTo(512,h),r.stroke(),o.beginPath(),o.moveTo(h,0),o.lineTo(h,512),o.moveTo(0,h),o.lineTo(512,h),o.stroke()}const c=n.createLinearGradient(0,0,512,512);c.addColorStop(0,"rgba(255,255,255,0.12)"),c.addColorStop(.5,"rgba(255,255,255,0)"),c.addColorStop(1,"rgba(255,255,255,0.10)"),n.fillStyle=c,n.fillRect(0,0,512,512);for(let l=0;l<500;l++){const h=Math.random()*512,u=Math.random()*512;n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(h,u,26,1.5)}return{map:gn(e,{srgb:!0,repeat:1,aniso:s}),bumpMap:gn(i,{srgb:!1,repeat:1,aniso:s}),roughnessMap:gn(a,{srgb:!1,repeat:1,aniso:s})}}function Qm(s=4){const[e,n]=dn(256),[i,r]=dn(256);n.fillStyle="#f6f6f6",n.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let a=0;a<240;a++){const o=Math.random()*256,c=Math.random()*256,l=10+Math.random()*20,h=Math.random()<.5;n.fillStyle=h?"rgba(255,255,255,0.16)":"rgba(0,0,0,0.08)",n.fillRect(o,c,l,l*.75),r.fillStyle=h?"#a8a8a8":"#646464",r.fillRect(o,c,l,l*.75)}return{map:gn(e,{srgb:!0,repeat:1,aniso:s}),bumpMap:gn(i,{srgb:!1,repeat:1,aniso:s})}}function tg(s=!1){const[e,n]=dn(512),i=512/2;n.clearRect(0,0,512,512);const r=o=>o/672*512;n.fillStyle=s?"rgba(130,155,180,0.22)":"rgba(185,198,215,0.48)",n.fillRect(0,0,512,512),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(i,i,r(248),0,Math.PI*2),n.fill(),n.globalCompositeOperation="source-over",n.fillStyle=s?"rgba(170,165,150,0.2)":"rgba(195,182,155,0.42)",n.beginPath(),n.arc(i,i,r(248),0,Math.PI*2),n.fill(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(i,i,r(168),0,Math.PI*2),n.fill();const a=new xi(e);return a.colorSpace=Ne,a}const ve=0,ac=1,oi=2,oc=3,eg=4,te=16777215,Ks=new Et;function Po(s,t){Ks.setHex(t);const e=s.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=Ks.r,n[i*3+1]=Ks.g,n[i*3+2]=Ks.b;return s.setAttribute("color",new Te(n,3)),s}function D(s,t,e,n,i=0,r=0,a=0,o=0,c=0){const l=new Cn(s,t,e);return c&&l.rotateZ(c),o&&l.rotateY(o),l.translate(i,r,a),Po(l,n)}function ut(s,t,e,n,i,r=0,a=0,o=0,c=0){const l=new vr(s,t,e,n);return c&&l.rotateX(c),l.translate(r,a,o),Po(l,i)}function Ve(s,t,e,n,i=0,r=0,a=0,o=0){const c=new wo(s,t,e);return o&&c.rotateY(o),c.translate(i,r,a),Po(c,n)}const Ie=(s,t)=>D(s,.035,t,2503229,0,.02,0),Zt=s=>{const t=jm(s.map(e=>(e.clearGroups(),e)),!1);return t.computeBoundingSphere(),t};let aa=null;function ng(){if(aa)return aa;const s={},t=(l,h,u)=>{const f=[D(.62,.62,.62,l,0,.35,0),D(.7,.11,.7,h,0,.08,0),D(.7,.11,.7,h,0,.62,0),D(.66,.09,.66,h,0,.35,0,0,Math.PI/4)];for(const d of[-1,1])for(const g of[-1,1])f.push(D(.11,.66,.11,h,d*.3,.35,g*.3)),f.push(D(.13,.08,.13,u,d*.3,.62,g*.3)),f.push(D(.13,.08,.13,u,d*.3,.08,g*.3));return f};s.leaf=Zt([D(.44,.05,.24,te,0,.03,0),D(.32,.05,.3,te,.04,.03,0),D(.48,.06,.04,14606046,0,.04,0)]),s.cone=Zt([D(.54,.07,.54,2764598,0,.035,0),D(.46,.06,.46,16738842,0,.08,0),Ve(.21,.68,8,16738842,0,.44,0),ut(.105,.145,.14,8,16777215,0,.45,0),ut(.155,.185,.1,8,16777215,0,.24,0)]),s.crate=Zt(t(14459228,9262887,6121331)),s.gold=Zt(t(16769101,15900421,16775364)),s.hydrant=Zt([ut(.28,.32,.12,8,11017501,0,.06,0),ut(.21,.24,.68,10,15414324,0,.42,0),ut(.27,.27,.09,10,12722465,0,.76,0),Ve(.2,.2,10,15414324,0,.9,0),ut(.06,.06,.09,6,14870768,0,1.02,0),D(.6,.15,.15,14213354,0,.54,0),D(.16,.16,.28,14213354,0,.52,.16)]);const e=[D(.15,1.02,.15,te,-.82,.51,0),D(.15,1.02,.15,te,.82,.51,0),D(.19,.08,.19,15265266,-.82,1.04,0),D(.19,.08,.19,15265266,.82,1.04,0),D(1.68,.1,.07,te,0,.74,-.02),D(1.68,.1,.07,te,0,.3,-.02)];for(let l=-.56;l<=.57;l+=.28)e.push(D(.15,.84,.05,te,l,.46,.03)),e.push(Ve(.095,.14,4,te,l,.94,.03,Math.PI/4));s.fence=Zt(e),s.barrel=Zt([ut(.35,.35,.94,10,te,0,.47,0),ut(.385,.385,.07,10,4937059,0,.08,0),ut(.38,.38,.07,10,4937059,0,.34,0),ut(.38,.38,.07,10,4937059,0,.62,0),ut(.385,.385,.07,10,4937059,0,.9,0),ut(.31,.31,.03,10,9410982,0,.94,0),ut(.05,.05,.06,6,14212838,.14,.97,.08)]),s.fuel=Zt([ut(.39,.39,1.04,10,15739691,0,.52,0),ut(.425,.425,.24,10,16767035,0,.52,0),ut(.43,.43,.07,10,1975339,0,.1,0),ut(.43,.43,.07,10,1975339,0,.37,0),ut(.43,.43,.07,10,1975339,0,.67,0),ut(.43,.43,.07,10,1975339,0,.96,0),ut(.11,.11,.12,6,16767035,.14,1.08,0)]),s.lamp=Zt([ut(.24,.3,.22,8,3884114,0,.11,0),ut(.16,.22,.42,8,4937318,0,.42,0),ut(.08,.12,3.3,8,3291975,0,2.25,0),D(1.05,.1,.12,3291975,.46,3.84,0),D(.55,.07,.08,4937318,.28,3.6,0,0,.62),D(.48,.1,.38,2502200,.86,3.82,0),D(.42,.22,.32,16773800,.86,3.66,0)]),s.bench=Zt([D(1.76,.07,.16,13930573,0,.46,.16),D(1.76,.07,.16,13074752,0,.46,-.02),D(1.76,.07,.16,13930573,0,.46,-.19),D(1.76,.15,.06,13074752,0,.68,-.25),D(1.76,.15,.06,13930573,0,.87,-.27),D(.1,.46,.52,2896960,-.74,.23,0),D(.1,.46,.52,2896960,.74,.23,0),D(.1,.52,.08,2896960,-.74,.7,-.26),D(.1,.52,.08,2896960,.74,.7,-.26),D(.09,.07,.48,3884372,-.74,.62,-.02),D(.09,.07,.48,3884372,.74,.62,-.02)]),s.bin=Zt([ut(.35,.29,.88,10,te,0,.44,0),ut(.38,.36,.08,10,4015698,0,.88,0),ut(.39,.39,.09,10,5397867,0,.96,0),Ve(.36,.16,10,4542300,0,1.08,0),D(.22,.07,.07,13161182,0,1.18,0)]),s.tree=Zt([D(.86,.35,.86,7292192,0,.18,0),D(.56,2,.56,9198123,0,1.1,0),D(.32,.75,.32,8212004,.45,1.85,.2,0,-.45),D(2.4,1.45,2.4,3973954,0,2.45,0),D(1.5,1.25,1.5,5027913,.85,2.75,.55),D(1.45,1.2,1.45,4500804,-.85,2.65,-.5),D(1.9,1.25,1.9,6082898,-.1,3.55,.1),D(1.15,.95,1.15,7594854,.35,4.35,-.2),D(.95,.75,.95,8711540,-.25,4.65,.25)]),s.fountain=Zt([ut(2.55,2.75,.22,10,12502993,0,.11,0),ut(2.35,2.45,.62,10,14476267,0,.44,0),ut(2.05,2.05,.16,10,3325951,0,.68,0),ut(.5,.62,1.6,10,13489888,0,1.35,0),ut(1.25,.62,.38,10,15002352,0,2.1,0),ut(1.02,1.02,.12,10,6084863,0,2.28,0),ut(.24,.32,.85,8,13628927,0,2.72,0),ut(.45,.15,.28,8,16777215,0,3.22,0)]);const n=(l,h,u,f)=>{const d=[];for(const g of l)for(const M of[-1,1])d.push(ut(u,u,f,10,1711652,g,u,M*h,Math.PI/2)),d.push(ut(u*.56,u*.56,f+.04,8,14476525,g,u,M*h,Math.PI/2)),d.push(ut(u*.22,u*.22,f+.06,6,6451328,g,u,M*h,Math.PI/2));return d};s.car=Zt([Ie(3.9,2.05),D(3.75,.24,1.82,2963010,0,.44,0),D(3.86,.22,1.68,14213352,0,.48,0),D(3.65,.68,1.78,te,0,.84,0),D(1.15,.16,1.56,te,1.25,1.22,0),D(2.05,.74,1.54,te,-.25,1.52,0),D(2.12,.44,1.58,1848399,-.25,1.54,0),D(.14,.48,1.6,te,.68,1.54,0),D(.14,.48,1.6,te,-.3,1.54,0),D(.16,.48,1.6,te,-1.16,1.54,0),D(.18,.12,.24,te,.42,1.28,.94),D(.18,.12,.24,te,.42,1.28,-.94),D(.24,.1,1.52,2503232,-1.72,1.32,0),D(.08,.24,.76,2238771,1.85,.74,0),D(.07,.22,.36,16774846,1.84,.88,.62),D(.07,.22,.36,16774846,1.84,.88,-.62),D(.07,.2,.38,16723502,-1.84,.88,.6),D(.07,.2,.38,16723502,-1.84,.88,-.6),...n([-1.15,1.15],.82,.4,.3)]),s.shed=Zt([Ie(3.5,3.5),D(3.2,.24,3.2,9411238,0,.12,0),D(3,2.15,3,te,0,1.3,0),Ve(2.62,1.48,4,6061969,0,3.05,0,Math.PI/4),D(1.12,1.75,.1,7225888,0,1.08,1.52),D(.96,1.6,.12,10052148,0,1.08,1.53),D(.9,.7,.1,8377599,1.52,1.55,0)]),s.house=Zt([Ie(6.8,7.6),D(6.3,.36,6.3,10134704,0,.18,0),D(6,3.9,6,te,0,2.3,0),D(3.2,.28,1.5,12093010,0,.22,3.65),D(2.2,.14,.55,10251582,0,.08,4.55),D(3.4,.22,1.6,13654078,0,2.85,3.7),D(.22,2.5,.22,16777215,-1.45,1.55,4.25),D(.22,2.5,.22,16777215,1.45,1.55,4.25),Ve(5.15,3,4,13654078,0,5.72,0,Math.PI/4),D(6.45,.24,6.45,16777215,0,4.28,0),D(1.48,2.36,.1,16777215,0,1.54,3.02),D(1.26,2.22,.13,8013350,0,1.5,3.03),D(.12,.12,.16,16767035,.42,1.42,3.07),D(1.52,1.32,.1,16777215,-1.92,2.75,3.02),D(1.28,1.08,.13,8048895,-1.92,2.75,3.03),D(1.52,1.32,.1,16777215,1.92,2.75,3.02),D(1.28,1.08,.13,8048895,1.92,2.75,3.03),D(.1,1.32,1.52,16777215,3.02,2.75,0),D(.13,1.08,1.28,8048895,3.03,2.75,0),D(.1,1.32,1.52,16777215,-3.02,2.75,0),D(.13,1.08,1.28,8048895,-3.03,2.75,0),D(.85,2.2,.85,10241334,1.7,6.2,-1.1),D(1.05,.22,1.05,13620958,1.7,7.35,-1.1)]),s.truck=Zt([Ie(7.5,2.7),D(7.1,.48,2.1,2962752,0,.72,0),D(.32,.36,2.38,14476525,3.65,.84,0),D(2.1,2.2,2.32,te,2.52,2,0),D(.12,.92,2.08,1716556,3.55,2.45,0),D(.32,.14,2.28,te,3.62,3.05,0),D(.1,.65,1.45,2502459,3.58,1.48,0),D(.08,.24,.36,16774320,3.58,1.32,.86),D(.08,.24,.36,16774320,3.58,1.32,-.86),ut(.08,.08,2.6,6,14213352,1.35,2.4,1.12),ut(.08,.08,2.6,6,14213352,1.35,2.4,-1.12),D(4.95,2.95,2.44,15922680,-.95,2.42,0),D(5,.36,2.48,3902463,-.95,1.65,0),D(.1,2.6,2.15,13358302,-3.45,2.42,0),...n([-2.6,-1.35,2.52],1.06,.5,.36)]);const i=[];for(let l=-2.4;l<=2.41;l+=.6)i.push(D(.12,2.42,2.6,13686492,l,1.32,0));s.container=Zt([Ie(6.4,2.9),D(6.05,2.62,2.5,te,0,1.31,0),...i,D(6.14,.18,2.58,4542300,0,.09,0),D(6.14,.18,2.58,4542300,0,2.58,0),D(.08,2.48,2.38,10134704,3.04,1.31,0),D(.1,2.35,.08,14542060,3.08,1.31,-.4),D(.1,2.35,.08,14542060,3.08,1.31,.4)]),s.silo=Zt([Ie(5.6,5.6),ut(2.65,2.75,.5,12,8029586,0,.25,0),ut(2.5,2.5,12,12,te,0,6.2,0),ut(2.6,2.6,.32,12,11056320,0,3.2,0),ut(2.62,2.62,.42,12,16767035,0,7,0),ut(2.6,2.6,.32,12,11056320,0,11.2,0),Ve(2.65,2.2,12,15002610,0,13.3,0),D(.9,.7,.9,9082528,0,14.5,0),D(.35,12.2,.22,6055536,2.55,6.4,0)]);const r=[];for(let l=3.5;l<=27;l+=3.5)r.push(D(1.75,.26,1.75,13932046,0,l,0));s.crane=Zt([Ie(4.4,4.4),D(3.8,1.2,3.8,7305861,0,.6,0),D(1.35,29,1.35,16761370,0,15.2,0),...r,D(22.5,1,1.2,16761370,6,30.1,0),D(3.4,2.2,2,5594728,-6.5,29.3,0),D(2,1.8,2,2975912,.3,28.5,1.5),D(2.08,.85,2.08,10281727,.3,28.7,1.5),D(.14,9.2,.14,2236962,14,25,0),D(1.1,.9,1.1,4475732,14,20.2,0),Ve(1.1,3.2,4,16761370,0,32.1,0,Math.PI/4)]),s.warehouse=Zt([Ie(19.2,13.4),D(18.5,.55,12.8,9279910,0,.28,0),D(18,7.8,12,te,0,4.2,0),D(18.9,.72,12.9,7569807,0,8.45,0),D(18.6,1.25,4.6,6385274,0,9.35,0),D(4.3,5.2,.16,5003363,-4.6,2.9,6.06),D(4.3,5.2,.16,5003363,4.6,2.9,6.06),D(.28,1.1,.28,16767035,-7.1,.8,6.5),D(.28,1.1,.28,16767035,-2.1,.8,6.5),D(.28,1.1,.28,16767035,2.1,.8,6.5),D(.28,1.1,.28,16767035,7.1,.8,6.5),D(16.2,1,.14,9230079,0,6.8,6.06),D(16.2,1,.14,9230079,0,6.8,-6.06),ut(1.15,1.15,1.2,8,11056320,-5.5,9.4,3.6),ut(1.15,1.15,1.2,8,11056320,5.5,9.4,-3.6),D(6,.45,2.8,10281727,0,10.1,0)]);const a=[Ie(13.4,13.4),D(12.8,4.6,12.8,14476524,0,2.3,0),D(5.2,.45,2.2,3885142,0,3.6,7.2),D(4.4,3.2,.16,8378623,0,1.8,6.45),D(12,46,12,te,0,27.6,0)];for(let l=7;l<=49;l+=4.6)a.push(D(12.24,2.2,12.24,l%9.2<4.6?2381184:3107478,0,l,0));for(const l of[-1,1])for(const h of[-1,1])a.push(D(.85,50.6,.85,16054266,l*6.02,25.3,h*6.02));a.push(D(10.6,2.8,10.6,13950180,0,51.8,0),D(6.8,.36,6.8,5398123,0,53.35,0),D(2.4,.12,.46,16767035,0,53.56,0),D(.46,.12,2.4,16767035,-1.15,53.56,0),D(.46,.12,2.4,16767035,1.15,53.56,0),D(2.6,2,2,10135218,-3.3,54.1,-3.2),ut(.75,.75,2,8,9411238,3.2,54.1,-3.2),ut(.28,.45,9.5,6,6450810,2.6,57.8,2.6),D(.9,.9,.9,16724016,2.6,62.8,2.6)),s.skyscraper=Zt(a),s.lm_clock=Zt([Ie(5.8,5.8),D(5,2.4,5,14073496,0,1.2,0),D(3.9,10.5,3.9,15456700,0,7.4,0),D(4.5,.65,4.5,9395768,0,12.8,0),D(3.7,3.4,3.7,16247766,0,14.8,0),D(3.84,2.3,2.3,2110802,0,14.8,0),D(2.3,2.3,3.84,2110802,0,14.8,0),D(3.92,1.8,1.8,16775646,0,14.8,0),D(1.8,1.8,3.92,16775646,0,14.8,0),D(.22,.72,3.98,1522283,0,15.05,0),D(.68,.2,3.98,16734774,.25,14.8,0),Ve(3.25,4.8,4,2730892,0,18.8,0,Math.PI/4),ut(.2,.2,2.4,6,16767035,0,22,0)]);const o=[];for(const l of[-1,1])for(const h of[-1,1])o.push(D(.8,11,.8,6452101,l*2.5,5.5,h*2.5));s.lm_water=Zt([Ie(7.2,7.2),...o,D(5.8,.5,.5,9083304,0,4.5,2.5),D(5.8,.5,.5,9083304,0,4.5,-2.5),D(.5,.5,5.8,9083304,2.5,4.5,0),D(.5,.5,5.8,9083304,-2.5,4.5,0),ut(4.3,3.9,6.4,14,5030911,0,13.8,0),ut(4.45,4.45,.5,14,16777215,0,13.8,0),Ve(4.65,2.9,14,2719185,0,18.4,0),ut(.26,.26,2.2,6,16767035,0,20.6,0)]),s.lm_refin=Zt([Ie(16.4,14.4),D(15.4,1.5,13.4,7174277,0,.75,0),ut(3.4,4.3,18.2,12,14476524,-3.8,10.5,-2),ut(3.65,3.65,1.3,12,16734774,-3.8,19,-2),ut(3.3,3.3,12.2,12,16108615,3.8,7.5,-1.5),ut(3.5,3.5,.6,12,2963272,3.8,5,-1.5),ut(3.5,3.5,.6,12,2963272,3.8,10,-1.5),D(8.6,.95,.95,16767035,0,11.6,-1.8),ut(1.6,1.6,22.4,10,10135218,4.2,12.2,3.6),ut(1.78,1.78,1.3,10,16743209,4.2,23.4,3.6),D(6.6,4.6,4.6,4941181,-3.2,3.7,3.5)]);const c=[Ie(18.5,18.5),D(16.4,22,16.4,3437752,0,11,0),D(12.8,22,12.8,5220075,0,33,0),D(8.8,16,8.8,9233151,0,52,0)];for(let l=5;l<=58;l+=6){const h=l<22?16.7:l<44?13.1:9.1;c.push(D(h,1.15,h,16767035,0,l,0))}return c.push(Ve(6.6,12.2,4,16767035,0,66.2,0,Math.PI/4),ut(.6,.95,14.2,8,16777215,0,78.2,0),D(1.9,1.9,1.9,16729413,0,85.4,0)),s.lm_spire=Zt(c),s.lm_light=Zt([Ie(6.2,6.2),ut(2.3,2.9,4,12,16777215,0,2,0),ut(1.95,2.3,4,12,15415352,0,6,0),ut(1.65,1.95,4,12,16777215,0,10,0),ut(1.42,1.65,3.6,12,15415352,0,13.8,0),ut(2.1,2.1,.55,12,2503229,0,15.8,0),ut(1.32,1.32,2.3,12,16774568,0,17.2,0),Ve(1.85,2.3,12,15415352,0,19.4,0)]),s.lm_ship=Zt([Ie(28.5,10.4),D(26.4,4.2,9.2,12397098,0,2.1,0),D(27.4,2.3,9.6,1782610,0,5.2,0),D(5.4,8.6,8.2,16120059,-9,9.8,0),D(5.8,1.65,8.6,1915742,-9,12.2,0),D(1.65,4.3,1.65,16753178,-10.2,15.6,0),D(5.8,2.6,2.6,3113215,-1,7.6,-2.5),D(5.8,2.6,2.6,16747039,-1,7.6,2.5),D(5.8,2.6,2.6,3066993,6,7.6,-2.5),D(5.8,2.6,2.6,15223356,6,7.6,2.5),D(5.8,2.6,2.6,16765471,-1,10.3,0),D(5.8,2.6,2.6,1681333,6,10.3,0)]),aa=s,s}const lc={leaf:[8175938,10148159,15900733,15254855,14247482,6273082],cone:[16777215],crate:[16777215,16115923],hydrant:[16777215],fence:[16777215,15059106],fuel:[16777215],barrel:[15223356,3900136,15909424,3978097,16747562],lamp:[16777215],bench:[16777215],bin:[3976794,3832024,9345701],tree:[16777215,15663078,16769686],fountain:[16777215],car:[16726843,3113215,16765471,3066993,16747039,16777215,10181119,2085319,16736162],shed:[16773851,14217727,15269852,16767963],house:[16774370,15004671,16121832,16771310,16775880],truck:[16777215,16730955,3902463,16762939],container:[14174778,3110096,15764004,3124838,1681333,15254314],silo:[16777215,15791871],crane:[16777215],warehouse:[16054008,14806005,16117214],skyscraper:[10934527,8774618,16119802,16770232,14076415,12904703],lm_clock:[16777215],lm_water:[16777215],lm_refin:[16777215],lm_spire:[16777215],lm_light:[16777215],lm_ship:[16777215],gold:[16777215]},ig=new Set(["car","truck","container","barrel","fuel","bin","skyscraper","silo","hydrant","fountain","lm_spire","lm_water","lm_refin","lm_ship","lm_light"]),sg=new Set(["tree","lamp","fence","hydrant"]),rg={leaf:0,cone:.8,crate:1,hydrant:.9,fence:1.1,fuel:1,barrel:.9,lamp:1.2,bench:1.7,bin:.9,tree:2.4,fountain:3.4,car:2.5,shed:2.8,truck:3.8,house:4.9,container:3.8,silo:3.5,crane:3,warehouse:9.5,skyscraper:7.5,lm_clock:5,lm_water:6,lm_refin:10,lm_spire:11,lm_light:5,lm_ship:14,gold:1};function cc(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const we={x:24,z:24},kt={x:-24,z:24,r:13.5},oo=168,oa=Math.ceil(Gt*2/oo),ii=16,kn=Math.ceil(Gt*2/ii),ag=32,og=3;function or(s,t){const e=Math.hypot(s,t);return e<80?"park":e<170?"suburb":e<250?"industrial":"downtown"}function lg(s,t){return new nn({uniforms:{uTime:{value:0},uDeep:{value:new Et(s)},uShallow:{value:new Et(t)}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float uTime; uniform vec3 uDeep, uShallow; varying vec2 vUv; varying vec3 vW;
      void main(){
        float w1 = sin(vW.x*0.38 + uTime*1.9) * cos(vW.z*0.35 - uTime*1.4);
        float w2 = sin((vW.x + vW.z)*0.6 - uTime*2.4);
        float f = smoothstep(-0.3, 0.85, w1*0.6 + w2*0.4);
        float foam = smoothstep(0.74, 0.92, w1*0.5 + w2*0.5);
        vec3 col = mix(uDeep, uShallow, f) + vec3(0.52)*foam;
        gl_FragColor = vec4(col, 0.96);
        #include <colorspace_fragment>
      }`,transparent:!0})}class hc{constructor(t,e=4,n="city"){this.scene=t,this.mapId=n,this.maxAniso=e,this.root=new Wn,t.add(this.root),this.typeNames=Object.keys(Vo),this.typeIdx=Object.fromEntries(this.typeNames.map((i,r)=>[i,r])),this.defs=this.typeNames.map(i=>Vo[i]),this.rng=cc(n==="apex"?55202699:n==="harbor"?99202612:20261213),this.windUniforms={uWindPos:{value:new P(we.x,0,we.z)},uWindRad:{value:12},uWindStr:{value:.45},uTime:{value:0}},this.disposables=[],this._buildGround(e),this._buildScenery(),this.geos=ng(),this._layout(),this._buildInstances(),this._buildGrid(),this._m=new Ot,this._q=new en,this._e=new ke,this._p=new P,this._s=new P}dispose(){this.scene.remove(this.root);for(const t of this.disposables)try{t.dispose()}catch{}this.disposables=[]}isWater(t,e){return this.mapId==="harbor"&&(t>180||e>215)||Math.hypot(t-kt.x,e-kt.z)<kt.r}_buildGround(t){const e=Gt*2,n=this.mapId==="harbor",i=this.mapId==="apex",r=Km(t,n||i),a=new Me({map:r.map,bumpMap:r.bumpMap,bumpScale:.06,roughnessMap:r.roughnessMap,roughness:i?.78:.92,metalness:i?.12:.04,color:i?13622256:16777215}),o=new Pt(new qe(e,e),a);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,this.root.add(o),this.disposables.push(r.map,r.bumpMap,r.roughnessMap,a,o.geometry);const c=tg(n||i),l=new Oe({map:c,transparent:!0,depthWrite:!1,opacity:i?.45:.72}),h=new Pt(new qe(e,e),l);h.rotation.x=-Math.PI/2,h.position.y=.012,this.root.add(h),this.disposables.push(c,l,h.geometry);const u=new Me({color:n?1803732:i?3885155:7785552,roughness:n?.22:.9}),f=new Pt(new qe(4e3,4e3),u);f.rotation.x=-Math.PI/2,f.position.y=-.06,f.receiveShadow=!0,this.root.add(f),this.disposables.push(u,f.geometry),this.waterMat=lg(1280219,5430271);const d=new Pt(new Eo(kt.r,40),this.waterMat);d.rotation.x=-Math.PI/2,d.position.set(kt.x,.08,kt.z),this.root.add(d),this.disposables.push(this.waterMat,d.geometry);const g=new Mr(kt.r-.3,kt.r+2,40);g.rotateX(-Math.PI/2);const M=new Me({color:15127708,roughness:.85}),m=new Pt(g,M);m.position.set(kt.x,.055,kt.z),m.receiveShadow=!0,this.root.add(m);const p=new yr(kt.r+.15,.38,6,36);p.rotateX(Math.PI/2);const v=new Me({color:13620958,roughness:.72,flatShading:!0}),x=new Pt(p,v);x.position.set(kt.x,.18,kt.z),x.castShadow=!0,x.receiveShadow=!0,this.root.add(x),this.disposables.push(g,M,p,v);const _=[];for(const[y,L,O]of[[-5,-4,.85],[-3.2,-5.1,.65],[4.5,5.5,.9],[6,3.8,.6],[-7.5,3,.75]])_.push(ut(O,O,.06,8,4570443,kt.x+y,.11,kt.z+L));const A=new Me({vertexColors:!0,roughness:.55}),S=new Pt(Zt(_),A);if(this.root.add(S),this.disposables.push(A,S.geometry),n){const y=new Pt(new qe(165,e),this.waterMat);y.rotation.x=-Math.PI/2,y.position.set(260,.07,0);const L=new Pt(new qe(e,130),this.waterMat);L.rotation.x=-Math.PI/2,L.position.set(0,.07,276),this.root.add(y,L),this.disposables.push(y.geometry,L.geometry)}const T=[];for(let y=-3.8;y<=.8;y+=.52)T.push(D(.46,.18,2.5,y%1.04<.52?12747592:11760699,kt.x+kt.r+y,.34,kt.z));T.push(D(5.2,.18,.24,8869161,kt.x+kt.r-1.5,.2,kt.z-.95)),T.push(D(5.2,.18,.24,8869161,kt.x+kt.r-1.5,.2,kt.z+.95));for(const[y,L]of[[-3.6,-1.05],[-3.6,1.05],[.6,-1.05],[.6,1.05]])T.push(ut(.18,.2,.95,6,7357471,kt.x+kt.r+y,.45,kt.z+L));const C=new Me({vertexColors:!0,roughness:.78}),E=new Pt(Zt(T),C);E.castShadow=!0,E.receiveShadow=!0,this.root.add(E),this.disposables.push(C,E.geometry)}_buildScenery(){const t=cc(7),e=[];for(let o=0;o<36;o++){const c=o/36*Math.PI*2+t()*.1,l=760+t()*260,h=40+t()*90,u=80+t()*90,f=this.mapId==="apex"?t()<.5?4938877:4083051:this.mapId==="harbor"?t()<.5?6005619:4951908:t()<.5?7127626:6074431;e.push(Ve(u,h,5,f,Math.cos(c)*l,h/2-2,Math.sin(c)*l,t()*3))}const n=new Me({vertexColors:!0,roughness:1,flatShading:!0}),i=new Pt(Zt(e),n);this.root.add(i),this.disposables.push(n,i.geometry);const r=Zt([D(30,9,18,te,0,0,0),D(18,10,14,te,9,5,2),D(16,8,12,te,-10,3,-1),D(12,6,10,te,2,9,-2)]);this.cloudMat=new Me({vertexColors:!0,roughness:1,emissive:16777215,emissiveIntensity:.35,fog:!1}),this.clouds=new Yn(r,this.cloudMat,26),this.cloudData=[];const a=new Ot;for(let o=0;o<26;o++){const c={x:(t()-.5)*1400,y:155+t()*70,z:(t()-.5)*1400,s:.8+t()*1.4,v:2+t()*3};this.cloudData.push(c),a.makeScale(c.s,c.s*.8,c.s),a.setPosition(c.x,c.y,c.z),this.clouds.setMatrixAt(o,a)}this.clouds.frustumCulled=!1,this.root.add(this.clouds),this.disposables.push(r,this.cloudMat)}updateScenery(t,e=0,n=null,i=12){this.windUniforms.uTime.value+=t,n&&(this.windUniforms.uWindPos.value.set(n.x,0,n.z),this.windUniforms.uWindRad.value=i),this.waterMat&&(this.waterMat.uniforms.uTime.value+=t),this.glossMat&&(this.glossMat.emissiveIntensity=e*.16);const r=new Ot,a=1+e*.35;for(let c=0;c<this.cloudData.length;c++){const l=this.cloudData[c];l.x+=l.v*(1+e*1.4)*t,l.x>700&&(l.x=-700),r.makeScale(l.s*a,l.s*.8,l.s*a),r.setPosition(l.x,l.y-e*14,l.z),this.clouds.setMatrixAt(c,r)}this.clouds.instanceMatrix.needsUpdate=!0;const o=1-e*.4;this.cloudMat.color.setRGB(o,o,Math.min(1,o+.04)),this.cloudMat.emissiveIntensity=.35-e*.25}_layout(){const t=this.rng,e=(m,p)=>m+t()*(p-m),n=m=>m[Math.floor(t()*m.length)],i=this.entries=[],r=this.mapId==="harbor",a=this.mapId==="apex";let o=[];const c=a?[{t:"lm_clock",x:72,z:-24,rot:0},{t:"lm_refin",x:-120,z:-120,rot:0},{t:"lm_spire",x:168,z:120,rot:0},{t:"lm_spire",x:-240,z:216,rot:Math.PI/2}]:r?[{t:"lm_light",x:72,z:24,rot:0},{t:"lm_water",x:-120,z:-120,rot:0},{t:"lm_ship",x:215,z:120,rot:Math.PI/2,allowWater:!0},{t:"lm_spire",x:-216,z:168,rot:0}]:[{t:"lm_clock",x:72,z:-24,rot:0},{t:"lm_water",x:-120,z:-120,rot:0},{t:"lm_refin",x:168,z:120,rot:0},{t:"lm_spire",x:-264,z:216,rot:0}];for(const m of c)i.push({t:m.t,x:m.x,z:m.z,rot:m.rot,s:1,sy:1,tint:16777215,landmark:!0});const l=(m,p,v=15)=>c.some(x=>Math.hypot(m-x.x,p-x.z)<v),h=(m,p,v)=>{if(v<=0)return!1;for(let x=0;x<o.length;x++){const _=o[x],A=v+_.r,S=m-_.x,T=p-_.z;if(S*S+T*T<A*A)return!0}return!1},u=(m,p,v,x=e(0,Math.PI*2),_=1,A=1,S=!1)=>{if(Math.abs(p)>Gt-2||Math.abs(v)>Gt-2||Math.hypot(p-kt.x,v-kt.z)<kt.r+3.4||r&&(p>176||v>210)||l(p,v,15))return!1;const T=(rg[m]||0)*_;return!S&&h(p,v,T)?!1:(T>0&&o.push({x:p,z:v,r:T}),i.push({t:m,x:p,z:v,rot:x,s:_,sy:A,tint:n(lc[m])}),!0)},f=(m,p,v,x,_=16.5)=>{for(let A=0;A<p;A++)for(let S=0;S<5&&!u(m,v+e(-_,_),x+e(-_,_));S++);},d=(m,p,v,x)=>{const _=e(-14,14-x*1.75);for(let A=0;A<x;A++){const S=_+A*1.75+.85;v===0?u("fence",m+S,p-17.5,0,1,1,!0):v===1?u("fence",m+S,p+17.5,0,1,1,!0):v===2?u("fence",m-17.5,p+S,Math.PI/2,1,1,!0):u("fence",m+17.5,p+S,Math.PI/2,1,1,!0)}},g=Gt*2/We;for(let m=0;m<g;m++)for(let p=0;p<g;p++){const v=-Gt+We/2+m*We,x=-Gt+We/2+p*We;if(r&&(v>165||x>195))continue;const _=or(v,x),A=Math.hypot(v,x);if(o=[],t()<.75&&u("lamp",v-19,x-19,Math.PI/4),t()<.75&&u("lamp",v+19,x+19,-Math.PI*.75),t()<.45&&u("hydrant",v+n([-19,19]),x+n([-16,16]),0),_==="park"){const S=v===we.x&&x===we.z;!S&&Math.hypot(v-kt.x,x-kt.z)>25&&t()<.55&&u("fountain",v,x,0);for(let T=0;T<(r?3:6);T++)u("tree",v+n([-1,1])*e(5.5,15.5),x+n([-1,1])*e(5.5,15.5));for(let T=0;T<4;T++)u("bench",v+e(-13,13),x+n([-3.6,3.6]),n([0,Math.PI]));d(v,x,Math.floor(e(0,4)),5),f("fuel",S?3:2,v,x),f("barrel",4,v,x),f("bin",3,v,x),f("crate",S?34:16,v,x),f("cone",S?10:5,v,x),f("leaf",S?140:55,v,x)}else if(_==="suburb")if(a){for(const S of[-1,1])for(const T of[-1,1])t()<.78?u("skyscraper",v+S*9.5,x+T*9.5,n([0,Math.PI/2,Math.PI]),1,.55+e(0,.35)):u("warehouse",v+S*7,x+T*7,0);f("fuel",3,v,x),f("car",2,v,x),f("crate",6,v,x),f("cone",4,v,x)}else if(r){for(const S of[-10,-4,4,10])for(const T of[-8,0,8])t()<.65&&u("container",v+T,x+S,n([0,Math.PI]));t()<.5&&u("truck",v+e(-6,6),x+16,0),f("fuel",3,v,x),f("crate",10,v,x),f("cone",5,v,x)}else{for(const S of[-1,1])for(const T of[-1,1])t()<.85&&(u("house",v+S*9,x+T*8.5,T>0?0:Math.PI),t()<.55&&u("car",v+S*9+e(-.8,.8),x+T*15.2,Math.PI/2+n([0,Math.PI])),t()<.55&&u("bin",v+S*13.8,x+T*15.8));t()<.65&&u("shed",v,x+n([-9,9]),n([0,Math.PI]));for(const[S,T]of[[0,0],[-15.5,0],[15.5,0],[0,-15.5],[0,15.5]])t()<.55&&u("tree",v+S,x+T);d(v,x,2,6),d(v,x,3,6),f("fuel",1,v,x),f("crate",4,v,x),f("barrel",2,v,x),f("cone",2,v,x),f("leaf",14,v,x)}else if(_==="industrial"){const S=t()<.65;S&&u("warehouse",v,x-8,n([0,Math.PI]));const T=S?[5.5,10]:[-12,-7.5,-3,5.5,10];for(const C of T)for(const E of[-7.5,0,7.5])t()<.72&&u("container",v+E,x+C,n([0,Math.PI]));for(const C of[-1,1])t()<.4&&u("silo",v+C*13.8,x+14.5,e(0,6));t()<.7&&u("truck",v+e(-8,8),x-16.5,n([0,Math.PI])),t()<(r?.42:.25)&&u("crane",v+n([-14,14]),x+e(-2,1),n([0,Math.PI/2,Math.PI,-Math.PI/2])),f("fuel",4,v,x),f("barrel",7,v,x),f("crate",8,v,x),f("cone",4,v,x),f("leaf",6,v,x)}else{for(const S of[-1,1])for(const T of[-1,1])if(t()<(a?.92:.8)){const C=(a?1.05:.7)+Math.min(.85,Math.max(0,(A-250)/160))+e(0,.4);u("skyscraper",v+S*9.5,x+T*9.5,n([0,Math.PI/2,Math.PI,-Math.PI/2]),1,C)}else u("fountain",v+S*9.5,x+T*9.5,0),u("tree",v+S*14,x+T*14);t()<.14&&u("crane",v,x,n([0,Math.PI/2,Math.PI,-Math.PI/2])),u("car",v+e(-10,10),x+n([-1,1])*17.2,0),f("fuel",2,v,x),f("crate",3,v,x),f("barrel",2,v,x),f("cone",3,v,x),f("leaf",6,v,x)}}o=[];for(let m=1;m<g;m++)for(let p=0;p<g;p++){const v=-Gt+m*We,x=-Gt+We/2+p*We;for(const _ of[!0,!1]){if(t()<.22){const A=x+e(-13,13),S=n([-2.1,2.1]),T=_?v+S:A,C=_?A:v+S,y=t()<(r?.4:.18)&&or(T,C)!=="park"?"truck":"car",L=(_?Math.PI/2:0)+(S>0?0:Math.PI);u(y,T,C,L)}for(let A=0;A<2;A++){const S=x+e(-20,20),T=e(-3.5,3.5);_?u("leaf",v+T,S,e(0,6),1,1,!0):u("leaf",S,v+T,e(0,6),1,1,!0)}}}this.trafficMeta=[];const M=[];for(let m=1;m<g;m++){const p=-Gt+m*We;r&&p>160||M.push(p)}for(let m=0;m<36;m++){const p=m%2===0,v=M[Math.floor(t()*M.length)],x=t()<.5?1:-1,_=x*2.05,A=r?160:Gt-12,S=e(-Gt+12,A),T=m%(r?3:5)===0,C=T?"truck":"car",E=p?v+_:S,y=p?S:v+_,L=p?x>0?-Math.PI/2:Math.PI/2:x>0?0:Math.PI,O=i.length;i.push({t:C,x:E,z:y,rot:L,s:1,sy:1,tint:n(lc[C]),dynamic:!0}),this.trafficMeta.push({idx:O,vertical:p,road:v,laneOff:_,dir:x,speed:T?7.5:10.5+t()*3.5,maxLim:A})}for(let m=0;m<ag;m++)i.push({t:"gold",x:0,z:0,rot:0,s:1,sy:1,tint:16777215,gold:!0});for(let m=0;m<og;m++)i.push({t:"gold",x:0,z:0,rot:0,s:1,sy:1,tint:16777215,convoy:!0})}_buildInstances(){const t=this.entries,e=this.count=t.length;this.px=new Float32Array(e),this.pz=new Float32Array(e),this.rot=new Float32Array(e),this.scl=new Float32Array(e),this.sy=new Float32Array(e),this.type=new Uint8Array(e),this.state=new Uint8Array(e),this.timer=new Float32Array(e),this.mesh=new Uint16Array(e),this.inst=new Uint32Array(e),this.oAng=new Float32Array(e),this.oR=new Float32Array(e),this.oH=new Float32Array(e),this.life=new Float32Array(e),this.dur=new Float32Array(e),this.owner=new Int8Array(e),this.spin=new Float32Array(e*3),this.wob=new Float32Array(e),this.valueMul=new Float32Array(e),this.isDynamic=new Uint8Array(e),this.isConvoy=new Uint8Array(e),this.isLandmark=new Uint8Array(e),this.zoneTotals={park:0,suburb:0,industrial:0,downtown:0};const n=Zm(this.maxAniso),i=Jm(this.maxAniso),r=Qm(this.maxAniso),a=new Me({vertexColors:!0,map:n.map,bumpMap:n.bumpMap,bumpScale:.045,roughness:.64,metalness:.02}),o=new Me({vertexColors:!0,map:i.map,bumpMap:i.bumpMap,bumpScale:.03,roughnessMap:i.roughnessMap,roughness:.22,metalness:.22,envMapIntensity:1.45,emissive:16770206,emissiveIntensity:0}),c=new Me({vertexColors:!0,map:r.map,bumpMap:r.bumpMap,bumpScale:.055,roughness:.62,metalness:.02}),l=this.windUniforms;c.onBeforeCompile=x=>{x.uniforms.uWindPos=l.uWindPos,x.uniforms.uWindRad=l.uWindRad,x.uniforms.uWindStr=l.uWindStr,x.uniforms.uTime=l.uTime,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
          uniform vec3 uWindPos; uniform float uWindRad, uWindStr, uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
            vec2 toT = uWindPos.xz - instOrigin.xz;
            float dist = length(toT);
            float bend = clamp(1.0 - dist / max(1.0, uWindRad), 0.0, 1.0);
            if (bend > 0.01 && position.y > 0.15) {
              vec2 dir = toT / max(0.01, dist);
              float gust = 0.7 + 0.3 * sin(uTime * 11.0 + instOrigin.x * 0.4 + instOrigin.z * 0.4);
              float h = min(position.y, 4.5);
              vec2 push = dir * (bend * bend * h * uWindStr * gust);
              transformed.x += push.x;
              transformed.z += push.y;
            }
          #endif`)};const h=new Me({vertexColors:!0,map:i.map,bumpMap:i.bumpMap,bumpScale:.03,roughness:.14,metalness:.88,envMapIntensity:1.5,emissive:12088832,emissiveIntensity:.68});this.glossMat=o,this.goldMaterial=h,this.disposables.push(n.map,n.bumpMap,i.map,i.bumpMap,i.roughnessMap,r.map,r.bumpMap,a,o,c,h);const u=new Map,f=(x,_)=>{const A=Math.min(oa-1,Math.max(0,Math.floor((x+Gt)/oo))),S=Math.min(oa-1,Math.max(0,Math.floor((_+Gt)/oo)));return A+S*oa};this.landmarks=[];for(let x=0;x<e;x++){const _=t[x],A=this.typeIdx[_.t];this.px[x]=_.x,this.pz[x]=_.z,this.rot[x]=_.rot,this.scl[x]=_.s,this.sy[x]=_.sy,this.type[x]=A,this.valueMul[x]=_.sy,(_.dynamic||_.gold||_.convoy)&&(this.isDynamic[x]=1),_.convoy&&(this.isConvoy[x]=1),_.landmark&&(this.isLandmark[x]=1,this.landmarks.push(x)),this.isDynamic[x]||this.zoneTotals[or(_.x,_.z)]++;const S=_.convoy?"convoy":_.gold?"gold":_.dynamic?`${A}:dyn`:`${A}:${f(_.x,_.z)}`;u.has(S)||u.set(S,[]),u.get(S).push(x)}this.meshList=[],this.dirty=[];const d=new Ot,g=new en,M=new P,m=new P,p=new P(0,1,0),v=new Et;for(const[x,_]of u){let A,S,T;if(x==="convoy")A=this.geos.truck,S=h,T="convoy";else if(x==="gold")A=this.geos.gold,S=h,T="gold";else{const y=+x.split(":")[0];T=this.typeNames[y],A=this.geos[T],S=sg.has(T)?c:ig.has(T)?o:a}const C=new Yn(A,S,_.length);C.instanceMatrix.setUsage(zi),C.castShadow=T!=="leaf"&&T!=="cone",C.receiveShadow=!0;const E=this.meshList.length;_.forEach((y,L)=>{this.mesh[y]=E,this.inst[y]=L,g.setFromAxisAngle(p,this.rot[y]),M.set(this.px[y],0,this.pz[y]),m.set(this.scl[y],this.scl[y]*this.sy[y],this.scl[y]),(t[y].gold||t[y].convoy)&&m.set(0,0,0),d.compose(M,g,m),C.setMatrixAt(L,d),C.setColorAt(L,v.setHex(t[y].tint))}),C.instanceColor&&(C.instanceColor.needsUpdate=!0),x==="gold"||x==="convoy"||x.endsWith(":dyn")?C.frustumCulled=!1:(C.computeBoundingSphere(),C.boundingSphere.radius+=90),this.root.add(C),this.meshList.push(C),this.dirty.push(!1)}this.goldIdx=[],this.convoyIdx=[],this.dynamicIdx=[];for(let x=0;x<e;x++)t[x].gold?(this.goldIdx.push(x),this.state[x]=oi,this.timer[x]=4+Math.random()*14):t[x].convoy&&(this.convoyIdx.push(x),this.state[x]=oi,this.timer[x]=0),this.isDynamic[x]&&this.dynamicIdx.push(x);this.entries=null}_buildGrid(){const t=kn*kn,e=new Int32Array(t+1),n=r=>{const a=Math.min(kn-1,Math.max(0,Math.floor((this.px[r]+Gt)/ii))),o=Math.min(kn-1,Math.max(0,Math.floor((this.pz[r]+Gt)/ii)));return a+o*kn};for(let r=0;r<this.count;r++)this.isDynamic[r]||e[n(r)+1]++;for(let r=0;r<t;r++)e[r+1]+=e[r];this.gridStart=e.slice(),this.gridItems=new Int32Array(e[t]);const i=e.slice();for(let r=0;r<this.count;r++)this.isDynamic[r]||(this.gridItems[i[n(r)]++]=r)}updateTraffic(t){const e=-Gt+6,n=this.windUniforms.uTime.value;for(let i=0;i<this.trafficMeta.length;i++){const r=this.trafficMeta[i],a=r.idx;if(this.state[a]===ve&&(r.vertical?(this.pz[a]+=r.dir*r.speed*t,this.pz[a]>r.maxLim?this.pz[a]=e:this.pz[a]<e&&(this.pz[a]=r.maxLim)):(this.px[a]+=r.dir*r.speed*t,this.px[a]>r.maxLim?this.px[a]=e:this.px[a]<e&&(this.px[a]=r.maxLim)),this.wob[a]<=0)){const o=Math.abs(Math.sin(n*11+i*1.7))*.055,c=Math.sin(n*11+i*1.7)*.015;this.setPose(a,this.px[a],o,this.pz[a],0,this.rot[a],c,this.scl[a],this.sy[a])}}}query(t,e,n,i){const r=Math.max(0,Math.floor((t-n+Gt)/ii)),a=Math.min(kn-1,Math.floor((t+n+Gt)/ii)),o=Math.max(0,Math.floor((e-n+Gt)/ii)),c=Math.min(kn-1,Math.floor((e+n+Gt)/ii));for(let l=o;l<=c;l++)for(let h=r;h<=a;h++){const u=h+l*kn;for(let f=this.gridStart[u],d=this.gridStart[u+1];f<d;f++)i(this.gridItems[f])}for(let l=0;l<this.dynamicIdx.length;l++)i(this.dynamicIdx[l])}setPose(t,e,n,i,r,a,o,c,l=1){this._e.set(r,a,o),this._q.setFromEuler(this._e),this._p.set(e,n,i),this._s.set(c,c*l,c),this._m.compose(this._p,this._q,this._s);const h=this.mesh[t];this.meshList[h].setMatrixAt(this.inst[t],this._m),this.dirty[h]=!0}restPose(t,e=1){this.setPose(t,this.px[t],0,this.pz[t],0,this.rot[t],0,this.scl[t]*e,this.sy[t])}hide(t){this.setPose(t,this.px[t],-50,this.pz[t],0,0,0,0)}flush(){for(let t=0;t<this.meshList.length;t++)this.dirty[t]&&(this.meshList[t].instanceMatrix.needsUpdate=!0,this.dirty[t]=!1)}}let la=null,uc=null,dc=null;function cg(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#080808",e.fillRect(0,0,512,512);for(let i=0;i<36;i++){const r=i/36*512+(Math.random()-.5)*8,a=4+Math.random()*14,o=.14+Math.random()*.28,c=e.createLinearGradient(0,r,0,r+a);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,`rgba(255,255,255,${o})`),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(0,r,512,a)}for(let i=0;i<320;i++){const r=Math.random()*512,a=Math.random()*512,o=2+Math.random()*12,c=28+Math.random()*140,l=.1+Math.random()*.34,h=e.createLinearGradient(r,a,r,a+c);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,`rgba(255,255,255,${l})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h;for(const u of[-512,0,512])for(const f of[-512,0,512])e.fillRect(r+u,a+f,o,c)}const n=new xi(t);return n.wrapS=n.wrapT=ms,n.anisotropy=4,n}function hg(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=256/2;for(let i=0;i<420;i++){const r=Math.random()*Math.PI*2,a=n*(.35+Math.random()*.55),o=n+Math.cos(r)*a,c=n+Math.sin(r)*a,l=6+Math.random()*22,h=e.createRadialGradient(o,c,0,o,c,l);h.addColorStop(0,`rgba(255,255,255,${.08+Math.random()*.12})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(o-l,c-l,l*2,l*2)}return new xi(t)}function ug(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=256/2,i=e.createRadialGradient(n,n,n*.72,n,n,n*.99);return i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.75,"rgba(255,255,255,0.16)"),i.addColorStop(.95,"rgba(255,255,255,0.48)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.beginPath(),e.arc(n,n,n,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=7,e.lineCap="round",e.setLineDash([18,14]),e.beginPath(),e.arc(n,n,n-8,0,Math.PI*2),e.stroke(),new xi(t)}const cs=s=>.55+1.18*Math.pow(s,1.68)+.05*Math.sin(s*11),dg=`
uniform float uTime; uniform float uBend; uniform vec2 uLean;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){
  vUv = uv; vec3 p = position; float t = uv.y;
  p.x += sin(uTime*1.7 + t*5.0)*uBend*t*t + uLean.x*t*t;
  p.z += cos(uTime*1.3 + t*4.0)*uBend*t*t + uLean.y*t*t;
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  vV = -mv.xyz; vN = normalMatrix*normal;
  gl_Position = projectionMatrix*mv;
}`,fg=`
uniform sampler2D uTex; uniform float uTime, uOpacity, uSpeed, uTwist, uGold;
uniform vec3 uColA, uColB;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){
  float t = vUv.y;
  vec2 uv = vec2(vUv.x*3.0 + t*uTwist - uTime*uSpeed, t*1.4 - uTime*0.4);
  float n = texture2D(uTex, uv).r;
  float n2 = texture2D(uTex, uv*vec2(2.0,0.6) + vec2(0.37, -uTime*0.25)).r;
  float d = n*0.78 + n2*0.62;
  float fade = smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.84, 1.0, t));
  float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.35);
  vec3 col = mix(uColB, uColA, clamp(d*0.92 + t*0.34, 0.0, 1.0));
  col += vec3(0.22, 0.24, 0.26) * rim;
  col = mix(col, vec3(1.0, 0.84, 0.28), uGold*0.62);
  col += vec3(1.0, 0.94, 0.58) * uGold * (d*0.35 + rim*0.3);
  float a = uOpacity * fade * (0.36 + d*0.92) * (0.55 + rim*0.62);
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.96));
  #include <colorspace_fragment>
}`;class fc{constructor(t,{mini:e=!1}={}){la||(la=cg(),uc=hg(),dc=ug()),this.mini=e,this.group=new Wn,this.funnel=new Wn,this.group.add(this.funnel),t.add(this.group),this.time=Math.random()*10,this.colA=new Et(16181192),this.colB=new Et(11963730);const n=[];for(let h=0;h<=24;h++){const u=h/24;n.push(new gt(cs(u),u))}const i=new So(n,e?18:32),r=e?[[.92,.86,1.9,2.6],[1.12,.45,1.1,1.6]]:[[.74,.94,2.2,3.1],[.98,.64,1.35,2.05],[1.18,.3,.8,1.35]];this.mats=[];for(const[h,u,f,d]of r){const g=new nn({uniforms:{uTex:{value:la},uTime:{value:0},uOpacity:{value:u},uSpeed:{value:f},uTwist:{value:d},uBend:{value:0},uGold:{value:0},uLean:{value:new gt},uColA:{value:this.colA},uColB:{value:this.colB}},vertexShader:dg,fragmentShader:fg,transparent:!0,depthWrite:!1,side:$e}),M=new Pt(i,g);M.scale.set(h,1,h),M.renderOrder=2,M.frustumCulled=!1,this.funnel.add(M),this.mats.push(g)}if(this.dust=new Pt(new qe(1,1),new Oe({map:uc,transparent:!0,depthWrite:!1,color:14268286,opacity:.9})),this.dust.rotation.x=-Math.PI/2,this.dust.position.y=.14,this.dust.renderOrder=1,this.group.add(this.dust),this.dust2=this.dust.clone(),this.dust2.material=this.dust.material.clone(),this.dust2.position.y=.28,this.group.add(this.dust2),this.rings=[],this.ribbons=[],this.bolts=[],!e){this.reachMat=new Oe({map:dc,transparent:!0,depthWrite:!1,color:16777215,opacity:.72}),this.reachRing=new Pt(new qe(2,2),this.reachMat),this.reachRing.rotation.x=-Math.PI/2,this.reachRing.position.y=.11,this.reachRing.renderOrder=1,this.group.add(this.reachRing),this.wallCloud=new Wn,this.cloudMatTop=new Me({color:15660543,roughness:.92,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,flatShading:!0}),this.cloudMatBot=new Me({color:7307939,roughness:.95,metalness:0,transparent:!0,opacity:.46,depthWrite:!1,flatShading:!0});const h=new fr(1,0);for(let g=0;g<12;g++){const M=g/12*Math.PI*2,m=new Pt(h,g%2===0?this.cloudMatTop:this.cloudMatBot),p=1.65+g%2*.25;m.position.set(Math.cos(M)*p,g%2*.22,Math.sin(M)*p),m.scale.set(.62+g%3*.12,.34,.62+(g+1)%3*.12),m.renderOrder=3,this.wallCloud.add(m)}this.group.add(this.wallCloud),this.coreLight=new hh(14280959,0,120,1.4),this.coreLight.position.set(0,8,0),this.group.add(this.coreLight),this.boltFlash=0;for(let g=0;g<2;g++){const m=new Float32Array(84),p=new _e;p.setAttribute("position",new Te(m,3).setUsage(zi));const v=new ah({color:16775382,transparent:!0,opacity:0,depthWrite:!1,blending:ui}),x=new wm(p,v);x.frustumCulled=!1,x.renderOrder=6,x.visible=!1,this.group.add(x),this.bolts.push({line:x,pos:m,mat:v,life:0,max:.26})}this.flashMat=new Oe({color:15267583,transparent:!0,opacity:0,depthWrite:!1,blending:ui}),this.flashOrb=new Pt(new To(1,1),this.flashMat),this.flashOrb.visible=!1,this.flashOrb.renderOrder=6,this.group.add(this.flashOrb),this.plumeMat=new Me({color:15126440,roughness:.95,metalness:0,transparent:!0,opacity:.48,depthWrite:!1,flatShading:!0}),this.plumes=new Yn(new fr(1,0),this.plumeMat,10),this.plumes.frustumCulled=!1,this.plumes.renderOrder=2,this.group.add(this.plumes),this.streamMat=new Oe({color:7071999,transparent:!0,opacity:0,depthWrite:!1,blending:ui,side:$e}),this.streamers=[];for(let g=0;g<2;g++){const M=[];for(let p=0;p<=56;p++){const v=p/56,x=v*Math.PI*6.5+g*Math.PI,_=cs(v)*1.28;M.push(new P(Math.cos(x)*_,v*.88,Math.sin(x)*_))}const m=new Pt(new pr(new ro(M),96,.026,4,!1),this.streamMat);m.renderOrder=4,this.funnel.add(m),this.streamers.push(m)}const u=new Oe({color:16777215,transparent:!0,opacity:.38,depthWrite:!1});this.ringMat=u;const f=new yr(1,.036,6,36);for(const g of[.09,.24,.41,.58,.74]){const M=new Pt(f,u);M.userData={t:g,ph:Math.random()*6,sp:1.5+Math.random()*2},M.renderOrder=3,this.funnel.add(M),this.rings.push(M)}const d=new Oe({color:16777215,transparent:!0,opacity:.52,depthWrite:!1,side:$e});this.ribMat=d;for(let g=0;g<3;g++){const M=[];for(let p=0;p<=64;p++){const v=p/64,x=v*Math.PI*5+g*Math.PI*2/3,_=cs(v)*1.12;M.push(new P(Math.cos(x)*_,v*.92,Math.sin(x)*_))}const m=new Pt(new pr(new ro(M),110,.02,4,!1),d);m.renderOrder=3,this.funnel.add(m),this.ribbons.push(m)}}const a=e?14:76,o=new Cn(1,1,1);this.debris=new Yn(o,new Me({roughness:.75}),a),this.debris.frustumCulled=!1,this.debData=[];const c=[9132587,10134957,7031338,13214570,8175938,5989488,14247482,16765503],l=new Et;for(let h=0;h<a;h++)this.debData.push({t:Math.random()*.75,a:Math.random()*6.28,rf:.9+Math.random()*.7,sp:2+Math.random()*3,s:.45+Math.random()*.8,rs:Math.random()*5}),this.debris.setColorAt(h,l.setHex(c[h%c.length]));this.group.add(this.debris),this._m=new Ot,this._q=new en,this._e=new ke,this._v=new P,this._s=new P,this.R=1,this.H=6,this.pullVis=2,this.goldT=0,this.pulse=0,this.surgeVis=0}triggerPulse(t=.32){this.pulse=Math.max(this.pulse,t)}setColors(t,e,n,i=16777215){this.colA.setHex(t),this.colB.setHex(e),this.dust.material.color.setHex(n),this.dust2.material.color.setHex(n),this.plumeMat&&this.plumeMat.color.setHex(n).lerp(new Et(16777215),.25),this.accentColor=new Et(i)}strikeLightning(t=15267071){if(this.mini||!this.bolts.length)return;const e=this.bolts.find(A=>A.life<=0)||this.bolts[0],n=e.pos,i=Math.random()*Math.PI*2,r=this.R*2.2,a=this.R*(1.2+Math.random()*1.4),o=Math.cos(i)*r,c=this.H*.92,l=Math.sin(i)*r,h=Math.cos(i+(Math.random()-.5)*.9)*a,u=.2,f=Math.sin(i+(Math.random()-.5)*.9)*a;let d=0;const g=(A,S,T,C,E,y)=>{n[d++]=A,n[d++]=S,n[d++]=T,n[d++]=C,n[d++]=E,n[d++]=y};let M=o,m=c,p=l;const v=10;let x=null,_=null;for(let A=1;A<=v;A++){const S=A/v,T=(1-Math.abs(S-.5)*1.6)*(this.R*.95+1.2),C=o+(h-o)*S+(A<v?(Math.random()-.5)*T:0),E=c+(u-c)*S,y=l+(f-l)*S+(A<v?(Math.random()-.5)*T:0);g(M,m,p,C,E,y),A===4&&(x=[C,E,y]),A===7&&(_=[C,E,y]),M=C,m=E,p=y}for(const A of[x,_]){let S=A[0],T=A[1],C=A[2];const E=(Math.random()-.5)*(this.R*1.6+2),y=(Math.random()-.5)*(this.R*1.6+2);for(let L=0;L<2;L++){const O=S+E*.55,k=T-this.H*.14,G=C+y*.55;g(S,T,C,O,k,G),S=O,T=k,C=G}}e.line.geometry.attributes.position.needsUpdate=!0,e.mat.color.setHex(t),e.mat.opacity=1,e.life=e.max,e.line.visible=!0,this.boltFlash=1,this.flashOrb&&(this.flashOrb.position.set(h,Math.max(.8,this.R*.5),f),this.flashMat.color.setHex(t),this.flashOrb.visible=!0),this.coreLight&&(this.coreLight.color.setHex(t),this.coreLight.distance=Math.max(70,this.R*14))}update(t,e,n,i,r,a,o,c,l=0,h=!1,u=0,f=0){this.time+=t,this.R+=(i-this.R)*Math.min(1,t*3.5),this.H+=(r-this.H)*Math.min(1,t*3.5),l>0&&(this.pullVis+=(l-this.pullVis)*Math.min(1,t*4)),this.goldT+=((c?1:0)-this.goldT)*Math.min(1,t*4),this.pulse=Math.max(0,this.pulse-t*2.4),this.surgeVis+=(f-this.surgeVis)*Math.min(1,t*6);const d=1+Math.sin(this.time*4.2)*.025+Math.sin(this.pulse*Math.PI)*this.pulse*.55,g=this.R/.55*d;this.group.position.set(e,0,n),this.funnel.scale.set(g,this.H*(1+this.pulse*.14),g);const M=Math.hypot(a,o),m=a/(g||1)*.22,p=o/(g||1)*.22;for(let x=0;x<this.mats.length;x++){const _=this.mats[x].uniforms;_.uTime.value=this.time*(1+this.surgeVis*.35),_.uBend.value=.25+Math.min(.5,M*.02),_.uLean.value.set(-m,-p),_.uGold.value=this.goldT}if(this.funnel.rotation.y-=t*(this.mini?6:3.6+this.surgeVis*2.4),this.wallCloud){const x=u>.1||this.R>3||this.goldT>.1;if(this.wallCloud.visible=x,x){const _=g*(.85+u*.16);this.wallCloud.position.set(-m*g,this.H*.9,-p*g),this.wallCloud.scale.set(_,Math.max(1,this.H*.11),_),this.wallCloud.rotation.y-=t*(.8+u*.9);const A=1-u*.36;this.cloudMatTop.color.setRGB(A+this.goldT*.25,A+this.goldT*.18,Math.min(1,A+.05)),this.cloudMatBot.color.setRGB(.42*A+this.goldT*.35,.48*A+this.goldT*.22,.62*A),this.cloudMatTop.opacity=Math.min(.58,.22+u*.32+this.goldT*.16),this.cloudMatBot.opacity=Math.min(.48,.18+u*.28+this.goldT*.14)}}for(const x of this.bolts)if(!(x.life<=0)){if(x.life-=t,x.life<=0){x.line.visible=!1;continue}x.mat.opacity=Math.min(1,x.life/x.max*1.4)}if(this.coreLight){this.boltFlash=Math.max(0,this.boltFlash-t*5.2),this.coreLight.position.y=Math.max(5,this.H*.35);const x=this.goldT*(2.6+Math.sin(this.time*12)*.5);if(this.coreLight.intensity=this.boltFlash*15+x,this.boltFlash<=.05&&this.goldT>.1&&this.coreLight.color.setHex(16765517),this.flashOrb&&this.flashOrb.visible){const _=(this.R*1.4+1.2)*(.4+this.boltFlash*1.1);this.flashOrb.scale.set(_,_,_),this.flashMat.opacity=this.boltFlash*.9,this.boltFlash<=.02&&(this.flashOrb.visible=!1)}}if(this.plumes){for(let x=0;x<10;x++){const _=this.time*(2.6+x%3*.35)+x/10*Math.PI*2,A=.5+.5*Math.sin(this.time*5.5+x*1.3),S=this.R*(1.22+A*.42),T=(.24+this.R*.19)*(.7+A*.42);this._v.set(Math.cos(_)*S,T*.42+A*this.R*.1,Math.sin(_)*S),this._e.set(this.time*2+x,_,x),this._q.setFromEuler(this._e),this._s.set(T*1.15,T*.65,T*1.15),this._m.compose(this._v,this._q,this._s),this.plumes.setMatrixAt(x,this._m)}this.plumes.instanceMatrix.needsUpdate=!0}if(this.streamMat){const x=this.surgeVis>.04||this.goldT>.04;this.streamMat.opacity=Math.min(.88,Math.max(this.surgeVis*.85,this.goldT*.75)),this.streamMat.color.setHex(this.goldT>.25?16769625:6482943);for(let _=0;_<this.streamers.length;_++)this.streamers[_].visible=x,x&&(this.streamers[_].rotation.y=-this.time*(5.2+_*1.4))}for(const x of this.rings){const _=x.userData,A=_.t+Math.sin(this.time*.8+_.ph)*.03,S=cs(A)*1.24;x.position.set(Math.sin(this.time*1.7+A*5)*.25*A*A-m*A*A,A,Math.cos(this.time*1.3+A*4)*.25*A*A-p*A*A),x.scale.set(S,S,S/this.H*g*.4+.01),x.rotation.set(Math.PI/2+Math.sin(this.time*_.sp+_.ph)*.12,Math.cos(this.time*_.sp)*.12,0)}for(let x=0;x<this.ribbons.length;x++)this.ribbons[x].rotation.y=-this.time*(2.5+x*.6);this.ringMat&&(this.ringMat.color.setRGB(1,1-this.goldT*.15,1-this.goldT*.6),this.ribMat.color.copy(this.ringMat.color));const v=this.R*5;if(this.dust.scale.set(v,v,1),this.dust.rotation.z+=t*2.2,this.dust2.scale.set(v*.68,v*.68,1),this.dust2.rotation.z-=t*3.4,this.reachRing&&(this.reachRing.visible=h,h)){const x=1+Math.sin(this.time*4.5)*.02;this.reachRing.scale.set(this.pullVis*x,this.pullVis*x,1),this.reachRing.rotation.z-=t*.85,this.goldT>.1?this.reachMat.color.setHex(16767035):this.accentColor&&this.reachMat.color.copy(this.accentColor).lerp(new Et(16777215),.45),this.reachMat.opacity=.58+this.goldT*.35}for(let x=0;x<this.debData.length;x++){const _=this.debData[x];_.a+=t*_.sp*(1.3+(1-_.t))*(this.mini?1.6:1),_.t+=t*.05,_.t>.8&&(_.t=.02);const A=cs(_.t)*g*_.rf,S=_.t;this._v.set(Math.cos(_.a)*A-m*g*S*S,_.t*this.H,Math.sin(_.a)*A-p*g*S*S),this._e.set(this.time*_.rs,this.time*_.rs*.7,0),this._q.setFromEuler(this._e);const T=_.s*(.12+this.R*.09);this._s.set(T,T,T),this._m.compose(this._v,this._q,this._s),this.debris.setMatrixAt(x,this._m)}this.debris.instanceMatrix.needsUpdate=!0}setVisible(t){this.group.visible=t}}const pg=`
attribute float aSize; attribute vec3 aColor; attribute float aAlpha;
uniform float uScale;
varying vec3 vC; varying float vA;
void main(){
  vC = aColor; vA = aAlpha;
  vec4 mv = modelViewMatrix*vec4(position,1.0);
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix*mv;
}`,mg=`
varying vec3 vC; varying float vA;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vC*(0.7 + a*0.8), a*a*vA);
  #include <colorspace_fragment>
}`,gg=`
varying vec3 vC; varying float vA;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c);
  float a = smoothstep(0.5, 0.15, d);
  gl_FragColor = vec4(vC, a*vA*0.8);
  #include <colorspace_fragment>
}`;class pc{constructor(t,e,n){this.n=e,this.head=0;const i=new _e;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.base=new Float32Array(e),this.grav=new Float32Array(e);for(let r=0;r<e;r++)this.pos[r*3+1]=-999;i.setAttribute("position",new Te(this.pos,3).setUsage(zi)),i.setAttribute("aColor",new Te(this.col,3).setUsage(zi)),i.setAttribute("aSize",new Te(this.size,1).setUsage(zi)),i.setAttribute("aAlpha",new Te(this.alpha,1).setUsage(zi)),this.mat=new nn({uniforms:{uScale:{value:400}},vertexShader:pg,fragmentShader:n?mg:gg,transparent:!0,depthWrite:!1,blending:n?ui:hi}),this.points=new Am(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geo=i,t.add(this.points)}emit(t,e,n,i,r,a,o,c,l,h,u,f=0){const d=this.head;this.head=(this.head+1)%this.n;const g=d*3;this.pos[g]=t,this.pos[g+1]=e,this.pos[g+2]=n,this.vel[g]=i,this.vel[g+1]=r,this.vel[g+2]=a,this.col[g]=c,this.col[g+1]=l,this.col[g+2]=h,this.base[d]=o,this.size[d]=o,this.life[d]=u,this.max[d]=u,this.alpha[d]=1,this.grav[d]=f}burst(t,e,n,i,r,a,o,c,l=-6,h=1){for(let u=0;u<i;u++){const f=Math.random()*Math.PI*2,d=Math.random()*2-1,g=r*(.4+Math.random()*.8),M=Math.sqrt(1-d*d),m=o[Math.floor(Math.random()*o.length)];this.emit(t+(Math.random()-.5)*h,e+(Math.random()-.5)*h,n+(Math.random()-.5)*h,Math.cos(f)*M*g,Math.abs(d)*g*.9+r*.3,Math.sin(f)*M*g,a*(.6+Math.random()*.8),m[0],m[1],m[2],c*(.6+Math.random()*.7),l)}}update(t,e){this.mat.uniforms.uScale.value=e;for(let n=0;n<this.n;n++){if(this.life[n]<=0)continue;this.life[n]-=t;const i=n*3;if(this.life[n]<=0){this.alpha[n]=0,this.pos[i+1]=-999;continue}this.vel[i+1]+=this.grav[n]*t;const r=1-Math.min(1,t*1.8);this.vel[i]*=r,this.vel[i+2]*=r,this.pos[i]+=this.vel[i]*t,this.pos[i+1]+=this.vel[i+1]*t,this.pos[i+2]+=this.vel[i+2]*t;const a=this.life[n]/this.max[n];this.alpha[n]=Math.min(1,a*2.2),this.size[n]=this.base[n]*(.4+a*.6)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}}class xg{constructor(t){this.pool=[];const e=new Mr(.85,1,48);e.rotateX(-Math.PI/2);for(let n=0;n<10;n++){const i=new Pt(e,new Oe({color:16777215,transparent:!0,opacity:0,depthWrite:!1,side:$e}));i.visible=!1,i.renderOrder=4,i.userData={t:0,d:1,r:1},t.add(i),this.pool.push(i)}this.i=0}spawn(t,e,n,i=16777215,r=1){const a=this.pool[this.i];this.i=(this.i+1)%this.pool.length,a.position.set(t,.45,e),a.visible=!0,a.material.color.setHex(i),a.userData={t:0,d:r,r:n}}update(t){for(const e of this.pool){if(!e.visible)continue;const n=e.userData;n.t+=t;const i=n.t/n.d;if(i>=1){e.visible=!1;continue}const a=.5+(1-Math.pow(1-i,3))*n.r;e.scale.set(a,1,a),e.material.opacity=(1-i)*.85}}}class _g{constructor(t,e=42){this.n=e,this.head=0;const n=128,i=document.createElement("canvas");i.width=i.height=n;const r=i.getContext("2d"),a=r.createRadialGradient(n/2,n/2,4,n/2,n/2,n/2);a.addColorStop(0,"rgba(92,72,48,0.42)"),a.addColorStop(.6,"rgba(92,72,48,0.2)"),a.addColorStop(1,"rgba(92,72,48,0)"),r.fillStyle=a,r.fillRect(0,0,n,n);const o=new xi(i),c=new qe(1,1);c.rotateX(-Math.PI/2);const l=new Oe({map:o,transparent:!0,depthWrite:!1,opacity:.9});this.mesh=new Yn(c,l,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.data=[],this._m=new Ot,this._q=new en,this._p=new P,this._s=new P;for(let h=0;h<e;h++)this.data.push({x:0,z:0,r:0,life:0,max:1}),this._m.makeScale(0,0,0),this.mesh.setMatrixAt(h,this._m);t.add(this.mesh)}drop(t,e,n){const i=this.data[this.head];this.head=(this.head+1)%this.n,i.x=t,i.z=e,i.r=n*2.2,i.life=5.5,i.max=5.5}clear(){for(let t=0;t<this.n;t++)this.data[t].life=0,this._m.makeScale(0,0,0),this.mesh.setMatrixAt(t,this._m);this.mesh.instanceMatrix.needsUpdate=!0}update(t){let e=!1;for(let n=0;n<this.n;n++){const i=this.data[n];if(i.life<=0)continue;e=!0,i.life-=t;const r=Math.max(0,i.life/i.max),a=i.r*(.45+.55*r);this._p.set(i.x,.065,i.z),this._s.set(r>0?a:0,1,r>0?a:0),this._m.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(n,this._m)}e&&(this.mesh.instanceMatrix.needsUpdate=!0)}}class vg{constructor(t,e=40){this.n=e,this.head=0;const n=128,i=document.createElement("canvas");i.width=i.height=n;const r=i.getContext("2d"),a=n/2,o=r.createRadialGradient(a,a,6,a,a,a*.92);o.addColorStop(0,"rgba(55,50,46,0.75)"),o.addColorStop(.55,"rgba(80,72,64,0.45)"),o.addColorStop(1,"rgba(80,72,64,0)"),r.fillStyle=o,r.fillRect(0,0,n,n),r.strokeStyle="rgba(28,26,24,0.75)",r.lineWidth=3;for(let u=0;u<8;u++){const f=u/8*Math.PI*2+.2;r.beginPath(),r.moveTo(a,a),r.lineTo(a+Math.cos(f+.12)*a*.45,a+Math.sin(f+.12)*a*.45),r.lineTo(a+Math.cos(f)*a*.85,a+Math.sin(f)*a*.85),r.stroke()}const c=new xi(i),l=new qe(1,1);l.rotateX(-Math.PI/2);const h=new Oe({map:c,transparent:!0,depthWrite:!1});this.mesh=new Yn(l,h,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.data=[],this._m=new Ot,this._q=new en,this._p=new P,this._s=new P;for(let u=0;u<e;u++)this.data.push({x:0,z:0,r:0,life:0,max:1}),this._m.makeScale(0,0,0),this.mesh.setMatrixAt(u,this._m);t.add(this.mesh)}stamp(t,e,n,i=14){const r=this.data[this.head];this.head=(this.head+1)%this.n,r.x=t,r.z=e,r.r=n*2.4,r.life=i,r.max=i}clear(){for(let t=0;t<this.n;t++)this.data[t].life=0,this._m.makeScale(0,0,0),this.mesh.setMatrixAt(t,this._m);this.mesh.instanceMatrix.needsUpdate=!0}update(t){let e=!1;for(let n=0;n<this.n;n++){const i=this.data[n];if(i.life<=0)continue;e=!0,i.life-=t;const r=Math.max(0,Math.min(1,i.life/2.2)),a=i.r*(.2+.8*r);this._p.set(i.x,.08,i.z),this._s.set(i.life>0?a:0,1,i.life>0?a:0),this._m.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(n,this._m)}e&&(this.mesh.instanceMatrix.needsUpdate=!0)}}class Mg{constructor(t,e=160){this.n=e,this.head=0;const n=new Cn(1,.72,1.15),i=new Me({roughness:.42,metalness:.12});this.mesh=new Yn(n,i,e),this.mesh.frustumCulled=!1,this.data=[],this._m=new Ot,this._q=new en,this._e=new ke,this._p=new P,this._s=new P,this._c=new Et;for(let r=0;r<e;r++)this.data.push({x:0,y:-99,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,vr:0,s:0,life:0,max:1}),this._m.makeScale(0,0,0),this.mesh.setMatrixAt(r,this._m),this.mesh.setColorAt(r,this._c.setHex(16777215));t.add(this.mesh)}shatter(t,e,n,i,r,a,o,c=1){for(let l=0;l<i;l++){const h=this.head;this.head=(this.head+1)%this.n;const u=this.data[h],f=Math.random()*Math.PI*2,d=a*(.45+Math.random()*.8);u.x=t+(Math.random()-.5)*r,u.y=e+Math.random()*r*.7,u.z=n+(Math.random()-.5)*r,u.vx=Math.cos(f)*d,u.vy=a*(.55+Math.random()*.75),u.vz=Math.sin(f)*d,u.rx=Math.random()*6,u.ry=Math.random()*6,u.rz=Math.random()*6,u.vr=4+Math.random()*7,u.s=c*(.55+Math.random()*.9),u.life=u.max=1.1+Math.random()*.65,this.mesh.setColorAt(h,this._c.setHex(o[l%o.length]))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){for(let t=0;t<this.n;t++)this.data[t].life=0,this._m.makeScale(0,0,0),this.mesh.setMatrixAt(t,this._m);this.mesh.instanceMatrix.needsUpdate=!0}update(t,e,n,i){let r=!1;for(let a=0;a<this.n;a++){const o=this.data[a];if(o.life<=0)continue;if(r=!0,o.life-=t,o.life<=0){this._m.makeScale(0,0,0),this.mesh.setMatrixAt(a,this._m);continue}const c=o.x-e,l=o.z-n,h=Math.hypot(c,l)+.1;h<i*4.5&&(o.vx+=-l/h*14*t,o.vz+=c/h*14*t),o.vy-=18*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.y<.35&&(o.y=.35,o.vy=Math.abs(o.vy)*.38,o.vx*=.7,o.vz*=.7),o.rx+=o.vr*t,o.ry+=o.vr*.7*t;const u=o.s*Math.min(1,o.life/o.max*2.2);this._e.set(o.rx,o.ry,o.rz),this._q.setFromEuler(this._e),this._p.set(o.x,o.y,o.z),this._s.set(u,u,u),this._m.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(a,this._m)}r&&(this.mesh.instanceMatrix.needsUpdate=!0)}}class yg{constructor(t,e=84){this.n=e,this.head=0;const n=new Ao(.45,0),i=new Oe({color:16777215,transparent:!0,opacity:.95,blending:ui,depthWrite:!1});this.mesh=new Yn(n,i,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.data=[],this._m=new Ot,this._q=new en,this._e=new ke,this._p=new P,this._s=new P,this._c=new Et;for(let r=0;r<e;r++)this.data.push({x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:0,life:0,max:1}),this._m.makeScale(0,0,0),this.mesh.setMatrixAt(r,this._m),this.mesh.setColorAt(r,this._c.setHex(16768845));t.add(this.mesh)}burst(t,e,n,i,r,a,o=!1){const c=o?[16774300,16765486,16753691]:[16770155,7139071,16777215];for(let l=0;l<i;l++){const h=this.head;this.head=(this.head+1)%this.n;const u=this.data[h],f=Math.random()*Math.PI*2,d=5+Math.random()*8;u.x=t+(Math.random()-.5)*r,u.y=e+Math.random()*r*.5,u.z=n+(Math.random()-.5)*r,u.vx=Math.cos(f)*d,u.vy=4+Math.random()*6,u.vz=Math.sin(f)*d,u.s=a*(.7+Math.random()*.7),u.life=u.max=.65+Math.random()*.25,this.mesh.setColorAt(h,this._c.setHex(c[l%c.length]))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){for(let t=0;t<this.n;t++)this.data[t].life=0,this._m.makeScale(0,0,0),this.mesh.setMatrixAt(t,this._m);this.mesh.instanceMatrix.needsUpdate=!0}update(t,e,n,i){let r=!1;for(let a=0;a<this.n;a++){const o=this.data[a];if(o.life<=0)continue;if(r=!0,o.life-=t,o.life<=0){this._m.makeScale(0,0,0),this.mesh.setMatrixAt(a,this._m);continue}const c=1-o.life/o.max,l=c*c*28;o.vx+=(e-o.x)*l*t,o.vy+=(n-o.y)*l*t,o.vz+=(i-o.z)*l*t;const h=1-Math.min(1,t*3.5);o.vx*=h,o.vy*=h,o.vz*=h,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t;const u=o.s*Math.sin(Math.min(1,c*1.1)*Math.PI);this._e.set(c*9,c*13,0),this._q.setFromEuler(this._e),this._p.set(o.x,o.y,o.z),this._s.set(u,u,u),this._m.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(a,this._m)}r&&(this.mesh.instanceMatrix.needsUpdate=!0)}}const oe=(s,t="0 0 32 32")=>`<svg class="svg-ic" viewBox="${t}" aria-hidden="true">${s}</svg>`,mc={size:oe(`<g fill="none" stroke="#173a6b" stroke-width="2.4" stroke-linecap="round">
    <path d="M4 7 Q16 3 28 7" stroke="#53c5ff" stroke-width="4.2"/>
    <path d="M7 13 Q16 10 25 13" stroke="#9fe3ff" stroke-width="3.8"/>
    <path d="M10 19 Q16 17 22 19" stroke="#ffd83b" stroke-width="3.4"/>
    <path d="M13 25 Q16 24 19 25" stroke="#ff9f1c" stroke-width="3"/>
  </g>`),suction:oe(`<path d="M7 6 h5 v10 a4 4 0 0 0 8 0 V6 h5 v10 a9 9 0 0 1 -18 0 Z" fill="#ff5a5a" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="7" y="6" width="5" height="4.5" fill="#dfe8f2" stroke="#173a6b" stroke-width="2"/>
    <rect x="20" y="6" width="5" height="4.5" fill="#dfe8f2" stroke="#173a6b" stroke-width="2"/>`),speed:oe('<path d="M4 11 H20 a4 4 0 1 0 -3 -6 M3 17 H25 a4 4 0 1 1 -3 6 M7 23 H17" fill="none" stroke="#35b7ff" stroke-width="3.4" stroke-linecap="round"/>'),shred:oe(`<circle cx="16" cy="16" r="6" fill="#9fb6cf" stroke="#173a6b" stroke-width="2.4"/>
    <path d="M16 3 V8 M16 24 V29 M3 16 H8 M24 16 H29 M6.8 6.8 L10.5 10.5 M21.5 21.5 L25.2 25.2 M25.2 6.8 L21.5 10.5 M10.5 21.5 L6.8 25.2" stroke="#173a6b" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="3" fill="#ffd83b"/>`),energy:oe('<polygon points="18,3 7,18 15,18 13,29 25,14 17,14" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>'),minis:oe(`<path d="M16 16 m-11 0 a11 11 0 1 1 20 5" fill="none" stroke="#4cc3ff" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M16 16 m-6 0 a6 6 0 1 1 11 3" fill="none" stroke="#8a5cff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="2.6" fill="#ffd83b" stroke="#173a6b" stroke-width="1.6"/>`),density:oe(`<rect x="5" y="7" width="22" height="19" rx="3" fill="#e5a657" stroke="#173a6b" stroke-width="2.2"/>
    <path d="M5 13 H27 M12 7 V26 M20 7 V26" stroke="#9e6224" stroke-width="2.2"/>
    <polygon points="24,4 25.5,7.5 29,9 25.5,10.5 24,14 22.5,10.5 19,9 22.5,7.5" fill="#ffd83b" stroke="#173a6b" stroke-width="1.4"/>`),overdrive:oe('<polygon points="16,2 20,11 30,12 22.5,19 24.5,29 16,24 7.5,29 9.5,19 2,12 12,11" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>'),gold:oe(`<rect x="6" y="7" width="20" height="18" rx="3" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2"/>
    <path d="M6 16 H26 M16 7 V25" stroke="#e08900" stroke-width="2.5"/>
    <circle cx="24" cy="8" r="3" fill="#fff"/>`),cash:oe(`<circle cx="16" cy="16" r="12" fill="#ffd83b" stroke="#173a6b" stroke-width="2.4"/>
    <text x="16" y="22" text-anchor="middle" font-family="Trebuchet MS,sans-serif" font-weight="900" font-size="18" fill="#6b3e00">$</text>`),shop:oe(`<path d="M5 14 L8 6 H24 L27 14 Z" fill="#ff6b6b" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="7" y="14" width="18" height="12" rx="2" fill="#fff" stroke="#173a6b" stroke-width="2.2"/>
    <rect x="13" y="18" width="6" height="8" fill="#3fa9ff" stroke="#173a6b" stroke-width="1.8"/>`),rebirth:oe(`<path d="M24 12 A9 9 0 0 0 8 11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="6,6 7,14 13,11" fill="#fff"/>
    <path d="M8 20 A9 9 0 0 0 24 21" fill="none" stroke="#ffd83b" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="26,26 25,18 19,21" fill="#ffd83b"/>`),trophy:oe(`<path d="M9 5 H23 V13 A7 7 0 0 1 9 13 Z" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2"/>
    <path d="M9 8 H5 A3 3 0 0 0 8 14 M23 8 H27 A3 3 0 0 1 24 14" fill="none" stroke="#173a6b" stroke-width="2.2"/>
    <rect x="14" y="20" width="4" height="5" fill="#e09a00" stroke="#173a6b" stroke-width="1.8"/>
    <rect x="10" y="25" width="12" height="3.5" rx="1.5" fill="#ffd83b" stroke="#173a6b" stroke-width="2"/>`),daily:oe(`<rect x="5" y="12" width="22" height="15" rx="2.5" fill="#fff" stroke="#173a6b" stroke-width="2.2"/>
    <rect x="4" y="8" width="24" height="6" rx="2" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2"/>
    <rect x="14" y="8" width="4" height="19" fill="#ff5a7d" stroke="#173a6b" stroke-width="1.8"/>`),skins:oe(`<circle cx="16" cy="16" r="11" fill="#fff" stroke="#173a6b" stroke-width="2.2"/>
    <circle cx="12" cy="12" r="3" fill="#ff5a5a"/><circle cx="20" cy="12" r="3" fill="#ffd83b"/>
    <circle cx="12" cy="20" r="3" fill="#35d05a"/><circle cx="20" cy="20" r="3" fill="#3fa9ff"/>`),settings:oe(`<path d="M16 3 V29 M3 16 H29 M6.8 6.8 L25.2 25.2 M25.2 6.8 L6.8 25.2" stroke="#173a6b" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M16 4.5 V27.5 M4.5 16 H27.5 M7.8 7.8 L24.2 24.2 M24.2 7.8 L7.8 24.2" stroke="#d9e4f2" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="6.8" fill="#d9e4f2" stroke="#173a6b" stroke-width="2.4"/>
    <circle cx="16" cy="16" r="2.8" fill="#173a6b"/>`),leaf:oe(`<path d="M7 24 Q7 8 25 6 Q23 24 7 24 Z" fill="#63d44a" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M7 24 L19 12" stroke="#173a6b" stroke-width="2" stroke-linecap="round"/>`),crown:oe('<polygon points="4,24 6,10 12,16 16,6 20,16 26,10 28,24" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>'),lock:oe(`<rect x="7" y="14" width="18" height="13" rx="3" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2"/>
    <path d="M11 14 V10 A5 5 0 0 1 21 10 V14" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`),soundOn:oe(`<polygon points="5,12 11,12 18,6 18,26 11,20 5,20" fill="#3fa9ff" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M22 11 A6 6 0 0 1 22 21 M25 8 A10 10 0 0 1 25 24" fill="none" stroke="#173a6b" stroke-width="2.4" stroke-linecap="round"/>`),soundOff:oe(`<polygon points="5,12 11,12 18,6 18,26 11,20 5,20" fill="#9fb0c8" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M22 11 L28 21 M28 11 L22 21" stroke="#ff5a5a" stroke-width="3" stroke-linecap="round"/>`),quest:oe(`<rect x="6" y="4" width="20" height="24" rx="3" fill="#fff" stroke="#173a6b" stroke-width="2.2"/>
    <path d="M11 11 H21 M11 16 H21 M11 21 H17" stroke="#3fa9ff" stroke-width="2.6" stroke-linecap="round"/>`),truck:oe(`<rect x="3" y="11" width="17" height="11" rx="2" fill="#ffd83b" stroke="#173a6b" stroke-width="2"/>
    <rect x="20" y="14" width="8" height="8" rx="1.5" fill="#ff9f1c" stroke="#173a6b" stroke-width="2"/>
    <circle cx="9" cy="23" r="3" fill="#2c3e50"/><circle cx="23" cy="23" r="3" fill="#2c3e50"/>`),map:oe(`<polygon points="4,8 12,5 20,8 28,5 28,24 20,27 12,24 4,27" fill="#7be372" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M12 5 V24 M20 8 V27" stroke="#173a6b" stroke-width="2"/>
    <circle cx="21" cy="14" r="3" fill="#ffd83b" stroke="#173a6b" stroke-width="1.6"/>`),dash:oe(`<polygon points="5,8 17,16 5,24 9,16" fill="#5be3ff" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>
    <polygon points="15,8 27,16 15,24 19,16" fill="#ffd83b" stroke="#173a6b" stroke-width="2.2" stroke-linejoin="round"/>`),blast:oe(`<polygon points="16,3 20,10 28,9 23,16 29,23 20,22 16,29 12,22 3,23 9,16 4,9 12,10" fill="#ff7338" stroke="#173a6b" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="16" cy="16" r="4.5" fill="#ffe66d"/>`)},de=s=>mc[s]||mc.size,it=s=>document.getElementById(s),bg=["leaf","speed","size","energy","overdrive","crown","minis","blast","crown"];class Sg{constructor(t){this.game=t,this.buyMode=1,this.shopOpen=!1,this.popPool=[],this.locks=[],this.toastQueue=[],this.activeToasts=0,this._t=0,this._hydrateIcons(),this._buildPops(),this._buildShop(),this._wire(),this.radarCtx=it("radar").getContext("2d")}_hydrateIcons(){document.querySelectorAll("[data-ic]").forEach(t=>{t.innerHTML=de(t.dataset.ic)}),it("cores-ic").innerHTML=de("energy"),it("q-ic").innerHTML=de("quest"),it("menu-settings").innerHTML=de("settings")}_wire(){const t=this.game,e=(n,i)=>it(n).addEventListener("click",r=>{r.stopPropagation(),t.sfx.unlock(),t.sfx.click(),i(r)});e("btn-shop",()=>this.toggleShop()),e("shop-close",()=>this.toggleShop(!1)),e("btn-rebirth",()=>this.openRebirth()),e("btn-skins",()=>this.openSkins()),e("btn-ach",()=>this.openAchievements()),e("btn-daily",()=>this.openDaily()),e("btn-settings",()=>this.openSettings()),e("radar-wrap",()=>this.openMaps()),e("menu-settings",()=>this.openSettings()),e("menu-sound",()=>{t.setSound(!t.state.settings.sound),this.refreshMenu()}),e("btn-ad-cash",()=>t.adDoubleCash()),e("btn-ad-od",()=>t.adOverdrive()),e("btn-od",()=>t.activateOverdrive(!1)),e("btn-dash",()=>t.triggerDash()),e("btn-quick",()=>{t.buyUpgrade("size",1),t.hintDone("upgrade"),this.refreshShop(!0)}),e("btn-autobuy",()=>{t.state.autoBuyOn=!t.state.autoBuyOn,this._syncAutoBtn()}),e("off-collect",()=>t.collectOffline(!1)),e("off-double",()=>t.collectOffline(!0)),it("buy-toggle").addEventListener("click",n=>{const i=n.target.closest("button");i&&(t.sfx.click(),this.buyMode=i.dataset.m==="max"?"max":+i.dataset.m,[...it("buy-toggle").children].forEach(r=>r.classList.toggle("on",r===i)),this.refreshShop(!0))});for(const n of["hud","shop","modal","offline","menu"]){const i=it(n);i.addEventListener("pointerdown",r=>{(r.target!==i||n!=="hud")&&r.stopPropagation()})}}_syncAutoBtn(){const t=this.game.state,e=it("btn-autobuy");e.classList.toggle("hidden",t.coreSkills.autoBuy===0),e.classList.toggle("off",!t.autoBuyOn),e.textContent=t.autoBuyOn?"AUTO: ON":"AUTO: OFF"}_buildShop(){const t=it("upg-list");this.cards={};for(const e of Qs){const n=document.createElement("div");n.className="upg",n.innerHTML=`<div class="ic">${de(e.icon)}</div>
        <div><div class="nm">${e.name}</div><div class="lv"></div><div class="fx"></div></div>
        <button class="btn green buy"><span class="c">$0</span><small class="n"></small></button>`;const i=n.querySelector(".buy");i.addEventListener("click",r=>{r.stopPropagation(),this.game.sfx.unlock(),this.game.buyUpgrade(e.id,this.buyMode),this.refreshShop(!0)}),t.appendChild(n),this.cards[e.id]={el:n,lv:n.querySelector(".lv"),fx:n.querySelector(".fx"),btn:i,c:n.querySelector(".c"),n:n.querySelector(".n"),u:e}}}toggleShop(t){this.shopOpen=t!=null?t:!this.shopOpen,it("shop").classList.toggle("open",this.shopOpen),document.body.classList.toggle("shop-open",this.shopOpen),this.shopOpen&&(this._syncAutoBtn(),this.refreshShop(!0),this.game.hintDone("upgrade"))}refreshShop(t=!1){if(!this.shopOpen&&!t)return;const e=this.game.state;let n=!1;for(const i of Qs){const r=this.cards[i.id],a=e.lvls[i.id],o=a>=i.max;if(r.el.classList.toggle("maxed",o),r.lv.textContent=`Lv ${a}/${i.max} · ${i.tip}`,o){r.fx.textContent=i.fx(a),r.c.textContent="MAX",r.n.textContent="",r.btn.disabled=!0;continue}const c=ds(i,a,e.cash,this.buyMode);r.fx.textContent=`${i.fx(a)} → ${i.fx(Math.min(i.max,a+c.n))}`,r.c.textContent="$"+le(c.cost),r.n.textContent=`+${c.n} Lv`,r.btn.disabled=!c.affordable,ds(i,a,e.cash,1).affordable&&(n=!0)}this.anyAffordable=n}update(t){this._t+=t;const e=this.game,n=e.state;this.updatePops(t),this._updateGuide();const i=it("speed-lines"),r=e.running?e.dashActive>0?.85:e.odActive>0?.45:e.comboMult>=3?.3:0:0;if(i._op!==r&&(i._op=r,i.style.opacity=r),this._t<.1)return;this._t=0,it("cash").textContent="$"+le(n.cash),it("rate").textContent=`+$${le(n.incomeRate)}/s`,it("cores").textContent=n.cores;const a=e.baseSize,o=e.tier,c=tn[o],l=tn[o+1];it("tier-name").textContent=c.name,this._lastTierIc!==o&&(this._lastTierIc=o,it("tier-icon").innerHTML=de(bg[o]));const h=l?(a-c.min)/(l.min-c.min):1;it("size-fill").style.width=`${Math.min(100,Math.max(3,h*100))}%`,it("size-text").textContent=l?`${a.toFixed(1)}m / ${l.min}m`:`${a.toFixed(1)}m · MAX TIER`,document.documentElement.style.setProperty("--accent",c.accent);const u=e.currentQuest();let f=n.questProg;u.kind==="size"?f=a:u.kind==="tier"?f=o:u.kind==="combo"&&(f=e.comboMult);const d=Math.min(100,Math.max(0,f/u.target*100));it("q-txt").textContent=u.label,it("q-rew").textContent="+$"+le(Math.floor(u.reward*(1+li*n.coresTotal))),it("q-fill").style.width=`${d}%`;const g=it("combo");e.comboMult>1&&e.comboTimer>0?(g.classList.remove("hidden"),it("combo-val").textContent=`x${e.comboMult.toFixed(e.comboMult%1?2:1)}`,it("combo-fill").style.width=`${Math.min(100,e.comboTimer/e.comboWindow*100)}%`):g.classList.add("hidden");const M=Qs[0],m=ds(M,n.lvls.size,n.cash,1),p=it("btn-quick");m.affordable&&n.lvls.size<M.max?(p.classList.remove("hidden"),it("quick-cost").textContent="$"+le(m.cost)):p.classList.add("hidden");const v=it("btn-dash");e.dashCd>0?(v.disabled=!0,it("dash-sub").textContent=`${Math.ceil(e.dashCd)}s`,it("dash-cd").style.transform=`scaleX(${e.dashCd/e.dashCooldownMax})`):(v.disabled=!1,it("dash-sub").textContent=e.isMobile||innerWidth<=760?"TAP!":"Shift / RMB",it("dash-cd").style.transform="scaleX(0)");const x=it("btn-od"),_=n.lvls.overdrive;e.odActive>0?(x.disabled=!1,it("od-sub").textContent=`ACTIVE ${Math.ceil(e.odActive)}s`,x.classList.remove("ready"),it("od-ring").style.transform=`scaleX(${1-e.odActive/e.odDuration})`):_===0?(x.disabled=!0,it("od-sub").textContent="Unlock in Upgrades",x.classList.remove("ready"),it("od-ring").style.transform="scaleX(0)"):n.odCd>0?(x.disabled=!0,it("od-sub").textContent=`Ready in ${Math.ceil(n.odCd)}s`,x.classList.remove("ready"),it("od-ring").style.transform=`scaleX(${n.odCd/lo(_)})`):(x.disabled=!1,it("od-sub").textContent="READY! [Space]",x.classList.add("ready"),it("od-ring").style.transform="scaleX(0)"),it("btn-ad-od").classList.toggle("hidden",e.odActive>0);const A=it("btn-ad-cash");n.cash2x>0?(A.classList.add("active"),it("ad-cash-sub").textContent=`${Zs(n.cash2x)} · +3m`):(A.classList.remove("active"),it("ad-cash-sub").textContent="3 min");const S=[];if(e.odActive>0&&S.push(`<div class="buff gold">OVERDRIVE x${e.odCashMult.toFixed(2)}</div>`),n.cash2x>0&&S.push(`<div class="buff gold">2x CASH ${Zs(n.cash2x)}</div>`),n.activeResearch){const y=Math.max(0,Math.ceil((n.activeResearch.endsAt-Date.now())/1e3));S.push(`<div class="buff lab">LAB ${Zs(y)}</div>`)}const T=S.join("");T!==this._buffHtml&&(it("buffs").innerHTML=T,this._buffHtml=T),this.refreshShop(!0);const C=n.daily.last!==Hi()||n.dailyMissions.items.some(y=>!y.claimed&&y.prog>=y.target)||!n.dailyMissions.chestClaimed&&n.dailyMissions.items.every(y=>y.claimed),E=!n.activeResearch&&da.some(y=>n.research[y.id]<y.max&&n.cash>=fa(y,n.research[y.id]));it("dot-shop").classList.toggle("on",!!this.anyAffordable&&!this.shopOpen),it("dot-reb").classList.toggle("on",e.baseSize>=Ni&&ma(n.runEarned,n.research.rCores)>0||this._canBuyCoreSkill()||E),it("dot-daily").classList.toggle("on",C),it("dot-skins").classList.toggle("on",lr.some(y=>y.id!=="classic"&&y.unlocked(n)&&n.skin==="classic")),it("btn-shop").classList.toggle("glow",!!this.anyAffordable&&!n.hints.upgrade),this._drawRadar()}_canBuyCoreSkill(){const t=this.game.state;return ua.some(e=>t.coreSkills[e.id]<e.max&&t.cores>=e.costs[t.coreSkills[e.id]])}_drawRadar(){const t=this.game,e=this.radarCtx,n=96,i=n/2,r=(i-6)/Gt;e.clearRect(0,0,n,n);const a=t.state.map==="harbor",o=a?[[Gt,"#4f6d8c"],[250,"#9e9b90"],[170,"#8d9ba8"],[80,"#72c25b"]]:[[Gt,"#69788c"],[250,"#a89f8d"],[170,"#72c25b"],[80,"#5ad448"]];for(const[u,f]of o)e.fillStyle=f,e.beginPath(),e.arc(i,i,u*r,0,Math.PI*2),e.fill();a&&(e.fillStyle="#1f9be8",e.fillRect(i+180*r,0,n,n),e.fillRect(0,i+215*r,n,n)),e.fillStyle="#29b6ff",e.beginPath(),e.arc(i+kt.x*r,i+kt.z*r,Math.max(2.5,kt.r*r),0,Math.PI*2),e.fill();const c=t.world;for(const u of c.landmarks){if(c.state[u]!==ve)continue;const f=c.defs[c.type[u]].minSize<=t.player.size+1e-6,d=i+c.px[u]*r,g=i+c.pz[u]*r;e.fillStyle=f?"#ff6a2b":"rgba(255,255,255,0.6)",e.strokeStyle="#173a6b",e.lineWidth=1.2,e.beginPath(),e.moveTo(d,g-4.2),e.lineTo(d+4.2,g),e.lineTo(d,g+4.2),e.lineTo(d-4.2,g),e.closePath(),e.fill(),e.stroke()}e.fillStyle="#ffd83b";for(const u of c.goldIdx)c.state[u]===ve&&(e.beginPath(),e.arc(i+c.px[u]*r,i+c.pz[u]*r,2.5,0,Math.PI*2),e.fill());e.fillStyle="#ff9f1c";for(const u of c.convoyIdx)c.state[u]===ve&&(e.beginPath(),e.arc(i+c.px[u]*r,i+c.pz[u]*r,3.6,0,Math.PI*2),e.fill());const l=i+t.player.x*r,h=i+t.player.z*r;e.fillStyle="#fff",e.strokeStyle="#173a6b",e.lineWidth=2,e.beginPath(),e.arc(l,h,4,0,Math.PI*2),e.fill(),e.stroke()}_updateGuide(){const t=it("guide-arrow"),e=this.game;if(!e.started||!e.running){t.classList.add("hidden");return}const n=e.getGuidanceTarget();if(!n){t.classList.add("hidden");return}const i=e.project(n.x,1.5,n.z);if(i&&i.x>.08&&i.x<.92&&i.y>.12&&i.y<.85){t.classList.add("hidden");return}t.classList.remove("hidden");const r=n.x-e.player.x,a=n.z-e.player.z,o=Math.atan2(a,r),c=innerWidth,l=innerHeight,h=c*.41,u=l*.34,f=c/2+Math.cos(o)*h,d=l/2+Math.sin(o)*u;t.style.transform=`translate(${f}px,${d}px) translate(-50%,-50%)`,t.firstElementChild.style.transform=`rotate(${o+Math.PI/2}rad)`,t.firstElementChild.style.borderBottomColor=n.color;const g=it("guide-lbl");g._t!==n.label&&(g.textContent=n.label,g._t=n.label),g.style.color=n.color}_buildPops(){const t=it("labels");for(let e=0;e<32;e++){const n=document.createElement("div");n.className="pop",t.appendChild(n),this.popPool.push({el:n,x:0,y:0,z:0,age:0,life:0,on:!1})}for(let e=0;e<3;e++){const n=document.createElement("div");n.className="lock",n.innerHTML=`${de("lock")}<span></span>`,t.appendChild(n),this.locks.push(n)}this._popI=0}popup(t,e,n,i,r=""){const a=this.popPool[this._popI];this._popI=(this._popI+1)%this.popPool.length,a.x=t,a.y=e,a.z=n,a.age=0,a.life=r.includes("gold")?1.35:.95,a.on=!0,a.el.className="pop "+r,a.el.textContent=i,a.jx=(Math.random()-.5)*28}updatePops(t){const e=this.game,n=innerWidth,i=innerHeight;for(const r of this.popPool){if(!r.on)continue;if(r.age+=t,r.age>=r.life){r.on=!1,r.el.style.opacity=0;continue}const a=e.project(r.x,r.y,r.z);if(!a){r.el.style.opacity=0;continue}const o=r.age/r.life,c=o<.15?.5+o/.15*.7:1.2-Math.min(.2,o-.15),l=a.x*n+r.jx*o,h=a.y*i-56*o-18;r.el.style.transform=`translate(${l}px,${h}px) translate(-50%,-50%) scale(${c})`,r.el.style.opacity=o>.7?(1-o)/.3:1}}setLock(t,e,n,i){const r=this.locks[t];if(e===null){r.style.display="none";return}r.style.display="inline-flex";const a=r.lastElementChild;a._t!==i&&(a.textContent=i,a._t=i),r.style.transform=`translate(${e*innerWidth}px,${n*innerHeight}px) translate(-50%,-100%) rotate(${Math.sin(performance.now()/65)*3.5}deg)`}toast(t,e=""){this.toastQueue.push({html:t,cls:e}),this.toastQueue.length>5&&this.toastQueue.shift(),this._pumpToasts()}_pumpToasts(){for(;this.activeToasts<2&&this.toastQueue.length>0;){const t=this.toastQueue.shift();this.activeToasts++;const e=document.createElement("div");e.className="toast "+t.cls,e.innerHTML=t.html,it("toasts").appendChild(e),setTimeout(()=>{e.remove(),this.activeToasts--,this._pumpToasts()},3e3)}}banner(t,e="TIER EVOLUTION"){const n=it("banner");it("banner-sub").textContent=e,it("banner-main").textContent=t,n.classList.remove("hidden"),n.style.animation="none",n.offsetWidth,n.style.animation="",clearTimeout(this._bt),this._bt=setTimeout(()=>n.classList.add("hidden"),2600);const i=it("flash");i.classList.remove("go"),i.offsetWidth,i.classList.add("go")}hint(t){const e=it("hint");if(!t){e.classList.add("hidden");return}e.innerHTML=t,e.classList.remove("hidden")}showJoystick(t,e,n,i,r){const a=it("joy");a.classList.toggle("hidden",!t),t&&(a.style.left=e+"px",a.style.top=n+"px",a.firstElementChild.style.transform=`translate(${i}px,${r}px)`)}showOffline(t,e){t<=0||(it("off-amt").textContent="$"+le(t),it("off-time").textContent=`Your storm kept spinning for ${gc(e)}!`,it("offline").classList.remove("hidden"))}hideOffline(){it("offline").classList.add("hidden")}refreshMenu(){const t=this.game.state;it("menu-sound").innerHTML=de(t.settings.sound?"soundOn":"soundOff");const e=[];t.masteryLvl>0&&e.push(`Mastery Rank ${t.masteryLvl}`),t.bestTier>0&&e.push(`Best: ${tn[t.bestTier].name}`),t.coresTotal>0&&e.push(`${t.coresTotal} Storm Cores`),t.cash>0&&e.push(`$${le(t.cash)}`),it("menu-stats").textContent=e.join(" · ")}openModal(t,e){const n=it("modal-box");n.innerHTML='<button class="x" data-close>✕</button>'+t,it("modal").classList.remove("hidden"),this.game.pause("modal"),n.querySelectorAll("[data-close]").forEach(i=>i.addEventListener("click",r=>{r.stopPropagation(),this.game.sfx.click(),this.closeModal()})),e&&e(n)}closeModal(){it("modal").classList.contains("hidden")||(it("modal").classList.add("hidden"),it("modal-box").innerHTML="",this.game.resume("modal"))}get modalOpen(){return!it("modal").classList.contains("hidden")}openMaps(){const t=this.game,e=t.state,n=t.world,i=Object.entries(yc).map(([o,c])=>{const l=t.zonePct(o),h=t.zoneMastered.has(o);return`<div class="zone-card ${h?"done":""}">
        <div><b>${c.name}</b> <span style="float:right">${l}%</span></div>
        <div style="font-size:10.5px;color:var(--muted)">50% Bonus: ${c.txt}${h?" ✓":""}</div>
        <div class="zone-bar"><i style="width:${l}%"></i></div>
      </div>`}).join(""),r=n.landmarks.map(o=>{const c=n.typeNames[n.type[o]],l=n.defs[n.type[o]],h=t.propReqSize(l),u=t.landmarksDoneRun.has(c);return`<div class="skill">
        <div class="ic">${de(u?"crown":"trophy")}</div>
        <div><div class="nm">${l.name} <small style="color:var(--muted)">${h}m</small></div><div class="ds">${l.bonusTxt} · Jackpot $${le(l.value*t.cashMult)}</div></div>
        <b style="color:${u?"#22a845":"var(--muted)"};font-size:12px">${u?"CLEARED":t.player.size>=h?"READY!":"LOCKED"}</b>
      </div>`}).join(""),a=si.map(o=>{const c=o.unlocked(e),l=e.map===o.id;return`<div class="map-card ${l?"cur":""} ${c?"":"locked"}">
        <div class="an">${o.name}</div>
        <div class="ad">${o.desc}</div>
        <div class="ad" style="color:${c?"#22a845":"var(--muted)"}">${c?l?"Current Map":`x${o.cashMul} Cash · Unlocked`:o.req}</div>
        ${c?`<button class="btn ${l?"grey":"green"}" data-map="${o.id}" ${l?"disabled":""} style="padding:6px 14px;font-size:13px">${l?"Active":"Travel"}</button>`:""}
      </div>`}).join("");this.openModal(`<h2>${de("map")} Maps, Zones & Landmarks</h2>
      <h3>Zone Destruction Mastery (This Run)</h3>
      <div class="zone-list">${i}</div>
      <h3>Hero Landmarks (${si.find(o=>o.id===e.map).name})</h3>
      <div class="skill-list">${r}</div>
      <h3>Select Map</h3>
      <div class="map-grid">${a}</div>`,o=>{o.querySelectorAll("[data-map]").forEach(c=>c.addEventListener("click",l=>{l.stopPropagation(),t.switchMap(c.dataset.map),this.closeModal()}))})}openSettings(){const t=this.game,e=t.state.settings,n=(i,r)=>`<div class="seg" data-key="${i}">${r.map(([a,o])=>`<button data-v="${a}" class="${e[i]===a?"on":""}">${o}</button>`).join("")}</div>`;this.openModal(`
      <h2>${de("settings")} Settings</h2>
      <div class="set-row">Sound Effects ${n("sound",[[!0,"On"],[!1,"Off"]])}</div>
      <div class="set-row">Volume <input type="range" min="0" max="1" step="0.05" value="${e.vol}" id="set-vol"></div>
      <div class="set-row">Graphics ${n("quality",[["auto","Auto"],["high","High"],["low","Low"]])}</div>
      <div class="set-row">Theme ${n("theme",[["light","Light"],["dark","Dark"]])}</div>
      <div class="set-row">Tutorial Hints ${n("hints",[[!0,"On"],[!1,"Off"]])}</div>
      <p style="text-align:center">No music · 100% procedural cinema foley · v${ko}</p>
      <div class="row">
        <button class="btn blue" id="set-about">About</button>
        <button class="btn gold" id="set-share">Share</button>
        <button class="btn green" id="set-rate">Feedback</button>
      </div>
      <div class="row"><button class="btn red" id="set-reset">Reset Progress</button></div>`,i=>{i.querySelectorAll(".seg").forEach(a=>a.addEventListener("click",o=>{const c=o.target.closest("button");if(!c)return;o.stopPropagation();const l=a.dataset.key;let h=c.dataset.v;h==="true"?h=!0:h==="false"&&(h=!1),[...a.children].forEach(u=>u.classList.toggle("on",u===c)),t.applySetting(l,h),t.sfx.click()})),i.querySelector("#set-vol").addEventListener("input",a=>t.applySetting("vol",+a.target.value)),i.querySelector("#set-about").addEventListener("click",()=>this.openAbout()),i.querySelector("#set-share").addEventListener("click",()=>this.share()),i.querySelector("#set-rate").addEventListener("click",()=>this.openRate());let r=!1;i.querySelector("#set-reset").addEventListener("click",a=>{if(!r){r=!0,a.target.textContent="Tap again to confirm";return}t.resetProgress()})})}openAbout(){this.openModal(`
      <h2>${de("size")} Tornado Scale 3D</h2>
      <p>Steer a tiny dust devil across Sunny Block City and Harbor Port, trigger Fuel Chain Blasts, shatter Hero Landmarks, intercept Golden Convoys, and evolve through six storm tiers up to the Titan Vortex.</p>
      <p><b>Controls:</b> Mouse-follow or WASD / Arrows to steer, <b>Shift / Right-Click</b> for Vortex Dash, <b>Space</b> for Overdrive, Scroll to zoom. On mobile: 1-finger drag to steer, 2-finger pinch to zoom, tap DASH / OVERDRIVE.</p>
      <p>100% inanimate props (zero people, animals, or faces). Audio is pure procedural foley with zero music. Version ${ko}.</p>
      <div class="row"><button class="btn blue" data-close>Close</button></div>`)}openRate(){this.openModal(`
      <h2>${de("overdrive")} Enjoying the storm?</h2>
      <p style="text-align:center">Tell F7 Developer what you think at fajar.mreza@f7developer.com.</p>
      <div class="row"><button class="btn green" data-close>Got it!</button></div>`)}async share(){const t=this.game.state,e=`I evolved my tornado into a ${tn[t.bestTier].name} and shattered ${t.landmarksCleared} Landmarks in Tornado Scale 3D!`;try{if(navigator.share){await navigator.share({title:"Tornado Scale 3D",text:e});return}}catch{}try{await navigator.clipboard.writeText(e),this.toast("Copied to clipboard!")}catch{this.toast("Share is not available here")}}openSkins(){const t=this.game,e=t.state,n=lr.map(i=>{const r=i.unlocked(e),a=e.skin===i.id;return`<div class="skin ${a?"eq":""} ${r?"":"locked"}">
        <div class="swatch" style="background:linear-gradient(135deg,${i.swatch[0]},${i.swatch[1]})"></div>
        <div class="an">${i.name}</div>
        <div class="ad">${r&&a?"Equipped":i.req}</div>
        ${r?`<button class="btn ${a?"grey":"green"}" data-skin="${i.id}" ${a?"disabled":""} style="padding:5px 12px;font-size:13px">${a?"Active":"Equip"}</button>`:""}
      </div>`}).join("");this.openModal(`<h2>${de("skins")} Tornado Skins</h2>
      <p style="text-align:center">Unlock funnel colors automatically through gameplay milestones!</p>
      <div class="skin-grid">${n}</div>`,i=>{i.querySelectorAll("[data-skin]").forEach(r=>r.addEventListener("click",a=>{a.stopPropagation(),t.setSkin(r.dataset.skin),this.openSkins()}))})}openAchievements(){const t=this.game.state,e=tr.filter(r=>t.ach[r.id]).length,n=pa(t.masteryLvl),i=Math.min(100,Math.round(t.masteryXp/n*100));this.openModal(`<h2>${de("trophy")} Mastery & Awards ${e}/${tr.length}</h2>
      <div class="zone-card done" style="margin-bottom:10px">
        <div><b>Storm Mastery Rank ${t.masteryLvl}</b> <span style="float:right">${le(t.masteryXp)} / ${le(n)} XP</span></div>
        <div style="font-size:11px;color:var(--muted)">Permanent Bonus: <b>+${t.masteryLvl*5}% Cash</b> · <b>+${t.masteryLvl*2}% Speed</b></div>
        <div class="zone-bar"><i style="width:${i}%"></i></div>
      </div>
      <div class="ach-grid">${tr.map(r=>`<div class="ach ${t.ach[r.id]?"done":""}"><div class="ai">${de(r.icon)}</div><div class="an">${r.name}</div><div class="ad">${r.desc}</div></div>`).join("")}</div>
      <div class="stat-grid" style="margin-top:12px">
        <div>Objects <b>${le(t.absorbed)}</b></div><div>Landmarks <b>${le(t.landmarksCleared)}</b></div>
        <div>Chain Blasts <b>${le(t.blasts)}</b></div><div>Research Done <b>${t.researchDone}</b></div>
        <div>Best Combo <b>x${t.bestCombo.toFixed(1)}</b></div><div>Rebirths <b>${t.rebirths}</b></div>
      </div>`)}openDaily(){const t=this.game,e=t.state,n=e.daily.last!==Hi(),i=n?e.daily.last===wc()?e.daily.streak%7:0:(e.daily.streak-1)%7,r=t.dailyBase(),a=bc.map((h,u)=>{const f=u<i?"got":u===i&&n?"today":"",d=Sc[u]||0,g=de(u===6?"overdrive":d?"energy":"cash");return`<div class="day ${f}"><div>Day ${u+1}</div><div class="di">${u<i||!n&&u===i?"✓":g}</div><div>$${le(r*h)}${d?`<br><b style="color:#8a5cff">+${d}⚡</b>`:""}</div></div>`}).join(""),o=e.dailyMissions,c=o.items.map((h,u)=>{const f=Math.min(100,Math.round(h.prog/h.target*100)),d=!h.claimed&&h.prog>=h.target;return`<div class="skill">
        <div class="ic">${de("quest")}</div>
        <div>
          <div class="nm">${h.label} <small style="color:#8a5cff">+${h.cores} Core</small></div>
          <div class="zone-bar"><i style="width:${f}%"></i></div>
        </div>
        ${h.claimed?'<b style="color:#22a845;font-size:12px">DONE ✓</b>':`<button class="btn ${d?"green":"grey"}" data-dm="${u}" ${d?"":"disabled"}>${d?"Claim":`${Math.floor(h.prog)}/${h.target}`}</button>`}
      </div>`}).join(""),l=o.items.every(h=>h.claimed);this.openModal(`<h2>${de("daily")} Daily Streak & Missions</h2>
      <p style="text-align:center">Return daily for permanent <b>Storm Cores</b> & unlock <b>Aurora Vortex</b> at Day 3!</p>
      <div class="days">${a}</div>
      <div class="row">${n?`<button class="btn green" id="claim">Claim Day ${i+1}</button>`:'<button class="btn grey" disabled>Login Reward Claimed — Come back tomorrow!</button>'}</div>
      <h3>Today's Missions (Reset at Midnight)</h3>
      <div class="skill-list">${c}</div>
      <div class="row">${o.chestClaimed?'<button class="btn grey" disabled>Daily Storm Chest Opened ✓</button>':`<button class="btn ${l?"gold":"grey"}" id="claim-chest" ${l?"":"disabled"}>${l?"Open Daily Chest (+3 Cores & 10m 2x)":"Complete all 3 Missions for +3 Cores Chest"}</button>`}</div>`,h=>{const u=h.querySelector("#claim");u&&u.addEventListener("click",d=>{d.stopPropagation(),t.claimDaily(),this.openDaily()}),h.querySelectorAll("[data-dm]").forEach(d=>d.addEventListener("click",g=>{g.stopPropagation(),t.claimDailyMission(+d.dataset.dm),this.openDaily()}));const f=h.querySelector("#claim-chest");f&&f.addEventListener("click",d=>{d.stopPropagation(),t.claimDailyChest(),this.openDaily()})})}openRebirth(t="rebirth"){const e=this.game,n=e.state,i=ma(n.runEarned,n.research.rCores),r=e.baseSize>=Ni&&i>0,a=Math.round(n.coresTotal*li*100),o=Math.round((n.coresTotal+i)*li*100),c=`<div class="modal-tabs">
      <button class="${t==="rebirth"?"on":""}" data-tab="rebirth">Rebirth</button>
      <button class="${t==="skills"?"on":""}" data-tab="skills">Core Skills (${n.cores})</button>
      <button class="${t==="research"?"on":""}" data-tab="research">Research Lab</button>
    </div>`;let l="";if(t==="rebirth")l=`<p>Reset your current run for <b>Storm Cores</b>. Every lifetime Core permanently grants <b>+${li*100}% cash</b>, and unlocks new Maps (<b>Harbor Port x2.5</b> & <b>Apex Megalopolis x6.5</b>)!</p>
        <div class="big-num">+${i} Cores</div>
        <div class="stat-grid">
          <div>Spendable Cores <b>${n.cores}</b></div><div>Passive Bonus <b>+${a}% → +${o}%</b></div>
          <div>Run Earnings <b>$${le(n.runEarned)}</b></div><div>Landmarks Run <b>${e.landmarksDoneRun.size} / 4</b></div>
          <div>Best Combo <b>x${n.bestCombo.toFixed(1)}</b></div><div>Requirement <b>${Ni}m</b></div>
        </div>
        <div class="row">${r?`<button class="btn gold" id="do-reb">Rebirth Now (+${i})</button>`:`<button class="btn grey" disabled>Reach ${Ni}m first (now ${e.baseSize.toFixed(1)}m)</button>`}</div>`;else if(t==="skills"){const h=ua.map(u=>{const f=n.coreSkills[u.id],d=f>=u.max,g=d?0:u.costs[f];return`<div class="skill">
          <div class="ic">${de(u.icon)}</div>
          <div><div class="nm">${u.name} <small style="color:var(--muted)">Lv ${f}/${u.max}</small></div><div class="ds">${u.desc} · <b>${u.fx(f)}</b></div></div>
          <button class="btn ${d?"grey":"gold"}" data-skill="${u.id}" ${d||n.cores<g?"disabled":""}>${d?"MAX":`${g} Core`}</button>
        </div>`}).join("");l=`<p style="text-align:center">Spend Cores on permanent skills without losing your +${a}% passive Core bonus! (<b>${n.cores}</b> available)</p>
        <div class="skill-list">${h}</div>`}else{const h=n.activeResearch;let u="";if(h){const d=ga[h.id],g=Math.max(0,Math.ceil((h.endsAt-Date.now())/1e3)),M=Math.min(100,Math.round((h.dur-g)/h.dur*100));u=`<div class="zone-card done" style="margin-bottom:10px">
          <div><b>Researching: ${d.name} Lv ${n.research[h.id]+1}</b> <span style="float:right">${Zs(g)}</span></div>
          <div style="font-size:11px;color:var(--muted)">Continues automatically even while offline!</div>
          <div class="zone-bar"><i style="width:${M}%"></i></div>
          <div class="row" style="margin-top:8px"><button class="btn blue" id="res-speed" style="padding:6px 14px;font-size:13px"> Speed Up -30m</button></div>
        </div>`}const f=da.map(d=>{const g=n.research[d.id],M=g>=d.max,m=M?0:fa(d,g),p=M?0:Mc(d,g),v=!!h;return`<div class="skill">
          <div class="ic">${de(d.icon)}</div>
          <div><div class="nm">${d.name} <small style="color:var(--muted)">Lv ${g}/${d.max}</small></div><div class="ds">${d.desc} · <b>${d.fx(g)}</b></div></div>
          <button class="btn ${M||v?"grey":"green"}" data-res="${d.id}" ${M||v||n.cash<m?"disabled":""}>${M?"MAX":`$${le(m)}<br><small style="font-size:9.5px">${gc(p)}</small>`}</button>
        </div>`}).join("");l=`<p style="text-align:center">Permanent upgrades that train in <b>real time (even offline!)</b> — start one before closing the game!</p>${u}<div class="skill-list">${f}</div>`}this.openModal(`<h2>${de("rebirth")} Storm Rebirth & Lab</h2>${c}${l}`,h=>{h.querySelectorAll("[data-tab]").forEach(d=>d.addEventListener("click",g=>{g.stopPropagation(),e.sfx.click(),this.openRebirth(d.dataset.tab)}));const u=h.querySelector("#do-reb");u&&u.addEventListener("click",d=>{d.stopPropagation(),this.closeModal(),e.rebirth()}),h.querySelectorAll("[data-skill]").forEach(d=>d.addEventListener("click",g=>{g.stopPropagation(),e.buyCoreSkill(d.dataset.skill),this._syncAutoBtn(),this.openRebirth("skills")})),h.querySelectorAll("[data-res]").forEach(d=>d.addEventListener("click",g=>{g.stopPropagation(),e.startResearch(d.dataset.res),this.openRebirth("research")}));const f=h.querySelector("#res-speed");f&&f.addEventListener("click",async d=>{d.stopPropagation(),await e.speedUpResearchAd(),this.openRebirth("research")})})}}function Zs(s){if(s=Math.max(0,Math.ceil(s)),s>=3600){const t=Math.floor(s/3600),e=Math.floor(s%3600/60);return`${t}h ${String(e).padStart(2,"0")}m`}return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function gc(s){if(s<3600)return`${Math.max(1,Math.floor(s/60))}m`;const t=Math.floor(s/3600),e=Math.floor(s%3600/60);return e?`${t}h ${e}m`:`${t}h`}const En={leaf:.2,cone:.28,crate:.36,hydrant:.32,fence:.8,fuel:.42,barrel:.35,lamp:.45,bench:.8,bin:.35,tree:1.1,fountain:2.3,car:1.8,shed:1.6,truck:3.5,house:3.3,container:3,silo:2.6,crane:2,warehouse:8,skyscraper:6.5,lm_clock:2.6,lm_water:3.5,lm_refin:7.5,lm_spire:8.5,lm_light:2.8,lm_ship:11,gold:.5},Eg={leaf:.2,cone:.8,crate:.8,hydrant:1,fence:1.1,fuel:1.1,barrel:1.1,lamp:3.9,bench:1.1,bin:1.1,tree:4.8,fountain:3.1,car:2.1,shed:3.8,truck:4,house:7,container:2.8,silo:14.8,crane:33,warehouse:10,skyscraper:52,lm_clock:22,lm_water:21,lm_refin:24,lm_spire:86,lm_light:21,lm_ship:17,gold:1},Js=[[1,.86,.3],[.45,.9,1],[1,1,1],[1,.6,.2]],xc=[[1,.85,.2],[1,.95,.6],[1,.7,.1]],wg=[[1,.42,.12],[1,.78,.18],[1,.95,.6],[.95,.2,.1]],Tg=[[.5,.88,1],[.85,.97,1],[.22,.72,1]],_c={wood:[14262370,13139274,13654078,15918284,8014378],metal:[10135218,16761370,6122101,14212838,15223356],glass:[8378623,12513535,2774138,15660799,16767035]},Je=(()=>{try{return matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)}catch{return!1}})(),ca=[{kind:"absorb",target:15,label:"Absorb 15 objects",reward:65},{kind:"size",target:2,label:"Grow funnel to 2.0m",reward:160},{kind:"absorb",target:45,label:"Absorb 45 objects",reward:360},{kind:"tier",target:1,label:"Evolve into a Gale (4m)",reward:1200},{kind:"combo",target:2,label:"Hit a x2.0 Combo streak",reward:2400},{kind:"lm",target:1,label:"Destroy a Hero Landmark",reward:5e3},{kind:"veh",target:10,label:"Absorb 10 Cars or Trucks",reward:7500},{kind:"tier",target:2,label:"Evolve into a Twister",reward:18e3},{kind:"gold",target:1,label:"Catch a Golden Crate/Truck",reward:35e3},{kind:"tier",target:3,label:"Evolve into a Supercell",reward:12e4},{kind:"od",target:1,label:"Trigger Supercell Overdrive",reward:26e4},{kind:"tier",target:4,label:"Reach Mega Cyclone (25m)",reward:9e5},{kind:"tier",target:5,label:"Become Titan Vortex (40m)",reward:65e5}];class Ag{constructor(t,e){this.state=t,this.sfx=e,this.isMobile=Je,this.pauseReasons=new Set(["menu"]),this.started=!1,this.time=0,this.player={id:0,isPlayer:!0,x:we.x,z:we.z,vx:0,vz:0,size:1,R:1,H:6,pullR:1},this.minis=[],this.orbiting=[],this.straining=[],this.dead=[],this.spawning=[],this.wobbling=[],this.odActive=0,this.odDuration=Go,this.odCashMult=2,this.dashActive=0,this.dashCd=0,this.dashDir={x:1,z:0},this.comboCount=0,this.comboTimer=0,this.comboMult=1,this.hitStop=0,this.shake=0,this.zoomMul=1,this.camBank=0,this.runBuffs={speed:0,suction:0,shred:0,cash:0},this.landmarksDoneRun=new Set,this.zoneCleared={park:0,suburb:0,industrial:0,downtown:0},this.zoneMastered=new Set,this.shownUnlocks=new Set,this.earnWindow=0,this.earnT=0,this.saveT=0,this.achT=0,this.goldT=5,this.convoyT=38,this.autoT=0,this.trailDist=0,this.waterT=0,this.lightningT=8,this.lightningFlash=0,this.convoy=null,this.announcedZones=new Set,this.keys={},this.pointers=new Map,this.drag=null,this.pinchDist=0,this.mouse={x:0,y:0,active:!1},this.lockIdx=[-1,-1,-1],this.lockD=[1e9,1e9,1e9],this.offlineAmount=0,this.fpsAcc=0,this.fpsN=0,this.prLevel=0,this._v3=new P,this._ray=new qm,this._plane=new Bn(new P(0,1,0),0),this._qcb=n=>this._suckTest(n),this._skyTop=new Et(3117055),this._skyMid=new Et(8375295),this._skyBot=new Et(12905727),this._tCol=new Et}init(t,e=()=>{}){const n=this.renderer=new ym({antialias:!Je,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=Ne,n.toneMapping=Pc,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=Rc,t.appendChild(n.domElement),this.canvas=n.domElement,this.maxAniso=Math.min(Je?4:8,n.capabilities.getMaxAnisotropy()),e(.28);const i=this.scene=new rh;i.fog=new yo(12905727,120,600),this.camera=new Xe(50,1,.5,3e3),this.camera.position.set(we.x+40,36,we.z+50),this.camTarget=new P(we.x,1,we.z),this.menuAngle=.6;const r=new no(n);i.environment=r.fromScene(new Ym,.04).texture,"environmentIntensity"in i&&(i.environmentIntensity=.85),r.dispose(),this.sky=new Pt(new Ro(2e3,28,16),new nn({uniforms:{top:{value:this._skyTop},mid:{value:this._skyMid},bot:{value:this._skyBot},sunDir:{value:new P(70,120,45).normalize()}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top, mid, bot, sunDir; varying vec3 vP;
        void main(){
          vec3 d = normalize(vP);
          float h = d.y;
          vec3 c = h > 0.15 ? mix(mid, top, smoothstep(0.15, 0.72, h)) : mix(bot, mid, smoothstep(-0.02, 0.15, h));
          float s = max(0.0, dot(d, sunDir));
          c += vec3(1.0, 0.94, 0.76) * (pow(s, 18.0) * 0.25 + smoothstep(0.996, 0.9992, s) * 0.85);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,side:Le,depthWrite:!1,fog:!1})),this.sky.renderOrder=-1,i.add(this.sky),this.hemi=new Vm(12380159,6071106,1.18),i.add(this.hemi);const a=this.sun=new ec(16774102,2.75);a.castShadow=!0,a.shadow.bias=-25e-5,a.shadow.normalBias=.018,a.shadow.camera.near=1,a.shadow.camera.far=600,i.add(a),i.add(a.target);const o=new ec(9361663,.68);o.position.set(-90,65,-75),i.add(o),e(.42);const c=si.find(l=>l.id===this.state.map&&l.unlocked(this.state))||si[0];this.state.map=c.id,this.world=new hc(i,this.maxAniso,this.state.map),e(.78),this.tornado=new fc(i),this.sparks=new pc(i,Je?950:1600,!0),this.dust=new pc(i,Je?450:720,!1),this.waves=new xg(i),this.trails=new _g(i,Je?28:42),this.rubble=new vg(i,Je?24:40),this.chunks=new Mg(i,Je?90:160),this.orbs=new yg(i,Je?48:84),this.ui=new Sg(this);for(const l of Qi)this.baseSize>=l.minSize&&this.announcedZones.add(l.zone);for(const l of Sr)this.baseSize>=l.size&&this.shownUnlocks.add(l.size);this._applyTornadoAppearance(),this.applyQuality(),document.body.classList.toggle("dark",this.state.settings.theme==="dark"),this.sfx.setEnabled(this.state.settings.sound),this.sfx.setVolume(this.state.settings.vol),this._bindInput(),this.resize(),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.pause("hidden"),this._wiped||xe(this.state)):this.resume("hidden")}),addEventListener("pagehide",()=>{this._wiped||xe(this.state)}),this._computeOffline(),this.ui.refreshMenu(),e(1),this.clock=new $m;try{n.compile(i,this.camera)}catch{}n.setAnimationLoop(()=>this._frame())}applyQuality(){const t=this.state.settings.quality==="auto"?Je?"medium":"high":this.state.settings.quality;this.quality=t;const e=window.devicePixelRatio||1,n=t==="high"?Math.min(e,2):t==="medium"?Math.min(e,1.35):Math.min(e,1);this.basePR=n,this.prLevel=0,this.renderer.setPixelRatio(n);const i=t!=="low",r=t==="high"?2048:1024;this.renderer.shadowMap.enabled!==i&&(this.renderer.shadowMap.enabled=i,this.scene.traverse(a=>{a.material&&(Array.isArray(a.material)?a.material:[a.material]).forEach(o=>o.needsUpdate=!0)})),this.sun.shadow.mapSize.x!==r&&(this.sun.shadow.mapSize.set(r,r),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.resize()}applySetting(t,e){const n=this.state.settings;n[t]=e,t==="sound"&&this.sfx.setEnabled(e),t==="vol"&&this.sfx.setVolume(e),t==="quality"&&this.applyQuality(),t==="theme"&&document.body.classList.toggle("dark",e==="dark"),t==="hints"&&!e&&this.ui.hint(null),xe(this.state)}setSound(t){this.applySetting("sound",t)}resize(){const t=innerWidth,e=innerHeight;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}pause(t){this.pauseReasons.add(t),this._syncPlay()}resume(t){this.pauseReasons.delete(t),this._syncPlay()}get running(){return this.pauseReasons.size===0}_syncPlay(){this.started&&(this.running?(Qe.gameplayStart(),this.clock&&this.clock.getDelta()):Qe.gameplayStop())}start(){this.started||(this.started=!0,this.sfx.unlock(),this.resume("menu"),this.offlineAmount>0&&this.ui.showOffline(this.offlineAmount,this.offlineSeconds))}get currentMap(){return si.find(t=>t.id===this.state.map)||si[0]}get baseSize(){return ha(this.state.lvls.size)}get tier(){return Bo(this.baseSize)}get dashCooldownMax(){return Math.max(3.5,mh-.8*this.state.research.rDash)}get comboWindow(){return 2.6+.6*this.state.research.rCombo}get cashMult(){const t=this.state;return(1+.28*t.lvls.energy)*(1+li*t.coresTotal)*(1+.25*t.research.rCash)*(1+.05*t.masteryLvl)*this.currentMap.cashMul*(1+this.runBuffs.cash)*(t.cash2x>0?2:1)*(this.odActive>0?this.odCashMult:1)*this.comboMult}get shredMult(){return(1+.09*this.state.lvls.shred+this.runBuffs.shred)*(this.odActive>0?1.6:1)}get moveSpeed(){const t=this.state;return(5.5+Math.min(28,this.player.size*.5))*(1+.06*t.lvls.speed+.08*t.research.rMagnet+.02*t.masteryLvl+this.runBuffs.speed)*(this.odActive>0?1.5:1)*(this.dashActive>0?2.35:1)}propReqSize(t){return t.minSize<=1.05?1:+(t.minSize*this.currentMap.weightMul).toFixed(1)}respawnTime(t){return t.landmark?90:(6.5+t.minSize*1.25)/(1+.1*this.state.lvls.density)}dailyBase(){return Math.max(120,this.state.incomeRate*75,22*this.baseSize*this.baseSize)}zonePct(t){const e=this.world.zoneTotals[t]||1;return Math.min(100,Math.round(this.zoneCleared[t]/e*100))}_updatePlayerStats(){const t=this.player,e=this.state;t.size=this.baseSize*(this.odActive>0?1.35:1),t.R=Ho(t.size),t.H=t.R*3.3+5.5,t.pullR=(t.R*(1.65+.08*e.lvls.suction)+1.15)*(1+.08*e.research.rMagnet+this.runBuffs.suction)*(this.dashActive>0?1.45+.08*e.research.rDash:1)}_bindInput(){const t=this.canvas,e={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"};addEventListener("keydown",i=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),e[i.code]&&(this.keys[e[i.code]]=!0),i.code==="Space"&&this.running&&this.activateOverdrive(!1),(i.code==="ShiftLeft"||i.code==="ShiftRight")&&this.running&&this.triggerDash(),i.code==="Escape"&&(this.ui.modalOpen?this.ui.closeModal():this.ui.shopOpen&&this.ui.toggleShop(!1)),i.code==="KeyU"&&this.running&&this.ui.toggleShop(),this.sfx.unlock()}),addEventListener("keyup",i=>{e[i.code]&&(this.keys[e[i.code]]=!1)}),addEventListener("blur",()=>{this.keys={}}),t.addEventListener("wheel",i=>{this.running&&(i.preventDefault(),this.zoomMul=Math.min(1.65,Math.max(.72,this.zoomMul+Math.sign(i.deltaY)*.08)))},{passive:!1}),t.addEventListener("pointerdown",i=>{if(this.sfx.unlock(),i.pointerType==="mouse"){if(i.button===2&&this.running){this.triggerDash();return}this.mouse.active=!0,this.mouse.x=i.clientX,this.mouse.y=i.clientY;return}this.pointers.set(i.pointerId,{x:i.clientX,y:i.clientY});try{t.setPointerCapture(i.pointerId)}catch{}if(this.pointers.size===2){const r=[...this.pointers.values()];this.pinchDist=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y),this.drag=null,this.ui.showJoystick(!1)}else this.pointers.size===1&&(this.drag={id:i.pointerId,sx:i.clientX,sy:i.clientY,dx:0,dy:0})}),t.addEventListener("pointermove",i=>{if(i.pointerType==="mouse"){this.mouse.active=!0,this.mouse.x=i.clientX,this.mouse.y=i.clientY;return}if(this.pointers.has(i.pointerId)){if(this.pointers.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.pointers.size===2){const r=[...this.pointers.values()],a=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y);this.pinchDist>10&&a>10&&(this.zoomMul=Math.min(1.65,Math.max(.72,this.zoomMul*(this.pinchDist/a)))),this.pinchDist=a;return}if(this.drag&&i.pointerId===this.drag.id){let r=i.clientX-this.drag.sx,a=i.clientY-this.drag.sy;const o=Math.hypot(r,a),c=56;o>c&&(this.drag.sx+=r/o*(o-c),this.drag.sy+=a/o*(o-c),r=i.clientX-this.drag.sx,a=i.clientY-this.drag.sy),this.drag.dx=r,this.drag.dy=a}}});const n=i=>{this.pointers.delete(i.pointerId),this.pointers.size<2&&(this.pinchDist=0),this.drag&&i.pointerId===this.drag.id&&(this.drag=null,this.ui.showJoystick(!1))};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",i=>{i.pointerType==="mouse"&&(this.mouse.active=!1)}),t.addEventListener("contextmenu",i=>i.preventDefault())}_readInput(){const t=this.keys,e=this.player;let n=(t.r?1:0)-(t.l?1:0),i=(t.d?1:0)-(t.u?1:0),r=0;if(n||i){const a=Math.hypot(n,i);n/=a,i/=a,r=1}else if(this.drag){const a=Math.hypot(this.drag.dx,this.drag.dy);a>5&&(n=this.drag.dx/a,i=this.drag.dy/a,r=Math.min(1,a/46)),this.ui.showJoystick(!0,this.drag.sx,this.drag.sy,this.drag.dx,this.drag.dy)}else if(this.mouse.active&&!Je){const a={x:this.mouse.x/innerWidth*2-1,y:-(this.mouse.y/innerHeight)*2+1};this._ray.setFromCamera(a,this.camera);const o=this._ray.ray.intersectPlane(this._plane,this._v3);if(o){const c=o.x-e.x,l=o.z-e.z,h=Math.hypot(c,l),u=e.R*.5+.4;h>u&&(n=c/h,i=l/h,r=Math.min(1,(h-u)/(e.R*2.5+4)))}}return r>.1&&(this.dashDir.x=n,this.dashDir.z=i),{ix:n,iz:i,mag:r}}_frame(){let t=this.clock.getDelta();if(t>.05&&(t=.05),this.pauseReasons.has("ad")||this.pauseReasons.has("hidden")){this.sfx.setWind(0,0,!1,!1);return}let e=t;this.hitStop>0&&(this.hitStop-=t,e=t*.16),this.time+=e;const n=this.running;this._updatePlayerStats(),n?this._updateGameplay(e):this.started||this._updateMenuCamera(e);const i=this.player,r=tn[this.tier].storm,a=this.dashActive>0?1:this.odActive>0?.85:this.comboMult>=2?.55:this.comboMult>=1.5?.25:0;this.tornado.update(e,i.x,i.z,i.R,i.H,i.vx,i.vz,this.odActive>0,i.pullR,this.started,r,a);for(const c of this.minis)c.vis.group.visible&&c.vis.update(e,c.x,c.z,c.R,c.H,c.vx,c.vz,this.odActive>0);(n||!this.started)&&(this.world.updateTraffic(n?e:e*.5),this._updateProps(n?e:0));const o=this.renderer.getDrawingBufferSize(this._v2||(this._v2=new gt)).y/(2*Math.tan(this.camera.fov*Math.PI/360));this.sparks.update(e,o),this.dust.update(e,o),this.waves.update(e),this.trails.update(e),this.rubble.update(e),this.chunks.update(e,i.x,i.z,i.R),this.orbs.update(e,i.x,i.H*.3,i.z),this._updateAtmosphere(e),this.world.flush(),this.started&&this._updateCamera(t),this._updateSun(),this.sky.position.copy(this.camera.position),this.sfx.setWind(i.size,Math.min(1,Math.hypot(i.vx,i.vz)/(this.moveSpeed||1)),n&&this.started,this.odActive>0||this.dashActive>0,this.orbiting.length),document.body.classList.toggle("od-glow",n&&this.odActive>0),document.body.classList.toggle("dash-glow",n&&this.dashActive>0),this.ui.update(t),this._updateLocks(),this.renderer.render(this.scene,this.camera),this._adaptive(t)}_updateAtmosphere(t){const e=tn[this.tier],n=Math.min(1,t*1.4);this._skyTop.lerp(this._tCol.setHex(e.sky[0]),n),this._skyMid.lerp(this._tCol.setHex(e.sky[1]),n),this._skyBot.lerp(this._tCol.setHex(e.sky[2]),n),this.scene.fog.color.copy(this._skyBot),this.running&&(this.tier>=3||this.odActive>0)&&(this.lightningT-=t,this.lightningT<=0&&(this.lightningT=(this.odActive>0?2.6:6.5)+Math.random()*6,this.lightningFlash=.72,this.tornado.strikeLightning(this.odActive>0?16771205:14414079),this.sfx.thunderRoll(.35))),this.lightningFlash=Math.max(0,this.lightningFlash-t*3),this.sun.intensity+=(e.sunI+this.lightningFlash*1.5-this.sun.intensity)*Math.min(1,t*6),this.hemi.intensity+=(e.ambI+this.lightningFlash*.55-this.hemi.intensity)*Math.min(1,t*6),this.world.updateScenery(t,e.storm,this.player,this.player.pullR*2.6+8)}_adaptive(t){if(this.state.settings.quality==="auto"&&(this.fpsAcc+=t,this.fpsN++,this.fpsAcc>=3)){const e=this.fpsN/this.fpsAcc;this.fpsAcc=0,this.fpsN=0,e<45&&this.prLevel<3&&(this.prLevel++,this.renderer.setPixelRatio(Math.max(.75,this.basePR*(1-this.prLevel*.18))),this.resize())}}_updateMenuCamera(t){this.menuAngle+=t*.07;const e=we.x,n=we.z;this.camera.position.set(e+Math.sin(this.menuAngle)*56,33,n+Math.cos(this.menuAngle)*56),this.camTarget.set(e,2,n),this.camera.lookAt(this.camTarget);const i=this.player;i.vx=Math.cos(this.time*.6)*1.5,i.vz=Math.sin(this.time*.8)*1.5,i.x=we.x+Math.sin(this.time*.6)*2.5,i.z=we.z+Math.sin(this.time*.4)*2.5}_updateCamera(t){const e=this.player,n=innerHeight>innerWidth;let i=(11+e.R*10.6)*this.zoomMul;n&&(i*=1.32),this.odActive>0&&(i*=1.08),this._camD=this._camD===void 0?i:this._camD+(i-this._camD)*Math.min(1,t*1.8),i=this._camD;const r=e.x+e.vx*.25,a=e.z+e.vz*.25,o=Math.min(1,t*3.6);this.camTarget.x+=(r-this.camTarget.x)*o,this.camTarget.y+=(e.R*.85-this.camTarget.y)*o,this.camTarget.z+=(a-this.camTarget.z)*o;const c=this._v3.set(this.camTarget.x,this.camTarget.y+i*.66,this.camTarget.z+i*.84);if(this.camera.position.lerp(c,Math.min(1,t*3)),this.shake>0){this.shake=Math.max(0,this.shake-t*2.1);const u=this.shake*(1+e.R*.14);this.camera.position.x+=(Math.random()-.5)*u,this.camera.position.y+=(Math.random()-.5)*u}this.camera.lookAt(this.camTarget);const l=Math.max(-1,Math.min(1,e.vx/(this.moveSpeed||1)));this.camBank+=(-l*.022-this.camBank)*Math.min(1,t*4),this.camera.rotation.z+=this.camBank;const h=50+(this.dashActive>0?7.5:0)+(this.odActive>0?4:0)+(this.comboMult>=3?2:0);Math.abs(this.camera.fov-h)>.06&&(this.camera.fov+=(h-this.camera.fov)*Math.min(1,t*5),this.camera.updateProjectionMatrix()),this.scene.fog.near=i*2+60,this.scene.fog.far=i*5+380}_updateSun(){const t=this.camTarget,e=Math.max(24,(this._camD||28)*.92);this.sun.position.set(t.x+70,t.y+120,t.z+45),this.sun.target.position.set(t.x,0,t.z);const n=this.sun.shadow.camera;Math.abs(n.right-e)>1&&(n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.updateProjectionMatrix())}_updateGameplay(t){const e=this.state,n=this.player;if(e.playTime+=t,e.cash2x>0&&(e.cash2x=Math.max(0,e.cash2x-t)),this.dashCd>0&&(this.dashCd=Math.max(0,this.dashCd-t)),this.dashActive>0&&(this.dashActive=Math.max(0,this.dashActive-t)),this.odActive>0){if(this.odActive-=t,Math.random()<.55){const g=Math.random()*6.28,M=n.R*(.8+Math.random()*1.5);this.sparks.emit(n.x+Math.cos(g)*M,Math.random()*n.H*.6,n.z+Math.sin(g)*M,0,4+Math.random()*6,0,.6+n.R*.15,1,.8,.25,1.1,0)}this.odActive<=0&&(this.odActive=0,this.ui.toast("Overdrive ended"))}else e.odCd>0&&(e.odCd=Math.max(0,e.odCd-t));this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.comboCount=0,this.comboMult=1));const{ix:i,iz:r,mag:a}=this._readInput(),o=this.moveSpeed,c=this.dashActive>0?this.dashDir.x*o:i*a*o,l=this.dashActive>0?this.dashDir.z*o:r*a*o,h=Math.min(1,t*(this.dashActive>0?14:6.5));n.vx+=(c-n.vx)*h,n.vz+=(l-n.vz)*h,n.x+=n.vx*t,n.z+=n.vz*t;const u=Gt-3;n.x<-u&&(n.x=-u,n.vx=0),n.x>u&&(n.x=u,n.vx=0),n.z<-u&&(n.z=-u,n.vz=0),n.z>u&&(n.z=u,n.vz=0);const f=Math.hypot(n.vx,n.vz)*t;if(this._moved||(this._moveDist=(this._moveDist||0)+f,this._moveDist>10&&(this._moved=!0,this.hintDone("move"))),this.world.isWater(n.x,n.z))this.waterT-=t,this.waterT<=0&&(this.waterT=.08,this.sparks.burst(n.x,.35,n.z,7,5+n.R,.75+n.R*.25,Tg,.72,-9,n.R*1.4),this.waves.spawn(n.x,n.z,n.R*3+2.5,11069695,.55),this.sfx.splash());else if(this.trailDist+=f,this.trailDist>Math.max(1.2,n.R*1.15)&&(this.trailDist=0,this.trails.drop(n.x,n.z,n.R)),Math.random()<.28+Math.hypot(n.vx,n.vz)*.025){const g=Math.random()*6.28,M=n.R*(.9+Math.random()*.8),m=this._currentColors().dust;this.dust.emit(n.x+Math.cos(g)*M,.3,n.z+Math.sin(g)*M,-Math.sin(g)*3,.5+Math.random(),Math.cos(g)*3,1.1+n.R*.8,(m>>16&255)/255,(m>>8&255)/255,(m&255)/255,1,.4)}this._updateMinis(t),this.lockIdx.fill(-1),this.lockD.fill(1e9),this._suck(n);for(const g of this.minis)g.vis.group.visible&&this._suck(g);if(this._updateGold(t),this._updateConvoy(t),Math.random()<.28){const g=this.world.typeIdx.fountain;this.world.query(n.x,n.z,55,M=>{this.world.type[M]===g&&this.world.state[M]===ve&&Math.random()<.35&&this.sparks.emit(this.world.px[M]+(Math.random()-.5)*.6,3.25,this.world.pz[M]+(Math.random()-.5)*.6,(Math.random()-.5)*1.4,2.2+Math.random()*1.6,(Math.random()-.5)*1.4,.45,.72,.94,1,.65,-7)})}for(const g of Sr)this.baseSize>=g.size&&!this.shownUnlocks.has(g.size)&&(this.shownUnlocks.add(g.size),this.ui.toast(`<b>NEW TARGET:</b> ${g.name}`,"ach"));for(const g of Qi)this.baseSize>=g.minSize&&!this.announcedZones.has(g.zone)&&(this.announcedZones.add(g.zone),this.ui.toast(`<b>${g.label}</b>`,"ach"));const d=this.tier;if(d>e.runTier&&this._evolve(d),e.coreSkills.autoBuy>0&&e.autoBuyOn&&(this.autoT+=t,this.autoT>=1.2&&(this.autoT=0,this._runAutoBuy())),this.earnT+=t,this.earnT>=1){const g=this.earnWindow/this.earnT;e.incomeRate=e.incomeRate*.8+g*.2,this.earnWindow=0,this.earnT=0}this.saveT+=t,this.saveT>5&&(this.saveT=0,xe(e)),this.achT+=t,this.achT>.8&&(this.achT=0,Tc(e),this._checkResearch(),this._checkAchievements(),this._checkQuest(),this._updateHints())}_runAutoBuy(){const t=this.state,e=["size","suction","speed","shred","energy","density"];let n=null,i=1/0;for(const r of e){const a=Wo[r],o=t.lvls[r];if(o>=a.max)continue;const c=ds(a,o,t.cash,1);c.affordable&&c.cost<i&&(i=c.cost,n=r)}n&&this.buyUpgrade(n,1,!0)}triggerDash(){if(!this.running||this.dashCd>0)return;this.dashCd=this.dashCooldownMax,this.dashActive=gh,this.comboTimer>0&&(this.comboTimer=Math.max(this.comboTimer,this.comboWindow)),this._dailyEvent("dash",1);const t=this.player;this.sfx.dash(),this.tornado.triggerPulse(.36),this.shake=Math.max(this.shake,.45),this.waves.spawn(t.x,t.z,t.pullR*1.9+5,6022143,.55),this.sparks.burst(t.x,t.H*.2,t.z,36,10+t.R,.7+t.R*.12,Js,.65,-2,t.R*1.2)}_suck(t){this._src=t,this.world.query(t.x,t.z,t.pullR*1.6+9,this._qcb)}_suckTest(t){const e=this.world,n=this._src;if(e.state[t]!==ve)return;const i=e.px[t]-n.x,r=e.pz[t]-n.z,a=i*i+r*r,o=e.isConvoy[t]?"truck":e.typeNames[e.type[t]],c=n.pullR+En[o]*e.scl[t],l=c*1.45+2;if(a>l*l)return;const h=e.defs[e.type[t]];if((e.isConvoy[t]?1:this.propReqSize(h))<=n.size+1e-6)a<=c*c&&(n.isPlayer&&(h.minSize>=12||h.landmark)&&!e.isConvoy[t]?this._beginStrain(t,n):this._uproot(t,n,Math.sqrt(a),i,r));else if(n.isPlayer){e.wob[t]<=0&&this.wobbling.push(t),e.wob[t]=.25;for(let f=0;f<3;f++)if(a<this.lockD[f]){for(let d=2;d>f;d--)this.lockD[d]=this.lockD[d-1],this.lockIdx[d]=this.lockIdx[d-1];this.lockD[f]=a,this.lockIdx[f]=t;break}}}_beginStrain(t,e){const n=this.world,i=n.defs[n.type[t]];n.state[t]=eg,n.owner[t]=e.id,n.life[t]=0,n.dur[t]=i.landmark?.36:.22,this.straining.push(t),i.landmark||i.minSize>=24?this.sfx.steelGroan():this.sfx.crunch("metal",.9);const r=En[n.typeNames[n.type[t]]];this.dust.burst(n.px[t],.5,n.pz[t],10,3+r,1.5+r,[[.85,.78,.65],[.7,.65,.58]],.75,.3,r*1.1),this.shake=Math.max(this.shake,i.landmark?.55:.28)}_uproot(t,e,n,i,r){const a=this.world,o=a.defs[a.type[t]],c=a.isConvoy[t]?"truck":a.typeNames[a.type[t]];a.state[t]=ac,a.owner[t]=e.id,a.life[t]=0,a.oAng[t]=Math.atan2(r,i),a.oR[t]=n,a.oH[t]=0,a.dur[t]=(.8+.18*Math.log2(1+o.minSize))/this.shredMult,a.spin[t*3]=(Math.random()-.5)*8,a.spin[t*3+1]=(Math.random()-.5)*6,a.spin[t*3+2]=(Math.random()-.5)*8,a.wob[t]>0&&(a.wob[t]=0),this.orbiting.push(t);const l=Math.min(1,o.minSize/12),h=En[c];o.shatter&&this.rubble.stamp(a.px[t],a.pz[t],h,this.respawnTime(o)),(e.isPlayer||Math.random()<.3)&&(this.sfx.crunch(o.mat==="gold"||o.mat==="glass"?"metal":o.mat,l),this.sfx.whoosh(1+Math.random()*.3-l*.4)),this.dust.burst(a.px[t],.4,a.pz[t],3+Math.floor(l*6),2+h,1.2+h*1.1,[[.85,.75,.58],[.75,.66,.5]],.85,.5,h),(o.minSize>=12||a.isConvoy[t]||o.landmark)&&e.isPlayer&&(this.shake=Math.max(this.shake,.4+l*.45)),o.explosive&&e.isPlayer&&this._triggerBlast(a.px[t],a.pz[t],h+e.R*.9,e)}_triggerBlast(t,e,n,i){const r=this.world,a=n*2.2+5.5;this.state.blasts++,this._dailyEvent("blast",1),this.sfx.blast(),this.shake=Math.max(this.shake,.65),this.waves.spawn(t,e,a,16741176,.65),this.sparks.burst(t,1.2,e,36,10+n,1+n*.15,wg,.85,-4,n),this.ui.popup(t,2.2,e,"CHAIN BLAST!","gold");let o=0;r.query(t,e,a,c=>{if(o>=14||r.state[c]!==ve)return;const l=r.px[c]-t,h=r.pz[c]-e;if(l*l+h*h>a*a)return;const u=r.defs[r.type[c]];u.landmark||u.minSize>i.size*1.18||(o++,this._uproot(c,i,Math.hypot(r.px[c]-i.x,r.pz[c]-i.z),r.px[c]-i.x,r.pz[c]-i.z))})}_bumpCombo(){this.comboCount++,this.comboTimer=this.comboWindow;const t=this.comboCount,e=this.comboMult,n=3+this.state.research.rCombo*.4;let i=t>=140?5:t>=100?4:t>=65?3:t>=40?2.5:t>=22?2:t>=12?1.5:t>=5?1.25:1;this.comboMult=Math.min(n,i),this.comboMult>e&&this.comboMult>=1.5&&(this.sfx.comboMilestone(this.comboMult),this.tornado.triggerPulse(.22)),this._dailyEvent("combo",this.comboMult,!0),this.comboMult>this.state.bestCombo&&(this.state.bestCombo=this.comboMult)}_shred(t,e,n,i,r){const a=this.world,o=this.state,c=a.typeNames[a.type[t]],l=a.defs[a.type[t]],h=!!a.isConvoy[t],u=c==="gold"||h;if(a.state[t]=oi,a.hide(t),r.isPlayer&&this._bumpCombo(),!a.isDynamic[t]){const v=or(a.px[t],a.pz[t]);if(this.zoneCleared[v]++,!this.zoneMastered.has(v)&&this.zonePct(v)>=50){this.zoneMastered.add(v);const x=yc[v];this.runBuffs[x.bonus]+=x.val,this.ui.toast(`<b>${x.name} 50% Cleared!</b> ${x.txt}`,"ach")}}let f;const d=1+.35*o.coreSkills.goldLuck;if(u?(f=Math.max(12*this.baseSize*this.baseSize*this.cashMult*.35,o.incomeRate*14,45)*d*(h?2.4:1),o.golds++,this._questEvent("gold",1),this._dailyEvent("gold",1),this.addMasteryXp(h?45:18)):l.landmark?(f=l.value*this.cashMult*d,o.landmarksCleared++,this._questEvent("lm",1),this._dailyEvent("lm",1),this.addMasteryXp(120),this.landmarksDoneRun.has(c)||(this.landmarksDoneRun.add(c),l.bonus==="speed"?this.runBuffs.speed+=.1:l.bonus==="suction"?this.runBuffs.suction+=.15:l.bonus==="shred"?this.runBuffs.shred+=.2:l.bonus==="cash"&&(this.runBuffs.cash+=.35)),this.hitStop=.065,this.shake=1.5,this.tornado.strikeLightning(16768875),this.sfx.boom(),this.waves.spawn(e,i,r.R*7+16,16767035,1.1),this.ui.banner(l.name.toUpperCase(),"LANDMARK SHATTERED!"),this.ui.toast(`<b>${l.name} Destroyed!</b> +$${le(f)} · ${l.bonusTxt}`,"ach"),a.timer[t]=this.respawnTime(l),this.dead.push(t)):(f=l.value*a.valueMul[t]*this.cashMult,a.timer[t]=this.respawnTime(l),this.dead.push(t)),(c==="car"||c==="truck")&&(this._questEvent("veh",1),this._dailyEvent("veh",1)),c==="skyscraper"&&(o.skyscrapers++,r.isPlayer&&(this.hitStop=Math.max(this.hitStop,.045))),o.absorbed++,this._questEvent("absorb",1),this._dailyEvent("absorb",1),!u&&!l.landmark&&this.addMasteryXp(l.minSize>=20?12:l.minSize>=6?4:1),this.earn(f),l.shatter){const v=_c[l.mat]||_c.metal,x=l.landmark?18:l.minSize>=30?12:7;this.chunks.shatter(e,n,i,x,1.5+En[c]*.6,8+r.R*.6,v,Math.min(2.6,.55+En[c]*.24)),l.mat==="glass"&&this.sfx.glassShatter()}const g=u||l.landmark?32:Math.min(20,5+Math.floor(Math.log2(1+l.minSize)*3)),M=.5+r.R*.12+(u||l.landmark?.6:0);if(this.sparks.burst(e,n,i,g,6+r.R*.8,M,u||l.landmark?xc:Js,.72,-5,.3+En[c]*.3),u||l.landmark||l.minSize>=2||Math.random()<.35){const v=u||l.landmark?8:l.minSize>=10?5:2;this.orbs.burst(e,n,i,v,.6+En[c]*.4,.45+r.R*.14,u||l.landmark)}const m=.96+(this.comboMult-1)*.22;r.isPlayer||u||l.landmark?(this.ui.popup(e,n+.5,i,"+$"+le(f),u||l.landmark?"gold":l.minSize>=12?"big":""),this.sfx.coin(u||l.landmark,m),h?(this.waves.spawn(e,i,r.R*5+8,16767035,.8),this.ui.toast(`<b>Golden Convoy Truck!</b> +$${le(f)}`,"ach")):u&&this.ui.toast(`<b>Golden Crate!</b> +$${le(f)}`,"ach")):Math.random()<.3&&this.ui.popup(e,n+.5,i,"+$"+le(f),""),this.sfx.spark();const p=document.querySelector(".coin");p&&!p.classList.contains("pulse")&&(p.classList.add("pulse"),setTimeout(()=>p.classList.remove("pulse"),260))}earn(t){const e=this.state;e.cash+=t,e.totalEarned+=t,e.runEarned+=t,this.earnWindow+=t}_updateProps(t){const e=this.world,n=this.player,i=this.time;for(let r=this.straining.length-1;r>=0;r--){const a=this.straining[r];e.life[a]+=t;const o=.08+e.life[a]/e.dur[a]*.14;if(e.setPose(a,e.px[a],e.life[a]*1.5,e.pz[a],Math.sin(i*55+a)*o,e.rot[a],Math.cos(i*50+a)*o,e.scl[a],e.sy[a]),e.life[a]>=e.dur[a]){this.straining[r]=this.straining[this.straining.length-1],this.straining.pop();const c=e.owner[a]===0?n:this.minis[e.owner[a]-1]||n,l=e.px[a]-c.x,h=e.pz[a]-c.z;this._uproot(a,c,Math.hypot(l,h),l,h)}}for(let r=this.orbiting.length-1;r>=0;r--){const a=this.orbiting[r],o=e.owner[a]===0?n:this.minis[e.owner[a]-1]||n;e.life[a]+=t;const c=Math.min(1,e.life[a]/e.dur[a]),l=o.R*(.75+1.3*c);e.oR[a]+=(l-e.oR[a])*Math.min(1,t*(3.5+this.state.lvls.suction*.15)),e.oAng[a]+=t*(3.2+6.5*c)/Math.sqrt(Math.max(1,o.R*.45)),e.oH[a]=o.H*.55*(c*c*.55+c*.45);const h=o.x+Math.cos(e.oAng[a])*e.oR[a],u=o.z+Math.sin(e.oAng[a])*e.oR[a],f=e.scl[a]*(c<.72?1:1-(c-.72)/.28*.85),d=c<.2?1+Math.sin(c/.2*Math.PI)*.28:1,g=e.life[a];e.setPose(a,h,e.oH[a],u,e.spin[a*3]*g,e.rot[a]+e.spin[a*3+1]*g,e.spin[a*3+2]*g,f,e.sy[a]*d),c>=1&&(this.orbiting[r]=this.orbiting[this.orbiting.length-1],this.orbiting.pop(),this._shred(a,h,e.oH[a],u,o))}for(let r=this.dead.length-1;r>=0;r--){const a=this.dead[r];if(e.timer[a]-=t,e.timer[a]>0)continue;const o=e.px[a]-n.x,c=e.pz[a]-n.z,l=n.pullR+En[e.typeNames[e.type[a]]]+3;if(o*o+c*c<l*l){e.timer[a]=1.5;continue}this.dead[r]=this.dead[this.dead.length-1],this.dead.pop(),e.state[a]=oc,e.life[a]=0,this.spawning.push(a)}for(let r=this.spawning.length-1;r>=0;r--){const a=this.spawning[r];e.life[a]+=t;const o=Math.min(1,e.life[a]/.45),c=o<1?Math.sin(o*Math.PI*.5)*(1+Math.sin(o*Math.PI)*.25):1;e.restPose(a,c),o>=1&&(e.state[a]=ve,this.spawning[r]=this.spawning[this.spawning.length-1],this.spawning.pop())}for(let r=this.wobbling.length-1;r>=0;r--){const a=this.wobbling[r];if(e.wob[a]-=t,e.state[a]!==ve||e.wob[a]<=0){e.wob[a]=0,e.state[a]===ve&&e.restPose(a),this.wobbling[r]=this.wobbling[this.wobbling.length-1],this.wobbling.pop();continue}const o=.09/(1+En[e.typeNames[e.type[a]]]*.25);e.setPose(a,e.px[a],0,e.pz[a],Math.sin(i*38+a)*o,e.rot[a]+Math.sin(i*21+a)*o*.5,Math.cos(i*33+a)*o,e.scl[a],e.sy[a])}}_updateGold(t){const e=this.world,n=this.player,i=this.state.lvls.density;let r=0;for(const o of e.goldIdx)if(e.state[o]===ve){if(r++,e.timer[o]-=t,e.timer[o]<=0){e.state[o]=oi,e.hide(o);continue}const c=.28+Math.sin(this.time*3+o)*.2,l=1.4+Math.max(0,this.baseSize-4)*.08;e.setPose(o,e.px[o],c,e.pz[o],0,this.time*2+o,0,l,1),Math.random()<.16&&this.sparks.emit(e.px[o]+(Math.random()-.5)*l,c+Math.random()*l,e.pz[o]+(Math.random()-.5)*l,0,1.5,0,.65,1,.85,.3,.8,0)}else(e.state[o]===oc||e.state[o]===ac)&&r++;this.goldT-=t;const a=2+Math.floor(i/3);if(this.goldT<=0){if(this.goldT=(15+Math.random()*9)/(1+.15*i),r>=a||Math.random()>.6+i*.03)return;const o=e.goldIdx.find(u=>e.state[u]===oi);if(o===void 0)return;const c=Math.random()*Math.PI*2,l=n.R*3+12+Math.random()*(24+n.R*2),h=this.state.map==="harbor"?165:Gt-5;e.px[o]=Math.max(-Gt+8,Math.min(h,n.x+Math.cos(c)*l)),e.pz[o]=Math.max(-Gt+8,Math.min(h,n.z+Math.sin(c)*l)),e.scl[o]=1.4+Math.max(0,this.baseSize-4)*.08,e.state[o]=ve,e.timer[o]=45,this.waves.spawn(e.px[o],e.pz[o],4+n.R,16767053,.8)}}_updateConvoy(t){const e=this.world,n=this.player;if(this.convoy){let d=0;const g=this.convoy,M=this.state.map==="harbor"?172:Gt+10;for(const m of e.convoyIdx)e.state[m]===ve&&(d++,g.vertical?e.pz[m]+=g.dir*g.speed*t:e.px[m]+=g.dir*g.speed*t,e.restPose(m),Math.random()<.25&&this.sparks.emit(e.px[m],2.2,e.pz[m],0,2.2,0,.8,1,.88,.3,.7,0),(e.px[m]>M||e.pz[m]>M||e.px[m]<-Gt-10||e.pz[m]<-Gt-10)&&(e.state[m]=oi,e.hide(m)));d===0&&(this.convoy=null);return}if(this.baseSize<2.5||(this.convoyT-=t,this.convoyT>0))return;this.convoyT=Math.max(36,70-this.state.coreSkills.goldLuck*7);const i=Math.random()<.5,r=i?n.x:n.z,a=this.state.map==="harbor"?144:Gt-We,o=Math.round((r+Gt)/We)*We-Gt,c=Math.max(-Gt+We,Math.min(a,o)),l=Math.random()<.5?1:-1,h=(i?n.z:n.x)-l*(65+n.R*3),u=11.5,f=i?l>0?-Math.PI/2:Math.PI/2:l>0?0:Math.PI;this.convoy={vertical:i,dir:l,speed:u},e.convoyIdx.forEach((d,g)=>{const M=Math.max(-Gt+6,Math.min(a,h-l*g*11));e.px[d]=i?c+l*2:M,e.pz[d]=i?M:c+l*2,e.rot[d]=f,e.scl[d]=1.1,e.sy[d]=1.1,e.state[d]=ve,e.restPose(d)}),this.sfx.convoyHorn(),this.ui.toast("<b>Golden Convoy Incoming!</b> Follow the golden arrow!","ach")}getGuidanceTarget(){const t=this.world,e=this.player;let n=null,i=1e9;for(const a of t.convoyIdx){if(t.state[a]!==ve)continue;const o=Math.hypot(t.px[a]-e.x,t.pz[a]-e.z);o<i&&(i=o,n={x:t.px[a],z:t.pz[a],label:"CONVOY",color:"#ffd83b"})}if(n)return n;for(const a of t.landmarks){if(t.state[a]!==ve)continue;if(t.defs[t.type[a]].minSize<=e.size+1e-6){const c=Math.hypot(t.px[a]-e.x,t.pz[a]-e.z);c<i&&(i=c,n={x:t.px[a],z:t.pz[a],label:"LANDMARK",color:"#ff7a45"})}}if(n)return n;for(const a of t.goldIdx){if(t.state[a]!==ve)continue;const o=Math.hypot(t.px[a]-e.x,t.pz[a]-e.z);o<i&&o>e.pullR+6&&(i=o,n={x:t.px[a],z:t.pz[a],label:"GOLD",color:"#ffd83b"})}if(n)return n;const r=Math.hypot(e.x,e.z);for(let a=Qi.length-1;a>=0;a--){const o=Qi[a];if(this.baseSize>=o.minSize&&r<o.r-35){const c=Math.atan2(e.z||1,e.x||1);return{x:Math.cos(c)*o.r,z:Math.sin(c)*o.r,label:o.zone.toUpperCase(),color:"#4cc3ff"}}}return null}_updateMinis(t){const e=this.state.lvls.minis,n=this.player;for(;this.minis.length<e;){const r={id:this.minis.length+1,isPlayer:!1,x:n.x+(Math.random()-.5)*6,z:n.z+(Math.random()-.5)*6,vx:0,vz:0,size:1,R:1,H:4,pullR:1,tx:n.x,tz:n.z,rt:0,vis:new fc(this.scene,{mini:!0})};this.minis.push(r),this._applyTornadoAppearance(),this.waves.spawn(r.x,r.z,6,10479871,.7)}for(let i=0;i<this.minis.length;i++){const r=this.minis[i],a=i<e;if(r.vis.setVisible(a),!a)continue;r.size=Math.max(1,n.size*.52),r.R=Ho(r.size)*.85,r.H=r.R*4.5+3,r.pullR=r.R*1.9+.4;const o=22+n.R*5;if(r.rt-=t,r.rt<=0){r.rt=.5+Math.random()*.3;let m=-1,p=1e9;const v=this.world;if(v.query(r.x,r.z,16+r.R*4,x=>{if(v.state[x]!==ve||v.defs[v.type[x]].minSize>r.size||v.isLandmark[x])return;const _=v.px[x]-r.x,A=v.pz[x]-r.z,S=_*_+A*A,T=v.px[x]-n.x,C=v.pz[x]-n.z;T*T+C*C>o*o||S<p&&(p=S,m=x)}),m>=0)r.tx=v.px[m],r.tz=v.pz[m];else{const x=Math.random()*6.28,_=n.R*2+6+Math.random()*o*.6;r.tx=n.x+Math.cos(x)*_,r.tz=n.z+Math.sin(x)*_}}const c=r.x-n.x,l=r.z-n.z;c*c+l*l>o*o&&(r.tx=n.x,r.tz=n.z);const h=r.tx-r.x,u=r.tz-r.z,f=Math.hypot(h,u)||1,d=this.moveSpeed*.95,g=Math.min(1,t*4),M=Math.min(1,f/3);r.vx+=(h/f*d*M-r.vx)*g,r.vz+=(u/f*d*M-r.vz)*g,r.x+=r.vx*t,r.z+=r.vz*t}}_updateLocks(){const t=this.world,e=[];let n=!1;for(let i=0;i<3;i++){const r=this.lockIdx[i];if(!this.running||r<0||t.state[r]!==ve){this.ui.setLock(i,null);continue}const a=t.typeNames[t.type[r]],o=this.project(t.px[r],Eg[a]*t.sy[r]*t.scl[r]+.45,t.pz[r]);if(!o){this.ui.setLock(i,null);continue}const c=o.x*innerWidth,l=o.y*innerHeight;if(e.some(f=>Math.abs(f.x-c)<76&&Math.abs(f.y-l)<34)){this.ui.setLock(i,null);continue}e.push({x:c,y:l});const h=t.defs[t.type[r]],u=this.propReqSize(h);this.ui.setLock(i,o.x,o.y,h.landmark?`${h.name} · ${u}m`:`${u}m`),n=!0}n&&!this.state.hints.lock&&this.state.settings.hints&&!this._lockHintShown&&(this._lockHintShown=!0,this._tempHint("Too heavy! Upgrade <b>Funnel Size</b> to lift it.",4.5,"lock"))}project(t,e,n){const i=this._pv||(this._pv=new P);return i.set(t,e,n).project(this.camera),i.z>1||i.z<-1?null:{x:(i.x+1)/2,y:(1-i.y)/2}}currentQuest(){const t=this.state.questIdx;if(t<ca.length)return ca[t];const e=t-ca.length,n=e%5,i=Math.max(5e4,this.state.incomeRate*35,150*this.baseSize*this.baseSize);if(n===0){const r=120+e*40;return{kind:"absorb",target:r,label:`Absorb ${r} objects`,reward:i}}if(n===1){const r=15+Math.min(40,e*3);return{kind:"veh",target:r,label:`Absorb ${r} Cars or Trucks`,reward:i*1.4}}return n===2?{kind:"gold",target:2,label:"Catch 2 Golden Crates/Trucks",reward:i*1.6}:n===3?{kind:"lm",target:1,label:"Destroy a Hero Landmark",reward:i*1.8}:{kind:"od",target:1,label:"Trigger Supercell Overdrive",reward:i*1.5}}_questEvent(t,e){const n=this.currentQuest();n.kind===t&&(this.state.questProg+=e,this.state.questProg>=n.target&&this._completeQuest(n))}_checkQuest(){const t=this.currentQuest();t.kind==="size"&&this.baseSize>=t.target?this._completeQuest(t):t.kind==="tier"&&this.tier>=t.target?this._completeQuest(t):t.kind==="combo"&&this.comboMult>=t.target&&this._completeQuest(t)}_completeQuest(t){const e=this.state;e.questIdx++,e.questProg=0;const n=Math.floor(t.reward*(1+li*e.coresTotal));this.earn(n),this.earnWindow-=n,this.addMasteryXp(40),this.sfx.coin(!0,1.3),this.ui.toast(`<b>Quest Complete!</b> ${t.label} · +$${le(n)}`,"ach"),xe(e)}addMasteryXp(t){const e=this.state;for(e.masteryXp+=t;e.masteryXp>=pa(e.masteryLvl);)e.masteryXp-=pa(e.masteryLvl),e.masteryLvl++,this.sfx.buy(),this.ui.toast(`<b>Mastery Rank ${e.masteryLvl}!</b> Permanent +${e.masteryLvl*5}% Cash & +${e.masteryLvl*2}% Speed`,"ach")}_dailyEvent(t,e,n=!1){const i=this.state.dailyMissions;if(!(!i||!i.items))for(const r of i.items){if(r.kind!==t||r.claimed)continue;const a=r.prog;r.prog=n?Math.max(r.prog,e):Math.min(r.target,r.prog+e),a<r.target&&r.prog>=r.target&&(this.ui.toast(`<b>Daily Mission Ready!</b> ${r.label} (+${r.cores} Core)`,"ach"),this.sfx.coin(!0,1.25))}}claimDailyMission(t){const e=this.state,n=e.dailyMissions.items[t];if(!n||n.claimed||n.prog<n.target)return;n.claimed=!0,e.cores+=n.cores,e.coresTotal+=n.cores;const i=Math.floor(this.dailyBase()*.6);this.earn(i),this.earnWindow-=i,this.addMasteryXp(65),this.sfx.coin(!0,1.35),this.ui.toast(`<b>+${n.cores} Storm Core${n.cores>1?"s":""}</b> & +$${le(i)}!`,"ach"),xe(e)}claimDailyChest(){const t=this.state,e=t.dailyMissions;e.chestClaimed||!e.items.every(n=>n.claimed)||(e.chestClaimed=!0,t.cores+=3,t.coresTotal+=3,t.cash2x=Math.min(1800,t.cash2x+600),this.addMasteryXp(150),this.sfx.boom(),this.ui.toast("<b>Daily Storm Chest!</b> +3 Storm Cores & 10m 2x Cash!","ach"),xe(t))}startResearch(t){const e=this.state,n=ga[t];if(!n||e.activeResearch)return;const i=e.research[t];if(i>=n.max)return;const r=fa(n,i);if(e.cash<r){this.sfx.deny();return}e.cash-=r;const a=Mc(n,i);e.activeResearch={id:t,endsAt:Date.now()+a*1e3,dur:a},this.sfx.buy(),this.ui.toast(`<b>Research Started:</b> ${n.name} Lv ${i+1} (works offline!)`),xe(e)}_checkResearch(){const t=this.state,e=t.activeResearch;if(!e||Date.now()<e.endsAt)return;const n=ga[e.id];t.activeResearch=null,n&&(t.research[e.id]=Math.min(n.max,(t.research[e.id]||0)+1),t.researchDone++,this.addMasteryXp(110),this.sfx.coin(!0,1.4),this.ui.toast(`<b>Research Complete!</b> ${n.name} Lv ${t.research[e.id]} (${n.fx(t.research[e.id])})`,"ach"),xe(t))}async speedUpResearchAd(){const t=this.state;if(this._adBusy||!t.activeResearch)return;this._adBusy=!0;const e=await Qe.requestAd();this._adBusy=!1,e&&t.activeResearch?(t.activeResearch.endsAt-=1800*1e3,this.ui.toast("<b>Research Boosted!</b> -30 minutes remaining!","ach"),this._checkResearch(),xe(t)):e||this.ui.toast("Ad not available right now - try again soon!")}switchMap(t){const e=si.find(i=>i.id===t);if(!e||!e.unlocked(this.state)||this.state.map===t)return;this.state.map=t,this.orbiting.length=0,this.straining.length=0,this.dead.length=0,this.spawning.length=0,this.wobbling.length=0,this.convoy=null,this.zoneCleared={park:0,suburb:0,industrial:0,downtown:0},this.zoneMastered.clear(),this.landmarksDoneRun.clear(),this.runBuffs={speed:0,suction:0,shred:0,cash:0},this.trails.clear(),this.rubble.clear(),this.chunks.clear(),this.orbs.clear(),this.world.dispose(),this.world=new hc(this.scene,this.maxAniso,t);const n=this.player;n.x=we.x,n.z=we.z,n.vx=n.vz=0,this.camTarget.set(n.x,1,n.z),this.ui.banner(e.name.toUpperCase(),"MAP LOADED"),this.sfx.boom(),xe(this.state)}_currentColors(){const t=tn[this.tier],e=lr.find(n=>n.id===this.state.skin);return e&&e.id!=="classic"&&e.unlocked(this.state)?{a:e.a,b:e.b,dust:e.dust,accent:e.swatch[1]}:{a:t.a,b:t.b,dust:t.dust,accent:t.accent}}_applyTornadoAppearance(){const t=this._currentColors(),e=parseInt(t.accent.slice(1),16);this.tornado.setColors(t.a,t.b,t.dust,e);for(const n of this.minis)n.vis.setColors(t.a,t.b,t.dust,e)}setSkin(t){const e=lr.find(n=>n.id===t);!e||!e.unlocked(this.state)||(this.state.skin=t,this._applyTornadoAppearance(),this.sfx.buy(),this.ui.toast(`Skin equipped: <b>${e.name}</b>`),xe(this.state))}_evolve(t){const e=this.state,n=this.player;e.runTier=t;const i=t>e.bestTier;e.bestTier=Math.max(e.bestTier,t),this._applyTornadoAppearance(),this.ui.banner(tn[t].name,"TIER EVOLUTION"),this.sfx.boom(),this.tornado.triggerPulse(.65),this.tornado.strikeLightning(16777215),this.shake=1.4,this.lightningFlash=1,this.waves.spawn(n.x,n.z,n.R*9+10,16777215,1.2),this.waves.spawn(n.x,n.z,n.R*6+6,parseInt(tn[t].accent.slice(1),16),.9),this.sparks.burst(n.x,n.H*.4,n.z,110,14+n.R*1.5,1+n.R*.2,Js,1.4,-4,n.R*2),i&&t===5?this.ui.toast("<b>Harbor & Container Port</b> Map Unlocked!","ach"):i&&t===6?this.ui.toast("<b>Apex Megalopolis (x6.5 Cash)</b> Map Unlocked!","ach"):i&&this.ui.toast(`New tier unlocked: <b>${tn[t].name}</b>!`,"ach"),xe(e)}buyUpgrade(t,e,n=!1){const i=this.state,r=Wo[t],a=i.lvls[t],o=ds(r,a,i.cash,e);if(!o.affordable)return n||this.sfx.deny(),!1;i.cash-=o.cost,i.lvls[t]=a+o.n,n||this.sfx.buy();const c=this.player;return t==="size"&&(this.tornado.triggerPulse(.28),this.sparks.burst(c.x,c.H*.3,c.z,26,6+c.R,.8+c.R*.1,Js,.75,-3,c.R),this.waves.spawn(c.x,c.z,c.R*3+3,16777215,.55)),t==="minis"&&this.ui.toast(`Mini-Vortex #${i.lvls.minis} joined your storm!`),t==="overdrive"&&a===0&&(this.ui.toast("<b>Supercell Overdrive</b> unlocked! Press SPACE or tap the button."),this._tempHint("Tap <b>OVERDRIVE</b> (Space) for a golden turbo burst!",5,"overdrive")),n||xe(i),!0}buyCoreSkill(t){const e=this.state,n=Mh[t],i=e.coreSkills[t];if(i>=n.max)return;const r=n.costs[i];if(e.cores<r){this.sfx.deny();return}e.cores-=r,e.coreSkills[t]=i+1,t==="startSize"&&e.lvls.size<e.coreSkills.startSize*2&&(e.lvls.size=e.coreSkills.startSize*2),this.sfx.buy(),this.ui.toast(`Core Skill upgraded: <b>${n.name}</b> Lv ${i+1}!`,"ach"),xe(e)}activateOverdrive(t){const e=this.state,n=e.lvls.overdrive;if(this.odActive>0)return;if(!t){if(n<1||e.odCd>0){this.sfx.deny();return}e.odCd=lo(n)}const i=e.coreSkills.odExtend;this.odDuration=Go+i*3,this.odActive=this.odDuration,this.odCashMult=2+.3*Math.max(1,n)+i*.3,e.odUses++,this._questEvent("od",1),this._dailyEvent("od",1);const r=this.player;this.sfx.overdrive(),this.tornado.triggerPulse(.55),this.tornado.strikeLightning(16769126),this.shake=.85,this.lightningFlash=.9,this.waves.spawn(r.x,r.z,r.R*7+8,16767053,1),this.sparks.burst(r.x,r.H*.3,r.z,80,12+r.R,1+r.R*.15,xc,1.2,-3,r.R*1.5),this.ui.toast(`<b>SUPERCELL OVERDRIVE!</b> x${this.odCashMult.toFixed(2)} cash`,"ach"),this.hintDone("overdrive")}async adDoubleCash(){if(this._adBusy)return;this._adBusy=!0;const t=await Qe.requestAd();this._adBusy=!1,t?(this.state.cash2x=Math.min(1800,this.state.cash2x+180),this.ui.toast("<b>2x Cash</b> active for 3 minutes!","ach"),xe(this.state)):this.ui.toast("Ad not available right now - try again soon!")}async adOverdrive(){if(this._adBusy||this.odActive>0)return;this._adBusy=!0;const t=await Qe.requestAd();this._adBusy=!1,t?this.activateOverdrive(!0):this.ui.toast("Ad not available right now - try again soon!")}_computeOffline(){const t=this.state;if(this._checkResearch(),!t._loaded)return;const e=8+t.research.rOffline*2.5,n=.3+t.research.rOffline*.15,i=Math.min(e*3600,Math.max(0,(Date.now()-t.lastSeen)/1e3));i<60||t.incomeRate<=0||(this.offlineSeconds=i,this.offlineAmount=Math.floor(t.incomeRate*i*n))}async collectOffline(t){if(this.offlineAmount<=0){this.ui.hideOffline();return}let e=this.offlineAmount;if(t){if(this._adBusy)return;this._adBusy=!0;const n=await Qe.requestAd();if(this._adBusy=!1,!n){this.ui.toast("Ad not available right now - try again soon!");return}e*=2}this.offlineAmount=0,this.earn(e),this.earnWindow-=e,this.ui.hideOffline(),this.sfx.coin(!0),this.ui.toast(`Collected <b>$${le(e)}</b> offline energy!`,"ach"),xe(this.state)}claimDaily(){const t=this.state;if(t.daily.last===Hi())return;const e=t.daily.last===wc()?t.daily.streak%7:0,n=Math.floor(this.dailyBase()*bc[e]),i=Sc[e]||0;t.daily.streak=e+1,t.daily.last=Hi(),i>0&&(t.cores+=i,t.coresTotal+=i),this.earn(n),this.earnWindow-=n,this.addMasteryXp(80),this.sfx.coin(!0),this.ui.toast(`<b>Day ${e+1} Reward:</b> +$${le(n)}${i?` & +${i} Core${i>1?"s":""}`:""}`,"ach"),e===6&&(this.ui.toast("Bonus: free <b>Supercell Overdrive</b>!","ach"),setTimeout(()=>this.activateOverdrive(!0),600)),xe(t)}async rebirth(){const t=this.state,e=ma(t.runEarned,t.research.rCores);if(this.baseSize<Ni||e<=0)return;await Qe.requestAd();const n=t.rebirths===0;t.cores+=e,t.coresTotal+=e,t.rebirths++,this.addMasteryXp(250);const i=Math.min(t.lvls.minis,t.coreSkills.keepMinis);t.cash=0,t.runEarned=0,t.runTier=0,t.odCd=0;for(const o of Object.keys(t.lvls))t.lvls[o]=0;t.lvls.size=t.coreSkills.startSize*2,t.lvls.minis=i,t.runTier=Bo(ha(t.lvls.size)),this.odActive=0,this.comboCount=0,this.comboMult=1,this.runBuffs={speed:0,suction:0,shred:0,cash:0},this.landmarksDoneRun.clear(),this.zoneCleared={park:0,suburb:0,industrial:0,downtown:0},this.zoneMastered.clear(),this.announcedZones.clear(),this.shownUnlocks.clear();for(const o of Qi)this.baseSize>=o.minSize&&this.announcedZones.add(o.zone);for(const o of Sr)this.baseSize>=o.size&&this.shownUnlocks.add(o.size);const r=this.world;for(const o of[this.orbiting,this.straining]){for(const c of o)r.state[c]=oi,r.hide(c),r.timer[c]=2,r.isDynamic[c]||this.dead.push(c);o.length=0}this.rubble.clear(),this.chunks.clear(),this.orbs.clear();const a=this.player;a.x=we.x,a.z=we.z,a.vx=a.vz=0,this._updatePlayerStats(),this.camTarget.set(a.x,1,a.z),this._camD=void 0,this._applyTornadoAppearance(),this.ui.banner("STORM REBORN","PRESTIGE"),this.sfx.boom(),this.tornado.strikeLightning(12884991),this.shake=1.2,this.waves.spawn(a.x,a.z,30,12884991,1.3),this.sparks.burst(a.x,3,a.z,130,14,1.4,[[.77,.6,1],[1,1,1],[.5,.9,1]],1.5,-3,3),n&&this.ui.toast("<b>Harbor Port Map & Solar Gold Skin</b> unlocked!","ach"),this.ui.toast(`<b>+${e} Storm Cores!</b> Passive bonus now +${Math.round(t.coresTotal*li*100)}%`,"ach"),xe(t)}resetProgress(){vh(),this._wiped=!0,location.reload()}_checkAchievements(){const t=this.state;for(const e of tr){if(t.ach[e.id]||!e.test(t))continue;t.ach[e.id]=1;const n=Math.floor(Math.max(50,t.incomeRate*12));this.earn(n),this.earnWindow-=n,this.addMasteryXp(50),this.ui.toast(`<b>${e.name}</b> · +$${le(n)}`,"ach"),this.sfx.coin(!0)}}hintDone(t){this.state.hints[t]||(this.state.hints[t]=1),this._hintId===t&&(this.ui.hint(null),this._hintId=null)}_tempHint(t,e,n){this.state.settings.hints&&(this._hintId=n,this.ui.hint(t),clearTimeout(this._hintTO),this._hintTO=setTimeout(()=>{this._hintId===n&&(this.ui.hint(null),this._hintId=null,this.state.hints[n]=1)},e*1e3))}_updateHints(){const t=this.state,e=t.hints;if(!t.settings.hints||this._hintTO&&this._hintId&&["lock","overdrive","rebirth"].includes(this._hintId))return;let n=null,i=null;if(!e.move)i="move",n=Je?"Drag to steer · Tap DASH to surge!":"Mouse / <b>WASD</b> to steer · <b>Shift / Right-Click</b> to Dash!";else if(!e.suck&&t.absorbed<10)i="suck",n="Suck up leaves, cones & crates to earn cash!";else if(!e.suck)e.suck=1;else if(!e.upgrade&&t.cash>=12)i="upgrade",n="Tap <b>+SIZE</b> or open <b>Upgrades</b> to grow!";else if(!e.rebirth&&this.baseSize>=Ni){this._tempHint("<b>Storm Rebirth</b> ready! Unlock Storm Cores & Harbor Port.",6,"rebirth");return}n?(this._hintId=i,this.ui.hint(n)):this._hintId&&!["lock","overdrive","rebirth"].includes(this._hintId)&&(this.ui.hint(null),this._hintId=null)}}const Hn=s=>document.getElementById(s),vc=s=>{const t=Hn("load-fill");t&&(t.style.width=`${Math.round(15+s*85)}%`)},Rg=s=>new Promise(t=>setTimeout(t,s)),Cg=()=>new Promise(s=>requestAnimationFrame(()=>s()));async function Pg(){const s=Qe.init().then(r=>r).catch(()=>!1);vc(.15),await Cg();const t=new yh;await Promise.race([s,Rg(650)]);const e=_h();t.setPlatformMuted(Qe.platformMuted);const n=new Ag(e,t);/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(window.__game=n),n.init(Hn("game"),vc);const i=Hn("splash1");i&&(i.classList.add("gone"),setTimeout(()=>i.remove(),300)),Hn("menu").classList.remove("hidden"),Hn("btn-play").addEventListener("click",r=>{r.stopPropagation(),t.unlock(),t.click(),Hn("menu").classList.add("hidden"),Hn("hud").classList.remove("hidden"),n.start()}),addEventListener("beforeunload",()=>{n._wiped||xe(e)})}Pg().catch(s=>{console.error(s);const t=Hn("splash1");t&&(t.querySelector(".bar").outerHTML='<div style="margin-top:20px;color:#fff;font:700 16px sans-serif">Your browser does not support WebGL. Please try another browser.</div>')});
