import { paintInstrument } from "./atlas-instruments.mjs";
import { Vector3 } from "./three/vector3.mjs";
import { landMask } from "./atlas-land.mjs";

const rad = Math.PI / 180, tau = 2 * Math.PI;
const xAxis = new Vector3(1, 0, 0), zAxis = new Vector3(0, 0, 1);
const tracks = {
  knowledge: { radius: 1.18, tilt: -20, roll: 18 },
  policy: { radius: 1.28, tilt: 13, roll: -20 },
  inquiry: { radius: 1.35, tilt: -12, roll: 48 },
};
const sphere = (lon, lat) => new Vector3(Math.sin(lon)*Math.cos(lat), Math.sin(lat), Math.cos(lon)*Math.cos(lat));
function onOrbit(track, phase) {
  const {radius, tilt, roll} = tracks[track];
  return sphere(phase, 0).applyAxisAngle(xAxis, tilt*rad).applyAxisAngle(zAxis, roll*rad).multiplyScalar(radius);
}
const wrap = t => Math.atan2(Math.sin(t), Math.cos(t));
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function initialize(atlas) {
  const canvas = atlas.querySelector("canvas"), ctx = canvas.getContext("2d");
  if (!ctx) return;
  const cards = [...atlas.querySelectorAll(".atlas-entry")];
  const nodes = cards.map(card => ({ card, id:card.dataset.id, mode:0, key:card.dataset.track, label:card.dataset.marker,
    point:onOrbit(card.dataset.track, Number(card.dataset.phase)*rad) }));
  const pager = atlas.querySelector(".atlas-pager"), count = pager.querySelector("[data-atlas-count]");
  const menu=atlas.querySelector(".atlas-menu"), announcer=atlas.querySelector(".atlas-announcer");
  const rings = Object.keys(tracks).map(key => ({key, points:Array.from({length:145}, (_,i) => onOrbit(key, i*tau/144))}));
  // Earth turns inside the topic orbits; markers are not geographic pins.
  const earth = (lon,lat) => sphere(lon+45*rad,lat).applyAxisAngle(xAxis, 14*rad);
  const mask = atob(landMask), dots = [], mesh = [];
  for (let i=0; i<mask.length*8; i++) {
    if (mask.charCodeAt(i>>3) & (1<<(i&7))) dots.push(earth(i*Math.PI*(3-Math.sqrt(5)), Math.asin(1-2*(i+.5)/(mask.length*8))));
  }
  for (let lat=-60;lat<=60;lat+=30) mesh.push(Array.from({length:97}, (_,i)=>earth(i*tau/96,lat*rad)));
  for (let lon=0;lon<360;lon+=30) mesh.push(Array.from({length:65}, (_,i)=>earth(lon*rad,(i/64-.5)*Math.PI)));

  const east=new Vector3(), north=new Vector3(), front=new Vector3();
  let w=0,h=0,cx=0,cy=0,r=1, palette={}, hits=[], idx=0, visible=true, raf=0, last=0;
  let yaw=0,pitch=.12,target=null, sceneTime=0, hold=4, idle=true, drag=null;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const animate=()=>!motion.matches && document.documentElement.dataset.motion!=="off";
  function colors() {
    const css=getComputedStyle(atlas), dark=document.documentElement.dataset.theme==="dark";
    palette={ink:css.getPropertyValue("--ink").trim(), page:css.getPropertyValue("--page").trim(),
      face:dark?"#233c42":"#fffdf1", side:dark?"#53776e":"#bdcfc3", base:dark?"#3a5258":"#dce6dd",
      line:dark?"#bdd5ca":"#354e50", warm:dark?"#ffba79":"#dc8350", sea:dark?"#1c302f":"#eaf3ef", land:dark?"#9ac8b1":"#447f70", grid:dark?"#527268":"#8aafa1",
      ...Object.fromEntries(Object.keys(tracks).map(key=>[key,css.getPropertyValue("--atlas-"+key).trim()]))};
  }
  const project=p=>({x:cx+r*p.dot(east), y:cy-r*p.dot(north), z:p.dot(front)});
  function line(points,color,opacity,show) {
    let pen=false;
    ctx.beginPath(); ctx.strokeStyle=color; ctx.globalAlpha=opacity;
    for(const point of points) {
      const p=project(point);
      if(!show(p)) {pen=false;continue;}
      if(pen) ctx.lineTo(p.x,p.y); else ctx.moveTo(p.x,p.y);
      pen=true;
    }
    ctx.stroke(); ctx.globalAlpha=1;
  }
  function glyph(key,x,y,size) {
    ctx.beginPath();
    if(key==="knowledge") ctx.arc(x,y,size,0,tau);
    else if(key==="policy") ctx.rect(x-size*.85,y-size*.85,size*1.7,size*1.7);
    else {ctx.moveTo(x,y-size*1.2);ctx.lineTo(x+size,y);ctx.lineTo(x,y+size*1.2);ctx.lineTo(x-size,y);ctx.closePath();}
    ctx.fill(); ctx.stroke();
  }
  function draw() {
    const a=yaw, sa=Math.sin(a),ca=Math.cos(a),sp=Math.sin(pitch),cp=Math.cos(pitch);
    east.set(ca,0,-sa); north.set(-sa*sp,cp,-ca*sp); front.set(sa*cp,sp,ca*cp);
    ctx.clearRect(0,0,w,h); ctx.lineWidth=1;
    for(const ring of rings) line(ring.points,palette[ring.key],.34,p=>p.z<0);
    ctx.fillStyle=palette.sea; ctx.beginPath(); ctx.arc(cx,cy,r,0,tau);ctx.fill();
    ctx.strokeStyle=palette.grid;ctx.globalAlpha=.6;ctx.stroke();ctx.globalAlpha=1;
    for(const parallels of mesh) line(parallels,palette.grid,.34,p=>p.z>=0);
    ctx.fillStyle=palette.land;
    const dot=Math.max(.7,r*.0093);
    ctx.beginPath();
    for(const point of dots) {
      const depth=point.dot(front); if(depth<=0) continue;
      const x=cx+r*point.dot(east), y=cy-r*point.dot(north), size=dot*(.58+.42*depth);
      ctx.moveTo(x+size,y);ctx.arc(x,y,size,0,tau);
    }
    ctx.fill();
    for(const ring of rings) line(ring.points,palette[ring.key],ring.key===nodes[idx].key ? .87 : .5,p=>p.z>=0);
    const shown=nodes.map((n,i)=>({...project(n.point),n,i})).filter(p=>p.z>=0 || Math.hypot(p.x-cx,p.y-cy)>r+5)
      .sort((a,b)=>Number(b.i===idx)-Number(a.i===idx)||b.z-a.z);
    hits=[];const placed=[];
    ctx.font="550 12px Onest, Helvetica, sans-serif";ctx.textBaseline="middle";ctx.textAlign="center";
    for(const p of shown) {
      const selected=p.i===idx,col=palette[p.n.key];
      ctx.fillStyle=col;ctx.strokeStyle=palette.page;ctx.lineWidth=1.6;
      glyph(p.n.key,p.x,p.y,selected?4.6:3.7);
      hits.push({i:p.i,x:p.x,y:p.y});
      if(p.z<.08)continue;
      const reveal=clamp((p.z-.08)/.5,0,1);
      const size=clamp(w/465,.78,1.08)*(selected?1.24:.94)*(.65+.35*reveal);
      const tw=ctx.measureText(p.n.label).width+10,bw=Math.max(78*size,tw);
      const px=clamp(p.x,bw/2+3,w-bw/2-3),py=clamp(p.y-5,52*size+3,h-24);
      const area={x:px-bw/2,y:py-52*size,w:bw,h:52*size+23};
      if(placed.some(q=>area.x<q.x+q.w+3&&area.x+area.w+3>q.x&&area.y<q.y+q.h+2&&area.y+area.h+2>q.y))continue;
      placed.push(area);hits[hits.length-1].box=area;
      ctx.save();ctx.globalAlpha=.32+.68*reveal;
      ctx.translate(px,py);ctx.scale(size,size);
      const phase=motion.matches ? .84 : ((sceneTime/3.8+(selected?0:p.i*.19))%1);
      paintInstrument(ctx,p.n.id,p.n.mode,phase,{...palette,accent:col});
      ctx.restore();
      ctx.globalAlpha=.96;ctx.fillStyle=palette.page;ctx.fillRect(px-tw/2,py+7,tw,16);ctx.globalAlpha=1;
      ctx.fillStyle=selected?col:palette.ink;ctx.fillText(p.n.label,px,py+15);
    }

  }
  function frame(now) {
    raf=0; const dt=last?Math.min(.05,(now-last)/1000):0; last=now;
    if(animate()){sceneTime+=dt;hold=Math.max(0,hold-dt);}
    if(target) {
      const t=animate()?1-Math.exp(-7*dt):1;
      yaw+=wrap(target.yaw-yaw)*t; pitch+=(target.pitch-pitch)*t;
      if(Math.abs(wrap(target.yaw-yaw))+Math.abs(target.pitch-pitch)<.004) {yaw=target.yaw;pitch=target.pitch;target=null;}
    } else if(idle && !hold && animate()) yaw=wrap(yaw+dt*.108);
    draw();
    if(animate()) schedule();
  }
  function schedule() {if(!raf && visible && !document.hidden) raf=requestAnimationFrame(frame);}
  function resize() {
    w=canvas.clientWidth;h=canvas.clientHeight;
    const ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
    cx=w/2;cy=h/2;r=Math.max(1,Math.min(w*.335,h*.402));schedule();
  }
  function select(i,instant=false) {
    idx=(i+nodes.length)%nodes.length;
    nodes.forEach((n,k)=>{n.card.hidden=k!==idx;});
    count.textContent=(idx+1)+" / "+nodes.length;
    menu.value=nodes[idx].id;
    sceneTime=0;hold=7;idle=true;
    if(!instant) announcer.textContent=nodes[idx].label+". "+nodes[idx].card.querySelector("h3").textContent;
    const p=nodes[idx].point;
    target={yaw:Math.atan2(p.x,p.z)-.16,pitch:clamp(Math.asin(p.y/p.length())-.17,-.5,.5)};
    if(instant||!animate()){yaw=target.yaw;pitch=target.pitch;target=null;}
    schedule();
  }
  function setMode(i,mode) {
    const n=nodes[i];n.mode=mode;select(i);
    n.card.querySelectorAll("[data-choice]").forEach((b,k)=>b.setAttribute("aria-pressed",String(k===mode)));
    n.card.querySelectorAll("[data-outcome]").forEach((p,k)=>{p.hidden=k!==mode;});
    announcer.textContent=n.card.querySelector('[data-outcome="'+mode+'"]').textContent;
    schedule();
  }
  function hitAt(x,y) {
    const hit=hits.find(p=>Math.hypot(p.x-x,p.y-y)<=12)||hits.find(({box:b})=>b&&x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
    return hit;
  }
  canvas.addEventListener("pointerdown",e=>{
    if(!e.isPrimary||e.button!==0)return;
    idle=false;target=null;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false};canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove",e=>{
    if(!drag){const b=canvas.getBoundingClientRect();canvas.style.cursor=hitAt(e.clientX-b.left,e.clientY-b.top)?"pointer":"grab";return;}
    if(drag.id!==e.pointerId)return;
    canvas.style.cursor="grabbing";
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)>4)drag.moved=true;
    if(drag.moved){yaw=drag.yaw-dx/r;pitch=clamp(drag.pitch+dy/r,-1.15,1.15);schedule();}
  });
  canvas.addEventListener("pointerup",e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const tap=!drag.moved;drag=null;
    canvas.style.cursor="grab";
    if(tap){const box=canvas.getBoundingClientRect(),hit=hitAt(e.clientX-box.left,e.clientY-box.top);if(hit)select(hit.i);}
  });
  canvas.addEventListener("lostpointercapture",()=>{drag=null;});
  canvas.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Enter"].includes(e.key))return;
    e.preventDefault();if(e.key==="Enter")setMode(idx,1-nodes[idx].mode);
    else select(idx+(e.key==="ArrowLeft"?-1:1));
  });
  pager.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>select(idx+Number(b.dataset.step))));
  menu.addEventListener("change",()=>select(nodes.findIndex(n=>n.id===menu.value)));
  nodes.forEach((n,i)=>{
    n.card.querySelector(".atlas-choices").hidden=false;
    n.card.querySelectorAll("[data-choice]").forEach(b=>b.addEventListener("click",()=>setMode(i,Number(b.dataset.choice))));
  });
  function wake(){last=0;colors();schedule();}
  new MutationObserver(wake).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","data-motion"]});
  motion.addEventListener("change",wake);document.addEventListener("visibilitychange",wake);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else{cancelAnimationFrame(raf);raf=0;last=0;}}).observe(atlas);
  atlas.classList.add("is-ready");canvas.hidden=false;pager.hidden=false;menu.hidden=false;
  colors();select(0,true);resize();new ResizeObserver(resize).observe(canvas);
}

document.querySelectorAll("[data-atlas]").forEach(initialize);
