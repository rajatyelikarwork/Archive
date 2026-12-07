// Shared data + behaviours for the Archive site
window.PROJECTS = [
  {id:2,  title:"The Orchard Frame",      loc:"Chikkamagalur", type:"Studio & home", area:"5,000 sft.",
   text:"A residence and daylight photography studio for a professional photographer, set in a mango orchard. An elevated plinth protects the tree roots on uneven ground, while a mono-pitch roof, structurally separate from the walls, carries a continuous clerestory for shadow-free light and cross-ventilation. Indoor and outdoor space blur into one.",
   imgs:[1,4,3,5,6,7,8]},
  {id:3,  title:"The Chameleon Pavillion",loc:"Pune", type:"Recreational", area:"18,000 sq ft",
   text:"A venue that works as a daytime academy café with athlete-focused menus and a viewing gallery, then becomes a restobar at night through smart lighting and modular furniture. A high-strength steel frame allows column-free spaces; exposed timber adds a softer, resort-industrial feel.",
   imgs:[1,2,3,4,5,6,7,8,9,10,11,12]},
  {id:13, title:"S-T-E-A-M",              imgs:[1,2,3,4,5]},
  {id:14, title:"Avinya",                 type:"Adaptive reuse installation", imgs:[1,2,3,4,5,6,7,8]},
  {id:15, title:"Sketches",               imgs:[1,2,3,4,5,6,7]},
  {id:16, title:"Silhouettes",            imgs:[1,2,3,4,5,6,7,8,9,10]},
  {id:17, title:"Photographs",            imgs:[1,2,3,4,5,6,7,8,9,10,11,12]}
];
window.STAGES=[
  {t:"Ideation",d:"Ideas begin as rough 3D ideation and model exploration, testing how a brief could take form before anything is fixed.",s:["3D ideation","Model exploration","Concept sketches"]},
  {t:"Design Development",d:"Architecture design and design developments, where the idea is reduced to clean lines and deliberate choices.",s:["Architecture design","Design developments","Interiors"]},
  {t:"Visualization",d:"Interior visualization to understand space, light and material before anything is built.",s:["Interior visualization","3D ideation"]},
  {t:"Furniture & Execution",d:"Furniture design carried through to execution, so the detail is resolved in the built piece.",s:["Furniture design","Execution"]},
  {t:"Prefab & Manufacturing",d:"Prefab manufacturing design for components made off-site and assembled with precision.",s:["Prefab manufacturing design"]}
];
(function(){
  var r=document.documentElement, B=document.body, vh=innerHeight;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  try{if(localStorage.getItem('inv')==='1')r.classList.add('invert')}catch(e){}

  /* invert toggle */
  document.addEventListener('click',function(e){
    if(e.target.closest('.invert-btn')){r.classList.toggle('invert');try{localStorage.setItem('inv',r.classList.contains('invert')?'1':'0')}catch(_){}}
  });

  /* split text into masked words / letters */
  window.splitWords=function(root){
    (root||document).querySelectorAll('[data-words]:not([data-done])').forEach(function(el){
      el.setAttribute('data-done','1');
      var i=0;
      el.innerHTML=el.textContent.trim().split(/\s+/).map(function(w){return '<span class="w"><span style="--i:'+(i++)+'">'+w+'</span></span>'}).join(' ');
    });
  };
  function splitMark(){
    document.querySelectorAll('.wordmark').forEach(function(w){
      var t=w.textContent.trim();
      w.setAttribute('aria-label',t);
      w.innerHTML='<span class="wm" aria-hidden="true">'+Array.from(t).map(function(c,i){return '<span class="l" style="--i:'+i+'">'+c+'</span>'}).join('')+'</span>';
    });
  }
  function fit(){document.querySelectorAll('.wordmark').forEach(function(w){var s=w.firstElementChild;if(!s)return;w.style.fontSize='100px';var sw=s.getBoundingClientRect().width||1;w.style.fontSize=(100*(w.clientWidth/sw)*0.99)+'px'})}

  /* reveal on scroll */
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
  window.reveal=function(){splitWords();document.querySelectorAll('.rv:not(.in),.rv2:not(.in),.tile:not(.in),.gallery figure:not(.in),[data-words]:not(.in)').forEach(function(n){io.observe(n)})};

  /* scroll-linked effects */
  var ticking=false;
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  function update(){
    ticking=false;vh=innerHeight;updateHS();
    document.querySelectorAll('.band').forEach(function(b){
      var rc=b.getBoundingClientRect();
      if(rc.bottom<0||rc.top>vh)return;
      var p=clamp((vh-rc.top)/(vh+rc.height),0,1);
      var e=clamp(1-Math.abs(p-.5)*3.2,0,1); e=e*e*(3-2*e);
      b.style.setProperty('--p',p.toFixed(4));b.style.setProperty('--e',e.toFixed(4));
    });
    document.querySelectorAll('[data-par]').forEach(function(img){
      var rc=img.parentElement.getBoundingClientRect();
      if(rc.bottom<-100||rc.top>vh+100)return;
      var d=(rc.top+rc.height/2-vh/2)/vh;
      img.style.setProperty('--py',(d*-7).toFixed(2)+'%');
    });
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}

  /* pinned horizontal strip (works) */
  var HSD=0;
  window.layoutHS=function(){
    document.querySelectorAll('.hs').forEach(function(hs){
      var st=hs.querySelector('.hs-sticky'),tr=hs.querySelector('.hs-track');
      if(innerWidth<=800){hs.style.height='';tr.style.transform='';return}
      var last=tr.lastElementChild; if(!last)return;
      var dist=Math.max(0,last.offsetLeft+last.offsetWidth+innerWidth/6-innerWidth);
      hs._d=dist; hs.style.height=(dist+st.offsetHeight)+'px';
    });
  };
  function updateHS(){
    var navH=(document.querySelector('.nav')||{offsetHeight:33}).offsetHeight;
    document.querySelectorAll('.hs').forEach(function(hs){
      if(innerWidth<=800||hs._d==null)return;
      var st=hs.querySelector('.hs-sticky'),tr=hs.querySelector('.hs-track');
      var rc=hs.getBoundingClientRect(),total=Math.max(1,hs.offsetHeight-st.offsetHeight);
      var p=clamp((navH-rc.top)/total,0,1);
      tr.style.transform='translate3d('+(-p*hs._d).toFixed(1)+'px,0,0)';
      st.style.setProperty('--hp',p.toFixed(4));
      var tiles=tr.children,i=Math.round(p*(tiles.length-1));
      var nm=st.querySelector('.hs-cap .nm'),ct=st.querySelector('.hs-cap .ct');
      if(nm&&tiles[i]){nm.textContent=tiles[i].querySelector('.tt').textContent;ct.textContent=('0'+(i+1)).slice(-2)+' / '+('0'+tiles.length).slice(-2)}
      Array.prototype.forEach.call(tiles,function(t){
        var im=t.querySelector('[data-hpar]');if(!im)return;
        var r=t.getBoundingClientRect();if(r.right<-100||r.left>innerWidth+100)return;
        
      });
    });
  }

  /* contact block (same on every page) */
  function mountContact(){
    var c=document.getElementById('contact');if(!c||c.getAttribute('data-done'))return;c.setAttribute('data-done','1');
    function sl(href,txt,ext){return '<a class="slide" href="'+href+'"'+(ext?' target="_blank" rel="noopener"':'')+'><span data-t="'+txt+'">'+txt+'</span></a>'}
    c.innerHTML='<i class="blk tl"></i><i class="blk tr"></i><i class="blk bl"></i><i class="blk br"></i>'+
    '<div class="row">'+
      '<div class="lt">Let\u2019s Talk</div>'+
      '<div class="ci c1"><div class="lab">Enquire</div>'+
        '<div class="en">'+sl('mailto:rajatyelikar.work@gmail.com','rajatyelikar.work@gmail.com')+'<div class="cap">Email</div></div>'+
        '<div class="en">'+sl('https://www.instagram.com/rajat_yelikar','@rajat_yelikar',1)+'<div class="cap">Instagram</div></div>'+
        '<div class="en">'+sl('https://www.linkedin.com/in/rajat-yelikar-4334691b1','Rajat Yelikar',1)+'<div class="cap">LinkedIn</div></div>'+
      '</div>'+
    '</div>'+
    '<a class="top" href="#">Back to top</a>';
  }
  /* intent accordion */
  function mountIntent(){
    var l=document.getElementById('stages');if(!l)return;
    l.innerHTML=STAGES.map(function(s,i){
      return '<div class="st rv"><button class="sh" type="button" aria-expanded="false"><span class="stt">'+s.t+'</span><span class="pl" aria-hidden="true">+</span></button>'+
        '<div class="sb"><div class="sbi"><p>'+s.d+'</p><div class="lab">Scope</div><ul>'+s.s.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div></div></div>';
    }).join('');
    l.addEventListener('click',function(e){
      var b=e.target.closest('.sh');if(!b)return;
      var st=b.parentElement,open=st.classList.toggle('open');b.setAttribute('aria-expanded',open);
    });
  }

  /* page wipe between pages */
  var wipe=document.createElement('div');wipe.className='wipe';
  function setupWipe(){
    document.body.appendChild(wipe);
    var came=false;try{came=sessionStorage.getItem('wipe')==='1';sessionStorage.removeItem('wipe')}catch(e){}
    if(came&&!reduce){wipe.className='wipe cover instant';void wipe.offsetWidth;requestAnimationFrame(function(){wipe.className='wipe out'})}
    document.addEventListener('click',function(e){
      var a=e.target.closest('a[href]');
      if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||reduce)return;
      var u=new URL(a.href,location.href);
      if(u.origin!==location.origin||u.protocol==='mailto:')return;
      if(u.pathname===location.pathname&&u.search===location.search)return;
      e.preventDefault();
      try{sessionStorage.setItem('wipe','1')}catch(_){}
      wipe.className='wipe instant';void wipe.offsetWidth;wipe.className='wipe cover';
      setTimeout(function(){location.href=a.href},560);
    });
    window.addEventListener('pageshow',function(ev){if(ev.persisted)wipe.className='wipe'});
  }

  /* loader (home page, first visit of the session) */
  function ready(){B.classList.add('ready');reveal();layoutHS&&layoutHS();update();if(location.hash){var t=null;try{t=document.querySelector(location.hash)}catch(e){}if(t)t.scrollIntoView({behavior:'instant'})}}
  function runLoader(){
    var L=document.getElementById('loader');
    var seen=false;try{seen=sessionStorage.getItem('seen')==='1'||sessionStorage.getItem('wipe')==='1'}catch(e){}
    if(!L||seen||reduce){if(L)L.remove();ready();return}
    try{sessionStorage.setItem('seen','1')}catch(e){}
    var pct=document.getElementById('pct'),t0=performance.now(),D=1700;
    requestAnimationFrame(function(){L.classList.add('go')});
    (function tick(now){
      var k=clamp((now-t0)/D,0,1),v=Math.round((1-Math.pow(1-k,2.4))*100);
      pct.textContent=v;
      if(k<1)requestAnimationFrame(tick);
      else{L.classList.add('done');setTimeout(ready,380);setTimeout(function(){L.remove()},1200)}
    })(t0);
  }

  document.addEventListener('DOMContentLoaded',function(){
    splitMark();fit();splitWords();mountContact();mountIntent();setupWipe();
    window.addEventListener('resize',function(){fit();layoutHS();onScroll()});
    window.addEventListener('load',function(){layoutHS();onScroll()});
    window.addEventListener('scroll',onScroll,{passive:true});
    if(document.fonts)document.fonts.ready.then(fit);
    runLoader();
  });
})();

