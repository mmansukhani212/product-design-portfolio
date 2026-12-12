(()=>{
  const landing=document.querySelector('.landing-space');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const motion=landing.querySelector('.landing-motion');
  const doodles=[...landing.querySelectorAll('.landing-doodle')];
  const note=landing.querySelector('.doodle-note');
  function setPaused(paused){
    landing.classList.toggle('motion-paused',paused);
    motion.setAttribute('aria-pressed',String(paused));
    motion.textContent=paused?'Resume Motion':'Pause Motion';
  }
  motion.hidden=reduce.matches;
  setPaused(reduce.matches);
  motion.addEventListener('click',()=>setPaused(!landing.classList.contains('motion-paused')));
  reduce.addEventListener('change',()=>{motion.hidden=reduce.matches;setPaused(reduce.matches);});
  doodles.forEach(button=>button.addEventListener('click',()=>{
    const activate=button.getAttribute('aria-pressed')!=='true';
    doodles.forEach(doodle=>{doodle.setAttribute('aria-pressed','false');doodle.classList.remove('is-active');});
    button.setAttribute('aria-pressed',String(activate));
    button.classList.toggle('is-active',activate);
    note.textContent=activate?button.dataset.note:'';
  }));
})();
