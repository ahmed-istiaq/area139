/* Ahmed's MedJournal: Aurora glass behaviour. Everything here is optional decoration. */
(function(){
 'use strict';
 var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 function ready(f){d.readyState==='loading'?d.addEventListener('DOMContentLoaded',f):f()}
 ready(function(){
  /* living background */
  if(!d.querySelector('.aur-bg')){var bg=d.createElement('div');bg.className='aur-bg';bg.setAttribute('aria-hidden','true');bg.innerHTML='<i></i><i></i><i></i>';d.body.insertBefore(bg,d.body.firstChild)}

  /* soft light that follows the pointer (mouse only) */
  if(fine&&!reduce){
   var cur=d.createElement('div');cur.className='aur-cursor';cur.setAttribute('aria-hidden','true');d.body.appendChild(cur);
   var tx=0,ty=0,raf=0;
   addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;tx=e.clientX;ty=e.clientY;cur.classList.add('on');if(!raf)raf=requestAnimationFrame(function(){raf=0;cur.style.transform='translate3d('+tx+'px,'+ty+'px,0)'})},{passive:true});
   d.addEventListener('pointerleave',function(){cur.classList.remove('on')});
  }

  /* spotlight on cards and panels, 3D tilt on note cards */
  var SPOT='.note-card,.qb-group,.aur-tile';
  d.addEventListener('pointermove',function(e){
   var el=e.target.closest&&e.target.closest(SPOT);if(!el)return;
   var r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
   el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px');
   if(fine&&!reduce&&e.pointerType==='mouse'&&el.classList.contains('note-card')&&!el.closest('.qb-group,#adminModal')){
    el.classList.add('aur-tilt');
    el.style.setProperty('--ry',((x/r.width-.5)*9).toFixed(2)+'deg');
    el.style.setProperty('--rx',((.5-y/r.height)*7).toFixed(2)+'deg');
   }
  },{passive:true});
  d.addEventListener('pointerout',function(e){var el=e.target.closest&&e.target.closest('.note-card.aur-tilt');if(el&&!el.contains(e.relatedTarget)){el.classList.remove('aur-tilt');el.style.removeProperty('--rx');el.style.removeProperty('--ry')}});
  d.addEventListener('pointerdown',function(e){var el=e.target.closest&&e.target.closest(SPOT);if(!el||e.pointerType==='mouse')return;var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});

  /* hero: ECG line, floating glow dots, typing line */
  var body=d.querySelector('.stitch-card-body');
  if(body&&!body.querySelector('.aur-ecg')){
   var beat='h70 q10 -14 20 0 h22 l8 6 l12 -58 l14 74 l8 -22 h28 q18 -22 36 0 h70',p='M0 70',i;for(i=0;i<4;i++)p+=beat;
   var s=d.createElement('div');s.innerHTML='<svg class="aur-ecg" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><linearGradient id="aurEcgG" x1="0" x2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset=".6" stop-color="#a78bfa"/><stop offset="1" stop-color="#34d399"/></linearGradient></defs><path class="b" d="'+p+'"/><path class="r" pathLength="1000" d="'+p+'"/></svg><i class="aur-orb" style="left:46%;top:14%"></i><i class="aur-orb o2" style="right:34%;top:60%"></i><i class="aur-orb o3" style="left:12%;bottom:24%"></i>';
   var ecg=s.firstChild,grid=body.querySelector('.grid'),host=grid&&grid.parentNode;s.removeChild(ecg);
   if(host)host.insertBefore(ecg,grid);else body.insertBefore(ecg,body.firstChild);
   while(s.lastChild)body.insertBefore(s.lastChild,body.firstChild);
   var h1=body.querySelector('h1');
   if(h1&&h1.parentNode){
    var t=d.createElement('div');t.className='aur-type';t.setAttribute('aria-hidden','true');t.innerHTML='<span>Your library for</span><b></b><i class="aur-caret"></i>';
    h1.parentNode.insertBefore(t,h1.nextSibling);
    var words=['anatomy atlases','physiology mechanisms','biochemical pathways','histology slides','question banks','ward clinical pearls'],w=t.querySelector('b'),wi=0,ci=0,del=false;
    if(reduce){w.textContent=words[0];t.querySelector('.aur-caret').style.display='none'}
    else (function tick(){var word=words[wi];ci+=del?-1:1;w.textContent=' '+word.slice(0,ci);var wait=del?36:70;
     if(!del&&ci===word.length){del=true;wait=1500}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;wait=300}
     setTimeout(tick,wait)})();
   }
  }

  /* sections glide in as they scroll into view */
  if('IntersectionObserver' in window&&!reduce){
   var targets=[].slice.call(d.querySelectorAll('.category-block,#anatomy-vault,#about-site,.pf-card,footer>div'));
   if(targets.length){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.06});
    targets.forEach(function(el){var r=el.getBoundingClientRect();if(r.top>innerHeight*.9){el.classList.add('aur-rv');io.observe(el)}});
    d.documentElement.classList.add('aur-js');
    setTimeout(function(){targets.forEach(function(el){el.classList.add('in')})},6000); /* safety net */
   }
  }
 });
})();

