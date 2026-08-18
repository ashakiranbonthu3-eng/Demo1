/* ==================================================
   PROJECT DATASTORE FOR TARGET SHOWN TEMPLATES
   ================================================== */
const projectsData = {
  "dantora": {
    id: "dantora",
    title: "Dantora",
    category: "template",
    description: "A medical clinic told through ink in water — a green double helix that never stops shedding plumes, swirling outward on an evolving noise flow and parting wherever your cursor goes, with photographs trailing off the pointer, a rail of services that scrubs sideways under your scroll, and every block riding up over the one before it.",
    image: "public/assets/images/dantora.webp",
    video: "public/assets/videos/dantora-preview.mp4",
    likes: 3,
    tier: "Premium",
    stack: ["landing page", "threejs", "nextjs"],
    new: true
  },
  "codescan": {
    id: "codescan",
    title: "Codescan",
    category: "template",
    description: "A dark room where a figure stands watching a wall of televisions — the lens drifts after your cursor and racks focus onto whatever set you touch, then flies past the wall, through two lines standing in the fog, and finds a portfolio assembling itself out of the haze.",
    image: "public/assets/images/codescan.webp",
    video: "public/assets/videos/codescan-preview.mp4",
    likes: 9,
    tier: "Premium",
    stack: ["landing page", "threejs", "nextjs"],
    new: true
  },
  "aerra": {
    id: "aerra",
    title: "Aerra",
    category: "template",
    description: "A house standing alone on a mountain slope at dusk, its name set eight hundred pixels tall behind it — letters that climb apart as you scroll, a valley you repaint by moving the cursor over it, a facade you turn in your hand, and a matte-black mark drifting the whole length of the page behind glass.",
    image: "public/assets/images/aerra.webp",
    video: "public/assets/videos/aerra-preview.mp4",
    likes: 11,
    tier: "Premium",
    stack: ["landing page", "threejs", "nextjs"],
    new: true
  },
  "stride-nine": {
    id: "stride-nine",
    title: "Stride Nine",
    category: "background",
    description: "Two sprinters caught mid-stride against a deep blue sky, a headline set across them in unbroken white caps — and the air itself catching and dragging wherever you move.",
    image: "public/assets/images/stride-nine.webp",
    video: "public/assets/videos/stride-nine-preview.mp4",
    likes: 2,
    tier: "Premium",
    stack: ["hero", "nextjs"],
    new: true
  },
  "lumora": {
    id: "lumora",
    title: "Lumora",
    category: "template",
    description: "An independent design-and-engineering studio rendered in near-black calm — bold work surfacing with quiet, fluid precision as the page drifts past.",
    image: "public/assets/images/lumora.webp",
    video: "public/assets/videos/lumora-preview.mp4",
    likes: 140,
    tier: "Free",
    stack: ["landing page", "nextjs"],
    new: false
  },
  "ai-studio": {
    id: "ai-studio",
    title: "AI Studio",
    category: "template",
    description: "A chrome star turns in the dark and the whole page becomes one cinematic scroll — violet light, a bloom of drifting particles, and a camera that flies clean through it. A neural-brand showreel that thinks ahead.",
    image: "public/assets/images/ai-studio.webp",
    video: "public/assets/videos/ai-studio-preview.mp4",
    likes: 129,
    tier: "Premium",
    stack: ["landing page", "threejs", "nextjs"],
    new: false
  },
  "soda": {
    id: "soda",
    title: "Soda",
    category: "background",
    description: "A 3D soda can floats and follows your cursor while berries scatter from your touch and the whole world shifts color when you pick a flavor.",
    image: "public/assets/images/soda.webp",
    video: "public/assets/videos/soda-preview.mp4",
    likes: 122,
    tier: "Free",
    stack: ["hero"],
    new: false
  },
  "vesper": {
    id: "vesper",
    title: "Vesper",
    category: "template",
    description: "A cloud of mint and violet light breathes as an orb, blows open into a spiral galaxy, and gathers itself into a thinking brain — a dark, living interface that answers every move you make.",
    image: "public/assets/images/vesper.webp",
    video: "public/assets/videos/vesper-preview.mp4",
    likes: 115,
    tier: "Premium",
    stack: ["landing page", "threejs", "nextjs"],
    new: false
  }
};

