/**
 * Wedding Invitation Interactive Script
 * Handles config hydration, wax-seal envelope entry, confetti burst,
 * URL guest personalization (?to=Name), navigation, scroll reveals,
 * live countdown, calendar export, gallery lightbox, and RSVP submission.
 */
(function () {
  "use strict";

  const config = window.WEDDING_CONFIG || {};

  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  function scrollInstantToTop() {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.location.hash) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch {
        // Ignore history restrictions
      }
    }
    scrollInstantToTop();
    hydrateFromConfig(config);
    initGuestPersonalization();
    const audioController = initWeddingAudio(config);
    const introController = initEnvelopeIntro(audioController);
    initHeroDateReveal();
    initRevealAnimations();
    initScrollProgress();
    initCountdown(config);
    initCalendarButtons(config);
    initGalleryLightbox(config);
    initRsvpForm(config);
    initFooterActions(config, introController, audioController);
  });

  window.addEventListener("load", scrollInstantToTop);

  /* ------------------------------------------------------------------------
     1. Hydrate Page Content from WEDDING_CONFIG
     ------------------------------------------------------------------------ */
  function hydrateFromConfig(cfg) {
    if (!cfg || !cfg.couple || !cfg.wedding) return;

    const firstWord = (name) => (name || "").trim().split(/\s+/)[0] || "";

    const fieldMap = {
      monogram: cfg.couple.monogram,
      shortTitle: cfg.couple.shortTitle,
      partnerOne: cfg.couple.partnerOne,
      partnerTwo: cfg.couple.partnerTwo,
      partnerOneFullName: cfg.couple.partnerOneFullName || cfg.couple.partnerOne,
      partnerTwoFullName: cfg.couple.partnerTwoFullName || cfg.couple.partnerTwo,
      partnerOneFirst: firstWord(cfg.couple.partnerOne),
      partnerTwoFirst: firstWord(cfg.couple.partnerTwo),
      partnerOneParentsLabel: cfg.couple.partnerOneParentsLabel,
      partnerOneParents: cfg.couple.partnerOneParents,
      partnerTwoParentsLabel: cfg.couple.partnerTwoParentsLabel,
      partnerTwoParents: cfg.couple.partnerTwoParents,
      togetherLine: cfg.couple.togetherLine,
      heroSubtitle: cfg.couple.heroSubtitle,
      envelopeEyebrow: cfg.couple.envelopeEyebrow,
      envelopeLede: cfg.couple.envelopeLede,
      coupleEyebrow: cfg.couple.coupleEyebrow,
      coupleHeading: cfg.couple.coupleHeading,
      storyTitle: cfg.couple.storyTitle,
      storyLead: cfg.couple.storyLead,
      displayDate: cfg.wedding.displayDate,
      shortDate: cfg.wedding.shortDate,
      displayTime: cfg.wedding.displayTime,
      city: cfg.wedding.city,
      locationSummary: cfg.wedding.locationSummary,
      rsvpDeadline: cfg.wedding.rsvpDeadline,
      welcomeEyebrow: cfg.welcome && cfg.welcome.eyebrow,
      welcomeHeading: cfg.welcome && cfg.welcome.heading,
      welcomeMessage: cfg.welcome && cfg.welcome.message,
      closingHeading: cfg.closing && cfg.closing.heading,
      closingMessage: cfg.closing && cfg.closing.message
    };

    document.querySelectorAll("[data-field]").forEach((el) => {
      const key = el.getAttribute("data-field");
      if (key && fieldMap[key]) {
        el.textContent = fieldMap[key];
      }
    });

    if (cfg.couple.partnerOne && cfg.couple.partnerTwo && cfg.wedding.shortDate) {
      document.title = `${cfg.couple.partnerOne} & ${cfg.couple.partnerTwo} — Wedding Invitation | ${cfg.wedding.shortDate}`;
    }

    const heroCoupleImg = document.getElementById("hero-couple-image");
    const heroImageCfg = cfg.couple.heroImage || cfg.couple.coupleImage;
    if (heroCoupleImg && heroImageCfg) {
      heroCoupleImg.src = heroImageCfg.src;
      heroCoupleImg.alt = heroImageCfg.alt;
    }

    const partnerOneImg = document.getElementById("partner-one-image");
    if (partnerOneImg && cfg.couple.partnerOneImage) {
      partnerOneImg.src = cfg.couple.partnerOneImage.src;
      partnerOneImg.alt = cfg.couple.partnerOneImage.alt;
    }

    const partnerTwoImg = document.getElementById("partner-two-image");
    if (partnerTwoImg && cfg.couple.partnerTwoImage) {
      partnerTwoImg.src = cfg.couple.partnerTwoImage.src;
      partnerTwoImg.alt = cfg.couple.partnerTwoImage.alt;
    }

    hydrateEvents(cfg.events);
    hydrateGallery(cfg.gallery);
  }

  function createEventSvg(iconType) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.35");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    const paths =
      iconType === "reception"
        ? [
            "M10.5 7L12.5 14.5C13 16.3 11.8 18 10 18.4C8.2 18.8 6.5 17.5 6.3 15.7L6 7H10.5Z",
            "M9.6 18.4L10.8 25.5",
            "M8 26H13.5",
            "M21.5 7L26 7L25.7 15.7C25.5 17.5 23.8 18.8 22 18.4C20.2 18 19 16.3 19.5 14.5L21.5 7Z",
            "M22.4 18.4L21.2 25.5",
            "M18.5 26H24",
            "M16 4V6.2",
            "M13.5 5L14.5 6.5",
            "M18.5 5L17.5 6.5"
          ]
        : [
            "M16 3V8",
            "M13.5 5.5H18.5",
            "M10 14L16 8L22 14",
            "M8 14V27H24V14",
            "M13.5 27V21.5C13.5 20.12 14.62 19 16 19C17.38 19 18.5 20.12 18.5 21.5V27",
            "M5 27H27"
          ];

    paths.forEach((d) => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function createPinSvg() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "event-pin-icon");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(ns, "path");
    p.setAttribute(
      "d",
      "M8 1.5C5.1 1.5 2.75 3.85 2.75 6.75C2.75 10.65 8 14.75 8 14.75C8 14.75 13.25 10.65 13.25 6.75C13.25 3.85 10.9 1.5 8 1.5ZM8 8.75C6.9 8.75 6 7.85 6 6.75C6 5.65 6.9 4.75 8 4.75C9.1 4.75 10 5.65 10 6.75C10 7.85 9.1 8.75 8 8.75Z"
    );
    svg.appendChild(p);
    return svg;
  }

  function hydrateEvents(events) {
    const grid = document.getElementById("events-grid");
    if (!grid || !Array.isArray(events) || events.length === 0) return;

    const cards = events.map((ev) => {
      const article = document.createElement("article");
      article.className = "event-card reveal";

      const iconWrap = document.createElement("div");
      iconWrap.className = "event-icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(createEventSvg(ev.iconType || ev.id));

      const title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = ev.title || "";

      const dateTime = document.createElement("p");
      dateTime.className = "event-datetime";
      dateTime.textContent = [ev.date, ev.time].filter(Boolean).join(" | ");

      const venue = document.createElement("p");
      venue.className = "event-venue";
      venue.textContent = ev.venue || "";

      article.append(iconWrap, title, dateTime, venue);

      if (ev.directionsUrl) {
        const actions = document.createElement("div");
        actions.className = "event-actions";

        const dirLink = document.createElement("a");
        dirLink.className = "event-directions-btn";
        dirLink.href = ev.directionsUrl;
        dirLink.target = "_blank";
        dirLink.rel = "noopener noreferrer";

        const label = document.createElement("span");
        label.textContent = "Get Directions";

        dirLink.append(createPinSvg(), label);
        actions.appendChild(dirLink);
        article.appendChild(actions);
      }

      return article;
    });

    grid.replaceChildren(...cards);
  }

  function hydrateGallery(gallery) {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !Array.isArray(gallery) || gallery.length === 0) return;

    const figures = gallery.slice(0, 6).map((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-item reveal";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-trigger";
      btn.setAttribute("data-gallery-index", String(index));
      btn.setAttribute("aria-label", `Open larger view: ${photo.caption || photo.alt || `Photo ${index + 1}`}`);

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || "";
      img.loading = "lazy";
      if (photo.position) {
        img.style.objectPosition = photo.position;
      }

      btn.appendChild(img);
      figure.appendChild(btn);
      return figure;
    });

    grid.replaceChildren(...figures);
  }

  /* ------------------------------------------------------------------------
     2. URL Guest Personalization (?to=Name)
     ------------------------------------------------------------------------ */
  function initGuestPersonalization() {
    const params = new URLSearchParams(window.location.search);
    const guestParam = (params.get("to") || "").trim();
    if (!guestParam) return;

    const nameEl = document.getElementById("hero-guest-name");
    if (nameEl) {
      nameEl.textContent = guestParam;
    }

    const rsvpNameInput = document.getElementById("rsvp-name");
    if (rsvpNameInput && !rsvpNameInput.value && guestParam.toLowerCase() !== "guest") {
      rsvpNameInput.value = guestParam;
    }
  }

  /* ------------------------------------------------------------------------
     3. Wedding Music Controller (Starts Smoothly After Envelope Reveal)
     ------------------------------------------------------------------------ */
  function initWeddingAudio(cfg) {
    const audioEl = document.getElementById("wedding-audio");
    const toggleBtn = document.getElementById("sound-toggle");
    const labelEl = document.getElementById("sound-toggle-label");
    if (!audioEl) {
      return { unlock: () => {}, start: () => {} };
    }

    const audioCfg = cfg.audio || {};
    if (audioCfg.src) {
      const sourceEl = audioEl.querySelector("source");
      if (sourceEl) {
        if (sourceEl.getAttribute("src") !== audioCfg.src) {
          sourceEl.setAttribute("src", audioCfg.src);
          audioEl.load();
        }
      } else {
        audioEl.src = audioCfg.src;
      }
    }
    audioEl.loop = audioCfg.loop !== false;

    const targetVolume =
      typeof audioCfg.volume === "number" ? Math.max(0, Math.min(1, audioCfg.volume)) : 0.72;
    let isUnlocked = false;
    let fadeTimer = null;

    function syncButton(playing) {
      if (!toggleBtn) return;
      toggleBtn.hidden = false;
      toggleBtn.classList.toggle("is-playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(playing));
      if (labelEl) labelEl.textContent = playing ? "Sound On" : "Sound Off";
    }

    function fadeVolumeTo(goal, durationMs = 1400) {
      if (fadeTimer) window.clearInterval(fadeTimer);
      const startVol = audioEl.volume;
      const steps = 28;
      const stepMs = durationMs / steps;
      let count = 0;
      fadeTimer = window.setInterval(() => {
        count += 1;
        const t = Math.min(1, count / steps);
        audioEl.volume = Math.max(0, Math.min(1, startVol + (goal - startVol) * t));
        if (count >= steps) {
          window.clearInterval(fadeTimer);
          fadeTimer = null;
        }
      }, stepMs);
    }

    // Prime playback inside the user's tap/skip gesture so delayed start never gets blocked
    function unlock() {
      if (isUnlocked) return;
      isUnlocked = true;
      audioEl.muted = true;
      audioEl.volume = 0;
      const p = audioEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          audioEl.pause();
          audioEl.currentTime = 0;
          audioEl.muted = false;
        }).catch(() => {
          audioEl.muted = false;
        });
      } else {
        audioEl.muted = false;
      }
    }

    function start() {
      audioEl.muted = false;
      audioEl.volume = 0;
      const p = audioEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          fadeVolumeTo(targetVolume, 1400);
          syncButton(true);
        }).catch(() => {
          syncButton(false);
        });
      } else {
        fadeVolumeTo(targetVolume, 1400);
        syncButton(true);
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        if (audioEl.paused) {
          audioEl.muted = false;
          audioEl.volume = targetVolume;
          audioEl.play().then(() => syncButton(true)).catch(() => syncButton(false));
        } else {
          if (fadeTimer) {
            window.clearInterval(fadeTimer);
            fadeTimer = null;
          }
          audioEl.pause();
          syncButton(false);
        }
      });
    }

    function reset() {
      if (fadeTimer) {
        window.clearInterval(fadeTimer);
        fadeTimer = null;
      }
      audioEl.pause();
      audioEl.currentTime = 0;
      if (toggleBtn) toggleBtn.hidden = true;
    }

    return { unlock, start, reset };
  }

  /* ------------------------------------------------------------------------
     4. Interactive Wax-Seal Envelope Entry & Peeling Ribbon
     ------------------------------------------------------------------------ */
  function initEnvelopeIntro(audioController) {
    const overlay = document.getElementById("envelope-entry");
    const envelopeWrap = document.getElementById("envelope-wrap");
    const openBtn = document.getElementById("open-envelope-btn");
    const skipBtn = document.getElementById("skip-envelope-btn");

    if (!overlay || !envelopeWrap || !openBtn) {
      document.body.classList.remove("envelope-locked");
      document.body.classList.add("hero-ready");
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hasStarted = false;
    let isExiting = false;
    const timers = [];

    function scheduleTimer(fn, delay) {
      const id = window.setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function clearAllTimers() {
      while (timers.length) {
        window.clearTimeout(timers.pop());
      }
    }

    function completeTransition() {
      if (isExiting) return;
      isExiting = true;
      clearAllTimers();

      if (prefersReducedMotion) {
        overlay.classList.add("is-closing");
        document.body.classList.remove("envelope-locked");
        scrollInstantToTop();
        document.body.classList.add("hero-ready");
        if (audioController) audioController.start();
        window.setTimeout(() => {
          overlay.hidden = true;
        }, 250);
        return;
      }

      // Stage 3: Text floats up & fades, warm gold glow blooms, smooth light fade-in
      overlay.classList.add("is-exiting");

      // Stage 4: Warm goldish-white fade bridge -> enter hero page & start song
      scheduleTimer(() => {
        overlay.classList.add("is-flashing");
      }, 420);

      scheduleTimer(() => {
        overlay.classList.add("is-closing");
        document.body.classList.remove("envelope-locked");
        scrollInstantToTop();
        document.body.classList.add("hero-ready");
        if (audioController) audioController.start();
      }, 950);

      scheduleTimer(() => {
        overlay.hidden = true;
      }, 1750);
    }

    function openEnvelope() {
      if (hasStarted) return;
      hasStarted = true;
      if (audioController) audioController.unlock();

      if (prefersReducedMotion) {
        completeTransition();
        return;
      }

      // Stage 2: Satin ribbon peels outward, slow 3D flap & cosine-locked wax seal
      envelopeWrap.classList.add("is-opening");

      // Lift names & header immediately so they arrive at their upper position BEFORE the flap finishes opening
      overlay.classList.add("is-lifting");

      // Reveal subtle Skip pill 1.2s after opening starts (matches reference)
      if (skipBtn) {
        scheduleTimer(() => {
          skipBtn.classList.add("is-visible");
        }, 1200);
      }

      // Place opened flap behind rising invitation card once flap is resting open
      scheduleTimer(() => {
        envelopeWrap.classList.add("is-card-rising");
      }, 3050);

      // Hold gently on opened envelope + risen invitation card before gentle fade transition
      scheduleTimer(completeTransition, 5450);
    }

    overlay.addEventListener("click", (e) => {
      if (skipBtn && (e.target === skipBtn || skipBtn.contains(e.target))) {
        return;
      }
      openEnvelope();
    });

    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        hasStarted = true;
        if (audioController) audioController.unlock();
        completeTransition();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!overlay.hidden && e.key === "Escape") {
        hasStarted = true;
        if (audioController) audioController.unlock();
        completeTransition();
      }
    });

    function replay() {
      clearAllTimers();
      hasStarted = false;
      isExiting = false;

      envelopeWrap.classList.remove("is-opening", "is-card-rising");
      overlay.classList.remove("is-lifting", "is-exiting", "is-flashing", "is-closing");
      if (skipBtn) skipBtn.classList.remove("is-visible");

      document.body.classList.remove("hero-ready");
      document.body.classList.add("envelope-locked");
      overlay.hidden = false;

      const dateBox = document.getElementById("hero-date-box");
      const revealBtn = document.getElementById("date-reveal-btn");
      const dateContent = document.getElementById("hero-date-content");
      if (dateBox && revealBtn) {
        dateBox.classList.remove("is-revealed");
        revealBtn.hidden = false;
        revealBtn.setAttribute("aria-expanded", "false");
        revealBtn.removeAttribute("aria-hidden");
        if (dateContent) {
          dateContent.setAttribute("aria-hidden", "true");
        }
      }

      scrollInstantToTop();
    }

    return { replay };
  }

  /* ------------------------------------------------------------------------
     4b. Interactive Bottle-Green & Gold Veil Date Reveal
     ------------------------------------------------------------------------ */
  function initHeroDateReveal() {
    const dateBox = document.getElementById("hero-date-box");
    const revealBtn = document.getElementById("date-reveal-btn");
    const dateContent = document.getElementById("hero-date-content");
    if (!dateBox || !revealBtn) return;

    const revealDate = () => {
      if (dateBox.classList.contains("is-revealed")) return;
      dateBox.classList.add("is-revealed");
      revealBtn.setAttribute("aria-expanded", "true");
      if (dateContent) {
        dateContent.setAttribute("aria-hidden", "false");
      }

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => {
        revealBtn.hidden = true;
        revealBtn.setAttribute("aria-hidden", "true");
      }, prefersReducedMotion ? 20 : 1120);
    };

    revealBtn.addEventListener("click", revealDate);
  }

  /* ------------------------------------------------------------------------
     5. Restrained Reveal-on-Scroll Animations
     ------------------------------------------------------------------------ */
  function initRevealAnimations() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (items.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     5b. Top Champagne-Gold Reading Progress Hairline
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;

    let ticking = false;
    function updateProgress() {
      ticking = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }

  /* ------------------------------------------------------------------------
     7. Live Wedding Countdown
     ------------------------------------------------------------------------ */
  function initCountdown(cfg) {
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    const statusEl = document.getElementById("countdown-status");
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetTime = Date.parse((cfg.wedding && cfg.wedding.dateISO) || "2027-01-02T10:30:00+05:30");
    if (Number.isNaN(targetTime)) return;

    const pad2 = (n) => String(Math.max(0, n)).padStart(2, "0");

    function setUnit(el, value, animateTick) {
      if (el.textContent === value) return;
      el.textContent = value;
      if (!animateTick || prefersReducedMotion) return;
      el.classList.remove("is-ticking");
      void el.offsetWidth;
      el.classList.add("is-ticking");
    }

    let initialized = false;

    function updateTimer() {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        daysEl.textContent = "0";
        hoursEl.textContent = "00";
        minsEl.textContent = "00";
        secsEl.textContent = "00";
        if (statusEl) {
          statusEl.textContent = "The Celebration Has Begun · Happily Ever After";
        }
        return false;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setUnit(daysEl, String(days), initialized);
      setUnit(hoursEl, pad2(hours), initialized);
      setUnit(minsEl, pad2(minutes), initialized);
      setUnit(secsEl, pad2(seconds), initialized);
      initialized = true;
      return true;
    }

    if (updateTimer()) {
      const intervalId = window.setInterval(() => {
        if (!updateTimer()) {
          window.clearInterval(intervalId);
        }
      }, 1000);
    }
  }

  /* ------------------------------------------------------------------------
     8. Direct Google Calendar Links
     ------------------------------------------------------------------------ */
  function initCalendarButtons(cfg) {
    const links = document.querySelectorAll("[data-calendar-index]");
    if (links.length === 0) return;

    links.forEach((el) => {
      const index = Number(el.getAttribute("data-calendar-index"));
      const ev = Array.isArray(cfg.events) ? cfg.events[index] : null;
      if (!ev) return;

      const params = new URLSearchParams({
        action: "TEMPLATE",
        text: ev.calendarTitle || ev.title || "Wedding Celebration — Arun & Dhanya",
        dates: `${ev.calendarStart || "20270102T103000"}/${ev.calendarEnd || "20270102T120000"}`,
        ctz: "Asia/Kolkata",
        location: [ev.venue, ev.address].filter(Boolean).join(", "),
        details:
          ev.note ||
          "Together with our families, we joyfully invite you to celebrate the marriage of Arun & Dhanya."
      });

      const gcalUrl = `https://calendar.google.com/calendar/render?${params.toString()}`;
      if (el.tagName === "A") {
        el.setAttribute("href", gcalUrl);
      } else {
        el.addEventListener("click", () => {
          window.open(gcalUrl, "_blank", "noopener,noreferrer");
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     8b. Footer Share Invitation & Replay Animation Actions
     ------------------------------------------------------------------------ */
  function initFooterActions(cfg, introController, audioController) {
    const shareBtn = document.getElementById("share-invitation-btn");
    const replayBtn = document.getElementById("replay-animation-btn");

    if (shareBtn) {
      const partnerOne = (cfg.couple && cfg.couple.partnerOne) || "Arun";
      const partnerTwo = (cfg.couple && cfg.couple.partnerTwo) || "Dhanya";
      const displayDate = (cfg.wedding && cfg.wedding.displayDate) || "Saturday, January 2, 2027";
      const displayTime = (cfg.wedding && cfg.wedding.displayTime) || "10:30 AM";
      const location = (cfg.wedding && cfg.wedding.locationSummary) || "St. John the Baptist Church · Manjuvayal";
      const configuredUrl = cfg.wedding && typeof cfg.wedding.shareUrl === "string"
        ? cfg.wedding.shareUrl.trim()
        : "";
      const shareLink = configuredUrl || window.location.href.split("#")[0];

      const message =
        `Together with our families, we (${partnerOne} & ${partnerTwo}) joyfully invite you to celebrate our wedding on ${displayDate} at ${displayTime}.\n` +
        `Venue: ${location}\n\n` +
        `View Invitation: ${shareLink}`;

      shareBtn.setAttribute("href", `https://wa.me/?text=${encodeURIComponent(message)}`);
    }

    if (replayBtn && introController && typeof introController.replay === "function") {
      replayBtn.addEventListener("click", () => {
        if (audioController && typeof audioController.reset === "function") {
          audioController.reset();
        }
        introController.replay();
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Accessible Gallery Lightbox
     ------------------------------------------------------------------------ */
  function initGalleryLightbox(cfg) {
    const grid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("gallery-lightbox");
    const backdrop = document.getElementById("lightbox-backdrop");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const imgEl = document.getElementById("lightbox-image");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");

    if (!grid || !lightbox || !imgEl || !captionEl || !counterEl) return;

    const photos =
      Array.isArray(cfg.gallery) && cfg.gallery.length > 0
        ? cfg.gallery
        : Array.from(grid.querySelectorAll(".gallery-trigger")).map((btn) => {
          const img = btn.querySelector("img");
          const cap = btn.querySelector(".gallery-caption");
          return {
            src: img ? img.getAttribute("src") : "",
            alt: img ? img.getAttribute("alt") : "",
            caption: cap ? cap.textContent.trim() : ""
          };
        });

    let activeIndex = 0;
    let lastTrigger = null;
    let switchTimer = null;

    function renderPhoto(index, withTransition = false) {
      activeIndex = (index + photos.length) % photos.length;
      const item = photos[activeIndex];
      const applyContent = () => {
        imgEl.src = item.src;
        imgEl.alt = item.alt || item.caption || "Wedding photograph";
        captionEl.textContent = item.caption || "";
        counterEl.textContent = `${activeIndex + 1} / ${photos.length}`;
        imgEl.classList.remove("is-switching");
      };

      if (!withTransition) {
        applyContent();
        return;
      }

      if (switchTimer) window.clearTimeout(switchTimer);
      imgEl.classList.add("is-switching");
      switchTimer = window.setTimeout(applyContent, 160);
    }

    function openLightbox(index, triggerEl) {
      lastTrigger = triggerEl || null;
      renderPhoto(index, false);
      lightbox.hidden = false;
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    grid.addEventListener("click", (e) => {
      const trigger = e.target.closest(".gallery-trigger");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-gallery-index") || 0);
      openLightbox(idx, trigger);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (backdrop) backdrop.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => renderPhoto(activeIndex - 1, true));
    if (nextBtn) nextBtn.addEventListener("click", () => renderPhoto(activeIndex + 1, true));

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;

      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        renderPhoto(activeIndex - 1, true);
      } else if (e.key === "ArrowRight") {
        renderPhoto(activeIndex + 1, true);
      } else if (e.key === "Tab") {
        const focusables = [closeBtn, prevBtn, nextBtn].filter(Boolean);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. RSVP Form Validation & Submission (Live Endpoint or Front-End Mode)
     ------------------------------------------------------------------------ */
  function initRsvpForm(cfg) {
    const form = document.getElementById("rsvp-form");
    const successBox = document.getElementById("rsvp-success");
    const successTitle = document.getElementById("rsvp-success-title");
    const successSummary = document.getElementById("rsvp-success-summary");
    const successBlessing = document.getElementById("rsvp-success-blessing");
    const modeNote = document.getElementById("rsvp-mode-note");
    const resetBtn = document.getElementById("rsvp-reset-btn");
    const submitBtn = document.getElementById("rsvp-submit-btn");
    const submitError = document.getElementById("rsvp-submit-error");

    const nameInput = document.getElementById("rsvp-name");
    const nameError = document.getElementById("rsvp-name-error");
    const emailInput = document.getElementById("rsvp-email");
    const emailError = document.getElementById("rsvp-email-error");
    const attendanceSelect = document.getElementById("rsvp-attendance");
    const attendanceError = document.getElementById("rsvp-attendance-error");
    const wishesInput = document.getElementById("rsvp-wishes");
    const blessingsWall = document.getElementById("blessings-wall");
    const blessingsList = document.getElementById("blessings-list");

    if (!form || !successBox || !nameInput || !attendanceSelect) return;

    function renderBlessingsWall() {
      if (!blessingsWall || !blessingsList) return;
      let saved = [];
      try {
        saved = JSON.parse(localStorage.getItem("wedding_rsvp_demo") || "[]");
      } catch {
        saved = [];
      }
      const wishes = Array.isArray(saved)
        ? saved.filter((entry) => entry && typeof entry.wishes === "string" && entry.wishes.trim())
        : [];
      if (wishes.length === 0) {
        blessingsWall.hidden = true;
        return;
      }

      const cards = wishes
        .slice(-6)
        .reverse()
        .map((entry) => {
          const card = document.createElement("article");
          card.className = "blessing-card";

          const quote = document.createElement("p");
          quote.className = "blessing-quote";
          quote.textContent = `“${entry.wishes.trim()}”`;

          const author = document.createElement("p");
          author.className = "blessing-author";
          author.textContent = `— ${entry.name || "A Dear Guest"}`;

          card.append(quote, author);
          return card;
        });

      blessingsList.replaceChildren(...cards);
      blessingsWall.hidden = false;
    }

    renderBlessingsWall();

    function syncSelectPlaceholder() {
      attendanceSelect.classList.toggle("is-placeholder", !attendanceSelect.value);
    }

    attendanceSelect.addEventListener("change", () => {
      syncSelectPlaceholder();
      if (attendanceSelect.getAttribute("aria-invalid") === "true") validateForm();
    });
    syncSelectPlaceholder();

    function setFieldError(input, errorEl, message) {
      if (!input || !errorEl) return;
      if (message) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
        errorEl.hidden = false;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }

    function validateForm() {
      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const attendanceVal = attendanceSelect.value;

      if (nameVal.length < 2) {
        setFieldError(nameInput, nameError, "Please enter your full name (at least 2 characters).");
        valid = false;
      } else {
        setFieldError(nameInput, nameError, "");
      }

      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address or leave it blank.");
        valid = false;
      } else if (emailInput && emailError) {
        setFieldError(emailInput, emailError, "");
      }

      if (!attendanceVal) {
        setFieldError(attendanceSelect, attendanceError, "Please select whether you will attend.");
        valid = false;
      } else {
        setFieldError(attendanceSelect, attendanceError, "");
      }

      return valid;
    }

    nameInput.addEventListener("input", () => {
      if (nameInput.getAttribute("aria-invalid") === "true") validateForm();
    });
    if (emailInput) {
      emailInput.addEventListener("input", () => {
        if (emailInput.getAttribute("aria-invalid") === "true") validateForm();
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitError) submitError.hidden = true;

      if (!validateForm()) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const attendanceVal = attendanceSelect.value;
      const wishesVal = wishesInput ? wishesInput.value.trim() : "";
      const payload = {
        name: nameInput.value.trim(),
        email: emailInput ? emailInput.value.trim() : "",
        attendance: attendanceVal,
        wishes: wishesVal,
        submittedAt: new Date().toISOString(),
        ...((cfg.rsvp && cfg.rsvp.extraFields) || {})
      };

      const endpoint = cfg.rsvp && typeof cfg.rsvp.endpoint === "string"
        ? cfg.rsvp.endpoint.trim()
        : "";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: (cfg.rsvp && cfg.rsvp.method) || "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            throw new Error(`Server responded with status ${response.status}`);
          }
        } else {
          try {
            const existing = JSON.parse(localStorage.getItem("wedding_rsvp_demo") || "[]");
            existing.push(payload);
            localStorage.setItem("wedding_rsvp_demo", JSON.stringify(existing));
          } catch {
            // Ignore storage restrictions in private browsing
          }
        }

        showSuccess(payload, Boolean(endpoint));
      } catch (err) {
        if (submitError) {
          submitError.textContent =
            "We could not deliver your RSVP right now. Please try again in a moment.";
          submitError.hidden = false;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send RSVP";
        }
      }
    });

    function triggerBlessingSparkles() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const existing = successBox.querySelector(".blessing-sparkles");
      if (existing) existing.remove();

      const burst = document.createElement("div");
      burst.className = "blessing-sparkles";
      burst.setAttribute("aria-hidden", "true");

      for (let i = 0; i < 14; i += 1) {
        const spark = document.createElement("span");
        spark.className = "blessing-sparkle";
        const angle = (Math.PI * 2 * i) / 14 + (i % 2 ? 0.12 : -0.1);
        const dist = 42 + (i % 3) * 24;
        spark.style.setProperty("--sx", `${Math.round(Math.cos(angle) * dist)}px`);
        spark.style.setProperty("--sy", `${Math.round(Math.sin(angle) * dist - 18)}px`);
        spark.style.animationDelay = `${(i % 4) * 0.05}s`;
        burst.appendChild(spark);
      }

      successBox.appendChild(burst);
      window.setTimeout(() => {
        burst.remove();
      }, 1700);
    }

    function showSuccess(payload, isLiveBackend) {
      form.hidden = true;
      successBox.hidden = false;
      triggerBlessingSparkles();

      if (successTitle) {
        successTitle.textContent =
          payload.attendance === "attending"
            ? "We Can’t Wait to Celebrate With You"
            : "We Will Miss Having You There";
      }

      if (successSummary) {
        successSummary.textContent =
          payload.attendance === "attending"
            ? `Thank you, ${payload.name}. We have joyfully noted your RSVP for our celebration.`
            : `Thank you for letting us know, ${payload.name}. You will be warmly in our thoughts on our wedding day.`;
      }

      if (successBlessing) {
        if (payload.wishes) {
          successBlessing.textContent = `“${payload.wishes}”`;
          successBlessing.hidden = false;
        } else {
          successBlessing.textContent = "";
          successBlessing.hidden = true;
        }
      }

      renderBlessingsWall();

      if (modeNote) {
        if (!isLiveBackend) {
          modeNote.textContent =
            "Preview mode: no form endpoint is configured yet, so this response was saved only in your browser. To receive real guest RSVPs, set rsvp.endpoint in wedding-config.js.";
          modeNote.hidden = false;
        } else {
          modeNote.hidden = true;
        }
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        syncSelectPlaceholder();
        setFieldError(nameInput, nameError, "");
        if (emailInput && emailError) setFieldError(emailInput, emailError, "");
        setFieldError(attendanceSelect, attendanceError, "");
        successBox.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }
})();