/* Real aurora: flowing light curtains drawn on a small canvas (cheap, blurred by CSS). */
(function(){
 'use strict';
 var d=document;
 function start(){
  var bg=d.querySelector('.aur-bg');if(!bg||bg.querySelector('canvas.aur-wave'))return;
  var cv=d.createElement('canvas');cv.className='aur-wave';cv.setAttribute('aria-hidden','true');bg.insertBefore(cv,bg.firstChild);
  var ctx=cv.getContext('2d');if(!ctx)return;
  var phone=matchMedia('(max-width:760px)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var SC=phone?0.16:0.22,W=0,H=0;
  var RIB=[{c:[45,212,191],y:.30,a:.9,s:.55,p:0,h:.34},{c:[56,189,248],y:.38,a:.75,s:.40,p:2.1,h:.30},{c:[139,92,246],y:.26,a:.8,s:.30,p:4.0,h:.30},{c:[52,211,153],y:.44,a:.55,s:.62,p:1.2,h:.24}];
  if(phone)RIB.length=3;
  function size(){W=Math.max(80,Math.round(innerWidth*SC));H=Math.max(80,Math.round(innerHeight*SC));cv.width=W;cv.height=H}
  size();addEventListener('resize',size);
  function frame(t){
   t=t/1000;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
   for(var k=0;k<RIB.length;k++){var r=RIB[k],step=2;
    for(var x=0;x<W;x+=step){
     var u=x/W,
      wave=Math.sin(u*5.2+t*r.s+r.p)*.07+Math.sin(u*11+t*r.s*1.7+r.p*2)*.032+Math.sin(u*2.1-t*r.s*.6+r.p)*.06,
      y0=(r.y+wave)*H,
      ray=.55+.45*Math.sin(u*47+t*.9+r.p*3)*Math.sin(u*19-t*.5+k),
      bright=(.5+.5*Math.sin(u*3.3+t*r.s*.8+r.p))*r.a*ray,
      hh=r.h*H*(.8+.4*Math.sin(u*7+t*.4+k));
     var g=ctx.createLinearGradient(0,y0-hh,0,y0+hh*.25);
     g.addColorStop(0,'rgba('+r.c+',0)');g.addColorStop(.72,'rgba('+r.c+','+(bright*.5).toFixed(3)+')');g.addColorStop(.9,'rgba('+r.c+','+(bright*.85).toFixed(3)+')');g.addColorStop(1,'rgba('+r.c+',0)');
     ctx.fillStyle=g;ctx.fillRect(x,y0-hh,step+.5,hh*1.25);
    }
   }
  }
  if(reduce){frame(6000);return}
  var last=0,run=true;
  function loop(ts){if(!run)return;if(ts-last>33){last=ts;frame(ts)}requestAnimationFrame(loop)}
  d.addEventListener('visibilitychange',function(){run=!d.hidden;if(run)requestAnimationFrame(loop)});
  requestAnimationFrame(loop);
 }
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else setTimeout(start,0);
})();