/* ==================================================
   STATE MANAGEMENT
   ================================================== */
let likedProjects = JSON.parse(localStorage.getItem('liked-projects') || '[]');
let activeCategory = 'all';
let activeTones = [];
let activeMoods = [];
let searchQuery = '';

/* ==================================================
   GRID CONTROLS, SEARCH, AND FILTERS
   ================================================== */
const searchInput = document.getElementById('search-input');
const tabButtons = document.querySelectorAll('.filter-tab');
const toneChips = document.querySelectorAll('[data-tone]');
const moodChips = document.querySelectorAll('[data-mood]');
const gridItems = document.querySelectorAll('.project-card-item');
const subscribeCard = document.querySelector('.static-grid-card');

function filterGrid() {
  let visibleCount = 0;
  
  gridItems.forEach(item => {
    const id = item.getAttribute('data-id');
    const category = item.getAttribute('data-category');
    const tone = item.getAttribute('data-tone');
    const moods = item.getAttribute('data-mood').split(',');
    const title = projectsData[id].title.toLowerCase();
    const tags = projectsData[id].stack.map(s => s.toLowerCase());

    // 1. Search Query filter
    const matchesSearch = searchQuery === '' || 
                          title.includes(searchQuery) || 
                          tags.some(tag => tag.includes(searchQuery));

    // 2. Category Tab filter
    const matchesCategory = activeCategory === 'all' || category === activeCategory;

    // 3. Tone filter (OR between selected tones)
    const matchesTone = activeTones.length === 0 || activeTones.includes(tone);

    // 4. Mood filter (AND/OR: if any selected match)
    const matchesMood = activeMoods.length === 0 || moods.some(m => activeMoods.includes(m));

    if (matchesSearch && matchesCategory && matchesTone && matchesMood) {
      item.style.display = 'block';
      visibleCount++;
    } else {
      item.style.display = 'none';
    }
  });

  // Manage visibility of the static newsletter card
  if (activeCategory === 'all' || activeCategory === 'template') {
    subscribeCard.style.display = 'block';
  } else {
    subscribeCard.style.display = 'none';
  }
}

// Search input handler
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.toLowerCase().trim();
  filterGrid();
});

// Category Tab buttons handler
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => {
      b.classList.remove('filter-tab-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('filter-tab-active');
    btn.setAttribute('aria-selected', 'true');
    activeCategory = btn.getAttribute('data-category');
    filterGrid();
  });
});

// Tone filter chips
toneChips.forEach(chip => {
  chip.addEventListener('click', () => {
    const tone = chip.getAttribute('data-tone');
    if (activeTones.includes(tone)) {
      activeTones = activeTones.filter(t => t !== tone);
      chip.classList.remove('lib-facet-chip-active');
      chip.setAttribute('aria-pressed', 'false');
    } else {
      activeTones.push(tone);
      chip.classList.add('lib-facet-chip-active');
      chip.setAttribute('aria-pressed', 'true');
    }
    filterGrid();
  });
});

// Mood filter chips
moodChips.forEach(chip => {
  chip.addEventListener('click', () => {
    const mood = chip.getAttribute('data-mood');
    if (activeMoods.includes(mood)) {
      activeMoods = activeMoods.filter(m => m !== mood);
      chip.classList.remove('lib-facet-chip-active');
      chip.setAttribute('aria-pressed', 'false');
    } else {
      activeMoods.push(mood);
      chip.classList.add('lib-facet-chip-active');
      chip.setAttribute('aria-pressed', 'true');
    }
    filterGrid();
  });
});

