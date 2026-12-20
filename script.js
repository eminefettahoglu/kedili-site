(() => {
  const introGate = document.getElementById("intro-gate");
  const cloudCurtain = document.getElementById("cloud-curtain");
  const transitionPaw = document.getElementById("transition-paw");
  const transitionText = document.getElementById("transition-text");
  const catsStage = document.getElementById("cats-stage");
  const catFood = document.getElementById("cat-food");
  const foodDock = document.querySelector(".food-dock");
  const statusHint = document.getElementById("status-hint");
  const mainSite = document.getElementById("main-site");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  const breedsList = document.getElementById("breeds-list");

  // Bilgilerim Sayfası elemanları
  const openProfileBtn = document.getElementById("open-profile-btn");
  const profilePageView = document.getElementById("profile-page-view");
  const backFromProfileBtn = document.getElementById("back-from-profile-btn");
  const profileToGameBtn = document.getElementById("profile-to-game-btn");
  const jumpSiameseBtn = document.getElementById("jump-siamese-btn");

  // Sağ kenar etkileşimli kedi kafası elemanları
  const sideCatWidget = document.getElementById("side-cat-widget");
  const sideCatBtn = document.getElementById("side-cat-btn");
  const sideCatBubble = document.getElementById("side-cat-bubble");

  // Mini oyun elemanları
  const openGameBtn = document.getElementById("open-game-btn");
  const miniGameView = document.getElementById("mini-game-view");
  const backToCatalogBtn = document.getElementById("back-to-catalog-btn");
  const gameOverBackBtn = document.getElementById("game-over-back-btn");
  const restartGameBtn = document.getElementById("restart-game-btn");
  const gameArena = document.getElementById("game-arena");
  const playerCatEl = document.getElementById("player-cat");
  const playerCatFlipEl = document.getElementById("player-cat-flip");
  const levelUpToastEl = document.getElementById("level-up-toast");
  const sleepZzzEl = document.getElementById("sleep-zzz");
  const gameMouseEl = document.getElementById("game-mouse");
  const gameMouseFlipEl = document.getElementById("game-mouse-flip");
  const levelCounterEl = document.getElementById("level-counter");
  const activeBreedLabelEl = document.getElementById("active-breed-label");
  const catchCounterEl = document.getElementById("catch-counter");
  const energyLabelEl = document.getElementById("energy-label");
  const energyFillEl = document.getElementById("energy-fill");
  const gameOverOverlay = document.getElementById("game-over-overlay");
  const gameOverSummary = document.getElementById("game-over-summary");
  const dpadButtons = document.querySelectorAll(".dpad-btn");

  const BREED_CATALOG = [
    {
      id: "van-kedisi",
      name: "Van Kedisi",
      origin: "Türkiye (Van)",
      description:
        "Bembeyaz ipeksi kürkü ve bir gözü mavi, diğer gözü kehribar rengi olabilen eşsiz bakışlarıyla ünlüdür. Kedilerin çoğunun aksine suyla oynamayı ve yüzmeyi çok sever.",
      traits: [
        { label: "Karakter", value: "Oyuncu, zeki ve enerjik" },
        { label: "Tüy Yapısı", value: "Yarı uzun, kaşmir yumuşaklığında" },
        { label: "Göz Rengi", value: "Tek mavi / tek kehribar (veya iki mavi/kehribar)" },
        { label: "Öne Çıkan Özellik", value: "Suyu çok sevmesi ve kabarık tilki kuyruğu" },
      ],
      visual: {
        body: "#FFFFFF",
        belly: "#FFF8F2",
        earOuter: "#FFFFFF",
        earInner: "#FFAEBE",
        tail: "#FFFFFF",
        paws: "#FFFFFF",
        stroke: "#D7C9BE",
        leftEye: "#38BDF8",
        rightEye: "#F59E0B",
        pattern: "none",
        fluffy: true,
      },
    },
    {
      id: "ankara-kedisi",
      name: "Ankara Kedisi (Turkish Angora)",
      origin: "Türkiye (Ankara)",
      description:
        "Zarif, ince kemikli yapısı ve ipek gibi parlayan uzun beyaz tüyleriyle dünyanın en eski doğal kedi ırklarındandır. Sahibine çok bağlı ve meraklı bir dosttur.",
      traits: [
        { label: "Karakter", value: "Sosyal, zeki ve konuşkan" },
        { label: "Tüy Yapısı", value: "Uzun, ince ve tek katmanlı ipeksi" },
        { label: "Enerji", value: "Yüksek — yüksek yerlere tırmanmayı sever" },
        { label: "Öne Çıkan Özellik", value: "Büyük sivri kulaklar ve yelpaze kuyruk" },
      ],
      visual: {
        body: "#FFFDFB",
        belly: "#FFF7EF",
        earOuter: "#FFFDFB",
        earInner: "#FFB8C8",
        tail: "#FFFDFB",
        paws: "#FFFDFB",
        stroke: "#CFC3B8",
        leftEye: "#10B981",
        rightEye: "#10B981",
        pattern: "none",
        fluffy: true,
        earStyle: "tufted",
      },
    },
    {
      id: "tekir",
      name: "Tekir (Anadolu Tekiri)",
      origin: "Doğal Irk",
      description:
        "Alnındaki karakteristik 'M' harfi benzeri deseni ve gövdesindeki çizgilerle sokaklarımızın ve evlerimizin en tanıdık dostudur. Sağlam bünyeli ve çok zekidir.",
      traits: [
        { label: "Karakter", value: "Meraklı, uyumlu ve sevgi dolu" },
        { label: "Tüy Yapısı", value: "Kısa, sık ve bakımı kolay" },
        { label: "Desen", value: "Alında 'M' işareti ve koyu şeritler" },
        { label: "Öne Çıkan Özellik", value: "Güçlü bağışıklık ve yüksek avcı içgüdüsü" },
      ],
      visual: {
        body: "#9E978E",
        belly: "#E6E0D8",
        earOuter: "#8C847B",
        earInner: "#F2A7B5",
        tail: "#8C847B",
        paws: "#DDD5CB",
        stroke: "#5A534C",
        leftEye: "#4A7C59",
        rightEye: "#4A7C59",
        pattern: "tabby",
      },
    },
    {
      id: "british-shorthair",
      name: "British Shorthair",
      origin: "Birleşik Krallık",
      description:
        "Peluş oyuncağı andıran dolgun yanakları, kadifemsi duman-mavi kürkü ve büyük bakır gözleriyle tanınır. Sakin, sabırlı ve ev yaşamına çok uygundur.",
      traits: [
        { label: "Karakter", value: "Sakin, uysal ve bağımsız" },
        { label: "Tüy Yapısı", value: "Kısa, çok sık ve peluş dokulu" },
        { label: "Göz Rengi", value: "Parlak bakır / altın kehribar" },
        { label: "Öne Çıkan Özellik", value: "Tombul yanaklar ve geniş göğüs yapısı" },
      ],
      visual: {
        body: "#818D9D",
        belly: "#9AA5B4",
        earOuter: "#737F8F",
        earInner: "#E0A8B4",
        tail: "#737F8F",
        paws: "#818D9D",
        stroke: "#4C5563",
        leftEye: "#D97706",
        rightEye: "#D97706",
        pattern: "none",
        cheeks: true,
      },
    },
    {
      id: "scottish-fold",
      name: "Scottish Fold",
      origin: "İskoçya",
      description:
        "Öne ve aşağı doğru kıvrılmış minik kulakları sayesinde baykuşa benzeyen sevimli bir yüze sahiptir. Yumuşak sesli, sessiz ve insanlarla vakit geçirmekten hoşlanan bir ırktır.",
      traits: [
        { label: "Karakter", value: "Tatlı huylu, sessiz ve uyumlu" },
        { label: "Tüy Yapısı", value: "Kısa ve yumuşak" },
        { label: "Göz Rengi", value: "İri yuvarlak kehribar veya yeşil" },
        { label: "Öne Çıkan Özellik", value: "Öne katlanan küçük kulaklar" },
      ],
      visual: {
        body: "#C9C2BC",
        belly: "#E7E1DC",
        earOuter: "#B8B0AA",
        earInner: "#E5B2BE",
        tail: "#B8B0AA",
        paws: "#DDD7D2",
        stroke: "#7A726C",
        leftEye: "#D97706",
        rightEye: "#D97706",
        pattern: "none",
        earStyle: "folded",
        cheeks: true,
      },
    },
    {
      id: "siyam-kedisi",
      name: "Siyam Kedisi",
      origin: "Tayland (Siyam)",
      description:
        "Açık krem gövdesi üzerindeki koyu çikolata renkli yüz maskesi, kulakları, patileri ve safir mavisi gözleriyle hemen ayırt edilir. Çok konuşkan ve sahibine düşkündür.",
      traits: [
        { label: "Karakter", value: "Konuşkan, sosyal ve çok bağlı" },
        { label: "Tüy Yapısı", value: "Kısa, parlak ve vücuda yapışık" },
        { label: "Göz Rengi", value: "Canlı safir mavisi" },
        { label: "Öne Çıkan Özellik", value: "Yüz, kulak ve patilerde koyu renk maskesi" },
      ],
      visual: {
        body: "#F3E3CE",
        belly: "#FAF0E4",
        earOuter: "#5C4033",
        earInner: "#C89D8C",
        tail: "#5C4033",
        paws: "#5C4033",
        stroke: "#8C6D58",
        leftEye: "#2563EB",
        rightEye: "#2563EB",
        pattern: "siamese",
        earStyle: "tufted",
      },
    },
    {
      id: "sarman",
      name: "Sarman (Turuncu-Beyaz)",
      origin: "Doğal Renk Varyasyonu",
      description:
        "Sıcak turuncu ve beyaz tüyleriyle güneş ışığını andırır. Genellikle çok cana yakın, iştahlı, oyuncu ve misafirperver tavırlarıyla bilinir.",
      traits: [
        { label: "Karakter", value: "Cana yakın, neşeli ve sevecen" },
        { label: "Tüy Yapısı", value: "Kısa veya orta uzunlukta" },
        { label: "Enerji", value: "Orta-yüksek, oyun oynamaya bayılır" },
        { label: "Öne Çıkan Özellik", value: "Beyaz göğüs/patiler ve turuncu sırt deseni" },
      ],
      visual: {
        body: "#F58A38",
        belly: "#FFFFFF",
        earOuter: "#F58A38",
        earInner: "#FFB5C2",
        tail: "#F58A38",
        paws: "#FFFFFF",
        stroke: "#C7631C",
        leftEye: "#3E2723",
        rightEye: "#3E2723",
        pattern: "orangeWhite",
      },
    },
    {
      id: "bengal-kedisi",
      name: "Bengal Kedisi",
      origin: "ABD (Melez Irk)",
      description:
        "Vahşi leoparları andıran benekli kürküne rağmen ev ortamında oldukça sevecen bir kedidir. Çok atletiktir, suyla oynamayı ve etkileşimli oyunları sever.",
      traits: [
        { label: "Karakter", value: "Atletik, zeki ve maceracı" },
        { label: "Tüy Yapısı", value: "Kısa, parlak ve ipeksi dokulu" },
        { label: "Göz Rengi", value: "Parlak zümrüt yeşili veya altın" },
        { label: "Öne Çıkan Özellik", value: "Altın zemin üstünde leopar rozet benekleri" },
      ],
      visual: {
        body: "#E39A45",
        belly: "#FBE6C6",
        earOuter: "#D4842E",
        earInner: "#F2A7B5",
        tail: "#C97524",
        paws: "#F4CFA0",
        stroke: "#8C4A19",
        leftEye: "#16A34A",
        rightEye: "#16A34A",
        pattern: "bengal",
      },
    },
    {
      id: "maine-coon",
      name: "Maine Coon",
      origin: "ABD (Maine)",
      description:
        "İri yapısına rağmen son derece nazik, sabırlı ve sevecen tavırlarıyla 'nazik dev' olarak anılır. Uzun kabarık kuyruğu ve püsküllü sivri kulaklarıyla dikkat çeker.",
      traits: [
        { label: "Karakter", value: "Nazik, sosyal ve köpek gibi sadık" },
        { label: "Tüy Yapısı", value: "Uzun, yoğun ve su itici çift katman" },
        { label: "Ses Tonu", value: "İri gövdesine kıyasla ince ve melodik cıvıltılar" },
        { label: "Öne Çıkan Özellik", value: "Büyük gövde, sivri kulaklar ve gür kuyruk" },
      ],
      visual: {
        body: "#8C6D53",
        belly: "#E6D7C5",
        earOuter: "#735740",
        earInner: "#F2A7B5",
        tail: "#735740",
        paws: "#E6D7C5",
        stroke: "#4D3928",
        leftEye: "#D97706",
        rightEye: "#D97706",
        pattern: "tabby",
        fluffy: true,
        earStyle: "tufted",
        cheeks: true,
      },
    },
    {
      id: "ragdoll",
      name: "Ragdoll",
      origin: "ABD (Kaliforniya)",
      description:
        "Kucağa alındığında gevşek ve sakin duruşundan adını alan, ipeksi yarı uzun tüylü ve masmavi gözlü iri bir kedi ırkıdır. Sakinliği ve insanlara düşkünlüğü ile bilinir.",
      traits: [
        { label: "Karakter", value: "Sakin, uysal ve kucak dostu" },
        { label: "Tüy Yapısı", value: "Yarı uzun, yumuşak ve ipeksi" },
        { label: "Göz Rengi", value: "Canlı safir mavisi" },
        { label: "Öne Çıkan Özellik", value: "Kucakta gevşeme eğilimi ve yumuşak mırlama" },
      ],
      visual: {
        body: "#F7F2EC",
        belly: "#FFFFFF",
        earOuter: "#6E584F",
        earInner: "#E8A8B5",
        tail: "#6E584F",
        paws: "#FFFFFF",
        stroke: "#8A7268",
        leftEye: "#2563EB",
        rightEye: "#2563EB",
        pattern: "siamese",
        fluffy: true,
      },
    },
    {
      id: "rus-mavisi",
      name: "Rus Mavisi (Russian Blue)",
      origin: "Rusya",
      description:
        "Gümüş uçlu çift katmanlı mavi-gri kürkü ve zümrüt yeşili gözleriyle zarif bir görünüme sahiptir. Sessiz, gözlemci ve seçtiği kişiye derin bağ kurabilen bir kedidir.",
      traits: [
        { label: "Karakter", value: "Zarif, sakin ve seçici bağlılık" },
        { label: "Tüy Yapısı", value: "Kısa, çift katmanlı ve gümüş ışıltılı" },
        { label: "Göz Rengi", value: "Parlak zümrüt yeşili" },
        { label: "Öne Çıkan Özellik", value: "Gümüşi tüy uçları ve hafif gülümseyen ifade" },
      ],
      visual: {
        body: "#6F839B",
        belly: "#8397AE",
        earOuter: "#62758C",
        earInner: "#D99AA8",
        tail: "#62758C",
        paws: "#6F839B",
        stroke: "#435263",
        leftEye: "#16A34A",
        rightEye: "#16A34A",
        pattern: "none",
      },
    },
    {
      id: "smokin-kedi",
      name: "Smokin Kedi (Tuxedo)",
      origin: "Doğal Renk Varyasyonu",
      description:
        "Siyah tüyleri üzerindeki beyaz göğüs önlüğü ve beyaz patileriyle adeta smokin giymiş gibi görünür. Genellikle çok zeki, oyuncu ve meraklı yapılarıyla öne çıkar.",
      traits: [
        { label: "Karakter", value: "Oyuncu, zeki ve enerjik" },
        { label: "Tüy Yapısı", value: "Kısa veya orta uzunlukta, parlak" },
        { label: "Göz Rengi", value: "Altın sarısı veya yeşil" },
        { label: "Öne Çıkan Özellik", value: "Beyaz göğüs önlüğü ve beyaz çorap patiler" },
      ],
      visual: {
        body: "#2F3136",
        belly: "#FFFFFF",
        earOuter: "#2F3136",
        earInner: "#F29CAC",
        tail: "#2F3136",
        paws: "#FFFFFF",
        stroke: "#1B1D21",
        leftEye: "#FBBF24",
        rightEye: "#FBBF24",
        pattern: "tuxedo",
      },
    },
  ];

  const LANE_CONFIGS = [
    { topPct: 10, dir: 1, speed: 122, scale: 0.74 },
    { topPct: 16, dir: -1, speed: 146, scale: 0.78 },
    { topPct: 22, dir: 1, speed: 134, scale: 0.82 },
    { topPct: 28, dir: -1, speed: 155, scale: 0.86 },
    { topPct: 56, dir: 1, speed: 130, scale: 0.88 },
    { topPct: 62, dir: -1, speed: 148, scale: 0.92 },
    { topPct: 68, dir: 1, speed: 162, scale: 0.96 },
    { topPct: 73, dir: -1, speed: 138, scale: 1.0 },
    { topPct: 78, dir: 1, speed: 172, scale: 1.04 },
    { topPct: 82, dir: -1, speed: 152, scale: 1.08 },
    { topPct: 86, dir: 1, speed: 184, scale: 1.12 },
    { topPct: 90, dir: -1, speed: 142, scale: 1.15 },
  ];

  let cats = [];
  let animationFrameId = null;
  let lastFrameTime = 0;
  let isSiteUnlocked = false;
  let transitionTimers = [];
  let isCloudTransitioning = false;

  let dragState = {
    active: false,
    pointerId: null,
    offsetX: 0,
    offsetY: 0,
    hoveredCat: null,
  };

  // ---------------- BİLGİLERİM SAYFASI GEÇİŞLERİ ----------------
  function openProfilePageWithClouds() {
    clearTransitionTimers();
    runCloudTransition({
      paw: "👤",
      message: "Bilgilerim sayfası açılıyor...",
      initialDelay: 0,
      onMidpoint: () => {
        if (mainSite) mainSite.hidden = true;
        if (miniGameView) miniGameView.hidden = true;
        if (profilePageView) {
          profilePageView.hidden = false;
          profilePageView.scrollTop = 0;
        }
      },
    });
  }

  function returnFromProfileToCatalogWithClouds() {
    clearTransitionTimers();
    runCloudTransition({
      paw: "🐾",
      message: "Kedi Irkları Kataloğuna dönülüyor...",
      initialDelay: 0,
      onMidpoint: () => {
        if (profilePageView) profilePageView.hidden = true;
        if (miniGameView) miniGameView.hidden = true;
        if (mainSite) mainSite.hidden = false;
      },
    });
  }

  function jumpToSiameseFromProfile() {
    clearTransitionTimers();
    runCloudTransition({
      paw: "🩵",
      message: "Siyam Kedisi kartına gidiliyor...",
      initialDelay: 0,
      onMidpoint: () => {
        if (profilePageView) profilePageView.hidden = true;
        if (miniGameView) miniGameView.hidden = true;
        if (mainSite) mainSite.hidden = false;
        setTimeout(() => {
          const siameseEl = document.getElementById("breed-siyam-kedisi");
          if (siameseEl) {
            siameseEl.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 120);
        playMeowSound(false);
      },
    });
  }

  if (openProfileBtn) openProfileBtn.addEventListener("click", openProfilePageWithClouds);
  if (backFromProfileBtn) backFromProfileBtn.addEventListener("click", returnFromProfileToCatalogWithClouds);
  if (profileToGameBtn) profileToGameBtn.addEventListener("click", openMiniGameWithClouds);
  if (jumpSiameseBtn) jumpSiameseBtn.addEventListener("click", jumpToSiameseFromProfile);

  // ---------------- SAĞ KENAR KEDİ KAFASI ETKİLEŞİMİ ----------------
  const sideCatState = {
    clickTimestamps: [],
    lickTimer: null,
    angryTimer: null,
    swipeTimer: null,
    bubbleTimer: null,
    audioCtx: null,
  };

  function playMeowSound(isAngry = false) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!sideCatState.audioCtx) {
        sideCatState.audioCtx = new AudioContextClass();
      }
      const ctx = sideCatState.audioCtx;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = isAngry ? "sawtooth" : "triangle";
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(isAngry ? 680 : 920, now);
      filter.Q.setValueAtTime(2.2, now);

      if (isAngry) {
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(460, now + 0.28);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.31);
      } else {
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
        osc.frequency.exponentialRampToValueAtTime(560, now + 0.34);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.37);
      }
    } catch {
      // Ses izni veya tarayıcı kısıtlaması durumunda sessizce geç
    }
  }

  function showSideBubble(text, angry = false) {
    if (!sideCatBubble) return;
    if (sideCatState.bubbleTimer) clearTimeout(sideCatState.bubbleTimer);
    sideCatBubble.textContent = text;
    sideCatBubble.classList.toggle("is-angry", angry);
    sideCatBubble.hidden = false;
    sideCatState.bubbleTimer = setTimeout(() => {
      if (sideCatBubble) sideCatBubble.hidden = true;
    }, 1500);
  }

  function onSideCatClick() {
    if (!sideCatWidget) return;
    const now = Date.now();
    sideCatState.clickTimestamps = sideCatState.clickTimestamps.filter((t) => now - t < 1300);
    sideCatState.clickTimestamps.push(now);

    sideCatWidget.classList.add("is-licking");
    if (sideCatState.lickTimer) clearTimeout(sideCatState.lickTimer);
    sideCatState.lickTimer = setTimeout(() => {
      sideCatWidget.classList.remove("is-licking");
    }, 520);

    if (sideCatState.clickTimestamps.length >= 3) {
      sideCatState.clickTimestamps = [];
      sideCatWidget.classList.add("is-angry");
      sideCatWidget.classList.remove("is-swiping");
      void sideCatWidget.offsetWidth;
      sideCatWidget.classList.add("is-swiping");

      playMeowSound(true);
      showSideBubble("Hımm! Pati geliyor! 😾", true);

      if (sideCatState.angryTimer) clearTimeout(sideCatState.angryTimer);
      sideCatState.angryTimer = setTimeout(() => {
        sideCatWidget.classList.remove("is-angry");
      }, 1250);

      if (sideCatState.swipeTimer) clearTimeout(sideCatState.swipeTimer);
      sideCatState.swipeTimer = setTimeout(() => {
        sideCatWidget.classList.remove("is-swiping");
      }, 650);
    } else {
      playMeowSound(false);
      showSideBubble("Miyav! 👅🐾", false);
    }
  }

  if (sideCatBtn) {
    sideCatBtn.addEventListener("click", onSideCatClick);
  }

  function getIntroCatConfig(breed) {
    return {
      ...breed.visual,
      id: breed.id,
      name: breed.name,
    };
  }

  function buildCatPatterns(breed) {
    if (breed.pattern === "orangeWhite") {
      return `
        <path d="M54 55 Q72 60 88 56 L86 71 Q68 74 52 70 Z" fill="${breed.belly}" />
        <ellipse cx="97" cy="49" rx="10" ry="7" fill="${breed.belly}" />
        <path d="M46 47 L51 56 M57 45 L62 55 M69 45 L73 55" stroke="#D1681E" stroke-width="2.6" stroke-linecap="round" />
      `;
    }
    if (breed.pattern === "tabby") {
      return `
        <path d="M52 57 Q70 62 86 58 L84 71 Q68 74 52 70 Z" fill="${breed.belly}" />
        <path d="M45 46 L50 56 M55 44 L60 55 M66 44 L70 55 M76 46 L79 55" stroke="#4D4640" stroke-width="2.8" stroke-linecap="round" />
      `;
    }
    if (breed.pattern === "calico") {
      return `
        <ellipse cx="52" cy="52" rx="11" ry="8" fill="#F28B30" />
        <ellipse cx="71" cy="54" rx="10" ry="8" fill="#3D322E" />
        <circle cx="90" cy="37" r="7" fill="#3D322E" />
      `;
    }
    if (breed.pattern === "tuxedo") {
      return `
        <path d="M55 57 Q72 62 88 57 L86 71 Q68 74 55 70 Z" fill="#FFFFFF" />
        <ellipse cx="98" cy="49" rx="10" ry="7" fill="#FFFFFF" />
      `;
    }
    if (breed.pattern === "bengal") {
      return `
        <path d="M52 57 Q70 62 86 58 L84 71 Q68 74 52 70 Z" fill="${breed.belly}" />
        <circle cx="48" cy="50" r="4.2" fill="#8C4A19" stroke="#4A250A" stroke-width="1.3" />
        <circle cx="62" cy="48" r="4.8" fill="#8C4A19" stroke="#4A250A" stroke-width="1.3" />
        <circle cx="75" cy="51" r="4" fill="#8C4A19" stroke="#4A250A" stroke-width="1.3" />
        <circle cx="55" cy="57" r="3.4" fill="#4A250A" />
        <circle cx="69" cy="57" r="3.2" fill="#4A250A" />
      `;
    }
    if (breed.pattern === "siamese") {
      return `
        <path d="M54 57 Q72 62 88 57 L86 71 Q68 74 52 70 Z" fill="#FAF0E4" />
      `;
    }
    if (breed.fluffy) {
      return `
        <path d="M80 48 Q88 55 82 64 Q76 58 75 50 Z" fill="${breed.belly}" opacity="0.95" />
      `;
    }
    return "";
  }

  function buildCatHeadDetails(breed) {
    let details = "";
    if (breed.pattern === "tabby" || breed.pattern === "bengal") {
      const stripeColor = breed.pattern === "bengal" ? "#4A250A" : "#4D4640";
      details += `<path d="M90 31 L93 35 L96 31 L99 35 L102 31" fill="none" stroke="${stripeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`;
    }
    if (breed.pattern === "siamese") {
      details += `<ellipse cx="98" cy="43" rx="11.5" ry="9" fill="#5C4033" opacity="0.92" />`;
    }
    if (breed.pattern === "orangeWhite" || breed.pattern === "tuxedo") {
      details += `<ellipse cx="98" cy="48" rx="9" ry="6" fill="#FFFFFF" opacity="0.9" />`;
    }
    return details;
  }

  function buildCatEars(breed) {
    if (breed.earStyle === "folded") {
      return `
        <path d="M82 36 Q81 24 91 27 Q89 34 83 37 Z" fill="${breed.earOuter}" stroke="${breed.stroke}" stroke-width="2" stroke-linejoin="round" />
        <path d="M112 36 Q113 24 103 27 Q105 34 111 37 Z" fill="${breed.earOuter}" stroke="${breed.stroke}" stroke-width="2" stroke-linejoin="round" />
      `;
    }
    const earTipY = breed.earStyle === "tufted" ? 10 : 13;
    return `
      <polygon points="83,31 87,${earTipY} 97,27" fill="${breed.earOuter}" stroke="${breed.stroke}" stroke-width="2" stroke-linejoin="round" />
      <polygon points="86,28 88,18 94,26" fill="${breed.earInner}" />
      <polygon points="99,28 107,${earTipY} 112,32" fill="${breed.earOuter}" stroke="${breed.stroke}" stroke-width="2" stroke-linejoin="round" />
      <polygon points="101,27 106,18 109,29" fill="${breed.earInner}" />
    `;
  }

  function createCatSVG(breed) {
    const patterns = buildCatPatterns(breed);
    const headDetails = buildCatHeadDetails(breed);
    const ears = buildCatEars(breed);
    const tailMarkup = breed.fluffy
      ? `<path
           class="cat-tail"
           d="M36 56 Q10 47 13 26 Q18 17 28 24 Q30 33 27 42 Q33 46 39 50 Z"
           fill="${breed.tail}"
           stroke="${breed.stroke}"
           stroke-width="2"
           stroke-linejoin="round"
         />`
      : `<path
           class="cat-tail"
           d="M35 55 Q14 48 16 31 Q18 24 25 27 Q23 41 37 49 Z"
           fill="${breed.tail}"
           stroke="${breed.stroke}"
           stroke-width="2"
           stroke-linejoin="round"
         />`;
    const headRadius = breed.cheeks ? 17.5 : 16;

    return `
      <svg class="cat-svg" viewBox="0 0 140 105" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="68" cy="91" rx="34" ry="6" fill="rgba(70, 50, 30, 0.14)" />

        <g class="cat-body-group">
          ${tailMarkup}

          <g class="leg-back-b">
            <rect x="36" y="65" width="9" height="22" rx="4.5" fill="${breed.body}" stroke="${breed.stroke}" stroke-width="2" />
            <ellipse cx="41" cy="87" rx="5.5" ry="3.5" fill="${breed.paws}" stroke="${breed.stroke}" stroke-width="1.5" />
          </g>

          <g class="leg-front-b">
            <rect x="81" y="65" width="9" height="22" rx="4.5" fill="${breed.body}" stroke="${breed.stroke}" stroke-width="2" />
            <ellipse cx="86" cy="87" rx="5.5" ry="3.5" fill="${breed.paws}" stroke="${breed.stroke}" stroke-width="1.5" />
          </g>

          <ellipse cx="64" cy="58" rx="30" ry="16" fill="${breed.body}" stroke="${breed.stroke}" stroke-width="2" />

          ${patterns}

          <g class="leg-back-a">
            <rect x="42" y="66" width="10" height="23" rx="5" fill="${breed.body}" stroke="${breed.stroke}" stroke-width="2" />
            <ellipse cx="48" cy="89" rx="6" ry="3.8" fill="${breed.paws}" stroke="${breed.stroke}" stroke-width="1.5" />
          </g>

          <g class="leg-front-a">
            <rect x="87" y="66" width="10" height="23" rx="5" fill="${breed.body}" stroke="${breed.stroke}" stroke-width="2" />
            <ellipse cx="93" cy="89" rx="6" ry="3.8" fill="${breed.paws}" stroke="${breed.stroke}" stroke-width="1.5" />
          </g>

          ${ears}

          <circle cx="97" cy="41" r="${headRadius}" fill="${breed.body}" stroke="${breed.stroke}" stroke-width="2" />

          ${headDetails}

          <g class="eyes-open">
            <circle cx="92" cy="39" r="2.7" fill="${breed.leftEye}" />
            <circle cx="104" cy="39" r="2.7" fill="${breed.rightEye}" />
            <circle cx="92.8" cy="38.2" r="0.9" fill="#FFFFFF" />
            <circle cx="104.8" cy="38.2" r="0.9" fill="#FFFFFF" />
          </g>

          <g class="eyes-happy" style="display: none">
            <path d="M89 40 Q92 36 95 40" fill="none" stroke="#3D2C2E" stroke-width="2.2" stroke-linecap="round" />
            <path d="M101 40 Q104 36 107 40" fill="none" stroke="#3D2C2E" stroke-width="2.2" stroke-linecap="round" />
          </g>

          <polygon points="97,43 100,43 98.5,46" fill="#FF8FA3" />
          <path d="M95 47 Q98.5 50 102 47" fill="none" stroke="#5A4244" stroke-width="1.6" stroke-linecap="round" />

          <path d="M85 43 L76 41 M85 46 L76 47" stroke="#7A6767" stroke-width="1.2" stroke-linecap="round" />
          <path d="M109 43 L118 41 M109 46 L118 47" stroke="#7A6767" stroke-width="1.2" stroke-linecap="round" />
        </g>
      </svg>
    `;
  }

  function spawnCats() {
    if (!catsStage) return;
    catsStage.innerHTML = "";
    const stageWidth = window.innerWidth;
    const stageHeight = window.innerHeight;
    const introBreeds = BREED_CATALOG.map(getIntroCatConfig);

    cats = introBreeds.map((breed, index) => {
      const lane = LANE_CONFIGS[index % LANE_CONFIGS.length];
      const el = document.createElement("div");
      el.className = "cat-runner is-running";
      el.dataset.breed = breed.name;

      const flipEl = document.createElement("div");
      flipEl.className = "cat-flip";
      flipEl.innerHTML = createCatSVG(breed);
      el.appendChild(flipEl);

      catsStage.appendChild(el);

      const startX = ((stageWidth + 240) / introBreeds.length) * index - 100;
      const y = (lane.topPct / 100) * stageHeight - 50;

      const catObj = {
        breed,
        el,
        flipEl,
        x: startX,
        y,
        topPct: lane.topPct,
        dir: lane.dir,
        speed: lane.speed,
        scale: lane.scale,
        paused: false,
      };

      applyCatTransform(catObj);
      return catObj;
    });
  }

  function applyCatTransform(cat) {
    cat.el.style.transform = `translate3d(${cat.x}px, ${cat.y}px, 0) scale(${cat.scale})`;
    cat.flipEl.style.transform = `scaleX(${cat.dir})`;
  }

  function animateCats(timestamp) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    const dt = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
    lastFrameTime = timestamp;

    const stageWidth = window.innerWidth;

    for (const cat of cats) {
      if (cat.paused || cat === dragState.hoveredCat) continue;

      cat.x += cat.dir * cat.speed * dt;

      if (cat.dir === 1 && cat.x > stageWidth + 160) {
        cat.x = -170;
      } else if (cat.dir === -1 && cat.x < -170) {
        cat.x = stageWidth + 160;
      }

      applyCatTransform(cat);
    }

    if (dragState.active) {
      updateHoveredCat();
    }

    animationFrameId = requestAnimationFrame(animateCats);
  }

  function getRectIntersectionArea(a, b) {
    const xOverlap = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
    const yOverlap = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    return xOverlap * yOverlap;
  }

  function findCatUnderFood() {
    if (!catFood) return null;
    const foodRect = catFood.getBoundingClientRect();
    let bestCat = null;
    let bestArea = 0;

    for (const cat of cats) {
      const catRect = cat.el.getBoundingClientRect();
      const paddedRect = {
        left: catRect.left - 12,
        right: catRect.right + 12,
        top: catRect.top - 12,
        bottom: catRect.bottom + 12,
      };
      const area = getRectIntersectionArea(foodRect, paddedRect);
      if (area > bestArea) {
        bestArea = area;
        bestCat = cat;
      }
    }

    return bestCat;
  }

  function updateHoveredCat() {
    const match = findCatUnderFood();

    if (dragState.hoveredCat && dragState.hoveredCat !== match) {
      dragState.hoveredCat.el.classList.remove("is-targeted");
    }

    dragState.hoveredCat = match;

    if (match && statusHint) {
      match.el.classList.add("is-targeted");
      statusHint.textContent = `Harika! ${match.breed.name} mamayı bekliyor — bırakın! 🍲`;
    } else if (statusHint) {
      statusHint.textContent = "Mamayı koşan kedilerden birinin üstüne götürün 🐾";
    }
  }

  function spawnHeartsAround(catEl) {
    const rect = catEl.getBoundingClientRect();
    const icons = ["💖", "🐾", "✨", "💛"];
    for (let i = 0; i < 6; i++) {
      const heart = document.createElement("span");
      heart.className = "heart-particle";
      heart.textContent = icons[i % icons.length];
      heart.style.left = `${rect.left + rect.width * (0.2 + Math.random() * 0.6)}px`;
      heart.style.top = `${rect.top + rect.height * (0.15 + Math.random() * 0.3)}px`;
      heart.style.animationDelay = `${i * 90}ms`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1300);
    }
  }

  function clearTransitionTimers() {
    for (const timerId of transitionTimers) {
      clearTimeout(timerId);
    }
    transitionTimers = [];
    isCloudTransitioning = false;
  }

  function runCloudTransition({ paw = "🐾", message, initialDelay = 0, onMidpoint }) {
    if (isCloudTransitioning) return;
    isCloudTransitioning = true;

    if (transitionPaw) transitionPaw.textContent = paw;
    if (transitionText) transitionText.textContent = message;

    cloudCurtain.classList.remove("is-visible", "is-parting");

    transitionTimers.push(
      setTimeout(() => {
        if (cloudCurtain) cloudCurtain.classList.add("is-visible");
      }, initialDelay)
    );

    transitionTimers.push(
      setTimeout(() => {
        if (typeof onMidpoint === "function") onMidpoint();
        if (cloudCurtain) cloudCurtain.classList.add("is-parting");
      }, initialDelay + 1450)
    );

    transitionTimers.push(
      setTimeout(() => {
        if (cloudCurtain) cloudCurtain.classList.remove("is-visible", "is-parting");
        isCloudTransitioning = false;
      }, initialDelay + 4000)
    );
  }

  function feedCatAndOpenSite(cat) {
    if (isSiteUnlocked) return;
    isSiteUnlocked = true;
    clearTransitionTimers();

    for (const c of cats) {
      c.el.classList.remove("is-targeted");
    }

    cat.paused = true;
    cat.el.classList.remove("is-running");
    cat.el.classList.add("is-fed");

    const openEyes = cat.el.querySelector(".eyes-open");
    const happyEyes = cat.el.querySelector(".eyes-happy");
    if (openEyes) openEyes.style.display = "none";
    if (happyEyes) happyEyes.style.display = "block";

    const speech = document.createElement("div");
    speech.className = "cat-speech";
    speech.textContent = `Mırrr! Teşekkürler! (${cat.breed.name})`;
    cat.el.appendChild(speech);

    if (catFood) catFood.classList.add("is-consumed");
    if (statusHint) statusHint.textContent = `${cat.breed.name} karnını doyurdu!`;

    spawnHeartsAround(cat.el);

    runCloudTransition({
      paw: "🐾",
      message: "Hoş geldin! Karnı doyan kedi kapıyı açtı.",
      initialDelay: 650,
      onMidpoint: () => {
        if (mainSite) mainSite.hidden = false;
        if (miniGameView) miniGameView.hidden = true;
        if (profilePageView) profilePageView.hidden = true;
        if (introGate) introGate.classList.add("is-opening");
      },
    });
  }

  function resetFoodPosition() {
    if (!catFood) return;
    catFood.classList.remove("is-dragging");
    if (foodDock) foodDock.classList.remove("is-dragging");
    catFood.style.left = "";
    catFood.style.top = "";
  }

  function onPointerDown(event) {
    if (isSiteUnlocked || !catFood) return;
    event.preventDefault();

    const rect = catFood.getBoundingClientRect();
    dragState.active = true;
    dragState.pointerId = event.pointerId;
    dragState.offsetX = event.clientX - rect.left;
    dragState.offsetY = event.clientY - rect.top;

    catFood.classList.add("is-dragging");
    if (foodDock) foodDock.classList.add("is-dragging");
    catFood.style.left = `${rect.left}px`;
    catFood.style.top = `${rect.top}px`;

    catFood.setPointerCapture(event.pointerId);
    updateHoveredCat();
  }

  function onPointerMove(event) {
    if (!dragState.active || event.pointerId !== dragState.pointerId || !catFood) return;

    const newLeft = event.clientX - dragState.offsetX;
    const newTop = event.clientY - dragState.offsetY;
    catFood.style.left = `${newLeft}px`;
    catFood.style.top = `${newTop}px`;

    updateHoveredCat();
  }

  function onPointerUp(event) {
    if (!dragState.active || event.pointerId !== dragState.pointerId) return;

    const targetCat = findCatUnderFood();
    dragState.active = false;
    dragState.pointerId = null;

    if (dragState.hoveredCat) {
      dragState.hoveredCat.el.classList.remove("is-targeted");
      dragState.hoveredCat = null;
    }

    if (targetCat) {
      feedCatAndOpenSite(targetCat);
    } else {
      resetFoodPosition();
      if (statusHint) statusHint.textContent = "Mamayı koşan kedilerden birinin üstüne bırakın 🐾";
    }
  }

  function resetIntro() {
    stopMiniGame();
    clearTransitionTimers();
    isSiteUnlocked = false;
    if (mainSite) mainSite.hidden = true;
    if (miniGameView) miniGameView.hidden = true;
    if (profilePageView) profilePageView.hidden = true;
    if (introGate) introGate.classList.remove("is-opening");
    if (cloudCurtain) cloudCurtain.classList.remove("is-visible", "is-parting");
    if (catFood) catFood.classList.remove("is-consumed");
    resetFoodPosition();
    if (statusHint) statusHint.textContent = "Mamayı tutup bir kedinin üstüne sürükleyin ve bırakın 🐾";
    lastFrameTime = 0;
    spawnCats();
  }

  // ---------------- FARE YAKALAMA MİNİ OYUNU (SEVİYE = KEDİ TÜRÜ) ----------------
  const gameState = {
    active: false,
    sleeping: false,
    rafId: null,
    lastTime: 0,
    score: 0,
    level: 1,
    energy: 100,
    toastTimer: null,
    cat: { x: 140, y: 180, dir: 1, w: 112, h: 84 },
    mouse: { x: 460, y: 240, vx: 150, vy: 110, dir: 1, w: 64, h: 44, wanderTimer: 0 },
    keys: { up: false, down: false, left: false, right: false },
  };

  function getBreedForLevel(level) {
    const idx = Math.max(0, level - 1) % BREED_CATALOG.length;
    return BREED_CATALOG[idx];
  }

  function getShortBreedName(fullName) {
    return fullName.replace(/\s*\(.*?\)\s*/g, "").trim();
  }

  function applyBreedToPlayerCat(level, showToast = false) {
    const breed = getBreedForLevel(level);
    const shortName = getShortBreedName(breed.name);

    if (playerCatFlipEl) {
      playerCatFlipEl.innerHTML = createCatSVG(breed.visual);
    }

    if (levelCounterEl) {
      levelCounterEl.textContent = String(level);
    }
    if (activeBreedLabelEl) {
      activeBreedLabelEl.textContent = shortName;
    }

    setPlayerCatEyes(gameState.sleeping ? "sleep" : "open");

    if (showToast && levelUpToastEl) {
      if (gameState.toastTimer) clearTimeout(gameState.toastTimer);
      levelUpToastEl.textContent = `Seviye ${level}: ${shortName}! 🐾`;
      levelUpToastEl.hidden = false;
      gameState.toastTimer = setTimeout(() => {
        if (levelUpToastEl) levelUpToastEl.hidden = true;
      }, 1700);
    }
  }

  function setPlayerCatEyes(mode) {
    if (!playerCatEl) return;
    const openEyes = playerCatEl.querySelector(".eyes-open");
    const happyEyes = playerCatEl.querySelector(".eyes-happy");
    if (!openEyes || !happyEyes) return;

    if (mode === "sleep") {
      openEyes.style.display = "none";
      happyEyes.style.display = "block";
    } else {
      openEyes.style.display = "block";
      happyEyes.style.display = "none";
    }
  }

  function updateEnergyUI() {
    const rounded = Math.max(0, Math.ceil(gameState.energy));
    if (energyLabelEl) {
      if (rounded <= 0) {
        energyLabelEl.textContent = "😴 Enerji: %0 (Uyudu)";
      } else if (rounded < 35) {
        energyLabelEl.textContent = `🥱 Yoruluyor: %${rounded}`;
      } else {
        energyLabelEl.textContent = `⚡ Enerji: %${rounded}`;
      }
    }

    if (energyFillEl) {
      energyFillEl.style.width = `${rounded}%`;
      energyFillEl.classList.toggle("is-tired", rounded > 0 && rounded < 45);
      energyFillEl.classList.toggle("is-exhausted", rounded === 0);
    }

    if (playerCatEl) {
      playerCatEl.classList.toggle("is-tired", rounded > 0 && rounded < 40);
    }
  }

  function spawnMouseFarFromCat(arenaW, arenaH) {
    let bestX = arenaW * 0.72;
    let bestY = arenaH * 0.5;
    let bestDist = -1;

    for (let i = 0; i < 8; i++) {
      const candidateX = 30 + Math.random() * Math.max(40, arenaW - gameState.mouse.w - 60);
      const candidateY = 30 + Math.random() * Math.max(40, arenaH - gameState.mouse.h - 60);
      const dist = Math.hypot(candidateX - gameState.cat.x, candidateY - gameState.cat.y);
      if (dist > bestDist) {
        bestDist = dist;
        bestX = candidateX;
        bestY = candidateY;
      }
    }

    gameState.mouse.x = bestX;
    gameState.mouse.y = bestY;
    const angle = Math.random() * Math.PI * 2;
    const baseSpeed = 165 + Math.min((gameState.level - 1) * 10, 110);
    gameState.mouse.vx = Math.cos(angle) * baseSpeed;
    gameState.mouse.vy = Math.sin(angle) * baseSpeed;
  }

  function renderGameEntities() {
    if (playerCatEl && playerCatFlipEl) {
      playerCatEl.style.transform = `translate3d(${gameState.cat.x}px, ${gameState.cat.y}px, 0)`;
      playerCatFlipEl.style.transform = `scaleX(${gameState.cat.dir})`;
    }
    if (gameMouseEl && gameMouseFlipEl) {
      gameMouseEl.style.transform = `translate3d(${gameState.mouse.x}px, ${gameState.mouse.y}px, 0)`;
      gameMouseFlipEl.style.transform = `scaleX(${gameState.mouse.dir})`;
    }
  }

  function triggerCatSleep() {
    gameState.active = false;
    gameState.sleeping = true;
    gameState.energy = 0;
    updateEnergyUI();

    const finalBreed = getShortBreedName(getBreedForLevel(gameState.level).name);

    if (playerCatEl) {
      playerCatEl.classList.remove("is-running", "is-tired");
      playerCatEl.classList.add("is-sleeping");
    }
    if (levelUpToastEl) levelUpToastEl.hidden = true;
    if (sleepZzzEl) sleepZzzEl.hidden = false;
    setPlayerCatEyes("sleep");

    if (gameOverSummary) {
      gameOverSummary.innerHTML = `<strong>Seviye ${gameState.level} (${finalBreed})</strong> olarak toplam <strong>${gameState.score}</strong> fare yakaladın.`;
    }
    if (gameOverOverlay) {
      gameOverOverlay.hidden = false;
    }
  }

  function startMiniGame() {
    if (!gameArena) return;
    stopMiniGame();

    const rect = gameArena.getBoundingClientRect();
    const arenaW = Math.max(320, rect.width || window.innerWidth - 40);
    const arenaH = Math.max(260, rect.height || window.innerHeight - 180);

    gameState.active = true;
    gameState.sleeping = false;
    gameState.lastTime = 0;
    gameState.score = 0;
    gameState.level = 1;
    gameState.energy = 100;
    gameState.keys = { up: false, down: false, left: false, right: false };

    gameState.cat.x = Math.max(24, arenaW * 0.22);
    gameState.cat.y = Math.max(24, arenaH * 0.45);
    gameState.cat.dir = 1;

    if (catchCounterEl) catchCounterEl.textContent = "0";
    if (gameOverOverlay) gameOverOverlay.hidden = true;
    if (sleepZzzEl) sleepZzzEl.hidden = true;
    if (levelUpToastEl) levelUpToastEl.hidden = true;
    if (playerCatEl) {
      playerCatEl.classList.remove("is-sleeping", "is-tired", "is-running");
    }

    applyBreedToPlayerCat(1, false);
    updateEnergyUI();

    spawnMouseFarFromCat(arenaW, arenaH);
    renderGameEntities();

    gameState.rafId = requestAnimationFrame(updateMiniGame);
  }

  function stopMiniGame() {
    gameState.active = false;
    if (gameState.rafId) {
      cancelAnimationFrame(gameState.rafId);
      gameState.rafId = null;
    }
    if (gameState.toastTimer) {
      clearTimeout(gameState.toastTimer);
      gameState.toastTimer = null;
    }
  }

  function updateMiniGame(timestamp) {
    if (!gameState.active || !gameArena) return;

    if (!gameState.lastTime) gameState.lastTime = timestamp;
    const dt = Math.min((timestamp - gameState.lastTime) / 1000, 0.05);
    gameState.lastTime = timestamp;

    const arenaW = gameArena.clientWidth;
    const arenaH = gameArena.clientHeight;

    let moveX = 0;
    let moveY = 0;
    if (gameState.keys.left) moveX -= 1;
    if (gameState.keys.right) moveX += 1;
    if (gameState.keys.up) moveY -= 1;
    if (gameState.keys.down) moveY += 1;

    const isMoving = moveX !== 0 || moveY !== 0;
    if (playerCatEl) {
      playerCatEl.classList.toggle("is-running", isMoving);
    }

    if (isMoving) {
      const len = Math.hypot(moveX, moveY);
      moveX /= len;
      moveY /= len;

      const fatigueFactor = 0.58 + 0.42 * (gameState.energy / 100);
      const catSpeed = 305 * fatigueFactor;

      gameState.cat.x += moveX * catSpeed * dt;
      gameState.cat.y += moveY * catSpeed * dt;

      if (moveX > 0.05) gameState.cat.dir = 1;
      if (moveX < -0.05) gameState.cat.dir = -1;

      gameState.cat.x = Math.max(8, Math.min(arenaW - gameState.cat.w - 8, gameState.cat.x));
      gameState.cat.y = Math.max(8, Math.min(arenaH - gameState.cat.h - 8, gameState.cat.y));

      gameState.energy -= 11.5 * dt;
    } else {
      gameState.energy -= 2.2 * dt;
    }

    if (gameState.energy <= 0) {
      renderGameEntities();
      triggerCatSleep();
      return;
    }

    updateEnergyUI();

    const catCenterX = gameState.cat.x + gameState.cat.w * 0.5;
    const catCenterY = gameState.cat.y + gameState.cat.h * 0.5;
    const mouseCenterX = gameState.mouse.x + gameState.mouse.w * 0.5;
    const mouseCenterY = gameState.mouse.y + gameState.mouse.h * 0.5;

    const awayX = mouseCenterX - catCenterX;
    const awayY = mouseCenterY - catCenterY;
    const distToCat = Math.hypot(awayX, awayY);

    gameState.mouse.wanderTimer -= dt;
    if (gameState.mouse.wanderTimer <= 0) {
      gameState.mouse.wanderTimer = 0.55 + Math.random() * 0.7;
      const randomAngle = Math.random() * Math.PI * 2;
      gameState.mouse.vx += Math.cos(randomAngle) * 90;
      gameState.mouse.vy += Math.sin(randomAngle) * 90;
    }

    if (distToCat < 240 && distToCat > 1) {
      const fleeStrength = (1 - distToCat / 240) * 520;
      gameState.mouse.vx += (awayX / distToCat) * fleeStrength * dt;
      gameState.mouse.vy += (awayY / distToCat) * fleeStrength * dt;
    }

    const maxMouseSpeed = 235 + Math.min((gameState.level - 1) * 10, 115);
    const currentMouseSpeed = Math.hypot(gameState.mouse.vx, gameState.mouse.vy);
    if (currentMouseSpeed > maxMouseSpeed) {
      gameState.mouse.vx = (gameState.mouse.vx / currentMouseSpeed) * maxMouseSpeed;
      gameState.mouse.vy = (gameState.mouse.vy / currentMouseSpeed) * maxMouseSpeed;
    } else if (currentMouseSpeed < 120 && currentMouseSpeed > 0.1) {
      gameState.mouse.vx = (gameState.mouse.vx / currentMouseSpeed) * 120;
      gameState.mouse.vy = (gameState.mouse.vy / currentMouseSpeed) * 120;
    }

    gameState.mouse.x += gameState.mouse.vx * dt;
    gameState.mouse.y += gameState.mouse.vy * dt;

    const pad = 12;
    if (gameState.mouse.x <= pad) {
      gameState.mouse.x = pad;
      gameState.mouse.vx = Math.abs(gameState.mouse.vx);
    } else if (gameState.mouse.x >= arenaW - gameState.mouse.w - pad) {
      gameState.mouse.x = arenaW - gameState.mouse.w - pad;
      gameState.mouse.vx = -Math.abs(gameState.mouse.vx);
    }

    if (gameState.mouse.y <= pad) {
      gameState.mouse.y = pad;
      gameState.mouse.vy = Math.abs(gameState.mouse.vy);
    } else if (gameState.mouse.y >= arenaH - gameState.mouse.h - pad) {
      gameState.mouse.y = arenaH - gameState.mouse.h - pad;
      gameState.mouse.vy = -Math.abs(gameState.mouse.vy);
    }

    if (Math.abs(gameState.mouse.vx) > 8) {
      gameState.mouse.dir = gameState.mouse.vx >= 0 ? 1 : -1;
    }

    const updatedMouseCenterX = gameState.mouse.x + gameState.mouse.w * 0.5;
    const updatedMouseCenterY = gameState.mouse.y + gameState.mouse.h * 0.5;
    const catchDist = Math.hypot(updatedMouseCenterX - catCenterX, updatedMouseCenterY - catCenterY);

    if (catchDist < 54) {
      gameState.score += 1;
      gameState.level += 1;
      if (catchCounterEl) catchCounterEl.textContent = String(gameState.score);

      applyBreedToPlayerCat(gameState.level, true);

      gameState.energy = Math.min(100, gameState.energy + 28);
      updateEnergyUI();

      if (playerCatEl) spawnHeartsAround(playerCatEl);
      spawnMouseFarFromCat(arenaW, arenaH);
    }

    renderGameEntities();
    gameState.rafId = requestAnimationFrame(updateMiniGame);
  }

  function openMiniGameWithClouds() {
    clearTransitionTimers();
    runCloudTransition({
      paw: "🐭",
      message: "Oyun başlıyor! Fareleri yakala, yeni kedi türlerini aç!",
      initialDelay: 0,
      onMidpoint: () => {
        if (mainSite) mainSite.hidden = true;
        if (profilePageView) profilePageView.hidden = true;
        if (miniGameView) miniGameView.hidden = false;
        startMiniGame();
      },
    });
  }

  function returnToCatalogWithClouds() {
    stopMiniGame();
    clearTransitionTimers();
    runCloudTransition({
      paw: "🐾",
      message: "Kedi Irkları Kataloğuna dönülüyor...",
      initialDelay: 0,
      onMidpoint: () => {
        if (miniGameView) miniGameView.hidden = true;
        if (profilePageView) profilePageView.hidden = true;
        if (mainSite) mainSite.hidden = false;
      },
    });
  }

  function handleKeyChange(event, isPressed) {
    if (!miniGameView || miniGameView.hidden) return;
    const key = event.key.toLowerCase();

    if (key === "arrowup" || key === "w") {
      event.preventDefault();
      gameState.keys.up = isPressed;
    } else if (key === "arrowdown" || key === "s") {
      event.preventDefault();
      gameState.keys.down = isPressed;
    } else if (key === "arrowleft" || key === "a") {
      event.preventDefault();
      gameState.keys.left = isPressed;
    } else if (key === "arrowright" || key === "d") {
      event.preventDefault();
      gameState.keys.right = isPressed;
    }
  }

  window.addEventListener("keydown", (event) => handleKeyChange(event, true));
  window.addEventListener("keyup", (event) => handleKeyChange(event, false));

  for (const btn of dpadButtons) {
    const dir = btn.dataset.dir;
    if (!dir) continue;
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      gameState.keys[dir] = true;
    });
    btn.addEventListener("pointerup", () => {
      gameState.keys[dir] = false;
    });
    btn.addEventListener("pointerleave", () => {
      gameState.keys[dir] = false;
    });
    btn.addEventListener("pointercancel", () => {
      gameState.keys[dir] = false;
    });
  }

  if (openGameBtn) openGameBtn.addEventListener("click", openMiniGameWithClouds);
  if (backToCatalogBtn) backToCatalogBtn.addEventListener("click", returnToCatalogWithClouds);
  if (gameOverBackBtn) gameOverBackBtn.addEventListener("click", returnToCatalogWithClouds);
  if (restartGameBtn) restartGameBtn.addEventListener("click", startMiniGame);

  if (catFood) {
    catFood.addEventListener("pointerdown", onPointerDown);
    catFood.addEventListener("pointermove", onPointerMove);
    catFood.addEventListener("pointerup", onPointerUp);
    catFood.addEventListener("pointercancel", onPointerUp);
  }
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", resetIntro);
  }

  window.addEventListener("resize", () => {
    const stageHeight = window.innerHeight;
    for (const cat of cats) {
      cat.y = (cat.topPct / 100) * stageHeight - 50;
      applyCatTransform(cat);
    }
  });

  function renderBreeds() {
    if (!breedsList) return;
    breedsList.innerHTML = "";

    for (const item of BREED_CATALOG) {
      const card = document.createElement("article");
      card.className = "breed-card";
      card.id = `breed-${item.id}`;

      const illustration = document.createElement("div");
      illustration.className = "breed-illustration";
      illustration.setAttribute("aria-hidden", "true");
      illustration.innerHTML = createCatSVG(item.visual);

      const info = document.createElement("div");
      info.className = "breed-info";

      const traitsHTML = item.traits
        .map(
          (trait) =>
            `<li class="breed-trait"><strong>${trait.label}:</strong> ${trait.value}</li>`
        )
        .join("");

      info.innerHTML = `
        <div class="breed-title-row">
          <h2>${item.name}</h2>
          <span class="breed-origin">${item.origin}</span>
        </div>
        <p class="breed-desc">${item.description}</p>
        <ul class="breed-traits">${traitsHTML}</ul>
      `;

      card.appendChild(illustration);
      card.appendChild(info);
      breedsList.appendChild(card);
    }
  }

  spawnCats();
  renderBreeds();
  animationFrameId = requestAnimationFrame(animateCats);
})();