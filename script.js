// Optional: paste a YouTube or YouTube Music link here to stream your song
// directly without downloading an MP3 (e.g. "https://youtu.be/VIDEO_ID").
// Leave blank to use assets/song.mp3 instead.
const YOUTUBE_MUSIC_URL = "https://youtu.be/Llb-dJ9oSVw?si=Vf6JLF6siOL3BQiT";

// Optional: paste your Messenger, WhatsApp, Instagram, or mailto link below
// (e.g. "https://m.me/your.username" or "mailto:you@example.com").
// Leave empty to show only the copyable sweet reply note.
const REPLY_URL = "";

// Optional: set a private passcode (e.g. anniversary date like "0614" or "1225")
// to gently lock the gift behind a secret screen. Leave empty to open directly.
const PASSCODE = "0927";
const PASSCODE_HINT = "A little date only we know (MMDD).";

// Optional: set the date you started talking or got together (YYYY-MM-DD)
// to show a gentle "X days" counter under "Palangga ko". Leave empty to hide.
const SPECIAL_DATE = "";
const SPECIAL_DATE_LABEL = "days grateful for you";

const BOOKMARK_KEY = "little_book_bookmark_v1";

const opening = document.querySelector("#opening");
const giftButton = document.querySelector("#open-gift");
const replayButton = document.querySelector("#replay-gift");
const sparkleField = document.querySelector(".sparkle-field");
const burstLayer = document.querySelector("#burst-layer");
const introSection = document.querySelector("#intro");
const heartField = document.querySelector(".heart-field");
const scrollProgress = document.querySelector("#scroll-progress");

const video = document.querySelector(".her-video");
const videoFallback = document.querySelector("#video-fallback");
const unmuteButton = document.querySelector("#unmute-button");
const soundIcon = unmuteButton.querySelector(".sound-icon");
const soundLabel = unmuteButton.querySelector(".sound-label");

const music = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const toast = document.querySelector("#toast");

const roseItems = [...document.querySelectorAll(".rose-item")];
const gardenProgress = document.querySelector("#garden-progress");

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxCounter = document.querySelector("#lightbox-counter");
const lightboxClose = document.querySelector("#lightbox-close");
const lightboxPrev = document.querySelector("#lightbox-prev");
const lightboxNext = document.querySelector("#lightbox-next");

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const mediaFolder = "her img & vids";
const mediaUrl = (filename) =>
  `${encodeURIComponent(mediaFolder)}/${encodeURIComponent(filename)}`;

// Featured video shown in "Just Look At You":
// Messenger_creation_445DD671-D454-48B8-AF92-DC6461D268B0.mp4
// Remaining 29 photos + 7 videos are interleaved below for "Our Little Moments".
const rawPhotos = [
  "IMG20261223185439.jpg",
  "IMG20261210160450.jpg",
  "IMG20261209152042.jpg",
  "IMG_20261205_092113_487.jpg",
  "1798065150698.jpg",
  "Messenger_creation_22681C7A-2F3B-482E-AC5A-9E2B192CF825.jpeg",
  "Messenger_creation_3B1DE135-BDCC-4144-9D4F-8583FCC48210.jpeg",
  "Messenger_creation_3D2A2AA9-3B4E-4F0E-BB2A-80AE072D9AA8.jpeg",
  "Messenger_creation_56B34F67-5CD4-4B9D-8122-0A4161D8565C.jpeg",
  "Messenger_creation_685FEE41-4360-4D90-A4C7-14599C9E5511.jpeg",
  "Messenger_creation_6C41535A-7E4B-42F1-A800-A017CE099D1A.jpeg",
  "Messenger_creation_6E5F155A-58F2-40B2-B058-DB5355FE2AA7.jpeg",
  "Messenger_creation_6F27AFD6-9CBF-42DA-8BCD-0A9F908170ED.jpeg",
  "Messenger_creation_73C0D718-9B5F-4718-8DB7-5EC74167598E.jpeg",
  "Messenger_creation_785E522A-4626-4DE6-9592-F43251A2C768.jpeg",
  "Messenger_creation_8C7FCDC0-C974-45F5-806C-819BB6307D29.jpeg",
  "Messenger_creation_943A0551-A16E-42E7-8A95-60F351CBB78A.jpeg",
  "Messenger_creation_9619C08F-DDB6-47EC-AE1D-751B68B6D729.jpeg",
  "Messenger_creation_A5907620-84BE-4089-BD64-F1C0C57D8BE1.jpeg",
  "Messenger_creation_A9502386-0AFA-4DC6-B4B2-21F66FDDD95F.png",
  "Messenger_creation_B70C6D97-8C3B-4C99-BE2C-1159A2F74C3B.jpeg",
  "Messenger_creation_B92F9B40-EF47-4815-A3A1-5B1D3C2AC131.jpeg",
  "Messenger_creation_BB5CD196-6D88-42BF-951F-C4792227EE54.jpeg",
  "Messenger_creation_BEAA862D-95B0-4373-BE94-5986E9C1ABC0.jpeg",
  "Messenger_creation_C4D9DF40-1769-4472-8695-64CA78A79AD2.jpeg",
  "Messenger_creation_C81514B8-139A-495D-A031-C67BABB29570.jpeg",
  "Messenger_creation_D4D20A5A-06A2-46D9-B08B-466E0FDA8E3B.jpeg",
  "Messenger_creation_E97E6090-4ADB-43F9-AF7A-E7D4B75394A3.jpeg",
  "Messenger_creation_F44D9741-ECB4-48C7-91BB-510119A48D00.jpeg",
];

const rawVideos = [
  "Messenger_creation_B77B1C69-54CE-4840-B0A5-B02B51502A0D.mp4",
  "Messenger_creation_B83A8739-A33C-4D9C-8560-08BA5CB43016.mp4",
  "Messenger_creation_67D1E72E-7AFC-4B3B-97F9-AB70BD97D396.mp4",
  "Messenger_creation_5BA21B9A-8C72-4620-9529-8AF8FD9EC287.mp4",
  "Messenger_creation_3B851A32-8CF0-4B03-B57D-7284C8AD188C.mp4",
  "Messenger_creation_0AC09BC7-6C0A-4D44-A1DB-C2BC6B61C152.mp4",
  "Messenger_creation_6C7003B8-AB1B-426D-9766-81FCE3C4AF5E.mp4",
];

