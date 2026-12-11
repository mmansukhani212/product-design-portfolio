export default function renderPlay({e, projects}) {
  const card = project => `<article class="play-card play-interactive" data-project="${e(project.id)}">
    <button class="play-card-trigger" type="button" data-play-project="${e(project.id)}" aria-haspopup="dialog" aria-controls="play-modal" aria-labelledby="${e(project.id)}-title ${e(project.id)}-category">
      <span class="artwork-slot project-art"><img src="/assets/play/${e(project.card)}" width="${project.cardWidth}" height="${project.cardHeight}" alt="" loading="lazy" decoding="async"></span>
    </button>
    <div class="card-label"><div><h3 id="${e(project.id)}-title">${e(project.name)}</h3><p id="${e(project.id)}-category">${e(project.category)}</p></div><span class="card-arrow arrow" aria-hidden="true">↗</span></div>
  </article>`;
  const visual = [['VNA','Branding & Logo Design','blue'],['Social Media Marketing','LinkedIn Post Designs','sky'],['Mood Boards','','lavender'],['Collages','','sand']];
  return `<div class="play-wrap">
    <section class="play-intro" aria-labelledby="play-title"><h1 id="play-title">My sandbox to mess around and have fun</h1><p class="play-subtitle">Small redesigns, microinteractions and visuals that I made along the way</p></section>
    <section class="play-section" id="experience" aria-labelledby="experience-title">
      <div class="play-section-heading"><div><h2 id="experience-title">Experience Design</h2><p class="section-subtitle">Small ideas. Better everyday experiences.</p></div></div>
      <div class="experience-grid">${projects.map(card).join('')}</div>
    </section>
    <section class="play-section" id="visual" aria-labelledby="visual-title">
      <div class="play-section-heading"><div><h2 id="visual-title">Visual Design</h2><p class="section-subtitle">Exploring form, colour, and identity.</p></div></div>
      <div class="visual-grid">${visual.map(([name,category,colour])=>`<article class="play-card ${colour}"><div class="artwork-slot" role="img" aria-label="${e(name)} artwork pending"><span class="slot-cross" aria-hidden="true">+</span><span class="pending">${e(name)} artwork to come</span></div><div class="card-label"><div><h3>${e(name)}</h3>${category?`<p>${e(category)}</p>`:''}</div><span class="card-arrow arrow" aria-hidden="true">↗</span></div></article>`).join('')}</div>
    </section>
    <section class="play-section render-section" id="renders" aria-labelledby="renders-title">
      <div class="play-section-heading"><div><h2 id="renders-title">3D Modeling &amp; Renders</h2><p class="section-subtitle">A different dimension of play.</p></div></div>
      <div class="render-collage">${Array.from({length:6},(_,i)=>`<div class="render-slot render-${i+1}" role="img" aria-label="Render image ${i+1} to be supplied"><svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="5" y="7" width="26" height="22" rx="2"/><circle cx="12" cy="14" r="2"/><path d="m6 26 9-8 6 5 4-4 6 7"/></svg></div>`).join('')}</div>
    </section>
  </div>
  <dialog id="play-modal" class="play-modal" aria-labelledby="play-modal-title" aria-describedby="play-modal-description">
    <button class="play-modal-close" type="button" aria-label="Close Project" autofocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="play-modal-layout">
      <div class="play-modal-media"><img id="play-modal-image" alt="" width="960" height="675" hidden><video id="play-modal-video" muted loop playsinline preload="none" hidden></video><button class="play-motion-toggle" type="button" aria-pressed="false">Pause Animation</button></div>
      <div class="play-modal-copy"><p class="play-modal-category"></p><h2 id="play-modal-title"></h2><p id="play-modal-description"></p><p class="play-modal-detail"></p></div>
    </div>
  </dialog>
  <script id="play-project-data" type="application/json">${JSON.stringify(projects).replace(/</g,'\\u003c')}</script>`;
}
