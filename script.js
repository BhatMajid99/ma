(function(){
  var heartPath = "M12 20.5s-7.5-4.6-10-9.2C.4 8 1.8 4.5 5 3.6c2.1-.6 4.2.3 5.4 2.1l1.6 2.3 1.6-2.3C14.8 3.9 16.9 3 19 3.6c3.2.9 4.6 4.4 3 7.7-2.5 4.6-10 9.2-10 9.2z";

  // small heart burst on meaningful taps
  var trail = document.getElementById('heart-trail');
  function spawnHeart(x,y,big){
    var h = document.createElement('div');
    h.className = big ? 'confetti-heart' : 'burst-heart';
    h.style.left = (x-7)+'px'; h.style.top = (y-7)+'px';
    if(big){
      h.style.left = x+'vw'; h.style.top = '-5vh';
      h.style.setProperty('--sway', (Math.random()*60-30)+'px');
      h.style.animationDuration = (3.2 + Math.random()*2.2)+'s';
      h.style.color = Math.random() > .5 ? 'var(--rose)' : 'var(--gold)';
      h.style.width = h.style.height = (0.8 + Math.random()*0.9)+'rem';
    }
    h.innerHTML = '<svg class="icon" viewBox="0 0 24 24" style="width:100%;height:100%;stroke-width:2"><path d="'+heartPath+'"/></svg>';
    trail.appendChild(h);
    setTimeout(function(){ h.remove(); }, big ? 5500 : 950);
  }
  document.querySelectorAll('.icon-btn, #yes-btn, .reason-card').forEach(function(el){
    el.addEventListener('click', function(){
      var r = el.getBoundingClientRect();
      spawnHeart(r.left + r.width/2, r.top + r.height/2, false);
    });
  });

  // tap-to-open icon buttons
  var iconBtns = document.querySelectorAll('.icon-btn[data-target]');
  iconBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var target = document.getElementById(btn.getAttribute('data-target'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      target.classList.toggle('show', !open);
      if(!open){ target.scrollIntoView({behavior:'smooth', block:'nearest'}); }
    });
  });

  // ambient petals — quiet single layer
  var wrap = document.getElementById('petals');
  var glyphs = ['♥','❀','✦','🧸','♥'];
  var count = window.innerWidth < 480 ? 10 : 16;
  for(var i=0;i<count;i++){
    var p = document.createElement('span');
    p.className='petal';
    p.textContent = glyphs[i % glyphs.length];
    p.style.left = (Math.random()*100)+'vw';
    p.style.fontSize = (0.7 + Math.random()*0.9)+'rem';
    p.style.setProperty('--drift', (Math.random()*80-40)+'px');
    var dur = 10 + Math.random()*14;
    p.style.animationDuration = dur+'s';
    p.style.animationDelay = (Math.random()*dur)+'s';
    wrap.appendChild(p);
  }

  // twinkling stars, behind everything, just in the hero's night-sky feel
  var starsWrap = document.getElementById('stars');
  if(starsWrap){
    var starCount = window.innerWidth < 480 ? 28 : 46;
    for(var s=0; s<starCount; s++){
      var star = document.createElement('span');
      star.className = 'star';
      star.style.left = (Math.random()*100)+'vw';
      star.style.top = (Math.random()*60)+'vh';
      var size = 1 + Math.random()*1.6;
      star.style.width = star.style.height = size+'px';
      star.style.animationDuration = (2.5 + Math.random()*3.5)+'s';
      star.style.animationDelay = (Math.random()*4)+'s';
      starsWrap.appendChild(star);
    }
  }

  // scroll reveal — fade/rise elements into view once, gently staggered
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  // reasons — cycle through on click/keypress
  var reasons = [
    "Because you make ordinary days feel like they matter.",
    "Because you remember the small things I forget about myself.",
    "Because you've been my steadiest place for five years.",
    "Because I'm a better person standing next to you.",
    "Because you still choose me, even on the hard days.",
    "Because home was never a place — it was always you.",
    "Because I'd rather fix this with you than start over with anyone else.",
    "Because five years with you still feels like the beginning."
  ];
  var order = reasons.map(function(_,i){return i;});
  for(var oi=order.length-1; oi>0; oi--){
    var oj = Math.floor(Math.random()*(oi+1));
    var ot = order[oi]; order[oi]=order[oj]; order[oj]=ot;
  }
  var idx = 0;
  var card = document.getElementById('reasonCard');
  var textEl = document.getElementById('reasonText');
  var promptEl = document.getElementById('reasonPrompt');
  var iconEl = document.getElementById('reasonIcon');
  var dotsWrap = document.getElementById('reasonDots');
  reasons.forEach(function(_,i){
    var svgEl = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svgEl.setAttribute('viewBox','0 0 24 24'); svgEl.setAttribute('class','icon');
    svgEl.innerHTML = '<path d="'+heartPath+'"/>';
    svgEl.dataset.i = i;
    dotsWrap.appendChild(svgEl);
  });
  var dotEls = dotsWrap.querySelectorAll('.icon');

  function showNext(){
    promptEl.classList.add('hide');
    textEl.classList.remove('show');
    iconEl.classList.remove('show');
    card.classList.add('pulse');
    setTimeout(function(){ card.classList.remove('pulse'); }, 420);
    setTimeout(function(){
      textEl.textContent = reasons[order[idx % order.length]];
      textEl.classList.add('show');
      iconEl.classList.add('show');
      dotEls.forEach(function(d,i){ d.classList.toggle('filled', i <= (idx % reasons.length)); });
      idx++;
    }, 180);
  }
  card.addEventListener('click', showNext);
  card.addEventListener('keypress', function(e){ if(e.key==='Enter' || e.key===' ') showNext(); });

  // playful "no" button dodges, "yes" reveals message
  var noBtn = document.getElementById('no-btn');
  var yesBtn = document.getElementById('yes-btn');
  var wrapEl = document.querySelector('.choice-wrap');
  var dodges = 0;
  function dodge(){
    if(dodges > 5) return;
    dodges++;
    var rect = wrapEl.getBoundingClientRect();
    var maxX = Math.max(rect.width - noBtn.offsetWidth - 10, 40);
    var maxY = Math.max(rect.height - noBtn.offsetHeight - 10, 20);
    noBtn.style.position='absolute';
    noBtn.style.left = (Math.random()*maxX)+'px';
    noBtn.style.top = (Math.random()*maxY)+'px';
  }
  noBtn.addEventListener('mouseenter', dodge);
  noBtn.addEventListener('touchstart', function(e){ e.preventDefault(); dodge(); }, {passive:false});
  noBtn.addEventListener('click', function(e){ e.preventDefault(); dodge(); });

  var finalMsg = document.getElementById('final-message');
  var celebrated = false;
  yesBtn.addEventListener('click', function(){
    finalMsg.classList.add('open');
    finalMsg.scrollIntoView({behavior:'smooth', block:'center'});
    if(!celebrated){
      celebrated = true;
      // a gentle shower of hearts across the whole screen
      for(var c=0; c<26; c++){
        (function(delay){
          setTimeout(function(){ spawnHeart(Math.random()*100, 0, true); }, delay);
        })(c*90);
      }
    }
  });
})();
