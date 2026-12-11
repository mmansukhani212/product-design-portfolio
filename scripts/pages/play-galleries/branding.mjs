import { readFileSync } from 'node:fs';

export const brandingCollageCss = readFileSync(new URL('./collage.css', import.meta.url), 'utf8');
export const brandingCollageMetadata = {
  title: 'Branding & Identity',
  source: { file: 'original.png', width: 8124, height: 4380, bytes: 29280722 },
  asset: { file: 'branding-collage.webp', width: 4062, height: 2190, bytes: 682128 },
  // Two source pixels inside each panel avoid compression bleed from the black gutters.
  inset: 2,
  panelWidth: 1892,
  panelHeight: 1336,
  columns: [0, 2076, 4152, 6228],
  rows: [0, 1520, 3040],
  panels: [
    { title: 'The Logo', alt: 'Vidyaniketan Academy logo construction: a child, hand and sun combined with the blue and orange wordmark.' },
    { title: 'Logo Proportions', alt: 'Vidyaniketan Academy clear-space diagram and minimum logo size guidance.' },
    { title: 'Variations', alt: 'Vidyaniketan Academy logo variations on blue, orange, charcoal and photographic backgrounds.' },
    { title: 'Alternate Logo', alt: 'VNA abbreviated logo with full-colour and single-colour variations.' },
    { title: 'Business Card — Option 1', alt: 'White and blue Vidyaniketan Academy business cards, with an orange sun graphic and the original Recommended label.' },
    { title: 'Business Card — Option 2', alt: 'Orange and white Vidyaniketan Academy business cards with the academy symbol and contact layout.' },
    { title: 'Business Card — Option 3', alt: 'White and blue Vidyaniketan Academy business cards with a blue reverse and orange accent lines.' },
    { title: 'Embroidered Identity', alt: 'Vidyaniketan Academy blue and orange logo embroidered on light grey fabric.' },
    { title: 'Stationery — Option 1', alt: 'Orange, blue and teal patterned Vidyaniketan Academy notebooks beside a branded lanyard and identity card.' },
    { title: 'Stationery — Option 2', alt: 'White and teal Vidyaniketan Academy notebooks with illustrated children beside a branded lanyard and identity card.' },
    { title: 'Stationery — Option 3', alt: 'Blue Vidyaniketan Academy notebooks with a white logo band beside a branded lanyard and identity card.' },
    { title: 'Uniform Identity', alt: 'White polo shirt with orange collar and sleeve trim and the Vidyaniketan Academy chest logo.' },
  ].map((panel, index) => ({
    ...panel,
    x: [0, 2076, 4152, 6228][index % 4] + 2,
    y: [0, 1520, 3040][Math.floor(index / 4)] + 2,
    width: 1892,
    height: 1336,
    normalized: {
      x: ([0, 2076, 4152, 6228][index % 4] + 2) / 8124,
      y: ([0, 1520, 3040][Math.floor(index / 4)] + 2) / 4380,
      width: 1892 / 8124,
      height: 1336 / 4380,
    },
  })),
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

// Pass the public asset URL when integrating this into the portfolio build.
export function renderBrandingCollage({ assetUrl = 'branding-collage.webp' } = {}) {
  const panels = brandingCollageMetadata.panels.map((panel) => `
    <li class="branding-collage__panel">
      <button type="button" class="branding-collage__viewport gallery-trigger" data-gallery="branding" data-crop="${panel.x},${panel.y},${panel.width},${panel.height},8124,4380" aria-haspopup="dialog" aria-controls="gallery-modal" aria-label="Open artwork: ${escapeHtml(panel.alt)}" style="--crop-left: ${-100 * panel.x / panel.width}%; --crop-top: ${-100 * panel.y / panel.height}%">
        <img class="branding-collage__image" src="${escapeHtml(assetUrl)}" alt="${escapeHtml(panel.alt)}" width="4062" height="2190" loading="lazy" decoding="async">
      </button>
    </li>`).join('');
  return {
    html: `<ul class="branding-collage" aria-label="Branding and identity artwork">${panels}\n</ul>`,
    css: brandingCollageCss,
  };
}
