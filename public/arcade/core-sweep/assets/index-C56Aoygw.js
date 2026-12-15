var ru=Object.defineProperty;var au=(n,e,t)=>e in n?ru(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var j=(n,e,t)=>au(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ou=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];const lu=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];const cu=[["path",{d:"M12 8V4H8"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2"}],["path",{d:"M2 14h2"}],["path",{d:"M20 14h2"}],["path",{d:"M15 13v2"}],["path",{d:"M9 13v2"}]];const hu=[["path",{d:"M20 6 9 17l-5-5"}]];const uu=[["path",{d:"m9 18 6-6-6-6"}]];const du=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"m9 14 2 2 4-4"}]];const fu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];const pu=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"}],["path",{d:"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];const mu=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const gu=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];const _u=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const vu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const xu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Mu=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];const yu=[["path",{d:"m12 15 4 4"}],["path",{d:"M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z"}],["path",{d:"m5 8 4 4"}]];const Su=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const bu=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Eu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Tu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const wu=[["path",{d:"M12 12h.01"}],["path",{d:"M14 15.464a4 4 0 0 1-4 0l-2.472 4.282a1 1 0 0 0 .465 1.416 10 10 0 0 0 8.014 0 1 1 0 0 0 .465-1.416z"}],["path",{d:"M16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z"}],["path",{d:"M8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z"}]];const Au=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const Ru=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]];const Cu=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Pu=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const Lu=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];const Du=[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"}],["circle",{cx:"18",cy:"20",r:"2"}],["circle",{cx:"8",cy:"20",r:"2"}]];const Iu=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];const Uu=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];const Nu=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];const Fu=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const Ou=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const zu=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const Bu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],ot=60;class xr{constructor(e,t,i,s,r="slime",a="floor",o="Cooling Hall",l=!1){j(this,"x");j(this,"z");j(this,"size");j(this,"kind");j(this,"surface");j(this,"label");j(this,"height");j(this,"hidden",!1);j(this,"field",new Float32Array(ot*ot));j(this,"start");j(this,"left",0);j(this,"rev",0);j(this,"finishedAt",-100);this.x=e,this.z=t,this.size=i,this.kind=r,this.surface=a,this.label=o,this.height=a==="floor"?0:1.65,this.hidden=l;for(let c=0;c<ot;c++)for(let h=0;h<ot;h++){const u=(h+.5)/ot*2-1,d=(c+.5)/ot*2-1,p=Math.atan2(d,u),g=.72+.088*Math.sin(3*p+s)+.068*Math.cos(6*p-s)+.03*Math.sin(11*p)+.026*Math.sin(u*21+d*15),_=Math.hypot(u,d),m=Math.min(1,Math.max(0,(g-_)*9)),f=h+ot*c;this.field[f]=m*(.92+.08*Math.sin(u*11+s)*Math.cos(d*15)),this.left+=this.field[f]}this.start=this.left}get tool(){switch(this.kind){case"waste":return"Pressure";case"dust":return"Vacuum";case"sludge":return"Chemical";case"core":return this.progress<.5?"Chemical":"Pressure";default:return"Foam"}}get name(){return{slime:"Isotope slime",coolant:"Coolant residue",waste:"Hardened waste",dust:"Radioactive dust",sludge:"Corrosive sludge",core:"Core residue"}[this.kind]}efficiency(e){return this.hidden?0:e===this.tool?{slime:1,coolant:.87,waste:.72,dust:1.32,sludge:.86,core:.49}[this.kind]:(this.kind==="coolant"||this.kind==="slime")&&e==="Pressure"?.8:0}aimNear(e){const t=this.nearest(e.x,this.height?this.z:e.z);return this.height?{x:t.x,z:this.z,height:this.height+this.z-t.z}:{...t,height:0}}get clean(){return this.left===0}get progress(){return 1-this.left/this.start}nearest(e,t){let i=1/0,s=0;for(let r=0;r<this.field.length;r+=1)if(this.field[r]>0){const a=this.x+((r%ot+.5)*2/ot-1)*this.size-e,o=this.z+((Math.floor(r/ot)+.5)*2/ot-1)*this.size-t,l=a*a+o*o;l<i&&(i=l,s=r)}return{x:this.x+((s%ot+.5)*2/ot-1)*this.size,z:this.z+((Math.floor(s/ot)+.5)*2/ot-1)*this.size}}wash(e,t,i,s){if(this.clean||Math.abs(e-this.x)>i+this.size||Math.abs(t-this.z)>i+this.size)return 0;const r=ot/(2*this.size),a=(e-this.x)*r+ot/2-.5,o=(t-this.z)*r+ot/2-.5,l=i*r,c=this.left,h=Math.min(ot-1,Math.floor(o+l)),u=Math.min(ot-1,Math.floor(a+l));for(let d=Math.max(0,Math.ceil(o-l));d<=h;d++)for(let p=Math.max(0,Math.ceil(a-l));p<=u;p++){const g=p+d*ot,_=this.field[g];if(!_)continue;const m=1-((p-a)**2+(d-o)**2)/(l*l);m<=0||(this.field[g]=Math.max(0,_-s*(.2+.8*m)),this.left-=_-this.field[g])}return this.left<this.start*.018&&(this.field.fill(0),this.left=0),this.left!==c&&this.rev++,c-this.left}}const ut=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function ku(n,e){let t=0;const i=n.player;n.showering=ut(i,n.gate)<1.24;for(const s of n.spills)!s.clean&&n.sameDeck(s)&&(t+=Math.max(0,1-ut(i,s)/(s.size+1.1))*8.8*Math.sqrt(1-s.progress));for(const s of n.rods)s.state==="loose"&&(t+=Math.max(0,1-ut(i,s)/3.35)**2*(s.grade?28:21)),s.state==="held"&&(t+=n.gear.cart?1:n.gear.tongs?1.5:3.6);for(const s of n.valves)s.sealed||(t+=Math.max(0,1-ut(i,s)/3)*4);if(n.incident&&n.sameDeck(n.incident)&&["burst","breach","steam"].includes(n.incident.kind)&&(t+=Math.max(0,1-ut(i,n.incident)/(n.incident.size+1.2))*9),n.stations.some(s=>s.kind==="turbine"&&!s.done))for(const s of n.obstacles)t+=Math.max(0,1-(ut(i,s)-s.r)/2.6)*5;n.mode==="hardcore"&&(t*=1.65),n.mode==="zen"&&(t=0),n.proximity=Math.min(1,t/11),n.dose=Math.min(n.doseLimit,Math.max(0,n.dose+(n.showering?-48:t*(1-n.gear.suit*.155))*e)),n.peak=Math.max(n.peak,n.dose)}const ei=["Cooling Hall","Turbine Bay","Isotope Vault","Coolant Tunnel","Waste Processing","Research Laboratory","Flooded Basement","Cooling Tower","Emergency Control Room","Main Containment Dome"],Xo=["story","endless","zen","daily","rush","hardcore","weekly"],$r=["Blackout Week","Mega Spill","Robot Assistance","Perfect Containment","Industrial Storm"],Hu=["Foam","Pressure","Vacuum","Chemical"],Vu=["Classic Yellow","Arctic White","Industrial Orange","Carbon Black","Toxic Green","Emergency Red","Chrome Silver","Golden Engineer","Prototype Mk X","Black & Gold"],Gu=[16758023,15004415,16737806,2437185,9825844,15874866,11058902,15380537,8937983,1120033],Zc=()=>({skin:0,pack:0,visor:0,nozzle:0,sticker:0,robot:0}),Wu=[100,145,185,192,230,246,272,315,330,380],Xu=[8,10,12,8,12,12,12,12,12,14],$u=[8,11,12,15,13,13,15,15,14,16];function qu(n){n.width;const e=n.depth,t=n.layout,i=(h,u,d,p,g,_=!1)=>n.spills.push(new xr(h,u,d,n.seed%719+n.spills.length+1,p,"floor",g,_)),s=(h,u,d,p,g,_=!1)=>n.spills.push(new xr(h,u,1.5,n.seed%719+n.spills.length+1,p,d,g,_)),r=(h,u,d=!1)=>n.rods.push({x:h,z:u,state:"loose",grade:d}),a=(h,u)=>n.valves.push({x:h,z:u,sealed:!1,turn:0}),o=(h,u,d=1.3)=>n.obstacles.push({x:h,z:u,r:d}),l=(h,u,d,p)=>n.stations.push({x:h,z:u,kind:d,name:p,done:!1}),c=()=>{r(2.35,e-5.85),a(2.7,e-9.7)};switch(t){case 0:i(-1.2,e-7.9,2.21,"slime","Intake floor"),c();break;case 1:i(-1.2,e-7.9,2.21,"slime","Generator pad"),c(),o(-2.5,-1.4,1.65),o(4.6,-2.5,1.65),s(-6.4,-5,"machine","coolant","Turbine T-02"),i(1,-6.7,2.74,"coolant","Return channel"),r(6.1,-7.3),l(-6,1.4,"turbine","Stop turbine");break;case 2:i(-1.2,e-7.9,2.5,"slime","Transfer floor"),c(),o(-4,-1.3),o(4,-1.3),i(.3,-1.8,2.28,"coolant","Vault floor",!0),s(-6.1,-8,"wall","waste","Vault hatch",!0),s(6,-7,"glass","slime","Shield window"),r(-8.2,-4),r(0,-8.7,!0),a(-7,1.4),l(6.6,4.6,"bolt",n.bolt?"Service BOLT":"Repair BOLT");break;case 3:i(0,6.7,2.72,"coolant","South conduit"),i(-3.7,1.3,2.25,"slime","Service lane"),s(3,0,"pipe","waste","Pressure pipe"),o(2.5,-4.2),o(-3.2,-7.2),i(2.4,-9.1,2.46,"waste","Drain grating"),s(-2.4,-12.5,"machine","coolant","Exhaust fan"),r(4.7,6.2),r(-2,-4),r(4,-12,!0),a(-4,4.7),a(-5,-3),a(.3,-8),l(4.6,9,"lamp","Restore floodlights");break;case 4:i(0,5,3.15,"dust","Sorting belt"),s(-7.8,1,"vehicle","dust","Hauler 07"),o(-3,-1),o(6.6,-1.7),i(1.6,-1.4,2.6,"waste","Crusher base"),i(-6,-6,2.76,"dust","Waste chute"),s(1.2,-10,"wall","coolant","Loading dock"),i(7.2,-7.6,2.5,"slime","Freight ramp"),l(4.8,7.4,"vacuum","Start extractor"),r(7,4),r(-3.2,-7),r(4,-9,!0),a(-4,2.2),a(7.6,-5);break;case 5:i(-.5,5.2,2.95,"sludge","Sample bay"),l(3.7,6.2,"mixer","Charge mixer"),s(-7,1,"glass","sludge","Hot lab window"),s(6.8,1,"machine","waste","Centrifuge"),o(0,-1.2,1.6),i(-4.7,-3,2.28,"slime","Culture bay"),i(4,-4.6,2.8,"sludge","Test bench"),s(-4.8,-9,"pipe","dust","Filter intake"),s(4.5,-10,"glass","sludge","Clean room"),r(8,-6,!0),r(.5,-7),r(-8,-5),a(3,1),a(-8,5),a(-1,-9);break;case 6:i(-1,6.7,2.96,"coolant","Overflow lane"),s(6,5,"stairs","slime","East stairwell"),o(-4,1),o(4,-2),i(0,1.8,2.65,"dust","Pump foundation"),i(-7.7,-3.1,2.65,"sludge","Flood channel"),s(0,-6,"machine","waste","Lift pump"),i(5.5,-8.5,3.08,"slime","Sump pit"),s(-5,-12,"wall","coolant","Flood gate"),r(-7.6,4),r(6.8,.5),r(-8.6,-8.4),r(1,-11,!0),a(9,2.5),a(-4,-6),a(-1,-1.6),l(8,-4,"drain","Drain basement");break;case 7:i(0,7.3,3.25,"coolant","South platform"),s(-6,3.6,"pipe","waste","Tower conduit"),s(8,4,"stairs","dust","Stair landing"),a(-2,4),r(8,8.6),l(4,4,"lift","Lift to top"),l(4,-5,"lift","Lift to base"),o(-3,-6.9,1.7),i(-7.4,-4,2.75,"slime","Upper catwalk"),i(-.5,-3.4,2.22,"sludge","Intake platform"),s(-5.4,-12,"machine","sludge","Fan assembly"),s(3.7,-12.1,"wall","dust","Upper shutter"),i(8,-8.5,2.48,"waste","Drain tray"),r(8.6,-3.4),r(-8,-10,!0),r(-.5,-11,!0),a(3,-8.7),a(-5,-2.5);break;case 8:i(0,6,3.18,"dust","Signal room"),o(-5,1),o(5,-2),s(6,4,"glass","sludge","Backup display"),s(0,.6,"machine","waste","Main console"),i(-8.2,-1.6,2.32,"sludge","West terminal",!0),i(-3,-5,2.8,"coolant","Server aisle"),i(7.8,-6.2,2.58,"slime","Battery bay",!0),s(-5.2,-10.6,"glass","dust","Display matrix"),s(4.3,-11,"glass","waste","Observation deck"),r(-8,5),r(9,.5),r(-8.7,-7,!0),r(-.4,-11,!0),a(4.8,8.5),a(-5,4),a(.2,-5),l(-8,8,"relay","Relay A"),l(8,-2.2,"relay","Relay B"),l(.1,-8,"relay","Relay C");break;case 9:i(-1,7.6,3.35,"core","Primary seal"),o(0,-1,2.5),o(-8,-5.2,1.75),o(8,-5.2,1.75),s(-8,5.6,"vehicle","dust","Service hauler"),s(8,5.6,"stairs","sludge","East staircase"),i(-6.7,.5,2.94,"waste","West shield"),i(6.7,.6,3.1,"coolant","East shield"),s(-4,-7,"pipe","dust","Relief line"),s(4,-7,"glass","core","Observation port"),i(-7.6,-11.1,2.92,"slime","North channel",!0),i(7.6,-11.1,2.92,"sludge","Emergency drain"),s(0,-13,"machine","core","HELIOS assembly"),r(-11,1),r(11,1),r(-11,-8,!0),r(11,-8,!0),r(.2,-6.4,!0),a(-5,4),a(5,4),a(-3.7,-10.6),a(3.7,-10.6),l(0,3.1,"core","Restart HELIOS")}if(n.mode==="zen"){n.rods=[],n.valves=[],n.stations=n.stations.filter(h=>h.kind==="lift");for(const h of n.spills)h.hidden=!1}if(n.mode==="rush"&&(n.spills=n.spills.slice(0,3),n.rods=n.rods.slice(0,1),n.valves=n.valves.slice(0,1),n.stations=n.stations.filter(h=>h.kind==="lift"||h.kind==="drain"),t===7&&(n.stations=[])),n.mode==="daily"||n.mode==="endless"||n.mode==="weekly"||n.mode==="zen"){const h=n.mode==="endless"?Math.min(5,2+Math.floor(n.wave/2)):n.mode==="daily"?3:n.mode==="zen"?4:2,u=n.mode==="zen"?["slime","coolant","waste","dust","sludge","core"]:["coolant","dust","sludge","waste"];if(n.mode==="weekly"&&n.weekly===1){const d=n.spills[0];n.spills[0]=new xr(d.x,d.z,4.2,n.seed%719,"slime","floor","Mega spill")}for(let d=0;d<h;d++){const p=Cs(n,1.58);if(!p)break;const g=u[Math.floor(n.random()*u.length)];i(p.x,p.z,1.8,g,"Work area "+(d+1))}if(n.mode!=="zen"){const d=Cs(n,.55);d&&r(d.x,d.z,!0);const p=Cs(n,.85);p&&a(p.x,p.z)}}}function Cs(n,e,t=!1){const i=[n.gate,n.cask,n.player,...n.valves,...n.stations,...n.rods];for(let s=0;s<180;s++){const r=(n.random()*2-1)*(n.width-1-e),a=(n.random()*2-1)*(n.depth-1.4-e),o={x:r,z:a};if(!(n.layout===7&&(Math.abs(a)<e+1||t&&a<0!==n.elevated))&&!(Math.abs(r)>n.width-3-e&&a<-n.depth+3+e)&&!(i.some(l=>ut(l,o)<e+1.55)||n.obstacles.some(l=>ut(l,o)<e+l.r+.3))&&!n.spills.some(l=>ut(o,l)<e+l.size+.2)&&!(t&&ut(o,n.player)>13))return o}return null}const ia=[["burst","Pipe burst","Foam the growing leak"],["blackout","Power blackout","Reset the breaker"],["steam","Steam eruption","Close the steam bypass"],["elevator","Lift failure","Release the stalled lift"],["breach","Containment breach","Scan, then seal the breach"],["cooling","Cooling failure","Restart the backup fan"],["evac","Emergency evacuation","Reach the evacuation pad"]];function Yu(n){const e=Cs(n,1,!0)??Cs(n,.6,!0);if(!e){n.nextIncident=n.time+15;return}let t=Math.floor(n.random()*ia.length);n.weekly===4&&(t=[1,3,5,6][Math.floor(n.random()*4)]),n.mode==="story"&&n.level===1&&!n.rescued&&n.lastIncident<0&&(t=0),t===n.lastIncident&&(t=(t+1)%ia.length),n.lastIncident=t;const[i,s,r]=ia[t];n.incident={kind:i,title:s,hint:r,until:n.time+(n.mode==="rush"?20:45),size:i==="steam"||i==="elevator"?1.38:.74,charge:0,...e},n.nextIncident=1/0}function Ba(n){n.rescued++,n.bonus+=150,n.heat=Math.max(0,n.heat-.085),n.announce("Emergency contained · +150 SC"),n.onEvent("valve"),n.incident=null,n.nextIncident=n.time+(n.mode==="rush"||n.weekly===4?22:60)+n.random()*25}function ju(n,e){const t=n.incident;if(n.time>=t.until){n.announce("Backup crew dispatched"),n.incident=null,n.nextIncident=n.time+60;return}n.sameDeck(t)&&(t.kind==="evac"&&ut(n.player,t)<1.45&&Ba(n),t.kind==="burst"&&(t.size=Math.min(2.5,t.size+e*.09),n.spraying&&n.tool==="Foam"&&ut(n.target,t)<t.size+.6&&(t.charge+=e*.54*n.pressure,n.hitting=!0,t.size=Math.max(.66,t.size-e),t.charge>=1&&Ba(n))))}function Ku(n){const e=n.incident;if(!e||e.kind==="burst"||e.kind==="evac")return null;const t=e.kind==="breach"&&!e.charge;return{name:t?"Scan first":e.kind==="breach"?"Seal breach":e.hint,point:e,run:()=>{if(t){n.announce("Use a radar pulse to locate the breach");return}Ba(n)}}}function Jc(n,e){e.finishedAt=n.time;const t=e.height?15:0;n.bonus+=t,n.announce(e.label+" clear"+(t?" · +15 SC":""),1.65),n.onEvent("clean")}function Zu(n,e){const t=n.player,i=n.input.assist;n.hitting=!1,n.spraying=n.input.spray;let s=n.aim;const r=n.gear.nozzle?7.8:6;if(i&&n.spraying){let l=null,c=1/0;for(const h of n.spills){if(!n.sameDeck(h)||h.hidden||h.clean)continue;const u=ut(t,h);if(u>=r+.5)continue;const d=u+(h.efficiency(n.tool)?0:8);d<c&&(l=h,c=d)}l&&(s=l.aimNear(t)),n.incident?.kind==="burst"&&n.tool==="Foam"&&n.sameDeck(n.incident)&&ut(n.incident,t)<r&&(s={...n.incident,height:0})}const a=Math.min(1,r/Math.max(.01,ut(t,s)));n.target.x=t.x+(s.x-t.x)*a,n.target.z=t.z+(s.z-t.z)*a,n.target.height=a<1?0:s.height;let o=1/0;n.aimed=null;for(const l of n.spills){if(l.clean||l.hidden||!n.sameDeck(l))continue;const c=!!l.height;if(c!==!!n.target.height||c&&Math.abs(l.z-n.target.z)>.15)continue;const h=c?l.z+l.height-n.target.height:n.target.z,u=Math.hypot(n.target.x-l.x,h-l.z);if(u>l.size+n.radius||(u<o&&(o=u,n.aimed=l),!n.spraying))continue;const d=l.efficiency(n.tool);if(!d)continue;const p=n.stations.some(m=>m.done&&(m.kind==="mixer"&&n.tool==="Chemical"||m.kind==="vacuum"&&n.tool==="Vacuum"))?1.6:1,g=l.tool,_=n.radius*(l.kind==="coolant"?1.15:1);l.wash(n.target.x,h,_,e*1.58*n.pressure*d*p)>0&&(n.hitting=!0,l.clean?Jc(n,l):g!==l.tool&&n.announce("Outer layer removed · switch to "+l.tool))}}function wl(n,e,t,i){let s=null,r=1/0;for(const l of n.spills){if(l.clean||l.hidden||l.height||!n.sameDeck(l)||l.tool!=="Foam"&&!n.gear.bot&&!n.bot2)continue;const c=ut(e,l)+(i&&ut(n.bot,l)<1.6?20:0);c<r&&(r=c,s=l)}const a=s??{x:n.player.x+(i?-1:1),z:n.player.z+.86},o=ut(e,a);if(o>.04){const l=Math.min(1,t*(n.gear.bot?3.1:2.6)/o);e.x+=(a.x-e.x)*l,e.z+=(a.z-e.z)*l}s&&o<.6&&s.wash(e.x,e.z,s.size*1.25,t*(n.gear.bot?.27:.14))>0&&s.clean&&Jc(n,s)}const Vn=ei,qt=1/60,ni=(n,e,t)=>Math.max(e,Math.min(t,n)),Qc=()=>({suit:0,nozzle:0,tongs:0,cart:0,bot:0});class Ju{constructor(){j(this,"remaining",0)}advance(e,t){for(this.remaining+=Math.min(.25,Math.max(0,e));this.remaining>=qt-1e-10;)t(),this.remaining-=qt}}class Qu{constructor(e,t=Qc(),i=1,s=!1,r={}){j(this,"level");j(this,"gear");j(this,"wave");j(this,"overclock");j(this,"player",{x:0,z:0});j(this,"aim",{x:0,z:0,height:0});j(this,"target",{x:0,z:0,height:0});j(this,"aimed",null);j(this,"cask");j(this,"gate");j(this,"bot");j(this,"bot2",null);j(this,"spills",[]);j(this,"valves",[]);j(this,"rods",[]);j(this,"obstacles",[]);j(this,"stations",[]);j(this,"width");j(this,"depth");j(this,"limit");j(this,"layout");j(this,"mode");j(this,"seed");j(this,"state");j(this,"rank");j(this,"look");j(this,"weekly");j(this,"bolt");j(this,"available");j(this,"tool","Foam");j(this,"incident",null);j(this,"nextIncident",1/0);j(this,"lastIncident",-1);j(this,"rescued",0);j(this,"heat",0);j(this,"bonus",0);j(this,"message","");j(this,"messageUntil",0);j(this,"restoration",0);j(this,"time",0);j(this,"peak",0);j(this,"dose",0);j(this,"proximity",0);j(this,"showering",!1);j(this,"showerCount",0);j(this,"purged",0);j(this,"pulses",0);j(this,"radar",0);j(this,"origin",{x:0,z:0});j(this,"spraying",!1);j(this,"moving",!1);j(this,"hitting",!1);j(this,"revived",!1);j(this,"closed",!1);j(this,"elevated",!1);j(this,"lid",0);j(this,"reach",0);j(this,"outcome","");j(this,"onEvent",()=>{});j(this,"input",{x:0,z:0,spray:!1,assist:!1});this.level=e,this.gear=t,this.wave=i,this.overclock=s,this.layout=e,this.mode=r.mode??"story",this.weekly=this.mode==="weekly"?r.weekly??0:-1,this.rank=r.rank??1,this.look=r.look??Zc(),this.bolt=!!(r.bolt||t.bot||this.weekly===2),this.seed=(r.seed??e+i-1)>>>0,this.state=(this.seed^Math.imul(e+9,194413)^Math.imul(i,135793))>>>0,this.width=Xu[e],this.depth=$u[e];const a=this.width,o=this.depth;if(this.limit=Wu[e],this.mode==="rush"&&(this.limit=[50,70,70,70,76,76,88,76,70,95][e]),this.mode==="hardcore"&&(this.limit*=.7),this.mode==="endless"){const c=Math.ceil(this.limit*(e===6?.77:.65));this.limit=Math.max(80,c,this.limit+20-i*8)}this.player.z=o-3.8,this.bot={x:1,z:o-3.2},this.weekly===2&&(this.bot2={x:-1,z:o-3.2}),this.cask={x:-4.02,z:o-6.28},this.gate={x:-a+1.75,z:o-3.3},qu(this);const l=this.spills[0];this.aim.x=this.target.x=l.x,this.aim.z=this.target.z=l.z,this.available=Hu.filter((c,h)=>h===0||this.rank>=[1,3,5,8][h]||this.spills.some(u=>u.tool===c||u.kind==="core"&&c==="Pressure")),this.tool=l.tool,this.mode!=="zen"&&(e>0||this.mode!=="story")&&(this.nextIncident=this.mode==="rush"?9:this.mode==="endless"?15:this.weekly===4?12:30+this.random()*19)}random(){return this.state=Math.imul(1664525,this.state)+1013904223>>>0,this.state/4294967296}announce(e,t=2.3){this.message=e,this.messageUntil=this.time+t}get storm(){return this.layout===7||this.weekly===4}get blackout(){return this.weekly===0||this.incident?.kind==="blackout"||this.stations.some(e=>!e.done&&(e.kind==="lamp"||e.kind==="relay"))}get flooded(){return this.stations.some(e=>e.kind==="drain"&&!e.done)}get doseLimit(){return this.weekly===3?25:100}get carry(){return this.rods.filter(e=>e.state==="held")}get inside(){return this.rods.some(e=>e.state==="inside")}get secured(){return this.rods.reduce((e,t)=>e+ +(t.state==="safe"),0)}get sealed(){return this.valves.reduce((e,t)=>e+Number(t.sealed),0)}get cleanup(){return this.spills.reduce((e,t)=>e+t.progress,0)/this.spills.length}get progress(){return(this.cleanup*this.spills.length+this.secured+this.sealed+this.stations.reduce((e,t)=>e+Number(t.done),0))/(this.spills.length+this.rods.length+this.valves.length+this.stations.length)}get range(){return this.gear.tongs?4.9:3.25}get pressure(){return(this.overclock?1.65:1)*(this.gear.nozzle?1.6:1)*(this.rank>=16?1.15:1)}get radius(){return(this.gear.nozzle?1.72:1.32)*{Foam:1,Pressure:.86,Vacuum:1.24,Chemical:.96}[this.tool]}get heatRate(){if(this.mode==="zen")return 0;const e=this.valves.length?1-this.sealed/this.valves.length:0,t=this.incident?.kind,i=t==="cooling"?.65:t==="burst"?.25:0;return(.74+e*.26+i)/this.limit}get remaining(){return this.mode==="zen"?1/0:Math.max(0,(1-this.heat)/this.heatRate)}cycleTool(){this.tool=this.available[(this.available.indexOf(this.tool)+1)%this.available.length],this.announce(this.tool+" equipped",1.1)}sameDeck(e){return this.layout!==7||e.z<0===this.elevated}stationReady(e){return e.kind==="lift"?!0:e.done?!1:e.kind==="drain"?this.sealed===this.valves.length:e.kind==="relay"?this.stations.find(t=>!t.done)===e:e.kind==="core"?this.allServices:!0}get allServices(){return this.cleanup===1&&this.secured===this.rods.length&&this.sealed===this.valves.length}get focus(){if(this.dose>=this.doseLimit*.7)return this.route(this.gate);if(this.inside||this.carry.length)return this.route(this.cask);if(this.incident)return this.route(this.incident);if(this.level===0&&this.mode==="story"&&!this.spills[0].clean)return this.spills[0];let e=null,t=1/0;const i=s=>{if(!this.sameDeck(s))return;const r=ut(s,this.player);r<t&&(e=s,t=r)};for(const s of this.spills)s.clean||i(s);for(const s of this.rods)s.state==="loose"&&i(s);for(const s of this.valves)!s.sealed&&!s.turn&&i(s);for(const s of this.stations)!s.done&&s.kind!=="lift"&&this.stationReady(s)&&i(s);return e??this.stations.find(s=>s.kind==="lift"&&this.sameDeck(s))??this.cask}route(e){return this.sameDeck(e)?e:this.stations.find(t=>t.kind==="lift"&&this.sameDeck(t))??e}get hint(){if(this.showering&&this.dose>0)return"Purging suit…";if(this.dose>=this.doseLimit*.7)return this.elevated?"Descend to reach the shower":"Enter the blue decon gate";if(this.inside)return"Slam the cask latch";if(this.carry.length)return this.elevated?"Carry to the lift":"Carry to the striped cask";const e=this.focus;if(this.incident&&e===this.incident)return this.incident.hint;const t=this.spraying&&this.aimed?this.aimed:e instanceof xr?e:null;return t?t.hidden?"Scan to reveal contamination":t.efficiency(this.tool)===0?"Switch to "+t.tool+" · "+t.name:this.spraying?this.hitting?t.label+" · "+Math.floor(t.progress*100)+"%":"Sweep over the residue":"Use "+this.tool+" · "+t.label:this.stations.includes(e)?e.name:this.valves.includes(e)?"Turn the red coolant wheel":this.rods.includes(e)?"Collect a fuel cell":"Complete containment"}activate(e){if(this.onEvent("valve"),e.kind==="lift"){const t=this.stations.find(i=>i.kind==="lift"&&i!==e);if(!t)return;this.elevated=!this.elevated,Object.assign(this.player,{x:t.x-1.15,z:t.z}),Object.assign(this.bot,{x:t.x-.6,z:t.z+.9}),this.bot2&&Object.assign(this.bot2,{x:t.x+.6,z:t.z+.9}),t.done=e.done=!0,this.announce(this.elevated?"Upper catwalk":"South platform");return}e.done=!0,this.heat=Math.max(0,this.heat-.037),e.kind==="bolt"&&(this.bolt=!0),e.kind==="vacuum"&&(this.tool="Vacuum"),e.kind==="mixer"&&(this.tool="Chemical"),this.announce({bolt:"BOLT online · scrubber active",lamp:"Floodlights online",vacuum:"Vacuum boost active",mixer:"Chemical boost active",turbine:"Turbine stopped · lane safe",drain:"Water drained · full speed",core:"HELIOS restored"}[e.kind]??e.name+" online")}get action(){const e=ut(this.player,this.cask)<3.15;if(e&&this.inside)return{name:"Slam latch",point:this.cask,run:()=>{const a=this.rods.some(o=>o.grade&&o.state==="inside");this.rods.forEach(o=>{o.state==="inside"&&(o.state="safe")}),this.closed=!0,this.heat=Math.max(0,this.heat-(a?.057:.034)),this.onEvent("latch"),a&&!this.revived&&this.onEvent("high")}};if(e&&this.carry.length)return{name:"Load cask",point:this.cask,run:()=>{this.closed=!1,this.carry.forEach(a=>a.state="inside"),this.onEvent("insert")}};let t=null,i=1/0;const s=(a,o)=>{const l=ut(a.point,this.player);l<=o&&l<i&&this.sameDeck(a.point)&&(t=a,i=l)},r=Ku(this);r&&s(r,3.15);for(const a of this.stations)this.stationReady(a)&&s({name:a.name,point:a,run:()=>this.activate(a)},2.5);for(const a of this.valves)!a.sealed&&!a.turn&&s({name:"Turn valve",point:a,run:()=>{a.turn=.001,this.onEvent("valve")}},2.65);if(this.carry.length<(this.gear.cart?3:1)&&!this.inside)for(const a of this.rods)a.state==="loose"&&s({name:a.grade?"Grab high-grade cell":"Grab fuel cell",point:a,run:()=>{a.state="held",this.closed=!1,this.reach=.36,this.onEvent("grab")}},this.range);return t}interact(){const e=this.action;if(e){e.run();return}const t=this.stations.find(i=>!i.done&&ut(i,this.player)<2.8&&!this.stationReady(i));t?this.announce(t.kind==="drain"?"Seal all valves before draining":t.kind==="relay"?"Activate relays in order A → B → C":"Complete every service first"):this.onEvent("range")}pulse(){if(this.radar>0)return;this.radar=5,this.pulses++,Object.assign(this.origin,this.player),this.onEvent("pulse");const e=this.spills.filter(t=>t.hidden);e.forEach(t=>t.hidden=!1),e.length&&this.announce("Scan located "+e.length+" hidden spill"+(e.length===1?"":"s")),this.incident?.kind==="breach"&&(this.incident.charge=1)}revive(){this.mode==="hardcore"||this.revived||this.outcome==="clear"||(this.dose=0,this.heat=Math.max(0,Math.min(this.heat,1-this.heatRate*40)),this.outcome="",this.revived=!0)}move(){const e=this.player,t=this.input,i=Math.hypot(t.x,t.z),s=qt*(this.carry.length&&!this.gear.cart?3.9:5.1)*(this.flooded?.68:1)/Math.max(1,i);this.moving=i>.01,e.x+=t.x*s,e.z+=t.z*s;const r=(a,o)=>{const l=ut(e,a);if(l<1e-6){e.z=a.z+o;return}l<o&&(e.x=a.x+(e.x-a.x)*o/l,e.z=a.z+(e.z-a.z)*o/l)};this.obstacles.forEach(a=>r(a,a.r+.47));for(const a of[-1,1])r({x:a*(this.width-1.4),z:-this.depth+1.5},1.62);this.mode!=="zen"&&r(this.cask,1.28),this.valves.forEach(a=>r(a,.93)),this.stations.forEach(a=>{a.kind!=="lift"&&r(a,.75)});for(const a of this.spills)if(a.height){const o=e.x-a.x,l=e.z-a.z+.4;Math.abs(o)<1.91&&Math.abs(l)<.84&&(1.91-Math.abs(o)<.84-Math.abs(l)?e.x=a.x+(o<0?-1.91:1.91):e.z=a.z-.4+(l<0?-.84:.84))}this.incident&&["steam","elevator"].includes(this.incident.kind)&&r(this.incident,this.incident.size+.3),e.x=ni(e.x,-this.width+.85,this.width-.85),e.z=ni(e.z,-this.depth+1.25,this.depth-.7),this.layout===7&&(e.z=this.elevated?Math.min(-.82,e.z):Math.max(.82,e.z))}tick(){if(this.outcome)return;this.time+=qt,this.radar=Math.max(0,this.radar-qt),this.reach=Math.max(0,this.reach-qt),this.lid=ni(this.lid+(this.closed?6:-4)*qt,0,1),this.move(),this.heat=Math.min(1,this.heat+qt*this.heatRate);const e=this.showering,t=this.dose;if(ku(this,qt),this.showering&&!e&&(this.onEvent("shower"),this.purged=0),this.showering){const i=t-this.dose;this.purged<10&&this.purged+i>=10&&this.showerCount++,this.purged+=i}t<this.doseLimit*.7&&this.dose>=this.doseLimit*.7&&this.onEvent("warn");for(const i of this.valves)i.turn>0&&!i.sealed&&(i.turn=Math.min(1,i.turn+qt*1.65),i.turn===1&&(i.sealed=!0,this.heat=Math.max(0,this.heat-.025)));Zu(this,qt),this.bolt&&wl(this,this.bot,qt,!1),this.bot2&&wl(this,this.bot2,qt,!0),this.incident?ju(this,qt):(this.mode==="story"&&this.level===1&&this.lastIncident===-1&&this.time>=9&&this.progress>=.42||this.time>=this.nextIncident)&&this.progress<.93&&Yu(this),this.allServices&&this.stations.every(i=>i.done)?(this.outcome="clear",this.incident=null):this.dose>=this.doseLimit?this.outcome="overload":this.heat>=1&&(this.outcome="heat")}}const us=["skin","pack","visor","nozzle","sticker","robot"],Al={skin:"Suit",pack:"Tanks",visor:"Visor",nozzle:"Nozzle",sticker:"Patch",robot:"BOLT"},is={skin:Vu,pack:["Silver","Tangerine","Polar","Gold"],visor:["Deep Sea","Crimson","Emerald","Ultraviolet"],nozzle:["Blue","Amber","Rose","Neon"],sticker:["Hazard","Lightning","Star","BOLT"],robot:["Yellow","Polar","Racing Red","Azure"]},jt={skin:Gu,pack:[12769249,16012819,15400956,16761925],visor:[602184,10816822,35938,6632638],nozzle:[3041178,16756754,15290754,1960914],sticker:[16761615,4648447,16768580,16227622],robot:[16758023,15400956,15022646,2136831]},Vs={skin:[0,2,-3,6,9,13,20,25,30,-7],pack:[0,4,-5,17],visor:[0,5,0,16],nozzle:[0,3,0,25],sticker:[0,7,0,12],robot:[0,-6,0,14]},ka=[["nozzle","High-pressure nozzle","Wider foam jet and 60% faster cleaning.",120],["tongs","Extended magnetic tongs","Grab from 4.9 m and cut exposure while carrying.",140],["suit","Lead-lined hazmat","Reduce all exposure by 15.5% per rank.",100],["cart","Mobile containment cart","Carry up to three cells at full speed.",240],["bot","Auto-scrubber bot","Faster helper with a multi-tool floor brush.",340]],$o=[["First sweep","Clean a spill"],["Magnetic touch","Pick up a fuel cell"],["Under pressure","Seal a valve"],["Locked down","Latch a cask"],["Echo check","Pulse the radar"],["Rinse cycle","Purge 10% dose or more"],["Clear for duty","Finish a sector"],["Swift response","Finish in under 35s"],["Clean suit","Finish below 20% peak"],["Certified","Earn an S rating"],["Toolsmith","Buy an upgrade"],["Heavy duty","Reach suit Mk V"],["Core specialist","Seal a high-grade cell"],["Facility safe","Clear all ten sectors"],["Night shift","Finish wave 3"]],li=()=>new Date().toISOString().slice(0,10),eh=864e5,th=n=>Math.floor((Date.parse(n)/eh+3)/7),Rr=(n=li())=>new Date((th(n)*7-3)*eh).toISOString().slice(0,10),qr=(n=li())=>th(n)%$r.length,nh=["100 SC","Foam boost","Orange suit","250 SC","Polar tanks","Polar BOLT","Black & Gold"],bn=[["Clean 5 surfaces",5,100],["Secure 3 fuel cells",3,125],["Clear below 25% peak dose",1,200],["Complete 2 shifts",2,250]],ih=n=>({day:n,contract:!1,counts:bn.map(()=>0),claimed:bn.map(()=>!1)});function ed(){return{version:2,radio:!0,stats:{starts:0,firstSprays:0,oneMinute:0,fiveMinutes:0,tenMinutes:0,firstWins:0,secondStarts:0,purchases:0},credits:0,gear:Qc(),level:0,unlocked:0,awards:[],records:{},wave:0,day:"",dark:!1,reduced:!1,volume:.72,mute:!1,sensitivity:1,overclock:!1,look:Zc(),xp:0,bolt:!1,tokens:0,checkins:0,reserves:0,trades:[],daily:ih(li()),week:"",board:{bestGrade:"",weeklyScore:0,restored:0,cleaned:0,clears:0,fastest:0},partial:{}}}const td=[[1,"Trainee"],[3,"Technician"],[5,"Hazmat Specialist"],[8,"Containment Officer"],[12,"Senior Engineer"],[16,"Emergency Commander"],[20,"Nuclear Expert"],[25,"Master Engineer"],[30,"Facility Director"]],Rl={3:"Pressure jet",5:"Vacuum",8:"Chemical foam",16:"+15% tool strength"},Ha=n=>(n-1)*(210+(n-2)*10);function ci(n){let e=1;for(;e<30&&n.xp>=Ha(e+1);)e++;return e}function sh(n){const e=us.flatMap(t=>is[t].filter((i,s)=>Vs[t][s]===n).map(i=>t==="skin"?i:i+" "+{pack:"tanks",visor:"visor",nozzle:"nozzle",sticker:"patch",robot:"BOLT"}[t]));return Rl[n]&&e.unshift(Rl[n]),e.length||e.push("1 paint token"),e}function qo(n){const e=ci(n),t=Ha(e),i=Ha(e+1),s=[...td].reverse().find(([a])=>e>=a)[1],r=e===30?"Max rank":sh(e+1)[0];return{title:s,fraction:e===30?1:(n.xp-t)/(i-t),next:r,remaining:e===30?0:i-n.xp}}const Cr=["C","B","A","S"],rh=us.flatMap(n=>Vs[n].flatMap((e,t)=>!e&&t>0?[n+"."+t]:[])),In=(n,e=1e9)=>typeof n=="number"&&Number.isInteger(n)&&n>=0&&n<=e?n:0,sa=n=>typeof n=="string"&&/^\d{4}-\d\d-\d\d$/.test(n)&&Number.isFinite(Date.parse(n))?n:"";function Va(n,e){return Cr.indexOf(n)>=Cr.indexOf(e)?n:e}const nd=n=>typeof n=="number"&&Number.isFinite(n)&&n>0&&n<1e8?n:0;function id(n){const e=ed();try{const t=JSON.parse(n.read()||"null");if(!t||typeof t!="object")return e;const i=t.version!==2;for(const s of["credits","wave","xp","tokens","checkins","reserves"])e[s]=In(t[s]);for(const s of["mute","dark","reduced","overclock","bolt"])e[s]=t[s]===!0;Number.isFinite(t.volume)&&(e.volume=Math.max(0,Math.min(1,t.volume))),Number.isFinite(t.sensitivity)&&(e.sensitivity=Math.max(.4,Math.min(1.8,t.sensitivity))),e.radio=t.radio!==!1;for(const s of Object.keys(e.stats))e.stats[s]=In(t.stats?.[s]);e.day=sa(t.day),e.week=sa(t.week),e.unlocked=In(t.unlocked,ei.length),i&&(e.unlocked=Math.min(e.unlocked,4),e.xp=e.unlocked*260,e.checkins=e.day?1:0),e.level=Math.min(In(t.level),e.unlocked,ei.length-1);for(const s of Object.keys(e.gear))e.gear[s]=In(t.gear?.[s],s==="suit"?4:1);for(let s=0;s<ei.length;s++){const r=t.records?.[s];if(!nd(r?.time)||!Cr.includes(r.rank)||i&&s>=5)continue;const a=i&&s===4?9:s;e.records[a]={time:r.time,rank:r.rank},e.board.bestGrade=Va(e.board.bestGrade,r.rank),(!e.board.fastest||r.time<e.board.fastest)&&(e.board.fastest=r.time)}if(Array.isArray(t.awards))for(const s of t.awards)Number.isInteger(s)&&$o[s]&&!(i&&s===13)&&An(e,s);if(i)e.board.clears=Object.keys(e.records).length,e.board.restored=e.board.clears;else{for(const s of["weeklyScore","restored","cleaned","clears"])e.board[s]=In(t.board?.[s]);Cr.includes(t.board?.bestGrade)&&(e.board.bestGrade=Va(e.board.bestGrade,t.board.bestGrade)),sa(t.daily?.day)===e.daily.day&&(e.daily.contract=t.daily.contract===!0,e.daily.counts=bn.map((s,r)=>In(t.daily?.counts?.[r],s[1])),e.daily.claimed=bn.map((s,r)=>t.daily?.claimed?.[r]===!0&&e.daily.counts[r]===s[1]));for(const s of Xo)for(let r=0;r<ei.length;r++){const a=s+r,o=In(t.partial?.[a],1e4);o&&(e.partial[a]=o)}if(Array.isArray(t.trades))for(const s of t.trades)rh.includes(s)&&!e.trades.includes(s)&&e.trades.push(s);for(const s of us){const r=In(t.look?.[s],is[s].length-1);Yo(e,s,r)&&(e.look[s]=r)}}}catch{n.failed=!0}return e}function An(n,e){return n.awards.includes(e)?!1:(n.awards.push(e),!0)}function sd(n,e){if(!ka[e])return!1;const[t,,,i]=ka[e],s=n.gear[t],r=i+s*70;return s>=(t==="suit"?4:1)||r>n.credits?!1:(n.credits-=r,n.gear[t]++,An(n,10),n.gear.suit===4&&An(n,11),!0)}function Yo(n,e,t){const i=Vs[e][t];return t===0||(i<0?n.checkins>=-i:i>0?ci(n)>=i:n.trades.includes(e+"."+t))}const ah=n=>rh.every(e=>n.trades.includes(e));function rd(n){return n.tokens<1||!ah(n)?!1:(n.tokens--,n.credits+=100,!0)}function ad(n,e,t,i){if(!us.includes(e)||!Number.isInteger(t)||!is[e][t])return!1;if(!Yo(n,e,t)){if(!i||Vs[e][t]!==0||n.tokens<1)return!1;n.tokens--,n.trades.push(e+"."+t)}return n.look[e]=t,!0}function od(n,e=li()){if(e<=n.day)return"";n.day=e;const t=n.checkins++%7;if(t===0||t===3)n.credits+=t===0?100:250;else if(t===1)n.overclock?n.reserves++:n.overclock=!0;else if(n.checkins>7)return n.tokens++,"1 paint token";return nh[t]}function di(n,e=li()){return n.daily.day!==e&&(n.daily=ih(e)),n.daily}const Ga=n=>di(n).counts.filter((e,t)=>e>=bn[t][1]).length;function ld(n,e){const t=di(n);if(!bn[e]||t.claimed[e]||t.counts[e]<bn[e][1])return"";t.claimed[e]=!0,n.credits+=bn[e][2];const i=t.claimed.every(Boolean);return i&&n.tokens++,"+"+bn[e][2]+" SC"+(i?" · 1 paint token":"")}const Wa=new WeakSet;function cd(n,e){const t=e.revived?"C":e.heat<.55&&e.peak<40?"S":e.heat<.78&&e.peak<75?"A":"B";if(Wa.has(e))return{amount:0,grade:t};Wa.add(e);const i=80+e.level*40+{S:50,A:30,B:15,C:0}[t],s=Math.floor(i*(e.mode==="hardcore"?1.8:e.mode==="zen"?.6:1))+e.bonus;if(n.credits+=s,e.mode==="story"){const o=n.records[e.level];(!o||e.time<o.time)&&(n.records[e.level]={time:e.time,rank:t}),e.level===n.unlocked&&(n.unlocked=Math.min(ei.length,e.level+1)),(!n.board.fastest||e.time<n.board.fastest)&&(n.board.fastest=e.time),n.unlocked===ei.length&&An(n,13)}e.mode==="endless"&&(n.wave=Math.max(n.wave,e.wave),e.wave>=3&&An(n,14)),n.board.clears++,n.board.cleaned+=e.spills.filter(o=>o.clean).length,n.board.restored+=e.sealed+e.secured+e.stations.filter(o=>o.done).length+e.spills.length,n.board.bestGrade=Va(n.board.bestGrade,t);const r=di(n),a=[e.spills.filter(o=>o.clean).length,e.secured,+(e.peak<25&&e.mode!=="zen"&&!e.revived),1];return r.counts=r.counts.map((o,l)=>Math.min(bn[l][1],o+a[l])),An(n,6),e.time<35&&An(n,7),e.peak<20&&e.mode!=="zen"&&An(n,8),t==="S"&&An(n,9),{grade:t,amount:s}}const Cl=new WeakMap;function hd(n,e){const t=e.outcome==="clear",i=e.mode+e.level,s=ci(n),r=[];if(!e.outcome||Wa.has(e))return{grade:"",amount:0,xp:0,unlocks:r};!n.bolt&&e.stations.some(p=>p.kind==="bolt"&&p.done)&&(n.bolt=!0,r.push("BOLT repaired"));const a=e.mode==="story"&&!n.records[e.level],{grade:o,amount:l}=t?cd(n,e):{grade:"",amount:0},c=Math.round((200+e.level*45+e.bonus*.5)*(e.mode==="hardcore"?1.5:e.mode==="zen"?.55:1)),h=t?c+(a?60:0):Math.floor(c*.35*e.progress),u=Math.max(n.partial[i]||0,Cl.get(e)||0),d=Math.max(0,h-u);if(t?delete n.partial[i]:n.partial[i]=Math.max(u,h),Cl.set(e,Math.max(u,h)),n.xp+=d,t&&e.mode==="daily"&&!di(n).contract&&(n.daily.contract=!0,n.tokens++,r.push("Daily contract · 1 paint token")),t&&e.mode==="weekly"&&e.weekly===qr()){const p=Math.max(1,Math.round(5e3+100*e.spills.length-e.time*5-e.peak*10));n.week!==Rr()&&(n.board.weeklyScore=0,n.week=Rr(),n.tokens+=2,r.push("Weekly · 2 paint tokens")),n.board.weeklyScore=Math.max(n.board.weeklyScore,p)}for(let p=s+1;p<=ci(n);p++){const g=sh(p);g.includes("1 paint token")&&n.tokens++,r.push("Lv "+p+" · "+g.join(" + "))}return{grade:o,amount:l,xp:d,unlocks:r}}const ud=["The incident","Silent systems","The investigation","Critical state","Final containment"],ts=[["EVA","Everyone is out. Start with the green spill. I’ll keep the door open.","The hall is clear. The turbines are still getting a shutdown signal."],["Reed","I cut power to the fans, but the stop orders keep coming. Check the drive.","The drive is running. A maintenance robot carried the last backup to the vault."],["EVA","BOLT is in here. Pulse your scanner to find the hidden residue and repair him.","BOLT saved seven minutes of data. The last file is a voice memo from Chief Reed."],["Reed","If you hear this, follow the service lights. My terminal went dark at 03:12.","Two clocks disagree. The backup thinks the tunnel is still under repair."],["EVA","BOLT found a trail of yellow dust. Use the vacuum to clear the intake.","The intake is clear. BOLT recovered a tag marked HELIOS TEST RUN."],["Reed","That tag belongs to a training drill. Someone left the simulator connected.","The drill replayed an old fault. It sent real stop orders to every wing."],["EVA","The pumps are offline. Drain the basement so we can reach the tower.","The water is falling. Reed’s last override is waiting on the upper deck."],["Reed","Take the lift. The tower console can tell the drill from the real alarms.","Override accepted. Control is isolated, but the emergency loop is still running."],["EVA","One last echo. Restore the control room and I can end the drill.","The false alarms have stopped. One real emergency remains in the dome."],["EVA","The crew is at the perimeter. Give them a reason to come home.","HELIOS is stable. Reed is at the gate. BOLT has already started polishing the welcome sign."]],dd=["Foam & recovery","Turbine drive","Pulse & rescue","Work lights","Dust extraction","Chemical wash","Drain pumps","Freight lift","Power relays","Final containment"],Xa={story:"Project HELIOS",endless:"Endless Meltdown",zen:"Zen Cleanup",daily:"Daily Contract",rush:"Emergency Rush",hardcore:"Hardcore Shift",weekly:"Weekly Challenge"};function oh(n){return n.mode==="story"?ei[n.layout]:n.mode==="weekly"?$r[n.weekly]:Xa[n.mode]+(n.mode==="endless"?" · Wave "+n.wave:"")}function fd(n,e,t,i){const s=Math.floor(Date.now()/864e5),r=n==="endless"?(t+8)%10:n==="daily"?1+s%9:n==="weekly"?[3,4,6,2,7][i]:e,a=n==="daily"?s:Math.floor(n==="weekly"?(s+3)/7:Math.random()*1e7);return{layout:r,seed:a}}function pd(n){return n.mode==="story"?ts[n.level].slice(0,2):["EVA",{zen:"No timer, no exposure. Take your time on every surface.",endless:"Another wave. The next hall opens as soon as this one is safe.",daily:"Today’s contract is live. Clear this site and check your daily tasks.",rush:"Short shift. Follow the arrow and watch the heat.",hardcore:"One suit. No second chance. Bring it home.",weekly:["Stay inside the work light and pulse for hazards.","A massive spill has spread across the site.","Two scrubbers are on duty. Let them cover the floor.","Keep your dose under twenty-five percent.","The storm is here. Pulse to find your way."][n.weekly],story:""}[n.mode]]}class md{constructor(){j(this,"voice");j(this,"shownAt",-1);j(this,"fired",!1);j(this,"skipped",!1);j(this,"current");j(this,"caption","")}clear(){this.voice&&"speechSynthesis"in window&&window.speechSynthesis.cancel(),this.voice=void 0}skip(){this.clear(),this.skipped=!0,document.getElementById("radio")?.setAttribute("hidden","")}speak(e,t,i){if(this.clear(),!(!i||!("speechSynthesis"in window)))try{const s=speechSynthesis.getVoices().filter(o=>o.localService&&/^en[-_]/i.test(o.lang)),r=s.find(o=>(e==="Reed"?/david|alex|mark|daniel/i:/zira|samantha|hazel|ava/i).test(o.name))||s[0];if(!r)return;const a=this.voice=new SpeechSynthesisUtterance(t);a.lang=r.lang,a.voice=r,a.pitch=e==="Reed"?.82:1.1,a.rate=1.06,a.volume=i*.8,speechSynthesis.speak(a)}catch{this.voice=void 0}}tick(e,t,i){const s=document.getElementById("radio");if(!s||(this.current!==e&&(this.current=e,this.shownAt=-1,this.fired=this.skipped=!1),this.skipped))return;if(!this.fired&&e.time>1.15){const[a,o]=pd(e);this.fired=!0,this.shownAt=e.time,this.caption="<b>"+a.toUpperCase()+"</b> "+o,i(),this.speak(a,o,t)}const r=this.shownAt>=0&&e.time-this.shownAt<6.2&&!e.incident&&e.radar<1.5;s.hidden=!r,r&&s.firstElementChild.innerHTML!==this.caption&&(s.firstElementChild.innerHTML=this.caption)}}const gd={Gift:gu,BookOpen:lu,Settings:Cu,Volume2:Fu,VolumeX:Ou,Layers:xu,Play:Tu,Wrench:zu,Info:vu,X:Bu,Check:hu,Lock:Mu,Clock3:fu,Pause:Eu,Radiation:wu,Trophy:Uu,ChevronRight:uu,ShieldCheck:Lu,Magnet:yu,ScanLine:Ru,Droplets:pu,Bot:cu,ShoppingCart:Du,Home:_u,RotateCw:Au,Video:Nu,Share2:Pu,Flame:mu,MapPin:Su,ClipboardCheck:du,Moon:bu,Activity:ou,TriangleAlert:Iu};function _d(n){return n.map(([e,t])=>"<"+e+" "+Object.entries(t).map(([i,s])=>i+'="'+s+'"').join(" ")+"/>").join("")}const wt=n=>`<svg class="ico i${n}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">${_d(gd[n])}</svg>`;function De(n,e,t,i="",s=e,r=!1){return`<button class="${i}" data-do="${n}" aria-label="${s}" ${r?"disabled":""}>${wt(t)}${e?"<span>"+e+"</span>":""}</button>`}const Gs='<svg class="coin" viewBox="0 0 36 38" aria-hidden="true"><path d="M18 1 34 10 34 28 18 37 2 28 2 10Z" fill="#ffa907" stroke="#803f02" stroke-width="2"/><path d="M18 2 33 10 33 26 18 34 3 26 3 10Z" fill="#ffda21" stroke="#fff69b" stroke-width="2.5"/><path d="M18 6 29 12 29 24 18 30 7 24 7 12Z" fill="#eb9001"/><path d="M23 12H13L11 14V22L13 24H23V20H16V16H23Z" fill="#fff684"/></svg>',ss=n=>Math.floor(n/60)+":"+String(Math.floor(n)%60).padStart(2,"0"),$a=n=>String(n+1).padStart(2,"0"),lh=n=>`<div class="cash" aria-label="${n.credits} Safety Credits">${Gs}${n.credits.toLocaleString("en-US")}</div>`;function vd(n){const e=qo(n),t=Ga(n)>di(n).claimed.filter(Boolean).length;return`<section class="home">
   <div class="topleft">${lh(n)}<button class="rank" data-do="board" aria-label="Personal bests"><b>LV ${ci(n)}</b><i><em style="width:${e.fraction*100}%"></em></i></button>${De("awards","","Trophy","square","Achievements")}</div>
   <div class="topright">${De("log","","BookOpen","square","Logbook")}${De("mute","",n.mute?"VolumeX":"Volume2","square",n.mute?"Unmute":"Mute")}${De("settings","","Settings","square","Settings")}</div>
   <div class="deck">
    <h1><img src="./mark.svg" alt="Core Sweep"><span><i></i>HAZMAT CONTAINMENT<i></i></span></h1>
    <button class="play" data-do="play"><i></i>${wt("Play")}${n.unlocked?"CONTINUE":"PLAY"}<i></i></button>
    <div class="tray">${De("modes","Modes","Play")}${De("sectors","Sectors","Layers")}${De("upgrades","Upgrades","Wrench")}${De("hq","HQ","Home")}</div>
    ${n.level>0||n.overclock?`<div class="selected">${wt("MapPin")}${Vn[n.level]}${n.overclock?" · Overclock":""}</div>`:""}
   </div>
   ${De("about","About","Info","about")}
   ${De("daily",n.day!==li()?"Daily reward":t?"Claim rewards":"Daily "+Ga(n)+"/4","Gift","daily "+(n.day===li()&&!t?"":"ready"))}
 </section>`}function Ut(n,e,t,i="",s=!0,r=""){return`<div class="shade"><section role="dialog" aria-modal="true" aria-label="${n}" class="panel ${i}"><header>${wt(e)}<h2>${n}</h2>${r}${s?De("back","","X","square close","Close"):""}</header><div class="content">${t}</div></section></div>`}const Mr=n=>'<div class="actions">'+n+"</div>",xd=`<p>Clean each patch. Use Foam on green residue, Pressure on crust, Vacuum on dust and Chemical on sludge. Scan to reveal hidden deposits. Move near a fuel cell, grab it, then load and latch the striped cask. Turn the red wheels to seal all leaks before the core overheats.</p>
<p>Watch your dose near spills, cells and vents. Incidents pay extra for fast repairs. At 70% of your suit limit, follow the gold arrows to the blue decon gate. Stay under the shower until your suit is clean. Use a pulse and keep your peak below 10% for double credits.</p>`;function Md(n,e,t){if(n==="sectors"||n.startsWith("pick-")){const i=n==="sectors"?"story":n.slice(5);return Ut(i==="story"?"Select sector":Xa[i],"Layers",'<div class="sectors">'+Vn.map((s,r)=>{const a=r>e.unlocked,o=e.records[r];return`<button ${a?"disabled":""} data-do="${i==="story"?"level:"+r:"run:"+i+"."+r}" class="${r===e.level?"picked":""}"><b>${$a(r)}</b><div>${s}<small>${dd[r]} ${a?"":o?" · "+ss(o.time)+" "+o.rank:""}</small></div>${wt(a?"Lock":r===e.level?"Check":"ChevronRight")}</button>`}).join("")+"</div>","wide facility",!0,"<strong>"+e.unlocked+"/10</strong>")}switch(n){case"modes":{const i=[["story","Layers","sectors",e.unlocked+"/10 sectors restored"],["zen","Droplets","pick-zen","Just clean · no heat or dose"],["daily","ClipboardCheck","deploy:daily",di(e).contract?"Cleared today · replay for SC":"First clear today · 1 paint token"],["weekly","Clock3","week",$r[qr()]+" · earn paint"],["rush","Flame","pick-rush","Fast heat, frequent incidents"],["hardcore","Radiation","pick-hardcore","High exposure · no revives"],["endless","Activity","deploy:endless",e.unlocked<10?"Complete sector 10 to unlock":"Best wave "+e.wave]];return Ut("Game modes","Play",'<div class="modegrid">'+i.map(([s,r,a,o])=>`<button data-do="${a}" ${s==="endless"&&e.unlocked<10?"disabled":""}>${wt(r)}<span>${Xa[s]}<small>${o}</small></span>${wt(s==="endless"&&e.unlocked<10?"Lock":"ChevronRight")}</button>`).join("")+"</div>","wide")}case"story":return Ut("Project HELIOS","BookOpen","<p>03:12 · The crew has evacuated. EVA, the facility computer, has one engineer left on site. Follow Chief Marcus Reed’s transmissions to find out what stopped the plant.</p>"+Vn.slice(0,Math.min(10,e.unlocked+1)).map((i,s)=>`${s%2?"":"<h3>Act "+(1+s/2)+" · "+ud[s/2]+"</h3>"}<p><b>${$a(s)} · ${i} / ${ts[s][0]}</b><br>${ts[s][1]}${e.unlocked>s?" "+ts[s][2]:""}</p>`).join(""),"wide archive");case"upgrades":return Ut("Upgrades","Wrench",ka.map(([i,s,r,a],o)=>{const l=e.gear[i],c=l>=(o===2?4:1),h=a+l*70;return`<div class="row">${wt(["Droplets","Magnet","ShieldCheck","ShoppingCart","Bot"][o])}<div>${s}${o===2?" Mk "+["I","II","III","IV","V"][l]:""}<small>${r}</small></div><button data-do="buy:${o}" ${c||h>e.credits?"disabled":""}>${c?wt("Check")+" Fitted":Gs+h}</button></div>`}).join(""),"wide shop",!0,lh(e));case"awards":return Ut("Achievements","Trophy",'<div class="awards">'+$o.map(([i,s],r)=>`<div class="${e.awards.includes(r)?"won":""}">${wt(e.awards.includes(r)?"Trophy":"Lock")}<div>${i}<small>${s}</small></div></div>`).join("")+"</div>","wide",!0,`<strong>${e.awards.length}/15</strong>`);case"log":return Ut("Facility safety logbook","BookOpen","<h3>Safety protocol</h3>"+xd+"<h3>Controls</h3><p>"+(t?"Move with the left stick. Hold Wash to aim automatically or drag to aim. Tap the tool name to switch. Tap Use to operate equipment and Scan to locate hazards.":"Move with WASD or arrows. Hold left click to wash. Q changes tools. R skips a radio message. Use E or right click to operate equipment. Space scans for hazards. Esc pauses.")+"</p>"+Mr(De("story","HELIOS files","Layers")+De("records","Shift records","Clock3")),"log");case"records":return Ut("Shift records","Clock3",Vn.map((i,s)=>`<div class="row"><div>${i}</div>${e.records[s]?ss(e.records[s].time)+" · "+e.records[s].rank+De("share:"+s,"","Share2","square","Share "+i):"—"}</div>`).join(""),"records");case"about":return Ut("About","Info","<h3>Core Sweep · Hazmat Containment</h3><p>Suit up as the engineer on duty across ten reactor sectors. Finish the Main Containment Dome to unlock an endless shift with shrinking time limits.</p><p>Version 2.0 · Built with Three.js. All scenarios are fictional.</p>"+De("log","Safety logbook","BookOpen","full"));case"settings":return Ut("Settings","Settings",`<label>Audio volume <input type="range" data-value="volume" min="0" max="1" step=".01" value="${e.volume}"></label><label>${t?"Stick":"Aim"} sensitivity <input type="range" data-value="sensitivity" min=".4" max="1.8" step=".05" value="${e.sensitivity}"></label>`+["mute","reduced","dark","radio"].map((i,s)=>`<button class="setting" role="switch" aria-checked="${e[i]}" data-do="toggle:${i}">${wt(["VolumeX","Activity","Moon","Volume2"][s])}${["Mute audio","Reduce motion & flashes","Dark theme","Local radio voice"][s]}<i></i></button>`).join(""));case"pause":return Ut("Shift paused","Pause",De("resume","Resume","Play","primary full")+Mr(De("settings","Settings","Settings")+De("log","Logbook","BookOpen"))+Mr(De("retry","Restart","RotateCw")+De("home","Main menu","Home")),"pause",!1)}return Pd(n,e)}function yd(n,e,t,i,s,r,a,o,l,c){const h=n.outcome==="clear",u=h?"Sector contained":n.outcome==="heat"?"Core overheated":"Suit overload",d=(S,E,x=0)=>`<div class="bonus"><b>${E}</b>${i?De(S,"Video","Video","ad","Watch ad for "+E):""}${x?De(S+":credits",x+" SC","ShieldCheck","ad","Spend "+x+" credits on "+E,r.credits<x):""}</div>`,p=(i&&h&&!s?d("double","2× Safety Credits"):"")+(!h&&!n.revived&&n.mode!=="hardcore"?d("revive","Instant suit decon + continue",75):"")+(r.overclock?"":d("boost","Overclock foam for next sector",60)),g=n.mode==="endless"?"Wave "+(n.wave+1):n.mode==="story"?n.level===9?"Start Endless":"Next · "+Vn[n.level+1]:["daily","weekly"].includes(n.mode)?"Choose mode":"Next shift",_=qo(r),m=Ga(r)-di(r).claimed.filter(Boolean).length,f=h&&l&&c?`<div class="compare"><figure><img alt="Before cleanup" src="${l}"><figcaption>Before</figcaption></figure><figure><img alt="After cleanup" src="${c}"><figcaption>After</figcaption></figure></div>`:"";return Ut(u,h?"ShieldCheck":"TriangleAlert",`<div class="result"><b>${h?e:Math.floor(n.progress*100)+"%"}</b><div><h3>${oh(n)}</h3><small>${ss(n.time)} elapsed · ${Math.floor(n.peak)}% peak dose</small>${h?`<strong>${Gs} +${t*(s?2:1)}</strong>`:n.outcome==="heat"?"Seal all hazards before the timer expires.":"Use the blue shower to purge your suit."}</div></div>`+f+(h&&n.mode==="story"?'<div class="debrief">'+ts[n.level][2]+"</div>":"")+`<div class="xpnotes"><b>LV ${ci(r)} · +${a} XP</b> ${o.length?o.join(" · "):_.remaining?_.remaining+" XP to "+_.next:"Max rank"}</div>`+De(h?"next":"retry",h?g:"Try again",h?"ChevronRight":"RotateCw","primary full")+Mr(De("home","Menu","Home")+(h&&n.mode==="story"?De("share:"+n.level,"Share best","Share2"):h?De("daily","Daily","Gift"):"")+De("upgrades","Upgrades","Wrench"))+(p?'<div class="rewards"><small>Optional bonuses · '+r.credits+" SC available</small>"+p+"</div>":""),"finish",!1,h&&m>0?De("daily","Claim "+m,"Gift","quickclaim","Claim daily rewards"):"")}function ch(n){return`<div class="hud ${n?"touch":""}"><div class="status card"><h3 id="location"></h3>
 <div class="barline">Cleanup <b id="percent"></b></div><div class="track"><i id="clean"></i></div>
 <div class="jobs"><span>${wt("Radiation")}<b id="rods"></b> Cells</span><span>${wt("Settings")}<b id="valves"></b> Valves</span><span>${wt("Wrench")}<b id="stations"></b></span></div></div>
 <div class="timer card">${wt("Flame")}<b id="time"></b><small id="heat"></small></div>
 <div class="topright">${De("pause","","Pause","square","Pause")}</div>
 <div class="dose card"><div>${wt("Radiation")} Suit dose <b id="dose"></b></div><div class="track"><i id="rad"></i></div></div>
 <div class="hints"></div><div class="radar" hidden><canvas width="220" height="220" aria-label="Geiger scan"></canvas></div><div class="task"><span id="hint"></span><i id="work"></i></div>
 <div id="radio" hidden><span></span>${De("silence","","X","off","Skip radio")}</div>
 <div id="incident" hidden></div>
 ${De("tool","Foam","RotateCw","tools","Switch tool")}
 ${n?`<div id="stick"><i></i></div><div class="buttons">${De("use","Use","Magnet")}${De("scan","Scan","ScanLine")}${De("foam","Wash","Droplets")}</div>`:'<div class="guide"><span><kbd>WASD</kbd> Move</span><span><kbd>LMB</kbd> Spray</span><span class="useguide"><kbd>E / RMB</kbd> Use</span><span><kbd>Space</kbd> Scan</span></div>'}
 </div>`}function Yr(n,e){const t=n.game,i=v=>document.querySelector(v),s=(v,C)=>{const D=i("#"+v);D.textContent!==C&&(D.textContent=C)};s("location",(t.mode==="endless"?"W"+t.wave:$a(t.level))+" / "+Vn[t.layout]);const r=Math.floor(100*t.cleanup)+"%",a=Math.floor(t.dose)+"%";s("percent",r),i("#clean").style.width=r,s("rods",t.secured+"/"+t.rods.length),s("valves",t.sealed+"/"+t.valves.length),s("stations",t.stations.filter(v=>v.done).length+"/"+t.stations.length);for(const[v,C]of[["stations",t.stations.length],["valves",t.valves.length],["rods",t.rods.length]])i("#"+v).parentElement.hidden=!C;i(".jobs").hidden=!t.stations.length&&!t.rods.length&&!t.valves.length;const o=t.dose>=t.doseLimit*.7;s("dose",t.doseLimit===100?a:Math.floor(t.dose)+" / "+t.doseLimit),i(".dose").hidden=t.mode==="zen",i("#rad").style.width=Math.min(100,t.dose/t.doseLimit*100)+"%",s("time",t.mode==="zen"?"Zen":ss(Math.ceil(t.remaining))),s("heat",t.mode==="zen"?"":Math.floor(t.heat*100)+"%"),i(".timer").classList.toggle("hot",t.heat>.78),i(".dose").classList.toggle("hot",o);const l=t.radar>1.5,c=t.action,h=t.focus,u=e?"Use":"E";i(e?'[data-do="use"]':".useguide").hidden=t.mode==="zen"&&!t.stations.length;const d=t.mode==="story"&&t.level===0&&t.time<10&&t.cleanup<1&&!t.spraying&&!t.carry.length&&!t.inside&&!o,p=t.aimed,g=t.messageUntil>t.time&&!o?t.message:d?e?"Hold Wash to clean the spill":"Hold left click on the green spill":t.hint;s("hint",g),i(".task").classList.toggle("urgent",o),i("#work").style.width=(t.spraying&&p&&!p.hidden?p.progress*100:0)+"%";const _=i(".tools"),m=(e?"":"Q · ")+t.tool;_.hidden=t.available.length<2,_.lastElementChild.textContent!==m&&(_.lastElementChild.textContent=m),_.classList.toggle("switch",g.startsWith("Switch"));const f=t.incident;i("#incident").hidden=!f,f&&s("incident",f.title+" · "+Math.ceil(f.until-t.time)+"s — "+f.hint),e&&(i('[data-do="scan"] span').textContent=t.radar>0?Math.ceil(t.radar)+"s":"Scan");const S=i(".radar");if(S.hidden=!l,l){const v=S.querySelector("canvas").getContext("2d"),C=(D,B,V)=>{v.fillStyle=B,v.beginPath(),v.arc(110+D.x/t.width*96,110+D.z/t.depth*96,V,0,Math.PI*2),v.fill()};v.clearRect(0,0,220,220),v.strokeStyle="#78b7ca58";for(let D=0;D<220;D+=22)v.beginPath(),v.moveTo(D,0),v.lineTo(D,220),v.moveTo(0,D),v.lineTo(220,D),v.stroke();t.spills.forEach(D=>{!D.clean&&!D.hidden&&C(D,"#57ff72",11)}),t.rods.forEach(D=>{D.state==="loose"&&C(D,"#ffde26",7)}),t.valves.forEach(D=>{D.sealed||C(D,"#ff6255",8)}),t.stations.forEach(D=>{(!D.done||D.kind==="lift")&&C(D,"#e9b7ff",7)}),t.incident&&C(t.incident,"#ff692b",12),C(t.gate,"#37eeff",10),t.mode!=="zen"&&C(t.cask,"#a2b5cd",9),C(t.player,"#101823",10),C(t.player,"#fff",7)}const E=i(".hints"),x=[];let A=0;function T(v,C,D,B,V=!1){if(!V&&!l&&h!==v&&c?.point!==v)return;const X=n.project(v,C);if(X.x<4||X.x>96||X.y<12||X.y>81)return;let $=E.children[A++];$||($=document.createElement("div"),E.append($)),$.className=B,x.push({node:$,x:innerWidth*X.x/100,y:innerHeight*X.y/100,priority:c?.point===v?3:h===v?2:V?1:0});const I=c?.point===v?u+" · "+c.name:l?D+" "+Math.ceil(ut(v,t.player))+"m":D;$.textContent!==I&&($.textContent=I)}const w=t.mode==="story"&&t.level===0&&t.time<10;for(o&&T(t.gate,3.62,"Shower","mint",!0),t.mode!=="zen"&&(!t.closed||t.secured<t.rods.length)&&T(t.cask,2.4,"Lead cask","gold",w||t.carry.length>0),t.rods.forEach(v=>{v.state==="loose"&&T(v,1.03,v.grade?"High-grade":"Fuel cell","mint",w)}),t.valves.forEach(v=>{v.sealed||T(v,2.08,"Valve","coral")}),t.stations.forEach(v=>{(!v.done||v.kind==="lift")&&T(v,2,v.name,"gold")}),t.incident&&T(t.incident,2.2,t.incident.title,"coral",!0),l&&t.spills.forEach(v=>{!v.clean&&!v.hidden&&T(v,v.height+.64,v.tool,"mint")});E.children.length>A;)E.lastElementChild.remove();if(!A)return;const P=Array.from(document.querySelectorAll(".hud .card,.hud .topright,.hud #stick,.hud .buttons button,.hud .tools,.task,#radio,#incident,.guide,.radar,#toast"),v=>v.getBoundingClientRect()).filter(v=>v.width>0),y=x.map(v=>({...v,w:v.node.offsetWidth,h:v.node.offsetHeight})).sort((v,C)=>C.priority-v.priority);for(const{node:v,x:C,y:D,w:B,h:V,priority:X}of y){const $=Math.min(innerWidth-B-5,Math.max(5,C-B/2)),I=X?[0,-1,1,-2,2,-3,3]:[0,-1,1];let F=!1;for(const H of I){const q=D-V+H*(V+7);if(q<5||q+V>innerHeight-8)continue;const J=new DOMRect($,q,B,V);if(!P.some(ee=>J.left<ee.right+3&&J.right>ee.left-3&&J.top<ee.bottom+6&&J.bottom>ee.top-6)){v.style.left=$+B/2+"px",v.style.top=q+V+"px",v.style.setProperty("--arrow",Math.max(8,Math.min(B-8,C-$))+"px"),P.push(J),F=!0;break}}v.style.visibility=F?"visible":"hidden"}}const Ei=n=>"#"+n.toString(16).padStart(6,"0"),It=(n,e)=>Array.from({length:n},(t,i)=>e(i)).join(""),Ce=(n,e,t,i,s,r=2)=>`<rect x="${n}" y="${e}" width="${t}" height="${i}" rx="${r}" fill="${s}"/>`,pn=(n,e,t,i)=>`<circle cx="${n}" cy="${e}" r="${t}" fill="${i}"/>`,yr=(n,e,t)=>`<path d="${n}" fill="none" stroke="${e}" stroke-width="${t}"/>`,qa=(n,e)=>`<path d="${n}" fill="${e}"/>`,qe=(n,e,t,i,s,r=4)=>Ce(n-2,e-2,t+4,i+4,"#07192b",r+2)+Ce(n,e,t,i,s,r)+Ce(n,e,t,i,"url(#hq-sheen)",r),St="#0c2235",ti="#a6c6d4",dn="#4efbef",Sr="#ffbb23",hh=`<defs>
 <linearGradient id="hq-floor" x1="0" x2="0" y2="1"><stop stop-color="#36546a"/><stop offset="1" stop-color="#0a1c2f"/></linearGradient>
 <linearGradient id="hq-wall" x1="0" x2="0" y2="1"><stop stop-color="#112237"/><stop offset="1" stop-color="#47677c"/></linearGradient>
 <linearGradient id="hq-sheen" x1="0" x2="0" y2="1">
 <stop stop-color="#fff" stop-opacity=".5"/><stop offset=".08" stop-color="#fff" stop-opacity=".14"/><stop offset=".09" stop-color="#fff" stop-opacity="0"/>
 <stop offset=".78" stop-color="#102b40" stop-opacity=".07"/><stop offset=".8" stop-color="#091a2b" stop-opacity=".17"/><stop offset="1" stop-color="#07192b" stop-opacity=".4"/></linearGradient>
 <radialGradient id="hq-light"><stop stop-color="#06efff" stop-opacity=".46"/><stop offset="1" stop-color="#3dcdff" stop-opacity="0"/></radialGradient>
 <pattern id="hq-caution" width="22" height="20" patternUnits="userSpaceOnUse"><path fill="#152536" d="M0 0h22v20H0z"/><path fill="#ffb713" d="M10 0h11L11 20H0Z"/></pattern>
 </defs>`;function Sd(n,e,t){const i=[It(3,s=>`<path transform="rotate(${120*s})" d="M-2 -3 -6 -11A12 12 0 0 1 6 -11L2 -3Z"/>`)+pn(0,0,2.7,St),'<path d="M2 -12 -8 2H-1L-3 12 9 -3H1Z"/>','<path d="M0 -12 3 -4 12 -4 5 2 7 10 0 6 -7 10 -5 2 -12 -4 -3 -4Z"/>',Ce(-10,-6,20,14,St,4)+Ce(-6,-3,3,6,dn)+Ce(3,-3,3,6,dn)+Ce(-2,-11,4,6,St)];return`<g transform="translate(${e} ${t})" fill="${St}">${pn(0,0,16,St)}${pn(0,0,14,Ei(jt.sticker[n]))}${i[n]}</g>`}function uh(n,e=1,t=0,i=0){const s=Ei(jt.skin[n.skin]),r=Ei(jt.pack[n.pack]),a=Ei(jt.visor[n.visor]),o=Ei(jt.nozzle[n.nozzle]),l=n.skin===9?Sr:ti,c=h=>qe(h,192,45,51,s,8)+Ce(h,215,45,7,l)+qe(h-5,232,53,23,St,7)+Ce(h-4,234,50,3,"#547287");return`<g transform="translate(${t} ${i}) scale(${e})">
 <ellipse cx="134" cy="253" rx="101" ry="13" fill="#04142188"/>
 ${c(77)}${c(137)}
 ${qe(33,96,31,87,r,10)}${qe(40,88,17,10,St)}${Ce(31,123,34,10,St)}${Ce(31,163,34,10,St)}
 ${qe(69,113,119,89,s,12)}${Ce(70,181,118,17,St)}${qe(126,181,32,17,l)}
 ${qe(97,110,17,72,St)}${qe(161,110,17,72,St)}${qe(116,137,45,30,St)}
 ${Ce(122,143,31,5,dn)}${It(4,h=>Ce(122+h*8,154,5,6,h===3?"#293f54":dn))}
 ${qe(189,129,37,50,s,10)}${Ce(189,159,37,7,l)}${qe(184,173,40,28,St,8)}
 ${qe(52,5,150,117,s,26)}${Ce(59,28,20,71,"#0003",7)}
 ${qe(65,25,143,85,"#112330",20)}${qe(73,31,128,68,a,17)}
 ${qa("M81 75V47Q81 37 94 37H166L128 57H101Z","#defaff54")}
 ${yr("M85 53Q85 40 100 40H125","#d8fcff",5)}
 ${yr("M181 43H188V77","#7ae1fc77",4)}
 ${qe(48,45,21,40,l,6)}${qe(121,87,51,34,"#2a3d4c",9)}
 ${It(4,h=>Ce(128+10*h,93,6,21,"#061622"))}
 ${[85,190].map(h=>pn(h,100,19,St)+pn(h,100,14,l)+pn(h,100,11,"#0e1e2c")+It(3,u=>Ce(h-7,94+u*5,14,2,"#688396"))).join("")}
 ${yr("M36 143Q-2 225 77 197","#091924",12)}
 ${qe(47,126,43,63,s,9)}${Sd(n.sticker,67,146)}${Ce(47,169,43,9,l)}
 <g transform="translate(80 196) rotate(-7)">
 ${qe(44,2,25,37,St)}${qe(21,-20,74,37,o,9)}${Ce(32,-11,46,13,"url(#hq-caution)")}
 ${qe(92,-12,77,24,l)}${qe(111,-14,14,28,St)}${qe(137,-14,9,28,dn)}
 ${qe(160,-10,27,20,St)}${Ce(179,-10,6,20,dn)}
 ${qe(-7,-12,41,26,St,7)}
 </g>
 ${qe(59,180,40,32,"#223444",9)}
 </g>`}function dh(n,e,t,i=1,s=!0){const r=Ei(jt.robot[n.robot]),a=s?dn:"#ff7947";return`<g transform="translate(${e} ${t}) scale(${i})"><ellipse cx="51" cy="82" rx="63" ry="10" fill="#020d20a8"/>
 ${qe(46,-5,8,24,ti)}${pn(50,-6,7,St)}${pn(50,-6,4,a)}
 ${qe(0,40,102,38,"#374e61",15)}${qe(9,8,84,54,r,14)}${qe(16,15,70,36,St,11)}
 ${Ce(31,24,8,17,a,3)}${Ce(63,24,8,17,a,3)}
 ${Ce(39,60,24,6,a)}${[1,77].map(o=>qe(o,56,24,25,St,7)+Ce(o+4,62,16,7,ti)).join("")}
 ${It(11,o=>Ce(26+o*4.6,75,4,9,ti))}
 </g>`}function bd(n,e=!1){return`<svg viewBox="0 0 320 302" aria-hidden="true">${hh}
 ${Ce(0,0,320,302,"url(#hq-wall)")}${pn(160,140,180,"url(#hq-light)")}
 ${It(7,t=>Ce(8,t*40+15,t%2===0?19:8,2,"#6690a4")+Ce(t%2===0?293:304,t*40+15,18,2,"#6690a4"))}
 ${Ce(0,278,320,24,"#0c2134")}${Ce(0,278,320,4,dn)}
 ${e?dh(n,44,69,2.25):uh(n,1,21,16)}
 </svg>`}function Ed(n){const e=n.unlocked,t=e>0?dn:"#918d78",i=(h,u,d,p)=>qe(h,u,d,p,"#223346"),s=It(3,h=>qe(53+h*39,79,32,105,h===1?Ei(jt.skin[n.look.skin]):"#587387",5)+It(3,u=>Ce(58+h*39,87+u*5,20,2,"#1b3046"))+Ce(58+h*39,129,5,16,ti)),r=It(12,h=>Ce(h*80,1,78,176,"url(#hq-wall)",1)+Ce(h*80+8,35,60,2,"#567689")),a=It(5,h=>i(33+190*h,10,129,15)+Ce(38+190*h,13,119,8,h*2<e?t:"#415463")+(h*2<e?pn(95+h*190,19,108,"url(#hq-light)"):"")),o=It(10,h=>Ce(396+h%5*34,72+Math.floor(h/5)*30,25,25,h<e?"#35eea7":h===e?"#ffbf13":"#43647c",3)+pn(408+h%5*34,84+Math.floor(h/5)*30,5,h<e?"#008c66":"#193951")),l=It(5,h=>{const u=587+h*34,d=108;return h<n.awards.length/3?qa(`M${u} ${d}h22l-4 17h-4v8h6v6h-18v-6h6v-8h-4Z`,h<3?Sr:dn)+Ce(u+3,d+1,16,3,"#fff9be"):Ce(u+1,d+25,20,5,"#486779")}),c=n.bolt||!!n.gear.bot;return`<svg viewBox="0 0 960 314" aria-hidden="true">${hh}
 ${r}${a}${Ce(0,175,960,139,"url(#hq-floor)")}
 ${It(13,h=>yr("M"+80*h+" 175L"+(80*h+(h-6)*22)+" 314","#0e2336",2))}
 ${It(5,h=>Ce(0,177+Math.pow(h,1.6)*14,960,2,"#091e2e"))}
 ${[7,183,356,562,757,932].map(h=>i(h,0,20,190)+Ce(h+5,5,10,140,"#5d8198")+Ce(h,85,20,14,"url(#hq-caution)")).join("")}
 ${i(45,69,130,124)}${s}${Ce(50,71,120,4,t)}
 ${i(213,73,135,70)}${It(5,h=>Ce(226+h*23,85,15,39,h<n.gear.suit+1?Sr:"#52606a"))}
 ${qe(209,140,142,65,"#345870")}${qe(204,136,152,11,ti)}${It(2,h=>i(218,154+h*20,121,15)+Ce(251,158+h*20,54,4,ti))}
 ${i(375,60,180,77)}${o}${qe(404,137,126,62,"#366184")}${Ce(416,149,103,12,"url(#hq-caution)")}
 ${i(581,91,174,64)}${l}${qe(581,142,174,10,ti)}${i(782,48,137,148)}
 ${It(5,h=>Ce(790,75+h*21,118,18,c?"#44647e":"#202e42"))}
 ${Ce(787,55,127,9,c?dn:"#ff964a")}
 ${qa("M780 192H915L944 240H764Z",St)}${Ce(763,237,181,8,"url(#hq-caution)")}
 ${e>1?qe(29,224,61,45,"#b5782b")+Ce(31,243,57,13,"url(#hq-caution)"):""}
 ${e>=5?qe(698,222,64,35,"#e08b34")+qe(698,183,54,34,"#576a8c"):""}
 ${e>=8?Ce(53,199,860,3,dn):""}
 ${e===10?It(10,h=>pn(50+h*94,29,5,Sr)):""}
 ${uh(n.look,.59,385,130)}
 ${dh(n.look,810,149,.9,c)}
 </svg>`}const fh=new WeakMap,ph=n=>`<span class="hq-tokens" title="Paint tokens">${wt("Droplets")}${n.tokens}</span>`,mh=n=>`<span class="hq-tokens">${Gs}${n.credits.toLocaleString("en-US")}</span>`,jo=(...n)=>'<div class="actions">'+n.join("")+"</div>";function Td(n){const e=qo(n),t=ci(n);return Ut("Maintenance HQ","Home",`<div class="hq-rank"><b>Lv ${t} · ${e.title}</b><div class="hq-meter"><i style="width:${100*e.fraction}%"></i></div><span>${n.xp.toLocaleString("en-US")} XP</span></div>
 <div class="hq-room">
 ${Ed(n)}
 <div class="hq-stations">
 ${De("locker","Locker","ShieldCheck")}
 ${De("upgrades","Workshop","Wrench")}
 ${De("sectors","Map","MapPin")}
 ${De("awards","Trophies","Trophy")}
 ${De("garage","Garage","Bot")}
 </div>
 </div>
 <div class="hq-next"><span>${n.unlocked*10}% restored</span><span>${e.remaining?"Next · "+e.next+" in "+e.remaining+" XP":"Facility Director · Max rank"}</span></div>`+jo(De("modes","Missions","Layers","primary"),De("daily","Contracts","ClipboardCheck"),De("week","Weekly","Clock3"),De("board","Records","Trophy")),"career hq-panel",!0,mh(n))}function Pl(n,e){const t=e?"robot":fh.get(n)||"skin",i=t==="robot",s=n.look[t],r=is[t].map((l,c)=>{const h=c===n.look[t],u=Yo(n,t,c),d=Vs[t][c],p=!u&&d===0,g=h?"Fitted":u?"Equip":d>0?"Level "+d:d<0?"Day "+-d:"1 token",_=!u&&(!p||n.tokens<1);return`<button data-do="${p?"trade":"equip"}:${t}.${c}" class="hq-choice ${h?"fitted":""}" aria-pressed="${h}" ${_?"disabled":""}>
    <i style="background:#${jt[t][c].toString(16).padStart(6,"0")}">${wt(h?"Check":_?"Lock":p?"Droplets":"ChevronRight")}</i>
    <span>${l}<small>${g}</small></span></button>`}).join(""),a=e?`<div class="hq-inset"><h3>${n.bolt?"BOLT online":n.gear.bot?"Scrubber active":"Dock on standby"}</h3><small>${n.gear.bot?"The multi-tool brush handles floor spills faster.":n.bolt?"BOLT cleans basic floor spills. Upgrade the brush in the workshop.":"Repair BOLT in the Isotope Vault to recruit your companion."}</small></div>`:`<div class="hq-tabs">${us.map(l=>`<button class="${l===t?"fitted":""}" data-do="rack:${l}" aria-pressed="${l===t}">${Al[l]}</button>`).join("")}</div>`,o=i&&!n.bolt&&!n.gear.bot?"Preview · offline":"Fitted";return Ut(e?"BOLT garage":"Equipment locker",e?"Bot":"ShieldCheck",`<div class="hq-display">${bd(n.look,i)}<b>${is[t][s]}</b><small>${o} · ${Al[t]}</small></div>
 <div class="hq-gear">${a}<div class="hq-options">${r}</div>
 ${e?De("upgrades","Open workshop","Wrench","full"):ah(n)?De("exchange","Trade 1 token for 100 SC","Droplets","hq-exchange full","Trade 1 paint token for 100 Safety Credits",n.tokens<1):"<small>Earn paint tokens from ranks, daily objectives and weekly challenges.</small>"}</div>`,"career hq-locker",!0,ph(n))}function wd(n){const e=di(n),t=n.day>=li(),i=Math.max(0,n.checkins-Number(t))%7,s=nh.map((o,l)=>n.checkins-Number(t)>=7&&![0,1,3].includes(l)?"Paint token":o),r=s.map((o,l)=>{const c=i>l||i===l&&t,h=o.endsWith("SC")?Gs:wt(o==="Paint token"?"Droplets":l===1?"Activity":l===5?"Bot":"ShieldCheck");return`<div class="${c?"claimed":i===l?"current":""}"><em>Day ${l+1}</em>${c?wt("Check"):h}<b>${o}</b></div>`}).join(""),a=bn.map(([o,l,c],h)=>{const u=e.counts[h],d=u>=l,p=e.claimed[h]?"Claimed":d?"Collect":"+"+c+" SC";return`<div class="hq-goal"><b>${o}</b><div class="hq-meter"><i style="width:${100*u/l}%"></i></div>
  <span>${u}/${l}</span><button class="${d&&!e.claimed[h]?"primary":""}" data-do="quest:${h}" ${!d||e.claimed[h]?"disabled":""}>${p}</button></div>`}).join("");return Ut("Daily inspection","ClipboardCheck",`<div class="hq-sign"><div><h3>7-day safety program</h3><small>Missed days keep your progress.</small></div>
 ${De("claim",t?"Inspected":"Claim "+s[i],t?"Check":"Gift","primary",t?"Inspected":"Claim reward",t)}</div>
 <div class="hq-calendar">${r}</div>
 <div class="hq-sign"><h3>Daily objectives</h3><small>${e.claimed.every(Boolean)?"Paint token collected":"Claim all for a paint token"}</small></div>
 <div class="hq-goals">${a}</div>
 <small>Clear shifts to count progress. Dose goals exclude Zen and revives. Resets at 00:00 UTC.</small>`+jo(De("deploy:daily",e.contract?"Contract cleared":"Daily · +1 token","Play","primary"),De("week","Weekly challenge","Clock3")),"career hq-daily",!0,mh(n))}const Ad=["The mains are out. Use the lamp and radar to locate work in the dark.","A larger spill covers the floor. Plan a wide sweep and watch your dose.","Extra scrubber support is on shift. Focus on cells and repairs.","Stay below 25% dose to avoid overload. Plan your route around the shower gate.","A storm is crossing the facility. Scan often to find hazards through the rain."];function Rd(n){const e=qr(),t=n.week===Rr();return Ut("Weekly challenge","Clock3",`<div class="hq-inset"><h3>${$r[e]}</h3><p>${Ad[e]}</p></div>
 <div class="hq-sign"><b>${t?"Reward collected":"First clear this week"}</b><span>${wt("Droplets")} 2 paint tokens</span></div>
 <div class="hq-sign"><b>Best score</b><span>${t?n.board.weeklyScore.toLocaleString("en-US"):"—"}</span></div>
 <small>Faster clears and a lower peak dose improve your score. The challenge changes each Monday at 00:00 UTC.</small>`+De("deploy:weekly","Start challenge","Play","primary full"),"career hq-week",!0,ph(n))}function Cd(n){const e=n.board,t=[["Fastest campaign clear",e.fastest?ss(e.fastest):"—"],["Highest endless wave",n.wave||"—"],["Best containment rating",e.bestGrade||"—"],["Weekly challenge score",n.week===Rr()?e.weeklyScore.toLocaleString("en-US"):"—"],["Restored objectives",e.restored.toLocaleString("en-US")],["Shifts cleared",e.clears.toLocaleString("en-US")]];return Ut("Personal bests","Trophy",t.map(([i,s])=>`<div class="hq-score"><b>${i}</b><strong>${s}</strong></div>`).join("")+jo(De("records","Sector records","Clock3"),De("week","Weekly","Activity")),"career hq-board")}function Pd(n,e){switch(n){case"hq":return Td(e);case"locker":return Pl(e,!1);case"garage":return Pl(e,!0);case"daily":return wd(e);case"week":return Rd(e);case"board":return Cd(e);default:return""}}function Ld(n,e){const[t,i=""]=n.split(":");switch(t){case"claim":{const s=od(e);return s?"Inspection complete · "+s:""}case"quest":return/^\d$/.test(i)?ld(e,Number(i)):"";case"exchange":return rd(e)?"Paint token traded · +100 SC":"";case"rack":return us.includes(i)&&fh.set(e,i),"";case"trade":case"equip":{const[s,r]=i.split("."),a=s,o=Number(r);return ad(e,a,o,t==="trade")?is[a][o]+" fitted":""}default:return null}}async function Dd(n,e,t=void 0){if(!n?.submitScore||!t||!Number.isSafeInteger(e)||e<=0)return!1;try{const i=Uint8Array.from(atob(t),l=>l.charCodeAt(0));if(i.length!==32)return!1;const s=crypto.getRandomValues(new Uint8Array(12)),r=await crypto.subtle.importKey("raw",i,"AES-GCM",!1,["encrypt"]),a=await crypto.subtle.encrypt({name:"AES-GCM",iv:s},r,new TextEncoder().encode(String(e))),o=btoa(String.fromCharCode(...s,...new Uint8Array(a)));return await n.submitScore({score:e,encryptedScore:o}),!0}catch{return!1}}const Ko="180",Id=0,Ll=1,Ud=2,gh=1,Nd=2,Bn=3,hi=0,Kt=1,kn=2,ii=0,si=1,Ya=2,Dl=3,Il=4,Fd=5,Si=100,Od=101,zd=102,Bd=103,kd=104,Hd=200,Vd=201,Gd=202,Wd=203,ja=204,Ka=205,Xd=206,$d=207,qd=208,Yd=209,jd=210,Kd=211,Zd=212,Jd=213,Qd=214,Za=0,Ja=1,Qa=2,rs=3,eo=4,to=5,Pr=6,no=7,Zo=0,ef=1,tf=2,ri=0,nf=1,sf=2,rf=3,af=4,of=5,lf=6,cf=7,_h=300,as=301,os=302,io=303,so=304,jr=306,Lr=1e3,Ti=1001,ro=1002,an=1003,hf=1004,js=1005,En=1006,ra=1007,wi=1008,Ln=1009,vh=1010,xh=1011,Ds=1012,Jo=1013,Ri=1014,Cn=1015,Ws=1016,Qo=1017,el=1018,Is=1020,Mh=35902,yh=35899,Sh=1021,bh=1022,fn=1023,Us=1026,Ns=1027,tl=1028,nl=1029,Eh=1030,il=1031,sl=1033,br=33776,Er=33777,Tr=33778,wr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,_o=37811,vo=37812,xo=37813,Mo=37814,yo=37815,So=37816,bo=37817,Eo=37818,To=37819,wo=37820,Ao=37821,Ro=36492,Co=36494,Po=36495,Lo=36283,Do=36284,Io=36285,Uo=36286,uf=3200,df=3201,rl=0,ff=1,Qn="",nn="srgb",ls="srgb-linear",Dr="linear",lt="srgb",Oi=7680,Ul=519,pf=512,mf=513,gf=514,Th=515,_f=516,vf=517,xf=518,Mf=519,Nl=35044,yf=35048,Fl="300 es",Pn=2e3,Ir=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,Ur=180/Math.PI;function Xs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Sf(n,e){return(n%e+e)%e}function oa(n,e,t){return(1-t)*n+t*e}function _s(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $s{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,S=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const A=Math.sqrt(E),T=Math.atan2(A,f*S);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}const x=o*S;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new N,Ol=new $s;class Ge{constructor(e,t,i,s,r,a,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],S=s[1],E=s[4],x=s[7],A=s[2],T=s[5],w=s[8];return r[0]=a*_+o*S+l*A,r[3]=a*m+o*E+l*T,r[6]=a*f+o*x+l*w,r[1]=c*_+h*S+u*A,r[4]=c*m+h*E+u*T,r[7]=c*f+h*x+u*w,r[2]=d*_+p*S+g*A,r[5]=d*m+p*E+g*T,r[8]=d*f+p*x+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new Ge;function wh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bf(){const n=Nr("canvas");return n.style.display="block",n}const zl={};function Fs(n){n in zl||(zl[n]=!0,console.warn(n))}function Ef(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Bl=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){const n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}const it=Tf();function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zi;class wf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zi===void 0&&(zi=Nr("canvas")),zi.width=e.width,zi.height=e.height;const s=zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=zi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Nr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gn(t[i]/255)*255):t[i]=Gn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Af=0;class al{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ha(s[a].image)):r.push(ha(s[a]))}else r=ha(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ha(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rf=0;const ua=new N;class Ht extends ds{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,i=Ti,s=Ti,r=En,a=wi,o=fn,l=Ln,c=Ht.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Xs(),this.name="",this.source=new al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=_h;Ht.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,s=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,x=(p+1)/2,A=(f+1)/2,T=(h+d)/4,w=(u+_)/4,P=(g+m)/4;return E>x&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=T/i,r=w/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=P/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=P/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cf extends ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Ht(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new al(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Cf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ah extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ks.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ks.copy(i.boundingBox)),Ks.applyMatrix4(e.matrixWorld),this.union(Ks)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),Zs.subVectors(this.max,vs),Bi.subVectors(e.a,vs),ki.subVectors(e.b,vs),Hi.subVectors(e.c,vs),Xn.subVectors(ki,Bi),$n.subVectors(Hi,ki),mi.subVectors(Bi,Hi);let t=[0,-Xn.z,Xn.y,0,-$n.z,$n.y,0,-mi.z,mi.y,Xn.z,0,-Xn.x,$n.z,0,-$n.x,mi.z,0,-mi.x,-Xn.y,Xn.x,0,-$n.y,$n.x,0,-mi.y,mi.x,0];return!da(t,Bi,ki,Hi,Zs)||(t=[1,0,0,0,1,0,0,0,1],!da(t,Bi,ki,Hi,Zs))?!1:(Js.crossVectors(Xn,$n),t=[Js.x,Js.y,Js.z],da(t,Bi,ki,Hi,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,Ks=new Ii,Bi=new N,ki=new N,Hi=new N,Xn=new N,$n=new N,mi=new N,vs=new N,Zs=new N,Js=new N,gi=new N;function da(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gi.fromArray(n,r);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),h=i.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Lf=new Ii,xs=new N,fa=new N;class fs{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(fa)),this.expandByPoint(xs.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Nn=new N,pa=new N,Qs=new N,qn=new N,ma=new N,er=new N,ga=new N;class ol{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pa.copy(e).add(t).multiplyScalar(.5),Qs.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(pa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Qs),o=qn.dot(this.direction),l=-qn.dot(Qs),c=qn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pa).addScaledVector(Qs,d),p}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);const i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,i,s,r){ma.subVectors(t,e),er.subVectors(i,e),ga.crossVectors(ma,er);let a=this.direction.dot(ga),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);const l=o*this.direction.dot(er.crossVectors(qn,er));if(l<0)return null;const c=o*this.direction.dot(ma.cross(qn));if(c<0||l+c>a)return null;const h=-o*qn.dot(ga);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,g,_,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Df,e,If)}lookAt(e,t,i){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Yn.crossVectors(i,en),Yn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Yn.crossVectors(i,en)),Yn.normalize(),tr.crossVectors(en,Yn),s[0]=Yn.x,s[4]=tr.x,s[8]=en.x,s[1]=Yn.y,s[5]=tr.y,s[9]=en.y,s[2]=Yn.z,s[6]=tr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],S=i[3],E=i[7],x=i[11],A=i[15],T=s[0],w=s[4],P=s[8],y=s[12],v=s[1],C=s[5],D=s[9],B=s[13],V=s[2],X=s[6],$=s[10],I=s[14],F=s[3],H=s[7],q=s[11],J=s[15];return r[0]=a*T+o*v+l*V+c*F,r[4]=a*w+o*C+l*X+c*H,r[8]=a*P+o*D+l*$+c*q,r[12]=a*y+o*B+l*I+c*J,r[1]=h*T+u*v+d*V+p*F,r[5]=h*w+u*C+d*X+p*H,r[9]=h*P+u*D+d*$+p*q,r[13]=h*y+u*B+d*I+p*J,r[2]=g*T+_*v+m*V+f*F,r[6]=g*w+_*C+m*X+f*H,r[10]=g*P+_*D+m*$+f*q,r[14]=g*y+_*B+m*I+f*J,r[3]=S*T+E*v+x*V+A*F,r[7]=S*w+E*C+x*X+A*H,r[11]=S*P+E*D+x*$+A*q,r[15]=S*y+E*B+x*I+A*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],S=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,E=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=t*S+i*E+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=S*w,e[1]=(_*d*r-u*m*r-_*s*p+i*m*p+u*s*f-i*d*f)*w,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*f+i*l*f)*w,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*w,e[4]=E*w,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*w,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*w,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*w,e[8]=x*w,e[9]=(g*u*r-h*_*r-g*i*p+t*_*p+h*i*f-t*u*f)*w,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*f+t*o*f)*w,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*w,e[12]=A*w,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*m+t*u*m)*w,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*w,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,S=l*c,E=l*h,x=l*u,A=i.x,T=i.y,w=i.z;return s[0]=(1-(_+f))*A,s[1]=(p+x)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(d+f))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+E)*w,s[9]=(m-S)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Vi.set(s[0],s[1],s[2]).length();const a=Vi.set(s[4],s[5],s[6]).length(),o=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const c=1/r,h=1/a,u=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Pn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ir)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Pn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Pn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ir)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Vi=new N,xn=new rt,Df=new N(0,0,0),If=new N(1,1,1),Yn=new N,tr=new N,en=new N,Hl=new rt,Vl=new $s;class Tn{constructor(e=0,t=0,i=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class ll{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Uf=0;const Gl=new N,Gi=new $s,Fn=new rt,nr=new N,Ms=new N,Nf=new N,Ff=new $s,Wl=new N(1,0,0),Xl=new N(0,1,0),$l=new N(0,0,1),ql={type:"added"},Of={type:"removed"},Wi={type:"childadded",child:null},_a={type:"childremoved",child:null};class Rt extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new N,t=new Tn,i=new $s,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ge}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(Wl,e)}rotateY(e){return this.rotateOnAxis(Xl,e)}rotateZ(e){return this.rotateOnAxis($l,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wl,e)}translateY(e){return this.translateOnAxis(Xl,e)}translateZ(e){return this.translateOnAxis($l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nr.copy(e):nr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ms,nr,this.up):Fn.lookAt(nr,Ms,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ql),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ql),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new N(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new N,On=new N,va=new N,zn=new N,Xi=new N,$i=new N,Yl=new N,xa=new N,Ma=new N,ya=new N,Sa=new dt,ba=new dt,Ea=new dt;class Sn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Mn.subVectors(s,t),On.subVectors(i,t),va.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(On),l=Mn.dot(va),c=On.dot(On),h=On.dot(va),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sa.setScalar(0),ba.setScalar(0),Ea.setScalar(0),Sa.fromBufferAttribute(e,t),ba.fromBufferAttribute(e,i),Ea.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(ba,r.y),a.addScaledVector(Ea,r.z),a}static isFrontFacing(e,t,i,s){return Mn.subVectors(i,t),On.subVectors(e,t),Mn.cross(On).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),Mn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,i),$i.subVectors(r,i),xa.subVectors(e,i);const l=Xi.dot(xa),c=$i.dot(xa);if(l<=0&&c<=0)return t.copy(i);Ma.subVectors(e,s);const h=Xi.dot(Ma),u=$i.dot(Ma);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Xi,a);ya.subVectors(e,r);const p=Xi.dot(ya),g=$i.dot(ya);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector($i,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Yl.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Yl,o);const f=1/(m+_+d);return a=_*f,o=d*f,t.copy(i).addScaledVector(Xi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Ta(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Sf(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ta(a,r,e+1/3),this.g=Ta(a,r,e),this.b=Ta(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const i=Rh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return it.workingToColorSpace(kt.copy(this),e),Math.round(Qe(kt.r*255,0,255))*65536+Math.round(Qe(kt.g*255,0,255))*256+Math.round(Qe(kt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(kt.copy(this),t);const i=kt.r,s=kt.g,r=kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=nn){it.workingToColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,s=kt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ir);const i=oa(jn.h,ir.h,t),s=oa(jn.s,ir.s,t),r=oa(jn.l,ir.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Be;Be.NAMES=Rh;let zf=0;class Ui extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=si,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Ka,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Ka&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hn extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new N,sr=new Ke;let Bf=0;class Zt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_s(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_s(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_s(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_s(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}}class Ch extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ph extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let kf=0;const hn=new rt,wa=new Rt,qi=new N,tn=new Ii,ys=new Ii,Dt=new N;class on extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?Ph:Ch)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(tn.min,ys.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,ys.max),tn.expandByPoint(Dt)):(tn.expandByPoint(ys.min),tn.expandByPoint(ys.max))}tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),Dt.add(qi)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new N,l[P]=new N;const c=new N,h=new N,u=new N,d=new Ke,p=new Ke,g=new Ke,_=new N,m=new N;function f(P,y,v){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(_),o[y].add(_),o[v].add(_),l[P].add(m),l[y].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,y=S.length;P<y;++P){const v=S[P],C=v.start,D=v.count;for(let B=C,V=C+D;B<V;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new N,x=new N,A=new N,T=new N;function w(P){A.fromBufferAttribute(s,P),T.copy(A);const y=o[P];E.copy(y),E.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(T,y);const C=x.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,C)}for(let P=0,y=S.length;P<y;++P){const v=S[P],C=v.start,D=v.count;for(let B=C,V=C+D;B<V;B+=3)w(e.getX(B+0)),w(e.getX(B+1)),w(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new rt,_i=new ol,rr=new fs,Kl=new N,ar=new N,or=new N,lr=new N,Aa=new N,cr=new N,Zl=new N,hr=new N;class rn extends Rt{constructor(e=new on,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Aa.fromBufferAttribute(u,e),a?cr.addScaledVector(Aa,h):cr.addScaledVector(Aa.sub(t),h))}t.add(cr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rr.copy(i.boundingSphere),rr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(rr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(rr,Kl)===null||_i.origin.distanceToSquared(Kl)>(e.far-e.near)**2))&&(jl.copy(r).invert(),_i.copy(e.ray).applyMatrix4(jl),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,A=E;x<A;x+=3){const T=o.getX(x),w=o.getX(x+1),P=o.getX(x+2);s=ur(this,f,e,i,c,h,u,T,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const S=o.getX(m),E=o.getX(m+1),x=o.getX(m+2);s=ur(this,a,e,i,c,h,u,S,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,A=E;x<A;x+=3){const T=x,w=x+1,P=x+2;s=ur(this,f,e,i,c,h,u,T,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const S=m,E=m+1,x=m+2;s=ur(this,a,e,i,c,h,u,S,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Hf(n,e,t,i,s,r,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===hi,o),l===null)return null;hr.copy(o),hr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:n}}function ur(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ar),n.getVertexPosition(l,or),n.getVertexPosition(c,lr);const h=Hf(n,e,t,i,ar,or,lr,Zl);if(h){const u=new N;Sn.getBarycoord(Zl,ar,or,lr,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,o,l,c,u,new Ke)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,l,c,u,new Ke)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};Sn.getNormal(ar,or,lr,d.normal),h.face=d,h.barycoord=u}return h}class Ni extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function g(_,m,f,S,E,x,A,T,w,P,y){const v=x/w,C=A/P,D=x/2,B=A/2,V=T/2,X=w+1,$=P+1;let I=0,F=0;const H=new N;for(let q=0;q<$;q++){const J=q*C-B;for(let ee=0;ee<X;ee++){const ce=ee*v-D;H[_]=ce*S,H[m]=J*E,H[f]=V,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[f]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(ee/w),u.push(1-q/P),I+=1}}for(let q=0;q<P;q++)for(let J=0;J<w;J++){const ee=d+J+X*q,ce=d+J+X*(q+1),ze=d+(J+1)+X*(q+1),Ye=d+(J+1)+X*q;l.push(ee,ce,Ye),l.push(ce,ze,Ye),F+=6}o.addGroup(p,F,y),p+=F,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=cs(n[t]);for(const s in i)e[s]=i[s]}return e}function Vf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Gf={clone:cs,merge:Wt};var Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Dh extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new N,Jl=new Ke,Ql=new Ke;class Yt extends Dh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,Ql),t.subVectors(Ql,Jl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yi=-90,ji=1;class $f extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yt(Yi,ji,e,t);s.layers=this.layers,this.add(s);const r=new Yt(Yi,ji,e,t);r.layers=this.layers,this.add(r);const a=new Yt(Yi,ji,e,t);a.layers=this.layers,this.add(a);const o=new Yt(Yi,ji,e,t);o.layers=this.layers,this.add(o);const l=new Yt(Yi,ji,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Yi,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ih extends Ht{constructor(e=[],t=as,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qf extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ih(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:ii});r.uniforms.tEquirect.value=t;const a=new rn(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=En),new $f(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Ji extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yf={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ji;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class cl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jf extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Uh extends Ht{constructor(e=null,t=1,i=1,s,r,a,o,l,c=an,h=an,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ec extends Zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ki=new rt,tc=new rt,dr=[],nc=new Ii,Kf=new rt,Ss=new rn,bs=new fs;class Zf extends rn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Kf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ki),nc.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(nc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ki),bs.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),e.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),tc.multiplyMatrices(i,Ki),Ss.matrixWorld=tc,Ss.raycast(e,dr);for(let a=0,o=dr.length;a<o;a++){const l=dr[a];l.instanceId=r,l.object=this,t.push(l)}dr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uh(new Float32Array(s*this.count),s,this.count,tl,Cn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ca=new N,Jf=new N,Qf=new Ge;class Jn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ca.subVectors(i,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ca),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Qf.getNormalMatrix(e),s=this.coplanarPoint(Ca).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new fs,ep=new Ke(.5,.5),fr=new N;class hl{constructor(e=new Jn,t=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],S=r[12],E=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,f-g,A-S).normalize(),s[1].setComponents(c+a,p+h,f+g,A+S).normalize(),s[2].setComponents(c+o,p+u,f+_,A+E).normalize(),s[3].setComponents(c-o,p-u,f-_,A-E).normalize(),i)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,p-d,f-m,A-x).normalize();else if(s[4].setComponents(c-l,p-d,f-m,A-x).normalize(),t===Pn)s[5].setComponents(c+l,p+d,f+m,A+x).normalize();else if(t===Ir)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);const t=ep.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(fr.x=s.normal.x>0?e.max.x:e.min.x,fr.y=s.normal.y>0?e.max.y:e.min.y,fr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nh extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fr=new N,Or=new N,ic=new rt,Es=new ol,pr=new fs,Pa=new N,sc=new N;class tp extends Rt{constructor(e=new on,t=new Nh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Fr.fromBufferAttribute(t,s-1),Or.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Fr.distanceTo(Or);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,e.ray.intersectsSphere(pr)===!1)return;ic.copy(s).invert(),Es.copy(e.ray).applyMatrix4(ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),S=h.getX(_+1),E=mr(this,e,Es,l,f,S,_);E&&t.push(E)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=mr(this,e,Es,l,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=mr(this,e,Es,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=mr(this,e,Es,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function mr(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(Fr.fromBufferAttribute(o,s),Or.fromBufferAttribute(o,r),t.distanceSqToSegment(Fr,Or,Pa,sc)>i)return;Pa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Pa);if(!(c<e.near||c>e.far))return{distance:c,point:sc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const rc=new N,ac=new N;class np extends tp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)rc.fromBufferAttribute(t,s),ac.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rc.distanceTo(ac);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ip extends Ht{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fh extends Ht{constructor(e,t,i=Ri,s,r,a,o=an,l=an,c,h=Us,u=1){if(h!==Us&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oh extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ul extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=i/2;let f=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(p,2));function S(){const x=new N,A=new N;let T=0;const w=(t-e)/i;for(let P=0;P<=r;P++){const y=[],v=P/r,C=v*(t-e)+e;for(let D=0;D<=s;D++){const B=D/s,V=B*l+o,X=Math.sin(V),$=Math.cos(V);A.x=C*X,A.y=-v*i+m,A.z=C*$,u.push(A.x,A.y,A.z),x.set(X,w,$).normalize(),d.push(x.x,x.y,x.z),p.push(B,1-v),y.push(g++)}_.push(y)}for(let P=0;P<s;P++)for(let y=0;y<r;y++){const v=_[y][P],C=_[y+1][P],D=_[y+1][P+1],B=_[y][P+1];(e>0||y!==0)&&(h.push(v,C,B),T+=3),(t>0||y!==r-1)&&(h.push(C,D,B),T+=3)}c.addGroup(f,T,0),f+=T}function E(x){const A=g,T=new Ke,w=new N;let P=0;const y=x===!0?e:t,v=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const V=D/s*l+o,X=Math.cos(V),$=Math.sin(V);w.x=y*$,w.y=m*v,w.z=y*X,u.push(w.x,w.y,w.z),d.push(0,v,0),T.x=X*.5+.5,T.y=$*.5*v+.5,p.push(T.x,T.y),g++}for(let D=0;D<s;D++){const B=A+D,V=C+D;x===!0?h.push(V,V+1,B):h.push(V+1,V,B),P+=3}c.addGroup(f,P,x===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dl extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new N,x=new N,A=new N;for(let T=0;T<t.length;T+=3)p(t[T+0],E),p(t[T+1],x),p(t[T+2],A),l(E,x,A,S)}function l(S,E,x,A){const T=A+1,w=[];for(let P=0;P<=T;P++){w[P]=[];const y=S.clone().lerp(x,P/T),v=E.clone().lerp(x,P/T),C=T-P;for(let D=0;D<=C;D++)D===0&&P===T?w[P][D]=y:w[P][D]=y.clone().lerp(v,D/C)}for(let P=0;P<T;P++)for(let y=0;y<2*(T-P)-1;y++){const v=Math.floor(y/2);y%2===0?(d(w[P][v+1]),d(w[P+1][v]),d(w[P][v])):(d(w[P][v+1]),d(w[P+1][v+1]),d(w[P+1][v]))}}function c(S){const E=new N;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(S),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){const S=new N;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const x=m(S)/2/Math.PI+.5,A=f(S)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const E=a[S+0],x=a[S+2],A=a[S+4],T=Math.max(E,x,A),w=Math.min(E,x,A);T>.9&&w<.1&&(E<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function p(S,E){const x=S*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){const S=new N,E=new N,x=new N,A=new N,T=new Ke,w=new Ke,P=new Ke;for(let y=0,v=0;y<r.length;y+=9,v+=6){S.set(r[y+0],r[y+1],r[y+2]),E.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),T.set(a[v+0],a[v+1]),w.set(a[v+2],a[v+3]),P.set(a[v+4],a[v+5]),A.copy(S).add(E).add(x).divideScalar(3);const C=m(A);_(T,v+0,S,C),_(w,v+2,E,C),_(P,v+4,x,C)}}function _(S,E,x,A){A<0&&S.x===1&&(a[E]=S.x-1),x.x===0&&x.z===0&&(a[E]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.vertices,e.indices,e.radius,e.details)}}class fl extends dl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fl(e.radius,e.detail)}}class Wn extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const S=f*d-a;for(let E=0;E<c;E++){const x=E*u-r;g.push(x,-S,0),_.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const E=S+c*f,x=S+c*(f+1),A=S+1+c*(f+1),T=S+1+c*f;p.push(E,x,T),p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pl extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(_,m,S),a.push(m,f,S)}this.setIndex(a),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class zr extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sp extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rp extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ap extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Kr extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class op extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const La=new rt,oc=new N,lc=new N;class ml{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(oc),lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lc),t.updateMatrixWorld(),La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lp extends ml{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class cp extends Kr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const cc=new rt,Ts=new N,Da=new N;class hp extends ml{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ts.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ts),Da.copy(i.position),Da.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Da),i.updateMatrixWorld(),s.makeTranslation(-Ts.x,-Ts.y,-Ts.z),cc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,i.coordinateSystem,i.reversedDepth)}}class up extends Kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class zh extends Dh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dp extends ml{constructor(){super(new zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hc extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new dp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fp extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const uc=new rt;class pp{constructor(e,t,i=0,s=1/0){this.ray=new ol(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(e,t=!0,i=[]){return No(e,this,i,t),i.sort(dc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)No(e[s],this,i,t);return i.sort(dc),i}}function dc(n,e){return n.distance-e.distance}function No(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)No(r[a],e,t,!0)}}function fc(n,e,t,i){const s=mp(i);switch(t){case Sh:return n*e;case tl:return n*e/s.components*s.byteLength;case nl:return n*e/s.components*s.byteLength;case Eh:return n*e*2/s.components*s.byteLength;case il:return n*e*2/s.components*s.byteLength;case bh:return n*e*3/s.components*s.byteLength;case fn:return n*e*4/s.components*s.byteLength;case sl:return n*e*4/s.components*s.byteLength;case br:case Er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tr:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(n,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(n,8)*Math.max(e,8)/2;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case go:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _o:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case To:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lo:case Do:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Io:case Uo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mp(n){switch(n){case Ln:case vh:return{byteLength:1,components:1};case Ds:case xh:case Ws:return{byteLength:2,components:1};case Qo:case el:return{byteLength:2,components:4};case Ri:case Jo:case Cn:return{byteLength:4,components:1};case Mh:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ko);function Bh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gp(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,gm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:_p,alphahash_pars_fragment:vp,alphamap_fragment:xp,alphamap_pars_fragment:Mp,alphatest_fragment:yp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:wp,begin_vertex:Ap,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Pp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Np,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:zp,color_vertex:Bp,common:kp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:$p,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:_m,lights_fragment_end:vm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Sm,map_fragment:bm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:wm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Pm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Im,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:zm,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:$m,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:_0,backgroundCube_vert:v0,backgroundCube_frag:x0,cube_vert:M0,cube_frag:y0,depth_vert:S0,depth_frag:b0,distanceRGBA_vert:E0,distanceRGBA_frag:T0,equirect_vert:w0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:P0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:I0,meshmatcap_vert:U0,meshmatcap_frag:N0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:z0,meshphong_frag:B0,meshphysical_vert:k0,meshphysical_frag:H0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:W0,points_frag:X0,shadow_vert:$0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:j0},he={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Rn={basic:{uniforms:Wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Wt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Wt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Wt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Wt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Wt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Wt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Wt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Wt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Wt([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Wt([he.lights,he.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:Wt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const gr={r:0,b:0,g:0},xi=new Tn,K0=new rt;function Z0(n,e,t,i,s,r,a){const o=new Be(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function _(E){let x=!1;const A=g(E);A===null?f(o,l):A&&A.isColor&&(f(A,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===jr)?(h===void 0&&(h=new rn(new Ni(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:cs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xi.copy(x.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(xi)),h.material.toneMapped=it.getTransfer(A.colorSpace)!==lt,(u!==A||d!==A.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new rn(new Wn(2,2),new _n({name:"BackgroundMaterial",uniforms:cs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=it.getTransfer(A.colorSpace)!==lt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,x){E.getRGB(gr,Lh(n)),i.buffers.color.setClear(gr.r,gr.g,gr.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:_,addToRenderList:m,dispose:S}}function J0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(v,C,D,B,V){let X=!1;const $=u(B,D,C);r!==$&&(r=$,c(r.object)),X=p(v,B,D,V),X&&g(v,B,D,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(v,C,D,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,C,D){const B=D.wireframe===!0;let V=i[v.id];V===void 0&&(V={},i[v.id]=V);let X=V[C.id];X===void 0&&(X={},V[C.id]=X);let $=X[B];return $===void 0&&($=d(l()),X[B]=$),$}function d(v){const C=[],D=[],B=[];for(let V=0;V<t;V++)C[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,C,D,B){const V=r.attributes,X=C.attributes;let $=0;const I=D.getAttributes();for(const F in I)if(I[F].location>=0){const q=V[F];let J=X[F];if(J===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(v,C,D,B){const V={},X=C.attributes;let $=0;const I=D.getAttributes();for(const F in I)if(I[F].location>=0){let q=X[F];q===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(q=v.instanceColor));const J={};J.attribute=q,q&&q.data&&(J.data=q.data),V[F]=J,$++}r.attributes=V,r.attributesNum=$,r.index=B}function _(){const v=r.newAttributes;for(let C=0,D=v.length;C<D;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){const D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),V[v]!==C&&(n.vertexAttribDivisor(v,C),V[v]=C)}function S(){const v=r.newAttributes,C=r.enabledAttributes;for(let D=0,B=C.length;D<B;D++)C[D]!==v[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function E(v,C,D,B,V,X,$){$===!0?n.vertexAttribIPointer(v,C,D,V,X):n.vertexAttribPointer(v,C,D,B,V,X)}function x(v,C,D,B){_();const V=B.attributes,X=D.getAttributes(),$=C.defaultAttributeValues;for(const I in X){const F=X[I];if(F.location>=0){let H=V[I];if(H===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(H=v.instanceColor)),H!==void 0){const q=H.normalized,J=H.itemSize,ee=e.get(H);if(ee===void 0)continue;const ce=ee.buffer,ze=ee.type,Ye=ee.bytesPerElement,Z=ze===n.INT||ze===n.UNSIGNED_INT||H.gpuType===Jo;if(H.isInterleavedBufferAttribute){const ne=H.data,_e=ne.stride,Oe=H.offset;if(ne.isInstancedInterleavedBuffer){for(let Ae=0;Ae<F.locationSize;Ae++)f(F.location+Ae,ne.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ae=0;Ae<F.locationSize;Ae++)m(F.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Ae=0;Ae<F.locationSize;Ae++)E(F.location+Ae,J/F.locationSize,ze,q,_e*Ye,(Oe+J/F.locationSize*Ae)*Ye,Z)}else{if(H.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)f(F.location+ne,H.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ne=0;ne<F.locationSize;ne++)m(F.location+ne);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let ne=0;ne<F.locationSize;ne++)E(F.location+ne,J/F.locationSize,ze,q,J*Ye,J/F.locationSize*ne*Ye,Z)}}else if($!==void 0){const q=$[I];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(F.location,q);break;case 3:n.vertexAttrib3fv(F.location,q);break;case 4:n.vertexAttrib4fv(F.location,q);break;default:n.vertexAttrib1fv(F.location,q)}}}}S()}function A(){P();for(const v in i){const C=i[v];for(const D in C){const B=C[D];for(const V in B)h(B[V].object),delete B[V];delete C[D]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;const C=i[v.id];for(const D in C){const B=C[D];for(const V in B)h(B[V].object),delete B[V];delete C[D]}delete i[v.id]}function w(v){for(const C in i){const D=i[C];if(D[v.id]===void 0)continue;const B=D[v.id];for(const V in B)h(B[V].object),delete B[V];delete D[v.id]}}function P(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Q0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function eg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==fn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const P=w===Ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ln&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Cn&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function tg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Jn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:i,E=S*4;let x=f.clippingState||null;l.value=x,x=h(g,d,E,p);for(let A=0;A!==E;++A)x[A]=t[A];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,x=p;E!==_;++E,x+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ng(n){let e=new WeakMap;function t(a,o){return o===io?a.mapping=as:o===so&&(a.mapping=os),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===io||o===so)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new qf(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Qi=4,pc=[.125,.215,.35,.446,.526,.582],bi=20,Ia=new zh,mc=new Be;let Ua=null,Na=0,Fa=0,Oa=!1;const yi=(1+Math.sqrt(5))/2,Zi=1/yi,gc=[new N(-yi,Zi,0),new N(yi,Zi,0),new N(-Zi,0,yi),new N(Zi,0,yi),new N(0,yi,-Zi),new N(0,yi,Zi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ig=new N;class _c{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=ig}=r;Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ws,format:fn,colorSpace:ls,depthBuffer:!1},s=vc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,e,t)}return s}_compileMaterial(e){const t=new rn(this._lodPlanes[0],e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,i,s,r){const l=new Yt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(mc),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Hn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),m=new rn(new Ni,_);let f=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,f=!0):(_.color.copy(mc),f=!0);for(let E=0;E<6;E++){const x=E%3;x===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):x===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));const A=this._cubeSize;_r(s,x*A,E>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===as||e.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new rn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;_r(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ia)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=gc[(s-r-1)%gc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new rn(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*bi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const f=[];let S=0;for(let w=0;w<bi;++w){const P=w/_,y=Math.exp(-P*P/2);f.push(y),w===0?S+=y:w<m&&(S+=2*y)}for(let w=0;w<f.length;w++)f[w]=f[w]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;const x=this._sizeLods[s],A=3*x*(s>E-Qi?s-E+Qi:0),T=4*(this._cubeSize-x);_r(t,A,T,3*x,2*x),l.setRenderTarget(t),l.render(u,Ia)}}function sg(n){const e=[],t=[],i=[];let s=n;const r=n-Qi+1+pc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Qi?l=pc[a-n+Qi-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,S=new Float32Array(_*g*p),E=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let T=0;T<p;T++){const w=T%3*2/3-1,P=T>2?0:-1,y=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];S.set(y,_*g*T),E.set(d,m*g*T);const v=[T,T,T,T,T,T];x.set(v,f*g*T)}const A=new on;A.setAttribute("position",new Zt(S,_)),A.setAttribute("uv",new Zt(E,m)),A.setAttribute("faceIndex",new Zt(x,f)),e.push(A),s>Qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vc(n,e,t){const i=new Ci(n,e,t);return i.texture.mapping=jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _r(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function rg(n,e,t){const i=new Float32Array(bi),s=new N(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function xc(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Mc(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function ag(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===io||l===so,h=l===as||l===os;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new _c(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new _c(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function og(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Fs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lg(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let E=0,x=S.length;E<x;E+=3){const A=S[E+0],T=S[E+1],w=S[E+2];d.push(A,T,T,w,w,A)}}else if(g!==void 0){const S=g.array;_=g.version;for(let E=0,x=S.length/3-1;E<x;E+=3){const A=E+0,T=E+1,w=E+2;d.push(A,T,T,w,w,A)}}else return;const m=new(wh(d)?Ph:Ch)(d,1);m.version=_;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function cg(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*_[S];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ug(n,e,t){const i=new WeakMap,s=new dt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let v=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let A=o.attributes.position.count*x,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const w=new Float32Array(A*T*4*u),P=new Ah(w,A,T,u);P.type=Cn,P.needsUpdate=!0;const y=x*4;for(let C=0;C<u;C++){const D=f[C],B=S[C],V=E[C],X=A*T*4*C;for(let $=0;$<D.count;$++){const I=$*y;g===!0&&(s.fromBufferAttribute(D,$),w[X+I+0]=s.x,w[X+I+1]=s.y,w[X+I+2]=s.z,w[X+I+3]=0),_===!0&&(s.fromBufferAttribute(B,$),w[X+I+4]=s.x,w[X+I+5]=s.y,w[X+I+6]=s.z,w[X+I+7]=0),m===!0&&(s.fromBufferAttribute(V,$),w[X+I+8]=s.x,w[X+I+9]=s.y,w[X+I+10]=s.z,w[X+I+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Ke(A,T)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dg(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const kh=new Ht,yc=new Fh(1,1),Hh=new Ah,Vh=new Pf,Gh=new Ih,Sc=[],bc=[],Ec=new Float32Array(16),Tc=new Float32Array(9),wc=new Float32Array(4);function ps(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Sc[s];if(r===void 0&&(r=new Float32Array(s),Sc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zr(n,e){let t=bc[e];t===void 0&&(t=new Int32Array(e),bc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function _g(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;wc.set(i),n.uniformMatrix2fv(this.addr,!1,wc),Pt(t,i)}}function vg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Tc.set(i),n.uniformMatrix3fv(this.addr,!1,Tc),Pt(t,i)}}function xg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Ec.set(i),n.uniformMatrix4fv(this.addr,!1,Ec),Pt(t,i)}}function Mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function Eg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function Ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function Rg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yc.compareFunction=Th,r=yc):r=kh,t.setTexture2D(e||r,s)}function Cg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vh,s)}function Pg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gh,s)}function Lg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hh,s)}function Dg(n){switch(n){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return Mg;case 35667:case 35671:return yg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return Tg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ig(n,e){n.uniform1fv(this.addr,e)}function Ug(n,e){const t=ps(e,this.size,2);n.uniform2fv(this.addr,t)}function Ng(n,e){const t=ps(e,this.size,3);n.uniform3fv(this.addr,t)}function Fg(n,e){const t=ps(e,this.size,4);n.uniform4fv(this.addr,t)}function Og(n,e){const t=ps(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zg(n,e){const t=ps(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bg(n,e){const t=ps(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kg(n,e){n.uniform1iv(this.addr,e)}function Hg(n,e){n.uniform2iv(this.addr,e)}function Vg(n,e){n.uniform3iv(this.addr,e)}function Gg(n,e){n.uniform4iv(this.addr,e)}function Wg(n,e){n.uniform1uiv(this.addr,e)}function Xg(n,e){n.uniform2uiv(this.addr,e)}function $g(n,e){n.uniform3uiv(this.addr,e)}function qg(n,e){n.uniform4uiv(this.addr,e)}function Yg(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||kh,r[a])}function jg(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vh,r[a])}function Kg(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gh,r[a])}function Zg(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hh,r[a])}function Jg(n){switch(n){case 5126:return Ig;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return $g;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Zg}}class Qg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}}class e_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jg(t.type)}}class t_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const za=/(\w+)(\])?(\[|\.)?/g;function Ac(n,e){n.seq.push(e),n.map[e.id]=e}function n_(n,e,t){const i=n.name,s=i.length;for(za.lastIndex=0;;){const r=za.exec(i),a=za.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ac(t,c===void 0?new Qg(o,n,e):new e_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new t_(o),Ac(t,u)),t=u}}}class Ar{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);n_(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Rc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const i_=37297;let s_=0;function r_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Cc=new Ge;function a_(n){it._getMatrix(Cc,it.workingColorSpace,n);const e=`mat3( ${Cc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r_(n.getShaderSource(e),o)}else return r}function o_(n,e){const t=a_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l_(n,e){let t;switch(e){case nf:t="Linear";break;case sf:t="Reinhard";break;case rf:t="Cineon";break;case af:t="ACESFilmic";break;case lf:t="AgX";break;case cf:t="Neutral";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vr=new N;function c_(){it.getLuminanceCoefficients(vr);const n=vr.x.toFixed(4),e=vr.y.toFixed(4),t=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function u_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function As(n){return n!==""}function Lc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(n){return n.replace(f_,m_)}const p_=new Map;function m_(n,e){let t=Xe[e];if(t===void 0){const i=p_.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fo(t)}const g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(n){return n.replace(g_,__)}function __(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function v_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function x_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===os&&(e="ENVMAP_MODE_REFRACTION"),e}function y_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zo:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function S_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function b_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=v_(t),c=x_(t),h=M_(t),u=y_(t),d=S_(t),p=h_(t),g=u_(r),_=s.createProgram();let m,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(As).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(As).join(`
`),f.length>0&&(f+=`
`)):(m=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),f=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ri?l_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),c_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),a=Fo(a),a=Lc(a,t),a=Dc(a,t),o=Fo(o),o=Lc(o,t),o=Dc(o,t),a=Ic(a),o=Ic(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=S+m+a,x=S+f+o,A=Rc(s,s.VERTEX_SHADER,E),T=Rc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(A)||"",V=s.getShaderInfoLog(T)||"",X=D.trim(),$=B.trim(),I=V.trim();let F=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,T);else{const q=Pc(s,A,"vertex"),J=Pc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+q+`
`+J)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||I==="")&&(H=!1);H&&(C.diagnostics={runnable:F,programLog:X,vertexShader:{log:$,prefix:m},fragmentShader:{log:I,prefix:f}})}s.deleteShader(A),s.deleteShader(T),P=new Ar(s,_),y=d_(s,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,i_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let E_=0;class T_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new w_(e),t.set(e,i)),i}}class w_{constructor(e){this.id=E_++,this.code=e,this.usedTimes=0}}function A_(n,e,t,i,s,r,a){const o=new ll,l=new T_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,C,D,B){const V=D.fog,X=B.geometry,$=y.isMeshStandardMaterial?D.environment:null,I=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),F=I&&I.mapping===jr?I.image.height:null,H=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,J=q!==void 0?q.length:0;let ee=0;X.morphAttributes.position!==void 0&&(ee=1),X.morphAttributes.normal!==void 0&&(ee=2),X.morphAttributes.color!==void 0&&(ee=3);let ce,ze,Ye,Z;if(H){const st=Rn[H];ce=st.vertexShader,ze=st.fragmentShader}else ce=y.vertexShader,ze=y.fragmentShader,l.update(y),Ye=l.getVertexShaderID(y),Z=l.getFragmentShaderID(y);const ne=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Oe=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,et=!!y.map,zt=!!y.matcap,L=!!I,vt=!!y.aoMap,He=!!y.lightMap,Ne=!!y.bumpMap,Me=!!y.normalMap,xt=!!y.displacementMap,ye=!!y.emissiveMap,We=!!y.metalnessMap,Lt=!!y.roughnessMap,Tt=y.anisotropy>0,R=y.clearcoat>0,M=y.dispersion>0,k=y.iridescence>0,K=y.sheen>0,te=y.transmission>0,Y=Tt&&!!y.anisotropyMap,Te=R&&!!y.clearcoatMap,oe=R&&!!y.clearcoatNormalMap,Se=R&&!!y.clearcoatRoughnessMap,be=k&&!!y.iridescenceMap,re=k&&!!y.iridescenceThicknessMap,fe=K&&!!y.sheenColorMap,Ue=K&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,ue=!!y.specularColorMap,Ve=!!y.specularIntensityMap,U=te&&!!y.transmissionMap,ae=te&&!!y.thicknessMap,le=!!y.gradientMap,ge=!!y.alphaMap,ie=y.alphaTest>0,Q=!!y.alphaHash,xe=!!y.extensions;let ke=ri;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ke=n.toneMapping);const pt={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:ce,fragmentShader:ze,defines:y.defines,customVertexShaderID:Ye,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&B.instanceColor!==null,instancingMorph:Oe&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ls,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:zt,envMap:L,envMapMode:L&&I.mapping,envMapCubeUVHeight:F,aoMap:vt,lightMap:He,bumpMap:Ne,normalMap:Me,displacementMap:d&&xt,emissiveMap:ye,normalMapObjectSpace:Me&&y.normalMapType===ff,normalMapTangentSpace:Me&&y.normalMapType===rl,metalnessMap:We,roughnessMap:Lt,anisotropy:Tt,anisotropyMap:Y,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:oe,clearcoatRoughnessMap:Se,dispersion:M,iridescence:k,iridescenceMap:be,iridescenceThicknessMap:re,sheen:K,sheenColorMap:fe,sheenRoughnessMap:Ue,specularMap:Ee,specularColorMap:ue,specularIntensityMap:Ve,transmission:te,transmissionMap:U,thicknessMap:ae,gradientMap:le,opaque:y.transparent===!1&&y.blending===si&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ie,alphaHash:Q,combine:y.combine,mapUv:et&&_(y.map.channel),aoMapUv:vt&&_(y.aoMap.channel),lightMapUv:He&&_(y.lightMap.channel),bumpMapUv:Ne&&_(y.bumpMap.channel),normalMapUv:Me&&_(y.normalMap.channel),displacementMapUv:xt&&_(y.displacementMap.channel),emissiveMapUv:ye&&_(y.emissiveMap.channel),metalnessMapUv:We&&_(y.metalnessMap.channel),roughnessMapUv:Lt&&_(y.roughnessMap.channel),anisotropyMapUv:Y&&_(y.anisotropyMap.channel),clearcoatMapUv:Te&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(y.sheenRoughnessMap.channel),specularMapUv:Ee&&_(y.specularMap.channel),specularColorMapUv:ue&&_(y.specularColorMap.channel),specularIntensityMapUv:Ve&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:ae&&_(y.thicknessMap.channel),alphaMapUv:ge&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Me||Tt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(et||ge),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ee,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:ye&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&y.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function f(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(S(v,y),E(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function S(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function E(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const v=g[y.type];let C;if(v){const D=Rn[v];C=Gf.clone(D.uniforms)}else C=y.uniforms;return C}function A(y,v){let C;for(let D=0,B=h.length;D<B;D++){const V=h[D];if(V.cacheKey===v){C=V,++C.usedTimes;break}}return C===void 0&&(C=new b_(n,v,y,r),h.push(C)),C}function T(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:P}}function R_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function C_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||C_),i.length>1&&i.sort(d||Nc),s.length>1&&s.sort(d||Nc)}function h(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function P_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Fc,n.set(i,[a])):s>=r.length?(a=new Fc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function L_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Be};break;case"SpotLight":t={position:new N,direction:new N,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function D_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let I_=0;function U_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N_(n){const e=new L_,t=D_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new rt,a=new rt;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,S=0,E=0,x=0,A=0,T=0,w=0;c.sort(U_);for(let y=0,v=c.length;y<v;y++){const C=c[y],D=C.color,B=C.intensity,V=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*B,u+=D.g*B,d+=D.b*B;else if(C.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(C.sh.coefficients[$],B);w++}else if(C.isDirectionalLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,F=t.get(C);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=C.shadow.matrix,S++}i.directional[p]=$,p++}else if(C.isSpotLight){const $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(D).multiplyScalar(B),$.distance=V,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,i.spot[_]=$;const I=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,I.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=I.matrix,C.castShadow){const F=t.get(C);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=X,x++}_++}else if(C.isRectAreaLight){const $=e.get(C);$.color.copy(D).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=$,m++}else if(C.isPointLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const I=C.shadow,F=t.get(C);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=C.shadow.matrix,E++}i.point[g]=$,g++}else if(C.isHemisphereLight){const $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(B),$.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[f]=$,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=x+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=w,i.version=I_++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){const E=c[f];if(E.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(E.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Oc(n){const e=new N_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function F_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Oc(n),e.set(s,[o])):r>=a.length?(o=new Oc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`;function B_(n,e,t){let i=new hl;const s=new Ke,r=new Ke,a=new dt,o=new rp({depthPacking:df}),l=new ap,c={},h=t.maxTextureSize,u={[hi]:Kt,[Kt]:hi,[kn]:kn},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:O_,fragmentShader:z_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new on;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let f=this.type;this.render=function(T,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=f!==Bn&&this.type===Bn,V=f===Bn&&this.type!==Bn;for(let X=0,$=T.length;X<$;X++){const I=T[X],F=I.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const H=F.getFrameExtents();if(s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y)),F.map===null||B===!0||V===!0){const J=this.type!==Bn?{minFilter:an,magFilter:an}:{};F.map!==null&&F.map.dispose(),F.map=new Ci(s.x,s.y,J),F.map.texture.name=I.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const q=F.getViewportCount();for(let J=0;J<q;J++){const ee=F.getViewport(J);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),D.viewport(a),F.updateMatrices(I,J),i=F.getFrustum(),x(w,P,F.camera,I,this.type)}F.isPointLightShadow!==!0&&this.type===Bn&&S(F,P),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,v,C)};function S(T,w){const P=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ci(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(w,null,P,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(w,null,P,p,_,null)}function E(T,w,P,y){let v=null;const C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)v=C;else if(v=P.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=v.uuid,B=w.uuid;let V=c[D];V===void 0&&(V={},c[D]=V);let X=V[B];X===void 0&&(X=v.clone(),V[B]=X,w.addEventListener("dispose",A)),v=X}if(v.visible=w.visible,v.wireframe=w.wireframe,y===Bn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=n.properties.get(v);D.light=P}return v}function x(T,w,P,y,v){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Bn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const B=e.update(T),V=T.material;if(Array.isArray(V)){const X=B.groups;for(let $=0,I=X.length;$<I;$++){const F=X[$],H=V[F.materialIndex];if(H&&H.visible){const q=E(T,H,y,v);T.onBeforeShadow(n,T,w,P,B,q,F),n.renderBufferDirect(P,null,B,q,T,F),T.onAfterShadow(n,T,w,P,B,q,F)}}}else if(V.visible){const X=E(T,V,y,v);T.onBeforeShadow(n,T,w,P,B,X,null),n.renderBufferDirect(P,null,B,X,T,null),T.onAfterShadow(n,T,w,P,B,X,null)}}const D=T.children;for(let B=0,V=D.length;B<V;B++)x(D[B],w,P,y,v)}function A(T){T.target.removeEventListener("dispose",A);for(const P in c){const y=c[P],v=T.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const k_={[Za]:Ja,[Qa]:Pr,[eo]:no,[rs]:to,[Ja]:Za,[Pr]:Qa,[no]:eo,[to]:rs};function H_(n,e){function t(){let U=!1;const ae=new dt;let le=null;const ge=new dt(0,0,0,0);return{setMask:function(ie){le!==ie&&!U&&(n.colorMask(ie,ie,ie,ie),le=ie)},setLocked:function(ie){U=ie},setClear:function(ie,Q,xe,ke,pt){pt===!0&&(ie*=ke,Q*=ke,xe*=ke),ae.set(ie,Q,xe,ke),ge.equals(ae)===!1&&(n.clearColor(ie,Q,xe,ke),ge.copy(ae))},reset:function(){U=!1,le=null,ge.set(-1,0,0,0)}}}function i(){let U=!1,ae=!1,le=null,ge=null,ie=null;return{setReversed:function(Q){if(ae!==Q){const xe=e.get("EXT_clip_control");Q?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ae=Q;const ke=ie;ie=null,this.setClear(ke)}},getReversed:function(){return ae},setTest:function(Q){Q?ne(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(Q){le!==Q&&!U&&(n.depthMask(Q),le=Q)},setFunc:function(Q){if(ae&&(Q=k_[Q]),ge!==Q){switch(Q){case Za:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case eo:n.depthFunc(n.EQUAL);break;case to:n.depthFunc(n.GEQUAL);break;case Pr:n.depthFunc(n.GREATER);break;case no:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ie!==Q&&(ae&&(Q=1-Q),n.clearDepth(Q),ie=Q)},reset:function(){U=!1,le=null,ge=null,ie=null,ae=!1}}}function s(){let U=!1,ae=null,le=null,ge=null,ie=null,Q=null,xe=null,ke=null,pt=null;return{setTest:function(st){U||(st?ne(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(st){ae!==st&&!U&&(n.stencilMask(st),ae=st)},setFunc:function(st,Dn,wn){(le!==st||ge!==Dn||ie!==wn)&&(n.stencilFunc(st,Dn,wn),le=st,ge=Dn,ie=wn)},setOp:function(st,Dn,wn){(Q!==st||xe!==Dn||ke!==wn)&&(n.stencilOp(st,Dn,wn),Q=st,xe=Dn,ke=wn)},setLocked:function(st){U=st},setClear:function(st){pt!==st&&(n.clearStencil(st),pt=st)},reset:function(){U=!1,ae=null,le=null,ge=null,ie=null,Q=null,xe=null,ke=null,pt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,S=null,E=null,x=null,A=null,T=null,w=new Be(0,0,0),P=0,y=!1,v=null,C=null,D=null,B=null,V=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,I=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(F)[1]),$=I>=1):F.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),$=I>=2);let H=null,q={};const J=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ce=new dt().fromArray(J),ze=new dt().fromArray(ee);function Ye(U,ae,le,ge){const ie=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<le;xe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(ae+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return Q}const Z={};Z[n.TEXTURE_2D]=Ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(rs),Ne(!1),Me(Ll),ne(n.CULL_FACE),vt(ii);function ne(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function _e(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Oe(U,ae){return u[U]!==ae?(n.bindFramebuffer(U,ae),u[U]=ae,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ae(U,ae){let le=p,ge=!1;if(U){le=d.get(ae),le===void 0&&(le=[],d.set(ae,le));const ie=U.textures;if(le.length!==ie.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,xe=ie.length;Q<xe;Q++)le[Q]=n.COLOR_ATTACHMENT0+Q;le.length=ie.length,ge=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ge=!0);ge&&n.drawBuffers(le)}function et(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const zt={[Si]:n.FUNC_ADD,[Od]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};zt[Bd]=n.MIN,zt[kd]=n.MAX;const L={[Hd]:n.ZERO,[Vd]:n.ONE,[Gd]:n.SRC_COLOR,[ja]:n.SRC_ALPHA,[jd]:n.SRC_ALPHA_SATURATE,[qd]:n.DST_COLOR,[Xd]:n.DST_ALPHA,[Wd]:n.ONE_MINUS_SRC_COLOR,[Ka]:n.ONE_MINUS_SRC_ALPHA,[Yd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[Qd]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(U,ae,le,ge,ie,Q,xe,ke,pt,st){if(U===ii){_===!0&&(_e(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),U!==Fd){if(U!==m||st!==y){if((f!==Si||x!==Si)&&(n.blendEquation(n.FUNC_ADD),f=Si,x=Si),st)switch(U){case si:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,E=null,A=null,T=null,w.set(0,0,0),P=0,m=U,y=st}return}ie=ie||ae,Q=Q||le,xe=xe||ge,(ae!==f||ie!==x)&&(n.blendEquationSeparate(zt[ae],zt[ie]),f=ae,x=ie),(le!==S||ge!==E||Q!==A||xe!==T)&&(n.blendFuncSeparate(L[le],L[ge],L[Q],L[xe]),S=le,E=ge,A=Q,T=xe),(ke.equals(w)===!1||pt!==P)&&(n.blendColor(ke.r,ke.g,ke.b,pt),w.copy(ke),P=pt),m=U,y=!1}function He(U,ae){U.side===kn?_e(n.CULL_FACE):ne(n.CULL_FACE);let le=U.side===Kt;ae&&(le=!le),Ne(le),U.blending===si&&U.transparent===!1?vt(ii):vt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const ge=U.stencilWrite;o.setTest(ge),ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function Me(U){U!==Id?(ne(n.CULL_FACE),U!==C&&(U===Ll?n.cullFace(n.BACK):U===Ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),C=U}function xt(U){U!==D&&($&&n.lineWidth(U),D=U)}function ye(U,ae,le){U?(ne(n.POLYGON_OFFSET_FILL),(B!==ae||V!==le)&&(n.polygonOffset(ae,le),B=ae,V=le)):_e(n.POLYGON_OFFSET_FILL)}function We(U){U?ne(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function Lt(U){U===void 0&&(U=n.TEXTURE0+X-1),H!==U&&(n.activeTexture(U),H=U)}function Tt(U,ae,le){le===void 0&&(H===null?le=n.TEXTURE0+X-1:le=H);let ge=q[le];ge===void 0&&(ge={type:void 0,texture:void 0},q[le]=ge),(ge.type!==U||ge.texture!==ae)&&(H!==le&&(n.activeTexture(le),H=le),n.bindTexture(U,ae||Z[U]),ge.type=U,ge.texture=ae)}function R(){const U=q[H];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(U){ce.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function Ue(U){ze.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ze.copy(U))}function Ee(U,ae){let le=c.get(ae);le===void 0&&(le=new WeakMap,c.set(ae,le));let ge=le.get(U);ge===void 0&&(ge=n.getUniformBlockIndex(ae,U.name),le.set(U,ge))}function ue(U,ae){const ge=c.get(ae).get(U);l.get(ae)!==ge&&(n.uniformBlockBinding(ae,ge,U.__bindingPointIndex),l.set(ae,ge))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,q={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,S=null,E=null,x=null,A=null,T=null,w=new Be(0,0,0),P=0,y=!1,v=null,C=null,D=null,B=null,V=null,ce.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:_e,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:et,setBlending:vt,setMaterial:He,setFlipSided:Ne,setCullFace:Me,setLineWidth:xt,setPolygonOffset:ye,setScissorTest:We,activeTexture:Lt,bindTexture:Tt,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:be,texImage3D:re,updateUBOMapping:Ee,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:Se,texSubImage2D:K,texSubImage3D:te,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:fe,viewport:Ue,reset:Ve}}function V_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):Nr("canvas")}function _(R,M,k){let K=1;const te=Tt(R);if((te.width>k||te.height>k)&&(K=k/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(K*te.width),Te=Math.floor(K*te.height);u===void 0&&(u=g(Y,Te));const oe=M?g(Y,Te):u;return oe.width=Y,oe.height=Te,oe.getContext("2d").drawImage(R,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Y+"x"+Te+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,M,k,K,te=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=M;if(M===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),M===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),M===n.RGBA){const Te=te?Dr:it.getTransfer(K);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=Te===lt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(R,M){let k;return R?M===null||M===Ri||M===Is?k=n.DEPTH24_STENCIL8:M===Cn?k=n.DEPTH32F_STENCIL8:M===Ds&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ri||M===Is?k=n.DEPTH_COMPONENT24:M===Cn?k=n.DEPTH_COMPONENT32F:M===Ds&&(k=n.DEPTH_COMPONENT16),k}function A(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==En?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){const M=R.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function w(R){const M=R.target;M.removeEventListener("dispose",w),v(M)}function P(R){const M=i.get(R);if(M.__webglInit===void 0)return;const k=R.source,K=d.get(k);if(K){const te=K[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&y(R),Object.keys(K).length===0&&d.delete(k)}i.remove(R)}function y(R){const M=i.get(R);n.deleteTexture(M.__webglTexture);const k=R.source,K=d.get(k);delete K[M.__cacheKey],a.memory.textures--}function v(R){const M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let te=0;te<M.__webglFramebuffer[K].length;te++)n.deleteFramebuffer(M.__webglFramebuffer[K][te]);else n.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)n.deleteFramebuffer(M.__webglFramebuffer[K]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=R.textures;for(let K=0,te=k.length;K<te;K++){const Y=i.get(k[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(k[K])}i.remove(R)}let C=0;function D(){C=0}function B(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function V(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function X(R,M){const k=i.get(R);if(R.isVideoTexture&&We(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function $(R,M){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function I(R,M){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function F(R,M){const k=i.get(R);if(R.version>0&&k.__version!==R.version){ne(k,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}const H={[Lr]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[ro]:n.MIRRORED_REPEAT},q={[an]:n.NEAREST,[hf]:n.NEAREST_MIPMAP_NEAREST,[js]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[ra]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},J={[pf]:n.NEVER,[Mf]:n.ALWAYS,[mf]:n.LESS,[Th]:n.LEQUAL,[gf]:n.EQUAL,[xf]:n.GEQUAL,[_f]:n.GREATER,[vf]:n.NOTEQUAL};function ee(R,M){if(M.type===Cn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===En||M.magFilter===ra||M.magFilter===js||M.magFilter===wi||M.minFilter===En||M.minFilter===ra||M.minFilter===js||M.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,H[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,H[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,H[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,q[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,q[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,J[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==js&&M.minFilter!==wi||M.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ce(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T));const K=M.source;let te=d.get(K);te===void 0&&(te={},d.set(K,te));const Y=V(M);if(Y!==R.__cacheKey){te[Y]===void 0&&(te[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[Y].usedTimes++;const Te=te[R.__cacheKey];Te!==void 0&&(te[R.__cacheKey].usedTimes--,Te.usedTimes===0&&y(M)),R.__cacheKey=Y,R.__webglTexture=te[Y].texture}return k}function ze(R,M,k){return Math.floor(Math.floor(R/k)/M)}function Ye(R,M,k,K){const Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,K,M.data);else{Y.sort((re,fe)=>re.start-fe.start);let Te=0;for(let re=1;re<Y.length;re++){const fe=Y[Te],Ue=Y[re],Ee=fe.start+fe.count,ue=ze(Ue.start,M.width,4),Ve=ze(fe.start,M.width,4);Ue.start<=Ee+1&&ue===Ve&&ze(Ue.start+Ue.count-1,M.width,4)===ue?fe.count=Math.max(fe.count,Ue.start+Ue.count-fe.start):(++Te,Y[Te]=Ue)}Y.length=Te+1;const oe=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let re=0,fe=Y.length;re<fe;re++){const Ue=Y[re],Ee=Math.floor(Ue.start/4),ue=Math.ceil(Ue.count/4),Ve=Ee%M.width,U=Math.floor(Ee/M.width),ae=ue,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Ve,U,ae,le,k,K,M.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function Z(R,M,k){let K=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=n.TEXTURE_3D);const te=ce(R,M),Y=M.source;t.bindTexture(K,R.__webglTexture,n.TEXTURE0+k);const Te=i.get(Y);if(Y.version!==Te.__version||te===!0){t.activeTexture(n.TEXTURE0+k);const oe=it.getPrimaries(it.workingColorSpace),Se=M.colorSpace===Qn?null:it.getPrimaries(M.colorSpace),be=M.colorSpace===Qn||oe===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let re=_(M.image,!1,s.maxTextureSize);re=Lt(M,re);const fe=r.convert(M.format,M.colorSpace),Ue=r.convert(M.type);let Ee=E(M.internalFormat,fe,Ue,M.colorSpace,M.isVideoTexture);ee(K,M);let ue;const Ve=M.mipmaps,U=M.isVideoTexture!==!0,ae=Te.__version===void 0||te===!0,le=Y.dataReady,ge=A(M,re);if(M.isDepthTexture)Ee=x(M.format===Ns,M.type),ae&&(U?t.texStorage2D(n.TEXTURE_2D,1,Ee,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ee,re.width,re.height,0,fe,Ue,null));else if(M.isDataTexture)if(Ve.length>0){U&&ae&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,Ve[0].width,Ve[0].height);for(let ie=0,Q=Ve.length;ie<Q;ie++)ue=Ve[ie],U?le&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ue.width,ue.height,fe,Ue,ue.data):t.texImage2D(n.TEXTURE_2D,ie,Ee,ue.width,ue.height,0,fe,Ue,ue.data);M.generateMipmaps=!1}else U?(ae&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,re.width,re.height),le&&Ye(M,re,fe,Ue)):t.texImage2D(n.TEXTURE_2D,0,Ee,re.width,re.height,0,fe,Ue,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ee,Ve[0].width,Ve[0].height,re.depth);for(let ie=0,Q=Ve.length;ie<Q;ie++)if(ue=Ve[ie],M.format!==fn)if(fe!==null)if(U){if(le)if(M.layerUpdates.size>0){const xe=fc(ue.width,ue.height,M.format,M.type);for(const ke of M.layerUpdates){const pt=ue.data.subarray(ke*xe/ue.data.BYTES_PER_ELEMENT,(ke+1)*xe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ke,ue.width,ue.height,1,fe,pt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,re.depth,fe,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Ee,ue.width,ue.height,re.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,re.depth,fe,Ue,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Ee,ue.width,ue.height,re.depth,0,fe,Ue,ue.data)}else{U&&ae&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,Ve[0].width,Ve[0].height);for(let ie=0,Q=Ve.length;ie<Q;ie++)ue=Ve[ie],M.format!==fn?fe!==null?U?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,ue.width,ue.height,fe,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Ee,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ue.width,ue.height,fe,Ue,ue.data):t.texImage2D(n.TEXTURE_2D,ie,Ee,ue.width,ue.height,0,fe,Ue,ue.data)}else if(M.isDataArrayTexture)if(U){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ee,re.width,re.height,re.depth),le)if(M.layerUpdates.size>0){const ie=fc(re.width,re.height,M.format,M.type);for(const Q of M.layerUpdates){const xe=re.data.subarray(Q*ie/re.data.BYTES_PER_ELEMENT,(Q+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,fe,Ue,xe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,fe,Ue,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,re.width,re.height,re.depth,0,fe,Ue,re.data);else if(M.isData3DTexture)U?(ae&&t.texStorage3D(n.TEXTURE_3D,ge,Ee,re.width,re.height,re.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,fe,Ue,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,re.width,re.height,re.depth,0,fe,Ue,re.data);else if(M.isFramebufferTexture){if(ae)if(U)t.texStorage2D(n.TEXTURE_2D,ge,Ee,re.width,re.height);else{let ie=re.width,Q=re.height;for(let xe=0;xe<ge;xe++)t.texImage2D(n.TEXTURE_2D,xe,Ee,ie,Q,0,fe,Ue,null),ie>>=1,Q>>=1}}else if(Ve.length>0){if(U&&ae){const ie=Tt(Ve[0]);t.texStorage2D(n.TEXTURE_2D,ge,Ee,ie.width,ie.height)}for(let ie=0,Q=Ve.length;ie<Q;ie++)ue=Ve[ie],U?le&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe,Ue,ue):t.texImage2D(n.TEXTURE_2D,ie,Ee,fe,Ue,ue);M.generateMipmaps=!1}else if(U){if(ae){const ie=Tt(re);t.texStorage2D(n.TEXTURE_2D,ge,Ee,ie.width,ie.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ue,re)}else t.texImage2D(n.TEXTURE_2D,0,Ee,fe,Ue,re);m(M)&&f(K),Te.__version=Y.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ne(R,M,k){if(M.image.length!==6)return;const K=ce(R,M),te=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);const Y=i.get(te);if(te.version!==Y.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const Te=it.getPrimaries(it.workingColorSpace),oe=M.colorSpace===Qn?null:it.getPrimaries(M.colorSpace),Se=M.colorSpace===Qn||Te===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const be=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let Q=0;Q<6;Q++)!be&&!re?fe[Q]=_(M.image[Q],!0,s.maxCubemapSize):fe[Q]=re?M.image[Q].image:M.image[Q],fe[Q]=Lt(M,fe[Q]);const Ue=fe[0],Ee=r.convert(M.format,M.colorSpace),ue=r.convert(M.type),Ve=E(M.internalFormat,Ee,ue,M.colorSpace),U=M.isVideoTexture!==!0,ae=Y.__version===void 0||K===!0,le=te.dataReady;let ge=A(M,Ue);ee(n.TEXTURE_CUBE_MAP,M);let ie;if(be){U&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ve,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){ie=fe[Q].mipmaps;for(let xe=0;xe<ie.length;xe++){const ke=ie[xe];M.format!==fn?Ee!==null?U?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,ke.width,ke.height,Ee,ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,Ve,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,ke.width,ke.height,Ee,ue,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,Ve,ke.width,ke.height,0,Ee,ue,ke.data)}}}else{if(ie=M.mipmaps,U&&ae){ie.length>0&&ge++;const Q=Tt(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,fe[Q].width,fe[Q].height,Ee,ue,fe[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,fe[Q].width,fe[Q].height,0,Ee,ue,fe[Q].data);for(let xe=0;xe<ie.length;xe++){const pt=ie[xe].image[Q].image;U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,pt.width,pt.height,Ee,ue,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,Ve,pt.width,pt.height,0,Ee,ue,pt.data)}}else{U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ee,ue,fe[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Ee,ue,fe[Q]);for(let xe=0;xe<ie.length;xe++){const ke=ie[xe];U?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,Ee,ue,ke.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,Ve,Ee,ue,ke.image[Q])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),Y.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _e(R,M,k,K,te,Y){const Te=r.convert(k.format,k.colorSpace),oe=r.convert(k.type),Se=E(k.internalFormat,Te,oe,k.colorSpace),be=i.get(M),re=i.get(k);if(re.__renderTarget=M,!be.__hasExternalTextures){const fe=Math.max(1,M.width>>Y),Ue=Math.max(1,M.height>>Y);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Y,Se,fe,Ue,M.depth,0,Te,oe,null):t.texImage2D(te,Y,Se,fe,Ue,0,Te,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ye(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,te,re.__webglTexture,0,xt(M)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,te,re.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(R,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){const K=M.depthTexture,te=K&&K.isDepthTexture?K.type:null,Y=x(M.stencilBuffer,te),Te=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=xt(M);ye(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Y,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,R)}else{const K=M.textures;for(let te=0;te<K.length;te++){const Y=K[te],Te=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),Se=E(Y.internalFormat,Te,oe,Y.colorSpace),be=xt(M);k&&ye(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Se,M.width,M.height):ye(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,Se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const te=K.__webglTexture,Y=xt(M);if(M.depthTexture.format===Us)ye(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(M.depthTexture.format===Ns)ye(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function et(R){const M=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?Ae(M.__webglFramebuffer[0],R):Ae(M.__webglFramebuffer,R)}else if(k){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=n.createRenderbuffer(),Oe(M.__webglDepthbuffer[K],R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Y)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Oe(M.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(R,M,k){const K=i.get(R);M!==void 0&&_e(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&et(R)}function L(R){const M=R.texture,k=i.get(R),K=i.get(M);R.addEventListener("dispose",w);const te=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=M.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let Se=0;Se<M.mipmaps.length;Se++)k.__webglFramebuffer[oe][Se]=n.createFramebuffer()}else k.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)k.__webglFramebuffer[oe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Te)for(let oe=0,Se=te.length;oe<Se;oe++){const be=i.get(te[oe]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ye(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<te.length;oe++){const Se=te[oe];k.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);const be=r.convert(Se.format,Se.colorSpace),re=r.convert(Se.type),fe=E(Se.internalFormat,be,re,Se.colorSpace,R.isXRRenderTarget===!0),Ue=xt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,fe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ee(n.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)_e(k.__webglFramebuffer[oe][Se],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se);else _e(k.__webglFramebuffer[oe],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let oe=0,Se=te.length;oe<Se;oe++){const be=te[oe],re=i.get(be);let fe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,re.__webglTexture),ee(fe,be),_e(k.__webglFramebuffer,R,be,n.COLOR_ATTACHMENT0+oe,fe,0),m(be)&&f(fe)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,K.__webglTexture),ee(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)_e(k.__webglFramebuffer[Se],R,M,n.COLOR_ATTACHMENT0,oe,Se);else _e(k.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,oe,0);m(M)&&f(oe),t.unbindTexture()}R.depthBuffer&&et(R)}function vt(R){const M=R.textures;for(let k=0,K=M.length;k<K;k++){const te=M[k];if(m(te)){const Y=S(R),Te=i.get(te).__webglTexture;t.bindTexture(Y,Te),f(Y),t.unbindTexture()}}}const He=[],Ne=[];function Me(R){if(R.samples>0){if(ye(R)===!1){const M=R.textures,k=R.width,K=R.height;let te=n.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(R),oe=M.length>1;if(oe)for(let be=0;be<M.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Se=R.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<M.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);const re=i.get(M[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,te,n.NEAREST),l===!0&&(He.length=0,Ne.length=0,He.push(n.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(He.push(Y),Ne.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<M.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);const re=i.get(M[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function ye(R){const M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Lt(R,M){const k=R.colorSpace,K=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==ls&&k!==Qn&&(it.getTransfer(k)===lt?(K!==fn||te!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=I,this.setTextureCube=F,this.rebindTextures=zt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ye}function G_(n,e){function t(i,s=Qn){let r;const a=it.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===el)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return n.BYTE;if(i===xh)return n.SHORT;if(i===Ds)return n.UNSIGNED_SHORT;if(i===Jo)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===Sh)return n.ALPHA;if(i===bh)return n.RGB;if(i===fn)return n.RGBA;if(i===Us)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===tl)return n.RED;if(i===nl)return n.RED_INTEGER;if(i===Eh)return n.RG;if(i===il)return n.RG_INTEGER;if(i===sl)return n.RGBA_INTEGER;if(i===br||i===Er||i===Tr||i===wr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ao||i===oo||i===lo||i===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ho||i===uo||i===fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ho||i===uo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===po||i===mo||i===go||i===_o||i===vo||i===xo||i===Mo||i===yo||i===So||i===bo||i===Eo||i===To||i===wo||i===Ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===go)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===So)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===To)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ro||i===Co||i===Po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ro)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lo||i===Do||i===Io||i===Uo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X_=`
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

}`;class $_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Oh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new _n({vertexShader:W_,fragmentShader:X_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q_ extends ds{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new $_,f={},S=t.getContextAttributes();let E=null,x=null;const A=[],T=[],w=new Ke;let P=null;const y=new Yt;y.viewport=new dt;const v=new Yt;v.viewport=new dt;const C=[y,v],D=new fp;let B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=A[Z];return ne===void 0&&(ne=new Ra,A[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=A[Z];return ne===void 0&&(ne=new Ra,A[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=A[Z];return ne===void 0&&(ne=new Ra,A[Z]=ne),ne.getHandSpace()};function X(Z){const ne=T.indexOf(Z.inputSource);if(ne===-1)return;const _e=A[ne];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,c||a),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",I);for(let Z=0;Z<A.length;Z++){const ne=T[Z];ne!==null&&(T[Z]=null,A[Z].disconnect(ne))}B=null,V=null,m.reset();for(const Z in f)delete f[Z];e.setRenderTarget(E),p=null,d=null,u=null,s=null,x=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",I),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Oe=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=S.stencil?Ns:Us,Oe=S.stencil?Is:Ri);const et={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ci(d.textureWidth,d.textureHeight,{format:fn,type:Ln,depthTexture:new Fh(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _e={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ci(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(Z){for(let ne=0;ne<Z.removed.length;ne++){const _e=Z.removed[ne],Oe=T.indexOf(_e);Oe>=0&&(T[Oe]=null,A[Oe].disconnect(_e))}for(let ne=0;ne<Z.added.length;ne++){const _e=Z.added[ne];let Oe=T.indexOf(_e);if(Oe===-1){for(let et=0;et<A.length;et++)if(et>=T.length){T.push(_e),Oe=et;break}else if(T[et]===null){T[et]=_e,Oe=et;break}if(Oe===-1)break}const Ae=A[Oe];Ae&&Ae.connect(_e)}}const F=new N,H=new N;function q(Z,ne,_e){F.setFromMatrixPosition(ne.matrixWorld),H.setFromMatrixPosition(_e.matrixWorld);const Oe=F.distanceTo(H),Ae=ne.projectionMatrix.elements,et=_e.projectionMatrix.elements,zt=Ae[14]/(Ae[10]-1),L=Ae[14]/(Ae[10]+1),vt=(Ae[9]+1)/Ae[5],He=(Ae[9]-1)/Ae[5],Ne=(Ae[8]-1)/Ae[0],Me=(et[8]+1)/et[0],xt=zt*Ne,ye=zt*Me,We=Oe/(-Ne+Me),Lt=We*-Ne;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Lt),Z.translateZ(We),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ae[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Tt=zt+We,R=L+We,M=xt-Lt,k=ye+(Oe-Lt),K=vt*L/R*Tt,te=He*L/R*Tt;Z.projectionMatrix.makePerspective(M,k,K,te,Tt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function J(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,_e=Z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),D.near=v.near=y.near=ne,D.far=v.far=y.far=_e,(B!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,y.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;const Oe=Z.parent,Ae=D.cameras;J(D,Oe);for(let et=0;et<Ae.length;et++)J(Ae[et],Oe);Ae.length===2?q(D,y,v):D.projectionMatrix.copy(y.projectionMatrix),ee(Z,D,Oe)};function ee(Z,ne,_e){_e===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ur*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return f[Z]};let ce=null;function ze(Z,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){const _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Oe=!1;_e.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let L=0;L<_e.length;L++){const vt=_e[L];let He=null;if(p!==null)He=p.getViewport(vt);else{const Me=u.getViewSubImage(d,vt);He=Me.viewport,L===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let Ne=C[L];Ne===void 0&&(Ne=new Yt,Ne.layers.enable(L),Ne.viewport=new dt,C[L]=Ne),Ne.matrix.fromArray(vt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(vt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(He.x,He.y,He.width,He.height),L===0&&(D.matrix.copy(Ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(Ne)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const L=u.getDepthInformation(_e[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let L=0;L<_e.length;L++){const vt=_e[L].camera;if(vt){let He=f[vt];He||(He=new Oh,f[vt]=He);const Ne=u.getCameraImage(vt);He.sourceTexture=Ne}}}}for(let _e=0;_e<A.length;_e++){const Oe=T[_e],Ae=A[_e];Oe!==null&&Ae!==void 0&&Ae.update(Oe,ne,c||a)}ce&&ce(Z,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Ye=new Bh;Ye.setAnimationLoop(ze),this.setAnimationLoop=function(Z){ce=Z},this.dispose=function(){}}}const Mi=new Tn,Y_=new rt;function j_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Lh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,E,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=e.get(f),E=S.envMap,x=S.envMapRotation;E&&(m.envMap.value=E,Mi.copy(x),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(Mi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K_(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){const x=E.program;i.uniformBlockBinding(S,x)}function c(S,E){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));const A=E.program;i.updateUBOMapping(S,A);const T=e.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){const E=u();S.__bindingPointIndex=E;const x=n.createBuffer(),A=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const E=s[S.id],x=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,w=x.length;T<w;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,v=P.length;y<v;y++){const C=P[y];if(p(C,T,y,A)===!0){const D=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let X=0;X<B.length;X++){const $=B[X],I=_($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,D+V,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,V),V+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,E,x,A){const T=S.value,w=E+"_"+x;if(A[w]===void 0)return typeof T=="number"||typeof T=="boolean"?A[w]=T:A[w]=T.clone(),!0;{const P=A[w];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[w]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(S){const E=S.uniforms;let x=0;const A=16;for(let w=0,P=E.length;w<P;w++){const y=Array.isArray(E[w])?E[w]:[E[w]];for(let v=0,C=y.length;v<C;v++){const D=y[v],B=Array.isArray(D.value)?D.value:[D.value];for(let V=0,X=B.length;V<X;V++){const $=B[V],I=_($),F=x%A,H=F%I.boundary,q=F+H;x+=H,q!==0&&A-q<I.storage&&(x+=A-q),D.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=I.storage}}}const T=x%A;return T>0&&(x+=A-T),S.__size=x,S.__cache={},this}function _(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){const E=S.target;E.removeEventListener("dispose",m);const x=a.indexOf(E.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(const S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Z_{constructor(e={}){const{canvas:t=bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=nn;let T=0,w=0,P=null,y=-1,v=null;const C=new dt,D=new dt;let B=null;const V=new Be(0);let X=0,$=t.width,I=t.height,F=1,H=null,q=null;const J=new dt(0,0,$,I),ee=new dt(0,0,$,I);let ce=!1;const ze=new hl;let Ye=!1,Z=!1;const ne=new rt,_e=new N,Oe=new dt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function zt(){return P===null?F:1}let L=i;function vt(b,O){return t.getContext(b,O)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ko}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ie,!1),L===null){const O="webgl2";if(L=vt(O,b),L===null)throw vt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let He,Ne,Me,xt,ye,We,Lt,Tt,R,M,k,K,te,Y,Te,oe,Se,be,re,fe,Ue,Ee,ue,Ve;function U(){He=new og(L),He.init(),Ee=new G_(L,He),Ne=new eg(L,He,e,Ee),Me=new H_(L,He),Ne.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),xt=new hg(L),ye=new R_,We=new V_(L,He,Me,ye,Ne,Ee,xt),Lt=new ng(x),Tt=new ag(x),R=new gp(L),ue=new J0(L,R),M=new lg(L,R,xt,ue),k=new dg(L,M,R,xt),re=new ug(L,Ne,We),oe=new tg(ye),K=new A_(x,Lt,Tt,He,Ne,ue,oe),te=new j_(x,ye),Y=new P_,Te=new F_(He),be=new Z0(x,Lt,Tt,Me,k,p,l),Se=new B_(x,k,Ne),Ve=new K_(L,xt,Ne,Me),fe=new Q0(L,He,xt),Ue=new cg(L,He,xt),xt.programs=K.programs,x.capabilities=Ne,x.extensions=He,x.properties=ye,x.renderLists=Y,x.shadowMap=Se,x.state=Me,x.info=xt}U();const ae=new q_(x,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=He.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=He.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b!==void 0&&(F=b,this.setSize($,I,!1))},this.getSize=function(b){return b.set($,I)},this.setSize=function(b,O,G=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,I=O,t.width=Math.floor(b*F),t.height=Math.floor(O*F),G===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set($*F,I*F).floor()},this.setDrawingBufferSize=function(b,O,G){$=b,I=O,F=G,t.width=Math.floor(b*G),t.height=Math.floor(O*G),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,O,G,W){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,O,G,W),Me.viewport(C.copy(J).multiplyScalar(F).round())},this.getScissor=function(b){return b.copy(ee)},this.setScissor=function(b,O,G,W){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,O,G,W),Me.scissor(D.copy(ee).multiplyScalar(F).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(b){Me.setScissorTest(ce=b)},this.setOpaqueSort=function(b){H=b},this.setTransparentSort=function(b){q=b},this.getClearColor=function(b){return b.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,G=!0){let W=0;if(b){let z=!1;if(P!==null){const se=P.texture.format;z=se===sl||se===il||se===nl}if(z){const se=P.texture.type,de=se===Ln||se===Ri||se===Ds||se===Is||se===Qo||se===el,ve=be.getClearColor(),me=be.getClearAlpha(),Ie=ve.r,Fe=ve.g,Re=ve.b;de?(g[0]=Ie,g[1]=Fe,g[2]=Re,g[3]=me,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ie,_[1]=Fe,_[2]=Re,_[3]=me,L.clearBufferiv(L.COLOR,0,_))}else W|=L.COLOR_BUFFER_BIT}O&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),be.dispose(),Y.dispose(),Te.dispose(),ye.dispose(),Lt.dispose(),Tt.dispose(),k.dispose(),ue.dispose(),Ve.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",wn),ae.removeEventListener("sessionend",Ml),fi.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=xt.autoReset,O=Se.enabled,G=Se.autoUpdate,W=Se.needsUpdate,z=Se.type;U(),xt.autoReset=b,Se.enabled=O,Se.autoUpdate=G,Se.needsUpdate=W,Se.type=z}function ie(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){const O=b.target;O.removeEventListener("dispose",Q),xe(O)}function xe(b){ke(b),ye.remove(b)}function ke(b){const O=ye.get(b).programs;O!==void 0&&(O.forEach(function(G){K.releaseProgram(G)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,G,W,z,se){O===null&&(O=Ae);const de=z.isMesh&&z.matrixWorld.determinant()<0,ve=Qh(b,O,G,W,z);Me.setMaterial(W,de);let me=G.index,Ie=1;if(W.wireframe===!0){if(me=M.getWireframeAttribute(G),me===void 0)return;Ie=2}const Fe=G.drawRange,Re=G.attributes.position;let Je=Fe.start*Ie,at=(Fe.start+Fe.count)*Ie;se!==null&&(Je=Math.max(Je,se.start*Ie),at=Math.min(at,(se.start+se.count)*Ie)),me!==null?(Je=Math.max(Je,0),at=Math.min(at,me.count)):Re!=null&&(Je=Math.max(Je,0),at=Math.min(at,Re.count));const Et=at-Je;if(Et<0||Et===1/0)return;ue.setup(z,W,ve,G,me);let gt,ft=fe;if(me!==null&&(gt=R.get(me),ft=Ue,ft.setIndex(gt)),z.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*zt()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(z.isLine){let Pe=W.linewidth;Pe===void 0&&(Pe=1),Me.setLineWidth(Pe*zt()),z.isLineSegments?ft.setMode(L.LINES):z.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else z.isPoints?ft.setMode(L.POINTS):z.isSprite&&ft.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))ft.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Pe=z._multiDrawStarts,Mt=z._multiDrawCounts,nt=z._multiDrawCount,Jt=me?R.get(me).bytesPerElement:1,Fi=ye.get(W).currentProgram.getUniforms();for(let Qt=0;Qt<nt;Qt++)Fi.setValue(L,"_gl_DrawID",Qt),ft.render(Pe[Qt]/Jt,Mt[Qt])}else if(z.isInstancedMesh)ft.renderInstances(Je,Et,z.count);else if(G.isInstancedBufferGeometry){const Pe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,Pe);ft.renderInstances(Je,Et,Mt)}else ft.render(Je,Et)};function pt(b,O,G){b.transparent===!0&&b.side===kn&&b.forceSinglePass===!1?(b.side=Kt,b.needsUpdate=!0,Ys(b,O,G),b.side=hi,b.needsUpdate=!0,Ys(b,O,G),b.side=kn):Ys(b,O,G)}this.compile=function(b,O,G=null){G===null&&(G=b),f=Te.get(G),f.init(O),E.push(f),G.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),b!==G&&b.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const W=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const se=z.material;if(se)if(Array.isArray(se))for(let de=0;de<se.length;de++){const ve=se[de];pt(ve,G,z),W.add(ve)}else pt(se,G,z),W.add(se)}),f=E.pop(),W},this.compileAsync=function(b,O,G=null){const W=this.compile(b,O,G);return new Promise(z=>{function se(){if(W.forEach(function(de){ye.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){z(b);return}setTimeout(se,10)}He.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let st=null;function Dn(b){st&&st(b)}function wn(){fi.stop()}function Ml(){fi.start()}const fi=new Bh;fi.setAnimationLoop(Dn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(b){st=b,ae.setAnimationLoop(b),b===null?fi.stop():fi.start()},ae.addEventListener("sessionstart",wn),ae.addEventListener("sessionend",Ml),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,P),f=Te.get(b,E.length),f.init(O),E.push(f),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ze.setFromProjectionMatrix(ne,Pn,O.reversedDepth),Z=this.localClippingEnabled,Ye=oe.init(this.clippingPlanes,Z),m=Y.get(b,S.length),m.init(),S.push(m),ae.enabled===!0&&ae.isPresenting===!0){const se=x.xr.getDepthSensingMesh();se!==null&&ta(se,O,-1/0,x.sortObjects)}ta(b,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(H,q),et=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,et&&be.addToRenderList(m,b),this.info.render.frame++,Ye===!0&&oe.beginShadows();const G=f.state.shadowsArray;Se.render(G,b,O),Ye===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(f.setupLights(),O.isArrayCamera){const se=O.cameras;if(z.length>0)for(let de=0,ve=se.length;de<ve;de++){const me=se[de];Sl(W,z,b,me)}et&&be.render(b);for(let de=0,ve=se.length;de<ve;de++){const me=se[de];yl(m,b,me,me.viewport)}}else z.length>0&&Sl(W,z,b,O),et&&be.render(b),yl(m,b,O);P!==null&&w===0&&(We.updateMultisampleRenderTarget(P),We.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(x,b,O),ue.resetDefaultState(),y=-1,v=null,E.pop(),E.length>0?(f=E[E.length-1],Ye===!0&&oe.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ta(b,O,G,W){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ze.intersectsSprite(b)){W&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);const de=k.update(b),ve=b.material;ve.visible&&m.push(b,de,ve,G,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ze.intersectsObject(b))){const de=k.update(b),ve=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Oe.copy(de.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(ve)){const me=de.groups;for(let Ie=0,Fe=me.length;Ie<Fe;Ie++){const Re=me[Ie],Je=ve[Re.materialIndex];Je&&Je.visible&&m.push(b,de,Je,G,Oe.z,Re)}}else ve.visible&&m.push(b,de,ve,G,Oe.z,null)}}const se=b.children;for(let de=0,ve=se.length;de<ve;de++)ta(se[de],O,G,W)}function yl(b,O,G,W){const z=b.opaque,se=b.transmissive,de=b.transparent;f.setupLightsView(G),Ye===!0&&oe.setGlobalState(x.clippingPlanes,G),W&&Me.viewport(C.copy(W)),z.length>0&&qs(z,O,G),se.length>0&&qs(se,O,G),de.length>0&&qs(de,O,G),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Sl(b,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new Ci(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Ws:Ln,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const se=f.state.transmissionRenderTarget[W.id],de=W.viewport||C;se.setSize(de.z*x.transmissionResolutionScale,de.w*x.transmissionResolutionScale);const ve=x.getRenderTarget(),me=x.getActiveCubeFace(),Ie=x.getActiveMipmapLevel();x.setRenderTarget(se),x.getClearColor(V),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),et&&be.render(G);const Fe=x.toneMapping;x.toneMapping=ri;const Re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),Ye===!0&&oe.setGlobalState(x.clippingPlanes,W),qs(b,G,W),We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se),He.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let at=0,Et=O.length;at<Et;at++){const gt=O[at],ft=gt.object,Pe=gt.geometry,Mt=gt.material,nt=gt.group;if(Mt.side===kn&&ft.layers.test(W.layers)){const Jt=Mt.side;Mt.side=Kt,Mt.needsUpdate=!0,bl(ft,G,W,Pe,Mt,nt),Mt.side=Jt,Mt.needsUpdate=!0,Je=!0}}Je===!0&&(We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se))}x.setRenderTarget(ve,me,Ie),x.setClearColor(V,X),Re!==void 0&&(W.viewport=Re),x.toneMapping=Fe}function qs(b,O,G){const W=O.isScene===!0?O.overrideMaterial:null;for(let z=0,se=b.length;z<se;z++){const de=b[z],ve=de.object,me=de.geometry,Ie=de.group;let Fe=de.material;Fe.allowOverride===!0&&W!==null&&(Fe=W),ve.layers.test(G.layers)&&bl(ve,O,G,me,Fe,Ie)}}function bl(b,O,G,W,z,se){b.onBeforeRender(x,O,G,W,z,se),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(x,O,G,W,b,se),z.transparent===!0&&z.side===kn&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,x.renderBufferDirect(G,O,W,z,b,se),z.side=hi,z.needsUpdate=!0,x.renderBufferDirect(G,O,W,z,b,se),z.side=kn):x.renderBufferDirect(G,O,W,z,b,se),b.onAfterRender(x,O,G,W,z,se)}function Ys(b,O,G){O.isScene!==!0&&(O=Ae);const W=ye.get(b),z=f.state.lights,se=f.state.shadowsArray,de=z.state.version,ve=K.getParameters(b,z.state,se,O,G),me=K.getProgramCacheKey(ve);let Ie=W.programs;W.environment=b.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(b.isMeshStandardMaterial?Tt:Lt).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ie===void 0&&(b.addEventListener("dispose",Q),Ie=new Map,W.programs=Ie);let Fe=Ie.get(me);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===de)return Tl(b,ve),Fe}else ve.uniforms=K.getUniforms(b),b.onBeforeCompile(ve,x),Fe=K.acquireProgram(ve,me),Ie.set(me,Fe),W.uniforms=ve.uniforms;const Re=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=oe.uniform),Tl(b,ve),W.needsLights=tu(b),W.lightsStateVersion=de,W.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.directionalShadowMap.value=z.state.directionalShadowMap,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotShadowMap.value=z.state.spotShadowMap,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMap.value=z.state.pointShadowMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function El(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Ar.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Tl(b,O){const G=ye.get(b);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Qh(b,O,G,W,z){O.isScene!==!0&&(O=Ae),We.resetTextureUnits();const se=O.fog,de=W.isMeshStandardMaterial?O.environment:null,ve=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ls,me=(W.isMeshStandardMaterial?Tt:Lt).get(W.envMap||de),Ie=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Fe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,at=!!G.morphAttributes.color;let Et=ri;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Et=x.toneMapping);const gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=gt!==void 0?gt.length:0,Pe=ye.get(W),Mt=f.state.lights;if(Ye===!0&&(Z===!0||b!==v)){const Gt=b===v&&W.id===y;oe.setState(W,b,Gt)}let nt=!1;W.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Mt.state.version||Pe.outputColorSpace!==ve||z.isBatchedMesh&&Pe.batching===!1||!z.isBatchedMesh&&Pe.batching===!0||z.isBatchedMesh&&Pe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pe.instancing===!1||!z.isInstancedMesh&&Pe.instancing===!0||z.isSkinnedMesh&&Pe.skinning===!1||!z.isSkinnedMesh&&Pe.skinning===!0||z.isInstancedMesh&&Pe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pe.instancingMorph===!1&&z.morphTexture!==null||Pe.envMap!==me||W.fog===!0&&Pe.fog!==se||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==oe.numPlanes||Pe.numIntersection!==oe.numIntersection)||Pe.vertexAlphas!==Ie||Pe.vertexTangents!==Fe||Pe.morphTargets!==Re||Pe.morphNormals!==Je||Pe.morphColors!==at||Pe.toneMapping!==Et||Pe.morphTargetsCount!==ft)&&(nt=!0):(nt=!0,Pe.__version=W.version);let Jt=Pe.currentProgram;nt===!0&&(Jt=Ys(W,O,z));let Fi=!1,Qt=!1,gs=!1;const yt=Jt.getUniforms(),ln=Pe.uniforms;if(Me.useProgram(Jt.program)&&(Fi=!0,Qt=!0,gs=!0),W.id!==y&&(y=W.id,Qt=!0),Fi||v!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),yt.setValue(L,"projectionMatrix",b.projectionMatrix),yt.setValue(L,"viewMatrix",b.matrixWorldInverse);const Xt=yt.map.cameraPosition;Xt!==void 0&&Xt.setValue(L,_e.setFromMatrixPosition(b.matrixWorld)),Ne.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,Qt=!0,gs=!0)}if(z.isSkinnedMesh){yt.setOptional(L,z,"bindMatrix"),yt.setOptional(L,z,"bindMatrixInverse");const Gt=z.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),yt.setValue(L,"boneTexture",Gt.boneTexture,We))}z.isBatchedMesh&&(yt.setOptional(L,z,"batchingTexture"),yt.setValue(L,"batchingTexture",z._matricesTexture,We),yt.setOptional(L,z,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",z._indirectTexture,We),yt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",z._colorsTexture,We));const cn=G.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&re.update(z,G,Jt),(Qt||Pe.receiveShadow!==z.receiveShadow)&&(Pe.receiveShadow=z.receiveShadow,yt.setValue(L,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ln.envMap.value=me,ln.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(ln.envMapIntensity.value=O.environmentIntensity),Qt&&(yt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Pe.needsLights&&eu(ln,gs),se&&W.fog===!0&&te.refreshFogUniforms(ln,se),te.refreshMaterialUniforms(ln,W,F,I,f.state.transmissionRenderTarget[b.id]),Ar.upload(L,El(Pe),ln,We)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ar.upload(L,El(Pe),ln,We),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(L,"center",z.center),yt.setValue(L,"modelViewMatrix",z.modelViewMatrix),yt.setValue(L,"normalMatrix",z.normalMatrix),yt.setValue(L,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Gt=W.uniformsGroups;for(let Xt=0,na=Gt.length;Xt<na;Xt++){const pi=Gt[Xt];Ve.update(pi,Jt),Ve.bind(pi,Jt)}}return Jt}function eu(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function tu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,O,G){const W=ye.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ye.get(b.texture).__webglTexture=O,ye.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const G=ye.get(b);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const nu=L.createFramebuffer();this.setRenderTarget=function(b,O=0,G=0){P=b,T=O,w=G;let W=!0,z=null,se=!1,de=!1;if(b){const me=ye.get(b);if(me.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(me.__hasExternalTextures)We.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Re=b.depthTexture;if(me.__boundDepthTexture!==Re){if(Re!==null&&ye.has(Re)&&(b.width!==Re.image.width||b.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}const Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(de=!0);const Fe=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?z=Fe[O][G]:z=Fe[O],se=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?z=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[G]:z=Fe,C.copy(b.viewport),D.copy(b.scissor),B=b.scissorTest}else C.copy(J).multiplyScalar(F).floor(),D.copy(ee).multiplyScalar(F).floor(),B=ce;if(G!==0&&(z=nu),Me.bindFramebuffer(L.FRAMEBUFFER,z)&&W&&Me.drawBuffers(b,z),Me.viewport(C),Me.scissor(D),Me.setScissorTest(B),se){const me=ye.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,G)}else if(de){const me=O;for(let Ie=0;Ie<b.textures.length;Ie++){const Fe=ye.get(b.textures[Ie]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ie,Fe.__webglTexture,G,me)}}else if(b!==null&&G!==0){const me=ye.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(b,O,G,W,z,se,de,ve=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){Me.bindFramebuffer(L.FRAMEBUFFER,me);try{const Ie=b.textures[ve],Fe=Ie.format,Re=Ie.type;if(!Ne.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-W&&G>=0&&G<=b.height-z&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(O,G,W,z,Ee.convert(Fe),Ee.convert(Re),se))}finally{const Ie=P!==null?ye.get(P).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(b,O,G,W,z,se,de,ve=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me)if(O>=0&&O<=b.width-W&&G>=0&&G<=b.height-z){Me.bindFramebuffer(L.FRAMEBUFFER,me);const Ie=b.textures[ve],Fe=Ie.format,Re=Ie.type;if(!Ne.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(O,G,W,z,Ee.convert(Fe),Ee.convert(Re),0);const at=P!==null?ye.get(P).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,at);const Et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ef(L,Et,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(Je),L.deleteSync(Et),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,G=0){const W=Math.pow(2,-G),z=Math.floor(b.image.width*W),se=Math.floor(b.image.height*W),de=O!==null?O.x:0,ve=O!==null?O.y:0;We.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,de,ve,z,se),Me.unbindTexture()};const iu=L.createFramebuffer(),su=L.createFramebuffer();this.copyTextureToTexture=function(b,O,G=null,W=null,z=0,se=null){se===null&&(z!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=z,z=0):se=0);let de,ve,me,Ie,Fe,Re,Je,at,Et;const gt=b.isCompressedTexture?b.mipmaps[se]:b.image;if(G!==null)de=G.max.x-G.min.x,ve=G.max.y-G.min.y,me=G.isBox3?G.max.z-G.min.z:1,Ie=G.min.x,Fe=G.min.y,Re=G.isBox3?G.min.z:0;else{const cn=Math.pow(2,-z);de=Math.floor(gt.width*cn),ve=Math.floor(gt.height*cn),b.isDataArrayTexture?me=gt.depth:b.isData3DTexture?me=Math.floor(gt.depth*cn):me=1,Ie=0,Fe=0,Re=0}W!==null?(Je=W.x,at=W.y,Et=W.z):(Je=0,at=0,Et=0);const ft=Ee.convert(O.format),Pe=Ee.convert(O.type);let Mt;O.isData3DTexture?(We.setTexture3D(O,0),Mt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),Mt=L.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const nt=L.getParameter(L.UNPACK_ROW_LENGTH),Jt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Fi=L.getParameter(L.UNPACK_SKIP_PIXELS),Qt=L.getParameter(L.UNPACK_SKIP_ROWS),gs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Re);const yt=b.isDataArrayTexture||b.isData3DTexture,ln=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const cn=ye.get(b),Gt=ye.get(O),Xt=ye.get(cn.__renderTarget),na=ye.get(Gt.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let pi=0;pi<me;pi++)yt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,z,Re+pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(O).__webglTexture,se,Et+pi)),L.blitFramebuffer(Ie,Fe,de,ve,Je,at,de,ve,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||ye.has(b)){const cn=ye.get(b),Gt=ye.get(O);Me.bindFramebuffer(L.READ_FRAMEBUFFER,iu),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,su);for(let Xt=0;Xt<me;Xt++)yt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,cn.__webglTexture,z,Re+Xt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,cn.__webglTexture,z),ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.__webglTexture,se,Et+Xt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gt.__webglTexture,se),z!==0?L.blitFramebuffer(Ie,Fe,de,ve,Je,at,de,ve,L.COLOR_BUFFER_BIT,L.NEAREST):ln?L.copyTexSubImage3D(Mt,se,Je,at,Et+Xt,Ie,Fe,de,ve):L.copyTexSubImage2D(Mt,se,Je,at,Ie,Fe,de,ve);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ln?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Mt,se,Je,at,Et,de,ve,me,ft,Pe,gt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,se,Je,at,Et,de,ve,me,ft,gt.data):L.texSubImage3D(Mt,se,Je,at,Et,de,ve,me,ft,Pe,gt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,Je,at,de,ve,ft,Pe,gt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,Je,at,gt.width,gt.height,ft,gt.data):L.texSubImage2D(L.TEXTURE_2D,se,Je,at,de,ve,ft,Pe,gt);L.pixelStorei(L.UNPACK_ROW_LENGTH,nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,gs),se===0&&O.generateMipmaps&&L.generateMipmap(Mt),Me.unbindTexture()},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){T=0,w=0,P=null,Me.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const ws=new N;function un(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ws.copy(e),ws[i]=0,ws.normalize();const c=.5*a/(a+o),h=1-ws.angleTo(n)/l;return Math.sign(ws[t])===1?h*c:o/(a+o)+c+c*(1-h)}class _l extends Ni{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new N,c=new N,h=new N(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,_=new N,m=.5/a;for(let f=0,S=0;f<u.length;f+=3,S+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[S+0]=un(_,c,"z","y",r,i),p[S+1]=1-un(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[S+0]=1-un(_,c,"z","y",r,i),p[S+1]=1-un(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[S+0]=1-un(_,c,"x","z",r,e),p[S+1]=un(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[S+0]=1-un(_,c,"x","z",r,e),p[S+1]=1-un(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[S+0]=1-un(_,c,"x","y",r,e),p[S+1]=1-un(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[S+0]=un(_,c,"x","y",r,e),p[S+1]=1-un(_,c,"y","x",r,t);break}}static fromJSON(e){return new _l(e.width,e.height,e.depth,e.segments,e.radius)}}function J_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new on;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=zc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][d]);const g=zc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function zc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Zt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const tt=1451575,$e=661798,Ze=6848402,Ot=12769249,mt=16758023,bt=6028031,Ps=5570409,es=16726316,we=Math.PI;function Le(n,e=0,t=0,i=0){const s=new Ji;return n.add(s),s.position.set(e,t,i),s}class Q_{constructor(){j(this,"mats",new Map);j(this,"geos",new Map);j(this,"maps",new Map);j(this,"materials",new Set)}geometry(e,t){return this.geos.has(e)||this.geos.set(e,t()),this.geos.get(e)}mat(e,t=!1){const i=e+":"+t;return this.mats.has(i)||this.mats.set(i,t?new Hn({color:e}):new zr({color:e,roughness:.47,metalness:.24})),this.mats.get(i)}mesh(e,t,i,s,r,a){const o=typeof i=="number"?this.mat(i):i,l=new rn(t,o);return e.add(l),l.position.set(s,r,a),this.materials.add(o),l}box(e,t,i,s,r,a,o,l,c=0){const h=c?this.geometry([a,o,l,c].join(","),()=>new _l(a,o,l,1,c)):this.geometry("cube",()=>new Ni),u=this.mesh(e,h,t,i,s,r);return c||u.scale.set(a,o,l),u}cyl(e,t,i,s,r,a,o,l=16){const c=this.geometry("c"+l,()=>new ul(1,1,1,l)),h=this.mesh(e,c,t,i,s,r);return h.scale.set(a,o,a),h}ring(e,t,i,s,r,a,o){return this.mesh(e,this.geometry("r"+a+","+o,()=>new pl(a,o,7,32)),t,i,s,r)}texture(e,t,i,s){if(!this.maps.has(e)){const r=document.createElement("canvas");r.width=t,r.height=i,s(r.getContext("2d"));const a=new ip(r);a.colorSpace=nn,a.anisotropy=4,this.maps.set(e,a)}return this.maps.get(e)}panel(e,t,i,s,r,a,o,l=!1){const c="panel"+t.uuid;this.mats.has(c)||this.mats.set(c,new Hn({map:t,transparent:!0,depthWrite:!1}));const h=this.mesh(e,this.geometry("plane",()=>new Wn),this.mats.get(c),i,s,r);return h.scale.set(a,o,1),l&&(h.rotation.x=-we/2),h}label(e,t,i,s,r,a,o,l="#102737",c="#e0faff",h=!1){const u=this.texture(t+l+c,512,128,d=>{d.fillStyle=l,d.fillRect(0,0,512,128),d.fillStyle=c,d.textAlign="center",d.textBaseline="middle",d.font="900 86px Arial",d.scale(Math.min(3.8,480/d.measureText(t).width),1),d.fillText(t,256/d.getTransform().a,69,480)});return this.panel(e,u,i,s,r,a,o,h)}stripe(e,t,i,s,r,a,o=!1){const l=this.texture("caution",512,64,c=>{c.fillStyle="#122034",c.fillRect(0,0,512,64),c.fillStyle="#ffbc09";for(let h=-64;h<512;h+=64)c.beginPath(),c.moveTo(h,64),c.lineTo(h+32,0),c.lineTo(h+64,0),c.lineTo(h+32,64),c.fill()});return this.panel(e,l,t,i,s,r,a,o)}hazard(e,t,i,s,r,a=!1){return this.panel(e,this.texture("hazard",256,256,o=>{o.translate(128,128),o.fillStyle="#ffc30f",o.beginPath(),o.arc(0,0,126,0,we*2),o.fill(),o.fillStyle="#0f1925",o.beginPath(),o.arc(0,0,18,0,we*2),o.fill();for(let l=0;l<3;l++)o.beginPath(),o.arc(0,0,106,0,-we/3,!0),o.arc(0,0,29,-we/3,0),o.fill(),o.rotate(we*2/3)}),t,i,s,r,r,a)}halo(e,t,i,s,r,a,o,l=!1){const c=this.texture("glow",128,128,d=>{const p=d.createRadialGradient(64,64,0,64,64,64);for(const[g,_]of[[0,1],[.22,.6],[.46,.22],[1,0]])p.addColorStop(g,"rgba(255,255,255,"+_+")");d.fillStyle=p,d.fillRect(0,0,128,128)}),h=new Hn({map:c,color:a,transparent:!0,opacity:o,depthWrite:!1,blending:a?Ya:si});this.materials.add(h);const u=this.mesh(e,this.geos.get("plane")||this.geometry("plane",()=>new Wn),h,t,i,s);return l&&(u.rotation.x=-we/2),u.scale.set(r,r,1),u}shadow(e,t,i,s,r=s){const a=this.halo(e,t,.025,i,s,0,.92,!0);return a.scale.y=r,a}batch(e){e.updateWorldMatrix(!0,!0);const t=e.matrixWorld.clone().invert(),i=[[],[]],s=[];e.traverse(r=>{if(!(r instanceof rn)||r.material.transparent||r.material.map)return;const a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();a.applyMatrix4(new rt().multiplyMatrices(t,r.matrixWorld)),a.deleteAttribute("uv");const o=new Float32Array(a.attributes.position.count*3);for(let l=0;l<o.length;l+=3)r.material.color.toArray(o,l);a.setAttribute("color",new Zt(o,3)),i[r.material.isMeshBasicMaterial?1:0].push(a),s.push(r)}),s.forEach(r=>r.removeFromParent()),i.forEach((r,a)=>{if(!r.length)return;const o=J_(r);this.geos.set(o.uuid,o);const l=a?new Hn({vertexColors:!0}):new zr({vertexColors:!0,roughness:.52,metalness:.18});this.mesh(e,o,l,0,0,0),r.forEach(c=>c.dispose())})}dispose(){this.maps.forEach(e=>e.dispose()),this.geos.forEach(e=>e.dispose()),this.materials.forEach(e=>e.dispose())}}const ct=(n,e)=>n.layout===7&&e<0?1.6:0,Oo=[[1277862,2217467,12644607,564433],[15563284,16749092,16769193,16741393],[6705584,10906623,14670335,11093759],[1205873,2287314,12053503,1232890],[6652717,12119086,16449480,8570667],[14611446,6941943,15924479,8568270],[2444658,5155583,13167359,3968767],[3233900,7988735,13362175,7918588],[12462380,16732200,16762023,16731936],[14915355,16763475,16767922,16748327]];function Bc(n,e,t){const i=Le(e);n.shadow(i,0,0,2,1.85);const s=Le(i),r=n.mat(2292479,!0);n.box(s,tt,0,.34,0,1.14,.32,1.05,.104),n.box(s,t,0,.716,0,1.05,.748,1.084,.19),n.box(s,$e,0,.762,.425,.942,.556,.306,.15).rotation.x=-.31;for(const l of[0,1])n.box(s,$e,0,.52+.063*l,.549,.32,.032,.016);n.box(s,r,0,.32,.533,.24,.042,.032),n.box(s,tt,0,1.22,-.11,.53,.075,.114,.029);for(let l=0;l<3;l++)n.box(s,$e,0,1.092,.04+l*.082,.39,.011,.041);for(const l of[-1,1]){n.box(s,tt,l*.23,1.134,-.11,.076,.17,.114),n.box(s,tt,l*.51,.674,0,.086,.22,.74,.039),n.box(s,r,l*.556,.68,0,.019,.044,.295);for(const c of[-.32,.32])n.cyl(s,$e,l*.522,.27,c,.265,.237,16).rotation.z=we/2,n.cyl(s,t,l*.647,.27,c,.182,.024,16).rotation.z=we/2,n.cyl(s,tt,l*.667,.27,c,.092,.022,8).rotation.z=we/2;n.box(s,Ze,l*.367,.25,.576,.154,.154,.322,.048)}n.batch(s);const a=Le(s,0,.836,.572);a.rotation.x=-.29;const o=[-1,1].map(l=>{n.box(a,r,l*.17,0,.009,.131,.272,.047,.045),n.halo(a,l*.17,0,.045,.46,bt,.46);const c=Le(s,l*.377,.117,.726);for(let h=0;h<10;h++){const u=Le(c);u.rotation.y=h*we/5,n.box(u,h%2?mt:15108876,0,-.04,.166,.121,.18,.128).rotation.x=-.48}return n.cyl(c,tt,0,.068,0,.229,.078),n.cyl(c,Ze,0,.123,0,.119,.065),n.batch(c),c});return{ground:i,animate(l,c,h=!1){s.rotation.z=h?.15:0,s.position.y=h?-.092:c?0:.018*Math.sin(l*9),a.scale.y=h?.15:c?1:Math.min(1,.1+Math.abs(Math.sin(l*.88))*10),o.forEach((u,d)=>{u.rotation.y=h?0:l*(d?1:-1)*(c?2:9)})}}}function e1(n,e,t){const i=Bc(n,e,jt.robot[t.look.robot]??mt),s=t.bot2?Bc(n,e,11589119):null,r=t.stations.find(a=>a.kind==="bolt");return(a,o)=>{i.ground.visible=t.bolt||!!r&&!r.done;const l=!!r&&!r.done&&!t.bolt,c=l?r:t.bot;i.ground.visible&&(i.ground.position.set(c.x,ct(t,c.z),c.z),i.ground.rotation.y=l?-.37:Math.atan2(t.player.x-c.x,Math.abs(t.player.z-c.z)+1.8),i.animate(a,o,l)),s&&t.bot2&&(s.ground.position.set(t.bot2.x,ct(t,t.bot2.z),t.bot2.z),s.ground.rotation.y=.34,s.animate(a+.4,o))}}function t1(n,e,t){const i=t.stations.map(g=>{const _=Le(e,g.x,ct(t,g.z),g.z),m=g.kind==="lift"||g.kind==="drain"||g.kind==="bolt";if(n.shadow(_,0,0,2.7),m)if(n.box(_,Ze,0,.048,0,2.28,.097,2.28,.043),n.box(_,$e,0,.102,0,2.17,.022,2.17),g.kind==="lift"){for(const x of[-1,1])n.box(_,mt,x*1.02,.412,0,.086,.684,1.87),n.box(_,tt,x*1.02,.755,0,.12,.092,1.94);n.label(_,g.z>0?"UP":"DOWN",0,.137,0,1.47,.67,"transparent","#bceaff",!0),n.stripe(_,0,.124,.974,2.1,.168,!0)}else{for(let x=-4;x<=4;x++)n.box(_,Ze,x*.18,.115,0,.068,.018,1.75);g.kind==="drain"&&n.label(_,"PUMP",0,.141,0,1.37,.47,"#0c3149","#bceaff",!0)}else{n.cyl(_,tt,0,.13,0,.581,.24,8),n.box(_,Ze,0,.68,0,.68,1.12,.51,.081),n.box(_,$e,0,.647,.262,.41,.575,.092),n.box(_,g.kind==="core"?mt:Ot,0,1.289,0,1.283,.819,.612,.079),n.box(_,$e,0,1.381,.298,1.123,.538,.08,.04),n.stripe(_,0,.22,.568,.933,.14),n.label(_,g.kind.toUpperCase(),0,1.393,.349,1.037,.265,"#0b2234","#efffff");for(const x of[-1,1])n.box(_,tt,x*.56,1.883,0,.082,.422,.095),n.box(_,mt,x*.56,2.11,0,.151,.109,.154);g.kind==="lamp"&&(n.cyl(_,Ze,0,1.943,-.047,.092,.61),n.box(_,tt,0,2.38,-.05,1.19,.57,.39,.083),n.box(_,n.mat(16770213,!0),0,2.38,.161,1.04,.424,.082))}n.batch(_);const f=new Hn({color:bt}),S=n.ring(_,f,0,.106,0,m?1.43:.89,.032);S.rotation.x=-we/2,m||n.box(_,f,0,.971,.317,.94,.052,.042);const E=n.halo(_,0,m?.172:1.734,.078,2.42,bt,.61,m).material;return(x,A)=>{S.visible=!g.done||g.kind==="lift",f.color.set(g.done&&g.kind!=="lift"?Ps:16764986),E.color.copy(f.color),E.opacity=g.done?.15:A?.46:.52+Math.sin(x*3)*.16}}),s=Le(e),r=new Hn({color:16741972}),a=n.ring(s,r,0,.119,0,1,.028);a.rotation.x=-we/2;const o=n.halo(s,0,.094,0,4,16726029,.55,!0),l=new _n({transparent:!0,depthWrite:!1,uniforms:{now:{value:0},tint:{value:new Be},sealed:{value:0},spill:{value:0}},vertexShader:"varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float now,spill,sealed;uniform vec3 tint;
    void main(){
      float d=length(st);
      if(d>1.)discard;
      float wave=sin(st.x*15.+now)*cos(st.y*13.-now);
      float ripple=pow(max(0.,cos(d*31.+wave-now*6.)),6.);
      float edge=smoothstep(.8,.975,d);
      vec3 color=mix(tint,vec3(.89,1.,1.),max(.32*ripple*spill,smoothstep(.01,.2,sealed-d+wave*.11)*spill));
      gl_FragColor=vec4(color,.12+.33*edge+spill*(.47+.14*ripple));
      #include <colorspace_fragment>
    }`}),c=n.mesh(s,n.geometry("plane",()=>new Wn),l,0,.063,0);c.rotation.x=-we/2,c.renderOrder=3;const h=Le(s);for(const g of[-1,1])for(const _ of[0,1]){const m=Le(h);m.rotation.y=(g<0?we:0)+_*we*.5;for(const f of[-1,1])n.box(m,n.mat(Ps,!0),f*.127,.084,.83,.308,.038,.089).rotation.y=-f*.58}n.batch(h);const u=Le(s);for(let g=0;g<6;g++){const _=Le(u);_.rotation.y=g*we/3,n.box(_,Ot,.04,.22,.368,.189,.088,.375).rotation.z=.19}n.cyl(u,$e,0,.092,0,.606,.137),n.cyl(u,mt,0,.262,0,.158,.11),n.batch(u);const d=Le(s);n.box(d,Ze,0,.392,0,.825,.784,.49,.072),n.box(d,$e,0,.415,.198,.631,.665,.19,.033);for(const g of[-1,1])n.box(d,Ze,g*.158,.349,.361,.066,.11,.292).rotation.x=.68;n.box(d,mt,0,.246,.503,.553,.131,.151,.038),n.stripe(d,0,.683,.295,.564,.122),n.batch(d);const p=Le(s);return n.box(p,$e,0,.897,0,.73,.94,.31,.09),n.box(p,n.mat(16750881,!0),0,.96,.16,.143,.42,.036),n.box(p,n.mat(16750881,!0),0,.636,.16,.143,.126,.036),n.batch(p),(g,_)=>{i.forEach(E=>E(g,_));const m=t.incident;if(s.visible=!!m,!m)return;s.position.set(m.x,ct(t,m.z),m.z);const f=m.kind==="evac"?1.45:m.size||1.09,S=m.kind==="burst";h.visible=m.kind==="evac",u.visible=m.kind==="cooling",d.visible=m.kind==="blackout"||m.kind==="elevator",u.visible&&(u.rotation.y=_?0:g*1.42),r.color.set(h.visible?Ps:m.kind==="breach"&&m.charge?bt:16741972),o.material.color.copy(r.color),c.scale.setScalar(f*2),l.uniforms.now.value=_?0:g,l.uniforms.sealed.value=m.charge,l.uniforms.spill.value=S?1:0,S?l.uniforms.tint.value.set(1560310):l.uniforms.tint.value.copy(r.color),a.scale.setScalar(f),p.visible=!h.visible&&!S,p.position.y=(d.visible?.98:.29)+(_?0:.114*Math.sin(g*4)),o.scale.setScalar(f*3.3),o.material.opacity=_?.5:.55+.21*Math.sin(g*4)}}function n1(n,e,t){const i=Le(e),s=new np(new on,new Nh({color:12971519,transparent:!0,depthWrite:!1,opacity:.58})),r=new Float32Array(6*264),a=new Zt(r,3).setUsage(yf);s.geometry.setAttribute("position",a),s.frustumCulled=!1,n.materials.add(s.material),n.geos.set("rain",s.geometry),e.add(s);const o=t.layout===6?n.mesh(e,n.geometry("plane",()=>new Wn),new _n({uniforms:{now:{value:0},damp:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float now;uniform float damp;varying vec2 st;
    void main(){
     vec2 p=st*vec2(87.,122.);
     float a=sin(p.x*.68+sin(p.y)-now*.64);
     float b=cos(p.y*.67+.65*sin(p.x+now*.61)+a);
     float c=sin(p.y*1.51+cos(p.x*1.5+now*.56)+a+b);
     float ray=pow(max(0.,1.-abs(a+b+c)),9.)*(.22+.78*c*c);
     float flash=pow(max(0.,sin(p.y*3.6+a+c)),18.)*smoothstep(.4,1.,b);
     gl_FragColor=vec4(mix(vec3(.008,.25,.55),vec3(.54,.91,1.),ray+.67*flash),damp*(.32+ray*.26));
     #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1}),0,.031,0):null;o&&(o.scale.set(t.width*2,t.depth*2,1),o.rotation.x=-we/2,o.renderOrder=1);for(const d of[-1,1])for(let p=t.depth-2;p>-t.depth;p-=5.5){const g=n.halo(i,d*(t.width-1.42),ct(t,p)+.028,p,5.75,Oo[t.layout][3],.32,!0);g.scale.y=2.71}const l=new cp(14809855,0,12,.59,.58,1.2);e.add(l,l.target);const c=n.halo(e,0,.036,0,5,8252159,.42,!0),h=new Be(16737332),u=new cl(t.layout===7?9550550:666432,.022);return e.fog=u,e.background=new Be(t.layout===7?10145247:465710),(d,p,g,_,m,f)=>{const S=t.restoration,E=t.blackout?1-S:0,x=Math.min(1,t.heat>.78?.92:t.incident?.kind==="breach"?.67:0)*(1-S),A=Oo[t.layout];if(g.color.set(t.layout===5?16449278:16773082).lerp(h,x),g.intensity=(t.layout===7?1.82:2.22)-E*1.92+S*.62,_.color.set(A[2]),_.intensity=1.94-E*1.32+S*.26,m.intensity=(t.layout===5?1.97:1.42)-E*1.14+S*.48,u.density=(t.layout===7?.034:.023)+E*.027-S*.011,l.intensity=E*28,c.visible=E>0,E>0){const T=t.player.x,w=t.player.z,P=ct(t,w),y=T-Math.sin(f)*3.48,v=w-Math.cos(f)*3.48;l.position.set(T,2.45+P,w),l.target.position.set(y,P,v),c.position.set(y,P+.036,v),c.material.opacity=E*.34}if(o){const T=o.material;T.uniforms.now.value=p?0:d,T.uniforms.damp.value=(t.flooded?1:.13)*(1-S)}if(s.visible=t.storm&&!p&&S<.7,s.visible){for(let T=0;T<r.length;T+=6){const w=t.player.x+((T*41.87-d*2)%20+20)%20-10,P=t.player.z+T*13.17%20-13,y=ct(t,P)+5.4-((T*1.15+d*(8+T%7))%5.4+5.4)%5.4;r[T]=w,r[T+1]=y,r[T+2]=P,r[T+3]=w+.093,r[T+4]=y+.46,r[T+5]=P}a.needsUpdate=!0}}}function i1(n,e,t){const i=Le(e),s=Le(i),r=Le(s,0,1.76,0),a=n.mat(bt,!0),o=jt.skin[t.look.skin]??mt,l=t.look.skin===9?15642955:t.look.skin===0?15378443:tt,c=jt.pack[t.look.pack]??Ot,h=jt.visor[t.look.visor]??602184;n.shadow(i,.11,0,2.92,2.2),n.shadow(i,0,0,1.96,1.08),n.box(r,o,0,0,0,1.15,.99,1,.18),n.box(r,$e,0,.01,-.386,1.13,.77,.38,.15),n.box(r,h,0,.03,-.46,1.02,.6,.29,.12),n.box(r,n.mat(9957119,!0),-.18,.24,-.606,.46,.034,.014).rotation.z=.04,n.box(r,a,.35,.04,-.6,.035,.22,.025);for(const T of[-1,1]){n.box(r,tt,T*.54,.01,0,.12,.53,.47,.05),n.box(r,Ze,T*.59,.02,0,.056,.32,.26,.025),n.cyl(r,tt,T*.36,-.29,-.54,.16,.19,12).rotation.x=we/2,n.cyl(r,$e,T*.36,-.29,-.65,.129,.052,12).rotation.x=we/2;for(let w=-1;w<=1;w++)n.box(r,Ze,T*.36,-.29+w*.05,-.68,.15,.017,.014);n.box(r,l,T*.41,.482,0,.07,.026,.61)}n.box(r,l,0,0,.486,.12,.75,.04,.02);for(const T of[-1,1]){n.box(r,h,.51*T,.09,.411,.067,.211,.052);for(let w=0;w<t.gear.suit;w++)n.box(r,Ot,.285*T,-.16+w*.093,.501,.23,.045,.012).rotation.z=T*.31}n.box(s,o,0,.963,0,.88,.83,.65,.12),n.box(s,tt,0,.67,0,.92,.2,.685,.04),n.box(s,Ot,0,.65,-.345,.21,.14,.04);for(const T of[-1,1])n.box(s,tt,.28*T,1,-.313,.115,.67,.064),n.box(s,Ot,.28*T,1.14,-.349,.115,.11,.02);n.box(s,tt,0,1,.36,.75,.83,.33,.07);for(const T of[-1,1]){const w=T*.21;n.cyl(s,c,w,1,.52,.174,.68);for(const P of[.72,1.24])n.cyl(s,$e,w,P,.52,.18,.09);n.cyl(s,Ze,w,1.37,.52,.105,.1),n.cyl(s,mt,w,1.44,.52,.065,.06)}if(n.box(s,tt,0,.96,.655,.73,.305,.09,.035),t.look.sticker){const T=t.look.sticker,w=n.texture("patch-"+T,96,96,P=>{if(P.beginPath(),P.arc(48,48,47,0,we*2),P.fillStyle="#"+jt.sticker[T].toString(16).padStart(6,"0"),P.fill(),P.fillStyle="#092136",T===3)P.fillRect(14,31,68,41),P.fillRect(42,18,12,14),P.fillStyle="#65ffff",P.fillRect(30,41,9,19),P.fillRect(57,41,9,19);else if(T===2){P.beginPath();for(let y=0;y<10;y++){const v=y*we/5,C=y%2?18:41;P.lineTo(48+Math.sin(v)*C,48-Math.cos(v)*C)}P.closePath(),P.fill()}else P.fill(new Path2D("M 57 5 L 17 56 H 41 L 32 90 L 79 39 H 54 Z"))});n.panel(s,w,0,.96,.705,.29,.29)}else n.hazard(s,0,.96,.705,.268);for(const T of[-1,1])n.box(s,a,T*.26,.96,.704,.06,.17,.012);n.batch(s);const u=[-1,1].map(T=>{const w=Le(i,.23*T,.65,0);return n.box(w,o,0,-.22,0,.404,.52,.48,.055),n.box(w,Ot,0,-.31,0,.413,.095,.49,.02),n.box(w,$e,0,-.51,-.049,.435,.28,.61,.06),n.box(w,Ze,0,-.594,-.053,.44,.05,.62),n.batch(w),w}),d=[-1,1].map(T=>{const w=Le(s,T*.565,1.21,0);return n.box(w,o,0,-.207,0,.347,.61,.44,.077),n.box(w,Ot,0,-.32,0,.36,.096,.45,.025),n.box(w,tt,0,-.59,-.04,.36,.304,.42,.06),n.hazard(w,.178*T,-.12,0,.23).rotation.y=T*we/2,n.batch(w),w}),p=Le(s,-.53,1,-.84);n.box(p,jt.nozzle[t.look.nozzle]??3041178,0,.02,0,.305,.34,.64,.046);for(let T=0;T<4;T++)n.cyl(p,[$e,Ze,$e,Ot][T],0,0,-.36-T*.176,.17-T*.02,.2).rotation.x=we/2;n.cyl(p,a,0,0,-.905,.11,.06).rotation.x=we/2,n.box(p,a,0,.2,-.095,.15,.04,.24),n.batch(p);const g=Le(p,0,0,-.942);n.box(g,tt,0,0,0,.55,.24,.26,.045),n.box(g,mt,0,.111,0,.48,.055,.225),n.batch(g);const _=new Hn({color:bt});n.cyl(p,_,0,0,-.782,.152,.095).rotation.x=we/2;const m=new N,f=Le(s,.46,1,-.55);n.box(f,Ze,0,0,-.52,.09,.09,1.1);for(const T of[-1,1])n.box(f,$e,T*.104,0,-1.1,.05,.145,.35).rotation.y=-T*.34;n.batch(f);const S=Le(i,0,0,1.25);if(S.visible=!!t.gear.cart,S.visible){n.box(S,Ze,0,.36,0,1.41,.37,.82,.07),n.stripe(S,0,.37,.416,1.3,.18);for(const T of[-1,1])n.cyl(S,tt,.64*T,.2,0,.208,.22).rotation.z=we/2;n.batch(S)}i.traverse(T=>{T instanceof Ji&&(T.renderOrder=2)});const E=Le(i);E.renderOrder=1,n.box(E,bt,0,1.76,0,1.13,.988,.997,.16),n.box(E,bt,0,.96,0,.878,.825,.641,.11);for(const T of[-1,1])n.box(E,bt,T*.23,.326,0,.394,.634,.502,.065),n.box(E,bt,T*.532,1.045,0,.33,.535,.427,.057);n.batch(E);const x=new _n({depthFunc:Pr,depthWrite:!1,blending:si,vertexShader:`varying vec3 n;
      void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n;
      void main(){
        float f=1.-abs(normalize(n).z);
        float l=.56+.21*sin(gl_FragCoord.y*1.3)+.46*f;
        gl_FragColor=vec4(.16*l,l,l*1.22,.82);
        #include <colorspace_fragment>
      }`});n.materials.add(x),E.children[0].material=x;let A=.4;return{root:i,tip:m,cart:S,tongs:f,update:(T,w)=>{const P=t.player,y=!t.spraying&&t.carry.length&&!t.gear.cart?t.cask:t.target,v=t.moving&&!t.spraying?Math.atan2(-t.input.x,-t.input.z):Math.atan2(P.x-y.x,P.z-y.z);!t.restoration&&(t.moving||t.spraying||t.carry.length)&&(A+=Math.atan2(Math.sin(v-A),Math.cos(v-A))*(1-Math.exp(-T*19)));const C=we-A;i.rotation.y=A+Math.atan2(Math.sin(C),Math.cos(C))*t.restoration,i.position.set(P.x,ct(t,P.z),P.z);const D=t.moving?Math.sin(t.time*13):0;u[0].rotation.x=D*.54,u[1].rotation.x=-D*.54,s.position.y=w?0:Math.abs(D)*.083+Math.sin(t.time*3)*.012,f.visible=!!t.carry.length&&!t.gear.cart,f.scale.z=1+t.reach*2,d[0].rotation.x=1.22,d[1].rotation.x=f.visible?1.26:.25-D*.33,p.rotation.x=t.spraying?Math.atan2(t.target.height-1,Math.max(2.7,Math.hypot(P.x-t.target.x,P.z-t.target.z))):-.18,p.position.z=-.84+(t.spraying&&!w?.059+.031*Math.sin(t.time*35):0),_.color.set(t.tool==="Chemical"?14383359:t.tool==="Pressure"?16747059:t.tool==="Vacuum"?mt:bt),g.visible=t.tool==="Vacuum",p.localToWorld(m.set(0,0,-.95))}}}function s1(n,e,t){const i=Le(e),s=t.width,r=t.depth,[a,o,l,c]=Oo[t.layout],h=[5400441,6773588,6512517,3163989,5594179,10402246,3560049,6584448,4538187,5656400][t.layout],u=String(t.layout+1).padStart(2,"0"),d=ct(t,-1),p=n.mat(l,!0),g=n.mat(bt,!0),_=n.mat(16755735,!0),m=[],f=[],S=n.texture("floor",512,512,I=>{I.fillStyle="#172936",I.fillRect(0,0,512,512);for(let F=0;F<4;F++){I.save(),I.translate(F%2*256,Math.floor(F/2)*256),I.fillStyle="#8498a6",I.beginPath(),I.roundRect(2,2,252,252,12),I.fill(),I.fillStyle=new Be(h).multiplyScalar(.92+.039*F).getStyle(),I.beginPath(),I.roundRect(3,5,250,248,11),I.fill();for(const H of[17,239])for(const q of[17,239])I.fillStyle="#293f52",I.beginPath(),I.arc(H,q,4,0,we*2),I.fill(),I.fillStyle="#8296ab",I.fillRect(H-2,q-3,4,2);if(F===2||t.layout===4||t.layout===9)for(let H=0;H<8;H++)I.fillStyle="#293f52",I.fillRect(26+9*H,219,5,18);for(let H=0;H<2400;H++)I.fillStyle=H%2?"#ebfcff0a":"#0010300b",I.fillRect(H*357.3%256,H*H*11.1%256,2,1);t.layout===5&&(I.fillStyle="#effaff",I.fillRect(122,119,25,3),I.fillRect(133,108,3,25)),I.restore()}});S.wrapS=S.wrapT=Lr,S.repeat.set(s/2,r/2);const E=new zr({map:S,roughness:.36,metalness:.24});if(n.box(i,E,0,-.16,0,s*2,.32,r*2),d){n.box(i,E,0,d-.16,-r/2,s*2,.32,r),n.box(i,$e,0,.76,-.195,s*2,1.61,.39);for(let I=-s+2;I<s;I+=4)n.stripe(i,I,1.312,.021,3.92,.27),n.box(i,g,I,.42,.03,2.76,.084,.039);n.box(i,mt,0,d+.015,-.16,s*2,.03,.17);for(const I of[-1,1]){n.box(i,tt,I*(s-1.12),d+.006,-r/2,.677,.011,r);for(let F=-r;F<0;F+=.25)n.box(i,Ze,I*(s-1.12),d+.018,F,.54,.012,.115);n.box(i,mt,(s-1.62)*I,d+.009,-r/2,.083,.01,r)}}const x=n.texture("shade",4,128,I=>{const F=I.createLinearGradient(0,0,0,128);F.addColorStop(0,"#001120ed"),F.addColorStop(.42,"#01172a63"),F.addColorStop(1,"#01172a00"),I.fillStyle=F,I.fillRect(0,0,4,128)});n.panel(i,x,0,d+.024,-r+1.15,s*2,2.3,!0);for(const I of[-1,1]){const F=Le(i,I*(s-.99),.024,0);F.rotation.y=-I*we/2,n.panel(F,x,0,0,0,2*r,1.98,!0)}for(const I of[-1,1]){const F=(s-1.12)*I;n.box(i,tt,F,.004,0,.66,.008,r*2);for(let H=-r;H<r;H+=.25)n.box(i,Ze,F,.011,H,.54,.012,.115);n.box(i,mt,F-.5*I,.009,0,.083,.01,2*r),n.box(i,Ot,3.98*I,.011,0,.07,.009,r*2);for(let H=-r;H<r;H+=2)n.box(i,mt,3.78*I,.011,H,.23,.01,.085)}function A(I,F){const H=I.position.z<0?d:0;for(const q of[.26,.96])n.box(I,mt,0,H+q,0,F,.091,.12);for(let q=-F/2;q<=F/2;q+=1.5)n.box(I,Ze,q,H+.57,0,.097,1.14,.168),n.box(I,bt,q,H+1.124,0,.139,.063,.195);for(let q=-F/2+2;q<F/2;q+=6){const J=Le(I,q,-7,-3.56);n.cyl(J,Ze,0,4,0,1.29,8.79);for(let ee=0;ee<4;ee++)n.cyl(J,ee%2?Ot:es,0,8.66+ee*.55,0,1.294,.55);n.cyl(J,$e,0,10.64,0,1.134,.037),n.cyl(J,_,0,10.73,.94,.095,.19),n.halo(J,0,10.84,1,1.83,16733491,.64)}}const T=(I,F,H,q)=>{const J=Le(i,I,0,F);if(J.rotation.y=H,d){if(!H)A(J,q);else{const ee=Le(J,Math.sign(H)*q*.25,d,0);A(ee,q*.5),A(Le(J,-Math.sign(H)*q*.25,0,0),q*.5)}return}n.box(J,tt,0,4,-.55,q,8,.68);for(let ee=-q/2+2;ee<q/2;ee+=4){if(n.box(J,t.layout===5?14019828:Ze,ee,2.8,-.1,3.95,5.55,.22),n.box(J,a,ee,.85,.025,3.96,1.3,.08),n.box(J,$e,ee,2.97,.044,3.47,2.52,.18,.12),t.layout===2||t.layout===5)for(const ce of[-1,1])n.box(J,t.layout===5?10865887:3749728,ee+.81*ce,2.95,.147,1.53,2.26,.12),n.box(J,p,ee+.81*ce,3.78,.227,1.357,.08,.051),n.box(J,$e,ee+.81*ce,2.27,.221,.36,.069,.048);else if(t.layout===3||t.layout===6)for(let ce=-2;ce<=2;ce++)n.cyl(J,ce%2===0?Ze:a,ee+ce*.57,2.785,.22,.189,3.12),n.cyl(J,tt,ee+ce*.57,2.21,.22,.227,.16);else if(t.layout===8)for(let ce=0;ce<6;ce++){n.box(J,3753040,ee,2.02+ce*.355,.19,3.14,.3,.14);for(let ze=0;ze<4;ze++)n.box(J,(ce+ze)%4===0?_:g,ee-1.238+ze*.169,2.02+ce*.355,.27,.089,.082,.035)}else{for(let ce=0;ce<6;ce++)n.box(J,t.layout===4?4608053:3165283,ee,2.03+ce*.36,.19,3.1,.15,.14);for(const ce of[-1,1])n.box(J,Ze,ee+.79*ce,2.968,.309,.093,2.52,.044).rotation.z=-ce*.51}if(n.box(J,$e,ee,4.64,.1,3.2,.48,.29),n.box(J,p,ee,4.61,.27,2.93,.19,.11),n.halo(J,ee,4.64,.38,4,l,.28),n.box(J,$e,ee-1.93,3,.26,.4,6.7,.7),n.box(J,Ze,ee-1.93,2.9,.51,.26,5.7,.32),n.box(J,mt,ee-1.93,.7,.58,.42,1.2,.37),n.box(J,g,ee-1.93,2.6,.69,.087,1.65,.04),n.box(J,$e,ee,.24,.19,4,.42,.42),(ee%8===0||ee%8===-4||ee%8===4)&&n.stripe(J,ee,.46,.42,3.55,.28),Math.abs(ee)%4<2.1){n.cyl(J,tt,ee,1.57,.4,.25,.16),n.cyl(J,_,ee,1.78,.4,.17,.3);const ce=n.halo(J,ee,1.84,.7,2.3,16742413,.85);m.push(ce.material)}}for(let ee=0;ee<3;ee++){n.cyl(J,[a,Ze,14127393][ee],0,5.5+ee*.55,.32,.225,q).rotation.z=we/2;for(let ce=-q/2;ce<=q/2;ce+=4)n.cyl(J,tt,ce,5.5+ee*.55,.32,.278,.17).rotation.z=we/2}};T(0,-r,0,s*2),T(-s,0,we/2,r*2),T(s,0,-we/2,r*2),n.box(i,$e,0,.04,r,s*2,.095,.14);const w=Le(i,0,d,-r+.68),P=[],y=n.box(e,n.mat(9043930,!0),0,d+1.77,-r+.865,4.71,3.54,.018),v=n.halo(e,0,2+d,-r+1.07,8,7270399,0).material;n.box(w,$e,0,2,0,6.16,4.88,.36,.16);for(const I of[-1,1]){const F=Le(e,I*1.21,d,-r+.68);n.box(F,4348784,0,1.82,.18,2.385,3.73,.15,.065),n.box(F,a,0,1.82,.27,2.38,1.05,.056),n.stripe(F,0,.31,.36,2.38,.34);for(let H=0;H<3;H++)n.box(F,$e,-I*.875,2.71+H*.19,.27,.116,.123,.042);n.batch(F),P.push(F),n.box(w,g,2.72*I,2,.27,.12,3.38,.1)}const C=n.label(w,u,0,1.9,.334,1.45,1.33,"transparent");n.label(w,Vn[t.layout].toUpperCase(),0,4,.29,4.75,.68),n.stripe(i,0,d+.026,-r+1.55,5.8,.42,!0),n.label(i,"SEC   "+u,0,.023,r-1.24,3.5,.81,"transparent","#d2e2dfad",!0);function D(I,F,H,q,J){const ee=Le(i,I,ct(t,F),F);n.shadow(ee,0,0,H*3.7),n.cyl(ee,tt,0,q*.49,0,H*.93,q,20),n.cyl(ee,n.mat(o,!0),0,q*.58,0,H*.95,q*.52,20);for(const ce of[.12,.3,.82,.98])n.cyl(ee,Ze,0,q*ce,0,H*1.045,.21,20),n.cyl(ee,$e,0,q*ce-.11,0,H*1.07,.075,20);for(let ce=0;ce<10;ce++){const ze=ce*we/5;n.cyl(ee,$e,Math.cos(ze)*H,q*.55,Math.sin(ze)*H,H*.06,q*.83,8),n.cyl(ee,p,Math.cos(ze)*H*.957,q*.58,Math.sin(ze)*H*.957,H*.031,q*.45,6)}if(n.cyl(ee,a,0,q+.1,0,H*.89,.19),n.cyl(ee,tt,0,q+.237,0,H*.68,.13),t.layout===9&&!J&&H>2){n.cyl(ee,Ze,0,q+.33,0,H*.84,.18,24);const ce=Le(e,I,q+.445,F);for(let ze=0;ze<12;ze++){const Ye=Le(ce);Ye.rotation.y=ze*we/6,n.box(Ye,$e,0,.386,1.72,.106,.799,.126),n.box(Ye,mt,0,.81,1.72,.963,.085,.093),n.box(Ye,g,0,.005,1.395,.357,.076,.224)}n.cyl(ce,n.mat(16760119,!0),0,.59,0,.917,1.31,24);for(const ze of[.1,.54,1.2])n.cyl(ce,tt,0,ze,0,1.016,.135,24);n.cyl(ce,p,0,1.28,0,.69,.082,24),n.batch(ce),n.halo(ce,0,.98,1.16,5.76,16742674,.72),f.push(ce)}if(t.layout===1&&!J){const ce=Le(e,I,q+.315,F);for(let ze=0;ze<8;ze++){const Ye=Le(ce);Ye.rotation.y=ze*we/4,n.box(Ye,Ot,0,0,.54,.28,.08,.82).rotation.z=.31}n.cyl(ce,mt,0,.052,0,.32,.21),n.batch(ce),f.push(ce)}else n.ring(ee,g,0,q+.32,0,H*.52,.052).rotation.x=-we/2;n.halo(ee,0,q*.52,H*1.03,H*3.6,c,.32),n.stripe(ee,0,q*.2,H*1.045,H*1.25,q*.127)}for(const I of[-1,1])D(I*(s-1.4),-r+1.5,1.18,4.85,!0);for(const I of t.obstacles)if(t.layout===4||t.layout===8){const F=Le(i,I.x,0,I.z);n.shadow(F,0,0,I.r*3.81);const H=t.layout===4?1.67:2.31;n.box(F,tt,0,H*.5,0,I.r*1.66,H,I.r*1.53,.094);for(let q=0;q<5;q++){n.box(F,t.layout===4?a:Ze,0,.18+q*H*.19,I.r*.764,I.r*1.41,H*.16,.14);for(let J=0;J<3;J++)n.box(F,q%2?_:g,-I.r*.55+J*.16,.18+q*H*.19,I.r*.764+.08,.063,.06,.033)}n.box(F,a,0,H+.062,0,I.r*1.53,.093,I.r*1.34),t.layout===4&&n.hazard(F,0,H+.121,0,I.r*.87,!0)}else D(I.x,I.z,I.r,t.layout===1?1.42:t.layout===9&&I.r>2?2.87:2.04,!1);const B=Le(i,t.gate.x,0,t.gate.z);n.box(B,$e,0,.026,0,2.49,.06,2.25),n.box(B,2135985,0,.064,0,2.21,.03,2.12);for(let I=-3;I<=3;I++)n.box(B,g,0,.084,I*.29,2,.023,.035);for(const I of[-1,1])n.box(B,Ze,1.11*I,1.51,0,.29,3,.51,.06),n.box(B,g,1.11*I,1.6,.267,.11,2.6,.04),n.box(B,tt,1.11*I,.24,0,.46,.47,.65,.065);n.box(B,$e,0,3.15,0,2.61,.56,.6,.065),n.label(B,"+  DECON",0,3.17,.312,2.37,.465,"#07697d"),n.box(B,g,0,2.84,0,2.05,.1,.29),n.halo(B,0,1.44,0,4.4,bt,.5),n.halo(B,0,.105,0,4.8,bt,.67,!0),n.batch(i);const V=t.stations.find(I=>I.kind==="turbine"),X=new Be(5963720),$=new Be(16742413);return(I,F)=>{const H=t.restoration;C.visible=H<.12,y.visible=H>0,P.forEach((q,J)=>q.position.x=(J?1:-1)*(1.21+H*2.24)),v.opacity=H*.9,m.forEach(q=>q.color.copy($).lerp(X,H)),m.forEach((q,J)=>q.opacity=F?.6:.64+.33*Math.sin(J+I*4)),(!V?.done||H>0)&&f.forEach(q=>q.rotation.y=I*(F?.35:t.layout===9?.58:2.5))}}const Ls={slime:2293604,coolant:1240826,waste:16746017,dust:16767761,sludge:12797695,core:16725039};function r1(n,e,t,i){const s=Le(e,t.x,i,t.z),r=n.mat(bt,!0),a=t.surface==="glass"?6659247:5071478;if(n.shadow(s,0,-.15,4.6,2.2),n.box(s,$e,0,1.6,-.53,3.06,3.2,.5,.08),n.box(s,a,0,1.61,-.24,2.94,3.1,.2,.042),t.surface==="machine"){n.box(s,tt,0,1.82,-.12,2.52,2.4,.11,.04),n.ring(s,Ze,0,1.87,-.084,1.01,.081);for(let l=0;l<10;l++){const c=Le(s,0,1.87,-.055);c.rotation.z=l*we/5,n.box(c,Ot,.1,.57,0,.273,.655,.055,.024).rotation.z=.34}n.cyl(s,mt,0,1.87,-.05,.313,.06).rotation.x=we/2;for(let l=0;l<4;l++)n.box(s,r,-.79+l*.19,.42,-.09,.13,.09,.09)}else if(t.surface==="vehicle"){n.box(s,15242006,0,1.49,-.11,2.84,2.18,.16,.075),n.box(s,1323844,0,2.25,-.11,2.57,1.07,.2,.09),n.box(s,4353923,0,2.27,-.055,2.34,.87,.09,.024);for(const l of[-1,1])n.box(s,$e,l*1.04,.48,-.164,.63,.93,.295,.095),n.box(s,n.mat(16774610,!0),l*1.012,1.32,-.04,.45,.19,.067,.03),n.box(s,16750085,l*.78,3.036,-.086,.27,.17,.11,.05);for(let l=0;l<5;l++)n.box(s,$e,0,.82+l*.13,-.046,1.4,.077,.064);n.stripe(s,0,.61,-.003,1.78,.15)}else if(t.surface==="pipe")for(let l=-2;l<3;l++){const c=l*.535;n.cyl(s,[Ze,15044637,3378099][Math.abs(l)],c,1.67,-.237,.206,2.94);for(const h of[.52,1.91,2.85])n.cyl(s,tt,c,h,-.237,.232,.112)}else if(t.surface==="stairs"){for(let l=0;l<10;l++){const c=.18+l*.3,h=-.1-l*.014;n.box(s,Ze,0,c,h,2.61,.245,.17),n.box(s,l%3===0?mt:Ot,0,c+.112,h+.07,2.62,.053,.039)}for(const l of[-1,1])n.cyl(s,mt,l*1.32,1.52,-.102,.071,3.05)}else if(t.surface==="wall"){for(let l=-1;l<=1;l++)n.box(s,Ze,l*.922,1.66,-.105,.87,2.81,.15,.035);n.stripe(s,0,.5,-.019,2.65,.224),n.hazard(s,0,1.97,-.011,1.24)}else{n.box(s,1793396,0,1.68,-.087,2.64,2.72,.101,.023);for(let l=-1;l<=1;l++)n.box(s,7389912,l*.81,1.66,-.078,.11,2.68,.11);n.box(s,6196904,0,1.45,-.043,2.71,.087,.065),n.box(s,r,0,2.84,-.022,2.21,.064,.016)}for(const l of[-1,1])n.box(s,$e,l*1.471,1.63,-.247,.109,3.23,.48),n.box(s,Ot,l*1.471,1.63,-.127,.061,2.68,.247);n.box(s,$e,0,3.21,-.296,3.06,.22,.58),n.box(s,r,0,3.194,-.016,1.37,.075,.025),n.batch(s);const o=n.box(s,n.mat(5636021,!0),0,3.215,.011,2.88,.099,.038);return o.visible=!1,o}const a1=`
 varying vec2 st;
 void main(){
   st=vec2(uv.x,1.-uv.y);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,o1=`
 uniform sampler2D field;
 uniform float now;
 uniform vec3 tint;
 uniform float dust;
 uniform float detail;
 uniform float upright;
 uniform float cutaway;
 varying vec2 st;
 void main(){
   vec4 p=texture2D(field,st);
   if (p.a<.012 && p.r<.012) discard;
   vec2 q=(st-.5)*17.;
   float noise=sin(q.x*3.63+sin(q.y*5.))*.28+cos(q.y*4.8-q.x)*.19+sin(q.y*1.77+q.x*2.2)*.21;
   float grime=smoothstep(.015,.26,p.r);
   float d=max(abs(dFdx(p.r)),abs(dFdy(p.r)));
   float rim=clamp(d*7.6,0.,1.);
   float gloss=sin(q.y*1.5+q.x*.81+noise*1.36+detail);
   float grain=fract(sin(dot(floor(q*6.),vec2(13.14,38.))) * 437.2);
   vec3 dirt=tint*(.76+noise*.31+gloss*.08+grain*dust*.25);
   dirt=mix(dirt,vec3(1.),(.72*rim+smoothstep(.83,1.,gloss)*.17+smoothstep(.97,1.,grain)*.25)*(1.-dust*.6));
   float stamp=(p.g*255.+p.b*65280.)/24.;
   float life=max(0.,1.-max(0.,now-stamp)*1.95)*step(.01,stamp)*(1.-dust);
   float fizz=smoothstep(.01,.12,life+noise*.31-.13);
   float washed=clamp(p.a-p.r,0.,1.);
   float glint=pow(max(0.,sin(st.x*6.+st.y*3.+detail*1.9)),16.);
   float flow=upright*pow(max(.0,sin(q.x*2.4+noise*.37)),16.)*max(0.,cos(5.*st.y-detail*4.));
   vec3 wet=vec3(.50,.82,1.)*(.85+glint*.6);
   vec3 foam=vec3(.8,.95,1.)*(1.+noise*.18);
   float suds=clamp(life*1.9*fizz,0.,1.);
   vec3 col=mix(mix(wet,dirt,grime),foam,suds);
   float alpha=max(grime,max(washed*(.085+.39*glint+.33*flow),suds*p.a));
   gl_FragColor=vec4(col,alpha*cutaway);
   #include <colorspace_fragment>
 }`;function l1(n,e,t){return t.spills.map(i=>{const s=i.surface!=="floor",r=ct(t,i.z),a=r+(s?i.height:.042),o=s?r1(n,e,i,r):null,l=Le(e,i.x,a,i.z),c=new Uint8Array(ot*ot*4),h=new Uh(c,ot,ot,fn);h.minFilter=h.magFilter=En;const u=new Be(Ls[i.kind]),d=new _n({uniforms:{cutaway:{value:1},field:{value:h},tint:{value:u},now:{value:0},dust:{value:0},detail:{value:0},upright:{value:s?1:0}},vertexShader:a1,fragmentShader:o1,transparent:!0,depthWrite:!1}),p=n.mesh(l,n.geometry("plane",()=>new Wn),d,0,0,s?.015:0);p.renderOrder=2,p.scale.set(i.size*2,i.size*2,1),s||(p.rotation.x=-we/2);const g=n.halo(l,0,s?0:-.013,s?.025:0,i.size*3.24,Ls[i.kind],.53,!s).material;let _=-1;return{draw(m,f){if(l.visible=!i.hidden,o&&(o.visible=i.clean),i.hidden||(g.color.set(Ls[i.kind]),u.copy(g.color),d.uniforms.now.value=m,d.uniforms.cutaway.value=s&&i.z>t.player.z&&i.z<t.player.z+3.11&&Math.abs(i.x-t.player.x)<1.93?.39:1,d.uniforms.detail.value=f?0:m*.85,d.uniforms.dust.value=i.kind==="dust"?1:0,g.opacity=(f?.58:.58+.054*Math.sin(m*2))*(1-i.progress),_===i.rev))return;const S=Math.min(65535,1+Math.floor(m*24));for(let E=0;E<i.field.length;E++){const x=E*4,A=Math.round(i.field[E]*255);_!==-1&&c[x]>A&&(c[x+1]=S%256,c[x+2]=S>>8),c[x]=A,c[x+3]=Math.max(c[x+3],A)}_=i.rev,h.needsUpdate=!0},dispose(){h.dispose()}}})}function c1(n,e,t,i){const s=Le(e,t.cask.x,ct(t,t.cask.z),t.cask.z);s.visible=t.mode!=="zen",n.shadow(s,0,0,3.55),n.cyl(s,tt,0,.68,0,.825,1.34,12);for(const h of[.125,.94,1.24])n.cyl(s,Ze,0,h,0,.89,.14,12);n.cyl(s,67602,0,1.34,0,.71,.045,16),n.ring(s,n.mat(bt,!0),0,1.38,0,.625,.035).rotation.x=we/2;for(const h of[-1,1])n.box(s,Ot,.64*h,.665,.565,.13,1.06,.11,.028);n.stripe(s,0,1.092,.86,1.31,.21),n.hazard(s,0,.556,.842,.587),n.batch(s);const r=Le(s,0,1.4,-.77);n.cyl(r,Ze,0,0,.77,.885,.19,12),n.cyl(r,$e,0,-.11,.77,.695,.065,12),n.cyl(r,mt,0,.115,.77,.62,.08,12),n.hazard(r,0,.165,.77,1,!0),n.box(r,mt,0,-.1,1.58,.42,.37,.2,.045),n.batch(r);const a=t.rods.map(h=>{const u=Le(e);n.cyl(u,n.mat(h.grade?5241855:8847160,!0),0,0,0,.171,1.21,12);for(const p of[-1,1])n.cyl(u,$e,0,.542*p,0,.222,.202,12),n.cyl(u,mt,0,.558*p,0,.234,.077,12),n.cyl(u,Ze,0,.685*p,0,.156,.09,12);n.batch(u),n.halo(u,0,0,0,2.52,h.grade?bt:Ps,.55);const d=n.halo(e,h.x,ct(t,h.z)+.06,h.z,3.22,h.grade?bt:Ps,.75,!0);return{a:u,halo:d}}),o=t.valves.map(h=>{const u=Le(e,h.x,ct(t,h.z),h.z);n.shadow(u,0,0,2.52),n.cyl(u,Ze,0,.66,0,.316,1.21);for(const m of[.18,1.22])n.cyl(u,$e,0,m,0,.437,.19);n.cyl(u,mt,0,.62,0,.328,.2),n.cyl(u,Ze,0,1.23,.26,.205,.65).rotation.x=we/2,n.batch(u);const d=Le(u,0,1.34,.58);d.rotation.x=-.46;const p=Le(d),g=new zr({color:es,emissive:8522248});n.ring(p,es,0,0,0,.572,.104);for(let m=0;m<3;m++)n.box(p,es,0,0,0,1.09,.092,.1).rotation.z=m*we/3;n.batch(p),p.children[0].material=g,n.materials.add(g),n.cyl(p,Ot,0,0,.04,.157,.17,6).rotation.x=we/2;const _=n.halo(u,0,1.62,.35,2.76,es,.56);return{wheel:p,mat:g,halo:_}}),l=e1(n,e,t),c=new N;return(h,u)=>{r.rotation.x=t.lid*1.74-1.74;let d=0;a.forEach(({a:p,halo:g},_)=>{const m=t.rods[_];p.visible=m.state!=="safe",g.visible=m.state==="loose",m.state==="held"?(t.gear.cart?i.cart.localToWorld(c.set((d++-1)*.43,1,0)):i.tongs.localToWorld(c.set(0,0,-1.12)),p.position.copy(c),p.rotation.z=0):m.state==="inside"?(p.position.set(t.cask.x+.28*Math.sin(_*2),.99,t.cask.z+.28*Math.cos(_*2)),p.rotation.z=0):(p.position.set(m.x,ct(t,m.z)+.34+(u?0:Math.sin(h*2.9)*.058),m.z),p.rotation.set(.44,0,1.3))}),o.forEach(({wheel:p,mat:g,halo:_},m)=>{const f=t.valves[m];p.rotation.z=-f.turn*we*2,f.sealed&&(_.visible=!1,g.color.set(2268534),g.emissive.set(538152))}),l(h,u)}}function h1(n,e,t,i){const s=n.geometry("bubble",()=>new fl(1,0)),r=new sp({emissive:1386038});n.materials.add(r);const a=new Zf(s,r,960);a.frustumCulled=!1,e.add(a);const o=new rt,l=new Be;let c=0;function h(g,_,m,f,S){c>=a.instanceMatrix.count||(o.makeScale(f,f,f).setPosition(g,_,m),a.setMatrixAt(c,o),a.setColorAt(c++,l.setHex(S)))}const u=g=>(Math.sin(g*197.35)*48189.71%1+1)%1,d=Array.from({length:180},(g,_)=>[u(_),u(_+123)-.5,u(_+234)-.5,u(_+345)]);return{draw:g=>{if(c=0,t.spraying&&!t.restoration){const m=i.tip,f=t.target,S=f.height>0,E=ct(t,f.z)+f.height,x=t.tool==="Vacuum",A=t.tool==="Pressure",T=t.tool==="Chemical";for(let w=0;w<168;w++){const[P,y,v,C]=d[w],D=x?16764756:T?C<.32?13870591:15724031:A?C<.42?7919359:14220799:C<.28?12181247:16777215;if(w<108){const B=(P+g*(A?6.72:x?2.51:4.34))%1,V=x?1-B:B,X=V*V*t.radius*(A?.59:1.26),$=S?v*X:0,I=S?0:v*X,F=x?Math.sin(V*we*4)*.11:V*(1-V)*.77;h(m.x+(f.x-m.x)*V+y*X,m.y*(1-V)+E*V+$+F+C*.045,m.z+(f.z-m.z)*V+I,(.04+C*.065)*(1+V*.29)*(A?.6:x?.5:1),D)}else{const B=(P+g*2.84)%1,V=.05+Math.sin(B*we)*C*.61,X=S?v*B*t.radius*1.71-B*B*.32:V,$=S?V:v*B*t.radius*1.92;h(f.x+y*B*t.radius*1.96,E+X,f.z+$,((.094+C*.051)*(1-B)+.027)*(x||A?.46:1),D)}}}if(t.bolt){for(const m of[t.bot,t.bot2])if(!(!m||!t.spills.some(f=>!f.clean&&!f.hidden&&!f.height&&ut(f,m)<.62)))for(let f=0;f<29;f++){const[S,E,x,A]=d[f],T=(S+2.3*g)%1,w=we*2*A;h(m.x+Math.sin(w)*(.51+T*.45)+E*.26,ct(t,m.z)+.06+.32*Math.sin(T*we)*A,m.z+Math.cos(w)*(.64+T*.38)+x*.22,.048*(1-T)+.013,f%3?15925247:bt)}}const _=t.incident;if(_&&(_.kind==="steam"||_.kind==="burst"||_.kind==="breach"))for(let m=0;m<104;m++){const[f,S,E,x]=d[m],A=(f+g*.9)%1,T=Math.max(.91,_.size),w=_.kind==="steam";h(_.x+S*T*2*A,ct(t,_.z)+.088+Math.sin(A*we)*x*(w?2.91:1.38),_.z+E*T*2*A,(.025+.11*x)*(1-.63*A),w?15465215:_.kind==="breach"?es:bt)}for(const m of t.valves)if(!m.sealed)for(let f=0;f<17;f++){const[S,E,x,A]=d[f],T=(S+1.1*g)%1;h(m.x+.31+T*(.93+E),ct(t,m.z)+1.27+T*1.7,m.z+T*x,.068*A*(1-T)+.01,13102586)}for(let m=0;m<39;m++){const[f,S,E,x]=d[m];h(t.gate.x+S*1.84,2.83*(1-(f+g*1.07)%1),t.gate.z+E*.64,x*.031+.011,bt)}t.spills.forEach(m=>{if(m.hidden)return;const f=ct(t,m.z)+m.height;if(m.clean){const S=g-m.finishedAt;if(S>=0&&S<1.2)for(let E=0;E<28;E++){const[x,A,T,w]=d[E],P=(S+x)%1,y=m.x+3*A,v=f+.12+S*w+(m.height?T*2.62:0),C=m.z+(m.height?.22:3*T),D=(1-S/1.2)*Math.sin(P*we)*.055;h(y,v,C,D,14417919),h(y,v+D*1.7,C,D*.45,13172735)}return}for(let S=0;S<18;S++){const[E,x,A,T]=d[S],w=(E+g*.72)%1,P=Math.floor((x+.5)*ot)+Math.floor((A+.5)*ot)*ot;m.field[P]>.22&&h(m.x+x*2*m.size,f+w*T+.04-(m.height?A*2*m.size:0),m.z+(m.height?.19:A*2*m.size),.047*(1-w)+.008,S%3===0?15663100:Ls[m.kind])}}),a.count=c,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},dispose:()=>a.dispose()}}const kc=new Jn(new N(0,1,0),0);class u1{constructor(e,t){j(this,"game");j(this,"scene",new jf);j(this,"camera",new Yt(49,1,.1,75));j(this,"ray",new pp);j(this,"vec",new N);j(this,"ndc",new Ke);j(this,"kit",new Q_);j(this,"renderer");j(this,"update");j(this,"dispose");j(this,"scale",1);j(this,"elapsed",0);j(this,"frames",0);j(this,"zoom",0);this.game=t;const i=this.scene,s=this.kit;this.renderer=e;const r=new op(15137279,7901885,1.48);i.add(r);const a=new hc(16774111,2.55);a.position.set(-5,11,5),i.add(a);const o=new hc(7985663,1.9);o.position.set(1,4,-7),i.add(o);const l=new up(1507140,9,5);i.add(l);const c=i1(s,i,t),h=s1(s,i,t),u=c1(s,i,t,c),d=l1(s,i,t),p=t1(s,i,t),g=n1(s,i,t),_=h1(s,i,t,c),m=Le(i);m.renderOrder=3,s.ring(m,s.mat(16777215,!0),0,0,0,.29,.024).rotation.x=we/2;for(let E=0;E<4;E++){const x=Le(m);x.rotation.y=we/2*E,s.box(x,s.mat(16777215,!0),0,0,.34,.034,.027,.17)}const f=s.ring(i,s.mat(bt,!0),0,.112,0,1,.009);f.rotation.x=we/2;const S=Le(i);for(const E of[-1,1])for(const x of[0,.32])s.box(S,s.mat(16768085,!0),E*.153,.081,x,.4,.043,.104).rotation.y=-E*.56;s.batch(S),this.resize(),this.update=(E,x)=>{const A=this.game,T=A.time+A.restoration*2,w=A.player,P=1-Math.exp(-E*7);this.zoom+=((x?0:A.restoration>0?-.87*A.restoration:A.spraying?.11:0)-this.zoom)*P,this.view(),c.update(E,x),h(T,x),u(T,x),g(T,x,a,o,r,c.root.rotation.y),p(T,x),d.forEach(V=>V.draw(T,x));const y=A.spills.find(V=>!V.hidden&&!V.clean&&ut(V,w)<6);y?(l.color.set(Ls[y.kind]),l.position.set(y.x,ct(A,y.z)+.73+y.height,y.z+(y.height?.48:0)),l.intensity=13*(1-y.progress)):l.intensity=0;const v=A.focus,C=Math.atan2(w.x-v.x,w.z-v.z),D=(Math.cos(C)<-.75?.92:1.38)+(x?0:.092*Math.sin(5*T));S.visible=ut(v,w)>3||A.dose>=70&&!A.showering,S.visible=S.visible&&!A.restoration,S.position.set(w.x-Math.sin(C)*D,ct(A,w.z),w.z-Math.cos(C)*D),S.rotation.y=C,f.visible=A.radar>3.85&&!x,f.position.set(A.origin.x,ct(A,A.origin.z)+.115,A.origin.z),f.scale.setScalar((5-A.radar)*16);const B=A.target.height;m.visible=!A.restoration,m.rotation.x=B?we/2:0,m.position.set(A.target.x,ct(A,A.target.z)+(B||.095),A.target.z+(B?.06:0)),_.draw(T),E>0&&E<.25&&A.time>1.5&&(this.elapsed+=E,this.frames++,this.elapsed>2&&(this.frames/this.elapsed<48&&this.scale>.63&&(this.scale=Math.max(.62,this.scale*.83),this.resize()),this.elapsed=this.frames=0)),e.render(i,this.camera)},this.dispose=()=>{d.forEach(E=>E.dispose()),s.dispose(),_.dispose(),i.clear(),e.renderLists.dispose()}}view(){const e=this.game,t=e.player,i=this.camera,s=ni(1.44/i.aspect,1,1.5),r=t.x*.89-.42,a=ni(t.z-2.7,-e.depth+1.35,e.depth-4.08),o=ct(e,t.z);i.position.set(r,8.42*s+o-this.zoom,a+8.44*s-this.zoom),i.lookAt(r,.38+o,a),i.updateMatrixWorld()}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(212e4/(innerWidth*innerHeight)))*this.scale),this.renderer.setSize(innerWidth,innerHeight,!1),this.view()}aim(e,t){this.ray.setFromCamera(this.ndc.set(2*e/innerWidth-1,1-2*t/innerHeight),this.camera);const i=this.game,s=this.ray.ray,r=ct(i,i.player.z);kc.constant=-r;const a=s.intersectPlane(kc,this.vec);if(!a)return;const o=i.aim;o.x=a.x,o.z=a.z,o.height=0;let l=1/0;for(const c of i.spills){if(!c.height||c.clean||c.hidden||ct(i,c.z)!==r)continue;const h=(c.z-s.origin.z)/s.direction.z;if(h<=0||h>l)continue;const u=s.at(h,this.vec);Math.abs(u.x-c.x)>c.size||Math.abs(u.y-r-c.height)>c.size||(o.x=u.x,o.z=c.z,o.height=u.y-r,l=h)}}project(e,t){const i=this.vec.set(e.x,t+ct(this.game,e.z),e.z).project(this.camera);return{x:(i.x+1)*50,y:(1-i.y)*50}}}class d1{constructor(){j(this,"ctx");j(this,"master");j(this,"noise");j(this,"loops",[]);j(this,"nextTick",0);j(this,"nextImpact",0);j(this,"nextAlarm",0);j(this,"volume",0)}start(){if(!window.AudioContext)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=this.volume;const i=e.createDynamicsCompressor();t.connect(i),i.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);const s=this.noise.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;for(const r of[135,4e3,1700,730,470,2600,280]){const a=e.createBufferSource();a.buffer=this.noise,a.loop=!0;const o=e.createBiquadFilter();o.type=r===135?"lowpass":"bandpass",o.frequency.value=r,o.Q.value=.68;const l=e.createGain();l.gain.value=0,a.connect(o).connect(l).connect(t),a.start(0,Math.random()*2),this.loops.push(l)}}set(e){this.volume=e,this.master&&(this.master.gain.value=e)}burst(e,t,i,s,r=!1,a=0){if(!this.ctx||!this.volume)return;const o=this.ctx,l=o.currentTime+a,c=o.createGain();c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(s,l+.002),c.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(this.master);const h=r?o.createBufferSource():o.createOscillator();if("buffer"in h){h.buffer=this.noise;const u=o.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(t,l+i),h.connect(u).connect(c)}else h.type="triangle",h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(t,l+i),h.connect(c);h.start(l),h.stop(l+i)}play(e){const t=this.burst.bind(this);switch(e){case"radio":t(2200,890,.19,.22,!0),t(690,1220,.099,.084);break;case"insert":case"latch":t(150,41,.46,.81),t(860,156,.21,.72,!0);for(const i of[367,729,1250,2140])t(i,i*.88,.29,.081,!1,.04);t(3100,480,.69,.32,!0,.17),t(222,64,.14,.39,!1,.36);break;case"valve":for(let i=0;i<5;i++)t(470+i*47,235,.159,.13,!1,i*.107),t(2890,870,.14,.14,!0,i*.107);break;case"pulse":t(1490,481,.63,.24),t(971,370,.57,.083,!1,.26);break;case"shower":t(1620,4700,.49,.25,!0);break;case"clean":case"clear":t(560,1260,.17,.16),t(1260,1790,.24,.11,!1,.105);break;case"warn":case"fail":t(290,232,.44,.22),t(290,232,.44,.22,!1,.47);break;case"grab":t(318,970,.19,.21),t(920,95,.23,.54,!0);break;default:t(750,160,.07,.17),t(3e3,910,.079,.12,!0)}}stop(){for(const e of this.loops)e.gain.cancelScheduledValues(0),e.gain.value=0}tick(e){if(!this.ctx||!this.volume)return;const t=this.ctx.currentTime;let i=0;for(const a of e.valves)a.sealed||(i=Math.max(i,1-ut(a,e.player)/8));const s=e.tool==="Vacuum",r=[e.blackout?.07:.2,e.spraying&&!s?e.tool==="Pressure"?.39:.3:0,i*.18,e.showering?.38:0,e.spraying&&s?.45:0,e.storm?.12:0,e.hitting?.24:0];if(e.hitting&&t>this.nextImpact){const a=s?150:e.aimed?.surface==="glass"?2250:e.aimed?.surface==="floor"?620:1050;this.burst(a*(.9+Math.random()*.19),a*.68,.13,.095,!0),e.aimed?.surface!=="floor"&&this.burst(a,a*.8,.08,.022),this.nextImpact=t+.08+Math.random()*.06}if((e.heat>.84||e.incident)&&t>this.nextAlarm&&(this.burst(435,380,.32,.1),this.nextAlarm=t+(e.heat>.9?1.2:3)),this.loops.forEach((a,o)=>a.gain.setTargetAtTime(r[o],t,.046)),t>this.nextTick){const a=Math.max(e.proximity,e.dose/146);this.burst(6600,1130,.022,.19+a*.25,!0),this.burst(2600,650,.011,.075),this.nextTick=t+(.68+Math.random()*.65)/(1+a*15)}}}const Hc="core-sweep-v1";class f1{constructor(){j(this,"sdk");j(this,"local",!1);j(this,"mock",!1);j(this,"active",!1);j(this,"ads",!1);j(this,"muted",!1);j(this,"failed",!1);j(this,"busy",!1);j(this,"showingAd",!1);j(this,"log",[]);j(this,"onAudio",()=>{});j(this,"onAd",e=>{})}async init(){this.event("loadingStart")}event(e){this.mock&&(this.log.push(e),this.log.length>80&&this.log.shift());try{this.sdk?.game[e]()}catch{}}playing(e){this.active!==e&&(this.active=e,this.event(e?"gameplayStart":"gameplayStop"))}report(e){try{this.sdk?.game.reportGameCompletedPercentage?.(e)}catch{}}read(){try{return(this.sdk?this.sdk.data:localStorage).getItem(Hc)}catch{return this.failed=!0,null}}write(e){try{if(this.failed&&this.sdk)return;(this.sdk?this.sdk.data:localStorage).setItem(Hc,e),this.failed=!1}catch{this.failed=!0}}async ad(e){return!1}}const Pi=document.querySelector("#app"),ai=document.querySelector("#overlay"),mn=document.querySelector("#world"),Os=document.querySelector("#toast"),ht=new f1,Vt=new d1,Wh=new Ju;let pe,zo,je;const ms=new md;let Xh=0,Bo=[],ko="",vl="",Vc=0;const Gc=[60,300,600],Wc=new Set;let Xc=!0,$c=!0,qc=!1,Yc=!0,jc=!0,_t="boot",gn=[],$h="",Br=0,zs=!1,hs=!1,oi=0,kr=0,Ho=0,Vo=-10,Kc=0,Li=0,Di=matchMedia("(pointer:coarse)").matches;const Bs=new Set;let Ai={x:0,z:0},yn=null,ks=-1,Hs=-1,Hr=null;function Ft(n,e=1900){clearTimeout(Kc),Os.textContent=n,Kc=window.setTimeout(()=>Os.textContent="",e)}function Vr(){Vt.set(!pe||ht.muted||ht.showingAd||pe.mute||document.hidden?0:pe.volume),(!Vt.volume||!pe?.radio)&&ms.clear()}function sn(){ht.write(JSON.stringify(pe)),ht.failed&&Ft("Saving unavailable · progress is temporary"),document.documentElement.classList.toggle("dark",pe.dark),document.documentElement.classList.toggle("reduced",pe.reduced),Vr()}function Jr(){Bs.clear(),yn=null,Ai={x:0,z:0},ks=Hs=-1,je&&Object.assign(je.game.input,{spray:!1,x:0,z:0,assist:!1})}function ui(){const n=gn.at(-1);ai.innerHTML=ht.busy?Ut(ht.mock?"Test video":"Video break","Video","<p>Waiting for video…</p>","",!1):n?Md(n,pe,Di):_t==="results"&&je?yd(je.game,$h,Br,ht.ads&&!hs,zs,pe,Xh,Bo,ko,vl):"",Pi.inert=!!ai.innerHTML,!ai.innerHTML&&Hr?.isConnected&&Hr.focus({preventScroll:!0})}function Go(n){Os.textContent="",gn.length||(Hr=document.activeElement),gn.push(n),ui()}function Rs(){_t==="home"&&(Pi.innerHTML=vd(pe)),ui()}function qh(){Qr(),je?.dispose(),je=void 0,_t="home",gn=[],mn.hidden=!0,Rs()}function Gr(n){An(pe,n)&&(sn(),Ft("Achievement · "+$o[n][0],1450))}function Yh(n){n.time-Vo>.5&&(Vo=n.time,ht.event("happytime"))}function Zn(n=pe.level,e=1,t="story"){if(!zo||ht.busy||n<0||n>=Vn.length||!Xo.includes(t)||t==="story"&&n>pe.unlocked||t==="endless"&&pe.unlocked<10)return;Xc&&(pe.stats.starts++,Xc=!1);const i=qr(),{layout:s,seed:r}=fd(t,n,e,i);!qc&&t==="story"&&n===1&&(pe.stats.secondStarts++,qc=!0),ko=vl="",Qr(),gn=[],je?.dispose();const a=new Qu(s,{...pe.gear},e,pe.overclock,{mode:t,seed:r,weekly:i,bolt:pe.bolt,rank:ci(pe),look:{...pe.look}});Vo=-10,hs=!1,Ho=0,je=new u1(zo,a),t==="story"&&(pe.level=n),pe.overclock=pe.reserves>0,pe.reserves>0&&pe.reserves--,sn(),a.onEvent=o=>{const l={clean:0,grab:1,valve:-1,latch:3,pulse:4,shower:5,high:12,warn:-1,insert:-1,range:-1}[o];if(o==="range"){if(a.mode==="zen"){a.stations.length&&Ft("Move to a lift to change decks");return}Ft(a.carry.length?"Move closer to the lead cask":"Move closer to the marked equipment");return}if(o==="high"){Yh(a),Gr(l);return}Vt.play(o),o==="warn"&&Ft("Dose high · find the blue shower"),l!==-1&&o!=="shower"&&Gr(l)},je.update(0,pe.reduced),ko=jh(),mn.hidden=!1,Wr()}function Wr(){je&&(Jr(),gn=[],_t="play",Hr=null,Os.textContent="",Pi.innerHTML=ch(Di),ui(),Yr(je,Di),Wh.remaining=0,oi=performance.now(),ht.playing(!0),document.hidden&&(Vt.stop(),ms.clear()),Li=requestAnimationFrame(Wo))}function Qr(){cancelAnimationFrame(Li),ht.playing(!1),Jr(),Vt.stop(),ms.clear()}function ea(){_t==="play"&&(Qr(),_t="pause",Go("pause"))}function jh(){const n=document.createElement("canvas");n.width=540,n.height=Math.round(540*mn.height/mn.width);const e=n.getContext("2d");return e?(e.drawImage(mn,0,0,n.width,n.height),n.toDataURL("image/jpeg",.86)):""}function p1(n){Qr(),gn=[],Os.textContent="",Pi.innerHTML="";const e=pe.unlocked;zs=!1,{grade:$h,amount:Br,xp:Xh,unlocks:Bo}=hd(pe,n);const t=n.outcome==="clear";if(t?(jc&&(pe.stats.firstWins++,jc=!1),n.mode==="story"&&(pe.level=Math.min(pe.unlocked,9)),n.mode==="endless"&&Dd(ht.sdk?.user,n.wave),n.pulses>0&&n.peak<10&&!n.revived&&n.mode!=="zen"&&(pe.credits+=Br,zs=!0,Bo.push("Low-dose scan · 2× SC")),Yh(n),pe.unlocked>e&&ht.report(pe.unlocked*10),Vt.play("clear")):Vt.play("fail"),sn(),kr+=n.time-Ho,Ho=n.time,!t){Xr();return}_t="restore";const i=n.mode==="story"?ts[n.level][2]:oh(n)+" · All objectives complete.";Pi.innerHTML='<div class="restore"><div><b>Sector contained</b><span>'+i+'</span></div><button data-do="skip">Continue ›</button></div>';const s=pe.reduced?.42:2.35;let r=0;oi=performance.now();const a=o=>{if(!je||_t!=="restore")return;const l=document.hidden?0:ni((o-oi)/1e3,0,.16);if(oi=o,r+=l,n.restoration=ni(r/(s*.75),0,1),je.update(l,pe.reduced),r>=s){Xr();return}Li=requestAnimationFrame(a)};Li=requestAnimationFrame(a)}async function Xr(){if(cancelAnimationFrame(Li),je?.game.outcome==="clear"){const n=je.game;n.restoration=1;const e={...n.player};Object.assign(n.player,{x:0,z:n.depth-3.8}),je.zoom=0,je.update(0,!0),vl=jh(),Object.assign(n.player,e)}_t="results",Pi.innerHTML="",ht.ads&&!hs&&kr>=180&&(kr=0,hs=await ht.ad("midgame")),ui()}function Wo(n){if(!je||_t!=="play")return;const e=Math.max(0,(n-oi)/1e3);if(oi=n,document.hidden){oi=n,Li=requestAnimationFrame(Wo);return}const t=je.game,i=(s,r)=>Number(Bs.has(s)||Bs.has(r));t.input.x=i("KeyD","ArrowRight")-i("KeyA","ArrowLeft")+Ai.x,t.input.z=i("KeyS","ArrowDown")-i("KeyW","ArrowUp")+Ai.z,yn&&je.aim(yn.x,yn.y),Wh.advance(e,()=>t.tick()),Vc+=Math.min(.25,e),$c&&t.hitting&&($c=!1,pe.stats.firstSprays++,sn());for(let s=0;s<Gc.length;s++)Vc>=Gc[s]&&!Wc.has(s)&&(Wc.add(s),pe.stats[["oneMinute","fiveMinutes","tenMinutes"][s]]++,sn());if(ms.tick(t,pe.radio?Vt.volume:0,()=>Vt.play("radio")),t.showerCount&&!pe.awards.includes(5)&&Gr(5),t.sealed&&!pe.awards.includes(2)&&Gr(2),je.update(Math.min(e,.1),pe.reduced),Yr(je,Di),Vt.tick(t),t.outcome){p1(t);return}Li=requestAnimationFrame(Wo)}function xl(){if(!ht.busy){if(_t==="restore"){Xr();return}if(_t==="play"){ea();return}if(gn.at(-1)==="pause"){Wr();return}gn.length&&(gn.pop(),ui())}}async function Kh(n){if(ht.busy||_t==="boot")return;Vt.start();const[e,t]=n.split(":"),i=je?.game;["foam","scan","use"].includes(e)||Vt.play("ui");const s=Ld(n,pe);if(s!==null){sn(),Rs(),s&&Ft(s);return}switch(e){case"skip":_t==="restore"&&Xr();return;case"silence":ms.skip();return;case"tool":_t==="play"&&i?.cycleTool();return;case"deploy":Xo.includes(t)&&Zn(pe.level,1,t);return;case"run":{const[r,a]=t.split(".");["hardcore","zen","rush"].includes(r)&&Number.isInteger(+a)&&+a<=pe.unlocked&&Zn(+a,1,r);return}case"back":xl();return;case"play":Zn();return;case"pause":ea();return;case"resume":Wr();return;case"home":qh();return;case"retry":i&&Zn(i.level,1,i.mode);return;case"level":+t<=pe.unlocked&&(pe.level=+t,sn(),Zn());return;case"next":if(!i)return;i.mode==="endless"||i.mode==="story"&&i.level===9?Zn(0,i.mode==="endless"?i.wave+1:1,"endless"):i.mode==="story"?Zn(i.level+1):i.mode==="weekly"||i.mode==="daily"?Go("modes"):Zn((i.level+1)%Math.min(10,pe.unlocked+1),1,i.mode);return;case"mute":pe.mute=!pe.mute,sn(),Rs(),ht.muted&&Ft("Audio muted by platform");return;case"toggle":{const r=t;pe[r]=!pe[r],sn(),Rs(),ai.querySelector('[data-do="'+n+'"]')?.focus();return}case"buy":sd(pe,+t)&&(Yc&&(pe.stats.purchases++,Yc=!1),sn(),Rs(),Vt.play("grab"),Ft("Equipment fitted"));return;case"share":{const r=pe.records[+t];if(!r)return;const a="Core Sweep · "+Vn[+t]+" · 100% contained in "+ss(r.time)+" · Rating "+r.rank;try{navigator.share?await navigator.share({text:a}):(await navigator.clipboard.writeText(a),Ft("Best shift copied"))}catch(o){o.name!=="AbortError"&&Ft(a,6e3)}return}case"boost":case"double":case"revive":{if(!i||_t!=="results"||e==="boost"&&pe.overclock||e==="double"&&(zs||i.outcome!=="clear")||e==="revive"&&(i.mode==="hardcore"||i.revived||i.outcome==="clear"))return;if(t==="credits"){const r=e==="boost"?60:75;if(e==="double"||pe.credits<r)return;pe.credits-=r,sn()}else{if(hs||!await ht.ad("rewarded")){Ft("Video unavailable · no reward granted"),ui();return}hs=!0,kr=0}if(e==="revive"){i.revive(),Wr(),Ft("Suit purged · shift resumed");return}e==="double"&&(zs=!0,pe.credits+=Br,Ft("Safety Credits doubled")),e==="boost"&&(pe.overclock=!0,Ft("Next shift overclocked")),sn(),ui();return}case"use":_t==="play"&&i?.interact();return;case"scan":_t==="play"&&i?.pulse();return;case"foam":return;default:Go(e)}}document.addEventListener("click",n=>{const e=n.target,t=e.closest("button");t?.dataset.do?Kh(t.dataset.do):e.classList.contains("shade")&&gn.at(-1)!=="pause"&&xl()});ai.addEventListener("input",n=>{const e=n.target,t=e.dataset.value;t&&(pe[t]=e.valueAsNumber,sn())});window.addEventListener("keydown",n=>{if(!(_t==="boot"||ht.busy)){if(n.code==="Escape"){n.preventDefault(),n.repeat||xl();return}if(n.code==="Tab"&&ai.firstElementChild){const e=Array.from(ai.querySelectorAll("button:not(:disabled),input"));if(e.length){const t=e.indexOf(document.activeElement);n.preventDefault(),e[(t<0?0:t+e.length+(n.shiftKey?-1:1))%e.length].focus()}return}if(_t==="home"&&!gn.length&&n.code==="Enter"&&document.activeElement===document.body){Kh("play");return}_t==="play"&&(["Space","KeyE","KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","KeyP","KeyQ","KeyR"].includes(n.code)&&n.preventDefault(),!n.repeat&&(Bs.add(n.code),n.code==="KeyE"&&je.game.interact(),n.code==="Space"&&je.game.pulse(),n.code==="KeyQ"&&(je.game.cycleTool(),Vt.play("ui")),n.code==="KeyR"&&ms.skip(),n.code==="KeyP"&&ea()))}});window.addEventListener("keyup",n=>Bs.delete(n.code));document.addEventListener("contextmenu",n=>n.preventDefault());function Zh(n){const e=document.getElementById("stick"),t=e.getBoundingClientRect(),i=n.clientX-t.left-t.width/2,s=n.clientY-t.top-t.height/2,r=Math.max(Math.hypot(i,s),t.width*.32/pe.sensitivity);Ai={x:i/r,z:s/r},e.firstElementChild.setAttribute("style","transform:translate("+Ai.x*65+"%,"+Ai.z*65+"%)")}window.addEventListener("pointerdown",n=>{if(_t!=="play"||!je)return;const e=n.target,t=je.game;if(n.pointerType==="touch"&&!Di&&(Di=!0,Pi.innerHTML=ch(!0),Yr(je,!0)),e.closest("#stick")){Hs=n.pointerId,Zh(n),e.setPointerCapture(n.pointerId);return}if(e.closest('[data-do="foam"]')){ks=n.pointerId,t.input.spray=t.input.assist=!0,e.setPointerCapture(n.pointerId);return}if(e===mn){if(n.button===2){t.interact();return}n.button===0&&(yn={x:n.clientX,y:n.clientY},t.input.spray=!0,t.input.assist=!1,ks=n.pointerId,mn.setPointerCapture(n.pointerId))}});window.addEventListener("pointermove",n=>{if(_t!=="play")return;if(n.pointerId===Hs){Zh(n);return}if(n.pointerType==="touch"&&n.target!==mn||n.target!==mn||je.game.input.assist)return;yn||(yn={x:n.clientX,y:n.clientY});const e=ni(pe.sensitivity,.4,1.4);yn.x+=e*(n.clientX-yn.x),yn.y+=e*(n.clientY-yn.y)});function Jh(n){n.pointerId===Hs&&(Hs=-1,Ai={x:0,z:0},document.querySelector("#stick i")?.removeAttribute("style")),n.pointerId===ks&&je&&(ks=-1,je.game.input.spray=je.game.input.assist=!1)}window.addEventListener("pointerup",Jh);window.addEventListener("pointercancel",Jh);window.addEventListener("blur",Jr);document.addEventListener("visibilitychange",()=>{Jr(),Vr(),oi=performance.now(),document.hidden&&Vt.stop()});document.addEventListener("touchend",()=>{_t!=="boot"&&!ht.busy&&Vt.start()});window.addEventListener("resize",()=>{je&&(je.resize(),je.update(0,pe.reduced),_t==="play"&&Yr(je,Di))});async function m1(){ht.onAudio=Vr,ht.onAd=ui;const n=[innerWidth<innerHeight?"mobile.webp":"hall.webp","mark.svg"].map(e=>{const t=new Image;return t.src="./"+e,t.decode().catch(()=>{})});await ht.init(),await Promise.race([Promise.allSettled([...n,document.fonts.load('800 20px "Barlow Condensed"'),document.fonts.load('800 20px "Oxanium Variable"')]),new Promise(e=>setTimeout(e,2500))]),pe=id(ht),document.documentElement.classList.toggle("dark",pe.dark),document.documentElement.classList.toggle("reduced",pe.reduced),Vr();try{zo=new Z_({canvas:mn,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{ai.innerHTML=Ut("Graphics unavailable","TriangleAlert","<p>Enable hardware acceleration and WebGL 2 in your browser, then reload Core Sweep.</p>","",!1),ht.event("loadingStop");return}mn.addEventListener("webglcontextlost",e=>{e.preventDefault(),ea(),Ft("Graphics paused · restoring display")}),mn.addEventListener("webglcontextrestored",()=>{je?.update(0,!0),Ft("Display restored")}),qh(),ht.event("loadingStop"),ht.failed&&Ft("Saving unavailable · progress is temporary")}m1();
