/* =================================================================
   CONFIG — edit everything about the site's content from right here.
   ================================================================= */
const CONFIG = {
  name: "Juno",

  music: {
    src: "assets/them-song.mp3",
    title: "Our Song",
  },

  hero: {
    subtitle: "Some moments deserve more than just words.",
  },

  // Vertical memory timeline. Add/remove entries freely.
  timeline: [
    {
      year: "2019",
      title: "Where it started",
      photo: "assets/timeline-1.jpg",
      message: "The first day. No idea yet how much this would come to mean.",
    },
    {
      year: "2021",
      title: "The long conversations",
      photo: "assets/timeline-2.jpg",
      message: "Hours that felt like minutes, about everything and nothing.",
    },
    {
      year: "2023",
      title: "Through the hard days",
      photo: "assets/timeline-3.jpg",
      message: "Showing up when it mattered most — that's when it became clear.",
    },
    {
      year: "2026",
      title: "Here, now",
      photo: "assets/timeline-4.jpg",
      message: "Still here. Still grateful. Still writing the story.",
    },
  ],

  // Photo gallery grid.
  gallery: [
    { src: "assets/gallery-1.jpg", alt: "A shared moment" },
    { src: "assets/gallery-2.jpg", alt: "A quiet afternoon" },
    { src: "assets/gallery-3.jpg", alt: "A celebration" },
    { src: "assets/gallery-4.jpg", alt: "A memory" },
    { src: "assets/gallery-5.jpg", alt: "A good day" },
    { src: "assets/gallery-6.jpg", alt: "Together" },
  ],

  letter: `Dear Juno,

There are people who pass through a story, and there are people who become the story. You are, without question, the second kind.

I wanted to build you something that felt the way these years have felt — quiet, considered, and worth returning to. Not loud. Not fleeting. Just true.

So here it is: a small, lasting thing, for a person who deserves far more than a page could ever hold.

Happy birthday. Here's to everything still ahead.

With love, always.`,

  final: {
    image: "assets/final.jpg",
    videoSrc: "assets/video2.mp4", // leave empty to hide the "Watch the video" button
  },
};

/* =================================================================
   INTRO — gift box, confetti, music kickoff, transition to main site
   ================================================================= */
(function initIntro() {
  const introScreen = document.getElementById("intro-screen");
  const giftBox = document.getElementById("giftBox");
  const openBtn = document.getElementById("openGiftBtn");
  const mainSite = document.getElementById("mainSite");
  const canvas = document.getElementById("confettiCanvas");

  openBtn.addEventListener("click", () => {
    openBtn.disabled = true;
    giftBox.classList.add("is-open");

    // subtle confetti burst, under 2 seconds
    burstConfetti(canvas);

    // start music on this user gesture (required by autoplay policies)
    startMusic();

    // reveal the main site shortly after the box opens
    setTimeout(() => {
      introScreen.classList.add("is-hidden");
      mainSite.hidden = false;
      document.body.style.overflow = "auto";
      initScrollReveal();
      // land on hero, already in view — trigger its reveal immediately
    }, 900);

    // fully remove the intro screen from flow after the transition
    setTimeout(() => {
      introScreen.remove();
    }, 2100);
  });

  // lock scrolling until the gift has been opened
  document.body.style.overflow = "hidden";
})();

/* Lightweight canvas confetti — restrained, brief, on-brand colors only */
function burstConfetti(canvas) {
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  ctx.scale(dpr, dpr);

  const colors = ["#A78BFA", "#F9FAFB", "#7C5CD6", "#C4B5FD"];
  const count = 60;
  const particles = Array.from({ length: count }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 80,
    y: window.innerHeight / 2,
    vx: (Math.random() - 0.5) * 8,
    vy: -Math.random() * 9 - 4,
    size: Math.random() * 5 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    vr: (Math.random() - 0.5) * 10,
    gravity: 0.25 + Math.random() * 0.1,
    life: 1,
  }));

  const duration = 1600; // ms — stays comfortably under 2 seconds
  const start = performance.now();

  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.vr;
      p.life = Math.max(0, 1 - elapsed / duration);

      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
      ctx.restore();
    });

    if (elapsed < duration) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
  requestAnimationFrame(frame);
}

/* =================================================================
   MUSIC PLAYER — floating, persistent, starts after "Open Gift"
   ================================================================= */
const audio = document.getElementById("bgAudio");
const playPauseBtn = document.getElementById("playPauseBtn");
const iconPlay = document.getElementById("iconPlay");
const iconPause = document.getElementById("iconPause");
const mpTitle = document.getElementById("mpTitle");
const mpBarFill = document.getElementById("mpBarFill");
const volumeSlider = document.getElementById("volumeSlider");

audio.src = CONFIG.music.src;
audio.volume = Number(volumeSlider.value);
mpTitle.textContent = CONFIG.music.title;

function startMusic() {
  audio.play().catch(() => {
    // Autoplay was blocked — the visible play button lets the user start it manually.
  });
  setPlayingIcon(true);
}

