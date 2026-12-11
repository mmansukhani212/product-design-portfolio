const playDialog = document.querySelector('#play-modal');
const playProjects = JSON.parse(document.querySelector('#play-project-data').textContent);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const playImage = playDialog.querySelector('#play-modal-image');
const playVideo = playDialog.querySelector('#play-modal-video');
const motionToggle = playDialog.querySelector('.play-motion-toggle');
let activeProject = null;
let projectTrigger = null;
let animationPlaying = false;

function setAnimation(playing) {
  animationPlaying = playing;
  if (activeProject.video) {
    if (playing) {
      if (!playVideo.getAttribute('src')) playVideo.src = '/assets/play/' + activeProject.video;
      playImage.hidden = true;
      playVideo.hidden = false;
      const project = activeProject;
      playVideo.play().catch(error => {
        if (error.name === 'AbortError' || !playDialog.open || activeProject !== project) return;
        playVideo.hidden = true;
        playImage.hidden = false;
        setAnimation(false);
      });
    } else {
      playVideo.pause();
    }
  } else {
    playImage.src = '/assets/play/' + (playing ? activeProject.animation : activeProject.poster);
  }
  motionToggle.textContent = playing ? 'Pause Animation' : 'Play Animation';
  motionToggle.setAttribute('aria-pressed', String(playing));
}

document.querySelectorAll('[data-play-project]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    activeProject = playProjects.find(project => project.id === trigger.dataset.playProject);
    projectTrigger = trigger;
    playDialog.dataset.project = activeProject.id;
    playDialog.querySelector('#play-modal-title').textContent = activeProject.name;
    playDialog.querySelector('.play-modal-category').textContent = activeProject.category;
    playDialog.querySelector('#play-modal-description').textContent = activeProject.description;
    playDialog.querySelector('.play-modal-detail').textContent = activeProject.detail;
    playImage.alt = activeProject.alt;
    playImage.src = '/assets/play/' + activeProject.poster;
    playImage.width = activeProject.animationWidth;
    playImage.height = activeProject.animationHeight;
    playImage.hidden = false;
    playVideo.setAttribute('aria-label', activeProject.alt);
    playVideo.width = activeProject.animationWidth;
    playVideo.height = activeProject.animationHeight;
    setAnimation(!motionPreference.matches);
    document.body.classList.add('play-modal-open');
    playDialog.showModal();
  });
});

function restorePage() {
  document.body.classList.remove('play-modal-open');
  playImage.hidden = true;
  playImage.removeAttribute('src');
  playVideo.pause();
  playVideo.hidden = true;
  playVideo.removeAttribute('src');
  playVideo.load();
  projectTrigger?.focus({preventScroll:true});
  activeProject = null;
}
function closeProject() {
  playDialog.close();
  restorePage();
}
playDialog.querySelector('.play-modal-close').addEventListener('click', closeProject);
playDialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
playDialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const close = playDialog.querySelector('.play-modal-close');
  if (event.shiftKey && document.activeElement === close) {
    event.preventDefault();
    motionToggle.focus();
  } else if (!event.shiftKey && document.activeElement === motionToggle) {
    event.preventDefault();
    close.focus();
  }
});
motionToggle.addEventListener('click', () => setAnimation(!animationPlaying));
motionPreference.addEventListener('change', event => {
  if (event.matches && playDialog.open) setAnimation(false);
});
playDialog.addEventListener('click', event => {
  if (event.target !== playDialog) return;
  const bounds = playDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
});
playDialog.addEventListener('close', () => {
  if (!playDialog.open && activeProject) restorePage();
});

const galleryDialog = document.querySelector('#gallery-modal');
const galleryFrame = galleryDialog.querySelector('.gallery-image-frame');
const galleryImage = galleryDialog.querySelector('.gallery-full-image');
let galleryItems = [];
let galleryIndex = 0;
let galleryTrigger = null;

function showArtwork(index) {
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const trigger = galleryItems[galleryIndex];
  const source = trigger.querySelector('img');
  const [x, y, width, height, sheetWidth, sheetHeight] = trigger.dataset.crop.split(',').map(Number);
  const bounds = trigger.getBoundingClientRect();
  galleryFrame.style.setProperty('--gallery-ratio', bounds.width / bounds.height);
  galleryFrame.classList.toggle('gallery-image-frame--shadow', !!trigger.closest('.gallery-shadow'));
  galleryImage.alt = source.alt;
  galleryImage.src = source.currentSrc || source.src;
  Object.assign(galleryImage.style, {
    width: `${sheetWidth / width * 100}%`, height: `${sheetHeight / height * 100}%`,
    left: `${-x / width * 100}%`, top: `${-y / height * 100}%`
  });
  galleryDialog.querySelector('.gallery-status').textContent = `Image ${galleryIndex + 1} of ${galleryItems.length}. ${source.alt}`;
}

document.querySelectorAll('[data-gallery]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    galleryTrigger = trigger;
    galleryItems = [...document.querySelectorAll('[data-gallery]')].filter(item => item.dataset.gallery === trigger.dataset.gallery);
    showArtwork(galleryItems.indexOf(trigger));
    document.body.classList.add('play-modal-open');
    galleryDialog.showModal();
  });
});
galleryDialog.querySelector('.gallery-close').addEventListener('click', () => galleryDialog.close());
galleryDialog.querySelector('.gallery-previous').addEventListener('click', () => showArtwork(galleryIndex - 1));
galleryDialog.querySelector('.gallery-next').addEventListener('click', () => showArtwork(galleryIndex + 1));
galleryDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showArtwork(galleryIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
galleryDialog.addEventListener('click', event => {
  if (event.target !== galleryDialog) return;
  const bounds = galleryDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) galleryDialog.close();
});
galleryDialog.addEventListener('close', () => {
  document.body.classList.remove('play-modal-open');
  galleryImage.removeAttribute('src');
  galleryTrigger?.focus({preventScroll:true});
});
