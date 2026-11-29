/* Cartography and reduced raw-count views for the private ShakeMon design study. */
(() => {
  'use strict';
  const data = window.SM_DATA;
  const mounts = new WeakMap();
  const inUse = new Set();
  const palettes = {
    paper:{ocean:'#cddfdd',land:'#f2eddf',coast:'#8faca6',local:'#dddbd1',road:'#d4cbb7',major:'#c3ae88',park:'#d4dec3',water:'#b3cfcf',label:'#4d5d54',station:'#285d53',event:'#b34a29',halo:'#f8f4e9',bay:'#62837f'},
    marine:{ocean:'#a4ccdb',land:'#f0efdb',coast:'#6496a1',local:'#dadace',road:'#c6c8bc',major:'#c6ac79',park:'#c7d7b8',water:'#a4ccdb',label:'#475e65',station:'#075d66',event:'#bd562e',halo:'#fbf7e9',bay:'#527f93'},
    slate:{ocean:'#172832',land:'#33464a',coast:'#73918b',local:'#3d5052',road:'#465b5c',major:'#6f7870',park:'#314c43',water:'#1e3037',label:'#b5c9c4',station:'#76caba',event:'#ffab73',halo:'#1b2a2e',bay:'#819ba5'},
    ink:{ocean:'#101f2c',land:'#283642',coast:'#617581',local:'#33424c',road:'#44525d',major:'#666c69',park:'#293e42',water:'#132532',label:'#b1bdc1',station:'#97d7b4',event:'#f5b575',halo:'#17242c',bay:'#8099a8'}
  };
  const epicentre = [-118.45983,33.85717];
  let relief=null;
  if(data.map.relief?.src){
    relief=new Image();relief.onload=()=>redraw();relief.src=data.map.relief.src;
  }
  // All dimensions are logical pixels. View selection and feed freshness are independent of sample coverage.
  function symbol(c,x,y,opt={}) {
    const size=opt.size??10, ink=opt.ink??'#215b63', back=opt.back??'#f3f3e8';
    const quality=opt.quality, kind=opt.kind??'station', state=opt.state??'location';
    c.save();c.translate(x,y);c.scale(size/10,size/10);c.lineJoin='round';c.lineCap='round';
    function line(draw,color,width){c.beginPath();draw();c.strokeStyle=color;c.lineWidth=width;c.stroke();}
    const triangle=()=>{c.moveTo(0,-5.5);c.lineTo(5.3,4.3);c.lineTo(-5.3,4.3);c.closePath();};
    const diamond=()=>{c.moveTo(0,-6.3);c.lineTo(6.3,0);c.lineTo(0,6.3);c.lineTo(-6.3,0);c.closePath();};
    if(kind==='station'){
      line(triangle,back,4.5);
      c.fillStyle=state==='available'?ink:back;c.fill();
      if(state==='partial'){c.save();c.clip();c.fillStyle=ink;c.fillRect(-7,-8,7,16);c.restore();}
      line(triangle,ink,1.45);
      if(state==='gap')line(()=>{c.moveTo(-2.5,1.6);c.lineTo(2.5,1.6);},ink,1.45);
    }else if(kind==='catalog'){
      line(diamond,back,4.5);c.fillStyle=back;c.fill();line(diamond,ink,1.65);
      c.fillStyle=ink;c.beginPath();c.arc(0,0,1.4,0,Math.PI*2);c.fill();
    }else if(kind==='source'){
      const ring=()=>c.arc(0,0,4.25,0,Math.PI*2);
      line(ring,back,4);line(ring,ink,1.5);
      const axes=()=>{for(const [a,b] of [[0,1],[0,-1],[1,0],[-1,0]]){c.moveTo(a*3,b*3);c.lineTo(a*7.2,b*7.2);}};
      line(axes,back,3.7);line(axes,ink,1.4);
    }else if(kind==='observation'){
      const square=()=>c.rect(-4,-4,8,8);line(square,back,4.1);c.fillStyle=ink;c.fill();line(square,ink,1.1);
    }else if(kind==='cluster'){
      const count=String(opt.count??3);const width=count.length>1?24:18;
      const outline=()=>c.roundRect(-width/2,-7.5,width,15,2);
      line(outline,back,4);c.fillStyle=back;c.fill();line(outline,ink,1.2);
      c.font='600 9px "IBM Plex Mono",monospace';c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(count,0,0);
    }
    if(quality==='stale'){
      c.beginPath();c.arc(6,-5.5,3.5,0,Math.PI*2);c.fillStyle=back;c.fill();c.strokeStyle=ink;c.lineWidth=1;c.stroke();
      line(()=>{c.moveTo(5.9,-7.6);c.lineTo(5.9,-5.2);c.lineTo(7.5,-4.7);},ink,.95);
    }
    if(opt.selected){
      const reach=quality==='stale'?11.6:9.3;
      const width=kind==='cluster'?(String(opt.count??3).length>1?15:12):reach;
      const brackets=()=>{for(const sx of [-1,1])for(const sy of [-1,1]){c.moveTo(sx*(width-2.5),sy*reach);c.lineTo(sx*width,sy*reach);c.lineTo(sx*width,sy*(reach-2.5));}};
      line(brackets,back,3.4);line(brackets,opt.focus??ink,1.6);
    }
    c.restore();
  }
  function coverage(dataset,station,fraction){
    if(!Number.isFinite(fraction))return 'location';
    const traces=data.datasets[dataset].traces;
    const bins=['E','N','Z'].map(k=>traces[station+'.'+k]?.bins||[]);
    const present=bins.filter(channel=>channel[Math.min(channel.length-1,Math.floor(Math.max(0,fraction)*channel.length))]!=null).length;
    return present===3?'available':present===0?'gap':'partial';
  }
  function surface(el, type, opt, painter) {
    if (!el) return;
    let m=mounts.get(el);
    if (!m) {
      for (const prior of inUse) {
        if (!prior.el.isConnected) {
          prior.obs.disconnect();
          inUse.delete(prior);
        }
      }
      m={el,ctx:el.getContext('2d'),type,opt,drag:null,dx:0,dy:0,hot:[],listener:null};
      const draw=()=>{
        const rect=el.getBoundingClientRect(); const w=rect.width, h=rect.height;
        if (w<3 || h<3) return;
        const dpr=Math.min(2,devicePixelRatio || 1);
        if(el.width!==Math.round(w*dpr) || el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);}
        m.ctx.setTransform(dpr,0,0,dpr,0,0);m.ctx.clearRect(0,0,w,h);m.w=w;m.h=h;m.paint(m,w,h);
      };
      m.draw=draw;m.obs=new ResizeObserver(draw);m.obs.observe(el);mounts.set(el,m);inUse.add(m);
      el.addEventListener('pointerdown',e=>{
        if(m.type!=='map' || m.opt.interactive===false) return;
        m.drag={x:e.clientX,y:e.clientY,dx:m.dx,dy:m.dy,moved:false};el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove',e=>{
        if(m.type!=='map'||!m.drag || m.opt.interactive===false)return;
        const d=m.drag, x=e.clientX-d.x,y=e.clientY-d.y;
        if(Math.hypot(x,y)>4)d.moved=true;
        if(d.moved){m.dx=d.dx+x;m.dy=d.dy+y;el.style.cursor='grabbing';draw();}
      });
      el.addEventListener('pointerup',e=>{
        const d=m.drag;m.drag=null;
        const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
        if(m.type==='trace' && m.opt.onSeek){const a=m.opt.from??0,b=m.opt.to??1; m.opt.onSeek(Math.max(a,Math.min(b,a+(x/r.width)*(b-a))));return;}
        if(m.type!=='map' || m.opt.interactive===false) return;
        el.style.cursor='grab';
        if(!d || d.moved)return;
        const hit=m.hot.map(p=>({...p,dist:Math.hypot(p.x-x,p.y-y)})).sort((a,b)=>a.dist-b.dist)[0];
        const hitRadius=e.pointerType==='touch'?22:13;
        if(hit && hit.dist<=hitRadius && m.opt.onSelect)m.opt.onSelect(hit.code);
        else if(m.eventPoint && Math.hypot(m.eventPoint[0]-x,m.eventPoint[1]-y)<=hitRadius && m.opt.onEvent)m.opt.onEvent();
      });
      el.addEventListener('pointercancel',()=>{m.drag=null;});
    }
    if(type==='map' && (m.opt.dataset!==opt.dataset || JSON.stringify(m.opt.center)!==JSON.stringify(opt.center) || m.opt.resetKey!==opt.resetKey)){m.dx=0;m.dy=0;}
    m.type=type;m.opt=opt;m.paint=painter;m.draw();return m;
  }
  const lngKm=92.32,latKm=111.17;
  function map(canvas,opt={}) {
    if(!canvas)return;
    const ds=opt.dataset||'event', set=data.datasets[ds];
    const layers=['South Bay coastline'];
    if(opt.stations!==false)layers.push('recording stations');
    if(ds==='event'&&opt.event!==false)layers.push('reviewed USGS epicentre');
    if(ds==='event'&&opt.contours)layers.push('external post-event shaking intensity contours');
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',layers.join(', '));
    canvas.style.touchAction=opt.interactive===false?'auto':'none';canvas.style.cursor=opt.interactive===false?'default':'grab';
    return surface(canvas,'map',opt,(m,w,h)=>{
      const c=m.ctx;
      const theme=typeof opt.theme==='object'?opt.theme:{base:opt.theme||'paper'};
      const k={...(palettes[theme.base]||palettes.paper),...theme};
      const mini=opt.mini===true;
      const center=opt.center??[-118.412,33.902];
      const [west,south,east,north]=data.map.bounds;
      const requestedKmPerPixel=Math.max((opt.spanKm||43)/h,(opt.minWidthKm||36)/w)/(opt.scale||1);
      const kmPer=Math.min(requestedKmPerPixel,(east-west)*lngKm/w,(north-south)*latKm/h);
      // Keep the visible geography inside the offline source extent at every aspect ratio.
      m.dx=Math.max(w/2-(east-center[0])*lngKm/kmPer,Math.min(-w/2-(west-center[0])*lngKm/kmPer,m.dx));
      m.dy=Math.max(h/2-(center[1]-south)*latKm/kmPer,Math.min(-h/2-(center[1]-north)*latKm/kmPer,m.dy));
      const px=xy=>[(xy[0]-center[0])*lngKm/kmPer+w/2+m.dx,(center[1]-xy[1])*latKm/kmPer+h/2+m.dy];
      const base=data.map;
      const inBox=(x,y,p=18)=>x>-p && x<w+p && y>-p && y<h+p;
      function shape(coords, close=false){
        if(!coords?.length)return;
        const [x,y]=px(coords[0]);c.moveTo(x,y);for(let i=1;i<coords.length;i++){const z=px(coords[i]);c.lineTo(z[0],z[1]);}if(close)c.closePath();
      }
      c.fillStyle=k.ocean;c.fillRect(0,0,w,h);c.lineJoin='round';c.lineCap='round';
      c.beginPath();base.land.forEach(r=>shape(r,true));c.fillStyle=k.land;c.fill('evenodd');c.strokeStyle=k.coast;c.lineWidth=1.1;c.stroke();
      if(base.parks){c.beginPath();base.parks.forEach(r=>shape(Array.isArray(r)?r:r.points,true));c.fillStyle=k.park;c.fill('evenodd');}
      if(relief?.complete && relief.naturalWidth && opt.relief!==false){
        const bb=base.relief.bounds, a=px([bb[0],bb[3]]), b=px([bb[2],bb[1]]);
        c.save();c.beginPath();base.land.forEach(r=>shape(r,true));c.clip('evenodd');
        const darkTerrain=k.base==='ink'||k.base==='slate';
        c.globalAlpha=opt.reliefAlpha??(darkTerrain ? .57 : .65);
        c.drawImage(relief,a[0],a[1],b[0]-a[0],b[1]-a[1]);c.restore();
      }
      if(base.water){c.beginPath();base.water.forEach(r=>shape(Array.isArray(r)?r:r.points,true));c.fillStyle=k.water;c.fill('evenodd');}
      if(opt.roads!==false){
        for(const [grade,col,weight] of [['local',k.local,.53],['arterial',k.road,.82],['freeway',k.major,1.35]]){
          if(mini&&grade==='local')continue;
          c.beginPath();
          for(const r of (base.roads||[]))if(r.kind===grade)shape(r.points);
          c.strokeStyle=col;c.lineWidth=mini?weight*.72:weight;c.stroke();
          if(grade==='freeway'&&!mini){c.strokeStyle=k.land;c.globalAlpha=.54;c.lineWidth=.43;c.stroke();c.globalAlpha=1;}
        }
      }
      const contourCaptions=[];
      if(ds==='event'&&opt.contours&&window.SM_CONTOURS){
        const colors={3:'#54bbcf',4:'#e8b24d',5:'#e68259'};
        for(const contour of window.SM_CONTOURS){c.beginPath();for(const path of contour.paths)shape(path);
          const weight={3:1.4,4:1.8,5:2.2}[contour.level];
          c.strokeStyle=k.halo;c.lineWidth=weight+1.5;c.globalAlpha=.73;c.stroke();c.strokeStyle=colors[contour.level];c.lineWidth=weight;c.globalAlpha=.98;c.stroke();
          const candidates=[];
          for(const path of contour.paths){
            const stride=Math.max(1,Math.floor(path.length/80));
            for(let i=0;i<path.length;i+=stride){const point=px(path[i]);if(inBox(...point,0))candidates.push(point);}
          }
          candidates.sort((a,b)=>Math.hypot(a[0]-w*.70,a[1]-h*.44)-Math.hypot(b[0]-w*.70,b[1]-h*.44));
          contourCaptions.push({text:{3:'III',4:'IV',5:'V'}[contour.level],color:colors[contour.level],candidates});}
        c.globalAlpha=1;
      }
      const occupied=[];m.hot=[];
      function reserve(x,y,cw,ch){occupied.push([x-3,y-3,cw+6,ch+6]);}
      function available(x,y,cw,ch){return x>=4&&x+cw<=w-4&&y>=4&&y+ch<=h-4&&!occupied.some(b=>x<b[0]+b[2]&&x+cw>b[0]&&y<b[1]+b[3]&&y+ch>b[1]);}
      // Chart furniture stays clear of geographic labels.
      if(!mini&&opt.scaleBar!==false)reserve(13,h-32,90,30);
      const stations=(opt.stations===false?[]:set.stations).map(s=>{const [x,y]=px([s.lon,s.lat]);return {...s,x,y};}).filter(s=>inBox(s.x,s.y,1));
      const useEvent=ds==='event'&&opt.event!==false;
      const [ex,ey]=px(epicentre);
      m.eventPoint=useEvent?[ex,ey]:null;
      if(useEvent&&inBox(ex,ey)){reserve(ex-7,ey-7,14,14);}
      stations.forEach(s=>reserve(s.x-6,s.y-6,12,12));
      c.textBaseline='middle';
      function stationLabel(s){
        const chosen=opt.selected===s.code;
        const size=mini?9:11;
        c.font='600 '+size+'px "DM Sans", sans-serif';
        const tw=Math.ceil(c.measureText(s.code).width)+11,th=mini?15:19;
        for(const [x,y] of [[s.x+10,s.y-th/2],[s.x-tw-10,s.y-th/2],[s.x-tw/2,s.y+12],[s.x-tw/2,s.y-th-12]]){
          if(!available(x,y,tw,th))continue;
          c.fillStyle=chosen?k.station:k.halo;c.globalAlpha=chosen?1:.92;c.beginPath();c.roundRect(x,y,tw,th,2);c.fill();c.globalAlpha=1;
          c.fillStyle=chosen?k.halo:k.station;c.textAlign='left';c.fillText(s.code,x+5,y+th/2+.3);reserve(x,y,tw,th);return;
        }
      }
      if(useEvent&&inBox(ex,ey)){
        symbol(c,ex,ey,{kind:'catalog',ink:k.event,back:k.halo,size:mini?8:11});
        if(!mini&&opt.eventLabel!==false){
          const title='M5.0 · USGS';c.font='600 11px "DM Sans", sans-serif';const tw=Math.ceil(c.measureText(title).width)+15,th=21;
          for(const [x,y] of [[ex-tw-12,ey-th/2],[ex+12,ey-th/2],[ex-tw/2,ey+13]]){
            if(!available(x,y,tw,th))continue;c.fillStyle=k.halo;c.beginPath();c.roundRect(x,y,tw,th,2);c.fill();c.strokeStyle=k.event;c.lineWidth=.9;c.stroke();
            c.textAlign='left';c.fillStyle=k.event;c.fillText(title,x+7,y+th/2);reserve(x,y,tw,th);break;}
        }
      }
      for(const s of [...stations].sort((a,b)=>Number(b.code===opt.selected)-Number(a.code===opt.selected))){
        const chosen=opt.selected===s.code;
        symbol(c,s.x,s.y,{ink:k.station,back:k.halo,size:mini?8:10,selected:chosen,state:coverage(ds,s.code,opt.cursor)});
        m.hot.push({x:s.x,y:s.y,code:s.code}); if(opt.stationLabels!==false)stationLabel(s);
      }
      if(opt.labels!==false){
        for(const note of contourCaptions){
          c.font='600 10px "IBM Plex Mono",monospace';
          const tw=Math.ceil(c.measureText(note.text).width)+9,th=15;
          const p=note.candidates.find(([x,y])=>available(x-tw/2,y-th/2,tw,th));
          if(!p)continue;
          const [x,y]=p;c.fillStyle=k.halo;c.fillRect(x-tw/2,y-th/2,tw,th);
          c.strokeStyle=note.color;c.lineWidth=1;c.strokeRect(x-tw/2,y-th/2,tw,th);
          c.textAlign='center';c.fillStyle=k.label;c.fillText(note.text,x,y);
          reserve(x-tw/2,y-th/2,tw,th);
        }
        let cityCount=0;
        for(const l of (base.labels||[])){
          if(mini&&(l.rank||2)>1)continue;
          const [x,y]=px([l.lon,l.lat]);if(!inBox(x,y,0))continue;
          const sea=l.type==='water'||l.kind==='water'||/Bay$|Pacific Ocean/.test(l.name);
          const large=(l.rank??2)===1;
          const size=sea?(mini?10:14):(mini?9:(large?13:11));
          c.font=sea?'italic '+size+'px Georgia, serif':(large?'600 ':'400 ')+size+'px "DM Sans", sans-serif';
          const tw=c.measureText(l.name).width,x0=x-tw/2,y0=y-size/2;if(!available(x0,y0,tw,size+1))continue;
          if(!sea&&cityCount++>(w*h/13000))continue;
          c.textAlign='center';c.strokeStyle=sea?k.ocean:k.land;c.lineWidth=2.8;c.strokeText(l.name,x,y);c.fillStyle=sea?k.bay:k.label;c.fillText(l.name,x,y);reserve(x0,y0,tw,size);
        }
      }
      if(!mini&&opt.scaleBar!==false){
        const n=[1,2,5,10,20,50].filter(n=>n/kmPer<=Math.min(94,w*.19)).pop()||1,len=n/kmPer;
        c.font='10px "IBM Plex Mono", monospace';c.textAlign='left';c.fillStyle=k.halo;c.globalAlpha=.9;c.fillRect(10,h-33,Math.max(47,len+14),27);c.globalAlpha=1;
        c.fillStyle=k.label;c.fillText(n+' km',16,h-24);c.strokeStyle=k.label;c.lineWidth=1.2;c.beginPath();c.moveTo(16,h-17);c.lineTo(16,h-12);c.lineTo(16+len,h-12);c.lineTo(16+len,h-17);c.stroke();
      }
      if(opt.onDraw)opt.onDraw({points:m.hot,project:px,width:w,height:h});
    });
  }
  function trace(canvas,opt={}){
    if(!canvas)return;
    const ds=opt.dataset||'event',key=(opt.station||'PDR')+'.'+(opt.component||'Z');
    const tr=data.datasets[ds]?.traces?.[key];
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label','CI.'+(opt.station||'PDR')+' '+(opt.component||'Z')+' component, raw ADC counts, '+(ds==='event'?'morning earthquake replay':'recorded stream with gaps'));
    return surface(canvas,'trace',opt,(m,w,h)=>{
      const ctx=m.ctx;const bins=tr?.bins||[];if(!bins.length)return;
      const a=Math.max(0,Math.min(.999,opt.from??0)),b=Math.max(a+.001,Math.min(1,opt.to??1)),lo=Math.floor(a*bins.length),hi=Math.min(bins.length,Math.ceil(b*bins.length));
      const subset=bins.slice(lo,hi).filter(v=>Array.isArray(v)&&Number.isFinite(v[0]));
      if(!subset.length){
        m.domain=null;if(opt.onDomain)opt.onDomain(null);
        ctx.fillStyle=opt.gapColor??'rgba(122,123,115,.12)';ctx.fillRect(0,0,w,h);
        if(opt.gapHatch!==false){ctx.strokeStyle=opt.gridColor||'rgba(105,115,115,.2)';ctx.lineWidth=.7;ctx.beginPath();for(let xx=-h;xx<w;xx+=8){ctx.moveTo(xx,h);ctx.lineTo(xx+h,0);}ctx.stroke();}
        if(Number.isFinite(opt.cursor)&&opt.cursor>=a&&opt.cursor<=b){ctx.fillStyle=opt.cursorColor||'#bd6d3e';ctx.fillRect((opt.cursor-a)/(b-a)*w,0,1,h);}
        return;
      }
      const min=Math.min(...subset.map(v=>v[0])),max=Math.max(...subset.map(v=>v[1]));
      const mids=subset.map(v=>(v[0]+v[1])/2).sort((x,y)=>x-y);const mid=opt.center??mids[Math.floor(mids.length/2)];
      const amp=opt.amplitude||Math.max(Math.abs(max-mid),Math.abs(min-mid),1)*1.09;
      m.domain={min,max,center:mid,amplitude:amp};
      if(opt.onDomain)opt.onDomain(m.domain);
      const y=v=>h/2-(v-mid)*((h-4)/2)/amp;
      const x=i=>((i/bins.length)-a)/(b-a)*w;
      ctx.lineWidth=.65;const grid=opt.gridColor??'rgba(90,102,105,.16)';
      if(grid){ctx.strokeStyle=grid;ctx.beginPath();ctx.moveTo(0,Math.round(h/2)+.5);ctx.lineTo(w,h/2+.5);
        for(const tick of timeTicks(ds,a,b)){const xx=tick.position*w;ctx.moveTo(xx,0);ctx.lineTo(xx,h);}ctx.stroke();}
      let idx=lo;
      while(idx<hi){
        if(!bins[idx]){let end=idx+1;while(end<hi&&!bins[end])end++;const x1=Math.max(0,x(idx)),x2=Math.min(w,x(end));ctx.fillStyle=opt.gapColor??'rgba(122,123,115,.12)';ctx.fillRect(x1,0,x2-x1,h);
          if(opt.gapHatch!==false && x2-x1>7){ctx.save();ctx.beginPath();ctx.rect(x1,0,x2-x1,h);ctx.clip();ctx.lineWidth=.7;ctx.strokeStyle=grid||'rgba(105,115,115,.18)';ctx.beginPath();for(let q=x1-h;q<x2;q+=8){ctx.moveTo(q,h);ctx.lineTo(q+h,0);}ctx.stroke();ctx.restore();}idx=end;continue;}
        let end=idx+1;while(end<hi&&bins[end])end++;
        ctx.fillStyle=opt.color||'#326358';ctx.beginPath();ctx.moveTo(x(idx+.5),y(bins[idx][1]));
        for(let k=idx+1;k<end;k++)ctx.lineTo(x(k+.5),y(bins[k][1]));
        for(let k=end-1;k>=idx;k--)ctx.lineTo(x(k+.5),y(bins[k][0]));
        ctx.closePath();ctx.globalAlpha=opt.fillAlpha??.88;ctx.fill();ctx.globalAlpha=1;
        ctx.strokeStyle=opt.color||'#326358';ctx.lineWidth=opt.lineWidth??.83;ctx.lineJoin='round';ctx.beginPath();
        for(let k=idx;k<end;k++){const yy=y((bins[k][0]+bins[k][1])/2);if(k===idx)ctx.moveTo(x(k+.5),yy);else ctx.lineTo(x(k+.5),yy);}ctx.stroke();idx=end;
      }
      if(Number.isFinite(opt.cursor)&&opt.cursor>=a&&opt.cursor<=b){const xx=(opt.cursor-a)/(b-a)*w;ctx.strokeStyle=opt.cursorColor||'#bd6d3e';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(xx+.5,0);ctx.lineTo(xx+.5,h);ctx.stroke();}
    });
  }
  function timeTicks(ds,from,to){
    const duration=data.datasets[ds].span;
    const span=(to-from)*duration;
    const step=span>185?60:span>74?30:10;
    const ticks=[];
    for(let t=Math.ceil((from*duration-1e-7)/step)*step;t<=to*duration+1e-7;t+=step){
      ticks.push({fraction:t/duration,position:Math.max(0,Math.min(1,(t-from*duration)/span))});
    }
    return ticks;
  }
  function clock(ds,fraction){
    const set=data.datasets[ds];const [hh,mm,ss]=set.start.split(':').map(Number);const t=Math.floor(hh*3600+mm*60+ss+Math.max(0,Math.min(1,fraction))*set.span);
    return [Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map(n=>String(n).padStart(2,'0')).join(':');
  }
  function redraw(){for(const m of inUse){if(m.el.isConnected)m.draw();else{m.obs.disconnect();inUse.delete(m);}}}
  if(document.fonts)document.fonts.ready.then(redraw);
  window.SMDesign={map,trace,symbol,coverage,clock,timeTicks,redraw,datasets:data.datasets,data,epicentre,reset(canvas){const m=mounts.get(canvas);if(m){m.dx=0;m.dy=0;m.draw();}}};
})();
