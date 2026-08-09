// 13 Meses Aniversario - App Logic

document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.nav-btn');
  const panels = document.querySelectorAll('.panel');
  const panelImgs = document.querySelectorAll('.panel-img');
  
  // Neon glow class mapping for each section
  const neonGlowMap = {
    'carta': { glow: 'neon-glow-rose', border: 'border-rose-500/60' },
    'poema': { glow: 'neon-glow-violet', border: 'border-violet-500/60' },
    'canciones': { glow: 'neon-glow-amber', border: 'border-amber-500/60' },
    'frases': { glow: 'neon-glow-cyan', border: 'border-cyan-500/60' },
    'deseos': { glow: 'neon-glow-emerald', border: 'border-emerald-500/60' },
    'propuesta': { glow: 'neon-glow-fuchsia', border: 'border-fuchsia-500/60' }
  };

  // Preload all 6 images to ensure instant smooth switching
  const imageSources = [
    './assets/carta.png',
    './assets/poema.png',
    './assets/canciones.png',
    './assets/frases.png',
    './assets/deseos.png',
    './assets/propuesta.png'
  ];
  
  imageSources.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  // Function to create floating hearts on click
  function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart text-2xl select-none';
    const hearts = ['❤️', '💖', '💕', '💗', '✨', '🐾', '🐰'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    // Offset slightly around click point
    const offsetX = (Math.random() - 0.5) * 40;
    heart.style.left = `${x + offsetX}px`;
    heart.style.top = `${y - 20}px`;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
      heart.remove();
    }, 1500);
  }

  // Handle Tab Navigation
  buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
      const targetId = button.getAttribute('data-target');

      // Create click heart effect
      createFloatingHeart(e.clientX, e.clientY);

      // Reset all buttons active states
      buttons.forEach((btn) => {
        const btnTarget = btn.getAttribute('data-target');
        const config = neonGlowMap[btnTarget];
        if (config) {
          btn.classList.remove('active-btn', 'opacity-100', config.glow);
        }
        btn.classList.add('opacity-85');
      });
      
      // Set active button state
      const targetConfig = neonGlowMap[targetId];
      if (targetConfig) {
        button.classList.add('active-btn', 'opacity-100', targetConfig.glow);
      }
      button.classList.remove('opacity-85');

      // Hide all panels & panel images
      panels.forEach((panel) => {
        panel.classList.add('hidden');
        panel.classList.remove('fade-in');
      });

      panelImgs.forEach((imgPanel) => {
        imgPanel.classList.add('hidden');
        imgPanel.classList.remove('fade-in');
      });

      // Show selected panel & image
      const activePanel = document.getElementById(targetId);
      if (activePanel) {
        activePanel.classList.remove('hidden');
        // Force reflow for CSS animation restart
        void activePanel.offsetWidth;
        activePanel.classList.add('fade-in');
      }

      const activePanelImg = document.getElementById(targetId + '-img');
      if (activePanelImg) {
        activePanelImg.classList.remove('hidden');
        void activePanelImg.offsetWidth;
        activePanelImg.classList.add('fade-in');
      }
    });
  });

  // Interactive Proposal Response
  const proposalActions = document.getElementById('proposal-actions');
  const proposalResponse = document.getElementById('proposal-response');
  const yesBtn1 = document.getElementById('btn-yes-1');
  const yesBtn2 = document.getElementById('btn-yes-2');

  function handleProposalClick(e) {
    if (proposalActions && proposalResponse) {
      proposalActions.classList.add('hidden');
      proposalResponse.classList.remove('hidden');

      // Heart explosion effect
      for (let i = 0; i < 15; i++) {
        setTimeout(() => {
          const rect = proposalResponse.getBoundingClientRect();
          const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 150;
          const y = rect.top + rect.height / 2 + (Math.random() - 0.5) * 50;
          createFloatingHeart(x, y);
        }, i * 80);
      }
    }
  }

  if (yesBtn1) yesBtn1.addEventListener('click', handleProposalClick);
  if (yesBtn2) yesBtn2.addEventListener('click', handleProposalClick);
});
