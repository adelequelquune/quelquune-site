/* Intro de la page d'accueil : « Quelqu'UN », puis une femme apporte le E.
   Bruit de talons et petit carillon si le bouton son du site est activé.
   Se rejoue à chaque clic sur le logo d'accueil. */
(function(){
  var CSS="#intro{position:fixed;inset:0;z-index:2147483000;background:var(--bg,#ede3d3);display:grid;place-items:center;overflow:hidden;animation:introSafety .5s ease 12s forwards}\n#intro.out{opacity:0;transition:opacity .55s ease;pointer-events:none}\n@keyframes introSafety{to{opacity:0;visibility:hidden}}\n#intro .stage{position:relative;width:min(86vw,820px);aspect-ratio:900/322;opacity:0;animation:introIn .6s ease .1s forwards}\n@keyframes introIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}\n#intro .base{display:block;width:100%;height:auto}\n#intro .ltr{position:absolute;left:80.667%;top:29.503%;width:7.556%;height:auto;z-index:2;will-change:transform}\n#intro .wmn{position:absolute;left:0;top:0;z-index:3;will-change:transform}\n#intro .wmn svg{display:block;width:100%;height:100%;overflow:visible}\n#intro .face{width:100%;height:100%;transform-origin:50% 50%;transition:transform .25s ease}\n#intro .face.back{transform:scaleX(-1)}\n#intro .leg,#intro .shin,#intro .arm,#intro .bod,#intro .pelvis,#intro .upper{transform-box:view-box}\n#intro .leg{transform-origin:61px 121px;transition:transform .3s ease}\n#intro .shin{transform-origin:59.3px 186px;transition:transform .3s ease}\n#intro .lg1{transform:rotate(3deg)}#intro .lg2{transform:translateX(2.5px) rotate(-9deg)}#intro .lg2 .shin{transform:rotate(-7deg)}\n#intro .arm{transform-origin:55px 63px;transition:transform .45s cubic-bezier(.3,1.4,.5,1)}\n#intro .pelvis,#intro .upper{transform-origin:60px 99px}\n#intro.walk .lg1{animation:thigh 1.5s linear infinite}\n#intro.walk .lg2{animation:thigh2 1.5s linear infinite -.75s}\n#intro.walk .lg1 .shin{animation:knee 1.5s linear infinite}\n#intro.walk .lg2 .shin{animation:knee 1.5s linear infinite -.75s}\n#intro.walk .bod{animation:bob .75s ease-in-out infinite}\n#intro.walk .pelvis{animation:hips 1.5s ease-in-out infinite}\n#intro.walk .upper{animation:chest 1.5s ease-in-out infinite}\n@keyframes thigh{0%{transform:rotate(17deg)}50%{transform:rotate(-17deg)}62%{transform:rotate(-13deg)}100%{transform:rotate(17deg)}}@keyframes thigh2{0%{transform:translateX(2.5px) rotate(17deg)}50%{transform:translateX(2.5px) rotate(-17deg)}62%{transform:translateX(2.5px) rotate(-13deg)}100%{transform:translateX(2.5px) rotate(17deg)}}\n@keyframes knee{0%{transform:rotate(0)}40%{transform:rotate(-4deg)}62%{transform:rotate(-42deg)}82%{transform:rotate(-18deg)}100%{transform:rotate(0)}}\n@keyframes bob{0%,100%{transform:translateY(5px)}50%{transform:translateY(0)}}\n@keyframes hips{0%,100%{transform:rotate(-6.5deg) translateX(-.8px)}50%{transform:rotate(6.5deg) translateX(.8px)}}\n@keyframes chest{0%,100%{transform:rotate(2.5deg)}50%{transform:rotate(-2.5deg)}}\n#intro.drop .arm{transform:rotate(-26deg)}\n#intro .iskip{position:absolute;right:20px;bottom:20px;background:none;border:1px solid currentColor;border-radius:999px;color:var(--soft,#6e5440);font:500 14px \"Inter\",system-ui,sans-serif;padding:10px 16px;min-height:44px;cursor:pointer;opacity:.8}\n#intro .iskip:hover{opacity:1}", HTML="<div id=\"intro\" aria-hidden=\"true\"> <div class=\"stage\"> <img class=\"base\" src=\"/img/logo-quelquun.png\" alt=\"\" width=\"900\" height=\"322\"> <img class=\"ltr\" src=\"/img/logo-e.png\" alt=\"\" width=\"68\" height=\"95\"> <div class=\"wmn\"><div class=\"face\"><svg viewBox=\"0 0 120 260\" fill=\"#5b3b24\"> <g class=\"bod\"> <g class=\"pelvis\"> <g class=\"leg lg2\" fill=\"#47301f\"><path d=\"M51 120C50 145 52 168 54 188L64.5 188C66 168 70 146 71 120Z\"/><circle cx=\"59.3\" cy=\"186\" r=\"5.2\"/><g class=\"shin\"><path d=\"M54 184C55 196 54 208 55 218C55.5 226 55 234 54.5 242C51 246 46 251 43 255C43 256 44 256.5 45 256.5L52 256.5C55 254 57.5 250.5 59.2 248.6L60 256.5L63.8 256.5L63.9 244C64 236 63.5 226 63.5 218C64.5 206 65.5 196 64.5 184Z\"/></g></g> <g class=\"leg lg1\"><path d=\"M51 120C50 145 52 168 54 188L64.5 188C66 168 70 146 71 120Z\"/><circle cx=\"59.3\" cy=\"186\" r=\"5.2\"/><g class=\"shin\"><path d=\"M54 184C55 196 54 208 55 218C55.5 226 55 234 54.5 242C51 246 46 251 43 255C43 256 44 256.5 45 256.5L52 256.5C55 254 57.5 250.5 59.2 248.6L60 256.5L63.8 256.5L63.9 244C64 236 63.5 226 63.5 218C64.5 206 65.5 196 64.5 184Z\"/></g></g> <path d=\"M50 94C50 104 48.5 108 48.5 114C48.5 119 50 123 51 127L71 127C73 122 74 117 73 112C72 106 67 101 64.5 95Z\"/> </g> <g class=\"upper\"> <path d=\"M62 64C70 72 74 80 72 88C70 95 67 100 65 104\" fill=\"none\" stroke=\"#47301f\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M51 57C50 60 49 62 48 66C46 70 43 73 42.5 77C42 81 45 84 47 86C48.5 90 50 95 50 101L65.5 101C64 92 66.5 82 67 74C67.5 68 65 62 61 57Z\"/> <path d=\"M52 46L60 45L61.5 59L51 59Z\"/> <path d=\"M54 22C49 24 47.5 29 47 33L44.6 37.6C44.4 38.3 45 38.8 46 39C45.7 40.4 46.4 41 46.8 41.4C46.4 42.3 46.6 43.4 47.6 44.2C48.2 46 49.6 47.2 52 47.4C55 47.6 58 48.4 60 50L66 34Z\"/> <g> <circle cx=\"68\" cy=\"21\" r=\"18\"/> <circle cx=\"86.5\" cy=\"21.0\" r=\"7.8\"/> <circle cx=\"83.7\" cy=\"26.9\" r=\"6.6\"/> <circle cx=\"81.1\" cy=\"32.8\" r=\"7.8\"/> <circle cx=\"74.5\" cy=\"35.1\" r=\"6.6\"/> <circle cx=\"68.0\" cy=\"37.7\" r=\"7.8\"/> <circle cx=\"49.5\" cy=\"21.0\" r=\"7.8\"/> <circle cx=\"52.3\" cy=\"15.1\" r=\"6.6\"/> <circle cx=\"54.9\" cy=\"9.2\" r=\"7.8\"/> <circle cx=\"61.5\" cy=\"6.9\" r=\"6.6\"/> <circle cx=\"68.0\" cy=\"4.3\" r=\"7.8\"/> <circle cx=\"74.5\" cy=\"6.9\" r=\"6.6\"/> <circle cx=\"81.1\" cy=\"9.2\" r=\"7.8\"/> <circle cx=\"83.7\" cy=\"15.1\" r=\"6.6\"/> </g> <path class=\"arm\" d=\"M55 63L48 87L29 96\" fill=\"none\" stroke=\"#5b3b24\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> </g> </g> </svg></div></div> </div> <button type=\"button\" class=\"iskip\" tabindex=\"-1\">Passer</button> </div>";
  var CYCLE=1500, STEP=CYCLE/2, WALK_IN=3000, WALK_OUT=2600;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var running=null;

  /* ---- sons (Web Audio, seulement si le son du site est activé) ---- */
  var AC=null,noise=null;
  function soundOn(){try{return localStorage.getItem('qsnd')==='1'}catch(e){return false}}
  function ctx(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==='suspended')AC.resume();return AC}
  function heel(at,pan,vol){
    var a=ctx();if(!a)return;var t=a.currentTime+.03+Math.max(0,at);
    if(!noise){noise=a.createBuffer(1,Math.floor(a.sampleRate*.08),a.sampleRate);var d=noise.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
    var out=a.createGain();out.gain.value=vol;
    if(a.createStereoPanner){var p=a.createStereoPanner();p.pan.value=pan;out.connect(p);p.connect(a.destination)}else out.connect(a.destination);
    var n=a.createBufferSource();n.buffer=noise;var bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=3200;bp.Q.value=1.2;var g=a.createGain();
    g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);n.connect(bp);bp.connect(g);g.connect(out);n.start(t);n.stop(t+.08);
    var o=a.createOscillator(),og=a.createGain();o.type='triangle';o.frequency.setValueAtTime(2100,t);o.frequency.exponentialRampToValueAtTime(700,t+.035);
    og.gain.setValueAtTime(.5,t);og.gain.exponentialRampToValueAtTime(.001,t+.045);o.connect(og);og.connect(out);o.start(t);o.stop(t+.06);
    var b=a.createOscillator(),bg=a.createGain();b.type='sine';b.frequency.setValueAtTime(190,t);b.frequency.exponentialRampToValueAtTime(90,t+.06);
    bg.gain.setValueAtTime(.35,t);bg.gain.exponentialRampToValueAtTime(.001,t+.07);b.connect(bg);bg.connect(out);b.start(t);b.stop(t+.08)}
  function chime(at){var a=ctx();if(!a)return;var t=a.currentTime+at;[[783.99,0],[1046.5,.09],[1318.5,.18]].forEach(function(x){
    var o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=x[0];g.gain.setValueAtTime(0,t+x[1]);g.gain.linearRampToValueAtTime(.06,t+x[1]+.01);
    g.gain.exponentialRampToValueAtTime(.0001,t+x[1]+.7);o.connect(g);g.connect(a.destination);o.start(t+x[1]);o.stop(t+x[1]+.75)})}
  /* un claquement à chaque pose de talon : toutes les STEP ms depuis le début de la marche */
  function steps(ms,from,to,vFrom,vTo){if(!soundOn())return;var n=Math.floor(ms/STEP);
    for(var i=0;i<=n;i++){var f=n?i/n:0;heel(i*STEP/1000,from+(to-from)*f,(vFrom+(vTo-vFrom)*f)*(i%2?.85:1))}}

  function play(){
    if(running||!document.body.animate)return;
    var wrap=document.createElement('div');wrap.innerHTML=HTML;var el=wrap.firstElementChild;document.body.insertBefore(el,document.body.firstChild);
    var root=document.documentElement,prevOv=root.style.overflow;root.style.overflow='hidden';
    var done=false,timers=[];running=el;
    function T(f,ms){timers.push(setTimeout(f,ms))}
    function finish(){if(done)return;done=true;timers.forEach(clearTimeout);
      if(AC){try{AC.close()}catch(e){}AC=null;noise=null}
      el.classList.add('out');root.style.overflow=prevOv;removeEventListener('keydown',key);setTimeout(function(){el.remove();running=null},600)}
    function key(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' ')finish()}
    el.querySelector('.iskip').addEventListener('click',finish);
    el.addEventListener('click',finish);
    addEventListener('keydown',key);
    function go(){
      var stg=el.querySelector('.stage'),ltr=el.querySelector('.ltr'),w=el.querySelector('.wmn'),face=el.querySelector('.face');
      var W=stg.clientWidth,Hs=stg.clientHeight;
      var Eh=Hs*95/322,slotTop=Hs*95/322,slotRight=W*794/900,base=Hs*186/322;
      var H=Eh*3,Ww=H*120/260,k=H/260;
      var wl=slotRight-29*k+2,wt=base-256*k;
      w.style.width=Ww+'px';w.style.height=H+'px';w.style.left=wl+'px';w.style.top=wt+'px';
      var dy=(wt+96*k-Eh*.42)-slotTop;
      var sr=stg.getBoundingClientRect(),dx=innerWidth-sr.left-wl+20,ease='cubic-bezier(.3,.15,.55,1)';
      el.classList.add('walk');
      steps(WALK_IN-200,.85,.1,.22,.42);
      w.animate([{transform:'translateX('+dx+'px)'},{transform:'none'}],{duration:WALK_IN,easing:ease,fill:'both'});
      ltr.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate(0,'+dy+'px)'}],{duration:WALK_IN,easing:ease,fill:'both'});
      T(function(){el.classList.remove('walk');el.classList.add('drop');
        ltr.animate([{transform:'translate(0,'+dy+'px)'},{transform:'translate(0,4px)',offset:.75},{transform:'none'}],{duration:560,easing:'cubic-bezier(.5,0,.6,1)',fill:'both'});
        if(soundOn())chime(.42)},WALK_IN+80);
      T(function(){face.classList.add('back');el.classList.remove('drop')},WALK_IN+1000);
      T(function(){el.classList.add('walk');steps(WALK_OUT-500,.1,.9,.4,.12);var out=innerWidth-sr.left-wl+40;
        w.animate([{transform:'none'},{transform:'translateX('+out+'px)'}],{duration:WALK_OUT,easing:'cubic-bezier(.4,0,.85,.7)',fill:'both'})},WALK_IN+1250);
      T(finish,WALK_IN+1250+WALK_OUT-500);
    }
    var img=el.querySelector('.base');
    if(img.complete)T(go,450);else{img.addEventListener('load',function(){T(go,350)});img.addEventListener('error',finish)}
  }
  window.qIntro=play;

  /* 1re arrivée de la visite sur la page d'accueil */
  var seen=false;try{seen=sessionStorage.getItem('qIntro')==='1'}catch(e){}
  if(!reduce&&!seen&&location.pathname==='/'){try{sessionStorage.setItem('qIntro','1')}catch(e){}play()}

  /* à chaque clic sur le logo d'accueil */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.logo');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||reduce)return;
    setTimeout(function(){if(location.pathname==='/'||location.hash==='#accueil')play()},0);
  });
})();
