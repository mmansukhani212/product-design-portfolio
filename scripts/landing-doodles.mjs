const drawings = {
  ruler: `<g transform="translate(2 7) rotate(7)"><path d="M12 10v63h62L12 10Zm13 29v21h21L25 39M18 73v-5m9 5v-8m9 8v-5m9 5v-8m9 8v-5M49 13c12 8 15 18 22 20"/></g>`,
  mountain: `<path d="m8 66 25-41 14 22 13-16 21 35M25 39l8 5 7-7m14 4 6 4 6-4"/><path d="M31 74c33-8-5-20 20-24" stroke-dasharray="2 4"/><circle cx="68" cy="17" r="6"/>`,
  tennis: `<g transform="translate(44 31) rotate(28)"><ellipse rx="17" ry="24" fill="#edf3fc"/><g stroke-width=".7"><path d="M-12-15v30M-6-20v40M0-22v44M6-20v40M12-15v30M-10-18h20M-14-12h28M-16-6h32M-16 0h32M-16 6h32M-14 12h28M-10 18h20"/></g><path d="m-10 20 7 16h6l7-16"/><rect x="-3" y="35" width="6" height="20" rx="2" fill="#edf3fc"/><path d="m-3 39 6 2m-6 2 6 2m-6 2 6 2m-6 2 6 2"/></g><circle class="doodle-ball" cx="76" cy="54" r="4" fill="#edf3fc"/>`,
  camera: `<g transform="translate(8 8) rotate(-6)"><rect x="7" y="26" width="65" height="42" rx="6" fill="#edf3fc"/><path d="m17 26 4-9h17l5 9"/><circle cx="42" cy="47" r="15"/><circle cx="42" cy="47" r="9"/><circle class="doodle-flash" cx="60" cy="35" r="2" fill="#fff" stroke="none"/></g>`,
  piano: `<g transform="translate(4 12) rotate(4)"><rect x="7" y="20" width="65" height="40" rx="4" fill="#fff"/><path d="M16.3 20v40m9.3-40v40m9.3-40v40m9.3-40v40m9.3-40v40m9.3-40v40"/><g fill="#456aa0" stroke="none"><path d="M13.3 20h6v24h-6zm9.3 0h6v24h-6zm18.6 0h6v24h-6zm9.3 0h6v24h-6zm9.3 0h6v24h-6z"/></g><path d="M20 69c12 4 32 1 44 6"/></g>`,
  book: `<g transform="translate(3 3) rotate(-5 45 45)"><path d="M12 19q18-5 35 4 15-8 31-2v47q-17-5-31 3-17-9-35-4Z" fill="#edf3fc"/><path d="M47 24v46M19 32l17 2m-17 6 17 2m-17 6 17 2m-17 6 17 2m19-24 14-2m-14 10 14-2m-14 10 14-2m-14 10 14-2"/><path d="M65 18v13l5-3 5 3V19" fill="#fff"/></g>`,
  beach: `<path d="M33 27a13 13 0 0 1 26 0M28 29h37M22 27h5m0-16 4 4m15-15v6m19 5-4 4m9 12h-5M9 43c13-9 22 9 36 0s20 9 35 0M9 53c13-9 22 9 36 0s20 9 35 0M9 63c13-9 22 9 36 0s20 9 35 0"/>`
};
const descriptions = {
  ruler: ['Architecture', 'An architect’s perspective, carried into product design.'],
  mountain: ['Hiking', 'Hiking. Taking the scenic route.'],
  tennis: ['Tennis', 'Tennis. A little time on the court.'],
  camera: ['Photography', 'Photography. Always looking a little closer.'],
  piano: ['Piano', 'A little piano break, away from the screen.'],
  book: ['Reading', 'Reading. One more chapter, one more perspective.'],
  beach: ['The beach', 'A quick beach escape. A little space to reset.']
};
export default function landingDoodles(e) {
  return Object.entries(drawings).map(([kind, drawing]) => {
    const [label, note] = descriptions[kind];
    return `<button class="landing-doodle doodle-${kind}" type="button" aria-label="${e(label)}" aria-pressed="false" data-note="${e(note)}"><span class="doodle-entrance"><span class="doodle-float"><svg viewBox="0 0 90 90" fill="none" stroke="#456aa0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawing}</svg></span></span></button>`;
  }).join('');
}