/* ==================================================
   HOVER PLAY-VIDEO INTERACTION
   ================================================== */
const cardsList = document.querySelectorAll('.project-card');

cardsList.forEach(card => {
  const video = card.querySelector('.card-thumb-video');
  if (video) {
    card.addEventListener('mouseenter', () => {
      video.play().catch(() => {});
    });
    card.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  }
});

/* ==================================================
   CURSOR BORDER GLOW DYNAMIC COORDINATES TRACKING
   ================================================== */
document.addEventListener('mousemove', (e) => {
  // Update header border glow
  const header = document.getElementById('site-header');
  if (header) {
    const rect = header.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const blobs = header.querySelectorAll('.border-glow-blob');
    blobs.forEach(blob => {
      blob.style.left = `${x}px`;
      blob.style.top = `${y}px`;
    });
  }

  // Update card border glows
  cardsList.forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const blobs = card.querySelectorAll('.border-glow-blob');
    blobs.forEach(blob => {
      blob.style.left = `${x}px`;
      blob.style.top = `${y}px`;
    });
  });
});

/* ==================================================
   FAQS & INSTRUCTIONS ACCORDIONS TOGGLE
   ================================================== */
const accordions = document.querySelectorAll('.accordion');

accordions.forEach(acc => {
  const header = acc.querySelector('.accordion-header');
  const content = acc.querySelector('.accordion-content');
  if (header && content) {
    header.addEventListener('click', () => {
      const isActive = acc.classList.contains('accordion-active');
      if (isActive) {
        acc.classList.remove('accordion-active');
        content.style.display = 'none';
      } else {
        acc.classList.add('accordion-active');
        content.style.display = 'block';
      }
    });
  }
});

/* ==================================================
   MODAL DRAWER CONTROLLER
   ================================================== */
const modalBackdrop = document.getElementById('project-modal');
const modalPanel = document.getElementById('modal-panel');
const closeBtnDesktop = document.getElementById('modal-close-desktop');
const closeBtnMobile = document.getElementById('modal-close-mobile');

