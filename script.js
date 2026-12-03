const introScreen = document.getElementById('introScreen');
const openInvitation = document.getElementById('openInvitation');
const music = document.getElementById('weddingMusic');
const musicToggle = document.getElementById('musicToggle');

openInvitation.addEventListener('click', async () => {
  introScreen.classList.add('is-hidden');
  // Music is optional. It will play after the user adds assets/wedding-music.mp3.
  try {
    if (music.querySelector('source').getAttribute('src')) {
      await music.play();
      musicToggle.classList.add('is-playing');
    }
  } catch (_) {
    // Browsers may block playback until a valid audio file is provided.
  }
});

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); musicToggle.classList.add('is-playing'); }
    catch (_) { alert('Add your licensed music file as assets/wedding-music.mp3 to enable this button.'); }
  } else {
    music.pause(); musicToggle.classList.remove('is-playing');
  }
});

// Countdown to the start of Friday, 4 December 2026 in India (IST).
const weddingDate = new Date('2026-12-04T00:00:00+05:30').getTime();
const pad = value => String(value).padStart(2, '0');
function updateCountdown() {
  const remaining = weddingDate - Date.now();
  if (remaining <= 0) {
    document.getElementById('countdown').innerHTML = '<div class="wedding-day"><strong>♥</strong><span>Today is the day</span></div>';
    document.getElementById('countdownCaption').textContent = 'The celebration has begun';
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  document.getElementById('days').textContent = pad(days);
  document.getElementById('hours').textContent = pad(hours);
  document.getElementById('minutes').textContent = pad(minutes);
  document.getElementById('seconds').textContent = pad(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
