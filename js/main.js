/* main interactions */

(function(){
  var topbar=document.getElementById('topbar');
  var nav=document.getElementById('mainnav');
  var burger=document.getElementById('burger');
  var outline=document.getElementById('outline');
  var links=[].slice.call(document.querySelectorAll('.mainnav a'));
  var outlineLinks=[].slice.call(document.querySelectorAll('.outline a'));
  var year=document.getElementById('yr');
  if(year){year.textContent=new Date().getFullYear();}

  /* mobile top menu */
  if(burger&&nav){
    burger.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
  }
  /* close mobile menu after a click */
  [].slice.call(document.querySelectorAll('a[href^="#"]')).forEach(function(a){
    a.addEventListener('click',function(){
      if(nav){nav.classList.remove('open');}
      if(burger){burger.setAttribute('aria-expanded','false');}
      var t=document.querySelector(a.getAttribute('href'));
      if(t){t.scrollIntoView({behavior:'smooth',block:'start'});}
    });
  });

  /* shadow under sticky bar */
  function onScroll(){
    if(window.pageYOffset>6){topbar.classList.add('stuck');}else{topbar.classList.remove('stuck');}
  }

  /* scroll-spy: highlight the current section in nav and outline */
  var watched=[].slice.call(document.querySelectorAll('section[id],article[id],div[id^="sub-"]'));
  function absTop(n){
    return n.getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop);
  }
  function currentTop(){
    var y=(window.pageYOffset||document.documentElement.scrollTop)+110,best=null,i,n;
    for(i=0;i<watched.length;i++){
      n=watched[i];
      if(absTop(n)<=y){best=n;}
    }
    /* keep the deepest match on the same target position */
    return best;
  }
  function spy(){
    var c=currentTop();if(!c)return;
    var id='#'+c.id;
    links.forEach(function(l){
      var h=l.getAttribute('href');
      l.classList.toggle('active',h===id||(h==='#products'&&id.indexOf('#cat-')===0));
    });
    outlineLinks.forEach(function(l){l.classList.toggle('here',l.getAttribute('href')===id);});
  }
  window.addEventListener('scroll',function(){onScroll();spy();},{passive:true});
  window.addEventListener('resize',spy);
  onScroll();spy();

  /* ============ hero banner slider ============ */
  var hero=document.getElementById('hero');
  if(hero){
    var shots=[].slice.call(hero.querySelectorAll('.shot'));
    var dots=[].slice.call(hero.querySelectorAll('.dot-btn'));
    var idx=0,timer=null,DEL=5200;
    var mq=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
    var calm=mq?mq.matches:false;
    function render(){
      for(var k=0;k<shots.length;k++){
        shots[k].classList.toggle('on',k===idx);
      }
      for(var j=0;j<dots.length;j++){
        dots[j].classList.toggle('on',j===idx);
        dots[j].setAttribute('aria-selected',j===idx?'true':'false');
      }
      hero.classList.toggle('copy-on',idx===0);
    }
    function go(n){ idx=(n+shots.length)%shots.length; render(); }
    function play(){ if(timer||calm||shots.length<2){return;} timer=setInterval(function(){go(idx+1);},DEL); }
    function pause(){ if(timer){ clearInterval(timer); timer=null; } }
    function step(n){ pause(); go(n); play(); }
    var pv=document.getElementById('shotPrev');
    var nx=document.getElementById('shotNext');
    if(pv){ pv.addEventListener('click',function(){ step(idx-1); }); }
    if(nx){ nx.addEventListener('click',function(){ step(idx+1); }); }
    for(var d=0;d<dots.length;d++){
      (function(n){ dots[n].addEventListener('click',function(){ step(n); }); })(d);
    }
    hero.addEventListener('mouseenter',pause);
    hero.addEventListener('mouseleave',play);
    hero.addEventListener('focusin',pause);
    hero.addEventListener('focusout',play);
    document.addEventListener('visibilitychange',function(){ if(document.hidden){pause();}else{play();} });
    var box=hero.querySelector('.shots');
    if(box){
      var sx=null;
      box.addEventListener('touchstart',function(e){ sx=e.touches[0].clientX; pause(); },{passive:true});
      box.addEventListener('touchend',function(e){
        if(sx===null){return;}
        var dx=e.changedTouches[0].clientX-sx;
        if(Math.abs(dx)>42){ go(dx<0?idx+1:idx-1); }
        sx=null; play();
      },{passive:true});
    }
    render();
    play();
  }

  /* reveal on scroll: height independent, never leaves content hidden */
  var rvEls = [].slice.call(document.querySelectorAll('.card,.strip-item'));
  var noAnim = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rvEls.length && !noAnim) {
    for (var ri = 0; ri < rvEls.length; ri++) {
      rvEls[ri].style.opacity = 0;
      rvEls[ri].style.transition = 'opacity .5s ease';
    }
    var revealScroll = function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      for (var rj = 0; rj < rvEls.length; rj++) {
        var el = rvEls[rj];
        if (el.style.opacity === '1') { continue; }
        var rc = el.getBoundingClientRect();
        if (rc.top < vh && rc.bottom > 0) { el.style.opacity = 1; }
      }
    };
    window.addEventListener('scroll', revealScroll, true);
    window.addEventListener('resize', revealScroll);
    window.addEventListener('load', revealScroll);
    revealScroll();
    setTimeout(revealScroll, 200);
    setTimeout(revealScroll, 900);
  }
})();

