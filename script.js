window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => preloader.classList.add("hide"), 650);
});

const cursorGlow = document.getElementById("cursorGlow");

window.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = event.clientX + "px";
  cursorGlow.style.top = event.clientY + "px";
});

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.style.background = "rgba(5,5,5,.72)";
  } else {
    navbar.style.background = "rgba(5,5,5,.44)";
  }
});

function createParticle(){
  const layer = document.getElementById("particleLayer");
  if (!layer) return;

  const p = document.createElement("span");
  p.className = "particle";

  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = (7 + Math.random() * 9) + "s";
  p.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");

  const size = 2 + Math.random() * 4;
  p.style.width = size + "px";
  p.style.height = size + "px";

  layer.appendChild(p);

  setTimeout(() => p.remove(), 17000);
}

setInterval(createParticle, 480);
for (let i = 0; i < 18; i++) {
  setTimeout(createParticle, i * 120);
}

if (typeof Lenis !== "undefined") {
  const lenis = new Lenis({
    duration: 1.18,
    smoothWheel: true,
    wheelMultiplier: .9
  });

  function raf(time){
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}

if (typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero .kicker, .hero h1, .hero-copy, .hero-actions, .hero-stats", {
    opacity: 0,
    y: 40,
    filter: "blur(14px)",
    duration: 1.1,
    stagger: .12,
    ease: "power2.out",
    delay: .3
  });

  gsap.from(".phone", {
    opacity: 0,
    y: 60,
    rotate: -6,
    filter: "blur(14px)",
    duration: 1.25,
    ease: "power3.out",
    delay: .6
  });

  gsap.from(".floating-card", {
    opacity: 0,
    y: 20,
    duration: .8,
    stagger: .14,
    ease: "power2.out",
    delay: 1.1
  });

  gsap.utils.toArray(".section-header, .template-card, .showreel-card, .feature-card, .price-card, .process-item, .testimonial-card, .contact-inner").forEach((item) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 82%"
      },
      opacity: 0,
      y: 44,
      filter: "blur(12px)",
      duration: .95,
      ease: "power2.out"
    });
  });

  gsap.to(".hero-device", {
    yPercent: -6,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".ring-one", {
    rotate: 18,
    scale: 1.08,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
}


const siteMusic = document.getElementById("siteMusic");
const siteMusicBtn = document.getElementById("siteMusicBtn");
let siteMusicPlaying = false;

if (siteMusicBtn && siteMusic) {
  siteMusicBtn.addEventListener("click", async () => {
    try {
      if (!siteMusicPlaying) {
        await siteMusic.play();
        siteMusicPlaying = true;
        siteMusicBtn.textContent = "♪ Müzik Kapat";
      } else {
        siteMusic.pause();
        siteMusicPlaying = false;
        siteMusicBtn.textContent = "♪ Müzik Aç";
      }
    } catch (error) {
      siteMusicBtn.textContent = "music.mp3 ekleyin";
    }
  });
}
