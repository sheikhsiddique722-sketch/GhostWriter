// ===== PARALLAX =====
  document.addEventListener('mousemove', (e) => {
    const panel = document.querySelector('.hero-panel');
    if (!panel || window.innerWidth < 1100) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 6;
    const y = (e.clientY / window.innerHeight - 0.5) * 6;
    panel.style.transform = `perspective(2000px) rotateY(${-6 + x}deg) rotateX(${2 - y}deg)`;
  });

  // ===== SCROLL FADE-UP =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('section > *').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });

  // ===== MODAL SYSTEM =====
  function openModal(id) {
    document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    document.getElementById('modalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
  }
  document.getElementById('modalOverlay').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ===== TOAST =====
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  // ===== FORM HANDLERS =====
  function handleSignup(e) {
    e.preventDefault();
    const form = e.target;
    form.innerHTML = `<div class="modal-success">
      <div class="success-icon">✓</div>
      <h3>Welcome to the desk.</h3>
      <p>Check your inbox for a private link to your workspace. Your first draft is waiting.</p>
    </div>`;
  }
  function handleDemo(e) {
    e.preventDefault();
    const form = e.target;
    form.innerHTML = `<div class="modal-success">
      <div class="success-icon">✓</div>
      <h3>Session reserved.</h3>
      <p>Our editorial team will reach out within 24 hours to confirm a time that works for you.</p>
    </div>`;
  }

  // ===== PANEL TABS =====
  const panelData = {
    Editor: {
      title: 'The Architecture of Quiet Influence',
      body: 'Most movements begin without an announcement. They surface in the way a phrase repeats across newsletters, the cadence of an inbox, the small rituals of attention.',
      ai: ' What we measure as "going viral" is really the residue of a slower, more deliberate climb',
      chips: ['Continue writing', 'Add citation', 'Adjust tone', 'Voice clone']
    },
    Research: {
      title: 'Source · Cambridge Archive, 2024',
      body: 'Jasanoff, M. The Dawn Watch: Joseph Conrad in a Global World. Harper Collins, 2017. Cited in relation to epistolary networks as proto-publishing platforms.',
      ai: ' 14 cross-references found — confidence 98.2%',
      chips: ['Verify source', 'Find related', 'Add to draft', 'Export citations']
    },
    SEO: {
      title: 'Live SEO Analysis',
      body: 'Primary keyword density: 3.2% (optimal). Semantic clusters detected: influence, rhythm, media, epistolary. Competitor gap identified in long-tail queries.',
      ai: ' Projected rank: #4 · Estimated traffic uplift +247%',
      chips: ['Optimize density', 'Add keywords', 'Preview snippet', 'Rank forecast']
    },
    Voice: {
      title: 'Voice Clone · Your Editorial Tone',
      body: 'Match score: 99.2%. Cadence: 147 wpm. Detected breath patterns, hesitation markers, and tonal register from your 90-second sample.',
      ai: ' Ready to narrate — latency 80ms',
      chips: ['Generate audio', 'Adjust pace', 'Switch register', 'Publish pod']
    }
  };

  document.querySelectorAll('.panel-tabs span').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.panel-tabs span').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const key = tab.textContent.trim();
      const data = panelData[key];
      if (!data) return;
      const editor = document.querySelector('.editor');
      editor.style.opacity = '0';
      editor.style.transition = 'opacity 0.2s';
      setTimeout(() => {
        editor.innerHTML = `
          <h4>${data.title}</h4>
          <p>${data.body}<span class="ai-text">${data.ai}</span><span class="typing-cursor"></span></p>
          <div class="editor-toolbar">
            ${data.chips.map(c => `<span class="tool-chip" onclick="showToast('${c} · Applied')" ><span class="ico"></span>${c}</span>`).join('')}
          </div>`;
        editor.style.opacity = '1';
      }, 200);
    });
  });

  // ===== VOICE PRESET CHIPS =====
  document.querySelectorAll('.preset-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.preset-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      showToast(`Voice mode: ${chip.textContent.trim()}`);
    });
  });

  // ===== PLAY BUTTON =====
  let playing = false;
  let playProgress = 18;
  let playInterval;
  const playBtn = document.querySelector('.play-btn');
  const bars = document.querySelectorAll('.big-waveform .bar');

  playBtn.addEventListener('click', () => {
    playing = !playing;
    if (playing) {
      playBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="4" height="16"/><rect x="15" y="4" width="4" height="16"/></svg>`;
      playBtn.style.boxShadow = '0 0 50px rgba(212,255,61,0.6)';
      playInterval = setInterval(() => {
        if (playProgress < bars.length) {
          bars[playProgress].classList.add('played');
          playProgress++;
        } else {
          clearInterval(playInterval);
          playing = false;
          playProgress = 18;
          bars.forEach(b => b.classList.remove('played'));
          playBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4 L20 12 L6 20 Z"/></svg>`;
          playBtn.style.boxShadow = '0 0 30px rgba(212,255,61,0.4)';
        }
      }, 80);
    } else {
      clearInterval(playInterval);
      playBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4 L20 12 L6 20 Z"/></svg>`;
      playBtn.style.boxShadow = '0 0 30px rgba(212,255,61,0.4)';
    }
  });

  // ===== SIDEBAR ITEMS =====
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      const group = item.closest('.sidebar-group');
      if (group) group.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const label = item.textContent.replace(/\d+/g, '').trim();
      showToast(`Opened: ${label}`);
    });
  });

  // ===== AI ACTIONS =====
  document.querySelectorAll('.ai-action').forEach((action, i) => {
    action.addEventListener('click', () => {
      const responses = ['Applying gentle variation…', 'Kept — marked as intentional', 'Showing both versions…'];
      showToast(responses[i] || 'Applied');
      action.style.background = 'var(--accent)';
      action.style.color = '#000';
      action.style.borderColor = 'var(--accent)';
      setTimeout(() => {
        action.style.background = '';
        action.style.color = '';
        action.style.borderColor = '';
      }, 1200);
    });
  });

  // ===== TOOL CHIPS =====
  document.querySelectorAll('.tool-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      showToast(`${chip.textContent.trim()} · Applied`);
    });
  });

  // ===== SIGN IN HANDLER =====
  function handleSignin(e) {
    e.preventDefault();
    const form = e.target;
    form.innerHTML = `<div class="modal-success">
      <div class="success-icon">✓</div>
      <h3>Good to have you back.</h3>
      <p>Your workspace is loading. Your last draft is exactly where you left it.</p>
    </div>`;
  }

  // ===== MOBILE NAV =====
  function toggleMobileNav() {
    const nav = document.getElementById('mobileNav');
    const btn = document.getElementById('hamburger');
    const isOpen = nav.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
  function closeMobileNav() {
    document.getElementById('mobileNav').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
    document.body.style.overflow = '';
  }
  // Close mobile nav on outside click
  document.addEventListener('click', (e) => {
    const nav = document.getElementById('mobileNav');
    const btn = document.getElementById('hamburger');
    if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) {
      closeMobileNav();
    }
  });

  // ===== SCROLL SPY =====
  const navSections = ['features', 'workspace', 'voice', 'pricing'];
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  navSections.forEach(id => {
    const el = document.getElementById(id);
    if (el) spyObserver.observe(el);
  });