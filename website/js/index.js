document.addEventListener("DOMContentLoaded", () => {
  const hasGSAP = typeof gsap !== "undefined";
  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    if (typeof ScrollSmoother !== "undefined") {
      gsap.registerPlugin(ScrollSmoother);
    }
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
     Smooth Scroll & Scroll-Driven Animations (GSAP)
     ------------------------------------------------------------------------ */
  if (hasGSAP) {
    const mm = gsap.matchMedia();

    // ScrollSmoother on >= 800px when plugin is loaded
    mm.add("(min-width: 800px)", () => {
      if (typeof ScrollSmoother !== "undefined" && document.querySelector("#smooth-wrapper")) {
        ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1,
          effects: true,
          smoothTouch: 0.1,
        });
      }
    });

    // Header pin on homepage (>= 768px)
    const heroSection = document.querySelector(".hero-section");
    const headerElement = document.querySelector("#headerElement");
    if (heroSection && headerElement) {
      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: heroSection,
          start: "top top",
          end: "bottom 20%",
          pin: headerElement,
          pinSpacing: false,
          scrub: 1,
        });
      });

      // Hero logo shrink & nav shift (>= 992px)
      const logo = document.querySelector(".logo");
      const headerNav = document.querySelector("#headerElement nav");
      mm.add("(min-width: 992px)", () => {
        if (logo) {
          gsap.fromTo(
            logo,
            { y: 150, scale: 6.5 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom 40%",
                scrub: 1,
              },
            }
          );
        }
        if (headerNav) {
          gsap.fromTo(
            headerNav,
            { marginLeft: "0%" },
            {
              marginLeft: "20%",
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom 40%",
                scrub: 1,
              },
            }
          );
        }
      });

      // Hero image parallax zoom
      const heroImg = heroSection.querySelector("img");
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { scale: 1 },
          {
            scale: 1.1,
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

    // Scroll-to-bottom link fade-in
    const scrollDownLink = document.querySelector(".scrollToBottom-link");
    if (scrollDownLink) {
      gsap.fromTo(
        scrollDownLink,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );
      scrollDownLink.addEventListener("click", (e) => {
        const target = scrollDownLink.getAttribute("href");
        if (target && target.startsWith("#")) {
          e.preventDefault();
          gsap.to(window, { duration: 1, scrollTo: target, ease: "power2.inOut" });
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
          { scale: 1 },
          {
            scale: 1.2,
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

    // Subpage H1 scale & intro reveal (>= 992px)
    const pageHeadingSpan = document.querySelector(".page-headding span");
    const introGridContent = document.querySelector(".intro-grid-content");
    if (pageHeadingSpan) {
      mm.add("(min-width: 992px)", () => {
        gsap.fromTo(
          pageHeadingSpan,
          { scale: 2.0 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".page-intro-section",
              start: "top 70%",
              end: "top 15%",
              scrub: 1,
            },
          }
        );
        if (introGridContent) {
          gsap.fromTo(
            introGridContent,
            { y: 120, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".page-intro-section",
                start: "top 75%",
                end: "top 25%",
                scrub: 1,
              },
            }
          );
        }
      });
    }

    // Image wipe reveals (.image)
    document.querySelectorAll(".image").forEach((container) => {
      const img = container.querySelector("img");
      if (!img) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 98%",
          toggleActions: "play none none none",
        },
      });
      tl.fromTo(
        container,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.65, ease: "power2.out" },
        0
      ).fromTo(
        img,
        { scale: 1.08 },
        { scale: 1, duration: 0.7, ease: "power2.out" },
        0
      );
    });

    // Text reveal-up (.reveal-up)
    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Rooms Showcase: Pin left column + color morph + active nav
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

      mm.add("(max-width: 991px)", () => {
        ScrollTrigger.create({
          trigger: ".rooms-grid",
          start: "top top",
          end: "bottom bottom",
          onEnter: () => roomsContentBlock.classList.add("active"),
          onLeave: () => roomsContentBlock.classList.remove("active"),
          onEnterBack: () => roomsContentBlock.classList.add("active"),
          onLeaveBack: () => roomsContentBlock.classList.remove("active"),
        });
      });

      const roomColors = ["#6e7759", "#5f6c86", "#ad728e", "#6f6255"];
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
          duration: 1.5,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      // Smooth anchor click for room list
      roomNavItems.forEach((li) => {
        const anchor = li.querySelector("a");
        if (!anchor) return;
        anchor.addEventListener("click", (e) => {
          const href = anchor.getAttribute("href");
          if (href && href.startsWith("#")) {
            e.preventDefault();
            gsap.to(window, { duration: 1, scrollTo: { y: href, offsetY: 60 }, ease: "power2.inOut" });
          }
        });
      });
    }

    // Apartment image pin & scale
    const apartmentImg = document.querySelector(".apartment-img");
    if (apartmentImg) {
      const innerImg = apartmentImg.querySelector("img");
      if (innerImg) {
        gsap.fromTo(
          innerImg,
          { scale: 1 },
          {
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
              trigger: apartmentImg,
              start: "top 80%",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }

    // Experiences Zoom section (0.8 -> 1)
    const zoomSection = document.querySelector(".image-zoom-section");
    if (zoomSection) {
      const zoomImg = zoomSection.querySelector("img");
      if (zoomImg) {
        gsap.fromTo(
          zoomImg,
          { scale: 0.8 },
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

    // Booking Section Expanding Circle
    const bookingSection = document.querySelector(".booking-section");
    const bookingBg = document.querySelector(".booking-section-bg");
    if (bookingSection && bookingBg) {
      gsap.fromTo(
        bookingBg,
        { scale: 0.15 },
        {
          scale: 2.2,
          ease: "none",
          scrollTrigger: {
            trigger: bookingSection,
            start: "top bottom",
            end: "bottom 60%",
            scrub: 1,
          },
        }
      );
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
