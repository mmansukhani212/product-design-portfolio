import { readFileSync } from 'node:fs';
export const rendersCollageCss=readFileSync(new URL('./collage.css',import.meta.url),'utf8');
const sourceWidth=3880;
const sourceHeight=4636;
const descriptions=[
  'Overhead render of organic building clusters arranged within a landscaped campus.',
  'Aerial perspective of sculptural timber building clusters surrounded by trees and paths.',
  'Ground-level landscape view between curved timber buildings and planted outdoor areas.',
  'Pedestrian approach to rounded timber buildings with trees and open landscaped paths.',
  'Interior render with radial ceiling lights, timber columns, plants and seating areas.',
  'Interior landscape with a planted island, trees, seating and radial ceiling lighting.',
  'Atrium interior with escalators, tall planted columns, trees and woven seating.',
  'Wide atrium interior with escalators, layered planting and naturally lit seating areas.'
];
export const RENDER_REGIONS=[0,1120,2436,3556].flatMap((y,row)=>[0,1960].map((x,col)=>({x,y,width:1920,height:1080,alt:descriptions[row*2+col]})));
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function renderRendersCollage({assetUrl='/assets/play/renders-collage.webp'}={}){
 const html=`<div class="renders-collage">${RENDER_REGIONS.map(r=>`<button type="button" class="renders-collage__frame gallery-trigger" data-gallery="renders" data-crop="${r.x},${r.y},${r.width},${r.height},${sourceWidth},${sourceHeight}" aria-haspopup="dialog" aria-controls="gallery-modal" aria-label="Open artwork: ${escape(r.alt)}"><img class="renders-collage__image" src="${escape(assetUrl)}" alt="${escape(r.alt)}" loading="lazy" decoding="async" width="3000" height="3585" style="--render-sheet-width:${sourceWidth/r.width*100}%;--render-sheet-left:${-r.x/r.width*100}%;--render-sheet-top:${-r.y/r.height*100}%"></button>`).join('')}</div>`;
 return {html,css:rendersCollageCss};
}
export default renderRendersCollage;
export const rendersCollageMetadata={sourceWidth,sourceHeight,columns:2,regions:RENDER_REGIONS};
