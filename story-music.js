const button = document.createElement('button');
button.className = 'story-music';
button.type = 'button';
button.setAttribute('aria-pressed', 'false');
document.body.append(button);
let context;
let timer;
let step = 0;
const notes = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66];
function label() {
  const playing = button.getAttribute('aria-pressed') === 'true';
  button.textContent = document.documentElement.lang === 'en'
    ? (playing ? 'Music · On' : 'Music · Off')
    : (playing ? '音乐 · 开' : '音乐 · 关');
}
function playNote() {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = notes[step++ % notes.length];
  gain.gain.setValueAtTime(0, context.currentTime);
  gain.gain.linearRampToValueAtTime(.035, context.currentTime + .06);
  gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + 1.7);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 1.8);
  oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
}
button.onclick = async () => {
  if (button.getAttribute('aria-pressed') === 'true') {
    clearInterval(timer);
    await context.suspend();
    button.setAttribute('aria-pressed', 'false');
  } else {
    context ??= new AudioContext();
    await context.resume();
    playNote();
    timer = setInterval(playNote, 800);
    button.setAttribute('aria-pressed', 'true');
  }
  label();
};
new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
document.addEventListener('play', event => {
  if (event.target instanceof HTMLVideoElement && button.getAttribute('aria-pressed') === 'true') button.click();
}, true);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && button.getAttribute('aria-pressed') === 'true') button.click();
});
label();
