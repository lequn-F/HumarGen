(() => {
  const demoPath = './static/demo/tiangong/dist/index.html';
  document.querySelector('#robot-demo').src = demoPath;

  const film = document.querySelector('#gallery-film');
  const list = document.querySelector('#clip-list');
  const folder = './static/videos/hardware/';
  const movieBase = clip => folder + clip.id.toLowerCase();
  const time = frames => (frames / 30).toFixed(1) + ' s';

  function selectClip(clip, play) {
    const base = movieBase(clip);
    film.poster = base + '.jpg';
    film.src = base + '.mp4';
    film.setAttribute('aria-label', clip.title + ' on Tiangong');
    document.querySelector('#clip-title').textContent = clip.title;
    document.querySelector('#clip-source').textContent = `LaFAN1 · ${clip.recording} · ${time(clip.frames)}`;
    list.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.clip === clip.id)));
    if (play) film.play().catch(() => {});
  }

  function showLibrary() {
    const first = hardwareClips.find(clip => clip.id === 'H11') || hardwareClips[0];
    const others = hardwareClips.filter(clip => clip !== first);
    others.sort((a, b) => a.title.localeCompare(b.title, 'en') || a.recording.localeCompare(b.recording, 'en'));
    const clips = [first, ...others];
    for (const clip of clips) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.clip = clip.id;
      button.setAttribute('aria-controls', 'gallery-film');
      const image = new Image();
      image.src = movieBase(clip) + '.jpg';
      image.alt = '';
      image.loading = 'lazy';
      const name = document.createElement('strong');
      name.textContent = clip.title;
      const info = document.createElement('small');
      info.textContent = time(clip.frames);
      button.setAttribute('aria-label', `${clip.title}, ${clip.recording}, ${time(clip.frames)}`);
      button.append(image, name, info);
      button.addEventListener('click', () => selectClip(clip, true));
      list.append(button);
    }
    selectClip(first, false);
  }
  showLibrary();

  const teleop = document.querySelector('#teleop-film');
  const sessions = [...document.querySelectorAll('[data-session]')];
  sessions.forEach(button => button.addEventListener('click', () => {
    teleop.src = `./static/videos/${button.dataset.session}.mp4`;
    sessions.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    teleop.play().catch(() => {});
  }));
})();
