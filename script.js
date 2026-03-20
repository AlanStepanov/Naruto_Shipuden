// Character dataset from image references
const charactersArray = [
  { name: "Naruto Uzumaki", emoji: "🍥", color: "#f39c12" },
  { name: "Sasuke Uchiha", emoji: "⚡", color: "#7f8c8d" },
  { name: "Kakashi Hatake", emoji: "📖", color: "#95a5a6" },
  { name: "Nagato Uzumaki", emoji: "🌀", color: "#8e44ad" },
  { name: "Hoshino Lolichio", emoji: "⭐", color: "#e67e22" },
  { name: "Maruko Lolichio", emoji: "🌸", color: "#ff6b6b" }
];

// Quotes bank inspired by the image text
const quotes = [
  { 
    jp: "Sengoku Shonen no gashin sasou ni omonoza! Nakama ningen shite kiseki naruto no yaku suru menpai jogennagaya Tapi kotoba Shunee meemasu kenma omiyage dōsama mas furabuu, hana wo wakamashii naruto-sensei!", 
    trans: "✨ 战国少年的志向震撼人心！伙伴之间的奇迹成就鸣人的使命。即使言语未至，忍道亦如花绽放。 ✨" 
  },
  { 
    jp: "Tapi kotoba Shunee meemasu kenma omiyage dōsama mas furabuu, hana wo wakamashii naruto-sensei! Nakama wa saikō no takara.", 
    trans: "🔥 但言语传递心意，赠礼如护额般珍贵，花朵绽放青春，鸣人老师！同伴乃是最高的珍宝。 🔥" 
  },
  { 
    jp: "Omae wa hitori janai. Ore ga tsuite iru. Sore ga nakama to iu mono da.", 
    trans: "💥 你不是一个人。我会一直陪着你。这就是所谓的同伴。 —— 漩涡鸣人 💥" 
  },
  { 
    jp: "Shinobi no kokoro, kaze no gotoku. Kiseki wa shinjiru mono ni furu.", 
    trans: "🍃 忍之心，如风无形。奇迹降临于坚信之人。 🍃" 
  }
];

let quoteIndex = 0;

// Render character cards
function renderCharacters() {
  const container = document.getElementById('characterList');
  if (!container) return;
  container.innerHTML = '';
  charactersArray.forEach(char => {
    const card = document.createElement('div');
    card.className = 'char-card';
    card.innerHTML = `
      <div class="char-avatar" style="background: radial-gradient(circle at 30% 20%, ${char.color}, #c0392b);">${char.emoji}</div>
      <span class="char-name">${char.name}</span>
    `;
    container.appendChild(card);
  });
}

// Update quote in sequence
function updateQuote() {
  const q = quotes[quoteIndex % quotes.length];
  document.getElementById('dynamicQuote').innerText = q.jp;
  document.getElementById('quoteTranslate').innerHTML = `<i class="fas fa-feather-alt"></i> ${q.trans}`;
  quoteIndex = (quoteIndex + 1) % quotes.length;
}

// Refresh with random quote
function refreshRandomQuote() {
  const randomIdx = Math.floor(Math.random() * quotes.length);
  const q = quotes[randomIdx];
  document.getElementById('dynamicQuote').innerText = q.jp;
  document.getElementById('quoteTranslate').innerHTML = `<i class="fas fa-feather-alt"></i> ${q.trans}`;
}