// Genuine, human notes for all 29 photos (left/right book pages + grid card captions).
const photoNotes = [
  {
    chapter: "page one",
    title: "You don't even try",
    caption: "still my favorite view",
    body: "You probably don't realize how easy you are to love. It's never the big dramatic stuff with you. It's the way you look when you're just being yourself, not trying to impress anyone. I honestly think that's my favorite version of you.",
    signoff: "always, palangga",
  },
  {
    chapter: "your heart",
    title: "You care too much, in the best way",
    caption: "the softest part of me",
    body: "Sometimes you act like things don't bother you, like you can just shrug it off and keep going. But I know you. You feel everything deeply because your heart is actually huge. That's not a weakness. That's honestly one of the best things about your soul.",
    signoff: "I notice, always",
  },
  {
    chapter: "your warmth",
    title: "Being near you feels easy",
    caption: "my safe place",
    body: "You make a room feel calmer just by sitting in it. We don't even have to talk the whole time. Just knowing you're there makes a heavy day feel ten times lighter. Not many people can do that, and I hate that I ever forgot how rare it is.",
    signoff: "so lucky to know you",
  },
  {
    chapter: "who you are",
    title: "Your smile changes my whole mood",
    caption: "instant favorite",
    body: "There's this split second right before you really laugh where your whole face lights up first. It gets me every single time. Even on days when I'm stressed or tired, one real smile from you resets my whole head.",
    signoff: "keep smiling like that",
  },
  {
    chapter: "your soul",
    title: "You stay gentle even when life isn't",
    caption: "so genuinely kind",
    body: "What I love most about your soul is how kind you still choose to be. People aren't always fair, and days can be exhausting, yet you still check on the people you care about. That kind of softness takes real guts.",
    signoff: "proud of you",
  },
  {
    chapter: "little things",
    title: "Your face gives everything away",
    caption: "can't hide a thing",
    body: "You think you're hiding it when you're annoyed, sleepy, or secretly happy. You're not. Every thought shows up right in your eyes and the corners of your mouth. Honestly, I love that about you. Nothing with you feels fake.",
    signoff: "never change that",
  },
  {
    chapter: "your strength",
    title: "You're stronger than you admit",
    caption: "quietly unstoppable",
    body: "You carry a lot without complaining. You fix things, handle your own stuff, and keep moving even when nobody claps for you. I hope you stop and give yourself credit sometimes, because watching how hard you try honestly amazes me.",
    signoff: "you've got this",
  },
  {
    chapter: "our love",
    title: "I love the stubborn side too",
    caption: "yes, even then",
    body: "I'm not going to pretend you're easy all the time, and I wouldn't want you to be. You know what you want, you stand your ground, and when you're mad, oh I definitely know. I still love every bit of it, because it's all genuinely you.",
    signoff: "all of you, always",
  },
  {
    chapter: "how we feel",
    title: "You make people feel seen",
    caption: "everyone feels it",
    body: "You pay attention to tiny details other people skip right past. Someone's favorite snack, a weird change in tone, when a friend goes too quiet. We all love you so much because being around you feels like someone actually cares.",
    signoff: "thank you for caring",
  },
  {
    chapter: "gratitude",
    title: "I'm still shocked it was you",
    caption: "how did I get lucky?",
    body: "Out of everybody I could've crossed paths with, I got to know your laugh, your moods, your stories, and your heart. I don't take that lightly anymore. Getting to love you has been the best part of my days.",
    signoff: "forever grateful",
  },
  {
    chapter: "your energy",
    title: "You're funny without even trying",
    caption: "my favorite comedian",
    body: "Half the time you're just being completely serious, saying whatever popped into your head, and you accidentally make me laugh harder than anyone else can. Your reactions are priceless. Life is honestly just way more fun with you in it.",
    signoff: "never stop yapping",
  },
  {
    chapter: "your heart",
    title: "You love with your whole chest",
    caption: "real, honest love",
    body: "When you care about someone, you don't do it halfway. You show up, you remember, you stay loyal, and you give more than you probably should. Anyone lucky enough to be loved by you is seriously blessed.",
    signoff: "we love you so much",
  },
  {
    chapter: "december",
    title: "Merry Christmas, baby",
    caption: "merry christmas, langga",
    body: "Since today is Christmas, I just wanted to say I hope your day feels warm and peaceful. I hope you eat really good food, laugh a lot, rest without guilt, and feel surrounded by people who love you the way you deserve.",
    signoff: "happy holidays, palangga",
  },
  {
    chapter: "your mind",
    title: "I know you overthink",
    caption: "it's okay to rest",
    body: "Your brain works overtime when something matters to you. You replay conversations and wonder if you did enough. Let me tell you plainly: you are more than enough. You don't have to earn love by being perfect.",
    signoff: "breathe easy today",
  },
  {
    chapter: "your vibe",
    title: "You're soft and fiery at once",
    caption: "best of both worlds",
    body: "You can be the sweetest, clingiest, gentlest person one minute, and then fiercely protective the next. You're not one-dimensional at all. Every layer of your personality makes me want to keep learning you.",
    signoff: "still learning you",
  },
  {
    chapter: "your spirit",
    title: "You keep going anyway",
    caption: "so proud of you",
    body: "Even on days when your motivation is zero and everything feels annoying, you still get up and show up. You've survived every rough day you've ever had, and I hope you never forget how capable you are.",
    signoff: "rooting for you daily",
  },
  {
    chapter: "my wish",
    title: "I wish good things for you",
    caption: "you deserve it all",
    body: "If I could pick anything for you next year, it'd be slow mornings, healthy days, work that doesn't drain your soul, real friends, and zero nights spent crying over people who didn't handle your heart gently.",
    signoff: "always on your team",
  },
  {
    chapter: "your beauty",
    title: "It's way more than a photo",
    caption: "inside and out",
    body: "Yeah, you're obviously gorgeous. Every picture in this book proves that. But honestly, what really ruins me in the best way is your heart behind the face. The kindness, the honesty, the little pauses when you're thinking.",
    signoff: "stunning inside out",
  },
  {
    chapter: "memories",
    title: "I keep replaying the small moments",
    caption: "kept this one close",
    body: "It's funny what sticks in my head. Not huge milestones, mostly just random chats, dumb jokes, tired selfies, and the sound of your voice when you're telling a story. Those little scraps are my favorite things.",
    signoff: "saved in my head",
  },
  {
    chapter: "truth",
    title: "I love the real you, not an idea",
    caption: "messy days included",
    body: "You don't need to be in a good mood for me to love you. Even when you're quiet, overwhelmed, insecure, or just over it, you're still my person. I care about the whole human, not just the pretty highlights.",
    signoff: "never just a highlight",
  },
  {
    chapter: "your comfort",
    title: "Please be kinder to yourself",
    caption: "you deserve softness",
    body: "You give so much patience to everyone else and somehow save almost none for yourself. If you ever talked to a friend the way you sometimes judge yourself, you'd be mad. Give yourself a break, langga. You're doing great.",
    signoff: "be gentle with you",
  },
  {
    chapter: "loyalty",
    title: "You're someone worth choosing",
    caption: "every single time",
    body: "I know I messed up and gave you reasons to doubt me. That's on me, not on you. Nothing about who you are ever lacked anything. You've always been someone worth showing up for properly.",
    signoff: "I'm doing the work",
  },
  {
    chapter: "your laughter",
    title: "Never shrink yourself for anyone",
    caption: "take up your space",
    body: "Don't ever dim your personality just to make someone else comfortable. Be loud when you're excited. Ask for what you need. Care as deeply as you do. The right love will always want more of you, never less.",
    signoff: "love all your sides",
  },
  {
    chapter: "peace",
    title: "I hope your heart feels lighter",
    caption: "praying for your peace",
    body: "Whenever you feel heavy or stuck, I genuinely pray life sends you small comforts. A good song, a cool breeze, warm food, a hug that lasts a little longer. You deserve peace that actually stays.",
    signoff: "sending you warmth",
  },
  {
    chapter: "honesty",
    title: "You're worth the hard conversations",
    caption: "listening properly now",
    body: "Real love isn't pretending mistakes didn't happen. It's sitting down, owning it, listening without getting defensive, and actually changing. You mean enough to me that I'll gladly do that every time.",
    signoff: "no more excuses",
  },
  {
    chapter: "december",
    title: "My favorite part of this year",
    caption: "brightest part of 2026",
    body: "Looking back at everything that happened this year, the moments with you are the ones I'm keeping. You brought so much color, laughter, and honesty into my days. I hope next year treats you even sweeter.",
    signoff: "cheers to your year",
  },
  {
    chapter: "your dreams",
    title: "I believe in everything you want",
    caption: "your biggest fan",
    body: "Whatever you're secretly hoping for, whatever goals scare you a little, I genuinely believe you're going to get there. You have the heart and the grit for it. I'll be cheering loudly from right beside you.",
    signoff: "go get it, baby",
  },
  {
    chapter: "your heart",
    title: "Thank you for being born",
    caption: "so glad you're here",
    body: "I know that sounds cheesy, maybe a little dramatic, whatever. I mean it though. The world is genuinely softer and better with you in it, and my life definitely is. Thank you for existing just as you are.",
    signoff: "mean every word",
  },
  {
    chapter: "last photo",
    title: "We love you more than words",
    caption: "always, no matter what",
    body: "If you ever forget how loved you are on a bad night, come back to this page. You are cherished. You are appreciated. You are deeply loved for your whole soul, not just what you do for others. Don't ever forget that.",
    signoff: "yours, always ♡",
  },
];

