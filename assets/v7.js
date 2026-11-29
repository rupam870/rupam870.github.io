/* v7: click a highlighted word → its photos open big; peeking wordmark in the nav */
(function(){
  /* ---------- photo viewer ---------- */
  var box=document.createElement('div');box.className='pv';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Photo');box.hidden=true;
  box.innerHTML='<button class="pv-x" type="button" aria-label="Close">×</button>'+
    '<button class="pv-nav prev" type="button" aria-label="Previous photo">←</button>'+
    '<figure class="pv-card"><span class="pv-tape"></span><img alt=""><figcaption><b></b><span class="pv-n"></span></figcaption></figure>'+
    '<button class="pv-nav next" type="button" aria-label="Next photo">→</button>';
  document.body.appendChild(box);
  var img=box.querySelector('img'),cap=box.querySelector('figcaption b'),cnt=box.querySelector('.pv-n'),card=box.querySelector('.pv-card'),list=[],i=0,last=null;
  function show(){var it=list[i];card.classList.remove('in');void card.offsetWidth;img.src=it.src;img.alt=it.cap;cap.textContent=it.cap;cnt.textContent=list.length>1?(i+1)+' / '+list.length:'';
    card.style.setProperty('--r',((i%2?1:-1)*(1.5+i%3))+'deg');card.classList.add('in');box.classList.toggle('multi',list.length>1);}
  window.__openPeek=function(key){var all=window.__peekSets?window.__peekSets():{};list=all[key]||[];if(!list.length)return;i=0;last=document.activeElement;box.hidden=false;
    requestAnimationFrame(function(){box.classList.add('on');});document.documentElement.classList.add('pv-lock');show();box.querySelector('.pv-x').focus();};
  function close(){box.classList.remove('on');document.documentElement.classList.remove('pv-lock');setTimeout(function(){box.hidden=true;},250);if(last&&last.focus)last.focus();}
  function step(d){if(list.length<2)return;i=(i+d+list.length)%list.length;show();}
  box.addEventListener('click',function(e){if(e.target===box)close();});
  box.querySelector('.pv-x').addEventListener('click',close);
  box.querySelector('.prev').addEventListener('click',function(){step(-1);});
  box.querySelector('.next').addEventListener('click',function(){step(1);});
  addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
  var sx=0;box.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
  box.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)step(dx<0?1:-1);});

  /* ---------- peeking wordmark in the nav (uses the main font) ---------- */
  function wm(){var n=document.querySelector('.top .name');if(!n||n.querySelector('.wm'))return;
    n.setAttribute('aria-label','Rupam Gumber, home');
    n.innerHTML='<svg class="wm wm-stamp" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><defs><mask id="wm-m"><rect width="64" height="64" fill="#fff"/><g fill="#000"><circle cx="2.00" cy="2.00" r="2.6"/><circle cx="2.00" cy="62.00" r="2.6"/><circle cx="2.00" cy="2.00" r="2.6"/><circle cx="62.00" cy="2.00" r="2.6"/><circle cx="10.57" cy="2.00" r="2.6"/><circle cx="10.57" cy="62.00" r="2.6"/><circle cx="2.00" cy="10.57" r="2.6"/><circle cx="62.00" cy="10.57" r="2.6"/><circle cx="19.14" cy="2.00" r="2.6"/><circle cx="19.14" cy="62.00" r="2.6"/><circle cx="2.00" cy="19.14" r="2.6"/><circle cx="62.00" cy="19.14" r="2.6"/><circle cx="27.71" cy="2.00" r="2.6"/><circle cx="27.71" cy="62.00" r="2.6"/><circle cx="2.00" cy="27.71" r="2.6"/><circle cx="62.00" cy="27.71" r="2.6"/><circle cx="36.29" cy="2.00" r="2.6"/><circle cx="36.29" cy="62.00" r="2.6"/><circle cx="2.00" cy="36.29" r="2.6"/><circle cx="62.00" cy="36.29" r="2.6"/><circle cx="44.86" cy="2.00" r="2.6"/><circle cx="44.86" cy="62.00" r="2.6"/><circle cx="2.00" cy="44.86" r="2.6"/><circle cx="62.00" cy="44.86" r="2.6"/><circle cx="53.43" cy="2.00" r="2.6"/><circle cx="53.43" cy="62.00" r="2.6"/><circle cx="2.00" cy="53.43" r="2.6"/><circle cx="62.00" cy="53.43" r="2.6"/><circle cx="62.00" cy="2.00" r="2.6"/><circle cx="62.00" cy="62.00" r="2.6"/><circle cx="2.00" cy="62.00" r="2.6"/><circle cx="62.00" cy="62.00" r="2.6"/></g></mask></defs><g mask="url(#wm-m)"><rect x="2" y="2" width="60" height="60" fill="#F2E5CB"/><g stroke="#26241F" stroke-width="3.4"><circle cx="22.5" cy="25" r="8.6" fill="#FFFDF7"/><circle cx="41.5" cy="25" r="8.6" fill="#FFFDF7"/></g><g class="pp" data-cx="22.5" data-cy="25" transform="translate(3 1)"><circle cx="22.5" cy="25" r="4.2" fill="#26241F"/><circle cx="21.2" cy="23.4" r="1.3" fill="#FFFDF7"/></g><g class="pp" data-cx="41.5" data-cy="25" transform="translate(2 1)"><circle cx="41.5" cy="25" r="4.2" fill="#26241F"/><circle cx="40.2" cy="23.4" r="1.3" fill="#FFFDF7"/></g><path d="M-2 64 V41 Q32 27 66 41 V64 Z" fill="#7E9A3E"/></g></svg>';n.setAttribute('aria-label','Rupam, home');n.setAttribute('data-cursor','');}
  wm();
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* hover the stamp: it gets dizzy. pupils whirl round, then the eyes turn into spinning spirals (comic style) */
  function spiral(cx,cy){var d='',n=60;for(var i=0;i<=n;i++){var t=i/n*Math.PI*2*2.1,r=.3+i/n*6.1,x=cx+Math.cos(t)*r,y=cy+Math.sin(t)*r;d+=(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);}
    return '<g class="sp" style="transform-origin:'+cx+'px '+cy+'px"><path d="'+d+'" fill="none" stroke="#26241F" stroke-width="1.25" stroke-linecap="round"/></g>';}
  function dizzyWire(){document.querySelectorAll('.wm-stamp').forEach(function(sv){if(sv.dataset.dz)return;sv.dataset.dz=1;
    var host=sv.closest('a')||sv,g=sv.querySelector('[mask]')||sv;var tmp=document.createElementNS('http://www.w3.org/2000/svg','g');tmp.innerHTML=spiral(22.5,25)+spiral(41.5,25);
    var grass=g.querySelector('path:last-of-type');[].slice.call(tmp.childNodes).forEach(function(n){g.insertBefore(n,grass);});
    var raf=0,t0=0,timer=0;
    function whirl(now){if(!t0)t0=now;var a=(now-t0)/1000*Math.PI*2*2.4;sv.querySelectorAll('.pp').forEach(function(pp,i){var r=3.3,ph=i?Math.PI:0;pp.setAttribute('transform','translate('+(Math.cos(a+ph)*r).toFixed(2)+' '+(Math.sin(a+ph)*r).toFixed(2)+')');});raf=requestAnimationFrame(whirl);}
    host.addEventListener('mouseenter',function(){if(RM)return;sv.classList.add('dizzy');t0=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(whirl);clearTimeout(timer);timer=setTimeout(function(){sv.classList.add('spiral');},650);});
    host.addEventListener('mouseleave',function(){sv.classList.remove('dizzy','spiral');clearTimeout(timer);cancelAnimationFrame(raf);raf=0;});
  });}
  dizzyWire();
  /* the stamp's eyes follow your cursor */
  if(!RM)addEventListener('pointermove',function(e){document.querySelectorAll('.wm-stamp:not(.dizzy)').forEach(function(sv){var r=sv.getBoundingClientRect();if(!r.width)return;var k=r.width/64;
    sv.querySelectorAll('.pp').forEach(function(g){var cx=r.left+(+g.dataset.cx)*k,cy=r.top+(+g.dataset.cy)*k,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy)||1,m=3.6*Math.min(1,d/140);
      g.setAttribute('transform','translate('+(dx/d*m).toFixed(2)+' '+(dy/d*m).toFixed(2)+')');});});},{passive:true});
  if(!RM)addEventListener('pointermove',function(e){document.querySelectorAll('.wm .eye').forEach(function(el){var r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,m=r.width*.22,k=Math.min(1,d/160);
    el.firstChild.style.transform='translate('+(dx/d*m*k).toFixed(2)+'px,'+(dy/d*m*k).toFixed(2)+'px)';});},{passive:true});
})();

/* videos: load and play only while visible */
(function(){if(!('IntersectionObserver' in window))return;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
    if(e.isIntersecting){if(v.preload==='none')v.preload='auto';if(!RM){var p=v.play();if(p&&p.catch)p.catch(function(){});}}else if(!v.paused)v.pause();});},{rootMargin:'200px 0px'});
  function scan(){document.querySelectorAll('video[data-ap]:not([data-apw])').forEach(function(v){v.setAttribute('data-apw','');io.observe(v);});}
  scan();new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
})();
