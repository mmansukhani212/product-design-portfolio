const SOURCE = { width: 6497, height: 5823 };

// Bounds remove only the original canvas's transparent/white outer margins.
export const COLLAGE_REGIONS = [
  { id: 'perspective', x: 102, y: 14, width: 3888, height: 2674,
    alt: 'Architectural perspective section showing three floors, a central staircase, planting, living spaces and a lower parking level.' },
  { id: 'annotated-section', x: 119, y: 3140, width: 3849, height: 2615, displayWidth: 3929, displayHeight: 2628,
    alt: 'Architectural section board with material and interior photographs, dimensioned floor levels, an exterior planter detail and original annotations.' },
  { id: 'technical-section', x: 4368, y: 73, width: 2113, height: 1752, displayWidth: 2136, displayHeight: 1776,
    alt: 'Dimensioned architectural section through a multilevel residence, showing rooms, materials, planting and floor levels.' },
  { id: 'exploded-axonometric', x: 4423, y: 2197, width: 1985, height: 3532, displayWidth: 2013, displayHeight: 3559,
    alt: 'Exploded axonometric architectural drawing separating the roof, pergola and three residential floor plates.' },
];

const escapeAttribute = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function regionMarkup(region, assetUrl) {
  const { id, x, y, width, height, alt, displayWidth = width, displayHeight = height } = region;
  const html = `<button type="button" class="play-collages__region play-collages__region--${id} gallery-trigger" data-gallery="collages" data-crop="${x},${y},${width},${height},${SOURCE.width},${SOURCE.height}" aria-haspopup="dialog" aria-controls="gallery-modal" aria-label="Open artwork: ${alt}" style="aspect-ratio:${displayWidth}/${displayHeight}">
    <img src="${escapeAttribute(assetUrl)}" alt="${alt}" width="4200" height="3764" loading="lazy" decoding="async" style="width:${SOURCE.width / width * 100}%;height:${SOURCE.height / height * 100}%;left:${-x / width * 100}%;top:${-y / height * 100}%">
  </button>`;
  return id === 'annotated-section' ? `<div class="gallery-shadow">${html}</div>` : html;
}

export function renderCollagesArtwork(assetUrl = './assets/play-collages.webp') {
  return `<div class="play-collages" aria-label="Architectural collages">
  <div class="play-collages__column">${COLLAGE_REGIONS.slice(0, 2).map(region => regionMarkup(region, assetUrl)).join('\n')}</div>
  <div class="play-collages__column">${COLLAGE_REGIONS.slice(2).map(region => regionMarkup(region, assetUrl)).join('\n')}</div>
</div>`;
}
