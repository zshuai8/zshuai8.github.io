// Each miniature is a small, reversible thought experiment. Coordinates share a
// footprint so the globe can lay out and hit-test scenes before painting them.
export function paintInstrument(g,id,mode,time,p) {
  const {ink,line,face,side,accent,warm,base}=p, tau=Math.PI*2;
  const ease=x=>x*x*(3-2*x), clamp=x=>Math.max(0,Math.min(1,x));
  const progress=ease(clamp((time-.10)/.69)), pulse=Math.sin(Math.PI*time);
  const fade=(a,b,t)=>a+(b-a)*t;
  function path(points,fill,stroke=line,width=1.3) {
    g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    if(fill){g.closePath();g.fillStyle=fill;g.fill();}
    if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke();}
  }
  function dot(x,y,r,color,border=null) {
    g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=color;g.fill();
    if(border){g.lineWidth=1.3;g.strokeStyle=border;g.stroke();}
  }
  function text(x,y,str,size=8,color=ink) {
    g.font="bold "+size+"px ui-monospace, monospace";g.textAlign="center";g.textBaseline="middle";g.fillStyle=color;g.fillText(str,x,y);
  }
  function panel(x,y,w,h,fill=face){
    path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill);
  }
  function slab(x,y,w,d,h,color=face) {
    const ax=x+w,ay=y-w*.23,bx=x+d,by=y+d*.40;
    path([[x,y-h],[ax,ay-h],[ax+d,ay+d*.40-h],[bx,by-h]],color);
    path([[bx,by-h],[ax+d,ay+d*.40-h],[ax+d,ay+d*.40],[bx,by]],side);
    path([[x,y-h],[bx,by-h],[bx,by],[x,y]],base);
  }
  function cursor(points,t,color=warm) {
    const k=Math.min(points.length-1.0001,t*(points.length-1)),i=Math.floor(k);
    dot(fade(points[i][0],points[i+1][0],k-i),fade(points[i][1],points[i+1][1],k-i),3.25,color,ink);
  }
  function check(x,y,yes) {
    if(yes)path([[x-3,y],[x-1,y+2],[x+4,y-4]],null,accent,2.1);
    else {path([[x-3,y-3],[x+3,y+3]],null,warm,2);path([[x-3,y+3],[x+3,y-3]],null,warm,2);}
  }

  g.save();g.lineJoin="round";g.lineCap="round";
  slab(-34,-4,43,24,4,base);
  switch(id){
    case "recall": {
      // A two-pocket ticket file. The matching dated notice lifts out.
      for(let i=0;i<2;i++){
        const x=-27+i*25, y=-28-i*4-(i===mode?13*(.4+.6*pulse):0);
        panel(x+2,y-2,19,24,side);panel(x,y,19,24,i===mode?face:base);
        path([[x+3,y+5],[x+15,y+5]],null,i===mode?accent:line,2);
        text(x+9,y+13,i?"P5":"P2",9);
      }
      path([[-28,-14],[20,-19],[20,-7],[-28,-2]],side);
      path([[-9,-11],[2,-12]],null,face,2.5);break;
    }
    case "compose": {
      const wells=[[-24,-13],[0,-25],[24,-14]];
      path(wells.slice(0,2),null,accent,3);
      if(!mode)path(wells.slice(1),null,accent,3);
      else {g.setLineDash([2,4]);path(wells.slice(1),null,line);g.setLineDash([]);}
      for(let i=0;i<3;i++){const [x,y]=wells[i];dot(x,y,7,i===2&&mode?base:face,line);text(x,y,String.fromCharCode(65+i));}
      cursor(mode?wells.slice(0,2):wells,progress);break;
    }
    case "edit": {
      path([[-18,-5],[-18,-41]],null,line,3);
      const sign=(x,y,right,fill,label)=>{
        const f=right?1:-1;
        path([[x,y],[x+f*19,y],[x+f*25,y+5],[x+f*19,y+10],[x,y+10]],fill);
        text(x+f*11,y+5,label,8);
      };
      sign(-16,-39,true,mode?base:face,"A");
      if(mode)path([[-13,-31],[3,-37]],null,warm,2.1);
      sign(-16,-25,true,mode?face:base,"B");
      const lift=mode?progress:1-pulse;
      panel(11,-16-lift*9,13,13,face);path([[12,-12-lift*9],[23,-12-lift*9]],null,warm,2);
      text(17,-6-lift*9,mode?"*":"1",8);break;
    }
    case "explore": {
      const s=[-26,-8],goal=[25,-27],road=[s,[-21,-30],[-4,-36],[10,-17],goal], shortcut=[s,[1,-18],goal];
      path(road,null,mode?line:accent,2.4);
      g.setLineDash(mode?[]:[2,4]);path(shortcut,null,mode?accent:line,2.3);g.setLineDash([]);
      path([[25,-27],[25,-43]],null,line,1.6);path([[25,-43],[35,-41],[25,-36]],warm);
      dot(...s,3,face,line);cursor(mode?shortcut:road,progress);break;
    }
    case "credit": {
      const keys=[[-25,-15],[-2,-22],[23,-29]];
      path(keys,null,line,2);keys.forEach(([x,y],i)=>{
        const lit=i===(mode?1:2);
        dot(x,y,lit?8+1.3*pulse:6,lit?face:base,line);
        if(i===1){dot(x-2,y,2.1,accent);path([[x,y],[x+4,y],[x+4,y+2]],null,accent,1.5);}
        else if(i===2)text(x,y,"+",10);
      });
      if(mode)cursor(keys.slice(1).reverse(),progress);else cursor(keys,progress);
      break;
    }
    case "tools": {
      const a=(mode?1:-1)*(.18+.12*progress), dx=25*Math.cos(a),dy=25*Math.sin(a);
      path([[-9,-7],[0,-27],[9,-7]],side);path([[-dx,-28-dy],[dx,-28+dy]],null,line,2.6);
      [[-dx,-28-dy],[dx,-28+dy]].forEach(([x,y],i)=>{
        path([[x-7,y+10],[x,y],[x+7,y+10]],null,line);
        path([[x-9,y+10],[x+9,y+10],[x+5,y+14],[x-5,y+14]],face);
        for(let j=0;j<(i?(mode?3:1):2);j++)path([[x-3,y+8-j*2.2],[x+3,y+8-j*2.2]],null,i?warm:accent,1.8);
      });dot(0,-28,2.6,accent,line);break;
    }
    case "probe": {
      panel(-27,-44,54,36,face);
      path([[-23,-39],[-23,-13],[22,-13]],null,line);
      const up=[[-22,-15],[-13,-18],[-4,-22],[4,-26],[13,-32],[22,-39]];
      const flat=[...up.slice(0,3),[4,-25],[13,-26],[22,-26]];
      path(up,null,accent,2);path(flat,null,warm,2);
      const i=mode?4:1, x=up[i][0]+progress*(up[i+1][0]-up[i][0]);
      g.setLineDash([1,2]);path([[x,-39],[x,-13]],null,line);g.setLineDash([]);
      for(const [points,col] of [[up,accent],[flat,warm]])dot(x,fade(points[i][1],points[i+1][1],progress),2.5,col,line);
      break;
    }
    case "isolate": {
      panel(-24,-40,48,31,face);
      [-13,0].forEach((x,i)=>{
        path([[x,-33],[x,-14]],null,line,2);
        const y=i&&mode?-27:-17-12*progress;
        panel(x-4,y-2,8,4,i?warm:accent);
      });
      path([[9,-15],[9,-34]],null,line);
      path([[13,-15],[13,-18-11*progress]],null,accent,5);
      break;
    }
    case "revise": {
      const x=-22+22*progress;
      panel(-1,-37,24,26,base);panel(2,-39,24,26,face);
      path([[5,-33],[21,-33],[21,-30]],null,line);
      panel(x-7,-30,14,18,face);path([[x-4,-26],[x+3,-26]],null,line);text(x,-20,"2",7);
      check(16,-21,Boolean(mode));
      path([[-22,-11],[-8,-11]],null,accent,2);check(-16,-16,true);break;
    }
  }
  g.restore();
}