function openModal(projectId) {
  const proj = projectsData[projectId];
  if (!proj) return;

  // 1. Populate image/video media
  const modalVideo = document.getElementById('modal-hero-video');
  const modalImg = document.getElementById('modal-hero-img');
  
  if (proj.video) {
    modalVideo.src = proj.video;
    modalVideo.style.display = 'block';
    modalVideo.play().catch(() => {});
    modalImg.style.display = 'none';
  } else {
    modalVideo.src = "";
    modalVideo.style.display = 'none';
    modalImg.src = proj.image;
    modalImg.alt = proj.title;
    modalImg.style.display = 'block';
  }

  // 2. New badge visibility
  const modalNewBadge = document.getElementById('modal-hero-new-badge');
  modalNewBadge.style.display = proj.new ? 'inline-flex' : 'none';

  // 3. Tier badge and licensing terms
  const modalTierBadge = document.getElementById('modal-tier-badge');
  const modalTierText = document.getElementById('modal-tier-text');
  const modalLicenseBadge = document.getElementById('modal-license-badge');
  
  modalTierText.textContent = proj.tier;
  if (proj.tier === 'Premium') {
    modalTierBadge.className = "tier-badge tier-badge-premium";
    modalLicenseBadge.style.display = 'inline-flex';
  } else {
    modalTierBadge.className = "tier-badge";
    modalLicenseBadge.style.display = 'none';
  }

  // 4. Set title & description
  document.getElementById('modal-title-text').textContent = proj.title;
  document.getElementById('modal-desc-text').textContent = proj.description;

  // 5. Tech stack chips list
  const stackList = document.getElementById('modal-stack-chips');
  stackList.innerHTML = '';
  proj.stack.forEach(tech => {
    const li = document.createElement('li');
    li.className = 'modal-stack-chip';
    li.textContent = tech;
    stackList.appendChild(li);
  });

  // 6. Accordion steps population (changes with category)
  const stepsTitle = document.getElementById('steps-accordion-title');
  const stepsSubtitle = document.getElementById('steps-accordion-subtitle');
  const stepsList = document.getElementById('modal-steps-list');
  stepsList.innerHTML = '';

  if (proj.category === 'background') {
    stepsTitle.textContent = "Instructions on how to use";
    stepsSubtitle.textContent = "Drop the background in your project";
    
    const stepsData = [
      { num: "01", title: "Download Source File", text: "Download the files - it includes a sample mp4 file." },
      { num: "02", title: "Describe the context", text: "Tell the AI where the background will sit and what goes on top of it - text, cards, a hero section? Describe the mood and contrast you need so the video complements rather than competes with your content." }
    ];
    
    stepsData.forEach(step => {
      stepsList.appendChild(createStepElement(step.num, step.title, step.text));
    });
  } else {
    stepsTitle.textContent = "Instructions on how to use";
    stepsSubtitle.textContent = "Five steps from prompt to live site";
    
    const stepsData = [
      { num: "01", title: "Copy the prompt or Source Code", text: "Hit Copy prompt above to grab the full text - it carries the layout, motion, and stack notes the AI needs." },
      { num: "02", title: "Paste it into your AI", text: "We test against Claude Opus 4.8. Claude tends to hold the design and motion language most faithfully and we recommend using it together with our next16 claude starter to ship production-ready websites, rather than plain html files. Supported models: Claude Fable 5, Claude Sonnet 5, Claude Opus 4.8, GPT-5.5, GPT-5.6 Sol, Gemini 3.1 Pro,  Grok 4.5, GLM-5.2, DeepSeek V4-Pro, MiniMax M3, and Kimi K3" },
      { num: "03", title: "Iterate section by section", text: "Work one block at a time - hero, grid, modal. Describe what you want to change and how it should behave: layout shifts, transition timing, hover states. The more specific you are about the effect, the closer the output lands." },
      { num: "04", title: "Deploy on Vercel", text: "Register on Vercel and GitHub to deploy your website." }
    ];
    
    stepsData.forEach(step => {
      stepsList.appendChild(createStepElement(step.num, step.title, step.text));
    });
  }

  // 7. Configure action buttons (Premium vs Free)
  const upgradeBtn = document.getElementById('modal-upgrade-btn');
  const copyPromptBtn = document.getElementById('modal-copy-prompt-btn');
  const downloadBtn = document.getElementById('modal-download-btn');

  if (proj.tier === 'Premium') {
    upgradeBtn.style.display = 'block';
    
    copyPromptBtn.className = "modal-btn modal-btn-secondary modal-btn-disabled";
    copyPromptBtn.disabled = true;
    copyPromptBtn.onclick = () => {};
    
    downloadBtn.className = "modal-btn modal-btn-locked";
    downloadBtn.disabled = false;
    downloadBtn.onclick = () => { alert("Premium resource: Please upgrade to download source files."); };
  } else {
    upgradeBtn.style.display = 'none';
    
    copyPromptBtn.className = "modal-btn modal-btn-secondary";
    copyPromptBtn.disabled = false;
    copyPromptBtn.onclick = () => {
      navigator.clipboard.writeText(`System prompt for recreating ${proj.title}:\n\n${proj.description}\nStack: ${proj.stack.join(', ')}`);
      const originalText = copyPromptBtn.innerHTML;
      copyPromptBtn.innerHTML = "Copied!";
      setTimeout(() => { copyPromptBtn.innerHTML = originalText; }, 2000);
    };
    
    downloadBtn.className = "modal-btn modal-btn-secondary";
    downloadBtn.disabled = false;
    downloadBtn.onclick = () => {
      alert(`Downloading starter source package for ${proj.title}...`);
    };
  }

  // 8. Like Button state
  const likeBtn = document.getElementById('modal-like-btn');
  const likeCountSpan = document.getElementById('modal-like-count');
  likeCountSpan.textContent = proj.likes;
  
  if (likedProjects.includes(projectId)) {
    likeBtn.classList.add('modal-like-on');
  } else {
    likeBtn.classList.remove('modal-like-on');
  }

  likeBtn.onclick = () => {
    if (likedProjects.includes(projectId)) {
      likedProjects = likedProjects.filter(id => id !== projectId);
      likeBtn.classList.remove('modal-like-on');
      proj.likes--;
    } else {
      likedProjects.push(projectId);
      likeBtn.classList.add('modal-like-on');
      proj.likes++;
    }
    likeCountSpan.textContent = proj.likes;
    localStorage.setItem('liked-projects', JSON.stringify(likedProjects));
    
    // Update count on background list item as well
    const gridItemLikes = document.querySelector(`[data-id="${projectId}"] .likes-count`);
    if (gridItemLikes) {
      gridItemLikes.textContent = proj.likes;
    }
  };

  // 9. Share Button link
  const shareBtn = document.getElementById('modal-share-btn');
  const shareTip = document.getElementById('modal-share-tip');
  
  shareBtn.onclick = () => {
    const url = `${window.location.origin}/?layer=${projectId}`;
    navigator.clipboard.writeText(url);
    shareTip.textContent = "Copied!";
    setTimeout(() => { shareTip.textContent = "Copy link to this layer"; }, 2000);
  };

  // Show Backdrop
  modalBackdrop.classList.add('modal-backdrop-active');
  document.body.style.overflow = 'hidden'; // disable underlying scroll
}

