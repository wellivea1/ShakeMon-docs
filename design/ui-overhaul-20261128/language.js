(() => {
  'use strict';
  const S=SMDesign, style=SMStyle, $=id=>document.getElementById(id);
  const library=[
    ['location','Station location','10 px · outline','station','location','An unfilled triangle with a continuous 1.5 px edge.','The station position is known. The view has no sample-time cursor.'],
    ['recorded','Recorded station','10 px · solid','station','available','An upright triangle with a solid interior and a contrasting halo.','All three component bins contain samples at the cursor.'],
    ['partial','Partial coverage','10 px · half fill','station','partial','Fill the left half of the triangle. Keep the outline complete.','One or two of the three component bins contain samples. Inspect the channels to identify which.'],
    ['gap','Sample gap','10 px · inner bar','station','gap','Draw a short horizontal bar inside the open triangle.','None of the station’s three component bins contains samples at this time.'],
    ['clock','Stale feed','7 px clock badge','station','location','Attach a small clock at the upper right of the mark.','Use a stale indicator only when the feed has a reported age and its freshness policy marks it stale.'],
    ['group','Station cluster','15 px · count','cluster','','Round a count box by 2 px. Keep the count legible at map scale.','A proposed low-zoom group for dense networks. The count represents distinct stations. The three-station recordings display individual marks.'],
    ['catalog','External origin','13 px · diamond','catalog','','Use an open diamond with a centre dot.','The morning map uses the reviewed CI/USGS catalog origin. Its source appears on selection.'],
    ['source','ShakeMon source','14 px · reticle','source','','Use a ring with four projecting axis ticks.','Reserve this mark for an associated ShakeMon source. Neither recording produced one.'],
    ['observed','Observed motion','8 px · square','observation','','A small solid square anchors the measurement at its station.','Use for a measured ground-motion value with quantity, units, channel or combination, and sample time. Raw counts alone do not supply that value.']
  ];
  const stateNames={quiet:'Recorded quiet state',issued:'Issue',updated:'Update',cancelled:'Cancellation',expired:'Expiry'};
  let tab='map',palette='day',key='recorded',selected=false,stale=false,frame='event',site='RPV',cursor=.53,alert='quiet',mapSite='PDR';
  const available=()=>style[palette];
  const menuEntries=document.querySelectorAll('[data-view]');
  const urlView=new URLSearchParams(location.search).get('view');
  if(['waves','alerts','controls'].includes(urlView))tab=urlView;
  function drawGlyph(canvas,item,enlarged=false){
    const r=canvas.getBoundingClientRect();if(r.width===0)return;
    const dpr=devicePixelRatio||1;canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);
    const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
    const [name,,,kind,state]=item,p=available();
    const color=kind==='catalog'?p.catalog:kind==='source'?p.model:kind==='observation'?p.observation:p.station;
    S.symbol(ctx,r.width/2,r.height/2,{kind,state,count:3,ink:color,back:p.field,focus:p.focus,
      selected:enlarged&&selected,quality:(name==='clock'||(enlarged&&stale&&kind==='station'))?'stale':undefined,size:enlarged?(selected?26:31):10});
  }
  function buildMarks(){
    const list=$('marks');list.replaceChildren();
    library.forEach(item=>{
      const [name,title,dimensions]=item;const row=document.createElement('button');row.type='button';row.className='markRow';row.dataset.key=name;row.setAttribute('aria-pressed',name===key);
      const c=document.createElement('canvas');c.className='glyph';c.setAttribute('aria-hidden','true');
      const b=document.createElement('b');b.textContent=title;const size=document.createElement('small');size.textContent=dimensions;
      row.append(c,b,size);row.onclick=()=>{key=name;updateInspector();};list.append(row);drawGlyph(c,item);
    });
    updateInspector();
  }
  function updateInspector(){
    const item=library.find(row=>row[0]===key);
    $('markTitle').textContent=item[1];$('geometry').textContent=item[5];$('meaning').textContent=item[6];
    const isStation=item[3]==='station';$('stale').disabled=!isStation||key==='clock';$('stale').checked=key==='clock'||(isStation&&stale);
    $('marks').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===key));
    drawGlyph($('enlarged'),item,true);
    paintSubstrates(item);
  }
  function paintSubstrates(item){
    const proof=$('substrateGrid');proof.replaceChildren();
    const surfaces=[['Day land','#f2eddf','day'],['Day water','#cddfdd','day'],['Night land','#283642','night'],['Night water','#101f2c','night']];
    surfaces.forEach(([name,background,mode])=>{
      const canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label',item[1]+' on '+name);proof.append(canvas);
      const rect=canvas.getBoundingClientRect(),dpr=devicePixelRatio||1,p=style[mode];
      if(!rect.width)return;
      canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);const c=canvas.getContext('2d');c.scale(dpr,dpr);
      c.fillStyle=background;c.fillRect(0,0,rect.width,rect.height);
      const kind=item[3],ink=kind==='catalog'?p.catalog:kind==='source'?p.model:kind==='observation'?p.observation:p.station;
      S.symbol(c,19,rect.height/2,{kind,state:item[4],ink,back:p.field,focus:p.focus,selected,quality:(item[0]==='clock'||(stale&&kind==='station'))?'stale':undefined});
      c.fillStyle=p.ink;c.font='11px "DM Sans",sans-serif';c.textBaseline='middle';c.fillText(name,37,rect.height/2);
    });
  }
  function mapMoment(){
    if(frame==='event')return {dataset:'event',fraction:.53};
    if(frame==='gap')return {dataset:'capture',fraction:.54};
    const rec=S.datasets.capture;
    for(let index=0;index<rec.binCount;index++){
      const f=(index+.5)/rec.binCount;
      const station=rec.stations.find(s=>S.coverage('capture',s.code,f)==='partial');
      if(station)return {dataset:'capture',fraction:f,station:station.code};
    }
    return {dataset:'capture',fraction:.54};
  }
  function drawMap(){
    const {dataset,fraction,station}=mapMoment(),set=S.datasets[dataset];
    if(!set.stations.some(s=>s.code===mapSite))mapSite=station||set.stations[0].code;
    const active=dataset==='event'&&$('mmi').checked;
    $('mmi').disabled=dataset!=='event';$('mapKey').hidden=!active;
    $('mapStamp').textContent=S.clock(dataset,fraction)+' PST · CI.'+mapSite+' · '+S.coverage(dataset,mapSite,fraction);
    const p=available();S.map($('proofMap'),{dataset,theme:{base:palette==='night'?'ink':'paper',station:p.station,event:p.catalog},cursor:fraction,selected:mapSite,spanKm:43,contours:active,
      center:dataset==='event'?[-118.407,33.874]:[-118.36,33.895],onSelect:code=>{mapSite=code;drawMap();}});
  }
  function waveRows(){
    const set=S.datasets.capture,p=available();const bins=set.traces[site+'.Z'].bins;
    const position=i=>Math.min(bins.length-1,Math.floor(i*bins.length));
    const coverage=['Z','N','E'].map(c=>set.traces[site+'.'+c].bins[position(cursor)]?'samples':'gap').join(' / ');
    $('channelNote').textContent='CI.'+site+' · '+S.clock('capture',cursor)+' PST · Z / N / E coverage: '+coverage+'. The hatched sample spans come from each channel’s recorded bins.';
    $('clock').textContent=S.clock('capture',cursor)+' PST';
    for(const c of ['Z','N','E']){
      const t=set.traces[site+'.'+c],row=$('row'+c);
      row.querySelector('.channel').textContent='CI.'+site;row.querySelector('small').textContent=t.channel;
      S.trace(row.querySelector('canvas'),{dataset:'capture',station:site,component:c,color:p[c.toLowerCase()],gridColor:p.line,gapColor:p.gap,cursor,cursorColor:p.cursor,
        onDomain:range=>{row.querySelector('.amplitude').innerHTML=range?range.max.toLocaleString('en-US')+'<br>'+range.min.toLocaleString('en-US'):'No samples';},
        onSeek:f=>{cursor=f;$('time').value=Math.round(f*1000);waveRows();}});
    }
    const receipt=set.receiptGap,block=$('receiptTrack').firstElementChild;block.style.left=receipt.startSeconds/set.span*100+'%';block.style.width=receipt.seconds/set.span*100+'%';
    $('timeAxis').replaceChildren(...S.timeTicks('capture',0,1).map(t=>{const n=document.createElement('span');n.style.left=t.position*100+'%';n.style.transform=t.position===0?'':'translateX(-50%)';n.textContent=S.clock('capture',t.fraction);return n;}));
  }
  function showAlert(){
    const buttons=$('alertStates').querySelectorAll('button');
    buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.state===alert));
    style.showAlert({scope:$('exampleScope'),title:$('exampleTitle'),icon:$('exampleIcon'),meta:$('exampleMeta'),card:$('exampleCard')},alert);
    $('exampleOpen').href='watch.html?view=details'+(alert==='quiet'?'':'&alert='+alert);
    $('alertFrame').textContent=alert==='quiet'?'Recorded state':'Authored state';
    S.map($('alertMap'),{dataset:'event',theme:palette==='night'?'ink':'marine',center:[-118.41,33.88],spanKm:42,stations:false,event:false,scaleBar:false});
  }
  function swatches(){
    const roles={station:'Station',catalog:'Catalog',model:'Native source',observation:'Observation',z:'Vertical',n:'North',e:'East',cursor:'Cursor',focus:'Focus',gap:'Gap'};const p=available();
    $('swatches').replaceChildren(...Object.entries(roles).map(([token,name])=>{const cell=document.createElement('div'),chip=document.createElement('i');chip.style.background=p[token];cell.append(chip,name+' '+p[token]);return cell;}));
  }
  function paint(){
    if(tab==='map'){buildMarks();drawMap();}
    if(tab==='waves')waveRows();
    if(tab==='alerts')showAlert();
    if(tab==='controls')swatches();
  }
  function show(next){
    tab=next;document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!==tab);
    menuEntries.forEach(b=>{if(b.dataset.view===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    $('footStatus').textContent={map:'Map points and geographic fields',waves:'Channel sample time and host receipt time',alerts:'Local alert lifecycle',controls:'Desktop interaction and visual tokens'}[tab];
    paint();
  }
  $('theme').onchange=e=>{palette=e.target.value;const p=available();Object.entries(p).forEach(([name,value])=>document.documentElement.style.setProperty('--'+name,value));document.documentElement.style.colorScheme=palette==='night'?'dark':'light';paint();};
  $('mapFrame').onchange=e=>{frame=e.target.value;mapSite=mapMoment().station||mapSite;drawMap();};$('mmi').onchange=drawMap;
  $('selected').onchange=e=>{selected=e.target.checked;updateInspector();};$('stale').onchange=e=>{stale=e.target.checked;updateInspector();};
  const stationMenu=$('station');S.datasets.capture.stations.forEach(s=>stationMenu.add(new Option(s.code+' · '+s.name,s.code)));stationMenu.value=site;
  stationMenu.onchange=e=>{site=e.target.value;waveRows();};$('time').oninput=e=>{cursor=Number(e.target.value)/1000;waveRows();};
  for(const component of ['Z','N','E']){
    const row=document.createElement('div');row.className='traceRow';row.id='row'+component;
    row.innerHTML='<div><b class="channel"></b><small></small></div><canvas></canvas><div class="amplitude"></div>';$('plotset').append(row);
  }
  Object.entries(stateNames).forEach(([id,label])=>{
    const b=document.createElement('button');b.className='stateRow';b.dataset.state=id;b.textContent=label;
    const meta=document.createElement('small');meta.textContent=id==='quiet'?'Recording':'Simulation';b.append(meta);
    b.onclick=()=>{alert=id;showAlert();};$('alertStates').append(b);
  });
  $('proofToggle').onclick=e=>{const b=e.currentTarget,now=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',now);$('demoStatus').textContent=now?'Expanded':'Collapsed';};
  menuEntries.forEach(b=>b.onclick=()=>show(b.dataset.view));show(tab);
  document.fonts.ready.then(()=>{if(tab==='map')buildMarks();});
})();
