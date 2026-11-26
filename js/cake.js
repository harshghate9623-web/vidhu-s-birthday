/**
 * ===================================================================
 * 🎂 VIRTUAL BIRTHDAY CAKE SCRIPT: Candle Blow, Cake Slice & Confetti
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const candlesGroup = document.getElementById('candles-group');
  const cakeStage = document.getElementById('cake-stage');
  const cakeInstruction = document.getElementById('cake-instruction');
  const wishModal = document.getElementById('wish-modal');
  const modalWishText = document.getElementById('modal-wish-text');
  const birthdayPopout = document.getElementById('birthday-popout');
  const popoutTitle = document.getElementById('popout-title');
  const popoutSub = document.getElementById('popout-sub');

  let candlesBlown = false;
  let cakeCut = false;

  // Initialize text from BIRTHDAY_CONFIG
  if (typeof BIRTHDAY_CONFIG !== 'undefined') {
    const titleEl = document.getElementById('cake-title');
    const subTitleEl = document.getElementById('cake-subtitle');
    if (titleEl) titleEl.textContent = BIRTHDAY_CONFIG.cake.title.replace('Vidhu', BIRTHDAY_CONFIG.herName);
    if (subTitleEl) subTitleEl.textContent = BIRTHDAY_CONFIG.cake.subTitle;
    if (cakeInstruction) cakeInstruction.textContent = BIRTHDAY_CONFIG.cake.candleInstruction;
    if (modalWishText) modalWishText.textContent = BIRTHDAY_CONFIG.cake.wishMadeText;
    if (popoutTitle && BIRTHDAY_CONFIG.birthdayGreetingPopout) {
      popoutTitle.textContent = BIRTHDAY_CONFIG.birthdayGreetingPopout;
    }
    if (popoutSub) {
      popoutSub.textContent = `To my dearest ${BIRTHDAY_CONFIG.herName} 💖`;
    }
  }

  // 1. Blow Out Candles Action
  function blowCandles() {
    if (candlesBlown) return;
    candlesBlown = true;

    // Extinguish all candles
    const candles = document.querySelectorAll('.candle');
    candles.forEach((c, idx) => {
      setTimeout(() => {
        c.classList.add('blown-out');
      }, idx * 120);
    });

    // Play pleasant chime
    if (typeof birthdayAudio !== 'undefined') {
      birthdayAudio.playBirthdayChime();
    }

    // Update instructions
    if (cakeInstruction) {
      cakeInstruction.textContent = (typeof BIRTHDAY_CONFIG !== 'undefined') 
        ? BIRTHDAY_CONFIG.cake.cutInstruction 
        : "Now tap the cake to make the first slice! 🍰";
      cakeInstruction.style.borderColor = "#FFD166";
      cakeInstruction.style.color = "#FFD166";
      cakeInstruction.style.transform = "scale(1.05)";
      setTimeout(() => { cakeInstruction.style.transform = ""; }, 300);
    }
  }

  // 2. Cut the Cake Action
  function cutCake() {
    if (cakeCut) return;
    cakeCut = true;

    if (cakeStage) {
      cakeStage.classList.add('cake-cut');
    }

    if (cakeInstruction) {
      cakeInstruction.textContent = "Yay! Happy Birthday Vidhu! 🎉💖";
      cakeInstruction.style.borderColor = "#06D6A0";
      cakeInstruction.style.color = "#06D6A0";
    }

    // Celebration Sound
    if (typeof birthdayAudio !== 'undefined') {
      birthdayAudio.playBirthdayChime();
    }

    // Launch 5-Second Confetti & Balloon Celebration + Happy 22nd Birthday Pop-Out
    launchCelebrationConfetti(5000);
    launchFloatingBalloons();

    if (birthdayPopout) {
      setTimeout(() => {
        birthdayPopout.classList.add('active');
      }, 300);

      setTimeout(() => {
        birthdayPopout.classList.remove('active');
      }, 5300);
    }

    // Show Birthday Wish Celebration Modal smoothly after the 5-second pop-out finishes
    setTimeout(() => {
      if (wishModal) {
        wishModal.style.display = 'flex';
        wishModal.classList.remove('hidden');
      }
    }, 5300);
  }

  // Unified Click Interactions:
  // If candles aren't blown: any click on the cake or candles blows them out.
  // If candles are blown: any click on the cake or knife cuts the cake!
  if (cakeStage) {
    cakeStage.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!candlesBlown) {
        blowCandles();
      } else if (!cakeCut) {
        cutCake();
      }
    });
  }

  const cakeKnife = document.getElementById('cake-knife');
  if (cakeKnife) {
    cakeKnife.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!candlesBlown) {
        blowCandles();
      } else if (!cakeCut) {
        cutCake();
      }
    });
  }
});

// ===================================================================
// PROCEDURAL CELEBRATION CONFETTI
// ===================================================================
function launchCelebrationConfetti(totalDurationMs = 5000) {
  const colors = ['#FF85A1', '#FFD166', '#06D6A0', '#118AB2', '#EF476F', '#E5C392', '#FFFFFF'];
  const waveCount = 4;
  const waveInterval = Math.floor(totalDurationMs * 0.45 / waveCount);

  function spawnWave(piecesPerWave) {
    for (let i = 0; i < piecesPerWave; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 9 + 6;
      const isRound = Math.random() > 0.5;

      el.style.position = 'fixed';
      el.style.zIndex = '99999';
      el.style.left = `${Math.random() * 100}vw`;
      el.style.top = '-20px';
      el.style.width = `${size}px`;
      el.style.height = isRound ? `${size}px` : `${size * 1.6}px`;
      el.style.backgroundColor = color;
      el.style.borderRadius = isRound ? '50%' : '2px';
      el.style.pointerEvents = 'none';

      document.body.appendChild(el);

      const fallDuration = Math.random() * 1600 + 2400;
      const rotation = Math.random() * 720;
      const drift = (Math.random() - 0.5) * 200;

      el.animate([
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${drift}px, ${window.innerHeight + 50}px) rotate(${rotation}deg)`, opacity: 0 }
      ], {
        duration: fallDuration,
        easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
      }).onfinish = () => el.remove();
    }
  }

  for (let w = 0; w < waveCount; w++) {
    setTimeout(() => spawnWave(55), w * waveInterval);
  }
}

// ===================================================================
// FLOATING BIRTHDAY BALLOONS
// ===================================================================
function launchFloatingBalloons() {
  const balloonEmojis = ['🎈', '🎂', '💖', '✨', '🎁', '🎉'];
  for (let i = 0; i < 24; i++) {
    const b = document.createElement('div');
    b.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    b.style.position = 'fixed';
    b.style.zIndex = '9999';
    b.style.left = `${Math.random() * 90 + 5}vw`;
    b.style.bottom = '-40px';
    b.style.fontSize = `${Math.random() * 24 + 28}px`;
    b.style.pointerEvents = 'none';
    b.style.filter = 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))';

    document.body.appendChild(b);

    const duration = Math.random() * 3500 + 3500;
    const drift = (Math.random() - 0.5) * 120;

    b.animate([
      { transform: `translate(0, 0) rotate(0deg)`, opacity: 0.95 },
      { transform: `translate(${drift}px, -${window.innerHeight + 100}px) rotate(${drift / 4}deg)`, opacity: 0 }
    ], {
      duration: duration,
      easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)'
    }).onfinish = () => b.remove();
  }
}