const videoNotes = [
  {
    chapter: "film reel 01",
    title: "The way you move through life",
    caption: "could replay this forever",
    body: "Photos are nice, but videos are unfair because they catch the little things a still frame misses. Your tone, your timing, the way you smile right in the middle of doing something. I could watch clips of you all day.",
    signoff: "press play again",
  },
  {
    chapter: "film reel 02",
    title: "Pure you, no filter needed",
    caption: "my favorite clip",
    body: "You have this energy that comes straight through the screen. Even in a few short seconds, I'm instantly reminded of why you're so easy to miss. It's not just how you look, it's how alive you make a moment feel.",
    signoff: "missed this smile",
  },
  {
    chapter: "film reel 03",
    title: "Honestly just glad I got to see this",
    caption: "saved in my favorites",
    body: "If I'm ever having a flat day, clips like this do more than coffee ever could. Watching you just exist and be happy makes me smile like an idiot at my phone every single time.",
    signoff: "favorite distraction",
  },
  {
    chapter: "film reel 04",
    title: "Your personality in motion",
    caption: "so undeniably you",
    body: "Nobody else has your exact little mannerisms. The glances, the expressions, the playful vibe you have when you're comfortable. It's the stuff that makes you completely impossible to replace.",
    signoff: "one of one",
  },
  {
    chapter: "film reel 05",
    title: "A tiny piece of joy",
    caption: "makes my day better",
    body: "This is the kind of memory I hope I'm still grateful for years from now. Simple, unscripted, real. You deserve a thousand more days that feel as light and happy as this clip looks.",
    signoff: "more happy days ahead",
  },
  {
    chapter: "film reel 06",
    title: "Wish I could pause time here",
    caption: "wish I could keep this",
    body: "Sometimes life moves way too fast and we barely notice we're inside a good moment. Thank God for videos, because I get to hold onto you like this whenever I want to remember how lucky I am.",
    signoff: "always grateful",
  },
  {
    chapter: "film reel 07",
    title: "Still my favorite person to watch",
    caption: "forever my fav reel",
    body: "Out of all the pages in this little book, moving ones feel closest to actually sitting with you. I hope you see yourself the way we see you: warm, genuine, funny, gorgeous, and so very loved.",
    signoff: "merry christmas, palangga ko ♡",
  },
];

// Interleave 3 photos then 1 video so the book has a warm rhythm.
const memories = [];
let photoCursor = 0;
let videoCursor = 0;
while (photoCursor < rawPhotos.length || videoCursor < rawVideos.length) {
  for (let i = 0; i < 3 && photoCursor < rawPhotos.length; i += 1) {
    const note = photoNotes[photoCursor];
    memories.push({
      type: "image",
      src: mediaUrl(rawPhotos[photoCursor]),
      alt: `Memory photo ${photoCursor + 1}: ${note.caption}`,
      ...note,
    });
    photoCursor += 1;
  }
  if (videoCursor < rawVideos.length) {
    const note = videoNotes[videoCursor];
    memories.push({
      type: "video",
      src: mediaUrl(rawVideos[videoCursor]),
      alt: `Memory video ${videoCursor + 1}: ${note.caption}`,
      ...note,
    });
    videoCursor += 1;
  }
}

const INITIAL_MEMORIES_COUNT = 12;
const memoriesSection = document.querySelector("#memories");
const memoriesGrid = document.querySelector("#memories-grid");
const memoriesActions = document.querySelector("#memories-actions");
const showMoreButton = document.querySelector("#show-more-memories");
const filterButtons = [...document.querySelectorAll(".filter-pill")];
const layoutToggle = document.querySelector("#layout-toggle");
const layoutToggleLabel = layoutToggle.querySelector(".layout-toggle-label");

// Book view elements
const modeBookBtn = document.querySelector("#mode-book");
const modeGridBtn = document.querySelector("#mode-grid");
const bookStage = document.querySelector("#book-stage");
const gridViewWrap = document.querySelector("#grid-view-wrap");
const bookShell = document.querySelector("#book-shell");
const bookCover = document.querySelector("#book-cover");
const openBookBtn = document.querySelector("#open-book-btn");
const bookOpen = document.querySelector("#book-open");
const bookLeftContent = document.querySelector("#book-left-content");
const bookRightContent = document.querySelector("#book-right-content");
const bookLeftMeta = document.querySelector("#book-left-meta");
const bookRightMeta = document.querySelector("#book-right-meta");
const flipSheet = document.querySelector("#flip-sheet");
const flipFront = document.querySelector("#flip-front");
const flipBack = document.querySelector("#flip-back");
const curlPrevBtn = document.querySelector("#curl-prev");
const curlNextBtn = document.querySelector("#curl-next");
const bookSoundBtn = document.querySelector("#book-sound-btn");
const bookControls = document.querySelector("#book-controls");
const bookQuickActions = document.querySelector("#book-quick-actions");
const bookPrevBtn = document.querySelector("#book-prev");
const bookNextBtn = document.querySelector("#book-next");
const bookPageLabel = document.querySelector("#book-page-label");
const bookSlider = document.querySelector("#book-slider");
const bookCoverBtn = document.querySelector("#book-cover-btn");
const bookEndCta = document.querySelector("#book-end-cta");
const bookBookmarkBtn = document.querySelector("#book-bookmark-btn");
const resumeBookBtn = document.querySelector("#resume-book-btn");
const replyButton = document.querySelector("#reply-button");
const replyDialog = document.querySelector("#reply-dialog");
const replyClose = document.querySelector("#reply-close");
const replyQuote = document.querySelector("#reply-quote");
const replyCopyBtn = document.querySelector("#reply-copy-btn");
const replyDirectLink = document.querySelector("#reply-direct-link");

let currentBookIndex = 0;
let isBookOpen = false;
let isFlipping = false;
let paperSoundEnabled = true;
let audioCtx = null;
let touchStartX = null;
let touchStartY = null;

let activeFilter = "all";
let showAllMemories = false;
const memoryCards = [];

let toastTimer = 0;
let musicWasPlayingBeforeVideo = false;
let musicFadeTimer = 0;
let videoAvailable = true;
let activeLightboxIndex = 0;

function showToast(message, duration = 2600) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add("is-visible"));

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => {
      if (!toast.classList.contains("is-visible")) toast.hidden = true;
    }, 240);
  }, duration);
}

/* ---------------- Memories Gallery & Lightbox ---------------- */
const imageMemories = memories.filter((item) => item.type === "image");

