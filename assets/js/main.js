(function(){
  var f=document.getElementById('quoteForm');
  if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(n){var el=f.elements[n];return el?el.value.trim():'';};
    var err=document.getElementById('formErr');
    if(!v('name')||!v('phone')||!v('location')||!v('job')){err.hidden=false;return;}
    err.hidden=true;
    var lines=['Quote request for LC Clearing','Name: '+v('name'),'Phone: '+v('phone'),'Property: '+v('location'),'Job: '+v('job')];
    if(v('size')) lines.push('Size: '+v('size'));
    if(v('time')) lines.push('Timeframe: '+v('time'));
    if(v('details')) lines.push('Details: '+v('details'));
    var isiOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    var body=encodeURIComponent(lines.join('\n'));
    window.location.href='sms:+12706228954'+(isiOS?'&':'?')+'body='+body;
  });
})();
