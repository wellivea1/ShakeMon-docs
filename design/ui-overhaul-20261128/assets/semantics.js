/* Semantic roles shared by the alert card, instrument previews and component reference. */
(() => {
  const day={surface:'#eff1eb',field:'#fcfcf6',ink:'#23362d',muted:'#52645d',line:'#b4c1b9',focus:'#1c6688',station:'#235953',catalog:'#924521',model:'#405e82',observation:'#4a6555',z:'#214f60',n:'#8b492e',e:'#506e54',cursor:'#a34e22',gap:'#d9dfd7'};
  const night={surface:'#212a2b',field:'#172222',ink:'#e2e9df',muted:'#a6b7b0',line:'#445550',focus:'#89c7df',station:'#a1d9c0',catalog:'#efab7e',model:'#a4c5e5',observation:'#bcceb0',z:'#9cced8',n:'#e3b093',e:'#a4cea7',cursor:'#f1bc7c',gap:'#34433d'};
  const alerts={
    quiet:{title:'No active alert',icon:'quiet'},
    issued:{title:'Test alert issued',detail:'Revision 1 · Expires 09:31:00 PST',icon:'issue'},
    updated:{title:'Test alert updated',detail:'Revision 2 · Expires 09:31:15 PST',icon:'update'},
    cancelled:{title:'Test alert cancelled',detail:'Revision 3 · Cancelled 09:30:56 PST',icon:'cancel'},
    expired:{title:'Test alert expired',detail:'Revision 2 · Expired 09:31:15 PST',icon:'expire'}
  };
  function alertIcon(canvas,type){
    const dpr=window.devicePixelRatio||1, size=18;
    canvas.width=Math.round(dpr*size);canvas.height=Math.round(dpr*size);
    const c=canvas.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.lineWidth=1.55;c.lineCap='round';c.lineJoin='round';
    c.fillStyle=c.strokeStyle=type==='issue'||type==='update'?'#ffd7ab':'#d0e2d5';
    c.beginPath();
    if(type==='issue'||type==='update'){
      c.moveTo(9,2);c.lineTo(16,9);c.lineTo(9,16);c.lineTo(2,9);c.closePath();c.stroke();c.beginPath();
      if(type==='issue'){c.moveTo(9,5.5);c.lineTo(9,9.5);c.stroke();c.fillRect(8.2,11.4,1.6,1.6);}
      else{c.moveTo(6.2,10.2);c.lineTo(9,7.3);c.lineTo(11.8,10.2);c.stroke();}
    }else{
      c.arc(9,9,5.8,0,2*Math.PI);c.stroke();c.beginPath();
      if(type==='cancel'){c.moveTo(5.4,12.6);c.lineTo(12.6,5.4);}
      if(type==='expire'){c.moveTo(9,5);c.lineTo(9,9);c.lineTo(12,10.5);}
      c.stroke();
    }
  }
  function showAlert(nodes,state){
    if(!Object.hasOwn(alerts,state))state='quiet';
    const entry=alerts[state];
    nodes.scope.textContent=state==='quiet'?'SHAKEMON · HISTORICAL REPLAY':'DESIGN SIMULATION · LOCAL ONLY';
    nodes.title.textContent=entry.title;
    nodes.meta.textContent=entry.detail||'Manhattan Beach · 28 November 2026';
    nodes.card.dataset.active=state==='issued'||state==='updated'?'yes':'no';
    nodes.card.dataset.state=state;
    alertIcon(nodes.icon,entry.icon);
  }
  window.SMStyle={day,night,alerts,showAlert};
})();
