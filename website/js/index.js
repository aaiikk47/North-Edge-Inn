document.addEventListener("DOMContentLoaded", () => {
  const hasGSAP = typeof gsap !== "undefined";
  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navIcon = document.querySelector(".nav-icon");
  const navLinks = document.querySelectorAll("header nav a");

  if (navIcon) {
    navIcon.addEventListener("click", () => {
      const isActive = document.body.classList.contains("active");
      if (isActive) {
        document.body.classList.remove("active");
        document.body.classList.add("close");
      } else {
        document.body.classList.remove("close");
        document.body.classList.add("active");
      }
      navIcon.setAttribute("aria-expanded", String(!isActive));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (document.body.classList.contains("active")) {
        document.body.classList.remove("active");
        document.body.classList.add("close");
      }
    });
  });

  /* ------------------------------------------------------------------------
     Scroll-Driven Animations (GSAP)
     ------------------------------------------------------------------------ */
  if (hasGSAP) {
    const mm = gsap.matchMedia();

    // Hero image subtle parallax zoom
    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      const heroImg = heroSection.querySelector("img");
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { scale: 1.06 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: heroSection,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }

    // Smooth scroll for anchor link
    const scrollDownLink = document.querySelector(".scrollToBottom-link");
    if (scrollDownLink) {
      scrollDownLink.addEventListener("click", (e) => {
        const target = scrollDownLink.getAttribute("href");
        if (target && target.startsWith("#")) {
          e.preventDefault();
          gsap.to(window, { duration: 0.9, scrollTo: target, ease: "power2.inOut" });
        }
      });
    }

    // Page banner zoom (Subpages)
    const bannerSection = document.querySelector(".page-banner-section");
    if (bannerSection) {
      const bannerImg = bannerSection.querySelector("img");
      if (bannerImg) {
        gsap.fromTo(
          bannerImg,
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: bannerSection,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }

    // Image wipe reveals (.image)
    document.querySelectorAll(".image").forEach((container) => {
      const img = container.querySelector("img");
      if (!img) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 96%",
          toggleActions: "play none none none",
        },
      });
      tl.fromTo(
        container,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power2.out" },
        0
      ).fromTo(
        img,
        { scale: 1.06 },
        { scale: 1, duration: 0.75, ease: "power2.out" },
        0
      );
    });

    // Text reveal-up (.reveal-up)
    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 32, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Rooms Showcase: Pin left column + Atoll color morph + active nav
    const roomSection = document.querySelector(".room-section");
    const roomsContentBlock = document.querySelector(".rooms-content-block");
    const roomBlocks = document.querySelectorAll(".rooms-image-block");
    const roomNavItems = document.querySelectorAll(".rooms-content-block ul li");

    if (roomSection && roomsContentBlock) {
      mm.add("(min-width: 992px)", () => {
        ScrollTrigger.create({
          trigger: ".rooms-grid",
          start: "top top",
          end: "bottom bottom",
          pin: roomsContentBlock,
          pinSpacing: false,
        });
      });

      const roomColors = ["#215366", "#324E63", "#A86D55", "#425A4B"];
      roomBlocks.forEach((block, idx) => {
        const targetColor = block.getAttribute("data-bg") || roomColors[idx % roomColors.length];
        ScrollTrigger.create({
          trigger: block,
          start: "top center",
          end: "bottom center",
          onEnter: () => setRoomActive(idx, targetColor),
          onEnterBack: () => setRoomActive(idx, targetColor),
        });
      });

      function setRoomActive(activeIndex, color) {
        roomNavItems.forEach((li, i) => {
          li.classList.toggle("active", i === activeIndex);
        });
        gsap.to(roomSection, {
          backgroundColor: color,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      roomNavItems.forEach((li) => {
        const anchor = li.querySelector("a");
        if (!anchor) return;
        anchor.addEventListener("click", (e) => {
          const href = anchor.getAttribute("href");
          if (href && href.startsWith("#")) {
            e.preventDefault();
            gsap.to(window, { duration: 0.9, scrollTo: { y: href, offsetY: 60 }, ease: "power2.inOut" });
          }
        });
      });
    }

    // Villa image subtle scale on scroll
    const apartmentImg = document.querySelector(".apartment-img");
    if (apartmentImg) {
      const innerImg = apartmentImg.querySelector("img");
      if (innerImg) {
        gsap.fromTo(
          innerImg,
          { scale: 1 },
          {
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: apartmentImg,
              start: "top 85%",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }

    // Experiences Zoom section (0.86 -> 1)
    const zoomSection = document.querySelector(".image-zoom-section");
    if (zoomSection) {
      const zoomImg = zoomSection.querySelector("img");
      if (zoomImg) {
        gsap.fromTo(
          zoomImg,
          { scale: 0.86 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: zoomSection,
              start: "top bottom",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }
    }
  }

  /* ------------------------------------------------------------------------
     Swiper Carousels (Subpages)
     ------------------------------------------------------------------------ */
  if (typeof Swiper !== "undefined") {
    const roomsSliderEl = document.querySelector(".rooms-slider");
    if (roomsSliderEl) {
      new Swiper(roomsSliderEl, {
        effect: "fade",
        fadeEffect: { crossFade: true },
        loop: true,
        navigation: {
          nextEl: ".rooms-slider .next",
          prevEl: ".rooms-slider .prev",
        },
      });
    }

    const imagesSliderEl = document.querySelector(".images-slider");
    if (imagesSliderEl) {
      new Swiper(imagesSliderEl, {
        slidesPerView: "auto",
        spaceBetween: 10,
        loop: true,
        freeMode: true,
      });
    }
  }
});