/* private door: nothing is shown. Type the word "studio" (no field needs to be focused), or press and hold the ARCHIVE title for 1.5 s on a phone. */
(function(){
  var U="https://design-studio-ilv9.onrender.com";                                   /* the console's address, e.g. https://console.studiounitzero.in  (empty = the door does nothing) */
  if(!U)return;
  function go(){location.href=atob(U)}
  U=btoa(U);
  var w="studio",i=0;
  addEventListener("keydown",function(e){
    var t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA"||e.ctrlKey||e.metaKey||e.altKey)return;
    i=(e.key||"").toLowerCase()===w[i]?i+1:((e.key||"").toLowerCase()===w[0]?1:0);
    if(i===w.length){i=0;go()}
  });
  /* phone: press and hold the ARCHIVE title for 1.5 seconds */
  function hold(el){
    var h=0,fired=false;
    el.style.webkitTouchCallout="none";el.style.webkitUserSelect="none";el.style.userSelect="none";
    el.addEventListener("touchstart",function(){fired=false;clearTimeout(h);h=setTimeout(function(){fired=true;go()},1500)},{passive:true});
    ["touchend","touchmove","touchcancel"].forEach(function(n){el.addEventListener(n,function(){clearTimeout(h)},{passive:true})});
    el.addEventListener("contextmenu",function(e){e.preventDefault()});
    el.addEventListener("click",function(e){if(fired){e.preventDefault();fired=false}});
  }
  var wm=document.querySelectorAll(".wordmark");for(var k=0;k<wm.length;k++)hold(wm[k]);
})();
