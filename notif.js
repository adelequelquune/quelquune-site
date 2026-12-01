/* Centre de notifications commun aux espaces Qlub, incubée et mentore.
   Usage : QNotif.init({rpc:(fn,args)=>Promise, live:async()=>[{title,items:[{t,s,href}]}]}) */
(function(){
  const css=`
.qn-bell{position:relative;display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--line,#D9CFC0);background:var(--paper,#FCFBF7);color:var(--cocoa,#392C27);cursor:pointer;flex:none;margin-right:6px;transition:transform .2s}
.qn-bell:hover{transform:translateY(-1px)}
.qn-bell svg{width:20px;height:20px}
.qn-bell.ring svg{animation:qnring 1.2s ease 1}
@keyframes qnring{0%,100%{transform:rotate(0)}15%{transform:rotate(14deg)}30%{transform:rotate(-12deg)}45%{transform:rotate(8deg)}60%{transform:rotate(-5deg)}}
.qn-n{position:absolute;top:-3px;right:-3px;min-width:17px;height:17px;padding:0 4px;border-radius:999px;background:#E0352B;color:#fff;font:700 10.5px/17px Manrope,Arial,sans-serif;text-align:center;box-shadow:0 0 0 2px var(--bg,#F7F5EF);animation:qnpop .35s cubic-bezier(.2,1.6,.4,1)}
@keyframes qnpop{from{transform:scale(0)}to{transform:scale(1)}}
.qn-panel{position:fixed;top:78px;right:max(12px,calc((100vw - 1180px)/2 + 12px));width:min(400px,calc(100vw - 24px));max-height:min(72vh,640px);overflow:auto;background:var(--paper,#FCFBF7);border:1px solid var(--line,#D9CFC0);border-radius:14px;box-shadow:0 24px 60px -24px rgba(57,44,39,.45);z-index:60;font:400 15px/1.5 Manrope,Arial,sans-serif;color:var(--ink,#392C27)}
.qn-panel header{position:sticky;top:0;background:inherit;display:flex;justify-content:space-between;align-items:center;padding:16px 18px 10px;border-bottom:1px solid var(--line,#D9CFC0)}
.qn-panel h2{font:500 20px Gelasio,Georgia,serif;margin:0}
.qn-panel h3{font:600 11.5px Manrope,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#9A7B5B;margin:16px 18px 6px}
.qn-panel ul{list-style:none;margin:0;padding:0 10px}
.qn-panel li a,.qn-panel li div{display:block;padding:10px 10px;border-radius:10px;text-decoration:none;color:inherit}
.qn-panel li a:hover{background:#F3ECE2}
.qn-panel li.new a,.qn-panel li.new div{background:#F3ECE2}
.qn-panel li b{display:block;font-weight:600;font-size:14.5px}
.qn-panel li span{display:block;font-size:13.5px;color:#6B5A4F}
.qn-panel li small{display:block;font-size:12px;color:#9A7B5B;margin-top:2px}
.qn-empty{padding:12px 20px;color:#6B5A4F;font-size:14px}
.qn-x{border:0;background:none;font-size:24px;line-height:1;cursor:pointer;color:inherit}
.qn-foot{padding:12px 18px 16px;font-size:12.5px;color:#9A7B5B}
@media(max-width:560px){.qn-panel{top:70px;right:12px}}`;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ago=d=>{const m=Math.round((Date.now()-new Date(d))/6e4);if(m<1)return"à l'instant";if(m<60)return'il y a '+m+' min';const h=Math.round(m/60);if(h<24)return'il y a '+h+' h';const j=Math.round(h/24);return j===1?'hier':'il y a '+j+' jours'};
  const BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
  let O=null,btn=null,panel=null,last=0;
  async function count(){try{const n=await O.rpc('notif_count');setN(+n||0)}catch(e){}}
  function setN(n){if(!btn)return;const b=btn.querySelector('.qn-n');b.textContent=n>9?'9+':n;b.hidden=!n;btn.setAttribute('aria-label',n?n+' notification'+(n>1?'s':'')+' non lue'+(n>1?'s':''):'Notifications');if(n>last)btn.classList.remove('ring'),void btn.offsetWidth,btn.classList.add('ring');last=n}
  function close(){if(panel){panel.remove();panel=null;btn.setAttribute('aria-expanded','false')}}
  async function open(){
    if(panel){close();return}
    panel=document.createElement('div');panel.className='qn-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Notifications');
    panel.innerHTML='<header><h2>Notifications</h2><button class="qn-x" type="button" aria-label="Fermer">×</button></header><p class="qn-empty">Chargement…</p>';
    document.body.appendChild(panel);btn.setAttribute('aria-expanded','true');
    panel.querySelector('.qn-x').onclick=close;
    let d={items:[]},live=[];
    try{[d,live]=await Promise.all([O.rpc('notif_list',{p_limit:30}),O.live?O.live().catch(()=>[]):Promise.resolve([])])}catch(e){}
    if(!panel)return;
    const it=(d&&d.items)||[];
    const item=x=>{const inner=`<b>${esc(x.t||x.title)}</b>${(x.s||x.body)?`<span>${esc(x.s||x.body)}</span>`:''}${x.created_at?`<small>${ago(x.created_at)}</small>`:''}`;const href=x.href||x.link;return `<li class="${x.created_at&&!x.read_at?'new':''}">${href?`<a href="${esc(href)}">${inner}</a>`:`<div>${inner}</div>`}</li>`};
    let h='<h3>Nouveautés</h3>'+(it.length?`<ul>${it.slice(0,20).map(item).join('')}</ul>`:'<p class="qn-empty">Rien de nouveau pour l\'instant.</p>');
    (live||[]).forEach(sec=>{if(sec&&sec.items&&sec.items.length)h+=`<h3>${esc(sec.title)}</h3><ul>${sec.items.map(item).join('')}</ul>`});
    h+='<p class="qn-foot">Au-delà de 8 notifications non lues, un récapitulatif t\'est envoyé par e-mail.</p>';
    panel.innerHTML=panel.querySelector('header').outerHTML+h;panel.querySelector('.qn-x').onclick=close;
    panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{const u=new URL(a.href,location.href);if(u.pathname===location.pathname){close();if(u.hash&&O.onHash)setTimeout(()=>O.onHash(u.hash.slice(1)),0)}}));
    if(it.some(x=>!x.read_at)){try{await O.rpc('notif_read_all')}catch(e){}setN(0)}
  }
  function init(opts){
    O=opts;if(btn)return;
    const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    btn=document.createElement('button');btn.type='button';btn.className='qn-bell';btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-expanded','false');btn.innerHTML=BELL+'<span class="qn-n" hidden></span>';
    const who=document.getElementById('who');who.parentNode.insertBefore(btn,who);
    btn.onclick=open;
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
    document.addEventListener('click',e=>{if(panel&&!panel.contains(e.target)&&!btn.contains(e.target))close()});
    count();setInterval(count,45000);
  }
  function destroy(){close();if(btn){btn.remove();btn=null}}
  window.QNotif={init,destroy,refresh:count};
})();
