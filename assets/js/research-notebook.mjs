import "./research-atlas.mjs";
import { drawStudy } from "./study-sequences.mjs";

function activateBook(book) {
  const papers = [...book.querySelectorAll("[data-figure-select]")];
  const plates = [...book.querySelectorAll("[data-plate]")];
  function showPaper(key) {
    for (const plate of plates) plate.hidden = plate.dataset.plate !== key;
    for (const button of papers) button.setAttribute("aria-pressed", String(button.dataset.figureSelect === key));
  }
  for (const plate of plates) {
    const frame = plate.querySelector(".plate-image");
    const marker = plate.querySelector(".figure-marker");
    const list = plate.querySelector(".plate-notes");
    const notes = [...list.children], controls = [...plate.querySelectorAll(".plate-focus button")];
    const readout = plate.querySelector(".plate-note");
    function place(el, note) {
      const [left, top, width, height] = note.dataset.box.split(",");
      Object.assign(el.style, { left:left+"%", top:top+"%", width:width+"%", height:height+"%" });
    }
    function select(i) {
      place(marker, notes[i]);
      marker.dataset.n = String(i+1).padStart(2,"0");
      controls.forEach((button,j)=>button.setAttribute("aria-pressed", String(j===i)));
      readout.textContent = notes[i].querySelector("span").textContent;
    }
    notes.forEach((note,i)=>{
      const region = document.createElement("button");
      region.type="button"; region.tabIndex=-1; region.className="plate-region";
      region.title=note.querySelector("strong").textContent; region.setAttribute("aria-label", region.title);
      place(region,note); frame.append(region);
      for (const control of [controls[i],region]) control.addEventListener("click",()=>select(i));
    });
    list.hidden=true; marker.hidden=false; readout.hidden=false; plate.querySelector(".plate-focus").hidden=false;
    select(0);
  }
  papers.forEach(button=>button.addEventListener("click",()=>showPaper(button.dataset.figureSelect)));
  showPaper(papers[0].dataset.figureSelect);
  book.querySelector(".figure-index").hidden=false;
}
document.querySelectorAll("[data-figure-book]").forEach(activateBook);

const root = document.documentElement, reduced = matchMedia("(prefers-reduced-motion: reduce)");
let dark=false, motion=false, raf=0, last=0;
const studies=[...document.querySelectorAll("[data-diagram]")].map(el=>({
  el,ctx:el.getContext("2d"),visible:false,step:0,elapsed:0,paused:false,variant:0
})).filter(o=>o.ctx);
const duration=4.8;
function bindStudy(o) {
  const panel=o.el.closest("[data-study]"), list=panel.querySelector(".study-stages");
  const caption=panel.querySelector(".study-caption"), toggle=panel.querySelector(".study-play");
  const buttons=[...panel.querySelectorAll("[data-stage]")], cases=[...panel.querySelectorAll("[data-case]")];
  const captions=[...list.children].map(li=>[li.querySelector(":scope > span").textContent,li.querySelector("[data-alternate] span")?.textContent]);
  function sync(){
    buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===o.step)));
    cases.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===o.variant)));
    caption.textContent=captions[o.step][o.variant]||captions[o.step][0];
    toggle.disabled=!motion;
    toggle.dataset.paused=String(o.paused||!motion);
    const name=!motion?"Automatic playback is off":o.paused?"Play this sequence":"Pause this sequence";
    toggle.title=name;toggle.setAttribute("aria-label",name);
  }
  buttons.forEach((b,i)=>b.addEventListener("click",()=>{o.paused=true;o.step=i;o.elapsed=duration*.55;sync();wake();}));
  toggle.addEventListener("click",()=>{o.paused=!o.paused;sync();wake();});
  cases.forEach((b,i)=>b.addEventListener("click",()=>{
    o.variant=i;o.paused=true;o.step=o.count-1;o.elapsed=duration;sync();wake();
  }));
  panel.querySelector(".study-parameter").hidden=false;
  list.hidden=true;caption.hidden=false;panel.querySelector(".study-player").hidden=false;
  panel.classList.add("is-ready");o.sync=sync;o.count=captions.length;sync();
}
function wake(){
  if (!raf && !document.hidden) raf=requestAnimationFrame(frame);
}
function frame(now){
  raf=0;
  const dt=last?Math.min((now-last)/1000,.08):0;
  let running=false;
  for(const o of studies){
    if(!o.visible || !o.width || !o.height || !o.el.closest("details").open) continue;
    if(motion&&!o.paused){
      running=true; o.elapsed+=dt;
      if(o.elapsed>=duration){o.elapsed%=duration;o.step=(o.step+1)%o.count;o.sync();}
    }
    drawStudy(o.ctx,o.width,o.height,o.el.dataset.diagram,o.step,o.paused||!motion?1:o.elapsed/duration,dark,o.variant);
  }
  last=running?now:0;if(running)wake();
}
function preferences(){
  dark=root.dataset.theme==="dark";motion=root.dataset.motion!=="off"&&!reduced.matches;
  studies.forEach(o=>o.sync()); wake();
}
const byCanvas = new Map(studies.map(o=>[o.el,o]));
const resize = new ResizeObserver(entries=>{
  for(const {target,contentRect:{width,height}} of entries){
    const o=byCanvas.get(target),dpr=Math.min(devicePixelRatio||1,2);
    o.width=width;o.height=height;target.width=Math.round(width*dpr);target.height=Math.round(height*dpr);
    o.ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  wake();
});
const visibility = new IntersectionObserver(entries=>{
  entries.forEach(e=>{byCanvas.get(e.target).visible=e.isIntersecting;});wake();
});
for(const o of studies){
  bindStudy(o);resize.observe(o.el);visibility.observe(o.el);o.el.closest("details").addEventListener("toggle",wake);
}
preferences();
new MutationObserver(preferences).observe(root,{attributes:true,attributeFilter:["data-theme","data-motion"]});
reduced.addEventListener("change",preferences);
document.addEventListener("visibilitychange",()=>{last=0;wake();});
document.fonts.ready.then(wake);
