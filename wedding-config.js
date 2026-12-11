/**
 * Central Wedding Configuration
 * -----------------------------
 * Edit the details below to customize all names, parents, dates, venues,
 * schedule items, gallery photos, and RSVP submission handling across the website.
 */
window.WEDDING_CONFIG = {
  couple: {
    partnerOne: "Arun",
    partnerTwo: "Dhanya",
    partnerOneFullName: "Arun Joseph",
    partnerTwoFullName: "Dhanya Joseph",
    partnerOneParentsLabel: "Son of",
    partnerOneParents: "K. J. Joseph (Late) & Jessy Joseph",
    partnerTwoParentsLabel: "Daughter of",
    partnerTwoParents: "K. C. Joseph & Philomina",
    monogram: "A & D",
    shortTitle: "Arun & Dhanya",
    togetherLine: "Together with our families",
    heroSubtitle: "We joyfully invite you to celebrate our marriage",
    envelopeEyebrow: "Two Hearts, One Forever",
    envelopeLede:
      "A beautiful journey begins with love, laughter, and a lifetime of togetherness.",
    coupleEyebrow: "The Couple",
    coupleHeading: "Two Souls, One Journey",
    partnerOneImage: {
      src: "groom-arun.jpg",
      alt: "Portrait of Arun Joseph"
    },
    partnerTwoImage: {
      src: "bride-dhanya.jpg",
      alt: "Portrait of Dhanya Joseph"
    },
    heroImage: {
      src: "couple-hero-portrait.jpg",
      alt: "Arun and Dhanya smiling together"
    },
    coupleImage: {
      src: "couple-hero-portrait.jpg",
      alt: "Arun and Dhanya smiling together"
    }
  },

  wedding: {
    // ISO 8601 timestamp with timezone offset for accurate live countdown
    dateISO: "2027-01-02T10:30:00+05:30",
    displayDate: "Saturday, January 2, 2027",
    shortDate: "January 2, 2027",
    displayTime: "10:30 AM",
    city: "Manjuvayal, Kerala",
    locationSummary: "St. John the Baptist Church · Manjuvayal",
    rsvpDeadline: "December 24, 2026",
    // Optional: set your hosted URL (e.g. "https://arun-dhanya.vercel.app") to override the current browser link when sharing
    shareUrl: ""
  },

  welcome: {
    eyebrow: "With Love & Blessings",
    heading: "Bound by Love, Blessed by Family, Remembered Forever",
    message:
      "With the cherished benediction of our families, we invite you to witness our vows amid autumn’s russet splendor, candlelight’s gentle radiance, and the cherished company of those dearest to our hearts."
  },

  events: [
    {
      id: "ceremony",
      iconType: "matrimony",
      label: "Holy Matrimony",
      title: "HOLY MATRIMONY",
      date: "Saturday, January 2, 2027",
      time: "10:30 AM",
      venue: "St. John the Baptist Church, Manjuvayal",
      directionsUrl: "https://www.google.com/maps/place/St.+John+the+Baptist+Church,+Manjuvayal/@11.4385424,76.0360397,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba66b9fdafb8725:0x4b38d82cc9b73c48!8m2!3d11.4385424!4d76.0386146!16s%2Fg%2F11g9jglv7c?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
      calendarTitle: "Holy Matrimony — Arun & Dhanya",
      calendarStart: "20270102T103000",
      calendarEnd: "20270102T120000"
    },
    {
      id: "reception",
      iconType: "reception",
      label: "Wedding Reception",
      title: "WEDDING RECEPTION",
      date: "Saturday, January 2, 2027",
      time: "12:00 PM",
      venue: "St. John the Baptist Church, Parish Hall, Manjuvayal",
      directionsUrl: "https://www.google.com/maps/place/St.+John+the+Baptist+Church,+Manjuvayal/@11.4385424,76.0360397,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba66b9fdafb8725:0x4b38d82cc9b73c48!8m2!3d11.4385424!4d76.0386146!16s%2Fg%2F11g9jglv7c?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
      calendarTitle: "Wedding Reception — Arun & Dhanya",
      calendarStart: "20270102T120000",
      calendarEnd: "20270102T153000"
    }
  ],

  gallery: [
    {
      src: "memory-3.jpg",
      alt: "Arun and Dhanya standing side by side sharing a joyful smile",
      caption: "Two Hearts, One Smile",
      position: "center 14%"
    },
    {
      src: "memory-6.jpg",
      alt: "Pencil sketch portrait of Arun and Dhanya smiling together against scenic hills",
      caption: "Sketched in Love",
      position: "center 22%"
    },
    {
      src: "memory-1.jpg",
      alt: "Arun and Dhanya smiling together holding wedding bouquets",
      caption: "Blooms of Our Beginning",
      position: "center 10%"
    },
    {
      src: "memory-2.jpg",
      alt: "Arun and Dhanya smiling upward together in a soft winter illustration",
      caption: "Looking Forward Together",
      position: "center 58%"
    }
  ],

  rsvp: {
    // To connect a real form backend (Formspree, Web3Forms, Basin, Netlify, or your own API):
    // 1. Set `endpoint` to your form submission URL (e.g. "https://formspree.io/f/yourFormId").
    // 2. Optionally add `extraFields` (e.g. { access_key: "YOUR_WEB3FORMS_KEY" }).
    // When `endpoint` is empty (""), the form runs in front-end demo mode and stores
    // the guest's submission in localStorage for previewing.
    endpoint: "",
    method: "POST",
    extraFields: {},
    maxGuests: 5
  },

  closing: {
    heading: "With Love & Gratitude",
    message:
      "Your presence, prayers, and warmth mean more to us than any gift. Thank you for traveling near and far to celebrate the beginning of our forever."
  },

  audio: {
    src: "wedding-song.mp3",
    volume: 0.72,
    loop: true
  }
};
