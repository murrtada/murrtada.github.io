(function(){
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

  $('#yr').textContent = new Date().getFullYear();

  /* sticky nav state */
  var nav = $('#nav');
  function onScroll(){ nav.classList.toggle('scrolled', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* mobile menu */
  var burger = $('#burger'), links = $('#links');
  function setMenu(open){
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function(){ setMenu(!links.classList.contains('open')); });
  $$('a', links).forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') setMenu(false); });

  /* scroll spy */
  var spy = $$('#links a[href^="#"]:not(.nav-cta)');
  var spyIO = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        spy.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      }
    });
  }, {rootMargin:'-45% 0px -50% 0px'});
  spy.forEach(function(a){ var t = $(a.getAttribute('href')); if(t) spyIO.observe(t); });

  /* reveal on scroll */
  var revIO = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); revIO.unobserve(e.target); }
    });
  }, {threshold:0.12});
  $$('.reveal, .f').forEach(function(el){ revIO.observe(el); });

  /* stat counters */
  var statsEl = $('#stats'), counted = false;
  function count(){
    $$('.num[data-to]').forEach(function(n){
      var to = parseFloat(n.dataset.to), dec = +n.dataset.dec || 0, start = null, dur = 1200;
      function step(t){
        if(start === null) start = t;
        var p = Math.min((t - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        n.textContent = (to * eased).toFixed(dec);
        if(p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  if(!reduce){
    new IntersectionObserver(function(es, o){
      if(es[0].isIntersecting && !counted){ counted = true; count(); o.disconnect(); }
    }, {threshold:0.5}).observe(statsEl);
  }

  /* findings filter */
  var chips = $$('.chip'), cards = $$('.f');
  chips.forEach(function(c){
    c.addEventListener('click', function(){
      chips.forEach(function(x){ x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); });
      var f = c.dataset.f;
      cards.forEach(function(card){
        var show = f === 'all' || card.dataset.s === f;
        card.classList.toggle('hide', !show);
        if(show) card.classList.add('in');
      });
    });
  });

  /* cursor glow (fine pointers only) */
  var glow = $('#glow');
  if(!reduce && window.matchMedia('(pointer: fine)').matches){
    window.addEventListener('mousemove', function(e){
      glow.style.opacity = 1;
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, {passive:true});
  }

})();