function setPlayingIcon(isPlaying) {
  iconPlay.hidden = isPlaying;
  iconPause.hidden = !isPlaying;
}

playPauseBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(() => {});
    setPlayingIcon(true);
  } else {
    audio.pause();
    setPlayingIcon(false);
  }
});

volumeSlider.addEventListener("input", (e) => {
  audio.volume = Number(e.target.value);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  mpBarFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
});

audio.addEventListener("pause", () => setPlayingIcon(false));
audio.addEventListener("play", () => setPlayingIcon(true));

/* =================================================================
   HERO
   ================================================================= */
document.getElementById("heroName").textContent = `Happy Birthday, ${CONFIG.name}`;
document.querySelector(".hero-subtitle").textContent = CONFIG.hero.subtitle;

document.getElementById("beginBtn").addEventListener("click", () => {
  document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
});

/* =================================================================
   TIMELINE — build cards from CONFIG, expand on click
   ================================================================= */
(function buildTimeline() {
  const track = document.getElementById("timelineTrack");

  CONFIG.timeline.forEach((entry, i) => {
    const item = document.createElement("div");
    item.className = "timeline-item reveal";

    item.innerHTML = `
      <div class="timeline-card" role="button" tabindex="0" aria-expanded="false">
        <span class="timeline-year">${entry.year}</span>
        <h3 class="timeline-card-title">${entry.title}</h3>
        <span class="timeline-toggle-hint">Tap to expand</span>
        <div class="timeline-details">
          <div>
            <div class="timeline-details-inner">
              <img class="timeline-photo" src="${entry.photo}" alt="${entry.title}" loading="lazy"
                   onerror="this.style.display='none'" />
              <p class="timeline-message">${entry.message}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    const card = item.querySelector(".timeline-card");
    const toggle = () => {
      const willExpand = !item.classList.contains("is-expanded");
      item.classList.toggle("is-expanded", willExpand);
      card.setAttribute("aria-expanded", String(willExpand));
    };
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });

    track.appendChild(item);
  });
})();

/* =================================================================
   GALLERY — build grid, wire up fullscreen lightbox
   ================================================================= */
(function buildGallery() {
  const grid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  CONFIG.gallery.forEach((photo) => {
    const item = document.createElement("figure");
    item.className = "gallery-item reveal";
    item.innerHTML = `<img src="${photo.src}" alt="${photo.alt}" loading="lazy" onerror="this.style.display='none'" />`;
    item.addEventListener("click", () => openLightbox(photo.src, photo.alt));
    grid.appendChild(item);
  });

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add("is-visible"));
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-visible");
    document.body.style.overflow = "auto";
    setTimeout(() => { lightbox.hidden = true; }, 400);
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
})();

/* =================================================================
   LETTER — envelope opens, typewriter reveals the message
   ================================================================= */
(function buildLetter() {
  const envelope = document.getElementById("envelope");
  const hint = document.getElementById("envelopeHint");
  const wrap = document.getElementById("letterTextWrap");
  const textEl = document.getElementById("letterText");
  let opened = false;

  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    envelope.classList.add("is-open");
    hint.textContent = "Opening…";

    setTimeout(() => {
      wrap.hidden = false;
      requestAnimationFrame(() => wrap.classList.add("is-visible"));
      hint.textContent = "";
      typewrite(textEl, CONFIG.letter);
    }, 700);
  });
})();

function typewrite(el, fullText, speed = 22) {
  el.textContent = "";
  const caret = document.createElement("span");
  caret.className = "caret";
  el.appendChild(caret);

  let i = 0;
  function step() {
    if (i < fullText.length) {
      caret.insertAdjacentText("beforebegin", fullText[i]);
      i++;
      setTimeout(step, speed);
    } else {
      caret.remove();
    }
  }
  step();
}

/* =================================================================
   FINAL SECTION
   ================================================================= */
(function buildFinal() {
  const img = document.getElementById("finalImage");
  img.src = CONFIG.final.image;
  img.alt = `A photo for ${CONFIG.name}`;
  img.onerror = () => { img.style.display = "none"; };

  const videoBtn = document.getElementById("videoBtn");
  const modal = document.getElementById("videoModal");
  const player = document.getElementById("videoPlayer");
  const closeBtn = document.getElementById("videoClose");

  if (CONFIG.final.videoSrc) {
    videoBtn.hidden = false;
    videoBtn.addEventListener("click", () => {
      player.src = CONFIG.final.videoSrc;
      modal.hidden = false;
      player.play().catch(() => {});
    });
    closeBtn.addEventListener("click", () => {
      player.pause();
      modal.hidden = true;
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        player.pause();
        modal.hidden = true;
      }
    });
  }
})();

/* =================================================================
   SCROLL REVEAL — fade / blur / slide-up on intersection
   ================================================================= */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  targets.forEach((el) => observer.observe(el));
}
