/* Over the Moon — background music + top-left on/off button */
(function(){
  if(window.__otmMusic)return;window.__otmMusic=1;
  var SRC='assets/moonlit-glow.mp3',VOL=.5;
  var KEY='otmMusic',TKEY='otmMusicT';
  function get(s,k){try{return s.getItem(k)}catch(e){return null}}
  function set(s,k,v){try{s.setItem(k,v)}catch(e){}}

  var css='#otmMusic{position:fixed;z-index:2147483200;top:max(10px,env(safe-area-inset-top));left:12px;width:28px;height:28px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(239,231,214,.45);background:rgba(5,5,5,.55);color:#efe7d6;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:border-color .3s,background .3s,transform .3s}'
  +'#otmMusic:hover{border-color:rgba(239,231,214,.85);background:rgba(5,5,5,.75)}'
  +'#otmMusic:focus-visible{outline:2px solid #efe7d6;outline-offset:3px}'
  +'#otmMusic svg{width:14px;height:14px;display:block}'
  +'#otmMusic .bars rect{transform-origin:50% 100%;transform-box:fill-box}'
  +'#otmMusic.on .bars rect{animation:otmEq 1s ease-in-out infinite}'
  +'#otmMusic.on .bars rect:nth-child(2){animation-delay:.22s}#otmMusic.on .bars rect:nth-child(3){animation-delay:.45s}'
  +'#otmMusic .slash{opacity:0;transition:opacity .3s}#otmMusic:not(.on) .slash{opacity:1}'
  +'@keyframes otmEq{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}'
  +'@media(prefers-reduced-motion:reduce){#otmMusic.on .bars rect{animation:none}}'
  +'@media(max-width:760px){#otmMusic{left:5px;width:26px;height:26px}#otmMusic svg{width:13px;height:13px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var a=new Audio();a.src=SRC;a.loop=true;a.preload='none';a.volume=0;
  var btn=document.createElement('button');btn.id='otmMusic';btn.type='button';
  btn.innerHTML='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><g class="bars"><rect x="2" y="3" width="2.6" height="10" rx="1.1"/><rect x="6.7" y="3" width="2.6" height="10" rx="1.1"/><rect x="11.4" y="3" width="2.6" height="10" rx="1.1"/></g><path class="slash" d="M2 14 14 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>';
  function label(){var on=!a.paused;btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on?'true':'false');btn.setAttribute('aria-label',on?'Turn music off':'Turn music on');btn.title=on?'Music: on':'Music: off'}
  label();
  function mount(){if(!btn.isConnected)document.body.appendChild(btn)}
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);

  var fade;function ramp(to,done){clearInterval(fade);fade=setInterval(function(){var d=to-a.volume;if(Math.abs(d)<.03){a.volume=to;clearInterval(fade);done&&done()}else a.volume=Math.max(0,Math.min(1,a.volume+(d>0?.03:-.03)))},40)}

  var resumeAt=parseFloat(get(sessionStorage,TKEY));
  a.addEventListener('loadedmetadata',function(){if(resumeAt>0&&resumeAt<a.duration-1){try{a.currentTime=resumeAt}catch(e){}}resumeAt=0});

  function play(){var p=a.play();if(p&&p.then)return p.then(function(){ramp(VOL);label();return true},function(){label();return false});ramp(VOL);label();return Promise.resolve(true)}
  function stop(){ramp(0,function(){a.pause();label()})}
  a.addEventListener('play',label);a.addEventListener('pause',label);

  btn.addEventListener('click',function(e){e.stopPropagation();
    if(a.paused){set(localStorage,KEY,'on');play()}else{set(localStorage,KEY,'off');unbind();stop()}});

  /* start automatically unless the visitor turned it off; browsers need a first tap/keypress */
  var evs=['pointerdown','touchend','keydown','click'];
  function onGesture(e){if(btn.contains(e.target))return;if(get(localStorage,KEY)==='off'){unbind();return}play().then(function(ok){if(ok)unbind()})}
  function unbind(){evs.forEach(function(n){document.removeEventListener(n,onGesture,true)})}
  if(get(localStorage,KEY)!=='off'){var begin=function(){setTimeout(function(){play().then(function(ok){if(!ok)evs.forEach(function(n){document.addEventListener(n,onGesture,true)})})},800)};evs.forEach(function(n){document.addEventListener(n,onGesture,true)});if(document.readyState==='complete')begin();else addEventListener('load',begin)}

  /* keep the track going between pages, and pause while the tab is hidden */
  function save(){if(a.currentTime)set(sessionStorage,TKEY,String(a.currentTime))}
  setInterval(save,1000);addEventListener('pagehide',save);
  var wasOn=false;
  document.addEventListener('visibilitychange',function(){if(document.hidden){wasOn=!a.paused;if(wasOn)a.pause()}else if(wasOn&&get(localStorage,KEY)!=='off'){a.play().catch(function(){})}});
})();