// Particle background animation
function initParticles() {
  const container = document.getElementById('particleCanvas');
  const particleCount = 55;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 8 + 3;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${Math.random() * 12 + 6}s`;
    particle.style.animationDelay = `${Math.random() * 15}s`;
    particle.style.opacity = Math.random() * 0.5 + 0.2;
    container.appendChild(particle);
  }
}

// Toast notification
function showMessage(message, isSuccess = true) {
  const snack = document.createElement('div');
  snack.innerText = message;
  snack.style.position = 'fixed';
  snack.style.bottom = '25px';
  snack.style.left = '50%';
  snack.style.transform = 'translateX(-50%)';
  snack.style.backgroundColor = isSuccess ? '#1e2a2e' : '#2c2c2e';
  snack.style.color = '#f39c12';
  snack.style.padding = '12px 24px';
  snack.style.borderRadius = '60px';
  snack.style.fontWeight = 'bold';
  snack.style.backdropFilter = 'blur(12px)';
  snack.style.background = '#0f0f1ccc';
  snack.style.border = `1px solid ${isSuccess ? '#f39c12' : '#e74c3c'}`;
  snack.style.zIndex = '9999';
  snack.style.fontSize = '0.9rem';
  snack.style.boxShadow = '0 6px 18px black';
  snack.style.letterSpacing = '0.3px';
  document.body.appendChild(snack);
  setTimeout(() => {
    snack.style.opacity = '0';
    setTimeout(() => snack.remove(), 500);
  }, 2400);
}

// Button event handlers
function bindEvents() {
  const playBtn = document.getElementById('playBtn');
  const addPlaylist = document.getElementById('addPlaylistBtn');
  const streamingBtn = document.getElementById('streamingBtn');
  const refreshQuote = document.getElementById('refreshQuoteBtn');

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      showMessage('⚡ ナルト疾風伝 開始！ Now streaming the legendary journey... ⚡', true);
      document.body.style.transition = '0.2s';
      document.body.style.boxShadow = 'inset 0 0 0 2px #f39c12';
      setTimeout(() => document.body.style.boxShadow = '', 400);
    });
  }
  
  if (addPlaylist) {
    addPlaylist.addEventListener('click', () => {
      showMessage('📀 Added to playlist · "Naruto Shippūden Ultimate Collection" ✓', true);
      const btn = addPlaylist;
      btn.innerHTML = '<i class="fas fa-check-circle"></i> Added ✓';
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-plus-circle"></i> Add to playlist';
      }, 1800);
    });
  }
  
  if (streamingBtn) {
    streamingBtn.addEventListener('click', () => {
      showMessage('🍜 正在跳转至 NETFLIX · Believe it! だってばよ！', true);
    });
  }
  
  if (refreshQuote) {
    refreshQuote.addEventListener('click', () => {
      refreshRandomQuote();
      showMessage('📜 忍の言葉 · 新的忍者箴言显现', false);
    });
  }
}

// Navigation interactions
function initNavInteractions() {
  const navItems = document.querySelectorAll('.nav-links span');
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      navItems.forEach(nav => nav.classList.remove('active'));
      this.classList.add('active');
      const sectionName = this.innerText;
      showMessage(`✨ ${sectionName} (coming soon) — 忍道永续 ✨`, false);
    });
  });
}

// Extra effects and animations
function extraEffects() {
  const heroContainer = document.querySelector('.hero-icon-container');
  if (heroContainer) {
    heroContainer.addEventListener('mouseenter', () => {
      heroContainer.style.transform = 'scale(1.02)';
      heroContainer.style.transition = '0.2s';
    });
    heroContainer.addEventListener('mouseleave', () => {
      heroContainer.style.transform = 'scale(1)';
    });
  }
  
  // Horizontal scroll with wheel
  const scrollDiv = document.querySelector('.char-scroll');
  if (scrollDiv) {
    scrollDiv.addEventListener('wheel', (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        scrollDiv.scrollLeft += e.deltaY;
      }
    });
  }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  renderCharacters();
  initParticles();
  
  // Set first quote (the one from the image)
  document.getElementById('dynamicQuote').innerText = quotes[0].jp;
  document.getElementById('quoteTranslate').innerHTML = `<i class="fas fa-feather-alt"></i> ${quotes[0].trans}`;
  quoteIndex = 1;
  
  bindEvents();
  initNavInteractions();
  extraEffects();
  
  // Add fade animation to wrapper
  const wrapper = document.querySelector('.site-wrapper');
  if (wrapper) {
    wrapper.style.animation = 'fadeUp 0.6s ease-out';
  }
});