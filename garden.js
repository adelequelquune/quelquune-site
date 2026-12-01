/* Espace incubateur : à la connexion d'une incubée, des plantes poussent depuis le bas de la page.
   Dessin original (tiges, feuilles, fleurs) généré en SVG ; respecte « réduire les animations ». */
(function(){
  var NS='http://www.w3.org/2000/svg';
  var CSS='#garden{position:fixed;inset:0;z-index:2147483000;background:#F7F5EF;overflow:hidden;transition:opacity .7s ease;cursor:pointer}'+
    '#garden.out{opacity:0;pointer-events:none}'+
    '#garden svg{position:absolute;left:0;bottom:0;width:100%;height:100%}'+
    '#garden .gst{fill:none;stroke-linecap:round;animation:gdraw var(--d,1.2s) cubic-bezier(.3,.6,.3,1) var(--w,0s) both}'+
    '#garden .gl{transform-box:fill-box;transform-origin:50% 100%;animation:gpop .55s cubic-bezier(.3,1.45,.5,1) var(--w,0s) both}'+
    '#garden .gsway{transform-box:fill-box;transform-origin:50% 100%;animation:gsway var(--sd,5s) ease-in-out var(--w,0s) infinite alternate}'+
    '#garden .gbend{transform-box:fill-box;transform-origin:50% 100%;transition:transform 1.1s cubic-bezier(.2,.8,.25,1)}'+
    '#garden .ghint{display:block;margin-top:22px;font:500 13px/1.4 "Manrope",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#B18556;opacity:0;animation:gmsg .8s ease 2s both}'+
    '#garden .gmsg{position:absolute;left:0;right:0;top:22%;text-align:center;font:700 clamp(30px,4.6vw,64px)/1.1 "Gelasio",Georgia,serif;color:#392C27;letter-spacing:-.015em;opacity:0;animation:gmsg .9s ease .5s both;padding:0 16px}'+
    '#garden .gsub{display:block;margin-top:14px;font:500 clamp(15px,1.3vw,18px)/1.4 "Manrope",system-ui,sans-serif;color:#7D6556;letter-spacing:.02em}'+
    '@keyframes gdraw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}'+
    '@keyframes gpop{from{transform:scale(0)}to{transform:scale(1)}}'+
    '@keyframes gsway{0%{transform:rotate(calc(var(--sa,2deg)*-.6))}45%{transform:rotate(var(--sa,2deg))}100%{transform:rotate(calc(var(--sa,2deg)*-1))}}'+
    '@keyframes gmsg{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}';
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
  function rnd(a,b){return a+Math.random()*(b-a)}
  function leafPath(L,w){return 'M0 0C'+(w*.95)+' '+(-L*.22)+' '+(w*.75)+' '+(-L*.78)+' 0 '+(-L)+'C'+(-w*.75)+' '+(-L*.78)+' '+(-w*.95)+' '+(-L*.22)+' 0 0Z'}
  function headPath(type,s){
    if(type==='tulip')return 'M'+(-s)+' 0C'+(-s*1.05)+' '+(-s*1.1)+' '+(-s*.45)+' '+(-s*1.7)+' '+(-s*.1)+' '+(-s*1.05)+'L0 '+(-s*1.55)+'L'+(s*.1)+' '+(-s*1.05)+'C'+(s*.45)+' '+(-s*1.7)+' '+(s*1.05)+' '+(-s*1.1)+' '+s+' 0C'+(s*.5)+' '+(s*.45)+' '+(-s*.5)+' '+(s*.45)+' '+(-s)+' 0Z';
    if(type==='cattail')return 'M'+(-s*.32)+' 0L'+(-s*.32)+' '+(-s*1.9)+'A'+(s*.32)+' '+(s*.32)+' 0 0 1 '+(s*.32)+' '+(-s*1.9)+'L'+(s*.32)+' 0A'+(s*.32)+' '+(s*.32)+' 0 0 1 '+(-s*.32)+' 0Z';
    if(type==='calla')return 'M0 0C'+(-s*1.2)+' '+(-s*.4)+' '+(-s*1.1)+' '+(-s*1.6)+' '+(-s*.2)+' '+(-s*1.9)+'C'+(s*.6)+' '+(-s*2.1)+' '+(s*1.6)+' '+(-s*1.7)+' '+(s*1.5)+' '+(-s*1.3)+'C'+(s*.8)+' '+(-s*1.3)+' '+(s*.5)+' '+(-s*.7)+' 0 0Z';
    /* fleur plate en ombrelle */
    return 'M0 0L'+(-s*.08)+' '+(-s*.5)+'C'+(-s*1.4)+' '+(-s*.5)+' '+(-s*1.5)+' '+(-s*1.05)+' '+(-s*.9)+' '+(-s*1.1)+'C'+(-s*.4)+' '+(-s*1.3)+' '+(s*.4)+' '+(-s*1.3)+' '+(s*.9)+' '+(-s*1.1)+'C'+(s*1.5)+' '+(-s*1.05)+' '+(s*1.4)+' '+(-s*.5)+' '+(s*.08)+' '+(-s*.5)+'Z';
  }
  function plant(svg,x,H,h,col,delay,scale){
    var lean=rnd(-.16,.16)*h,cx=x+lean*.3+rnd(-.05,.05)*h,top={x:x+lean,y:H-h},c={x:cx,y:H-h*.5};
    var g0=el('g',{'class':'gsway'},svg);g0.style.setProperty('--w',(-rnd(0,6)).toFixed(2)+'s');g0.style.setProperty('--sd',rnd(4.2,7.5).toFixed(2)+'s');g0.style.setProperty('--sa',rnd(1.6,3.6).toFixed(2)+'deg');
    var g=el('g',{'class':'gbend'},g0);PL.push({g:g,x:x,top:H-h});
    var d='M'+x+' '+(H+4)+'Q'+c.x+' '+c.y+' '+top.x+' '+top.y;
    var st=el('path',{d:d,'class':'gst',stroke:col,'stroke-width':(3*scale).toFixed(2)},g);
    var len=st.getTotalLength();st.style.strokeDasharray=len;st.style.setProperty('--len',len);st.style.setProperty('--w',delay+'s');st.style.setProperty('--d','1.25s');
    function at(t){var u=1-t;return{x:u*u*x+2*u*t*c.x+t*t*top.x,y:u*u*(H+4)+2*u*t*c.y+t*t*top.y,a:Math.atan2(2*u*(c.y-(H+4))+2*t*(top.y-c.y),2*u*(c.x-x)+2*t*(top.x-c.x))*180/Math.PI+90}}
    var n=Math.round(rnd(3,6)),side=Math.random()<.5?1:-1,leafy=Math.random()<.35;
    for(var i=0;i<n;i++){var t=.16+i*(.7/n)+rnd(-.03,.03),p=at(t),L=(leafy?rnd(.26,.36):rnd(.18,.28))*h*(1-t*.4),w=L*rnd(.28,.42);
      var gg=el('g',{transform:'translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+(p.a+side*rnd(38,62)).toFixed(1)+')'},g);
      var lf=el('path',{d:leafPath(L,w),fill:col,'class':'gl'},gg);lf.style.setProperty('--w',(delay+t*1.1).toFixed(2)+'s');side=-side}
    var types=['tulip','cattail','calla','umbel','none'],ty=types[Math.floor(Math.random()*types.length)];
    if(ty!=='none'){var p2=at(1),s=h*rnd(.075,.105);var gh=el('g',{transform:'translate('+p2.x.toFixed(1)+' '+p2.y.toFixed(1)+') rotate('+(p2.a*.6).toFixed(1)+')'},g);
      var hd=el('path',{d:headPath(ty,s),fill:col,'class':'gl'},gh);hd.style.setProperty('--w',(delay+1.15).toFixed(2)+'s');
      if(ty==='umbel'){for(var k=-1;k<=1;k+=2){var g3=el('g',{transform:'translate('+p2.x.toFixed(1)+' '+(p2.y+h*.07).toFixed(1)+') rotate('+(k*48)+')'},g);var h3=el('path',{d:headPath('umbel',s*.8),fill:col,'class':'gl'},g3);h3.style.setProperty('--w',(delay+1.05).toFixed(2)+'s');
        var st2=el('path',{d:'M'+p2.x+' '+(p2.y+h*.16)+'L'+p2.x+' '+(p2.y+h*.07),stroke:col,'stroke-width':1.6*scale,'class':'gst'},g)}}}
  }
  var PL=[];
  window.qGarden=function(name){PL=[];
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    if(!document.getElementById('gardencss')){var s=document.createElement('style');s.id='gardencss';s.textContent=CSS;document.head.appendChild(s)}
    var ov=document.createElement('div');ov.id='garden';ov.setAttribute('aria-hidden','true');document.body.appendChild(ov);
    var W=innerWidth,H=innerHeight,svg=el('svg',{viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'none'},ov);
    var msg=document.createElement('p');msg.className='gmsg';var fine=window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches;
    msg.innerHTML='Bienvenue'+(name?', '+String(name).replace(/[<>&"]/g,''):'')+'.<span class="gsub">Votre projet grandit ici.</span>'+(fine?'<span class="ghint">Cliquez pour entrer dans votre espace</span>':'');ov.appendChild(msg);
    var back=el('g',{opacity:'.55'},svg),front=el('g',{},svg);
    var step=W<700?70:118,hmax=Math.min(H*.54,520);
    for(var x=-20;x<W+40;x+=step*rnd(.7,1.05))plant(back,x,H,rnd(.32,.6)*hmax*1.05,'#8C8A75',rnd(0,.45),W<700?.8:1);
    for(var x2=step*.4;x2<W;x2+=step*rnd(.85,1.25))plant(front,x2,H,rnd(.45,1)*hmax,'#392C27',rnd(.1,.6),W<700?.85:1.1);
    var done=false;function end(){if(done)return;done=true;ov.classList.add('out');setTimeout(function(){ov.remove()},750)}
    ov.addEventListener('click',end);
    function key(e){if(e.key==='Enter'||e.key==='Escape'||e.key===' '){end();removeEventListener('keydown',key)}}addEventListener('keydown',key);
    setTimeout(end,fine?12000:3600);
    /* sur ordinateur : les plantes s'écartent au passage de la souris */
    if(fine){var mx=-1e4,my=-1e4,raf=0;
      ov.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;if(!raf)raf=requestAnimationFrame(bend)});
      ov.addEventListener('mouseleave',function(){mx=my=-1e4;if(!raf)raf=requestAnimationFrame(bend)});
      function bend(){raf=0;for(var i=0;i<PL.length;i++){var p=PL[i],dx=p.x-mx,a=0;if(Math.abs(dx)<180&&my>p.top-80){a=(dx>=0?1:-1)*(1-Math.abs(dx)/180)*16}p.g.style.transform=a?'rotate('+a.toFixed(2)+'deg)':''}}}
  };
})();

/* Aperçu sans connexion : /espace-incubateur/?apercu-jardin */
if(/[?&]apercu-jardin\b/.test(location.search))addEventListener('load',function(){setTimeout(function(){window.qGarden&&qGarden('Khadijetou')},300)});
