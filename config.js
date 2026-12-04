// ============================================================
//  EDIT HERE. All links, timings and text live in this file.
//  Each screen has a named block that matches the HTML, JS and CSS.
//  Colors, fonts and spacing are in styles.css (tokens block at the top).
// ============================================================
window.SITE_CONFIG = {

  // Where the final button on the result-card sends people.
  CTA_URL: "https://linkthem.net/?offer_id=3304&aff_id=20355",

  // How long the loading-redirect screen shows (milliseconds) before going to CTA_URL.
  REDIRECT_DELAY_MS: 1300,

  // ===== page-1-open-in-browser =====
  // Text on the first page (index.html), shown inside TikTok.
  "page-1-open-in-browser": {
    title: "Open in Browser",
    lead: "Tap Continue to open the next page in your browser.",
    button: "Continue",
    foot: "Safari · Chrome · Secure"
  },

  // ===== step-1-intro =====
  // Intro screen on page 2 (offer.html) before the quiz starts.
  "step-1-intro": {
    pill: "Quick match · 4 questions",
    title1: "Find today's",
    title2: "game offer",
    lead: "Answer 4 quick questions about how you play, then see today's offer and its terms on the partner's site.",
    startButton: "Start the quiz",
    card: {
      label: "Quick match",
      status: "1 MIN",
      rows: [
        ["Questions", "4 quick taps"],
        ["Then", "See today's offer"]
      ]
    }
  },

  // Shared labels on the quiz card (used by step-2-question-1 through step-5-question-4).
  quiz: {
    stepLabel: "Step {n} of {total}",   // {n} and {total} are filled in automatically
    nextButton: "Next",
    finishButton: "Finish",
    closeLabel: "Close",
    badgePrefix: "★ "                  // shown in front of an option's badge, e.g. "★ CLASSIC"
  },

  // ===== step-2-question-1 =====
  // layout: "grid" = 2x2 tiles, "stack" = full-width radio rows. badge is optional.
  "step-2-question-1": {
    text: "How often do you play mobile games? 🎮",
    sub: "Pick one.",
    layout: "grid",
    options: [
      { icon: "📅", title: "Every day",        sub: "Part of my routine" },
      { icon: "🗓️", title: "A few times a week", sub: "When I can" },
      { icon: "⏱️", title: "Once in a while",  sub: "Now and then" },
      { icon: "🌱", title: "Rarely",           sub: "Just getting started" }
    ]
  },

  // ===== step-3-question-2 =====
  "step-3-question-2": {
    text: "What kinds of games do you like most?",
    sub: "Pick the one you play most.",
    layout: "stack",
    options: [
      { icon: "🧩", title: "Puzzle & casual",       sub: "Relaxed and easy to pick up", badge: "CLASSIC" },
      { icon: "⚡", title: "Action & arcade",       sub: "Fast, quick reflexes",         badge: "FAST-PACED" },
      { icon: "♟️", title: "Strategy & simulation", sub: "Plan, build and think ahead",  badge: "BRAINY" }
    ]
  },

  // ===== step-4-question-3 =====
  "step-4-question-3": {
    text: "How much free time do you have for games?",
    sub: "On a normal day.",
    layout: "stack",
    options: [
      { icon: "⏰", title: "Under 15 minutes",  sub: "Quick sessions" },
      { icon: "🕒", title: "15 to 60 minutes",  sub: "A decent break" },
      { icon: "🛋️", title: "More than an hour", sub: "I like to settle in" }
    ]
  },

  // ===== step-5-question-4 =====
  "step-5-question-4": {
    text: "When do you usually play?",
    sub: "Last one.",
    layout: "stack",
    options: [
      { icon: "🚌", title: "On the go", sub: "Commute or waiting around" },
      { icon: "🌙", title: "Evenings",  sub: "After the day is done" },
      { icon: "☀️", title: "Weekends",  sub: "When I have more time" }
    ]
  },

  // ===== answer-popup =====
  // Shown after each pick (one entry per question; the last one repeats if you add more questions).
  "answer-popup": [
    { title: "Great choice!", sub: "Got it. Saved your answer." },
    { title: "Nice pick!",    sub: "Thanks, that helps." },
    { title: "Got it!",       sub: "Almost done." },
    { title: "Perfect!",      sub: "That's everything we need." }
  ],

  // ===== calculating =====
  "calculating": {
    title: "GETTING YOUR PAGE READY…",
    label: "ALMOST THERE",
    steps: [
      "Checking your answers",
      "Finding today's offer",
      "Getting the partner page ready"
    ]
  },

  // ===== result-card =====
  "result-card": {
    badge: "🔥 You're in",
    kicker: "Matched to your answers",
    title: "Your offer is ready 🎄",
    sub: "Tap below to jump in now. It opens in seconds.",
    picksLabel: "Your picks",
    button: "Unlock my offer now →",
    note: "Opens on the partner's site, where the terms are shown.",
    howLabel: "HOW IT WORKS",
    how: [
      { title: "Tap the button",          text: "Your offer opens right away. No waiting." },
      { title: "Follow the quick steps",  text: "The partner shows exactly what to do to get started." },
      { title: "Earn as you go",          text: "Complete what the offer asks to earn its rewards, on the partner's terms." }
    ],
    legal: "Independent page, not affiliated with any game or app store. Must be 18+. Offer terms and eligibility are set by the partner."
  },

  // ===== loading-redirect =====
  "loading-redirect": {
    text: "Opening the offer…",
    sub: "Hang tight, this only takes a second."
  }
};
