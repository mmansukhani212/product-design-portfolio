export const socialRegions = [
  { x: 0, y: 0, width: 2160, height: 2160, alt: 'Luxeveda fashion post with sunglasses and the headline “Let them eat cake”.' },
  { x: 2240, y: 0, width: 2160, height: 2160, alt: 'PI Health Sciences World Health Day post with green leaves in a hexagonal composition.' },
  { x: 4480, y: 0, width: 2160, height: 2160, alt: 'Catalyst Mother’s Day post showing a mother and child.' },
  { x: 0, y: 2240, width: 2160, height: 2160, alt: 'Luxeveda Adidas and Gucci collaboration post with fashion photography and collection description.' },
  { x: 2240, y: 2240, width: 2160, height: 2160, alt: 'PI Health Sciences post illustrating services across the pharma value chain.' },
  { x: 4480, y: 2240, width: 2160, height: 2160, alt: 'Catalyst National Technology Day post with sustainability symbols and facility management services.' }
];

export default function renderSocialCollage() {
  return `<section class="play-section social-collage-section" id="social-media-content" aria-labelledby="social-media-content-title">
    <div class="play-section-heading"><h2 id="social-media-content-title">Social Media Content</h2></div>
    <div class="social-collage-grid">${socialRegions.map(({ x, y, width, height, alt }, index) => `${index === 3 ? '<div class="gallery-shadow">' : ''}
      <button type="button" class="social-collage-post gallery-trigger" data-gallery="social" data-crop="${x},${y},${width},${height},6640,4400" aria-haspopup="dialog" aria-controls="gallery-modal" aria-label="Open artwork: ${alt}" style="--social-image-width:${6640 / width * 100}%;--social-image-left:${-x / width * 100}%;--social-image-top:${-y / height * 100}%">
        <img src="/assets/play/social-media-collage.webp" width="3320" height="2200" alt="${alt}" loading="lazy" decoding="async">
      </button>${index === 3 ? '</div>' : ''}`).join('')}
    </div>
  </section>`;
}