function updateLightbox(index) {
  if (!imageMemories.length) return;
  activeLightboxIndex = (index + imageMemories.length) % imageMemories.length;
  const item = imageMemories[activeLightboxIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt || item.caption || `Memory photo ${activeLightboxIndex + 1}`;
  lightboxCaption.textContent = item.caption || "";
  lightboxCaption.hidden = !item.caption;
  lightboxCounter.textContent = `moment ${activeLightboxIndex + 1} of ${imageMemories.length} ♡`;

  const showNav = imageMemories.length > 1;
  lightboxPrev.hidden = !showNav;
  lightboxNext.hidden = !showNav;
}

function pauseAllMemoryVideos() {
  memoriesGrid.querySelectorAll("video").forEach((vid) => vid.pause());
  bookLeftContent.querySelectorAll("video").forEach((vid) => vid.pause());
}

function openLightbox(imageIndex) {
  pauseAllMemoryVideos();
  updateLightbox(imageIndex);
  if (typeof lightbox.showModal === "function") {
    lightbox.showModal();
  }
}

function renderMemoryFilters() {
  let matching = 0;
  memoryCards.forEach(({ card, type, media }) => {
    const matchesFilter = activeFilter === "all" || type === activeFilter;
    if (!matchesFilter) {
      card.hidden = true;
      if (type === "video") media.pause();
      return;
    }

    matching += 1;
    const withinLimit = activeFilter !== "all" || showAllMemories || matching <= INITIAL_MEMORIES_COUNT;
    card.hidden = !withinLimit;
    if (!withinLimit && type === "video") media.pause();
  });

  if (activeFilter === "all" && matching > INITIAL_MEMORIES_COUNT) {
    memoriesActions.hidden = false;
    showMoreButton.textContent = showAllMemories
      ? "Show fewer moments"
      : `Show all ${matching} moments`;
  } else {
    memoriesActions.hidden = true;
  }
}

// Update filter pill labels with accurate counts.
filterButtons.forEach((btn) => {
  const filter = btn.dataset.filter;
  if (filter === "all") btn.textContent = `All (${memories.length})`;
  if (filter === "image") btn.textContent = `Photos (${rawPhotos.length})`;
  if (filter === "video") btn.textContent = `Videos (${rawVideos.length})`;

  btn.addEventListener("click", () => {
    activeFilter = filter;
    filterButtons.forEach((other) => {
      const isSelected = other === btn;
      other.classList.toggle("is-active", isSelected);
      other.setAttribute("aria-selected", String(isSelected));
    });
    renderMemoryFilters();
  });
});

showMoreButton.addEventListener("click", () => {
  showAllMemories = !showAllMemories;
  renderMemoryFilters();
  if (!showAllMemories) {
    memoriesSection.scrollIntoView({ behavior: motionPreference.matches ? "auto" : "smooth" });
  }
});

layoutToggle.addEventListener("click", () => {
  const isScrapbook = memoriesGrid.classList.toggle("is-scrapbook");
  layoutToggle.setAttribute("aria-pressed", String(isScrapbook));
  layoutToggleLabel.textContent = isScrapbook ? "Scrapbook" : "Clean grid";
});

let photoNumber = 0;
let videoNumber = 0;

memories.forEach((memory, index) => {
  const card = document.createElement("article");
  card.className = "memory-card";
  card.dataset.type = memory.type;

  const tape = document.createElement("span");
  tape.className = "washi-tape memory-tape";
  tape.setAttribute("aria-hidden", "true");
  card.append(tape);

  const mediaWrap = document.createElement("div");
  mediaWrap.className = "memory-media-wrap";

  let media;
  let stampLabel = "";
  let stampGlyph = "♡";

  if (memory.type === "image") {
    photoNumber += 1;
    stampLabel = `no. ${String(photoNumber).padStart(2, "0")}`;
    stampGlyph = "♡";

    const imgIndex = imageMemories.indexOf(memory);
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "memory-trigger";
    trigger.setAttribute("aria-label", `View ${memory.caption || memory.alt || `photo ${index + 1}`}`);

    media = document.createElement("img");
    media.className = "memory-media";
    media.src = memory.src;
    media.alt = memory.alt || memory.caption || `Memory photo ${index + 1}`;
    media.loading = "lazy";
    media.decoding = "async";

    trigger.append(media);
    trigger.addEventListener("click", () => openLightbox(imgIndex));
    mediaWrap.append(trigger);
  } else if (memory.type === "video") {
    videoNumber += 1;
    stampLabel = `reel ${String(videoNumber).padStart(2, "0")}`;
    stampGlyph = "✦";

    const badge = document.createElement("span");
    badge.className = "memory-badge";
    badge.textContent = "▶ Reel";
    card.append(badge);

    media = document.createElement("video");
    media.className = "memory-media";
    media.src = memory.src;
    media.controls = true;
    media.playsInline = true;
    media.preload = "metadata";
    media.setAttribute("aria-label", memory.caption || memory.alt || `Memory video ${index + 1}`);
    if (memory.poster) media.poster = memory.poster;
    media.addEventListener("play", () => {
      memoriesGrid.querySelectorAll("video").forEach((otherVideo) => {
        if (otherVideo !== media) otherVideo.pause();
      });
      if (videoAvailable) video.pause();
      duckMusicForVideo(true);
    });
    media.addEventListener("pause", () => duckMusicForVideo(false));
    media.addEventListener("ended", () => duckMusicForVideo(false));
    mediaWrap.append(media);
  } else {
    throw new TypeError(`Memory ${index + 1} must have type "image" or "video".`);
  }

  card.append(mediaWrap);

  const meta = document.createElement("div");
  meta.className = "memory-meta";

  const label = document.createElement("span");
  label.className = "memory-label";
  label.textContent = memory.caption || stampLabel;

  const heart = document.createElement("span");
  heart.className = "memory-heart";
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = stampGlyph;

  meta.append(label, heart);
  card.append(meta);

  memoriesGrid.append(card);
  memoryCards.push({ card, type: memory.type, media });
});

/* ---------------- Interactive Keepsake Book ---------------- */
function playPaperFlipSound() {
  if (!paperSoundEnabled) return;
  try {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;
    if (!audioCtx) audioCtx = new AudioContextCtor();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

    const duration = 0.24;
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.sin((Math.PI * i) / bufferSize);
      data[i] = (Math.random() * 2 - 1) * env * 0.22;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(3200, audioCtx.currentTime + duration * 0.7);
    filter.Q.value = 1.1;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start();
    noise.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

function buildLeftPageNode(item, interactive = true) {
  const frag = document.createDocumentFragment();
  const polaroid = document.createElement("div");
  polaroid.className = `book-polaroid${item.type === "video" ? " is-video" : ""}`;

  const tape = document.createElement("span");
  tape.className = "washi-tape book-tape";
  tape.setAttribute("aria-hidden", "true");
  polaroid.append(tape);

  if (item.type === "image") {
    const img = document.createElement("img");
    img.className = "book-media";
    img.src = item.src;
    img.alt = item.alt;
    img.decoding = "async";

    if (interactive) {
      const imgIndex = imageMemories.indexOf(item);
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "book-media-trigger";
      trigger.setAttribute("aria-label", `Zoom into ${item.title}`);
      trigger.append(img);
      trigger.addEventListener("click", () => openLightbox(imgIndex));
      polaroid.append(trigger);
    } else {
      polaroid.append(img);
    }
  } else {
    const vid = document.createElement("video");
    vid.className = "book-media";
    vid.src = item.src;
    vid.muted = !interactive;
    vid.playsInline = true;
    vid.preload = "metadata";
    if (interactive) {
      vid.controls = true;
      vid.setAttribute("aria-label", item.alt);
      vid.addEventListener("play", () => {
        memoriesGrid.querySelectorAll("video").forEach((other) => other.pause());
        if (videoAvailable) video.pause();
        duckMusicForVideo(true);
      });
      vid.addEventListener("pause", () => duckMusicForVideo(false));
      vid.addEventListener("ended", () => duckMusicForVideo(false));
    }
    polaroid.append(vid);
  }

  const tag = document.createElement("span");
  tag.className = "book-media-tag";
  tag.textContent = item.caption;
  polaroid.append(tag);

  frag.append(polaroid);

  if (interactive && item.type === "image") {
    const hint = document.createElement("span");
    hint.className = "book-zoom-hint";
    hint.textContent = "Tap photo to view larger";
    frag.append(hint);
  }

  return frag;
}

function buildRightPageNode(item) {
  const letter = document.createElement("div");
  letter.className = "book-letter";

  const chapter = document.createElement("p");
  chapter.className = "letter-chapter";
  chapter.textContent = item.chapter;

  const title = document.createElement("h3");
  title.className = "letter-title";
  title.textContent = item.title;

  const body = document.createElement("p");
  body.className = "letter-body";
  body.textContent = item.body;

  const divider = document.createElement("span");
  divider.className = "letter-divider";
  divider.setAttribute("aria-hidden", "true");
  divider.textContent = "· ♥ ·";

  const signoff = document.createElement("p");
  signoff.className = "letter-signoff";
  signoff.textContent = item.signoff;

  letter.append(chapter, title, body, divider, signoff);
  return letter;
}

function getSavedBookmark() {
  try {
    const raw = window.localStorage.getItem(BOOKMARK_KEY);
    if (raw === null) return null;
    const parsed = Number(raw);
    return Number.isInteger(parsed) && parsed >= 0 && parsed < memories.length ? parsed : null;
  } catch {
    return null;
  }
}

function syncBookmarkUi() {
  const saved = getSavedBookmark();
  const isCurrentSaved = saved !== null && saved === currentBookIndex;
  bookBookmarkBtn.classList.toggle("is-saved", isCurrentSaved);
  bookBookmarkBtn.setAttribute("aria-pressed", String(isCurrentSaved));
  bookBookmarkBtn.textContent = isCurrentSaved ? "🔖 Bookmarked" : "🔖 Bookmark page";

  if (saved !== null) {
    resumeBookBtn.hidden = false;
    resumeBookBtn.textContent = `Resume bookmark (page ${saved + 1})`;
  } else {
    resumeBookBtn.hidden = true;
  }
}

function updateBookFooter(index) {
  const item = memories[index];
  const pageNum = index + 1;
  bookLeftMeta.textContent = item.type === "video" ? "moving memory" : "captured memory";
  bookRightMeta.textContent = `${String(pageNum).padStart(2, "0")} / ${memories.length}`;
  bookPageLabel.textContent = `Page ${pageNum} of ${memories.length}`;
  bookSlider.value = String(index);
  const atStart = index === 0;
  const atEnd = index === memories.length - 1;
  bookPrevBtn.disabled = atStart;
  curlPrevBtn.disabled = atStart;
  bookNextBtn.disabled = atEnd;
  curlNextBtn.disabled = atEnd;
  if (bookEndCta) bookEndCta.hidden = !(isBookOpen && atEnd);
  syncBookmarkUi();
  preloadNeighborPages(index);
}

const preloadedSrcs = new Set();
function preloadNeighborPages(index) {
  [index - 1, index + 1, index + 2].forEach((idx) => {
    const item = memories[idx];
    if (!item || item.type !== "image" || preloadedSrcs.has(item.src)) return;
    preloadedSrcs.add(item.src);
    const img = new Image();
    img.decoding = "async";
    img.src = item.src;
  });
}

function renderBookSpread(index) {
  const item = memories[index];
  if (!item) return;
  bookLeftContent.innerHTML = "";
  bookRightContent.innerHTML = "";
  bookLeftContent.append(buildLeftPageNode(item, true));
  bookRightContent.append(buildRightPageNode(item));
  updateBookFooter(index);
}

function buildFullSinglePage(item) {
  const frag = document.createDocumentFragment();
  const top = document.createElement("div");
  top.className = "page-content";
  top.append(buildLeftPageNode(item, false));

  const bottom = document.createElement("div");
  bottom.className = "page-letter-slot";
  bottom.append(buildRightPageNode(item));

  frag.append(top, bottom);
  return frag;
}

function goToBookPage(targetIndex, animate = true) {
  const clamped = Math.max(0, Math.min(memories.length - 1, targetIndex));
  if (clamped === currentBookIndex && bookLeftContent.children.length > 0) return;
  if (isFlipping) return;

  pauseAllMemoryVideos();
  duckMusicForVideo(false);

  const prevIndex = currentBookIndex;
  const prevItem = memories[prevIndex];
  const nextItem = memories[clamped];
  const direction = clamped > prevIndex ? "next" : "prev";
  const shouldFlip = animate && !motionPreference.matches && bookLeftContent.children.length > 0;

  playPaperFlipSound();

  if (!shouldFlip) {
    currentBookIndex = clamped;
    renderBookSpread(currentBookIndex);
    bookLeftContent.classList.remove("page-fade-in");
    bookRightContent.classList.remove("page-fade-in");
    void bookLeftContent.offsetWidth;
    bookLeftContent.classList.add("page-fade-in");
    bookRightContent.classList.add("page-fade-in");
    return;
  }

  isFlipping = true;
  currentBookIndex = clamped;
  flipFront.innerHTML = "";
  flipBack.innerHTML = "";

  if (direction === "next") {
    // Outgoing page lifts away to the left, revealing the next page right underneath
    flipFront.append(buildFullSinglePage(prevItem));
    renderBookSpread(clamped);
  } else {
    // Incoming previous page swings back down from the left over the current page
    flipFront.append(buildFullSinglePage(nextItem));
    updateBookFooter(clamped);
  }

  flipSheet.classList.remove("is-flipping-next", "is-flipping-prev");
  void flipSheet.offsetWidth;
  flipSheet.classList.add(direction === "next" ? "is-flipping-next" : "is-flipping-prev");

  window.setTimeout(() => {
    renderBookSpread(currentBookIndex);
    flipSheet.classList.remove("is-flipping-next", "is-flipping-prev");
    flipFront.innerHTML = "";
    flipBack.innerHTML = "";
    isFlipping = false;
  }, 570);
}

function openBook() {
  playPaperFlipSound();
  isBookOpen = true;
  renderBookSpread(currentBookIndex);
  bookShell.classList.remove("is-closed");
  bookControls.hidden = false;
  bookQuickActions.hidden = false;
}

function closeBookToCover() {
  pauseAllMemoryVideos();
  duckMusicForVideo(false);
  playPaperFlipSound();
  isBookOpen = false;
  bookShell.classList.add("is-closed");
  bookControls.hidden = true;
  bookQuickActions.hidden = true;
  if (bookEndCta) bookEndCta.hidden = true;
}

if (memories.length > 0) {
  memoriesSection.hidden = false;
  bookSlider.max = String(memories.length - 1);
  renderBookSpread(currentBookIndex);
  renderMemoryFilters();
  syncBookmarkUi();
}

openBookBtn.addEventListener("click", openBook);
resumeBookBtn.addEventListener("click", () => {
  const saved = getSavedBookmark();
  if (saved !== null) currentBookIndex = saved;
  openBook();
});
bookCover.addEventListener("click", (event) => {
  if (
    event.target === openBookBtn ||
    openBookBtn.contains(event.target) ||
    event.target === resumeBookBtn ||
    resumeBookBtn.contains(event.target)
  ) {
    return;
  }
  openBook();
});
bookCoverBtn.addEventListener("click", closeBookToCover);
bookBookmarkBtn.addEventListener("click", () => {
  const saved = getSavedBookmark();
  try {
    if (saved === currentBookIndex) {
      window.localStorage.removeItem(BOOKMARK_KEY);
      showToast("Bookmark removed");
    } else {
      window.localStorage.setItem(BOOKMARK_KEY, String(currentBookIndex));
      showToast(`Bookmarked page ${currentBookIndex + 1} 🔖`);
    }
  } catch {
    showToast("Could not save bookmark in this browser.");
  }
  syncBookmarkUi();
});
bookSoundBtn.addEventListener("click", () => {
  paperSoundEnabled = !paperSoundEnabled;
  bookSoundBtn.setAttribute("aria-pressed", String(paperSoundEnabled));
  bookSoundBtn.textContent = paperSoundEnabled ? "🔊 Paper sound on" : "🔇 Paper sound off";
});

// Gentle reply dialog setup
if (REPLY_URL.trim()) {
  replyDirectLink.href = REPLY_URL.trim();
  replyDirectLink.hidden = false;
}

replyButton.addEventListener("click", () => {
  if (typeof replyDialog.showModal === "function") {
    replyDialog.showModal();
  }
});
replyClose.addEventListener("click", () => replyDialog.close());
replyDialog.addEventListener("click", (event) => {
  if (event.target === replyDialog) replyDialog.close();
});
replyCopyBtn.addEventListener("click", async () => {
  const text = replyQuote.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
    showToast("Reply copied — paste it whenever you're ready");
  } catch {
    showToast("Select and copy the note above anytime");
  }
});
bookPrevBtn.addEventListener("click", () => goToBookPage(currentBookIndex - 1));
bookNextBtn.addEventListener("click", () => goToBookPage(currentBookIndex + 1));
curlPrevBtn.addEventListener("click", () => goToBookPage(currentBookIndex - 1));
curlNextBtn.addEventListener("click", () => goToBookPage(currentBookIndex + 1));
bookSlider.addEventListener("input", () => {
  goToBookPage(Number(bookSlider.value), false);
});

bookShell.addEventListener("keydown", (event) => {
  if (!isBookOpen) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBook();
    }
    return;
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    goToBookPage(currentBookIndex + 1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToBookPage(currentBookIndex - 1);
  }
});

// Touch swipe support on mobile/tablet
bookOpen.addEventListener("touchstart", (event) => {
  if (!event.touches.length) return;
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
}, { passive: true });

bookOpen.addEventListener("touchend", (event) => {
  if (touchStartX === null || !event.changedTouches.length) return;
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;
  touchStartX = null;
  touchStartY = null;

  if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx < 0) goToBookPage(currentBookIndex + 1);
    else goToBookPage(currentBookIndex - 1);
  }
}, { passive: true });