function createStepElement(num, title, text) {
  const li = document.createElement('li');
  li.className = 'modal-step';
  li.innerHTML = `
    <span class="modal-step-num" aria-hidden="true">${num}</span>
    <div>
      <p class="modal-step-title">${title}</p>
      <p class="modal-step-text">${text}</p>
    </div>
  `;
  return li;
}

function closeModal() {
  modalBackdrop.classList.remove('modal-backdrop-active');
  document.body.style.overflow = ''; // restore scroll
  
  // Pause video in background
  const modalVideo = document.getElementById('modal-hero-video');
  modalVideo.pause();
  modalVideo.src = "";

  // Reset URL query parameters without page reload
  const url = new URL(window.location.href);
  url.searchParams.delete('layer');
  window.history.replaceState({}, document.title, url.pathname);
}

// Close listeners
closeBtnDesktop.addEventListener('click', closeModal);
closeBtnMobile.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Card click handlers to trigger modal opening
document.querySelectorAll('.project-card-item').forEach(item => {
  const id = item.getAttribute('data-id');
  const cardLink = item.querySelector('.project-card');
  cardLink.addEventListener('click', () => {
    openModal(id);
    // Update URL query parameters
    const url = new URL(window.location.href);
    url.searchParams.set('layer', id);
    window.history.replaceState({}, document.title, url.search);
  });
});

/* ==================================================
   ON INITIALIZATION LOAD CONTROLS
   ================================================== */
window.addEventListener('DOMContentLoaded', () => {
  // Check url parameters for active layer drawer
  const urlParams = new URLSearchParams(window.location.search);
  const activeLayer = urlParams.get('layer');
  if (activeLayer && projectsData[activeLayer]) {
    openModal(activeLayer);
  } else {
    // Open dantora by default if requested by requirements
    openModal('dantora');
    // Set layer parameter
    const url = new URL(window.location.href);
    url.searchParams.set('layer', 'dantora');
    window.history.replaceState({}, document.title, url.search);
  }
});

// Degit clone copy helper button
const installCopyBtn = document.getElementById('install-cmd-copy-btn');
if (installCopyBtn) {
  installCopyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText("npx degit textura-agency/next16-claude-starter");
    const originalText = installCopyBtn.textContent;
    installCopyBtn.textContent = "Copied!";
    setTimeout(() => { installCopyBtn.textContent = originalText; }, 2000);
  });
}
