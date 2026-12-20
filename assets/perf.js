/* Over the Moon — runtime performance helpers (no visual changes) */
(function(){
  var vids=[].slice.call(document.querySelectorAll('video[autoplay]'));
  var vis=new WeakMap();
  function safePlay(v){var p=v.play();if(p&&p.catch)p.catch(function(){})}
  /* only play the looping background films while they are on screen and the tab is visible */
  if('IntersectionObserver' in window&&vids.length){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      vis.set(e.target,e.isIntersecting);
      if(e.isIntersecting&&!document.hidden)safePlay(e.target);else e.target.pause();
    })},{rootMargin:'120px'});
    vids.forEach(function(v){io.observe(v)});
    document.addEventListener('visibilitychange',function(){
      vids.forEach(function(v){if(document.hidden)v.pause();else if(vis.get(v))safePlay(v)})});
  }
  /* decode images off the main thread */
  [].forEach.call(document.images,function(i){if(!i.hasAttribute('decoding'))i.decoding='async'});
  /* low-power phones: ask the compositor for fewer, cheaper layers while scrolling */
  if(window.OTM_LITE){
    var st=document.createElement('style');
    st.textContent='html.lite .grain{display:none}html.lite *{will-change:auto!important}';
    document.head.appendChild(st);
  }
})();