// Switch between Flip Book & All Pages Grid
function setMemoriesMode(mode) {
  pauseAllMemoryVideos();
  duckMusicForVideo(false);
  const showBook = mode === "book";
  bookStage.hidden = !showBook;
  gridViewWrap.hidden = showBook;
  modeBookBtn.classList.toggle("is-active", showBook);
  modeBookBtn.setAttribute("aria-pressed", String(showBook));
  modeGridBtn.classList.toggle("is-active", !showBook);
  modeGridBtn.setAttribute("aria-pressed", String(!showBook));
}

modeBookBtn.addEventListener("click", () => setMemoriesMode("book"));
modeGridBtn.addEventListener("click", () => setMemoriesMode("grid"));

lightboxClose.addEventListener("click", () => lightbox.close());
lightboxPrev.addEventListener("click", () => updateLightbox(activeLightboxIndex - 1));
lightboxNext.addEventListener("click", () => updateLightbox(activeLightboxIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.classList.contains("lightbox-inner")) {
    lightbox.close();
  }
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") updateLightbox(activeLightboxIndex - 1);
  if (event.key === "ArrowRight") updateLightbox(activeLightboxIndex + 1);
});

/* ---------------- Opening Sparkles & Gift Burst ---------------- */
for (let i = 0; i < 28; i += 1) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkle.style.top = `${Math.random() * 100}%`;
  sparkle.style.setProperty("--size", `${2 + Math.random() * 3}px`);
  sparkle.style.setProperty("--duration", `${2.8 + Math.random() * 4.2}s`);
  sparkle.style.setProperty("--delay", `${Math.random() * -6}s`);
  sparkleField.append(sparkle);
}

