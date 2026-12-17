(() => {
  const track = document.querySelector('#showcase [data-uxs-track]');
  if (!track) return;
  const stage = track.querySelector('.uxs-stage');
  const cards = [...stage.querySelectorAll('[data-uxs-card]')];
  const images = cards.map(card => card.querySelector('[data-uxs-media] img'));
  if (cards.length < 2 || images.some(image => !image)) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, step = 0, offset = 0;
  function reset() {
    track.classList.remove('uxs-on');
    track.style.removeProperty('--uxs-deck');
    cards.forEach(card => {
      card.style.removeProperty('visibility');
      card.style.removeProperty('z-index');
      delete card.dataset.uxsLayer;
    });
  }
  function draw() {
    frame = 0;
    if (!track.classList.contains('uxs-on')) return;
    const progress = Math.max(0, Math.min(cards.length-1,(offset-track.getBoundingClientRect().top)/step));
    cards.forEach((card,i) => {
      const d = i - progress, t = Math.min(1,Math.max(0,-d)), depth = Math.min(4,Math.max(0,d));
      card.style.setProperty('--uxs-y', (depth*13-t*20)+'px');
      card.style.setProperty('--uxs-scale',1-depth*.045-t*.022);
      card.style.setProperty('--uxs-angle',(-3*t)+'deg');
      card.style.setProperty('--uxs-opacity',1-t*t*(3-2*t));
      card.style.zIndex = String(10-i);
      card.style.visibility = d<=-1?'hidden':'visible';
      card.dataset.uxsLayer = String(i);
    });
  }
  function measure() {
    reset();
    if (reduce.matches || images.some(image => !image.complete || !image.naturalWidth)) return;
    const narrow = innerWidth <= 700;
    const header = document.querySelector('#portfolio-header,.topbar');
    const headerBottom = Math.max(0,header?.getBoundingClientRect().bottom || 0);
    const bottomGutter = narrow ? 82 : 34;
    track.style.setProperty('--uxs-image-cap', Math.round(Math.max(140, Math.min(430, (innerHeight-headerBottom-bottomGutter)*(narrow?.37:.66))))+'px');
    track.classList.add('uxs-on');
    const height = Math.ceil(Math.max(...cards.map(card=>card.offsetHeight)));
    const free = innerHeight-headerBottom-bottomGutter-height;
    if (free<66 || !height) {reset();return;}
    offset = Math.round(headerBottom+Math.max(34,free*.47));
    step = Math.round(Math.min(500,Math.max(290,innerHeight*.52)));
    track.style.setProperty('--uxs-top',offset+'px');
    track.style.setProperty('--uxs-deck',height+'px');
    track.style.setProperty('--uxs-travel',Math.round((cards.length-1+.25)*step)+'px');
    draw();
  }
  const schedule=()=>{if(!frame&&track.classList.contains('uxs-on'))frame=requestAnimationFrame(draw);};
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',measure,{passive:true});
  reduce.addEventListener('change',measure);
  images.forEach(image=>image.addEventListener('load',measure,{once:true}));
  document.fonts?.ready.then(measure);
  track.addEventListener('focusin',event=>{
    if(!track.classList.contains('uxs-on') || !event.target.matches('[data-uxs-open]:focus-visible'))return;
    const i=cards.indexOf(event.target.closest('[data-uxs-card]'));
    const top=track.getBoundingClientRect().top;
    if(i===0&&top>=offset&&event.target.getBoundingClientRect().bottom<=innerHeight)return;
    if(i>=0){scrollTo({top:scrollY+top-offset+i*step,behavior:'instant'});draw();}
  });
  measure();
})();
