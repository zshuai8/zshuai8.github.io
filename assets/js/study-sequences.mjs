// Illustrative experiments, not benchmarks. Each stage keeps the same coordinate frame.
export function drawStudy(ctx, width, height, key, step, progress, dark, variant) {
  const w=300,h=156,k=Math.min(width/w,height/h);
  const ink=dark?"#e5eaf4":"#273248", dim=dark?"#a5afc2":"#5d677b";
  const grid=dark?"#40495c":"#d3d9e4", bg=dark?"#171c24":"#f2f4f8";
  const fill=dark?"#30384a":"#e1e6f0", teal=dark?"#8cddd0":"#247768";
  const accent=(dark?{discovery:"#ffb799",rl:"#a3bcff",rsi:"#d7b7ff"}:
    {discovery:"#b04b29",rl:"#345dcc",rsi:"#8050a8"})[key];
  const t=Math.max(0,Math.min(1,progress*1.55));
  ctx.clearRect(0,0,width,height);ctx.save();
  ctx.translate((width-w*k)/2,(height-h*k)/2);ctx.scale(k,k);
  ctx.lineJoin="round";ctx.lineCap="round";
  function line(points,color=grid,weight=1,dash=[]){
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();ctx.setLineDash([]);
  }
  function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
  function dot(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=color;ctx.fill();}
  function label(x,y,str,color=dim,align="left",size=10){
    ctx.font="500 "+size+"px Geist, monospace";ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(str,x,y);
  }
  function check(x,y,good){
    if(good)line([[x-4,y],[x-1,y+3],[x+5,y-4]],teal,1.9);
    else{line([[x-3,y-3],[x+3,y+3]],accent,1.8);line([[x-3,y+3],[x+3,y-3]],accent,1.8);}
  }
  if(key==="discovery"){
    const x=v=>32+239*v, linear=v=>116-82*v;
    const saturation=v=>v<=.46?linear(v):linear(.46)-7*(1-Math.exp(-5*(v-.46)));
    const probe=variant?.30:.90, limit=step===0?.46:step===1?.46+.54*t:1;
    rect(32,25,239*.46,94,bg);
    for(const y of [42,68,94,120])line([[32,y],[274,y]]);
    label(32,16,"response");label(272,144,"input",dim,"right");
    line([[32,25],[32,120],[274,120]],dim);
    function curve(fn,col,dashes){const pts=[];for(let i=0;i<=66;i++){const v=limit*i/66;pts.push([x(v),fn(v)]);}line(pts,col,1.8,dashes);}
    curve(linear,teal,[]);curve(saturation,accent,[4,3]);
    for(const v of [.07,.17,.29,.41])dot(x(v),linear(v),3.2,ink);
    line([[120,11],[136,11]],teal,1.7);label(140,15,"linear");
    line([[196,11],[212,11]],accent,1.7,[3,2]);label(216,15,"saturating");
    if(step>0){
      const px=x(probe);line([[px,30],[px,120]],dim,1,[2,4]);
      for(const [fn,c] of [[linear,teal],[saturation,accent]])dot(px,fn(probe),2.8,c);
      if(step===2){const y=saturation(probe)-1;dot(px,y,6,ink);dot(px,y,3,bg);}
    }
    label(34,144,step===0?"observed range":variant?"repeat measurement":"new measurement",ink);
  }else if(key==="rl"){
    const cost=variant?.35:.05, start=84, span=192, sx=v=>start+v*span;
    const amount=.80-cost,price=step===0?0:cost*(step===1?t:1);
    label(8,19,"expected reward");label(285,19,step===0?"before cost":("lookup: "+cost.toFixed(2)),accent,"right");
    for(const v of [0,.25,.5,.75,1])line([[sx(v),30],[sx(v),112]]);
    for(const [v,y,name,c] of [[.55,50,"Act now",teal],[.80,84,"Retrieve",accent]]){
      label(8,y+4,name,ink);rect(start,y-6,span,12,bg);
      rect(start,y-6,span*v*(step===0?.45+.55*t:1),12,c);
    }
    if(price){const left=sx(.80-price),right=sx(.80);rect(left,78,right-left,12,fill);
      ctx.save();ctx.beginPath();ctx.rect(left,78,right-left,12);ctx.clip();
      for(let i=left-12;i<right;i+=5)line([[i,90],[i+10,78]],dim);ctx.restore();}
    label(sx(.55)+4,42,"0.55",teal,"center");label(sx(.80-price),75,(.80-price).toFixed(2),accent,"center");
    line([[start,112],[sx(1),112]],dim);label(start,126,"0");label(sx(1),126,"1",dim,"right");
    if(step===2){const win=amount>.55?"Retrieve":"Act now";label(8,147,"Policy: "+win,ink);label(285,147,amount>.55?"net gain +0.20":"net gain -0.10",accent,"right");}
  }else{
    label(10,18,step===0?"Review trace":step===1?"Proposed edit":"Evaluation gate",accent);
    if(step===0){
      const rows=[["record A","2024","selected"],["record B","2026","missed"]];
      rows.forEach(([id,date,state],i)=>{const y=50+31*i;rect(9,y-17,280,25,i===0?fill:bg);
        label(19,y,id,ink);label(128,y,date);label(278,y,state,i===0?accent:dim,"right");});
      line([[139,91],[139,106],[183,106]],dim,1,[3,3]);label(10,136,t>.35?"Reviewer: existence only":"Checking record ...",ink);
    }else if(step===1){
      label(10,46,"BEFORE");label(94,46,"record exists?",ink);line([[10,58],[289,58]]);
      label(10,82,"EDIT",accent);label(94,82,variant?"cache this answer":"compare dates",accent);
      line([[100,96],[100+146*t,96]],accent,2);
      label(10,135,variant?"Only the replay changes.":"The reviewer itself changes.",ink);
    }else{
      const rows=[["Original replay",true],["Fresh date conflict",!variant],["Valid prior case",true]];
      rows.forEach(([name,pass],i)=>{const y=42+i*27;line([[10,y+8],[288,y+8]]);
        label(11,y,name,ink);if(t>i*.22){check(230,y-3,pass);label(284,y,pass?"pass":"miss",pass?teal:accent,"right");}});
      label(10,138,t>.52?(variant?"Reject: no transfer":"Keep for next cycle"):"Testing ...",accent);
    }
  }
  ctx.restore();
}