function triggerGiftBurst() {
  if (motionPreference.matches) return;
  burstLayer.innerHTML = "";
  const glyphs = ["♥", "✦", "✿", "·"];
  const colors = ["#ff6da2", "#ffd0e2", "#e8c8ff", "#fff4f8"];

  for (let i = 0; i < 22; i += 1) {
    const particle = document.createElement("span");
    particle.className = "burst-particle";
    particle.textContent = glyphs[i % glyphs.length];
    const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.35;
    const distance = 90 + Math.random() * 150;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 55;

    particle.style.setProperty("--tx", `${tx.toFixed(1)}px`);
    particle.style.setProperty("--ty", `${ty.toFixed(1)}px`);
    particle.style.setProperty("--rot", `${(Math.random() * 90 - 45).toFixed(0)}deg`);
    particle.style.setProperty("--size", `${11 + Math.random() * 12}px`);
    particle.style.setProperty("--color", colors[i % colors.length]);
    particle.style.setProperty("--duration", `${760 + Math.random() * 420}ms`);
    burstLayer.append(particle);
  }
}

giftButton.addEventListener("click", (event) => {
  if (event.detail > 0) giftButton.blur();
  if (opening.classList.contains("is-opening")) return;

  opening.classList.add("is-opening");
  triggerGiftBurst();
  startMusicFromGesture();
  window.setTimeout(() => {
    introSection.scrollIntoView({ behavior: motionPreference.matches ? "auto" : "smooth" });
  }, motionPreference.matches ? 80 : 620);
});

replayButton.addEventListener("click", () => {
  opening.classList.remove("is-opening");
  burstLayer.innerHTML = "";
  opening.scrollIntoView({ behavior: motionPreference.matches ? "auto" : "smooth" });
});

/* ---------------- Scroll Progress Bar ---------------- */
function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) return;
  const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  scrollProgress.style.transform = `scaleX(${progress})`;
  scrollProgress.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.25);
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });
updateScrollProgress();

/* ---------------- Section & Card Reveals ---------------- */
const fadeObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".fade-section").forEach((section) => fadeObserver.observe(section));

const cardObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const cards = [...entry.target.querySelectorAll(".apology-card")];
    cards.forEach((card, index) => {
      window.setTimeout(() => card.classList.add("is-visible"), motionPreference.matches ? 0 : index * 95);
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.08 });

cardObserver.observe(document.querySelector(".apology-grid"));

/* ---------------- Floating Hearts ---------------- */
for (let index = 0; index < 20; index += 1) {
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.textContent = "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.setProperty("--duration", `${7 + Math.random() * 6}s`);
  heart.style.setProperty("--delay", `${Math.random() * -12}s`);
  heart.style.fontSize = `${10 + Math.random() * 13}px`;
  heartField.append(heart);
}

/* ---------------- Gentle Christmas Snowflakes ---------------- */
const snowField = document.querySelector(".snow-field");
if (snowField) {
  const flakes = ["❄", "✦", "·"];
  for (let i = 0; i < 22; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.setProperty("--size", `${8 + Math.random() * 8}px`);
    flake.style.setProperty("--duration", `${8 + Math.random() * 8}s`);
    flake.style.setProperty("--delay", `${Math.random() * -14}s`);
    flake.style.setProperty("--drift", `${(Math.random() * 60 - 30).toFixed(0)}px`);
    snowField.append(flake);
  }
}

/* ---------------- Rose Garden Interactivity ---------------- */
const readRoses = new Set();

function updateGardenProgress() {
  const count = readRoses.size;
  if (count === roseItems.length) {
    gardenProgress.textContent = "All four flowers in your bouquet are lit ♡";
    gardenProgress.classList.add("is-complete");
  } else {
    gardenProgress.textContent = `${count} of ${roseItems.length} notes read`;
  }
}

function closeAllRoses(except = null) {
  roseItems.forEach((item) => {
    if (item === except) return;
    item.classList.remove("is-active");
    item.setAttribute("aria-expanded", "false");
  });
}

function markRoseRead(item) {
  if (readRoses.has(item)) return;
  readRoses.add(item);
  item.classList.add("is-read");
  updateGardenProgress();
}

roseItems.forEach((item) => {
  item.addEventListener("mouseenter", () => markRoseRead(item));
  item.addEventListener("focus", () => markRoseRead(item));
  item.addEventListener("click", (event) => {
    event.stopPropagation();
    const isActive = item.classList.contains("is-active");
    closeAllRoses(isActive ? null : item);
    item.classList.toggle("is-active", !isActive);
    item.setAttribute("aria-expanded", String(!isActive));
    markRoseRead(item);
  });
});

document.addEventListener("click", () => closeAllRoses());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAllRoses();
});

/* ---------------- Background Music Controls (YouTube Link or Local MP3) ---------------- */
const ytMiniPlayer = document.querySelector("#yt-mini-player");

function extractYouTubeId(input) {
  const trimmed = (input || "").trim();
  if (!trimmed) return "";
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      return url.pathname.slice(1).split("/")[0] || "";
    }
    if (host.endsWith("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v) return v;
      const parts = url.pathname.split("/").filter(Boolean);
      const markerIdx = parts.findIndex((part) => part === "embed" || part === "shorts" || part === "live");
      if (markerIdx !== -1 && parts[markerIdx + 1]) return parts[markerIdx + 1];
    }
  } catch {
    return "";
  }
  return "";
}

const SPOTIFY_TRACK_ID = "4BB6XuY1lffZ3GAyuWBxi3";
const isNumericLocalhost = window.location.hostname === "127.0.0.1";

