/**
 * ===================================================================
 * 💖 SHARED SCRIPTS: Music, Heart Cursor, Background & Navigation
 * ===================================================================
 */

// ===================================================================
// 1. PROCEDURAL ROMANTIC AUDIO SYNTHESIZER (Web Audio API)
// ===================================================================
class BirthdayAudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.timer = null;
    const savedStep = parseInt(sessionStorage.getItem('birthday_music_step') || '0', 10);
    this.step = Number.isNaN(savedStep) ? 0 : savedStep;

    // Romantic acoustic chord progression (Hz)
    this.chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 392.00]  // G7
    ];
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  playNote(freq, delay = 0, duration = 3.5) {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime + delay;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Soft warm music box / romantic electric piano timbre
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration);
  }

  playArpeggio() {
    if (!this.isPlaying) return;
    clearTimeout(this.timer);
    const chord = this.chords[this.step % this.chords.length];
    this.step++;
    sessionStorage.setItem('birthday_music_step', String(this.step));

    chord.forEach((freq, i) => {
      this.playNote(freq, i * 0.4, 4.0);
    });

    this.timer = setTimeout(() => {
      this.playArpeggio();
    }, 4200);
  }

  playBirthdayChime() {
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});

    // Sweet celebration chime
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      const now = this.ctx.currentTime + (i * 0.12);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 1.2);
    });
  }

  start() {
    this.init();
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.35, now);

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.playArpeggio();
    }
    sessionStorage.setItem('birthday_music_on', 'true');
  }

  stop() {
    this.isPlaying = false;
    clearTimeout(this.timer);
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.15);
    }
    sessionStorage.setItem('birthday_music_on', 'false');
  }

  toggle() {
    if (!this.isPlaying) {
      this.start();
      return true;
    } else {
      this.stop();
      return false;
    }
  }
}

const birthdayAudio = new BirthdayAudioSynthesizer();

function updateMusicUI(active) {
  const soundBars = document.getElementById('sound-bars');
  const musicText = document.getElementById('music-status-text');
  if (active) {
    if (soundBars) soundBars.classList.add('music-playing');
    if (musicText) musicText.textContent = 'Music • On';
  } else {
    if (soundBars) soundBars.classList.remove('music-playing');
    if (musicText) musicText.textContent = 'Music • Off';
  }
}

// Wire up Music Toggle Button & Auto-Resume Across Page Loads
document.addEventListener('DOMContentLoaded', () => {
  const musicToggle = document.getElementById('music-toggle-btn');

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      const active = birthdayAudio.toggle();
      updateMusicUI(active);
    });
  }

  // Resume music automatically if it was ON before navigating
  if (sessionStorage.getItem('birthday_music_on') === 'true') {
    birthdayAudio.start();
    updateMusicUI(true);

    // If browser suspended AudioContext on fresh load, unlock on first gesture
    if (birthdayAudio.ctx && birthdayAudio.ctx.state === 'suspended') {
      const unlockAudio = () => {
        if (sessionStorage.getItem('birthday_music_on') === 'true' && birthdayAudio.ctx) {
          birthdayAudio.ctx.resume().then(() => {
            if (!birthdayAudio.isPlaying) {
              birthdayAudio.start();
            }
          }).catch(() => {});
        }
        window.removeEventListener('pointerdown', unlockAudio);
        window.removeEventListener('keydown', unlockAudio);
      };
      window.addEventListener('pointerdown', unlockAudio, { once: true });
      window.addEventListener('keydown', unlockAudio, { once: true });
    }
  }
});


// ===================================================================
// 2. ROMANTIC FLOATING HEARTS BACKGROUND CANVAS
// ===================================================================
(function setupFloatingHeartsCanvas() {
  const canvas = document.getElementById('hearts-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const hearts = [];
  const heartCount = 35;
  const colors = ['#FF85A1', '#FFA6C1', '#FFE5EC', '#E5C392'];

  class FloatingHeart {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 50;
      this.size = Math.random() * 14 + 8;
      this.speedY = Math.random() * 0.8 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.angle = Math.random() * Math.PI * 2;
      this.spin = (Math.random() - 0.5) * 0.02;
    }
    update() {
      this.y -= this.speedY;
      this.x += Math.sin(this.angle) * 0.5 + this.speedX;
      this.angle += this.spin;

      if (this.y < -30) {
        this.reset();
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.size / 30, this.size / 30);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;

      // Draw SVG heart shape path
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-15, -15, -30, 5, 0, 30);
      ctx.bezierCurveTo(30, 5, 15, -15, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < heartCount; i++) {
    const h = new FloatingHeart();
    h.y = Math.random() * height; // initial distribution
    hearts.push(h);
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    hearts.forEach(h => {
      h.update();
      h.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
})();


// ===================================================================
// 3. INTERACTIVE HEART CURSOR TRAIL (Inspired by HappyBirthdayGF)
// ===================================================================
(function setupHeartCursor() {
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;
  const emojis = ['💖', '💕', '✨', '🌸', '🎂', '💗'];

  window.addEventListener('pointermove', (e) => {
    // Update ambient radial glow
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);

    const now = Date.now();
    // Throttle heart creation
    if (now - lastTime < 50) return;
    const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (dist < 15) return;

    lastTime = now;
    lastX = e.clientX;
    lastY = e.clientY;

    const heart = document.createElement('span');
    heart.className = 'cursor-heart';
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = `${e.clientX}px`;
    heart.style.top = `${e.clientY}px`;
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1200);
  });
})();


// ===================================================================
// 4. TYPEWRITER EFFECT (For index.html)
// ===================================================================
function initTypewriter(messages, targetId) {
  const target = document.getElementById(targetId);
  if (!target || !messages || messages.length === 0) return;

  let msgIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 70;
  const backSpeed = 35;
  const pauseTime = 2200;

  function type() {
    const current = messages[msgIndex];

    if (isDeleting) {
      target.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      target.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? backSpeed : typeSpeed;

    if (!isDeleting && charIndex === current.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      msgIndex = (msgIndex + 1) % messages.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  type();
}
