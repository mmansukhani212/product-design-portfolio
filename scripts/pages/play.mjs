import {renderRendersCollage} from './play-galleries/renders/collage.mjs';
import {renderBrandingCollage} from './play-galleries/branding.mjs';
import renderSocialCollage from './play-galleries/social.mjs';
import {renderCollagesArtwork} from './play-galleries/collages.mjs';

export default function renderPlay({e, projects}) {
  const card = project => `<article class="play-card play-interactive" data-project="${e(project.id)}">
    <button class="play-card-trigger" type="button" data-play-project="${e(project.id)}" aria-haspopup="dialog" aria-controls="play-modal" aria-labelledby="${e(project.id)}-title ${e(project.id)}-category">
      <span class="artwork-slot project-art"><img src="/assets/play/${e(project.card)}" width="${project.cardWidth}" height="${project.cardHeight}" alt="" loading="lazy" decoding="async"></span>
    </button>
    <div class="card-label"><div><h3 id="${e(project.id)}-title">${e(project.name)}</h3><p id="${e(project.id)}-category">${e(project.category)}</p></div><span class="card-arrow arrow" aria-hidden="true">↗</span></div>
  </article>`;
  return `<div class="play-wrap">
    <section class="play-intro" aria-labelledby="play-title"><h1 id="play-title">My sandbox to mess around and have fun</h1><p class="play-subtitle">Small redesigns, microinteractions and visuals that I made along the way</p></section>
    <section class="play-section" id="experience" aria-labelledby="experience-title">
      <div class="play-section-heading"><div><h2 id="experience-title">Experience Design</h2><p class="section-subtitle">Small ideas. Better everyday experiences.</p></div></div>
      <div class="experience-grid">${projects.map(card).join('')}</div>
    </section>
    <section class="play-section" id="branding" aria-labelledby="branding-title">
      <div class="play-section-heading"><h2 id="branding-title">Branding &amp; Identity</h2></div>
      ${renderBrandingCollage({assetUrl:'/assets/play/branding-collage.webp'}).html}
    </section>
    ${renderSocialCollage()}
    <section class="play-section" id="collages" aria-labelledby="collages-title">
      <div class="play-section-heading"><h2 id="collages-title">Collages</h2></div>
      ${renderCollagesArtwork('/assets/play/play-collages.webp')}
    </section>
    <section class="play-section render-section" id="renders" aria-labelledby="renders-title">
      <div class="play-section-heading"><div><h2 id="renders-title">3D Modeling &amp; Renders</h2><p class="section-subtitle">A different dimension of play.</p></div></div>
      ${renderRendersCollage().html}
    </section>
  </div>
  <dialog id="play-modal" class="play-modal" aria-labelledby="play-modal-title" aria-describedby="play-modal-description">
    <button class="play-modal-close" type="button" aria-label="Close Project" autofocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="play-modal-layout">
      <div class="play-modal-media"><img id="play-modal-image" alt="" width="960" height="675" hidden><video id="play-modal-video" muted loop playsinline preload="none" hidden></video><button class="play-motion-toggle" type="button" aria-pressed="false">Pause Animation</button></div>
      <div class="play-modal-copy"><p class="play-modal-category"></p><h2 id="play-modal-title"></h2><p id="play-modal-description"></p><p class="play-modal-detail"></p></div>
    </div>
  </dialog>
  <dialog id="gallery-modal" class="gallery-modal" aria-label="Artwork Viewer">
    <button class="gallery-close" type="button" aria-label="Close Artwork" autofocus>×</button>
    <button class="gallery-previous" type="button" aria-label="Previous Artwork">←</button>
    <div class="gallery-image-frame"><img class="gallery-full-image" alt="" decoding="async"></div>
    <button class="gallery-next" type="button" aria-label="Next Artwork">→</button>
    <span class="sr-only gallery-status" role="status" aria-live="polite"></span>
  </dialog>
  <script id="play-project-data" type="application/json">${JSON.stringify(projects).replace(/</g,'\\u003c')}</script>`;
}
