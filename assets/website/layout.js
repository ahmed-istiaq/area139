/* Ahmed's MedJournal: new structure. Reads the existing filter chips, so every existing feature keeps working. */
(function(){
 'use strict';
 var d=document,$=function(i){return d.getElementById(i)};
 var PAL={books:'#fbbf24',anatomy:'#38bdf8',physiology:'#fb7185',biochemistry:'#2dd4bf',histology:'#a78bfa',others:'#818cf8'},CYC=['#f472b6','#34d399','#60a5fa','#fb923c','#c084fc'];
 var ART={anatomy:'torso',physiology:'ecg',biochemistry:'dna',histology:'microscope',others:'books',books:'stethoscope'};
 var BIG={anatomy:1},WIDE={others:1,books:1},FULL={histology:1};
 var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
 var BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function tabs(){return [].slice.call(d.querySelectorAll('.filter-tab[data-filter]'))}
 function activeSlug(){var t=tabs().filter(function(b){return b.classList.contains('bg-sky-500')})[0];return t?t.dataset.filter:'all'}
 function q(){var i=$('repositorySearch');return i?i.value.trim():''}
 function view(){return q()?'search':(activeSlug()==='all'?'home':'subject')}
 function block(slug){return d.querySelector('.category-block[data-category="'+(window.CSS&&CSS.escape?CSS.escape(slug):slug)+'"]')}
 function tabLabel(b){var s=b.querySelector('span');return (b.querySelector('.filter-tab-label')||s||b).textContent.trim()}
 function tabCount(b){var c=b.querySelector('.filter-count');return c?(parseInt(c.textContent,10)||0):0}
 function accent(slug,i){return PAL[slug]||CYC[i%CYC.length]}
 function iconOf(slug){var b=block(slug),s=b&&b.querySelector('.material-symbols-outlined');return s?s.textContent.trim():'folder'}
 function descOf(slug){var b=block(slug),p=b&&b.querySelector(':scope > div:first-child p');return p?p.textContent.trim():''}
 function thumbs(slug){var b=block(slug),out=[];if(!b)return '';[].slice.call(b.querySelectorAll('.note-card img')).forEach(function(im){var s=im.getAttribute('src');if(s&&out.length<3&&out.indexOf(s)<0)out.push(s)});return out.map(function(s){return '<img alt="" loading="lazy" decoding="async" src="'+esc(s)+'">'}).join('')}

 /* ---- hero art ---- */
 function heroArt(){var b=d.querySelector('.stitch-beam-card .stitch-card-body');if(!b||b.querySelector('.aur-hero-art'))return;var e=d.createElement('div');e.className='aur-hero-art';e.setAttribute('aria-hidden','true');e.innerHTML='<img class="h-heart" alt="" decoding="async" src="assets/website/img/art/heart.webp"><img class="h-steth" alt="" decoding="async" src="assets/website/img/art/stethoscope.webp">';b.insertBefore(e,b.firstChild)}
 function viewAll(){[].slice.call(d.querySelectorAll('#repositoryCarousels .category-block[data-category]')).forEach(function(b){if(b.querySelector('.aur-all'))return;var h=b.querySelector(':scope > div:first-child');if(!h)return;var a=d.createElement('a');a.className='aur-all';a.href='#/'+b.dataset.category;a.dataset.go=b.dataset.category;a.innerHTML='View all '+ARROW;var btns=h.querySelector(':scope > div:last-child');h.insertBefore(a,btns&&btns!==h.firstElementChild?btns:null)})}
 /* ---- bento ---- */
 var bentoSig='';
 function buildBento(){
  var host=$('aurBento');if(!host)return;
  var list=tabs().filter(function(b){return b.dataset.filter!=='all'});
  var sig=list.map(function(b){return b.dataset.filter+':'+tabCount(b)}).join('|');if(sig===bentoSig&&host.firstChild)return;bentoSig=sig;
  var total=list.reduce(function(n,b){return n+tabCount(b)},0);
  var html='<div class="aur-bh"><div><h2>Pick a subject</h2><p>'+total+' notes, atlases and question banks, sorted by subject.</p></div></div><div class="aur-grid">';
  list.forEach(function(b,i){var s=b.dataset.filter,n=tabCount(b),ac=accent(s,i),th=thumbs(s),cls='aur-tile'+(BIG[s]?' big':FULL[s]?' full':WIDE[s]?' wide':'');
   html+='<a class="'+cls+'" href="#/'+esc(s)+'" data-go="'+esc(s)+'" style="--ac:'+ac+';--i:'+i+'"><div class="aur-t-top"><span class="aur-t-ic"><span class="material-symbols-outlined">'+esc(iconOf(s))+'</span></span><span class="aur-t-n">'+n+(n===1?' POST':' POSTS')+'</span></div><div class="aur-t-b"><h3>'+esc(tabLabel(b))+'</h3>'+(descOf(s)?'<p>'+esc(descOf(s))+'</p>':'')+'<span class="aur-t-go">Open '+ARROW+'</span></div>'+(ART[s]?'<div class="aur-art a-'+ART[s]+'" aria-hidden="true"><img alt="" decoding="async" loading="lazy" src="assets/website/img/art/'+ART[s]+'.webp"></div>':(th?'<div class="aur-th">'+th+'</div>':''))+'</a>'});
  html+='<a class="aur-tile cta" href="https://t.me/medinote_139" target="_blank" rel="noopener noreferrer" style="--i:'+list.length+'"><svg class="tg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.6 19.6c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.1 13.1 1.2 11.6c-1.1-.3-1.1-1.1.2-1.6L20.5 2.6c.9-.3 1.7.2 1.4 1.7z"/></svg><div class="aur-t-b"><h3>New notes land on Telegram first</h3><p>Join the channel to get every new post the moment it is published.</p><span class="aur-t-go">Join the channel '+ARROW+'</span></div></a></div>';
  host.innerHTML=html;
 }

 /* ---- subject / search header ---- */
 function updateHead(v){
  var h=$('aurHead');if(!h)return;var s=activeSlug();
  if(v==='subject'){var b=tabs().filter(function(x){return x.dataset.filter===s})[0];if(!b)return;var ac=accent(s,0);
   h.style.setProperty('--ac',ac);h.querySelector('.aur-hi .material-symbols-outlined').textContent=iconOf(s);h.querySelector('h1').textContent=tabLabel(b);h.querySelector('p').textContent=tabCount(b)+(tabCount(b)===1?' post':' posts')}
  else if(v==='search'){var n=d.querySelectorAll('#repositoryCarousels .category-block:not(.hidden) .note-card:not(.hidden)').length;h.style.setProperty('--ac','#38bdf8');h.querySelector('.aur-hi .material-symbols-outlined').textContent='search';h.querySelector('h1').textContent='Results for \u201c'+q()+'\u201d';h.querySelector('p').textContent=n+(n===1?' post found':' posts found')}
 }

 /* ---- phone tab bar ---- */
 function updateTabs(v){var t=$('aurTabs');if(!t)return;var s=activeSlug();
  [].slice.call(t.querySelectorAll('[data-t]')).forEach(function(x){var k=x.dataset.t,on=(k==='home'&&v==='home')||(k==='search'&&v==='search')||(k==='qb'&&v==='subject'&&s==='others')||(k==='subjects'&&v==='subject'&&s!=='others');x.classList.toggle('on',on)})}

 /* ---- state sync ---- */
 var last='',first=true;
 function sync(){viewAll();
  var v=view();d.body.dataset.v=v;
  if(v==='home')buildBento();
  updateHead(v);updateTabs(v);
  var key=v+'|'+(v==='subject'?activeSlug():'');
  if(key!==last){
   if(!first)window.scrollTo({top:0,behavior:'smooth'});
   var want=v==='subject'?'#/'+activeSlug():(v==='home'?'#/':null);
   if(want&&location.hash!==want&&!(want==='#/'&&(location.hash===''||location.hash==='#')))try{history.pushState(null,'',want)}catch(_){}
   last=key;first=false;
  }
 }
 var raf=0;function queue(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;sync()})}

 function goHome(){var t=d.querySelector('.filter-tab[data-filter="all"]'),i=$('repositorySearch');if(i&&i.value){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}))}if(t)t.click();queue()}
 function goSubject(slug){var i=$('repositorySearch');if(i&&i.value){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}))}var t=tabs().filter(function(b){return b.dataset.filter===slug})[0];if(t)t.click();queue()}
 function fromHash(){var h=location.hash;if(h===''||h==='#')h='#/';var m=/^#\/([\w-]*)$/.exec(h);if(!m)return;var s=m[1];if(!s){if(view()!=='home')goHome()}else if(activeSlug()!==s||q())goSubject(s)}

 function ready(f){d.readyState==='loading'?d.addEventListener('DOMContentLoaded',f):f()}
 ready(function(){
  var car=$('repositoryCarousels'),dock=d.querySelector('section.sticky');if(!car)return;
  /* header strip for subject and search pages */
  var h=d.createElement('div');h.id='aurHead';h.innerHTML='<button type="button" class="aur-back">'+BACK+'<span>All subjects</span></button><div class="aur-ht"><span class="aur-hi"><span class="material-symbols-outlined">folder</span></span><div style="min-width:0"><h1></h1><p></p></div></div>';
  car.parentNode.insertBefore(h,car);
  /* bento home */
  var b=d.createElement('section');b.id='aurBento';b.setAttribute('aria-label','Subjects');car.parentNode.insertBefore(b,h);
  /* phone tab bar */
  var ic={home:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',grid:'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.4-1.1 1-1.1 1.8M12 17.2v.1"/>',tg:'<path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.1 0 1.4l4.7 1.5 1.8 5.6c.2.6.9.8 1.4.4l2.6-2.2 4.8 3.5c.6.4 1.4.1 1.5-.7l3-15.5c.2-.9-.6-1.5-1.4-1.2zM8.3 13.2l9.4-5.8-7.2 6.8"/>'};
  function svg(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic[k]+'</svg>'}
  var t=d.createElement('nav');t.id='aurTabs';t.setAttribute('aria-label','Main');
  t.innerHTML='<button type="button" data-t="home">'+svg('home')+'<span>Home</span></button><button type="button" data-t="subjects">'+svg('grid')+'<span>Subjects</span></button><button type="button" data-t="search">'+svg('search')+'<span>Search</span></button><button type="button" data-t="qb">'+svg('quiz')+'<span>Q. Bank</span></button><a href="https://t.me/medinote_139" target="_blank" rel="noopener noreferrer">'+svg('tg')+'<span>Telegram</span></a>';
  d.body.appendChild(t);
  t.addEventListener('click',function(e){var x=e.target.closest('[data-t]');if(!x)return;var k=x.dataset.t;
   if(k==='home')goHome();
   else if(k==='subjects'){goHome();setTimeout(function(){var g=$('repositoryCarousels');if(g)g.scrollIntoView({behavior:'smooth',block:'start'})},60)}
   else if(k==='qb')goSubject('others');
   else if(k==='search'){var i=$('repositorySearch');if(dock)dock.scrollIntoView({behavior:'smooth',block:'start'});if(i)setTimeout(function(){i.focus()},300)}});
  /* clicks */
  d.addEventListener('click',function(e){
   var g=e.target.closest('[data-go]');if(g){e.preventDefault();goSubject(g.dataset.go);return}
   if(e.target.closest('.aur-back')){goHome();return}
   if(e.target.closest('.filter-tab,#resetSearchBtn'))setTimeout(queue,0);
  });
  d.addEventListener('input',function(e){if(e.target&&e.target.id==='repositorySearch')setTimeout(queue,0)});
  addEventListener('popstate',function(){fromHash();queue()});
  /* follow filter chips, counts and cards as the page loads data */
  var tabHost=(tabs()[0]||{}).parentNode;
  var mo=new MutationObserver(queue);
  if(tabHost)mo.observe(tabHost,{attributes:true,attributeFilter:['class'],childList:true,subtree:true,characterData:true});
  mo.observe(car,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  d.body.dataset.v='home';heroArt();viewAll();sync();setTimeout(function(){fromHash();queue()},400);setTimeout(queue,1500);
 });
})();
