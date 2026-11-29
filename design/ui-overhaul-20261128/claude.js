(() => {
  "use strict";
  const design = window.SMDesign;
  const byId = id => document.getElementById(id);
  const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
  const params = new URLSearchParams(location.search);
  const sheet = byId("instrument");
  const mapCanvas = byId("map-canvas");
  const note = byId("margin-note");
  const keys = byId("shortcuts");
  const workspace = byId("workspace");
  const book = byId("book");
  const divider = byId("divider");
  const defaultWidths = {spread:46, map:63, wave:24};
  const paneWidths = {};
  const compact = new Intl.NumberFormat("en", {notation:"compact",maximumFractionDigits:1});
  const features = {
    event: {title:"Manhattan Beach", summary:"Historical replay · 5 km SW of Manhattan Beach · No native event", family:"HH", focus:"PDR", start:127},
    capture: {title:"Coastal capture", summary:"Retained SeedLink recording · Los Angeles coastal stations · No native event", family:"HN", focus:"RPV", start:148}
  };
  const component = {Z:"Vertical",N:"North",E:"East"};
  const ink = {Z:"#294b41",N:"#9b482f",E:"#33677c"};
  const palette = {base:"paper", ocean:"#ceddd8", land:"#eeead9", coast:"#788f83", local:"#dad9c7",road:"#cec7ae",major:"#b4a783",park:"#d9dfc9",water:"#c1d8d1",label:"#49584b",station:"#2a4a3e",event:"#9b472d",halo:"#f9f5e7",bay:"#5d7970"};
  const records = Object.fromEntries(Object.entries(features).map(([key,value]) => [key,{
    station:value.focus, cursor:value.start, from:0, to:1, timeLevel:0, mapLevel:0, mapReset:0, origin:false
  }]));
  let dataset = params.get("dataset")==="capture" ? "capture" : "event";
  let view = ["spread","map","wave"].includes(params.get("view")) ? params.get("view") : "spread";
  let points = [];
  let tetherFrame = 0;
  let mapFrame = 0;
  let lastMapBin = "";
  let dividerDrag = null;
  let playing = false;
  let playFrame = 0;
  let playStart = 0;
  let playOffset = 0;
  let drag = null;
  let noteType = "";
  let noteOpener = null;
  let canvases = [];
  const active = () => records[dataset];
  const data = () => design.datasets[dataset];
  const fact = () => features[dataset];
  const orderedStations = () => [...data().stations].sort((a,b) => b.lat-a.lat);
  const time = fraction => design.clock(dataset,fraction);
  const element = (tag,cls,value) => {
    const node = document.createElement(tag);
    if (cls) node.className=cls;
    if (value!==undefined) node.textContent=value;
    return node;
  };
  function locationState() {
    const url = new URL(location.href);
    url.searchParams.set("view",view);
    url.searchParams.set("dataset",dataset);
    try { history.replaceState(null,"",url); } catch { /* Some local-file viewers limit history. */ }
    byId("watch-link").href = "watch.html?from=claude&dataset="+dataset;
  }
  function requestTethers() {
    if (tetherFrame) return;
    tetherFrame=requestAnimationFrame(() => { tetherFrame=0; drawTethers(); });
  }
  function drawTethers() {
    const canvas=byId("tethers"), rect=canvas.getBoundingClientRect();
    if (!rect.width||!rect.height) return;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    if (canvas.width!==Math.round(rect.width*dpr)||canvas.height!==Math.round(rect.height*dpr)) {
      canvas.width=Math.round(rect.width*dpr); canvas.height=Math.round(rect.height*dpr);
    }
    const ctx=canvas.getContext("2d");
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,rect.width,rect.height);
    const mapRect=mapCanvas.getBoundingClientRect();
    const sorted=[...points].sort((a,b) => Number(a.code===active().station)-Number(b.code===active().station));
    for (const point of sorted) {
      const target=byId("link-"+point.code);
      if (!target) continue;
      const end=target.getBoundingClientRect();
      const x=mapRect.left-rect.left+point.x+2,y=mapRect.top-rect.top+point.y+5;
      const tx=end.left-rect.left-2,ty=end.top-rect.top+end.height/2;
      const chosen=point.code===active().station;
      const bend=Math.min(56,(tx-x)*.3);
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+6,y+12,x+16,y+12);
      ctx.bezierCurveTo(x+bend+15,y+13,tx-bend*1.4,ty,tx-7,ty);ctx.lineTo(tx,ty);
      ctx.lineWidth=chosen?1.3:1;ctx.setLineDash(chosen?[]:[3,3]);
      ctx.strokeStyle=chosen?"rgba(42,71,55,.79)":"rgba(73,89,69,.62)";ctx.stroke();
    }
  }
  function paintMap() {
    const state=active();
    const fraction=state.cursor/data().span;
    lastMapBin=dataset+"."+Math.floor(fraction*data().binCount);
    design.map(mapCanvas,{
      dataset,cursor:fraction,theme:palette,selected:state.station,scale:Math.pow(1.32,state.mapLevel),resetKey:state.mapReset,
      center:dataset==="event"?[-118.425,33.884]:[-118.362,33.866],spanKm:44,minWidthKm:31,mini:view==="wave",
      reliefAlpha:.55,onSelect:code=>selectStation(code,true),onEvent:()=>openNote("source"),
      onDraw:result=>{points=result.points;requestTethers();}
    });
    byId("map-minus").disabled=state.mapLevel<=-2;
    byId("map-plus").disabled=state.mapLevel>=5;
  }
  function changeMapScale(amount) {
    active().mapLevel=clamp(active().mapLevel+amount,-2,5);paintMap();
  }
  function fitMap() {
    active().mapLevel=0;active().mapReset++;paintMap();
  }
  function paintSourceSlip() {
    const isEvent=dataset==="event";
    byId("recording").value=dataset;
    byId("record-description").textContent=fact().summary;
    byId("slip-eyebrow").textContent=isEvent?"USGS reviewed":"Receiver gap";
    byId("slip-metric").textContent=isEvent?"M 5.0":data().receiptGap.seconds.toFixed(2)+" s";
    const details=byId("slip-details");
    details.replaceChildren();
    for (const text of isEvent?["09:30:29 PST","12.8 km depth"]:["Between capture grants","Host receipt clock"]) details.append(element("span","",text));
    byId("source-slip").setAttribute("aria-label",isEvent?"Inspect reviewed USGS catalog event":"Inspect retained recording and its receiver gap");
    byId("origin-key").hidden=!isEvent;
    byId("gap-key").hidden=isEvent;
    byId("registry").textContent=data().stations.length+" stations / "+Object.keys(data().traces).length+" channels";
    byId("start-time").textContent=data().start;
    byId("end-time").textContent=data().end;
    byId("scrub").max=data().span;
    byId("track-origin").hidden=!isEvent;
    if (isEvent) byId("track-origin").style.left=100*data().epicenter.originSeconds/data().span+"%";
  }
  function buildAtlas() {
    const groups=orderedStations();
    const components=view==="map"?["Z"]:["Z","N","E"];
    const nodes=document.createDocumentFragment();
    canvases=[];
    for (const station of groups) {
      const block=element("div","station-block"); block.dataset.station=station.code;
      const header=element("button","station-header");header.type="button";header.setAttribute("aria-label","Inspect station CI."+station.code+", "+station.name);
      header.setAttribute("aria-haspopup","dialog");
      const endpoint=element("canvas","station-target");endpoint.id="link-"+station.code;endpoint.setAttribute("aria-hidden","true");
      header.append(endpoint,element("span","station-code","CI."+station.code),element("span","station-name",station.name));
      header.addEventListener("click",()=>selectStation(station.code,true,header));
      const triplet=element("div","triplet");
      for (const axis of components) {
        const record=data().traces[station.code+"."+axis];
        const lane=element("div","lane");lane.style.setProperty("--component",ink[axis]);
        const label=element("span","channel",record.channel);label.title=component[axis]+" component";
        const plot=element("div","plot");plot.dataset.station=station.code;
        const canvas=element("canvas","signal");
        const origin=element("i","origin-rule");origin.setAttribute("aria-hidden","true");
        const cursor=element("i","shared-cursor");cursor.setAttribute("aria-hidden","true");
        plot.append(canvas,origin,cursor);
        const amplitude=element("span","range");
        lane.append(label,plot,amplitude);triplet.append(lane);
        canvases.push({station:station.code,axis,record,canvas,amplitude,origin,cursor});
      }
      block.append(header,triplet);nodes.append(block);
    }
    byId("stations").replaceChildren(nodes);
    const bin=canvases[0].record.binSeconds;
    byId("atlas-description").textContent=(view==="map"?"Verticals · ":"")+"100 Hz · raw counts";
    byId("envelope-note").textContent=(bin*1000).toLocaleString("en",{maximumFractionDigits:2})+" ms min/max · ± lane scale";
    byId("envelope-note").title="Each trace shows the minimum and maximum counts within each time bin. The right margin gives each lane’s visible half-range.";
    markSelection();paintTraces();
    design.redraw();
  }
  function markSelection() {
    for (const block of document.querySelectorAll(".station-block")) {
      const selected=block.dataset.station===active().station;
      block.dataset.selected=String(selected);
      block.querySelector("button").setAttribute("aria-pressed",selected);
    }
    drawRowSymbols();requestTethers();
  }
  function symbol(canvas,kind,state,selected=false) {
    const key=[kind,state,selected,devicePixelRatio].join(".");
    if(canvas.dataset.drawn===key) return;
    const size=canvas.clientWidth;
    if(!size) return;
    canvas.dataset.drawn=key;
    const dpr=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(size*dpr);canvas.height=Math.round(size*dpr);
    const c=canvas.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);
    design.symbol(c,size/2,size/2,{kind,state,selected,size:9,ink:kind==="catalog"?palette.event:palette.station,back:"#f3f3e9"});
  }
  function drawRowSymbols() {
    const fraction=active().cursor/data().span;
    for(const station of data().stations){
      const canvas=byId("link-"+station.code);
      if(!canvas)continue;
      const coverage=design.coverage(dataset,station.code,fraction);
      canvas.closest(".station-block").dataset.coverage=coverage;
      symbol(canvas,"station",coverage,active().station===station.code);
    }
    symbol(byId("station-symbol"),"station","location");
    symbol(byId("origin-symbol"),"catalog","location");
  }
  function paintTraces() {
    const {from,to}=active();
    for (const lane of canvases) {
      lane.amplitude.textContent="—"; lane.amplitude.title="No samples in the visible interval";
      design.trace(lane.canvas,{dataset,station:lane.station,component:lane.axis,from,to,
        color:ink[lane.axis],lineWidth:.9,fillAlpha:.92,gridColor:"rgba(82,99,81,.24)",gapColor:"rgba(136,127,100,.18)",
        onDomain:domain=>{
          if (!domain||!Number.isFinite(domain.amplitude)) return;
          lane.amplitude.textContent="±"+compact.format(domain.amplitude);
          lane.amplitude.title="Drawn half-range "+Math.round(domain.amplitude).toLocaleString("en")+" raw counts about a center of "+Math.round(domain.center).toLocaleString("en")+" counts";
        }
      });
    }
    const span=(to-from)*data().span;
    byId("window-length").textContent=Number(span.toFixed(1))+" s";
    byId("time-minus").disabled=active().timeLevel===0;
    byId("time-plus").disabled=active().timeLevel===5;
    renderRuler();paintCursor();requestTethers();
  }
  function renderRuler() {
    const {from,to}=active(), duration=data().span, span=duration*(to-from);
    const ruler=byId("ruler"),width=ruler.getBoundingClientRect().width;
    const step=span>185?60:span>74?30:10;
    const offsets=[from];
    for (let sec=Math.ceil(from*duration/step)*step;sec<to*duration;sec+=step) {
      const pos=sec/duration, previous=offsets[offsets.length-1];
      if ((pos-previous)/(to-from)*width>=58&&(to-pos)/(to-from)*width>=58) offsets.push(pos);
    }
    offsets.push(to);ruler.replaceChildren();
    for (const offset of offsets) {
      const label=element("span","",time(offset));label.style.left=100*(offset-from)/(to-from)+"%";ruler.append(label);
    }
    const cursor=element("i","ruler-cursor");cursor.id="ruler-cursor";cursor.setAttribute("aria-hidden","true");
    cursor.style.left=clamp((active().cursor/duration-from)/(to-from),0,1)*100+"%";ruler.append(cursor);
  }
  function paintCursor() {
    const {from,to,cursor,origin}=active(),fraction=cursor/data().span;
    const pos=(fraction-from)/(to-from);
    const originPos=dataset==="event"?(data().epicenter.originSeconds/data().span-from)/(to-from):-1;
    byId("catalog-key").hidden=dataset!=="event"||!origin;
    for (const lane of canvases) {
      lane.cursor.hidden=pos<0||pos>1;lane.cursor.style.left=clamp(pos,0,1)*100+"%";
      lane.origin.hidden=!origin||originPos<0||originPos>1;lane.origin.style.left=clamp(originPos,0,1)*100+"%";
    }
    if (byId("ruler-cursor")) byId("ruler-cursor").style.left=clamp(pos,0,1)*100+"%";
    byId("scrub").value=cursor;
    const readout=time(fraction);
    byId("clock").textContent=readout; byId("scrub").setAttribute("aria-valuetext",readout+" PST sample time");
    drawRowSymbols();
    if (dataset==="capture" && lastMapBin!==dataset+"."+Math.floor(fraction*data().binCount) && !mapFrame) {
      mapFrame=requestAnimationFrame(()=>{mapFrame=0;paintMap();});
    }
  }
  function centerWindow() {
    const state=active(),factor=Math.pow(.5,state.timeLevel),position=state.cursor/data().span;
    state.from=clamp(position-factor/2,0,1-factor);state.to=state.from+factor;
  }
  function zoomTime(direction) {
    active().timeLevel=clamp(active().timeLevel+direction,0,5);
    centerWindow();paintTraces();
  }
  function seek(seconds,stop=true) {
    if (stop&&playing) pause();
    const state=active(); state.cursor=clamp(seconds,0,data().span);
    const fraction=state.cursor/data().span;
    if (fraction<state.from||fraction>state.to) { centerWindow();paintTraces(); }
    else paintCursor();
  }
  function pause() {
    playing=false;cancelAnimationFrame(playFrame);
    byId("play").setAttribute("aria-pressed","false");byId("play-label").textContent="Play";
  }
  function togglePlay() {
    if (playing) { pause();return; }
    if (active().cursor>=data().span) seek(0);
    playing=true;playStart=performance.now();playOffset=active().cursor;
    byId("play").setAttribute("aria-pressed","true");byId("play-label").textContent="Pause";
    let last=0;
    function advance(now) {
      if (!playing) return;
      const next=playOffset+(now-playStart)/1000;
      if (next>=data().span) {seek(data().span,false);pause();return;}
      if (now-last>=65) { seek(next,false);last=now; }
      playFrame=requestAnimationFrame(advance);
    }
    playFrame=requestAnimationFrame(advance);
  }
  function applyPaneWidth(requested=paneWidths[view] ?? defaultWidths[view]) {
    const width=book.getBoundingClientRect().width;
    if (!width) return;
    const minimum=Math.min(40,Math.max(14,Math.ceil(181/width*100)));
    const maximum=Math.max(minimum,Math.min(78,Math.floor((width-276)/width*100)));
    const percent=clamp(requested,minimum,maximum);
    book.style.setProperty("--split",percent+"%");
    divider.setAttribute("aria-valuemin",minimum);
    divider.setAttribute("aria-valuemax",maximum);
    divider.setAttribute("aria-valuenow",Math.round(percent));
    divider.setAttribute("aria-valuetext","Map "+Math.round(percent)+" percent");
    return percent;
  }
  function resetPaneWidth() {
    delete paneWidths[view];
    applyPaneWidth();
  }
  divider.addEventListener("pointerdown",ev=>{
    if (ev.button!==0) return;
    ev.preventDefault();
    divider.focus({preventScroll:true});
    dividerDrag={id:ev.pointerId,offset:ev.clientX-divider.getBoundingClientRect().left};
    divider.setPointerCapture(ev.pointerId);
    sheet.classList.add("resizing");
  });
  divider.addEventListener("pointermove",ev=>{
    if (dividerDrag?.id!==ev.pointerId) return;
    const bounds=book.getBoundingClientRect();
    paneWidths[view]=applyPaneWidth((ev.clientX-bounds.left-dividerDrag.offset)/bounds.width*100);
  });
  function finishDivider() { dividerDrag=null;sheet.classList.remove("resizing"); }
  divider.addEventListener("lostpointercapture",finishDivider);
  divider.addEventListener("pointercancel",finishDivider);
  divider.addEventListener("dblclick",resetPaneWidth);
  divider.addEventListener("keydown",ev=>{
    const current=Number(divider.getAttribute("aria-valuenow"));
    const step=ev.shiftKey?5:2;
    const widths={ArrowLeft:current-step,ArrowRight:current+step,Home:0,End:100};
    if (ev.key==="Enter") resetPaneWidth();
    else if (Object.hasOwn(widths,ev.key)) paneWidths[view]=applyPaneWidth(widths[ev.key]);
    else return;
    ev.preventDefault();ev.stopPropagation();
  });
  function setView(next) {
    if (!["spread","map","wave"].includes(next)) return;
    closeNote();view=next;sheet.dataset.view=view;
    applyPaneWidth();
    for (const button of document.querySelectorAll("button[data-view]")) button.setAttribute("aria-pressed",button.dataset.view===view);
    buildAtlas();paintMap();locationState();
  }
  function setDataset(next) {
    if (next===dataset) return;
    pause();closeNote();dataset=next;paintSourceSlip();setView(view);
  }
  function selectStation(code,inspect=false,opener=null) {
    if (!data().stations.some(s=>s.code===code)) return;
    active().station=code;markSelection();paintMap();
    if (inspect) openNote("station",opener);
    else if (noteType==="station") showNote();
  }
  function openNote(kind,opener=null) {
    noteType=kind;noteOpener=opener||document.activeElement;showNote();
    if (opener) byId("fold-close").focus({preventScroll:true});
  }
  function closeNote(restore=false) {
    note.hidden=true;noteType="";
    if (restore&&noteOpener?.isConnected&&noteOpener.focus) noteOpener.focus({preventScroll:true});
    noteOpener=null;
  }
  function showNote() {
    const state=active(),isEvent=dataset==="event";
    const content=byId("note-content"); content.replaceChildren();note.hidden=false;
    let title,subtitle,tag,rows,action,actionLabel;
    if (noteType==="station") {
      const station=data().stations.find(s=>s.code===state.station);
      const ch=Object.fromEntries(Object.keys(component).map(axis=>[axis,data().traces[station.code+"."+axis]]));
      title="CI."+station.code;subtitle=station.name;tag="Station register";
      rows=[["Network","Caltech / USGS · CI"],["Position",station.lat.toFixed(5)+"° N, "+Math.abs(station.lon).toFixed(5)+"° W"],["Channels",Object.values(ch).map(t=>t.channel).join(" / ")],["Sample rate",ch.Z.sampleRateHz+" Hz"],["Units","Raw ADC counts"]];
      if (!isEvent) {
        for (const [axis,lane] of Object.entries(ch)) {
          const gap=lane.gaps[0];
          if (gap) rows.push([lane.channel+" sample gap",(gap[1]-gap[0]).toFixed(2)+" s"]);
        }
      }
      actionLabel=view==="wave"?"Locate on map":"Show station waveforms";
      action=()=>setView(view==="wave"?"map":"wave");
    } else if (noteType==="geography") {
      title="Map sources";subtitle="Station positions come from instrument metadata. The basemap is bundled for offline use.";tag="Geographic register";
      rows=[["Roads and coastline","U.S. Census TIGER/Line 2025"],["Place names","USGS GNIS"],["Relief","USGS 3DEP"],["Station network","Caltech / USGS · CI"]];
      if (isEvent) rows.push(["Epicenter","USGS ComCat · ci41581136"]);
      actionLabel="Close";action=()=>closeNote(true);
    } else if (isEvent) {
      const quake=data().epicenter;
      title="Manhattan Beach";subtitle="Reviewed external catalog event, 5 km southwest of Manhattan Beach, California.";tag="USGS catalog";
      rows=[["Event",quake.eventId],["Magnitude / depth","M5.0 / 12.8 km"],["Origin","09:30:29.730 PST"],["Position",quake.lat.toFixed(5)+"° N, "+Math.abs(quake.lon).toFixed(5)+"° W"],["Native event / pick","None carried"],["Intensity field","Unavailable"]];
      actionLabel=state.origin?"Hide catalog origin on traces":"Mark catalog origin on traces";
      action=()=>{
        state.origin=!state.origin;
        const at=quake.originSeconds/data().span;
        if (state.origin&&(at<state.from||at>state.to)) {state.timeLevel=0;centerWindow();}
        setView("wave");
      };
    } else {
      const gap=data().receiptGap;
      title="Receiver gap";subtitle="Elapsed host time between capture grants. Each channel retains its own sample gap.";tag="Retained recording";
      rows=[["Feed","EarthScope SeedLink"],["Host receipt gap",gap.seconds.toFixed(2)+" s"],["Host clock","Unqualified"],["Interval",gap.start+"–"+gap.end+" PST"],["Waveform clock","miniSEED sample time"],["Native source","Association unconfigured"]];
      actionLabel="Inspect channel gaps";action=()=>{ setView("wave");selectStation(state.station,true); };
    }
    note.setAttribute("aria-label",tag+" details");
    content.append(element("span","note-kicker",tag),element("h3","",title),element("p","",subtitle));
    const facts=element("dl");for(const [k,v] of rows) facts.append(element("dt","",k),element("dd","",v));content.append(facts);
    const button=element("button","note-action",actionLabel);button.type="button";button.addEventListener("click",action);content.append(button);
  }
  function traceSeek(ev) {
    if (!drag||drag.id!==ev.pointerId) return;
    const box=drag.plot.getBoundingClientRect();
    const fraction=active().from+clamp((ev.clientX-box.left)/box.width,0,1)*(active().to-active().from);
    seek(fraction*data().span);
  }
  const stations=byId("stations");
  stations.addEventListener("pointerdown",ev=>{
    const plot=ev.target.closest(".plot"); if(!plot||ev.button!==0) return;
    drag={id:ev.pointerId,plot};plot.setPointerCapture(ev.pointerId);selectStation(plot.dataset.station);traceSeek(ev);
  });
  stations.addEventListener("pointermove",traceSeek);
  stations.addEventListener("pointerup",ev=>{if(drag?.id===ev.pointerId){traceSeek(ev);drag=null;}});
  stations.addEventListener("pointercancel",()=>{drag=null;});
  byId("recording").addEventListener("change",ev=>setDataset(ev.target.value));
  for (const button of document.querySelectorAll("button[data-view]")) button.addEventListener("click",()=>setView(button.dataset.view));
  byId("map-plus").addEventListener("click",()=>changeMapScale(1));
  byId("map-minus").addEventListener("click",()=>changeMapScale(-1));
  byId("map-fit").addEventListener("click",fitMap);
  byId("time-plus").addEventListener("click",()=>zoomTime(1));
  byId("time-minus").addEventListener("click",()=>zoomTime(-1));
  byId("play").addEventListener("click",togglePlay);
  byId("scrub").addEventListener("input",ev=>seek(Number(ev.target.value)));
  byId("source-slip").addEventListener("click",ev=>openNote("source",ev.currentTarget));
  byId("origin-key").addEventListener("click",ev=>openNote("source",ev.currentTarget));
  byId("basemap-key").addEventListener("click",ev=>openNote("geography",ev.currentTarget));
  byId("fold-close").addEventListener("click",()=>closeNote(true));
  byId("keys").addEventListener("click",()=>{workspace.open=false;keys.showModal();});
  document.addEventListener("pointerdown",ev=>{if(workspace.open&&!workspace.contains(ev.target)) workspace.open=false;});
  byId("close-keys").addEventListener("click",()=>keys.close());
  keys.addEventListener("click",ev=>{if(ev.target===keys){const r=keys.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)keys.close();}});
  document.addEventListener("keydown",ev=>{
    if (ev.altKey||ev.metaKey||ev.ctrlKey||keys.open) return;
    const key=ev.key.toLowerCase();
    if (key==="?") {ev.preventDefault();keys.showModal();return;}
    if (key==="escape") {if(workspace.open){workspace.open=false;workspace.querySelector("summary").focus();}else closeNote(true);return;}
    if (ev.target.matches("select")||workspace.open) return;
    const stationIndex=Number(key)-1;
    if (/^[123]$/.test(key)) {ev.preventDefault();selectStation(orderedStations()[stationIndex].code,true,document.activeElement);return;}
    const modes={s:"spread",m:"map",w:"wave"};
    if (modes[key]) {ev.preventDefault();setView(modes[key]);return;}
    if (key==="e") {ev.preventDefault();openNote("source",document.activeElement);return;}
    if (key==="["||key==="]") {ev.preventDefault();setDataset(dataset==="event"?"capture":"event");return;}
    if (key===" "&&!ev.target.closest("button,a,summary,[role=separator]")) {ev.preventDefault();togglePlay();return;}
    if (key==="arrowleft"||key==="arrowright") {ev.preventDefault();seek(active().cursor+(key==="arrowleft"?-1:1)*(ev.shiftKey?10:1));return;}
    if (key==="+"||key==="="||key==="-") {ev.preventDefault();zoomTime(key==="-"?-1:1);return;}
    if (key==="0") {ev.preventDefault();active().timeLevel=0;centerWindow();paintTraces();fitMap();}
  });
  const layout=new ResizeObserver(entries=>{
    if(entries.some(entry=>entry.target===book)) applyPaneWidth();
    renderRuler();requestTethers();
  });
  layout.observe(book);layout.observe(byId("atlas-pane"));
  paintSourceSlip();setView(view);pause();
})();
