import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {pageTools, imageViewer} from './page-tools.mjs';
import renderRokt from './pages/rokt.mjs';
import renderBlockParty from './pages/block-party.mjs';
import renderIheartmedia from './pages/iheartmedia.mjs';
import renderAbout from './pages/about.mjs';
import renderPlay from './pages/play.mjs';
import landingDoodles from './landing-doodles.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = JSON.parse(await readFile(path.join(root, 'data/site.json'), 'utf8'));
const playProjects = JSON.parse(await readFile(path.join(root, 'data/play-projects.json'), 'utf8'));
const e = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storyScripts = {rokt: 'rokt-story', 'block-party': 'block-party-concepts', iheartmedia: 'iheart-story'};
const arrow = '<span aria-hidden="true" class="arrow">↗</span>';
const resume = (className = '') => `<a class="${className}" href="${e(site.resume)}" target="_blank" rel="noopener">Resume ${arrow}<span class="sr-only"> (PDF, opens in a new tab)</span></a>`;
const header = current => `<a class="skip-link" href="#main">Skip to Content</a>
<header class="site-header"><div class="header-inner">
  <a class="wordmark" href="/" aria-label="${e(site.name)}, home"><img class="brand-mark" src="/assets/monisha-looped-m-spark.svg" width="38" height="38" alt="" aria-hidden="true"><span>Monisha<br class="mobile-break"> Mansukhani</span></a>
  <nav id="primary-nav" class="primary-nav" aria-label="Main navigation">
    <a href="/#work"${current === 'home' ? ' aria-current="page"' : ''}>Work</a><a href="/play/"${current === 'play' ? ' aria-current="page"' : ''}>Play</a><a href="/about/"${current === 'about' ? ' aria-current="page"' : ''}>About</a>
  </nav>
  <div class="header-actions">${resume('button resume-button')}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span class="menu-label">Menu</span><span aria-hidden="true" class="menu-icon"></span></button></div>
</div></header>`;
const footer = `<footer id="contact" class="site-footer"><div class="footer-top">
  <div><h2>Let's Connect!</h2></div>
  <div class="footer-contact"><a class="email-link" href="mailto:${e(site.email)}">${e(site.email)} ${arrow}</a><div class="footer-links"><a href="${e(site.linkedin)}" target="_blank" rel="noopener">LinkedIn ${arrow}<span class="sr-only"> (opens in a new tab)</span></a>${resume()}</div></div>
</div><div class="footer-bottom"><a href="/">${e(site.name)}</a><span>© 2026 · Made with love from NYC</span></div></footer>`;
const scrollJump = `<button class="scroll-jump" type="button" aria-label="Scroll to Bottom" title="Scroll to Bottom" data-direction="bottom" hidden><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6"/></svg></button>`;
const mobilePreviews = {
  'block-party': [
    ['block-party-mobile-explore.webp', 'Block Party neighborhood map and project discovery', 393, 852],
    ['block-party-mobile-builder.webp', 'Block Party visual planning sandbox with predefined features', 393, 852]
  ],
  iheartmedia: [
    ['iheart-ui-home.webp', 'iHeart Media listening home', 626, 1353],
    ['iheart-ui-player.webp', 'iHeart Media live radio player', 626, 1353]
  ]
};
const picture = p => {
  const screens = mobilePreviews[p.id] || [[p.image, p.alt, p.width, p.height]];
  return `<figure class="project-media ${e(p.id)}" aria-label="${e(p.name)} project preview"><div class="thumbnail-art ${mobilePreviews[p.id] ? 'phone-duo' : 'dashboard-preview'}">${screens.map(([src, alt, width, height]) => `<a class="image-link" href="/assets/${e(src)}" target="_blank" rel="noopener" aria-label="View larger: ${e(alt)} (opens in a new tab)"><img src="/assets/${e(src)}" width="${width}" height="${height}" alt="${e(alt)}" ${p.id === 'rokt' ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></a>`).join('')}</div></figure>`;
};
const card = (source, index) => { const p = {...source, ...source.home}; return `<article class="project-panel project-${e(p.id)}" aria-labelledby="${p.id}-title"><div class="project-copy"><p class="project-name"><span class="project-index">0${index + 1}</span> ${e(p.name)}</p><h3 id="${p.id}-title">${e(p.title)}</h3><p class="project-summary">${e(p.summary)}</p><ul class="tags" aria-label="Project categories">${p.tags.map(t => `<li>${e(t)}</li>`).join('')}</ul><div class="outcome"><strong>${e(p.outcome)}</strong></div><div class="project-actions"><a class="button project-button" href="/work/${e(p.slug)}">View Case Study ${arrow}<span class="sr-only">: ${e(p.name)}</span></a>${p.demo ? `<a class="button project-button project-live" href="${e(p.demo)}" target="_blank" rel="noopener">Live Product ${arrow}<span class="sr-only">: ${e(p.name)} (opens in a new tab)</span></a>` : ''}</div></div>${picture(p)}</article>`; };
// Home's featured order is independent of case-study next-project navigation.
const homeProjects = ['block-party', 'rokt', 'iheartmedia'].map(id => site.projects.find(project => project.id === id));
const home = `<section class="landing-space" aria-labelledby="hero-title">
<div class="landing-intro"><h1 id="hero-title">${e(site.hero.headline)}</h1><p>${e(site.hero.summary)}</p></div>
${landingDoodles(e)}
<span class="landing-spark spark-one" aria-hidden="true">✧</span><span class="landing-spark spark-two" aria-hidden="true">✦</span>
<a href="#work" id="landing-selected-work" class="landing-selected-work"><span class="label">Selected Work</span><svg viewBox="0 0 18 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3v15m-5-5 5 5 5-5"/></svg></a>
<button class="landing-motion" type="button" aria-label="Pause Animations" aria-pressed="false" hidden><svg class="motion-pause" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 5v10m6-10v10"/></svg><svg class="motion-play" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="m7 4 9 6-9 6Z"/></svg></button>
</section>
<section id="work" class="landing-work" aria-labelledby="work-title"><div class="work-section"><h2 id="work-title" class="sr-only">Selected Work</h2><div id="project-list" class="project-list">${homeProjects.map(card).join('')}</div></div></section>`;
const play = renderPlay({e, projects:playProjects});

async function page(route, title, description, body, current) {
  const dir = path.join(root, 'dist', route);
  await mkdir(dir, {recursive:true});
  const detailAssets = ['home','play'].includes(current) ? '' : `<link rel="stylesheet" href="/details.css?v=2026-11-13-preview-cleanup"><link rel="stylesheet" href="/${e(current)}.css${current === 'about' ? '?v=2026-11-16-phone-collage' : current === 'rokt' ? '?v=2026-11-30-final-solution' : current === 'block-party' ? '?v=2026-11-13-research-story' : '?v=2026-11-13-safe-videos'}"><script defer src="/details.js?v=2026-11-30-viewer-caption"></script>`;
  const homeSocialMeta = current === 'home' ? `<link rel="canonical" href="https://monishamansukhani.com/"><meta property="og:type" content="website"><meta property="og:site_name" content="Monisha Mansukhani"><meta property="og:title" content="Monisha Mansukhani | Product Designer"><meta property="og:description" content="${e(site.hero.summary)}"><meta property="og:url" content="https://monishamansukhani.com/"><meta property="og:image" content="https://monishamansukhani.com/assets/portfolio-home-share-2026-12.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Monisha Mansukhani’s portfolio landing page with a centered product-design introduction and blue doodles for architecture, hiking, tennis, photography, piano, reading, and the beach."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Monisha Mansukhani | Product Designer"><meta name="twitter:description" content="${e(site.hero.summary)}"><meta name="twitter:image" content="https://monishamansukhani.com/assets/portfolio-home-share-2026-12.png"><meta name="twitter:image:alt" content="Monisha Mansukhani’s white and blue doodle portfolio landing page.">` : '';
  await writeFile(path.join(dir, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="description" content="${e(description)}"><meta name="theme-color" content="#FFFFFF"><title>${e(title)} | Monisha Mansukhani</title>${homeSocialMeta}<link rel="icon" href="/assets/favicon.svg?v=2026-12-11-looped-logo" type="image/svg+xml"><link rel="preload" href="/assets/manrope-variable.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css?v=2026-12-11-looped-logo">${detailAssets}${['about','play'].includes(current) ? '<link rel="stylesheet" href="/section-doodles.css?v=2026-12-11"><script defer src="/section-doodles.js?v=2026-12-11"></script>' : ''}${current === 'home' ? '<link rel="stylesheet" href="/landing.css?v=2026-12-14-doodles"><script defer src="/landing.js?v=2026-12-14-doodles"></script>' : ''}${current === 'play' ? '<link rel="stylesheet" href="/play.css?v=2026-12-11-play-approved"><link rel="stylesheet" href="/play-galleries.css?v=2026-12-11-corners-shadow"><script defer src="/play.js?v=2026-12-11-corners-shadow"></script>' : ''}${storyScripts[current] ? `<script defer src="/${storyScripts[current]}.js?v=${current === 'iheartmedia' ? '2026-11-13-native-video' : current === 'rokt' ? '2026-11-12-flow-tabs' : '2026-11-12-feature-tour'}"></script>` : ''}<script defer src="/navigation.js?v=2026-11-16-mobile-navigation"></script></head><body>${header(current)}<main id="main" tabindex="-1">${body}</main>${['home','play'].includes(current) ? '' : imageViewer}${footer}${scrollJump}</body></html>`.replace(/[ \t]+$/gm, ''));
}
await page('', 'Product designer for SaaS & AI workflows', 'Monisha Mansukhani’s selected product design work across enterprise UX, AI workflows, civic participation, and consumer experiences.', home, 'home');
await page('play', 'Play', 'Monisha Mansukhani’s sandbox for creative experiments.', play, 'play');
const tools = pageTools(site, e);
await page('about', 'About', 'Monisha Mansukhani: architecture, HCI, and product design.', renderAbout(tools), 'about');
const renderers = {rokt: renderRokt, 'block-party': renderBlockParty, iheartmedia: renderIheartmedia};
for (const [index,p] of site.projects.entries()) {
  await page(`work/${p.slug}`, p.name, p.summary, renderers[p.id]({...tools,project:p,next:site.projects[(index+1)%site.projects.length]}),p.id);
}
console.log('Rendered Home, Play, About, and three complete case studies into dist/.');