const youtubeVideoId = extractYouTubeId(YOUTUBE_MUSIC_URL);
// Verified embeddable uploads of "Tahan" by Carl Timbol (Topic, Official Lyric Visualizer, backup)
const youtubeFallbackIds = [youtubeVideoId, "0B-4yzWZ1dM", "nmcSyhpkYso"].filter(
  (id, idx, arr) => id && arr.indexOf(id) === idx
);
let ytFallbackIndex = 0;
let ytPlayer = null;
let ytReady = false;
let ytApiLoading = false;
let ytPlaying = false;
let ytPendingPlay = false;
let ytSongTitle = "Tahan · Carl Timbol";
// YouTube blocks Referer: http://127.0.0.1:*, so default to Spotify there and YouTube everywhere else
let musicSource = isNumericLocalhost ? "spotify" : "youtube";

const musicLabelEl = document.querySelector("#music-label");
const ytCloseBtn = document.querySelector("#yt-close-btn");
const ytOpenLink = document.querySelector("#yt-open-link");
const ytSourceToggle = document.querySelector("#yt-source-toggle");
const ytFrameWrap = document.querySelector("#yt-player-host");

if (ytCloseBtn) {
  ytCloseBtn.addEventListener("click", () => {
    ytMiniPlayer.hidden = true;
  });
}

function setMusicUi(playing) {
  musicToggle.classList.toggle("is-playing", playing);
  musicToggle.setAttribute("aria-label", playing ? `Pause ${ytSongTitle}` : `Play ${ytSongTitle}`);
  musicToggle.setAttribute("aria-pressed", String(playing));
  if (musicLabelEl) {
    musicLabelEl.textContent = playing ? "Playing · Tahan" : "Tahan · Carl Timbol";
  }
}

function updateSourceUi() {
  if (ytSourceToggle) {
    ytSourceToggle.textContent = musicSource === "spotify" ? "YouTube" : "Spotify";
  }
  if (ytOpenLink) {
    ytOpenLink.href =
      musicSource === "spotify"
        ? `https://open.spotify.com/track/${SPOTIFY_TRACK_ID}`
        : `https://youtu.be/${youtubeFallbackIds[ytFallbackIndex]}`;
  }
}

function mountSpotifyPlayer() {
  musicSource = "spotify";
  ytPlayer = null;
  ytReady = false;
  ytPlaying = false;
  setMusicUi(false);
  updateSourceUi();

  const iframe = document.createElement("iframe");
  iframe.src = `https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator&theme=0`;
  iframe.title = "Tahan by Carl Timbol on Spotify";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  iframe.loading = "eager";

  ytFrameWrap.innerHTML = "";
  ytFrameWrap.append(iframe);
}

function loadYouTubeApi() {
  if (ytApiLoading || window.YT?.Player) {
    if (window.YT?.Player && !ytPlayer && musicSource === "youtube") initYouTubePlayer();
    return;
  }
  ytApiLoading = true;
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.append(tag);
}

window.onYouTubeIframeAPIReady = () => {
  if (youtubeVideoId && musicSource === "youtube" && !ytPlayer) initYouTubePlayer();
};

function initYouTubePlayer() {
  const activeId = youtubeFallbackIds[ytFallbackIndex];
  if (!activeId || !ytFrameWrap) return;

  musicSource = "youtube";
  updateSourceUi();

  const iframe = document.createElement("iframe");
  iframe.id = "yt-player-iframe";
  const params = new URLSearchParams({
    autoplay: "0",
    enablejsapi: "1",
    controls: "1",
    loop: "1",
    playlist: activeId,
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
  });
  if (
    (window.location.protocol === "http:" || window.location.protocol === "https:") &&
    !isNumericLocalhost
  ) {
    params.set("origin", window.location.origin);
  }
  iframe.src = `https://www.youtube.com/embed/${activeId}?${params.toString()}`;
  iframe.title = "Tahan by Carl Timbol";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  iframe.setAttribute("allowfullscreen", "");

  ytFrameWrap.innerHTML = "";
  ytFrameWrap.append(iframe);

  if (!window.YT?.Player) {
    loadYouTubeApi();
    return;
  }

  ytPlayer = new window.YT.Player("yt-player-iframe", {
    events: {
      onReady: () => {
        ytReady = true;
        ytPlayer.setVolume(80);
        // Stay silent on the closed gift screen; only play once she opens the box
        // (or taps the bottom-right music pill).
        if (ytPendingPlay) {
          ytPendingPlay = false;
          ytMiniPlayer.hidden = false;
          ytPlayer.playVideo();
        }
      },
      onStateChange: (event) => {
        if (event.data === window.YT.PlayerState.PLAYING) {
          ytPlaying = true;
          ytMiniPlayer.hidden = false;
          setMusicUi(true);
        } else if (
          event.data === window.YT.PlayerState.PAUSED ||
          event.data === window.YT.PlayerState.ENDED
        ) {
          ytPlaying = false;
          setMusicUi(false);
        }
      },
      onError: () => {
        ytPlaying = false;
        setMusicUi(false);
        if (ytFallbackIndex + 1 < youtubeFallbackIds.length) {
          ytFallbackIndex += 1;
          const nextId = youtubeFallbackIds[ytFallbackIndex];
          updateSourceUi();
          ytPlayer.loadVideoById({ videoId: nextId });
          ytMiniPlayer.hidden = false;
          showToast("Trying alternate Tahan video ♪");
        } else {
          mountSpotifyPlayer();
          ytMiniPlayer.hidden = false;
          showToast("Switched to Spotify player for Tahan ♪");
        }
      },
    },
  });
}

if (ytSourceToggle) {
  ytSourceToggle.addEventListener("click", () => {
    if (musicSource === "spotify") {
      initYouTubePlayer();
      if (isNumericLocalhost) {
        showToast("Tip: YouTube works best at localhost:8765 instead of 127.0.0.1");
      }
    } else {
      mountSpotifyPlayer();
      showToast("Switched to Spotify player ♪");
    }
    ytMiniPlayer.hidden = false;
  });
}

function startMusicFromGesture() {
  if (youtubeVideoId) {
    ytMiniPlayer.hidden = false;
    if (musicSource === "spotify") {
      showToast("Tap play on Tahan · Carl Timbol below ♪");
      return;
    }
    if (ytPlaying) return;
    if (ytReady && ytPlayer) {
      ytPlayer.playVideo();
      showToast("Playing Tahan · Carl Timbol ♪");
    } else {
      ytPendingPlay = true;
      loadYouTubeApi();
      showToast("Playing Tahan · Carl Timbol ♪");
    }
    return;
  }

  // Fallback for local assets/song.mp3 if YOUTUBE_MUSIC_URL is cleared
  if (music.paused) {
    music.muted = false;
    music.volume = 0;
    music.play().then(() => {
      setMusicUi(true);
      fadeMusicTo(0.85);
    }).catch(() => {});
  }
}

// Preload active player silently so it starts the instant she opens the box
if (youtubeVideoId) {
  if (musicSource === "spotify") {
    mountSpotifyPlayer();
  } else {
    loadYouTubeApi();
  }
}

function fadeMusicTo(targetVolume, onDone) {
  window.clearInterval(musicFadeTimer);
  const startVolume = music.volume;
  const steps = 12;
  let step = 0;

  musicFadeTimer = window.setInterval(() => {
    step += 1;
    const ratio = step / steps;
    music.volume = Math.min(1, Math.max(0, startVolume + (targetVolume - startVolume) * ratio));
    if (step >= steps) {
      window.clearInterval(musicFadeTimer);
      if (onDone) onDone();
    }
  }, 25);
}

function duckMusicForVideo(shouldDuck) {
  if (youtubeVideoId) {
    if (shouldDuck) {
      if (ytReady && ytPlaying) {
        musicWasPlayingBeforeVideo = true;
        ytPlayer.pauseVideo();
      }
    } else if (musicWasPlayingBeforeVideo) {
      musicWasPlayingBeforeVideo = false;
      if (ytReady) ytPlayer.playVideo();
    }
    return;
  }

  if (shouldDuck) {
    if (!music.paused) {
      musicWasPlayingBeforeVideo = true;
      fadeMusicTo(0, () => music.pause());
    }
  } else if (musicWasPlayingBeforeVideo) {
    musicWasPlayingBeforeVideo = false;
    music.muted = false;
    music.play().then(() => {
      setMusicUi(true);
      fadeMusicTo(0.85);
    }).catch(() => {});
  }
}

