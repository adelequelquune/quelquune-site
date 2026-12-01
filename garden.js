/* Espace incubateur : jardin de plantes.
   - Avant la connexion : de petites pousses au bas de l'écran, qui tanguent au vent et s'écartent au passage de la souris.
   - Mot de passe validé : elles grandissent, l'écran passe en ivoire avec un message de bienvenue, puis l'espace s'ouvre.
   Dessin original en SVG ; respecte « réduire les animations ». */
(function(){
  var NS='http://www.w3.org/2000/svg';
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE=window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches;
  var CSS='#gbed{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;background:rgba(247,245,239,0);transition:background .9s ease,opacity .7s ease}'+
    '#gbed.top{z-index:2147483000;pointer-events:auto;cursor:pointer;background:#F7F5EF;transition:opacity .7s ease}'+
    '#gbed.out{opacity:0;pointer-events:none}'+
    '#gbed.scroll .gst{stroke:#E3D9C7}#gbed.scroll .gl{fill:#E3D9C7}'+
    '#gbed.scroll{opacity:.7;-webkit-mask-image:linear-gradient(90deg,#000 0,#000 12%,rgba(0,0,0,.18) 30%,rgba(0,0,0,.18) 70%,#000 88%,#000 100%);mask-image:linear-gradient(90deg,#000 0,#000 12%,rgba(0,0,0,.18) 30%,rgba(0,0,0,.18) 70%,#000 88%,#000 100%)}'+
    '@media(max-width:700px){#gbed.scroll{opacity:.5}}#gbed.scroll .ggrow{transition:transform .9s cubic-bezier(.2,.75,.25,1)}'+
    '#gbed svg{position:absolute;left:0;bottom:0;width:100%;height:100%}'+
    '#gbed .gst{fill:none;stroke-linecap:round;animation:gdraw 1.25s cubic-bezier(.3,.6,.3,1) var(--w,0s) both}'+
    '#gbed .gl{transform-box:fill-box;transform-origin:50% 100%;animation:gpop .55s cubic-bezier(.3,1.45,.5,1) var(--w,0s) both}'+
    '#gbed .gsway{transform-box:fill-box;transform-origin:50% 100%;animation:gsway var(--sd,5s) ease-in-out var(--sw,0s) infinite alternate}'+
    '#gbed .ggrow{transform-box:fill-box;transform-origin:50% 100%;transform:scale(var(--gs,1));transition:transform 1.9s cubic-bezier(.2,.75,.25,1) var(--gd,0s)}'+
    '#gbed.grow .ggrow{transform:scale(1)}'+
    '#gbed .gbend{transform-box:fill-box;transform-origin:50% 100%;transition:transform 1.1s cubic-bezier(.2,.8,.25,1)}'+
    '#gbed .gmsg{position:absolute;left:0;right:0;top:22%;margin:0;text-align:center;font:700 clamp(30px,4.6vw,64px)/1.1 "Gelasio",Georgia,serif;color:#392C27;letter-spacing:-.015em;padding:0 16px;animation:gmsg .9s ease .6s both}'+
    '#gbed .gsub{display:block;margin-top:14px;font:500 clamp(15px,1.3vw,18px)/1.4 "Manrope",system-ui,sans-serif;color:#7D6556;letter-spacing:.02em}'+
    '#gbed .ghint{display:block;margin-top:22px;font:500 13px/1.4 "Manrope",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#B18556;animation:gmsg .8s ease 2.2s both}'+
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
    return 'M0 0L'+(-s*.08)+' '+(-s*.5)+'C'+(-s*1.4)+' '+(-s*.5)+' '+(-s*1.5)+' '+(-s*1.05)+' '+(-s*.9)+' '+(-s*1.1)+'C'+(-s*.4)+' '+(-s*1.3)+' '+(s*.4)+' '+(-s*1.3)+' '+(s*.9)+' '+(-s*1.1)+'C'+(s*1.5)+' '+(-s*1.05)+' '+(s*1.4)+' '+(-s*.5)+' '+(s*.08)+' '+(-s*.5)+'Z';
  }
  var BED=null,PL=[],mx=-1e4,my=-1e4,raf=0;
  function plant(svg,x,H,h,col,delay,scale,small){
    var lean=rnd(-.16,.16)*h,cx=x+lean*.3+rnd(-.05,.05)*h,top={x:x+lean,y:H-h},c={x:cx,y:H-h*.5};
    var g0=el('g',{'class':'gsway'},svg);g0.style.setProperty('--sw',(-rnd(0,6)).toFixed(2)+'s');g0.style.setProperty('--sd',rnd(4.2,7.5).toFixed(2)+'s');g0.style.setProperty('--sa',rnd(1.6,3.6).toFixed(2)+'deg');
    var gs=small?rnd(.2,.34):1;
    var gg=el('g',{'class':'ggrow'},g0);gg.style.setProperty('--gs',gs.toFixed(3));gg.style.setProperty('--gd',rnd(0,.5).toFixed(2)+'s');
    var g=el('g',{'class':'gbend'},gg);PL.push({g:g,gg:gg,x:x,h:h,gs:gs,H:H});
    var st=el('path',{d:'M'+x+' '+(H+4)+'Q'+c.x+' '+c.y+' '+top.x+' '+top.y,'class':'gst',stroke:col,'stroke-width':(3*scale).toFixed(2)},g);
    var len=st.getTotalLength();st.style.strokeDasharray=len;st.style.setProperty('--len',len);st.style.setProperty('--w',delay+'s');
    function at(t){var u=1-t;return{x:u*u*x+2*u*t*c.x+t*t*top.x,y:u*u*(H+4)+2*u*t*c.y+t*t*top.y,a:Math.atan2(2*u*(c.y-(H+4))+2*t*(top.y-c.y),2*u*(c.x-x)+2*t*(top.x-c.x))*180/Math.PI+90}}
    var n=Math.round(rnd(3,6)),side=Math.random()<.5?1:-1,leafy=Math.random()<.35;
    for(var i=0;i<n;i++){var t=.16+i*(.7/n)+rnd(-.03,.03),p=at(t),L=(leafy?rnd(.26,.36):rnd(.18,.28))*h*(1-t*.4),w=L*rnd(.28,.42);
      var lg=el('g',{transform:'translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+(p.a+side*rnd(38,62)).toFixed(1)+')'},g);
      var lf=el('path',{d:leafPath(L,w),fill:col,'class':'gl'},lg);lf.style.setProperty('--w',(delay+t*1.1).toFixed(2)+'s');side=-side}
    var types=['tulip','cattail','calla','umbel','none'],ty=types[Math.floor(Math.random()*types.length)];
    if(ty!=='none'){var p2=at(1),s=h*rnd(.075,.105);var gh=el('g',{transform:'translate('+p2.x.toFixed(1)+' '+p2.y.toFixed(1)+') rotate('+(p2.a*.6).toFixed(1)+')'},g);
      var hd=el('path',{d:headPath(ty,s),fill:col,'class':'gl'},gh);hd.style.setProperty('--w',(delay+1.15).toFixed(2)+'s');
      if(ty==='umbel'){for(var k=-1;k<=1;k+=2){var g3=el('g',{transform:'translate('+p2.x.toFixed(1)+' '+(p2.y+h*.07).toFixed(1)+') rotate('+(k*48)+')'},g);var h3=el('path',{d:headPath('umbel',s*.8),fill:col,'class':'gl'},g3);h3.style.setProperty('--w',(delay+1.05).toFixed(2)+'s');
        el('path',{d:'M'+p2.x+' '+(p2.y+h*.16)+'L'+p2.x+' '+(p2.y+h*.07),stroke:col,'stroke-width':1.6*scale,'class':'gst'},g)}}}
  }
  /* les plantes proches de la souris s'écartent (sur ordinateur) */
  function bend(){raf=0;var grown=BED&&BED.classList.contains('grow');
    for(var i=0;i<PL.length;i++){var p=PL[i],k=grown?1:p.gs,dx=p.x-mx,a=0,R=60+120*k;
      if(Math.abs(dx)<R&&my>p.H-p.h*k-80){a=(dx>=0?1:-1)*(1-Math.abs(dx)/R)*16}p.g.style.transform=a?'rotate('+a.toFixed(2)+'deg)':''}}
  function onMove(e){mx=e.clientX;my=e.clientY;if(!raf)raf=requestAnimationFrame(bend)}
  function build(small){
    if(!document.getElementById('gardencss')){var s=document.createElement('style');s.id='gardencss';s.textContent=CSS;document.head.appendChild(s)}
    if(BED)BED.remove();PL=[];
    BED=document.createElement('div');BED.id='gbed';BED.setAttribute('aria-hidden','true');document.body.appendChild(BED);
    var W=innerWidth,H=innerHeight,svg=el('svg',{viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'none'},BED);
    var back=el('g',{opacity:'.55'},svg),front=el('g',{},svg);
    var step=W<700?70:118,hmax=Math.min(H*.54,520),sc=W<700?.85:1.1;
    for(var x=-20;x<W+40;x+=step*rnd(.7,1.05))plant(back,x,H,rnd(.32,.6)*hmax*1.05,'#8C8A75',rnd(0,.45),sc*.9,small);
    for(var x2=step*.4;x2<W;x2+=step*rnd(.85,1.25))plant(front,x2,H,rnd(.45,1)*hmax,'#392C27',rnd(.1,.6),sc,small);
    if(FINE){removeEventListener('mousemove',onMove);addEventListener('mousemove',onMove)}
    return BED;
  }
  /* Avant la connexion : petites pousses en bas de l'écran */
  window.qGardenIdle=function(){if(RM||BED)return;build(true)};
  window.qGardenStop=function(){if(BED&&!BED.classList.contains('top')){BED.remove();BED=null;PL=[]}};
  /* Mot de passe validé : les pousses grandissent et souhaitent la bienvenue */
  window.qGarden=function(name){
    if(RM){if(BED){BED.remove();BED=null}return}
    var fresh=!BED;if(fresh)build(false);
    var b=BED;b.classList.add('top');
    if(!fresh){void b.offsetWidth;b.classList.add('grow')}
    var msg=document.createElement('p');msg.className='gmsg';
    msg.innerHTML='Bienvenue'+(name?', '+String(name).replace(/[<>&"]/g,''):'')+'.<span class="gsub">Votre projet grandit ici.</span>'+(FINE?'<span class="ghint">Cliquez pour entrer dans votre espace</span>':'');
    b.appendChild(msg);
    var done=false;function end(){if(done)return;done=true;b.classList.add('out');removeEventListener('keydown',key);removeEventListener('mousemove',onMove);setTimeout(function(){b.remove();if(BED===b){BED=null;PL=[]}},750)}
    function key(e){if(e.key==='Enter'||e.key==='Escape'||e.key===' ')end()}
    b.addEventListener('click',end);addEventListener('keydown',key);setTimeout(end,FINE?12000:4200);
  };
  /* Page Incubateur : plus on descend, plus les plantes poussent au fond de la page */
  var SCR=null,sraf=0;
  function scrollGrow(){sraf=0;if(!SCR)return;var max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(1,Math.max(0,scrollY/max)):1;
    for(var i=0;i<PL.length;i++){var q=PL[i],t=Math.min(1,Math.max(0,(p-q.t0)/.45)),e=t*t*(3-2*t),v=q.s0+(1-q.s0)*e;if(Math.abs(v-q.v)>.004){q.v=v;q.gg.style.setProperty('--gs',v.toFixed(3))}}}
  function onScroll(){if(!sraf)sraf=requestAnimationFrame(scrollGrow)}
  window.qGardenScroll=function(){
    if(SCR)return;var b=build(true);SCR=b;b.classList.add('scroll');document.body.insertBefore(b,document.body.firstChild);
    for(var i=0;i<PL.length;i++){var g=PL[i].gg;PL[i].s0=rnd(.06,.16);PL[i].t0=rnd(0,.55);PL[i].v=-1;g.style.setProperty('--gd','0s')}
    scrollGrow();addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
  };
  window.qGardenScrollStop=function(){if(!SCR)return;removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll);removeEventListener('mousemove',onMove);SCR.remove();if(BED===SCR){BED=null;PL=[]}SCR=null};
  /* Aperçu sans connexion : /espace-incubateur/?apercu-jardin (pousses), puis clic n'importe où pour la croissance */
  if(/[?&]apercu-jardin\b/.test(location.search))addEventListener('load',function(){setTimeout(function(){qGardenIdle();if(!BED)return;addEventListener('click',function f(e){if(e.target.closest&&e.target.closest('form,input,button,a'))return;removeEventListener('click',f);qGarden('Khadijetou')})},300)});
})();
