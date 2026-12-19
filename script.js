const raw=[
["Arcker",38,8,-18],["Beldaruit",44,12,-22],["Caslleneux",41,4,-26],["Darbelyn",-30,22,40],
["Elyndenter",70,-30,15],["Fymte",-65,10,-35],["Gymentie",15,55,30],["Halleux",-20,-48,10],
["Ildassta",85,25,-50],["Jenerdaf",-80,-20,45],["Keptemin",5,-70,-45],["Luyre",-45,60,-10],
["Megreyen",60,45,50],["Nox",-10,5,-85],["Orelessta",-90,40,-20],["Pejerua",30,-45,70],
["Quartos",-55,-60,-60],["Ros",95,-5,30],["Salba",-25,30,75],["Tuferin",50,-70,-30],
["Undertath",-70,70,35],["Vlder",36,14,-24],["Won",0,-20,-30],["Xynbote",-40,-10,95],
["Ygnte",75,60,-5],["Zelda",-100,-55,5]];
const CL=new Set(["Arcker","Beldaruit","Caslleneux","Vlder"]),c0=[39.7,9.5,-22.5],S=1.7,r1=v=>Math.round(v*10)/10;
const P=raw.map(([n,x,y,z])=>CL.has(n)?{n,x:r1(c0[0]*S+x-c0[0]),y:r1(c0[1]*S+y-c0[1]),z:r1(c0[2]*S+z-c0[2])}:{n,x:r1(x*S),y:r1(y*S),z:r1(z*S)});
// Arcker, Beldaruit, Caslleneux and Vlder: neighbours, but spaced well apart (about 55-80 ly between each pair)
const OV={Arcker:[40,12,-10],Beldaruit:[105,30,-35],Caslleneux:[70,0,-85],Vlder:[60,50,-60]};
P.forEach(o=>{if(OV[o.n]){o.x=OV[o.n][0];o.y=OV[o.n][1];o.z=OV[o.n][2]}});
const SC=1.3;
P.forEach(o=>{o.x=r1(o.x*SC);o.y=r1(o.y*SC);o.z=r1(o.z*SC)});
const AR=P.find(o=>o.n==='Arcker');
const LORE={Arcker:'REFUGE WORLD: after Earth was destroyed, every surviving inhabitant was transferred here.'};
// ---- space objects
const gs=()=>Math.random()+Math.random()+Math.random()-1.5;
const F=[
{n:"Kessler Belt",type:"Asteroid Belt",col:"#c9a27a",desc:"A dense ring of rock and ice, tilted off the galactic plane. Hazardous to unshielded ships; rich in ore.",c:{x:-100,y:-70,z:-160}},
{n:"Crimson Veil",type:"Nebula",col:"#ff5c9a",desc:"A vast glowing cloud of ionized gas. Sensors are unreliable inside.",x:-250,y:60,z:-200},
{n:"The Maw",type:"Black Hole",col:"#ff9a3c",desc:"Stellar-mass black hole with a bright accretion disc. Keep well clear.",x:250,y:-90,z:-210},
{n:"PSR Ember",type:"Pulsar",col:"#7fd8ff",desc:"A rapidly spinning neutron star sweeping radiation beams across space.",x:-260,y:-120,z:170},
{n:"Vagrant",type:"Comet",col:"#bff3ff",desc:"A long-period comet on a wide orbit through the system. Position changes over time.",x:0,y:0,z:0},
{n:"Gate Alpha",type:"Wormhole",col:"#b58cff",desc:"One mouth of a stable wormhole. Linked to Gate Omega.",x:170,y:110,z:230,link:"Gate Omega"},
{n:"Gate Omega",type:"Wormhole",col:"#b58cff",desc:"The far mouth of the wormhole linked to Gate Alpha.",x:-190,y:-150,z:-240,link:"Gate Alpha"},
{n:"Outpost Null",type:"Derelict Station",col:"#e8fff4",desc:"An abandoned station drifting silent. Faint power signature detected.",x:-20,y:-170,z:-60},
{n:"Wanderer",type:"Rogue Planet",col:"#7a8f9a",desc:"A cold planet with no star, drifting between systems.",x:230,y:150,z:90},
{n:"Static Tempest",type:"Ion Storm",col:"#5aa8ff",desc:"A churning region of charged particles. Electronics fail inside.",x:80,y:150,z:-230}
];
for(const o of F){o.x*=SC;o.y*=SC;o.z*=SC;if(o.c){o.c.x*=SC;o.c.y*=SC;o.c.z*=SC}}
const S0={x:6400,y:210,z:4550};
const K=3,so=(n,r,ang,col,rad,ex,desc)=>{r*=K;rad*=2;return Object.assign({n,type:'Sol Planet',sol:true,col,rad,desc,x:r1(S0.x+r*Math.cos(ang)),y:r1(S0.y+Math.sin(ang*3)*1.5),z:r1(S0.z+r*Math.sin(ang))},ex||{})};
F.push(
{n:"Aurelion",type:"Star",col:"#6aa6ff",pal:["rgba(200,225,255,.8)","rgba(74,140,255,.75)","rgba(50,110,255,.2)","rgba(30,70,255,0)"],rad:12,key:true,desc:"The central sun of the map, a dim, steady blue star. Every charted route is measured outward from here.",x:0,y:0,z:0},
{n:"Sol",type:"Star",sol:true,key:true,col:"#fff0a0",rad:16,desc:"Humanity's original star, far out at the edge of the chart. Its system was the cradle of the species.",x:S0.x,y:S0.y,z:S0.z},
so("Mercury",6,.5,"#b5a79a",1.6,0,"Scorched innermost world of the Sol system."),
so("Venus",10,2,"#e8c07a",2.2,0,"Cloud-wrapped furnace world, second from Sol."),
so("Earth (Destroyed)",15,4,"#4aa3ff",2.8,{ruin:true,key:true},"Humanity's homeworld, now a shattered debris field. Every surviving inhabitant was transferred to Arcker before the end."),
so("Mars",20,1,"#d2623c",2,0,"The red world. Its old colonies stand empty."),
{n:"Sol Main Belt",type:"Asteroid Belt",sol:true,col:"#c9a27a",desc:"The old asteroid belt between Mars and Jupiter, still full of rock.",x:S0.x+28*K,y:S0.y,z:S0.z},
so("Jupiter",38,5.2,"#d9b48c",5.5,0,"Gas giant, king of the Sol system, with a swarm of moons."),
so("Saturn",50,3,"#e3d29a",4.8,{ring:true},"Ringed gas giant."),
so("Uranus",62,.2,"#8fe0e6",3.4,0,"Pale ice giant tipped on its side."),
so("Neptune",72,2.4,"#4a6bff",3.3,0,"Distant, windswept ice giant."),
so("Pluto",84,5,"#c8b6a6",1.4,0,"Small frozen world at the rim of the system.")
);
F.push({n:"Ancient Prison",type:"Ancient Structure",col:"#b8c2c8",desc:"A vast grey cuboid drifting alone past Gate Alpha and Gate Omega, beyond the Hedgemonical System Limit. It exists outside the system and was never part of it. It is older than any record. Whatever it holds was sealed in, and the seals were never meant to be opened from the outside.",x:-445,y:-81,z:445,out:true});
const OUT=[["Haven’s Rest","Arcker","Beldaruit"],["Kestrel Watch","Arcker","Vlder"],["Lantern Post","Vlder","Caslleneux"],["Ironbridge","Beldaruit","Ildassta"],["Salt Hollow","Caslleneux","Won"],["Cairn Station","Won","Nox"],["Ashgate","Won","Halleux"],["Tallow Dock","Halleux","Keptemin"],["Verge Point","Keptemin","Tuferin"],["Quiet Harbor","Tuferin","Elyndenter"],["Redline Depot","Elyndenter","Ros"],["Pale Beacon","Ros","Megreyen"],["Drift Anchorage","Megreyen","Ygnte"],["Stonewake","Gymentie","Megreyen"],["Brasswind","Gymentie","Luyre"],["Last Light","Luyre","Orelessta"],["Marrow Yard","Orelessta","Fymte"],["Tinker’s Rest","Fymte","Quartos"],["Vesper Gate","Darbelyn","Salba"],["Coldfire Dock","Darbelyn","Jenerdaf"],["Gannet Reach","Jenerdaf","Xynbote"],["Hollow Spur","Xynbote","Salba"],["Nightjar","Luyre","Undertath"],["Sable Crossing","Pejerua","Elyndenter"]];
F.push(...OUT.map(([n,a,b],i)=>{const A=P.find(o=>o.n===a),B=P.find(o=>o.n===b),t=.4+((i*.37)%1)*.2;
return{n,type:"Outpost",col:"#ffc857",links:[A,B],desc:"A small waystation on the lane between "+a+" and "+b+". Fuel, repairs, and rumours.",x:r1(A.x+(B.x-A.x)*t+(i%3-1)*9),y:r1(A.y+(B.y-A.y)*t+((i*5)%7-3)*3),z:r1(A.z+(B.z-A.z)*t+((i*7)%5-2)*6)}}));
const solBelt=Array.from({length:160},()=>{const a=Math.random()*6.283,r=(28+gs()*4)*K;return[S0.x+r*Math.cos(a),S0.y+gs()*4,S0.z+r*Math.sin(a),Math.random()]});
const BC=F[0].c,belt=[];
for(let i=0;i<800;i++){const t=Math.random()*6.283,r=(95+gs()*22)*SC,h=gs()*9*SC,x=Math.cos(t)*r,z=Math.sin(t)*r,ct=Math.cos(.35),st=Math.sin(.35);belt.push([BC.x+x,BC.y+h*ct-z*st,BC.z+h*st+z*ct,Math.random()])}
F[0].x=belt[0][0];F[0].y=belt[0][1];F[0].z=belt[0][2];
{const t=0,r=95*SC;F[0].x=BC.x+r;F[0].y=BC.y;F[0].z=BC.z}
const blobs=(c,R,n,cols)=>Array.from({length:n},()=>({x:c.x+gs()*R*1.6,y:c.y+gs()*R*1.1,z:c.z+gs()*R*1.6,s:R*(.35+Math.random()*.4),a:.1+Math.random()*.2,k:Math.floor(Math.random()*cols),ph:Math.random()*6.28}));
const nebB=blobs(F[1],90*SC,150,2),ionB=blobs(F[9],45*SC,60,1);
function spr(r,g_,b){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,`rgba(${r},${g_},${b},.6)`);gr.addColorStop(1,`rgba(${r},${g_},${b},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64);return c}
const nebS=[spr(255,70,140),spr(130,80,255)],ionS=[spr(70,150,255)];
const cv=document.getElementById('c'),g=cv.getContext('2d');
let W,H,dpr;
function rs(){dpr=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',rs);rs();
let LA=1,dest=null,routePts=[],routeHits=[],vy=0,vp=0,keys={},yaw=.6,pitch=.35,zoom=1,tgt={x:20,y:-10,z:0},goal={x:20,y:-10,z:0},sel=null,drag=null,moved=0,auto=true;
const stars=[];for(let i=0;i<900;i++){const u=Math.random()*2-1,t=Math.random()*6.283,r=Math.sqrt(1-u*u);stars.push([r*Math.cos(t)*40000,u*40000,r*Math.sin(t)*40000,Math.random()])}
const unit=()=>zoom*Math.min(W,H)/360;
function proj(x,y,z){x-=tgt.x;y-=tgt.y;z-=tgt.z;
const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
let X=x*cy-z*sy,Z=x*sy+z*cy,Y=y*cp-Z*sp;Z=y*sp+Z*cp;
const d=Math.max(500,700/zoom),f=d/(d+Z)*unit();
return{x:W/2+X*f,y:H/2-Y*f,z:Z,f,ok:d+Z>20}}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
function line(a,b,col,w){const p=proj(a[0],a[1],a[2]),q=proj(b[0],b[1],b[2]);if(!p.ok||!q.ok)return;g.strokeStyle=col;g.lineWidth=w||1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}
function circ(c,r,col,n){g.strokeStyle=col;g.beginPath();let pen=0;for(let a=0;a<=(n||64);a++){const t=a/(n||64)*6.283,p=proj(c.x+Math.cos(t)*r,c.y,c.z+Math.sin(t)*r);if(!p.ok){pen=0;continue}pen?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);pen=1}g.stroke()}
function circP(r,ax,col,n){g.strokeStyle=col;g.beginPath();let pen=0;for(let a=0;a<=n;a++){const t=a/n*6.283,u=Math.cos(t)*r,v=Math.sin(t)*r,p=ax?proj(u,v,0):proj(0,v,u);if(!p.ok){pen=0;continue}pen?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);pen=1}g.stroke()}
function label(o,p,col,on,r){if(on||LA>0){g.globalAlpha=on?1:LA;g.fillStyle=on?'#ffc857':col;g.fillText(o.n.toUpperCase(),p.x+r+4,p.y+4);g.globalAlpha=1}if(on){g.strokeStyle='#ffc857';g.lineWidth=1;g.strokeRect(p.x-r-3,p.y-r-3,2*r+6,2*r+6)}o._s=p}
function blobDraw(arr,S_,t){g.globalCompositeOperation='lighter';for(const b of arr){const p=proj(b.x,b.y,b.z);if(!p.ok)continue;const s=Math.min(500,b.s*p.f*unit()*0+b.s*p.f*2);g.globalAlpha=b.a*(.75+.25*Math.sin(t*1.5+b.ph));g.drawImage(S_[b.k],p.x-s/2,p.y-s/2,s,s)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
const comet=F[4],pulsar=F[3];
function draw(){
const t=performance.now()/1000;
LA=Math.max(0,Math.min(1,(zoom-.12)/.18));
if(auto&&!drag)yaw+=.0012;
if(drag){vy*=.6;vp*=.6}else{yaw+=vy;pitch+=vp;vy*=.94;vp*=.94;if(Math.abs(vy)<1e-5)vy=0;if(Math.abs(vp)<1e-5)vp=0}
if(drag&&drag.b===2){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),m=3/Math.sqrt(zoom),f=(keys.w?1:0)-(keys.s?1:0),r=(keys.d?1:0)-(keys.a?1:0),u=(keys.e?1:0)-(keys.q?1:0);
if(f||r||u){tgt.x+=(sy*cp*f+cy*r-sy*sp*u)*m;tgt.y+=(sp*f+cp*u)*m;tgt.z+=(cy*cp*f-sy*r-cy*sp*u)*m;goal={x:tgt.x,y:tgt.y,z:tgt.z};auto=false}}
const ct=t*.12;comet.x=300*SC*Math.cos(ct);comet.z=170*SC*Math.sin(ct);comet.y=60*SC*Math.sin(ct*1.3);
if(sel===comet){goal.x=comet.x;goal.y=comet.y;goal.z=comet.z}
for(const k of['x','y','z'])tgt[k]+=(goal[k]-tgt[k])*.08;
for(const o of P)o._s=null;for(const o of F)o._s=null;
g.fillStyle='#02070a';g.fillRect(0,0,W,H);
for(const s of stars){const p=proj(s[0],s[1],s[2]);if(p.ok){g.fillStyle=`rgba(150,255,210,${.15+s[3]*.35})`;g.fillRect(p.x,p.y,1.2,1.2)}}
g.lineWidth=1;
for(let r=60;r<=240;r+=60)circ({x:0,y:0,z:0},r,'rgba(42,138,99,.35)');
for(let r=480;r<=1440;r+=240)circ({x:0,y:0,z:0},r,'rgba(42,138,99,.3)',128);
for(let r=2000;r<=10000;r+=2000)circ({x:0,y:0,z:0},r,'rgba(42,138,99,.22)',256);
for(let i=-10000;i<=10000;i+=2000){line([i,0,-10000],[i,0,10000],'rgba(42,138,99,.08)');line([-10000,0,i],[10000,0,i],'rgba(42,138,99,.08)')}
for(let i=-1440;i<=1440;i+=240){line([i,0,-1440],[i,0,1440],'rgba(42,138,99,.14)');line([-1440,0,i],[1440,0,i],'rgba(42,138,99,.14)')}
g.font='11px "Courier New",monospace';g.fillStyle='rgba(42,138,99,.8)';for(let r=240;r<=1440;r+=(r<480?240:240)){const lp=proj(r,0,0);if(lp.ok)g.fillText(r+' ly',lp.x+4,lp.y-4)}
for(let r=2000;r<=10000;r+=2000){const lp=proj(r,0,0);if(lp.ok)g.fillText(r+' ly',lp.x+4,lp.y-4)}
for(let i=-240;i<=240;i+=60){line([i,0,-240],[i,0,240],'rgba(42,138,99,.2)');line([-240,0,i],[240,0,i],'rgba(42,138,99,.2)')}
g.font='12px "Courier New",monospace';
// space objects
blobDraw(nebB,nebS,t);blobDraw(ionB,ionS,t*4);
for(const b of belt){const p=proj(b[0],b[1],b[2]);if(p.ok){g.fillStyle=`rgba(201,162,122,${.35+b[3]*.5})`;const s=.8+b[3]*1.4;g.fillRect(p.x,p.y,s,s)}}
g.lineWidth=1;g.setLineDash([6,8]);circ({x:0,y:0,z:0},400*SC,'rgba(255,200,87,.35)',160);circP(400*SC,1,'rgba(255,200,87,.16)',160);circP(400*SC,0,'rgba(255,200,87,.16)',160);g.setLineDash([]);{const lp=proj(400*SC*Math.cos(.8),0,400*SC*Math.sin(.8));if(lp.ok){g.fillStyle='rgba(255,200,87,.7)';g.font='11px "Courier New",monospace';g.fillText('HEDGEMONICAL SYSTEM LIMIT',lp.x+6,lp.y-6);g.font='12px "Courier New",monospace'}}for(const r of[6,10,15,20,38,50,62,72,84].map(v=>v*K))circ(S0,r,'rgba(255,240,170,.16)',96);
for(const b of solBelt){const p=proj(b[0],b[1],b[2]);if(p.ok){g.fillStyle=`rgba(201,162,122,${.35+b[3]*.5})`;g.fillRect(p.x,p.y,1.4,1.4)}}
for(const o of F){const p=proj(o.x,o.y,o.z);if(!p.ok)continue;const on=o===sel;let r=6;
switch(o.type){
case 'Black Hole':{const R=16;g.fillStyle='rgba(255,154,60,.7)';for(let a=0;a<120;a++){const th=a/120*6.283,q=proj(o.x+Math.cos(th)*R,o.y+Math.sin(th)*R*.25,o.z+Math.sin(th)*R*.6);g.fillRect(q.x,q.y,1.6,1.6)}
g.fillStyle='#000';g.strokeStyle='#ff9a3c';g.beginPath();g.arc(p.x,p.y,Math.max(4,7*p.f*unit()),0,6.283);g.fill();g.stroke();r=9;break}
case 'Pulsar':{const a=.5+.5*Math.sin(t*6);g.fillStyle=`rgba(127,216,255,${.4+.6*a})`;g.beginPath();g.arc(p.x,p.y,3+3*a,0,6.283);g.fill();
const ax=Math.cos(t*2),az=Math.sin(t*2);line([o.x-ax*35,o.y+10,o.z-az*35],[o.x+ax*35,o.y-10,o.z+az*35],`rgba(127,216,255,${.2+.5*a})`,1.5);break}
case 'Comet':{for(let i=0;i<14;i++){const tt=ct-i*.025,q=proj(300*SC*Math.cos(tt),60*SC*Math.sin(tt*1.3),170*SC*Math.sin(tt));g.fillStyle=`rgba(191,243,255,${.7-i*.05})`;g.beginPath();g.arc(q.x,q.y,Math.max(.5,3-i*.2),0,6.283);g.fill()}
g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,3,0,6.283);g.fill();break}
case 'Wormhole':{for(let i=1;i<=3;i++){g.strokeStyle=`rgba(181,140,255,${.8-i*.2})`;g.beginPath();g.ellipse(p.x,p.y,(4+i*4+2*Math.sin(t*3+i))*Math.max(.6,p.f*unit()),(3+i*3)*Math.max(.6,p.f*unit()),0,0,6.283);g.stroke()}
if(o.n==='Gate Alpha'){const q=F[6];g.setLineDash([4,6]);line([o.x,o.y,o.z],[q.x,q.y,q.z],'rgba(181,140,255,.35)');g.setLineDash([])}r=14;break}
case 'Derelict Station':{g.strokeStyle='#e8fff4';g.strokeRect(p.x-4,p.y-4,8,8);g.beginPath();g.moveTo(p.x-9,p.y);g.lineTo(p.x+9,p.y);g.moveTo(p.x,p.y-9);g.lineTo(p.x,p.y+9);g.stroke();if(Math.sin(t*2)>.7){g.fillStyle='#ff5050';g.fillRect(p.x-1,p.y-1,3,3)}r=9;break}
case 'Rogue Planet':{g.fillStyle='#10181c';g.strokeStyle='#7a8f9a';g.beginPath();g.arc(p.x,p.y,6,0,6.283);g.fill();g.stroke();break}
case 'Ion Storm':{if(Math.random()<.15){const q=proj(o.x+gs()*60,o.y+gs()*40,o.z+gs()*60);g.strokeStyle='#bfe0ff';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}r=8;break}
case 'Star':{const R=Math.max(o.rad*p.f*unit(),o.rad>10?7:4),fl=1+.05*Math.sin(t*3+o.rad),gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,R*5*fl);const pl=o.pal||['rgba(255,255,235,1)',o.col,'rgba(255,190,80,.35)','rgba(255,150,40,0)'];gr.addColorStop(0,pl[0]);gr.addColorStop(.12,pl[1]);gr.addColorStop(.3,pl[2]);gr.addColorStop(1,pl[3]);g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,R*5*fl,0,6.283);g.fill();r=R;break}
case 'Sol Planet':{const R=Math.max(2.2,o.rad*p.f*unit());
if(o.ruin){g.fillStyle='#14202c';g.beginPath();g.arc(p.x,p.y,R,0,6.283);g.fill();g.strokeStyle=o.col;g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,R,.5,4.2);g.stroke();g.lineWidth=1;
g.strokeStyle=`rgba(255,80,70,${.4+.4*Math.sin(t*3)})`;g.setLineDash([3,4]);g.beginPath();g.arc(p.x,p.y,R*2.6,0,6.283);g.stroke();g.setLineDash([]);
g.fillStyle='rgba(180,170,160,.85)';for(let i=0;i<26;i++){const a=i*2.4+t*.15*(1+i%3*.3),rr=R*(1.5+((i*.37)%1)*2.4);g.fillRect(p.x+Math.cos(a)*rr,p.y+Math.sin(a)*rr*.6,1.6,1.6)}}
else{g.fillStyle=o.col;g.beginPath();g.arc(p.x,p.y,R,0,6.283);g.fill();if(o.ring){g.strokeStyle='rgba(230,210,160,.8)';g.beginPath();g.ellipse(p.x,p.y,R*2,R*.7,-.3,0,6.283);g.stroke()}}
r=o.ruin?R*2.6:R+2;o._r=r;break}
case 'Ancient Structure':{const hx=5,hy=9,hz=5,ra=t*.25,cr=Math.cos(ra),sr=Math.sin(ra),V=[];
for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1]){const lx=sx*hx,lz=sz*hz;V.push(proj(o.x+lx*cr-lz*sr,o.y+sy*hy,o.z+lx*sr+lz*cr))}
if(V.every(v=>v.ok)){const FC=[[[0,1,3,2],120],[[4,5,7,6],150],[[0,1,5,4],90],[[2,3,7,6],175],[[0,2,6,4],110],[[1,3,7,5],140]].map(([ix,c])=>({ix,c,z:ix.reduce((a,i)=>a+V[i].z,0)})).sort((a,b)=>b.z-a.z);
g.lineWidth=1;g.strokeStyle='#d5dde2';for(const f of FC){g.fillStyle=`rgb(${f.c},${f.c+4},${f.c+8})`;g.beginPath();f.ix.forEach((i,k)=>k?g.lineTo(V[i].x,V[i].y):g.moveTo(V[i].x,V[i].y));g.closePath();g.fill();g.stroke()}}
r=Math.max(10,hy*p.f*unit());o._r=r;break}
case 'Outpost':{for(const A of o.links)line([A.x,A.y,A.z],[o.x,o.y,o.z],'rgba(255,200,87,.2)');const s_=Math.max(3,2.2*p.f*unit());g.fillStyle=`rgba(255,200,87,${.7+.3*Math.sin(t*2+o.x)})`;g.beginPath();g.moveTo(p.x,p.y-s_);g.lineTo(p.x+s_,p.y);g.lineTo(p.x,p.y+s_);g.lineTo(p.x-s_,p.y);g.closePath();g.fill();r=s_+3;o._r=r+4;break}
case 'Nebula':r=8;break;
case 'Asteroid Belt':{g.strokeStyle=o.col;g.setLineDash([2,3]);g.beginPath();g.arc(p.x,p.y,5,0,6.283);g.stroke();g.setLineDash([]);r=7;break}
}
if((o.type==='Sol Planet'&&zoom<.7||o.type==='Outpost'&&zoom<.9)&&!on&&!o.key){o._s=p;continue}
label(o,p,o.ruin?'#ff6a5a':o.col,on,r)}
// planets
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=dist(P[i],P[j]);if(d<30)line([P[i].x,P[i].y,P[i].z],[P[j].x,P[j].y,P[j].z],'rgba(93,255,176,.35)')}
if(sel&&!sel.type)for(const o of P){if(o!==sel)line([sel.x,sel.y,sel.z],[o.x,o.y,o.z],'rgba(255,200,87,.25)')}
if(dest&&sel&&dest!==sel){refreshEta();g.save();g.lineCap='round';g.setLineDash([.1,9]);g.lineDashOffset=-t*14;g.strokeStyle='#ff3b3b';g.lineWidth=3;g.beginPath();let pen=false;for(const pt of routePts){const w=proj(pt[0],pt[1],pt[2]);if(!w.ok){pen=false;continue}pen?g.lineTo(w.x,w.y):g.moveTo(w.x,w.y);pen=true}g.stroke();g.setLineDash([]);for(const o of routeHits){const hp=proj(o.x,o.y,o.z);if(hp.ok){g.strokeStyle='#ff3b3b';g.lineWidth=1.5;g.beginPath();g.arc(hp.x,hp.y,10,0,6.283);g.stroke()}}const dp=proj(dest.x,dest.y,dest.z);if(dp.ok){g.strokeStyle='#ff3b3b';g.lineWidth=1.5;g.beginPath();g.arc(dp.x,dp.y,13+2*Math.sin(t*4),0,6.283);g.stroke()}g.restore()}
const pts=P.map(o=>({o,p:proj(o.x,o.y,o.z),b:proj(o.x,0,o.z)})).filter(e=>e.p.ok).sort((a,b)=>b.p.z-a.p.z);
for(const{o,p,b}of pts){
g.strokeStyle='rgba(93,255,176,.2)';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(b.x,b.y);g.stroke();
const on=o===sel,r=(on?6:4)*Math.min(1.6,Math.max(.6,p.f*unit()));
const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r*3);gr.addColorStop(0,on?'rgba(255,200,87,.9)':'rgba(93,255,176,.8)');gr.addColorStop(1,'rgba(0,0,0,0)');
g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,r*3,0,6.283);g.fill();
g.fillStyle=on?'#ffc857':'#e8fff4';g.beginPath();g.arc(p.x,p.y,r*.6,0,6.283);g.fill();
if(on){g.strokeStyle='#ffc857';g.strokeRect(p.x-r*1.8,p.y-r*1.8,r*3.6,r*3.6)}
if(on||LA>0){g.globalAlpha=on?1:LA;g.fillStyle=on?'#ffc857':'#5dffb0';g.fillText(o.n.toUpperCase(),p.x+r*2+2,p.y+4);g.globalAlpha=1}
o._s=p}
requestAnimationFrame(draw)}
draw();
// UI
const list=document.getElementById('list'),info=document.getElementById('info'),q=document.getElementById('q');
function renderList(){const f=q.value.toLowerCase();list.innerHTML='';
const add=(o,tag)=>{if(!o.n.toLowerCase().includes(f)&&!(o.type||'').toLowerCase().includes(f))return;const d=document.createElement('div');d.className=o===sel?'on':'';d.innerHTML=`<span>${o.n}</span><small>${tag}</small>`;d.onclick=()=>select(o);list.appendChild(d)};
const h=t=>{const d=document.createElement('div');d.className='h';d.textContent=t;list.appendChild(d)};
h('PLANETS');P.forEach((o,i)=>add(o,String(i+1).padStart(2,'0')));h('OBJECTS');F.filter(o=>!o.sol&&o.type!=='Outpost').forEach(o=>add(o,o.out?'OUTSIDE LIMIT':o.type.toUpperCase()));h('OUTPOSTS');F.filter(o=>o.type==='Outpost').forEach(o=>add(o,''));h('SOL SYSTEM');F.filter(o=>o.sol).forEach(o=>add(o,o.ruin?'DESTROYED':o.type==='Sol Planet'?'':o.type.toUpperCase()))}
function select(o){sel=o;const c=o.c||o;goal={x:c.x,y:c.y,z:c.z};auto=false;renderList();
const near=P.filter(p=>p!==o).map(p=>[p,dist(o,p)]).sort((a,b)=>a[1]-b[1]);
if(o.type){info.innerHTML=`<b>OBJECT: ${o.n.toUpperCase()}</b><br>TYPE: ${o.type}<br>REGION: ${o.sol?'Sol System':Math.hypot(o.x,o.y,o.z)>400*SC?'Outside the Hedgemonical System Limit':'Hedgemonical System'}<br><br>${o.desc}<br><br>NEAREST PLANETS:<br>`+near.slice(0,3).map(([p,d])=>`${p.n} — ${d.toFixed(1)} ly`).join('<br>')}
else info.innerHTML=`<b>TARGET: ${o.n.toUpperCase()}</b><br>POS ${o.x}, ${o.y}, ${o.z}<br>REGION: Hedgemonical System<br><br>NEAREST:<br>`+near.slice(0,5).map(([p,d])=>`${p.n} — ${d.toFixed(1)} ly`).join('<br>')+`<br><br>FARTHEST:<br>${near[near.length-1][0].n} — ${near[near.length-1][1].toFixed(1)} ly`+(LORE[o.n]?'<br><br><b>'+LORE[o.n]+'</b>':'')}
q.oninput=renderList;renderList();
const nav=document.getElementById('nav'),nFrom=document.getElementById('nFrom'),nTo=document.getElementById('nTo'),nMsg=document.getElementById('nMsg'),nEta=document.getElementById('nEta'),nDist=document.getElementById('nDist'),nPath=document.getElementById('nPath'),nHits=document.getElementById('nHits'),SPEED=1,ALL=[...P,...F];
document.getElementById('names').innerHTML=ALL.map(o=>`<option value="${o.n}">${o.type||'Planet'}</option>`).join('');
// ---- Destination log (Ascendant Cartographic Standard)
const ACS={S:['Sovereign','Full Hegemony member world. Citizens have rights.'],P:['Protectorate','Under Hegemony governance. Limited rights. Resource-contributing.'],F:['Frontier','Unclaimed or newly contacted. Under observation.'],D:['Desolate','No significant population. Catalogued for potential use.'],R:['Restricted','Access requires Vanguard clearance. Reason not publicly stated.'],X:['Expunged','Officially does not exist. Removed from public star charts.']};
const POPT=['Uninhabited','Fewer than 10,000','10,000 \u2013 999,999','1M \u2013 99M','100M \u2013 9.9B','10B \u2013 999B','Uncounted / Suppressed data'];
const SPC={HUM:'Human',MIX:'Multiple species, none dominant',NON:'No sapient species present',UNK:'Unknown (survey incomplete or classified)',ELD:'Eldritch presence detected'};
const spName=c=>c.startsWith('NAT-')?'Native species, unnamed (discovery #'+c.slice(4)+')':(SPC[c]||c);
// per planet, in alphabetical order (Arcker = row 1): [status, population index, species, note, true classification]
const PLN=[
['S',5,null,'The homeworld. Hegemony seat of power.'],
['S',4,null,'Secondary core world. Wealthy, loyal.'],
['S',3,null,'Tertiary core world. Military academy planet.'],
['P',4,'HUM','Major resource contributor. HUM population. Restless.'],
['P',3,'NAT-1','NAT-1 dominant species. \u201cCooperative.\u201d'],
['P',3,'MIX','MIX population. Trade hub. Useful as cover.'],
['P',2,'NAT-2','NAT-2. Stripped of most leadership.'],
['P',2,'HUM','HUM diaspora population. Technically volunteers.'],
['F',1,'NAT-3','Recently contacted. NAT-3. Conclave very interested.'],
['F',0,'NON','Surveyed. Flagged for future use.'],
['F',1,'UNK','UNK. Survey teams keep going silent.'],
['D',0,'NON','Rich in raw materials. Extraction imminent.'],
['D',0,'NON','Formerly inhabited. \u201cNatural disaster.\u201d'],
['D',0,'NON','Extreme environment. Occasional research outpost.'],
['R',6,null,'Act 2 planet. No public data.','LAB-?'],
['R',2,null,'Prison network hub. The ancient facility is here.'],
['R',1,null,'Unknown. Vanguard patrols heavy.'],
['R',0,null,'\u201cEnvironmental hazard.\u201d'],
['R',3,null,'Officially quarantined for 30 years.'],
['D',0,'NON','Former Frontier world. Something went wrong.'],
['D',0,'NON','Debris field. Was a planet.'],
['X',6,null,'Earth. Not on any public chart.'],
['X',1,null,'Remnant population. No one is supposed to know they survived.'],
['X',0,'NON','Former CON site. Closed.','CON-\u2205'],
['X',2,null,'The Hegemony\u2019s largest secret. Even most Marshals don\u2019t have clearance.'],
['R',null,'ELD','No population index filed. Conclave records only.']];
const logEl=document.getElementById('log');let pv=true,logKey='',logAct=null;
const lrow=(k,v,c)=>`<div class="r"><span>${k}</span><span${c?' class="'+c+'"':''}>${v}</span></div>`;
function buildLog(o){
const head=`<h2>DESTINATION LOG <button id="logMode" title="Switch between player view and DM view">${pv?'PLAYER VIEW':'DM VIEW'}</button></h2>`+lrow('DESTINATION',o.n.toUpperCase());
const i=P.indexOf(o);
if(i>=0){const[st,pop,spc,note,tc]=PLN[i];let h=head;
if(pv){
if(st==='X')h+='<div class="note red">NO PUBLIC RECORD.</div>';
else if(st==='R')h+=lrow('STATUS','R \u2014 Restricted')+'<div class="note">Access requires Vanguard authorization. No further data available.</div>';
else{h+=lrow('STATUS',st+' \u2014 '+ACS[st][0])+lrow('POPULATION',pop+' \u00b7 '+POPT[pop]);if(spc)h+=lrow('SPECIES',spc+' \u00b7 '+spName(spc));h+='<div class="note">'+ACS[st][1]+'</div>'}
}else{
h+=lrow('PUBLIC',st+' \u2014 '+ACS[st][0])+lrow('POPULATION',pop==null?'No index filed':pop+' \u00b7 '+POPT[pop]);
if(spc)h+=lrow('SPECIES',spc+' \u00b7 '+spName(spc));
h+=lrow('ACS ENTRY',st+'-'+(pop==null?'\u2014':pop)+' / '+(spc||'\u2014')+' \u2014 '+(tc||'???-?'),tc?'':'red');
h+='<div class="note">'+note+'</div><div class="mut">Internal (true) classification is only filled in where known. Edit PLN in the page data to add more.</div>'}
return h}
const rg=o.sol?'Sol System':(o.out||Math.hypot(o.x,o.y,o.z)>400*SC)?'Outside the Hedgemonical System Limit':'Hedgemonical System';
let h=head+lrow('TYPE',o.type==='Sol Planet'?'Planet (Sol)':o.type)+lrow('REGION',rg);
if(o.ruin&&!pv)h+=lrow('PUBLIC','X \u2014 Expunged','red');
return h+'<div class="note">'+o.desc+'</div><div class="mut">Not part of the 26 ACS-classified planets.</div>'}
function syncLog(a){logAct=a;const key=a?a.n+'|'+pv:'';if(key===logKey)return;logKey=key;if(!a){logEl.hidden=true;return}logEl.hidden=false;logEl.innerHTML=buildLog(a)}
logEl.addEventListener('click',e=>{if(e.target.id==='logMode'){pv=!pv;logKey='';syncLog(logAct)}});
function fmt(h){let m=Math.round(h*60);const y=Math.floor(m/525600);m-=y*525600;const d=Math.floor(m/1440);m-=d*1440;const hh=Math.floor(m/60);m-=hh*60;return y?y+'y '+d+'d '+hh+'h':(d?d+'d ':'')+hh+'h '+m+'m'}
const PHI=(1+Math.sqrt(5))/2,HIT=22;
// Golden (Fibonacci) spiral lying flat on the map plane (the grid): pole at the start, radius grows by PHI every quarter turn,
// ends exactly on the destination. Height eases from the start's to the destination's. Handedness and turn count are chosen
// so the spiral cuts through as many bodies as possible on the way.
function spiralVariant(a,b,sg,turns){
const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,D=Math.hypot(dx,dz),th0=Math.atan2(dz,dx),N=240,T=turns*2*Math.PI,pts=[];let len=0;
for(let i=0;i<=N;i++){const th=-T*(1-i/N),k=D>1?Math.pow(PHI,2*th/Math.PI):i/N,r=D*k,ang=th0+sg*th;
let p=D>1?[a.x+r*Math.cos(ang),a.y+dy*k,a.z+r*Math.sin(ang)]:[a.x,a.y+dy*i/N,a.z];
if(i===0)p=[a.x,a.y,a.z];
if(i){const q0=pts[i-1];len+=Math.hypot(p[0]-q0[0],p[1]-q0[1],p[2]-q0[2])}pts.push(p)}
return{pts,len}}
function hitsOf(pts,skip){const res=[];for(const o of ALL){if(skip.includes(o))continue;let bi=-1,bd=HIT;for(let i=0;i<pts.length;i++){const p=pts[i],d=Math.hypot(p[0]-o.x,p[1]-o.y,p[2]-o.z);if(d<bd){bd=d;bi=i}}if(bi>=0)res.push([o,bi])}return res.sort((x,y)=>x[1]-y[1]).map(r=>r[0])}
let routeKey='',routeCache=null;
function spiralPath(a,b){const key=[a.n,b.n,a.x|0,a.y|0,a.z|0,b.x|0,b.y|0,b.z|0].join();if(key===routeKey)return routeCache;
let best=null;for(const turns of[2,1.5,2.5,3])for(const sg of[1,-1]){const v=spiralVariant(a,b,sg,turns),h=hitsOf(v.pts,[a,b]);if(!best||h.length>best.hits.length){v.hits=h;best=v}}
routeKey=key;routeCache=best;return best}
function refreshEta(){syncLog(dest&&dest!==sel?dest:null);if(!dest||!sel||dest===sel){routePts=[];routeHits=[];nEta.textContent='—';nDist.textContent='—';nPath.textContent='—';nHits.textContent='—';return}
const d=dist(sel,dest),sp=spiralPath(sel,dest);routePts=sp.pts;routeHits=sp.hits;nDist.textContent=d.toFixed(1)+' ly';nPath.textContent=sp.len.toFixed(1)+' ly';nEta.textContent=fmt(sp.len/SPEED);nHits.textContent=sp.hits.length?sp.hits.map(o=>o.n).join(', '):'nothing in range'}
function updateRoute(){const v=nTo.value.trim().toLowerCase();nMsg.textContent='';dest=ALL.find(o=>o.n.toLowerCase()===v)||null;
if(!dest&&v){const m=ALL.filter(o=>o.n.toLowerCase().startsWith(v));if(m.length===1)dest=m[0]}
if(dest&&dest===sel){nMsg.textContent='Destination is the start location.';dest=null}
else if(dest)nMsg.textContent=(sel?'Fibonacci spiral path plotted to '+dest.n+'.':'Choose a starting location first.');
else if(v)nMsg.textContent='No planet or object with that name.';
refreshEta()}
function clearNav(){sel=null;dest=null;nFrom.value='';nTo.value='';nMsg.textContent='';refreshEta();info.innerHTML='Left-click a planet or object to lock navigation target.<br><br><b>LOG:</b> Earth is destroyed. All survivors were transferred to Arcker.';renderList()}
nTo.addEventListener('input',updateRoute);
nFrom.addEventListener('input',()=>{const v=nFrom.value.trim().toLowerCase();let m=ALL.find(o=>o.n.toLowerCase()===v)||null;
if(!m&&v){const c=ALL.filter(o=>o.n.toLowerCase().startsWith(v));if(c.length===1)m=c[0]}
if(m&&m!==sel){_sel(m);updateRoute()}
else{updateRoute();if(!m&&v)nMsg.textContent='No planet or object with that name.'}});
document.getElementById('nClose').onclick=()=>{nTo.value='';dest=null;nMsg.textContent='';refreshEta()};
const _sel=select;select=function(o){_sel(o);if(document.activeElement!==nFrom)nFrom.value=o.n;updateRoute()};
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(document.activeElement.tagName!=='INPUT')keys[e.key.toLowerCase()]=true});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{keys={}});
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,b:e.button===2?2:(e.pointerType==='touch'?3:0)};moved=0;vy=vp=0;cv.setPointerCapture(e.pointerId);cv.style.cursor=drag.b===2?'move':'grabbing'});
cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);
if(drag.b===0){auto=false;const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),u=unit();
const mv=[-dx/u*cy+dy/u*(-sy*sp),dy/u*cp,dx/u*sy+dy/u*(-cy*sp)];
tgt.x+=mv[0];tgt.y+=mv[1];tgt.z+=mv[2];goal={x:tgt.x,y:tgt.y,z:tgt.z}}
else{auto=false;const fl=Math.cos(pitch)<0?-1:1;vy=dx*.006*fl;vp=dy*.006;yaw+=vy;pitch+=vp}
drag.x=e.clientX;drag.y=e.clientY});
cv.addEventListener('pointerup',e=>{cv.style.cursor='crosshair';if(drag&&drag.b!==2&&moved<5){const r=cv.getBoundingClientRect();let best=null,bd=24;for(const o of [...P,...F]){if(!o._s)continue;const d=Math.max(0,Math.hypot(o._s.x-(e.clientX-r.left),o._s.y-(e.clientY-r.top))-(o._r||0));if(d<bd){bd=d;best=o}}if(best)select(best);else clearNav()}drag=null});
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.008,Math.min(14,zoom*(e.deltaY<0?1.1:.9)))},{passive:false});