musicToggle.addEventListener("click", async () => {
  if (youtubeVideoId) {
    if (musicSource === "spotify") {
      ytMiniPlayer.hidden = !ytMiniPlayer.hidden;
      return;
    }
    if (!ytPlayer) {
      ytMiniPlayer.hidden = false;
      ytPendingPlay = true;
      loadYouTubeApi();
      showToast("Loading our song ♪");
      return;
    }
    if (!ytReady) {
      ytPendingPlay = true;
      showToast("Loading our song ♪");
      return;
    }
    if (ytPlaying) {
      musicWasPlayingBeforeVideo = false;
      ytPlayer.pauseVideo();
      ytMiniPlayer.hidden = true;
      showToast("Music paused");
    } else {
      ytMiniPlayer.hidden = false;
      ytPlayer.playVideo();
      showToast(`Playing ${ytSongTitle} ♪`);
    }
    return;
  }

  if (music.paused) {
    music.muted = false;
    music.volume = 0;
    try {
      await music.play();
      setMusicUi(true);
      fadeMusicTo(0.85);
      showToast("Playing background song ♪");
    } catch {
      music.muted = true;
      setMusicUi(false);
      showToast("Paste a YouTube link in script.js or add assets/song.mp3.");
    }
    return;
  }

  musicWasPlayingBeforeVideo = false;
  fadeMusicTo(0, () => {
    music.pause();
    setMusicUi(false);
  });
  showToast("Music paused");
});

/* ---------------- Featured Video & Fallback ---------------- */
function showVideoFallback() {
  videoAvailable = false;
  video.hidden = true;
  unmuteButton.hidden = true;
  videoFallback.hidden = false;
}

function syncUnmuteButton() {
  const isUnmuted = !video.muted;
  unmuteButton.setAttribute("aria-pressed", String(isUnmuted));
  unmuteButton.setAttribute("aria-label", isUnmuted ? "Mute video" : "Unmute video");
  soundIcon.textContent = isUnmuted ? "🔊" : "🔇";
  soundLabel.textContent = isUnmuted ? "Sound on" : "Tap to unmute";
}

video.addEventListener("error", showVideoFallback);
video.addEventListener("loadeddata", () => {
  videoAvailable = true;
  video.hidden = false;
  unmuteButton.hidden = false;
  videoFallback.hidden = true;
});

video.addEventListener("volumechange", () => {
  syncUnmuteButton();
  if (!video.paused && !video.muted) {
    duckMusicForVideo(true);
  } else if (video.muted) {
    duckMusicForVideo(false);
  }
});

video.addEventListener("play", () => {
  if (!video.muted) duckMusicForVideo(true);
});

video.addEventListener("pause", () => {
  if (!video.muted) duckMusicForVideo(false);
});

unmuteButton.addEventListener("click", () => {
  video.muted = !video.muted;
  if (!video.muted) {
    video.play().catch(() => {});
  }
  syncUnmuteButton();
});

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!videoAvailable) return;
    if (entry.isIntersecting) {
      video.play().catch(() => {
        // Autoplay may be blocked until visitor interacts with the video.
      });
    } else {
      video.pause();
    }
  });
}, { threshold: 0.2 });

videoObserver.observe(video);
syncUnmuteButton();

// Catch missing media if the error fired before listeners attached
if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE || video.error) {
  showVideoFallback();
}

/* ---------------- Optional Private Passcode Gate ---------------- */
const passcodeGate = document.querySelector("#passcode-gate");
const passcodeForm = document.querySelector("#passcode-form");
const passcodeInput = document.querySelector("#passcode-input");
const passcodeHint = document.querySelector("#passcode-hint");
const passcodeError = document.querySelector("#passcode-error");

if (PASSCODE.trim() && passcodeGate) {
  const unlockKey = `gift_unlocked_${PASSCODE.trim()}`;
  const isUnlocked = (() => {
    try {
      return window.sessionStorage.getItem(unlockKey) === "1";
    } catch {
      return false;
    }
  })();

  if (!isUnlocked) {
    if (passcodeHint && PASSCODE_HINT) passcodeHint.textContent = PASSCODE_HINT;
    passcodeGate.hidden = false;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => passcodeInput.focus(), 120);

    passcodeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (passcodeInput.value.trim() === PASSCODE.trim()) {
        passcodeGate.hidden = true;
        document.body.style.overflow = "";
        try {
          window.sessionStorage.setItem(unlockKey, "1");
        } catch {}
      } else {
        passcodeError.hidden = false;
        passcodeInput.value = "";
        passcodeInput.focus();
      }
    });
  }
}

/* ---------------- "Open When…" Envelopes ---------------- */
const envelopeCards = [...document.querySelectorAll(".envelope-card")];
const envelopeDialog = document.querySelector("#envelope-dialog");
const envelopeClose = document.querySelector("#envelope-close");
const envelopeDialogTitle = document.querySelector("#envelope-dialog-title");
const envelopeDialogBody = document.querySelector("#envelope-dialog-body");

envelopeCards.forEach((card) => {
  card.addEventListener("click", () => {
    envelopeDialogTitle.textContent = card.dataset.openTitle || "";
    envelopeDialogBody.textContent = card.dataset.openNote || "";
    card.setAttribute("aria-expanded", "true");
    if (typeof envelopeDialog.showModal === "function") {
      envelopeDialog.showModal();
    }
  });
});

if (envelopeClose) {
  envelopeClose.addEventListener("click", () => envelopeDialog.close());
}
if (envelopeDialog) {
  envelopeDialog.addEventListener("click", (event) => {
    if (event.target === envelopeDialog) envelopeDialog.close();
  });
  envelopeDialog.addEventListener("close", () => {
    envelopeCards.forEach((card) => card.setAttribute("aria-expanded", "false"));
  });
}

/* ---------------- Floating Section Jump Rail ---------------- */
const sectionRail = document.querySelector("#section-rail");
const railDots = [...document.querySelectorAll(".rail-dot")];
const railTargets = railDots
  .map((dot) => {
    const id = dot.getAttribute("href")?.slice(1);
    return id ? { dot, el: document.getElementById(id) } : null;
  })
  .filter((item) => item && item.el);

function syncSectionRail() {
  if (!sectionRail) return;
  const pastOpening = window.scrollY > window.innerHeight * 0.45;
  sectionRail.classList.toggle("is-visible", pastOpening);

  const probeY = window.scrollY + window.innerHeight * 0.38;
  let active = railTargets[0];
  railTargets.forEach((item) => {
    if (item.el.offsetTop <= probeY) active = item;
  });
  railDots.forEach((dot) => dot.classList.toggle("is-active", active && dot === active.dot));
}

window.addEventListener("scroll", syncSectionRail, { passive: true });
window.addEventListener("resize", syncSectionRail, { passive: true });
syncSectionRail();

/* ---------------- Back to Top Button ---------------- */
const backToTopBtn = document.querySelector("#back-to-top");
function syncBackToTop() {
  if (!backToTopBtn) return;
  backToTopBtn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.9);
}
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    introSection.scrollIntoView({ behavior: motionPreference.matches ? "auto" : "smooth" });
  });
}
window.addEventListener("scroll", syncBackToTop, { passive: true });
syncBackToTop();

/* ---------------- Optional Special Date Counter ---------------- */
const introDaysEl = document.querySelector("#intro-days");
if (SPECIAL_DATE.trim() && introDaysEl) {
  const start = new Date(`${SPECIAL_DATE.trim()}T00:00:00`);
  if (!Number.isNaN(start.getTime())) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today - start) / 86_400_000);
    if (diffDays >= 0) {
      introDaysEl.textContent = `${diffDays.toLocaleString()} ${SPECIAL_DATE_LABEL} ♥`;
      introDaysEl.hidden = false;
    }
  }
}
