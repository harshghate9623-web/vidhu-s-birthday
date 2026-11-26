/**
 * ===================================================================
 * 📸 POLAROID MEMORIES GALLERY SCRIPT
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const galleryGrid = document.getElementById('gallery-grid');
  if (!galleryGrid || typeof BIRTHDAY_CONFIG === 'undefined') return;

  // Default artistic SVG placeholders if local photos aren't added yet
  const defaultPhotoSvgs = [
    // 1. Romantic Sunset Beach
    `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='%234A154B'/><stop offset='50%' stop-color='%23E85D75'/><stop offset='80%' stop-color='%23FFD166'/><stop offset='100%' stop-color='%23170716'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23sky)'/><circle cx='300' cy='360' r='120' fill='%23FFF4D9' opacity='0.85'/><path d='M0,430 Q150,410 300,430 T600,430 L600,600 L0,600 Z' fill='%231A051D'/><circle cx='280' cy='390' r='14' fill='%23FFF' opacity='0.7'/><circle cx='320' cy='395' r='12' fill='%23FF85A1' opacity='0.8'/></svg>`,
    // 2. Midnight Stargazing
    `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='night' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='%230B020B'/><stop offset='70%' stop-color='%23220A27'/><stop offset='100%' stop-color='%230B020B'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23night)'/><circle cx='480' cy='140' r='55' fill='%23FFFDF9'/><circle cx='460' cy='140' r='48' fill='%230B020B'/><circle cx='140' cy='180' r='2.5' fill='%23FF85A1'/><circle cx='240' cy='120' r='3.5' fill='%23FFF'/><circle cx='360' cy='220' r='2' fill='%23E5C392'/><path d='M0,480 Q300,430 600,480 L600,600 L0,600 Z' fill='%23120317'/></svg>`,
    // 3. Cozy Coffee Date
    `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='cafe' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%232A0E28'/><stop offset='50%' stop-color='%235E234D'/><stop offset='100%' stop-color='%231D081E'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23cafe)'/><circle cx='300' cy='300' r='180' fill='%23FF85A1' opacity='0.15'/><circle cx='250' cy='320' r='45' fill='%23FFFDF9'/><circle cx='350' cy='320' r='45' fill='%23FFFDF9'/><path d='M235,320 Q250,335 265,320' stroke='%23B73D54' stroke-width='4' fill='none'/><path d='M335,320 Q350,335 365,320' stroke='%23B73D54' stroke-width='4' fill='none'/><text x='300' y='210' font-size='48' text-anchor='middle'>☕💕</text></svg>`,
    // 4. Golden Hour
    `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='gold' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23E85D75'/><stop offset='60%' stop-color='%23FFD166'/><stop offset='100%' stop-color='%232A0E28'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23gold)'/><circle cx='300' cy='300' r='90' fill='%23FFF' opacity='0.3'/><text x='300' y='320' font-size='60' text-anchor='middle'>✨🌸</text></svg>`,
    // 5. Winter Nights & Lanterns
    `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='winter' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='%23150519'/><stop offset='100%' stop-color='%23380F33'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23winter)'/><circle cx='300' cy='260' r='50' fill='%23FFD166' filter='blur(15px)' opacity='0.6'/><text x='300' y='320' font-size='65' text-anchor='middle'>🏮💫</text></svg>`,
    // 6. Birthday Celebration
    `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='bday' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23FF85A1'/><stop offset='100%' stop-color='%232A0E28'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23bday)'/><circle cx='300' cy='300' r='140' fill='%23FFF' opacity='0.1'/><text x='300' y='325' font-size='70' text-anchor='middle'>🎂💖</text></svg>`
  ];

  galleryGrid.innerHTML = '';

  BIRTHDAY_CONFIG.memories.forEach((mem, index) => {
    const item = document.createElement('div');
    item.className = 'polaroid-item';
    const rotation = (index % 2 === 0 ? -1.8 : 2.2) + ((Math.random() - 0.5) * 1.5);
    item.style.transform = `rotate(${rotation}deg)`;

    const defaultImg = defaultPhotoSvgs[index % defaultPhotoSvgs.length];

    item.innerHTML = `
      <!-- FRONT SIDE -->
      <div class="polaroid-face">
        <div class="polaroid-photo-frame">
          <img src="${mem.image}" alt="${mem.title}" onerror="this.src='${defaultImg}'" loading="lazy" />
          <div style="position: absolute; bottom: 8px; right: 8px; background: rgba(0,0,0,0.5); padding: 2px 8px; border-radius: 20px; font-size: 11px; color: #fff;">
            Tap to Flip ↻
          </div>
        </div>
        <div class="polaroid-caption-area">
          <div class="polaroid-date">${mem.date}</div>
          <div class="polaroid-title">${mem.title}</div>
          <p style="font-size: 0.85rem; color: #666; margin-top: 3px; font-style: italic;">
            "${mem.caption}"
          </p>
        </div>
      </div>

      <!-- REVERSE SIDE (Handwritten Note) -->
      <div class="polaroid-face polaroid-back">
        <div class="polaroid-stamp">
          <span style="font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: #B76E79; font-weight: bold;">
            Vidhu's Birthday Archive
          </span>
          <span style="font-size: 16px;">💌</span>
        </div>
        <div class="handwritten-story">
          ${mem.backStory}
        </div>
        <div style="text-align: center; border-top: 1px solid rgba(183, 110, 121, 0.2); padding-top: 6px; font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: 1px;">
          Tap to Flip Back ↺
        </div>
      </div>
    `;

    // 3D Perspective Tilt on Mousemove
    item.addEventListener('mousemove', (e) => {
      if (item.classList.contains('flipped')) return;
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = -(y / rect.height) * 18;
      const tiltY = (x / rect.width) * 18;
      item.style.transform = `rotate(${rotation}deg) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    item.addEventListener('mouseleave', () => {
      if (!item.classList.contains('flipped')) {
        item.style.transform = `rotate(${rotation}deg)`;
      }
    });

    // 180° Flip on Click / Tap
    item.addEventListener('click', () => {
      item.classList.toggle('flipped');
      if (item.classList.contains('flipped')) {
        item.style.transform = `rotateY(180deg) scale3d(1.05, 1.05, 1.05)`;
      } else {
        item.style.transform = `rotate(${rotation}deg)`;
      }
      if (typeof birthdayAudio !== 'undefined') {
        birthdayAudio.playBirthdayChime();
      }
    });

    galleryGrid.appendChild(item);
  });
});
