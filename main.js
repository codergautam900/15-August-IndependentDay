// ===================================================
// Anthem & Confetti + Scroll-Reveal Logic
// ===================================================

(() => {
  // Grab elements
  const anthemAudio = document.getElementById('anthem');
  const confettiCanvas = document.getElementById('confetti-canvas');
  const timelineItems  = document.querySelectorAll('.timeline-item');
  
  // Resize confetti canvas to full screen
  const ctx = confettiCanvas.getContext('2d');
  function resizeCanvas() {
    confettiCanvas.width  = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Confetti particle setup
  let confettiParticles = [];
  let confettiRunning   = false;

  function createConfetti() {
    const count = 150;
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * confettiCanvas.width,
        y: -Math.random() * confettiCanvas.height,
        r: Math.random() * 6 + 4,
        d: Math.random() * 20 + 10,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        tilt: Math.random() * 10 - 10,
        tiltAngle: 0,
        tiltAngleIncremental: Math.random() * 0.07 + 0.05
      });
    }
  }

  function drawConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles.forEach((p, i) => {
      ctx.beginPath();
      ctx.lineWidth   = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });
    updateConfetti();
  }

  function updateConfetti() {
    const W = confettiCanvas.width;
    const H = confettiCanvas.height;
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.tiltAngle += p.tiltAngleIncremental;
      p.y         += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x         += Math.sin(p.d);
      p.tilt       = Math.sin(p.tiltAngle) * 15;

      if (p.y > H) {
        confettiParticles.splice(i, 1);
      }
    }
  }

  function runConfetti() {
    if (confettiParticles.length === 0) {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiRunning = false;
      return;
    }
    drawConfetti();
    requestAnimationFrame(runConfetti);
  }

  function startConfetti() {
    createConfetti();
    if (!confettiRunning) {
      confettiRunning = true;
      runConfetti();
    }
  }

  // Anthem play + confetti trigger
  window.playAnthem = function() {
    anthemAudio.currentTime = 0;
    anthemAudio.play();
    startConfetti();
  };

  // Scroll-reveal for timeline items
  function revealOnScroll() {
    const triggerHeight = window.innerHeight * 0.8;
    timelineItems.forEach(item => {
      const top = item.getBoundingClientRect().top;
      if (top < triggerHeight) {
        item.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', () => {
    revealOnScroll();
  });
})();


const toggleBtn = document.getElementById('theme-toggle');
const bodyEl    = document.body;
const stored    = localStorage.getItem('theme');

// On page load, apply saved theme
if (stored === 'dark') {
  bodyEl.classList.add('dark-mode');
  toggleBtn.textContent = '☀ Light Mode';
}

// Toggle handler
toggleBtn.addEventListener('click', () => {
  const isDark = bodyEl.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  toggleBtn.textContent = isDark ? '☀ Light Mode' : '🌙 Dark Mode';
});




// Grab all filter buttons and gallery items
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

// Iterate over each button
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filterValue = btn.dataset.filter;    // e.g. "all", "flags", "fighters", "heritage"

    // 1. Toggle active class on buttons
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // 2. Show/hide gallery items
    galleryItems.forEach(item => {
      const itemCategory = item.dataset.item; // matches data-filter values

      if (filterValue === 'all' || itemCategory === filterValue) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

