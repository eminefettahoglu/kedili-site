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

  const profilePageView = document.getElementById("profile-page-view");
  const mapPageView = document.getElementById("map-page-view");
  const eventsPageView = document.getElementById("events-page-view");
  const bowlPageView = document.getElementById("bowl-page-view");
  const boxPageView = document.getElementById("box-page-view");
  const quizPageView = document.getElementById("quiz-page-view");
  const builderPageView = document.getElementById("builder-page-view");
  const carePageView = document.getElementById("care-page-view");
  const miniGameView = document.getElementById("mini-game-view");

  const ALL_OVERLAY_VIEWS = [mainSite, profilePageView, mapPageView, eventsPageView, bowlPageView, boxPageView, quizPageView, builderPageView, carePageView, miniGameView];

  const openProfileBtn = document.getElementById("open-profile-btn");
  const openMapBtn = document.getElementById("open-map-btn");
  const openEventsBtn = document.getElementById("open-events-btn");
  const openBowlBtn = document.getElementById("open-bowl-btn");
  const openBoxBtn = document.getElementById("open-box-btn");
  const openQuizBtn = document.getElementById("open-quiz-btn");
  const openBuilderBtn = document.getElementById("open-builder-btn");
  const openCareBtn = document.getElementById("open-care-btn");
  const openGameBtn = document.getElementById("open-game-btn");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const langToggleBtn = document.getElementById("lang-toggle-btn");
  const laserToggleBtn = document.getElementById("laser-toggle-btn");
  const laserDotEl = document.getElementById("laser-dot");
  const jumpSiameseBtn = document.getElementById("jump-siamese-btn");

  const sideCatWidget = document.getElementById("side-cat-widget");
  const sideCatBtn = document.getElementById("side-cat-btn");
  const sideCatBubble = document.getElementById("side-cat-bubble");

  const backToCatalogBtn = document.getElementById("back-to-catalog-btn");
  const gameOverBackBtn = document.getElementById("game-over-back-btn");
  const restartGameBtn = document.getElementById("restart-game-btn");
  const gameArena = document.getElementById("game-arena");
  const playerCatEl = document.getElementById("player-cat");
  const playerCatFlipEl = document.getElementById("player-cat-flip");
  const levelUpToastEl = document.getElementById("level-up-toast");
  const sleepZzzEl = document.getElementById("sleep-zzz");
  const gameMouseEl = document.getElementById("game-mouse");
  const levelCounterEl = document.getElementById("level-counter");
  const activeBreedLabelEl = document.getElementById("active-breed-label");
  const catchCounterEl = document.getElementById("catch-counter");
  const energyLabelEl = document.getElementById("energy-label");
  const energyFillEl = document.getElementById("energy-fill");
  const gameOverOverlay = document.getElementById("game-over-overlay");
  const gameOverSummary = document.getElementById("game-over-summary");
  const dpadButtons = document.querySelectorAll(".dpad-btn");

  // TÜRKÇE / İNGİLİZCE DİL SÖZLÜĞÜ
  let currentLang = "tr";
  const I18N = {
    tr: {
      intro_title: "Merhaba :)",
      intro_sub: "Hoş geldiniz! Siteye girmek için aşağıdaki kedi mamasını koşan kedilerden birine götürüp besleyin.",
      slot_hint: "Mama burada",
      food_label: "Kedi Maması",
      status_hint: "Mamayı tutup bir kedinin üstüne sürükleyin ve bırakın 🐾",
      brand: "Kedili Site",
      nav_map: "🗺️ Harita",
      nav_events: "🎟️ Etkinlik",
      nav_bowl: "🥛 Kase",
      nav_box: "📦 Kutu",
      nav_quiz: "🧩 Test",
      nav_builder: "🎨 Tasarla",
      nav_care: "🩺 Bakım",
      nav_game: "🐭 Oyun",
      nav_laser: "🔴 Lazer",
      catalog_badge: "🐾 Kedi Dünyası",
      catalog_title: "Kedi Irkları ve Özellikleri",
      catalog_sub: "Farklı kedi ırklarını incele; üst menüden Lazer modunu açarsan tüm kedilerin gözleri seni takip eder!",
      back_catalog: "← Kataloğa Dön",
      profile_title: "👤 Bilgilerim",
      profile_tag: "✨ Ziyaretçi Profili",
      go_siamese: "🩵 Siyam Kedisi Kartına Git",
      profile_intro: "Siteyi açan kişinin bilgileri ve iletişim bağlantıları:",
      lbl_name: "İsim",
      lbl_age: "Yaş",
      lbl_major: "Okuduğu Bölüm",
      lbl_uni: "Üniversite",
      lbl_fav: "En Sevdiği Kedi Türü",
      map_title: "🗺️ İstanbul Kedi Haritası",
      map_reset: "Haritayı Ortala",
      filter_all: "Tümü",
      filter_coast: "🌊 Sahiller",
      filter_park: "🌳 Parklar",
      filter_street: "🏘️ Tarihi Sokaklar",
      events_title: "🎟️ Kedi Etkinlikleri & Bilet Fiyatları",
      efilter_free: "🎁 Ücretsiz",
      efilter_workshop: "🎨 Atölye",
      efilter_exhibit: "🖼️ Sergi & Kafe",
      events_note: "Not: Fiyatlar bilgilendirme amaçlı güncel yaklaşık aralıklardır; etkinliğe gitmeden önce mekan duyurularını kontrol etmek iyi olur.",
      bowl_title: "🥛 İnteraktif Süt / Mama Kasesi",
      bowl_empty: "Kaseyi Boşalt",
      bowl_milk: "🥛 Süt Doldur",
      bowl_food: "🍲 Kuru Mama Doldur",
      bowl_hint: "Butona basılı tut ve kaseyi tam %100 doldur (taşırırsan kedi kızar! 😾)",
      bowl_hold_btn: "Basılı Tut ve Doldur ⬇️",
      bowl_perfect: "Mükemmel! Tam kıvamında doldu, mırıl mırıl...",
      bowl_overflow: "Eyvah taşırdın! Kedi kızdı ve pati atıyor! 🐾",
      bowl_reset_msg: "Kase tertemiz ve sıfırlandı! Yeniden doldurabilirsin.",
      box_title: "📦 Sürpriz Kedi Kutusu",
      box_close: "Kutuyu Kapat",
      box_sub: "Kediler kutulara bayılır! Aşağıdaki kutuya her tıkladığında açılıp kapanır ve sana günün sözünü / alıntısını verir.",
      box_label: "📦 KEDİ",
      quiz_title: "🧩 Bugün Hangi Kedisin?",
      quiz_restart: "Yeniden Çöz",
      builder_title: "🎨 Kendi Kedini Tasarla",
      builder_random: "🎲 Rastgele Oluştur",
      builder_name: "İsim Öner",
      care_title: "🩺 Kedi Bakımı & İlk Yardım",
      game_over_title: "Kedi Çok Yoruldu ve Uyudu!",
      game_replay: "Tekrar Oyna",
      game_hint: "Yön Tuşları veya W A S D ile oyna.",
    },
    en: {
      intro_title: "Hello :)",
      intro_sub: "Welcome! Drag the cat food below to one of the running cats to feed it and enter the site.",
      slot_hint: "Food here",
      food_label: "Cat Food",
      status_hint: "Drag and drop the food onto a running cat 🐾",
      brand: "Cat World",
      nav_map: "🗺️ Map",
      nav_events: "🎟️ Events",
      nav_bowl: "🥛 Bowl",
      nav_box: "📦 Box",
      nav_quiz: "🧩 Quiz",
      nav_builder: "🎨 Builder",
      nav_care: "🩺 Care",
      nav_game: "🐭 Game",
      nav_laser: "🔴 Laser",
      catalog_badge: "🐾 Cat World",
      catalog_title: "Cat Breeds & Traits",
      catalog_sub: "Explore different cat breeds; turn on Laser mode in the top menu and watch all cats follow your cursor!",
      back_catalog: "← Back to Catalog",
      profile_title: "👤 My Profile",
      profile_tag: "✨ Visitor Profile",
      go_siamese: "🩵 Jump to Siamese Cat",
      profile_intro: "Creator information and contact links:",
      lbl_name: "Name",
      lbl_age: "Age",
      lbl_major: "Department",
      lbl_uni: "University",
      lbl_fav: "Favorite Cat Breed",
      map_title: "🗺️ Istanbul Cat Map",
      map_reset: "Center Map",
      filter_all: "All",
      filter_coast: "🌊 Coasts",
      filter_park: "🌳 Parks",
      filter_street: "🏘️ Historic Streets",
      events_title: "🎟️ Cat Events & Ticket Prices",
      efilter_free: "🎁 Free",
      efilter_workshop: "🎨 Workshops",
      efilter_exhibit: "🖼️ Exhibits & Cafes",
      events_note: "Note: Prices are approximate ranges for reference; please check venue announcements before attending.",
      bowl_title: "🥛 Interactive Milk / Food Bowl",
      bowl_empty: "Empty Bowl",
      bowl_milk: "🥛 Pour Milk",
      bowl_food: "🍲 Pour Kibble",
      bowl_hint: "Hold the button to fill the bowl to 100% (overflow makes the cat angry! 😾)",
      bowl_hold_btn: "Hold to Pour ⬇️",
      bowl_perfect: "Purr-fect! Filled right to the brim...",
      bowl_overflow: "Oops, you spilled it! The cat is angry! 🐾",
      bowl_reset_msg: "The bowl is clean and reset! Fill it again.",
      box_title: "📦 Surprise Cat Box",
      box_close: "Close Box",
      box_sub: "Cats love boxes! Click the box to toggle it open/closed and get a daily quote.",
      box_label: "📦 CAT",
      quiz_title: "🧩 Which Cat Are You Today?",
      quiz_restart: "Retake Quiz",
      builder_title: "🎨 Design Your Own Cat",
      builder_random: "🎲 Randomize",
      builder_name: "Suggest Name",
      care_title: "🩺 Cat Care & First Aid",
      game_over_title: "The Cat Got Tired and Fell Asleep!",
      game_replay: "Play Again",
      game_hint: "Play with Arrow Keys or W A S D.",
    },
  };

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    if (langToggleBtn) langToggleBtn.textContent = lang.toUpperCase();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    renderEvents();
  }

  langToggleBtn?.addEventListener("click", () => {
    const next = currentLang === "tr" ? "en" : "tr";
    applyLanguage(next);
    showSideBubble(next === "en" ? "Meow! Now in English! 🌍" : "Miyav! Şimdi Türkçe! 🐾", false);
  });

  const BREED_CATALOG = [
    { id: "van-kedisi", name: "Van Kedisi", origin: "Türkiye (Van)", description: "Bembeyaz ipeksi kürkü ve bir gözü mavi, diğer gözü kehribar olabilen bakışlarıyla ünlüdür. Suyu çok sever.", traits: [{ label: "Karakter", value: "Oyuncu, zeki ve enerjik" }, { label: "Tüy Yapısı", value: "Yarı uzun, yumuşak" }], visual: { body: "#FFFFFF", belly: "#FFF8F2", earOuter: "#FFFFFF", earInner: "#FFAEBE", tail: "#FFFFFF", paws: "#FFFFFF", stroke: "#D7C9BE", leftEye: "#38BDF8", rightEye: "#F59E0B", pattern: "none", fluffy: true } },
    { id: "ankara-kedisi", name: "Ankara Kedisi (Turkish Angora)", origin: "Türkiye (Ankara)", description: "Zarif yapısı ve ipek gibi uzun beyaz tüyleriyle dünyanın en eski doğal kedi ırklarındandır.", traits: [{ label: "Karakter", value: "Sosyal, zeki ve konuşkan" }, { label: "Tüy Yapısı", value: "Uzun ve ipeksi" }], visual: { body: "#FFFDFB", belly: "#FFF7EF", earOuter: "#FFFDFB", earInner: "#FFB8C8", tail: "#FFFDFB", paws: "#FFFDFB", stroke: "#CFC3B8", leftEye: "#10B981", rightEye: "#10B981", pattern: "none", fluffy: true, earStyle: "tufted" } },
    { id: "tekir", name: "Tekir (Anadolu Tekiri)", origin: "Doğal Irk", description: "Alnındaki 'M' deseni ve çizgileriyle sokaklarımızın en tanıdık dostudur.", traits: [{ label: "Karakter", value: "Meraklı ve uyumlu" }, { label: "Tüy Yapısı", value: "Kısa ve sık" }], visual: { body: "#9E978E", belly: "#E6E0D8", earOuter: "#8C847B", earInner: "#F2A7B5", tail: "#8C847B", paws: "#DDD5CB", stroke: "#5A534C", leftEye: "#4A7C59", rightEye: "#4A7C59", pattern: "tabby" } },
    { id: "british-shorthair", name: "British Shorthair", origin: "Birleşik Krallık", description: "Dolgun yanakları, kadifemsi kürkü ve büyük bakır gözleriyle tanınır.", traits: [{ label: "Karakter", value: "Sakin ve uysal" }, { label: "Tüy Yapısı", value: "Kısa ve peluş dokulu" }], visual: { body: "#818D9D", belly: "#9AA5B4", earOuter: "#737F8F", earInner: "#E0A8B4", tail: "#737F8F", paws: "#818D9D", stroke: "#4C5563", leftEye: "#D97706", rightEye: "#D97706", pattern: "none", cheeks: true } },
    { id: "scottish-fold", name: "Scottish Fold", origin: "İskoçya", description: "Öne kıvrılmış minik kulaklarıyla baykuşa benzeyen sevimli bir yüze sahiptir.", traits: [{ label: "Karakter", value: "Tatlı huylu ve sessiz" }, { label: "Tüy Yapısı", value: "Kısa ve yumuşak" }], visual: { body: "#C9C2BC", belly: "#E7E1DC", earOuter: "#B8B0AA", earInner: "#E5B2BE", tail: "#B8B0AA", paws: "#DDD7D2", stroke: "#7A726C", leftEye: "#D97706", rightEye: "#D97706", pattern: "none", earStyle: "folded", cheeks: true } },
    { id: "siyam-kedisi", name: "Siyam Kedisi", origin: "Tayland (Siyam)", description: "Koyu yüz maskesi, kulakları, patileri ve safir mavisi gözleriyle çok konuşkan ve bağlı bir dosttur.", traits: [{ label: "Karakter", value: "Konuşkan, sosyal ve bağlı" }, { label: "Göz Rengi", value: "Canlı safir mavisi" }], visual: { body: "#F3E3CE", belly: "#FAF0E4", earOuter: "#5C4033", earInner: "#C89D8C", tail: "#5C4033", paws: "#5C4033", stroke: "#8C6D58", leftEye: "#2563EB", rightEye: "#2563EB", pattern: "siamese", earStyle: "tufted" } },
    { id: "sarman", name: "Sarman (Turuncu-Beyaz)", origin: "Doğal Varyasyon", description: "Sıcak turuncu-beyaz tüyleriyle çok cana yakın ve neşeli tavırlarıyla bilinir.", traits: [{ label: "Karakter", value: "Cana yakın ve neşeli" }, { label: "Enerji", value: "Orta-yüksek" }], visual: { body: "#F58A38", belly: "#FFFFFF", earOuter: "#F58A38", earInner: "#FFB5C2", tail: "#F58A38", paws: "#FFFFFF", stroke: "#C7631C", leftEye: "#3E2723", rightEye: "#3E2723", pattern: "orangeWhite" } },
    { id: "bengal-kedisi", name: "Bengal Kedisi", origin: "ABD (Melez Irk)", description: "Leoparları andıran benekli kürküne rağmen ev ortamında oldukça sevecendir.", traits: [{ label: "Karakter", value: "Atletik ve maceracı" }, { label: "Göz Rengi", value: "Zümrüt yeşili" }], visual: { body: "#E39A45", belly: "#FBE6C6", earOuter: "#D4842E", earInner: "#F2A7B5", tail: "#C97524", paws: "#F4CFA0", stroke: "#8C4A19", leftEye: "#16A34A", rightEye: "#16A34A", pattern: "bengal" } },
    { id: "maine-coon", name: "Maine Coon", origin: "ABD (Maine)", description: "İri yapısına rağmen son derece nazik ve sabırlı 'nazik dev' kedi ırkıdır.", traits: [{ label: "Karakter", value: "Nazik ve sadık" }, { label: "Tüy Yapısı", value: "Uzun ve yoğun" }], visual: { body: "#8C6D53", belly: "#E6D7C5", earOuter: "#735740", earInner: "#F2A7B5", tail: "#735740", paws: "#E6D7C5", stroke: "#4D3928", leftEye: "#D97706", rightEye: "#D97706", pattern: "tabby", fluffy: true, earStyle: "tufted", cheeks: true } },
    { id: "ragdoll", name: "Ragdoll", origin: "ABD (Kaliforniya)", description: "Kucakta gevşek duruşu ve masmavi gözleriyle bilinen iri ve sakin bir kedi ırkıdır.", traits: [{ label: "Karakter", value: "Sakin ve kucak dostu" }, { label: "Göz Rengi", value: "Safir mavisi" }], visual: { body: "#F7F2EC", belly: "#FFFFFF", earOuter: "#6E584F", earInner: "#E8A8B5", tail: "#6E584F", paws: "#FFFFFF", stroke: "#8A7268", leftEye: "#2563EB", rightEye: "#2563EB", pattern: "siamese", fluffy: true } },
    { id: "rus-mavisi", name: "Rus Mavisi (Russian Blue)", origin: "Rusya", description: "Gümüş uçlu mavi-gri kürkü ve zümrüt yeşili gözleriyle zarif bir kedidir.", traits: [{ label: "Karakter", value: "Zarif ve sakin" }, { label: "Göz Rengi", value: "Zümrüt yeşili" }], visual: { body: "#6F839B", belly: "#8397AE", earOuter: "#62758C", earInner: "#D99AA8", tail: "#62758C", paws: "#6F839B", stroke: "#435263", leftEye: "#16A34A", rightEye: "#16A34A", pattern: "none" } },
    { id: "smokin-kedi", name: "Smokin Kedi (Tuxedo)", origin: "Doğal Varyasyon", description: "Siyah tüyleri üzerindeki beyaz göğüs önlüğü ve patileriyle çok zeki bir kedidir.", traits: [{ label: "Karakter", value: "Oyuncu ve zeki" }, { label: "Göz Rengi", value: "Altın sarısı" }], visual: { body: "#2F3136", belly: "#FFFFFF", earOuter: "#2F3136", earInner: "#F29CAC", tail: "#2F3136", paws: "#FFFFFF", stroke: "#1B1D21", leftEye: "#FBBF24", rightEye: "#FBBF24", pattern: "tuxedo" } },
  ];

  const LANE_CONFIGS = [
    { topPct: 10, dir: 1, speed: 122, scale: 0.74 }, { topPct: 16, dir: -1, speed: 146, scale: 0.78 },
    { topPct: 22, dir: 1, speed: 134, scale: 0.82 }, { topPct: 28, dir: -1, speed: 155, scale: 0.86 },
    { topPct: 56, dir: 1, speed: 130, scale: 0.88 }, { topPct: 62, dir: -1, speed: 148, scale: 0.92 },
    { topPct: 68, dir: 1, speed: 162, scale: 0.96 }, { topPct: 73, dir: -1, speed: 138, scale: 1.0 },
    { topPct: 78, dir: 1, speed: 172, scale: 1.04 }, { topPct: 82, dir: -1, speed: 152, scale: 1.08 },
    { topPct: 86, dir: 1, speed: 184, scale: 1.12 }, { topPct: 90, dir: -1, speed: 142, scale: 1.15 },
  ];

  let cats = [], lastFrameTime = 0, isSiteUnlocked = false, transitionTimers = [], isCloudTransitioning = false;
  let dragState = { active: false, pointerId: null, offsetX: 0, offsetY: 0, hoveredCat: null };
  let laserModeActive = false;

  // LAZER MODU
  laserToggleBtn?.addEventListener("click", () => {
    laserModeActive = !laserModeActive;
    document.body.classList.toggle("laser-mode", laserModeActive);
    laserToggleBtn.classList.toggle("is-active", laserModeActive);
    if (laserDotEl) laserDotEl.hidden = !laserModeActive;
    showSideBubble(laserModeActive ? (currentLang === "en" ? "Laser! Catch it! 🔴" : "Lazer mi o?! Nereye gidiyor! 🔴") : (currentLang === "en" ? "Oh, it's gone..." : "Oh, lazer gitti..."), false);
    if (!laserModeActive) {
      document.querySelectorAll(".eye-track").forEach((eye) => {
        eye.setAttribute("cx", eye.dataset.cx);
        eye.setAttribute("cy", eye.dataset.cy);
      });
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (!laserModeActive) return;
    if (laserDotEl) { laserDotEl.style.left = `${e.clientX}px`; laserDotEl.style.top = `${e.clientY}px`; }
    document.querySelectorAll(".eye-track").forEach((eye) => {
      const rect = eye.getBoundingClientRect();
      if (!rect.width && !rect.height) return;
      const ex = rect.left + rect.width / 2, ey = rect.top + rect.height / 2;
      const dx = e.clientX - ex, dy = e.clientY - ey, dist = Math.hypot(dx, dy) || 1;
      const maxMove = Number(eye.dataset.max || 2.2), scale = Math.min(maxMove, dist / 28) / dist;
      eye.setAttribute("cx", (Number(eye.dataset.cx) + dx * scale).toFixed(2));
      eye.setAttribute("cy", (Number(eye.dataset.cy) + dy * scale).toFixed(2));
    });
  });

  function showOnlyView(targetView) {
    for (const view of ALL_OVERLAY_VIEWS) { if (view) view.hidden = view !== targetView; }
  }

  function navigateWithClouds(targetView, paw, message, onAfterOpen) {
    stopMiniGame(); clearTransitionTimers();
    runCloudTransition({
      paw, message, initialDelay: 0,
      onMidpoint: () => { showOnlyView(targetView); if (targetView) targetView.scrollTop = 0; if (onAfterOpen) onAfterOpen(); },
    });
  }

  document.querySelectorAll("[data-go-catalog]").forEach((btn) => btn.addEventListener("click", () => navigateWithClouds(mainSite, "🐾", currentLang === "en" ? "Returning to catalog..." : "Kedi Irkları Kataloğuna dönülüyor...")));
  document.querySelectorAll("[data-go-game]").forEach((btn) => btn.addEventListener("click", openMiniGameWithClouds));

  openProfileBtn?.addEventListener("click", () => navigateWithClouds(profilePageView, "👤", currentLang === "en" ? "Opening profile..." : "Bilgilerim sayfası açılıyor..."));
  openMapBtn?.addEventListener("click", () => navigateWithClouds(mapPageView, "🗺️", currentLang === "en" ? "Opening cat map..." : "İstanbul Kedi Haritası açılıyor...", initIstanbulMap));
  openEventsBtn?.addEventListener("click", () => navigateWithClouds(eventsPageView, "🎟️", currentLang === "en" ? "Loading events..." : "Etkinlikler ve bilet fiyatları yükleniyor...", renderEvents));
  openBowlBtn?.addEventListener("click", () => navigateWithClouds(bowlPageView, "🥛", currentLang === "en" ? "Preparing the bowl..." : "Mama ve süt kasesi hazırlanıyor..."));
  openBoxBtn?.addEventListener("click", () => navigateWithClouds(boxPageView, "📦", currentLang === "en" ? "Bringing the mystery box..." : "Sürpriz kedi kutusu geliyor..."));
  openQuizBtn?.addEventListener("click", () => navigateWithClouds(quizPageView, "🧩", currentLang === "en" ? "Starting quiz..." : "Hangi Kedisin testi başlıyor...", renderQuizStep));
  openBuilderBtn?.addEventListener("click", () => navigateWithClouds(builderPageView, "🎨", currentLang === "en" ? "Opening cat builder..." : "Kedi Tasarım Atölyesi açılıyor...", renderBuilderCat));
  openCareBtn?.addEventListener("click", () => navigateWithClouds(carePageView, "🩺", currentLang === "en" ? "Opening care guide..." : "Kedi Bakımı Rehberi açılıyor..."));

  jumpSiameseBtn?.addEventListener("click", () => {
    navigateWithClouds(mainSite, "🩵", currentLang === "en" ? "Going to Siamese cat..." : "Siyam Kedisi kartına gidiliyor...", () => {
      setTimeout(() => document.getElementById("breed-siyam-kedisi")?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
      playMeowSound(false);
    });
  });

  themeToggleBtn?.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
    showSideBubble(isDark ? (currentLang === "en" ? "Night mode! My eyes glow! 🌙" : "Uyku vakti mi? Gözlerim parlıyor! 🌙") : (currentLang === "en" ? "Good morning! ☀️" : "Günaydın! Güneş çıktı! ☀️"), false);
  });

  // ETKİNLİKLER & BİLET FİYATLARI
  const CAT_EVENTS = [
    { title: "Kedi Temalı Seramik & Kupa Boyama", title_en: "Cat-Themed Ceramic & Mug Painting", type: "workshop", place: "Kadıköy Moda Atölye", date: "Hafta sonu seansları", student: "250 TL", full: "350 TL", free: false },
    { title: "Sokak Kedileri İçin Ev Yapım Atölyesi", title_en: "Stray Cat Shelter Building Workshop", type: "free", place: "Maçka Parkı Buluşma Alanı", date: "Aylık gönüllü etkinlik", student: "Ücretsiz", full: "Ücretsiz", free: true },
    { title: "Kedi Fotoğrafları Sergisi: Şehrin Patileri", title_en: "Cat Photo Exhibit: Paws of the City", type: "exhibit", place: "Beyoğlu Galata Sanat Evi", date: "Salı – Pazar", student: "80 TL", full: "150 TL", free: false },
    { title: "Miyav Kafe Tanışma & Oyun Saati", title_en: "Meow Cafe Hangout & Playtime", type: "exhibit", place: "Beşiktaş Çarşı", date: "Her gün 11:00–21:00", student: "120 TL (İçecek dahil)", full: "180 TL (İçecek dahil)", free: false },
    { title: "Kedi Sahiplendirme & Sağlık Günü", title_en: "Cat Adoption & Health Day", type: "free", place: "Gülhane Parkı Etkinlik Alanı", date: "Pazar günleri", student: "Ücretsiz", full: "Ücretsiz", free: true },
    { title: "Kedi Çizim & Suluboya İllüstrasyon", title_en: "Cat Drawing & Watercolor Illustration", type: "workshop", place: "Cihangir Tasarım Stüdyosu", date: "Cumartesi 14:00", student: "220 TL", full: "320 TL", free: false },
  ];
  let activeEventFilter = "all";

  function renderEvents() {
    const grid = document.getElementById("events-grid");
    if (!grid) return;
    grid.innerHTML = "";
    const list = activeEventFilter === "all" ? CAT_EVENTS : CAT_EVENTS.filter((ev) => ev.type === activeEventFilter);
    list.forEach((ev) => {
      const card = document.createElement("article");
      card.className = "event-card";
      const freeLabel = currentLang === "en" ? "🎁 Free Entry" : "🎁 Giriş: Ücretsiz";
      const studentLabel = currentLang === "en" ? `🎓 Student: ${ev.student}` : `🎓 Öğrenci: ${ev.student}`;
      const fullLabel = currentLang === "en" ? `🎫 Full: ${ev.full}` : `🎫 Tam: ${ev.full}`;
      card.innerHTML = `
        <div class="event-card-top"><span class="event-badge">${ev.date}</span></div>
        <h3>${currentLang === "en" ? ev.title_en : ev.title}</h3>
        <p class="event-place">📍 ${ev.place}</p>
        <div class="event-prices">
          ${ev.free ? `<span class="price-pill price-pill-free">${freeLabel}</span>` : `<span class="price-pill">${studentLabel}</span><span class="price-pill price-pill-full">${fullLabel}</span>`}
        </div>
      `;
      grid.appendChild(card);
    });
  }

  document.querySelectorAll("#events-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#events-filters .filter-chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeEventFilter = chip.dataset.efilter || "all";
      renderEvents();
    });
  });

  // İNTERAKTİF MAMA / SÜT KASESİ — GEÇİŞTE SIFIRLAMA & TAŞMA EFEKTİ
  let bowlLevel = 0, bowlMode = "milk", pourInterval = null;
  const bowlLiquid = document.getElementById("bowl-liquid");
  const bowlVisual = document.getElementById("bowl-visual");
  const bowlOverflowLayer = document.getElementById("bowl-overflow-layer");
  const bowlPercent = document.getElementById("bowl-percent");
  const bowlStatus = document.getElementById("bowl-status");
  const bowlMood = document.getElementById("bowl-cat-mood");
  const pourStream = document.getElementById("pour-stream");
  const pourHoldBtn = document.getElementById("pour-hold-btn");

  function updateBowlUI() {
    if (bowlLiquid) bowlLiquid.style.height = `${Math.min(100, bowlLevel)}%`;
    if (bowlPercent) bowlPercent.textContent = `${Math.min(100, Math.round(bowlLevel))}%`;
  }

  function resetBowlState() {
    stopPouring();
    bowlLevel = 0;
    updateBowlUI();
    if (bowlOverflowLayer) bowlOverflowLayer.innerHTML = "";
    if (bowlMood) bowlMood.textContent = "😺";
    if (bowlStatus) bowlStatus.textContent = I18N[currentLang].bowl_reset_msg;
  }

  function spawnOverflowEffect() {
    if (!bowlOverflowLayer) return;
    bowlVisual?.classList.remove("is-shake");
    void bowlVisual?.offsetWidth;
    bowlVisual?.classList.add("is-shake");
    for (let i = 0; i < 14; i++) {
      const drop = document.createElement("span");
      drop.className = `overflow-drop ${bowlMode}`;
      const fromLeft = Math.random() > 0.5;
      drop.style.left = fromLeft ? `${38 + Math.random() * 22}px` : `${205 + Math.random() * 22}px`;
      drop.style.setProperty("--dx", `${(fromLeft ? -1 : 1) * (15 + Math.random() * 40)}px`);
      bowlOverflowLayer.appendChild(drop);
      setTimeout(() => drop.remove(), 1000);
    }
  }

  function stopPouring() {
    if (pourInterval) { clearInterval(pourInterval); pourInterval = null; }
    pourStream?.classList.remove("is-pouring");
  }

  function startPouring() {
    if (pourInterval) return;
    pourStream?.classList.add("is-pouring");
    pourInterval = setInterval(() => {
      bowlLevel += 2.4;
      updateBowlUI();
      if (bowlLevel >= 95 && bowlLevel <= 103) {
        if (bowlMood) bowlMood.textContent = "😻";
        if (bowlStatus) bowlStatus.textContent = I18N[currentLang].bowl_perfect;
      } else if (bowlLevel > 104) {
        stopPouring();
        bowlLevel = 100;
        updateBowlUI();
        spawnOverflowEffect();
        if (bowlMood) bowlMood.textContent = "😾";
        if (bowlStatus) bowlStatus.textContent = I18N[currentLang].bowl_overflow;
        playMeowSound(true);
      }
    }, 55);
  }

  pourHoldBtn?.addEventListener("pointerdown", (e) => { e.preventDefault(); startPouring(); });
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => pourHoldBtn?.addEventListener(ev, stopPouring));
  document.getElementById("empty-bowl-btn")?.addEventListener("click", resetBowlState);

  document.querySelectorAll("[data-bmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-bmode]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      bowlMode = btn.dataset.bmode;
      bowlLiquid?.classList.toggle("is-food", bowlMode === "food");
      pourStream?.classList.toggle("is-food", bowlMode === "food");
      resetBowlState();
    });
  });

  // SÜRPRİZ KEDİ KUTUSU — HER TIKLAMADA AÇILIP KAPANIR
  const CAT_QUOTES = [
    { text: "Kedilerle geçirilen zaman asla boşa harcanmış değildir.", author: "— Sigmund Freud" },
    { text: "Bir kedinin güvenini kazanmak, dünyanın en güzel ödüllerinden biridir.", author: "— Kedi Atasözü" },
    { text: "Mırıldayan bir kedi varken, hiçbir oda gerçekten sessiz ve soğuk değildir.", author: "— Günün Pati Notu" },
    { text: "Bugün kendine biraz nazik ol; bir kedi gibi esne, dinlen ve güneşin tadını çıkar.", author: "— Kutudaki Siyam" },
    { text: "Küçük mutluluklar bazen sadece yumuşak bir pati ve sıcak bir kahvedir.", author: "— Kedi Felsefesi" },
    { text: "En küçük kedi bile bir sanat eseridir.", author: "— Leonardo da Vinci" },
  ];
  const mysteryBoxBtn = document.getElementById("mystery-box-btn");
  const boxQuotePanel = document.getElementById("box-quote-panel");
  const boxQuoteText = document.getElementById("box-quote-text");
  const boxQuoteAuthor = document.getElementById("box-quote-author");

  mysteryBoxBtn?.addEventListener("click", () => {
    const isNowOpen = mysteryBoxBtn.classList.toggle("is-open");
    if (isNowOpen) {
      const q = CAT_QUOTES[Math.floor(Math.random() * CAT_QUOTES.length)];
      if (boxQuoteText) boxQuoteText.textContent = `"${q.text}"`;
      if (boxQuoteAuthor) boxQuoteAuthor.textContent = q.author;
      if (boxQuotePanel) boxQuotePanel.hidden = false;
      playMeowSound(false);
      spawnHeartsAround(mysteryBoxBtn);
    } else {
      if (boxQuotePanel) boxQuotePanel.hidden = true;
    }
  });
  document.getElementById("reset-box-btn")?.addEventListener("click", () => {
    mysteryBoxBtn?.classList.remove("is-open");
    if (boxQuotePanel) boxQuotePanel.hidden = true;
  });

  // İstanbul Kedi Haritası
  const ISTANBUL_CAT_SPOTS = [
    { name: "Moda Sahili (Kadıköy)", category: "sahil", lat: 40.9801, lng: 29.0252, tag: "Güneşlenenler Diyarı", note: "Çimlerde güneşlenen tekir ve sarmanlar çok cana yakın." },
    { name: "Cihangir (Beyoğlu)", category: "sokak", lat: 41.0315, lng: 28.9834, tag: "Kedi Cumhuriyeti", note: "Ara sokaklar ve kafe önleri kedilerle dolu." },
    { name: "Maçka Demokrasi Parkı", category: "park", lat: 41.0445, lng: 28.9942, tag: "Park Dostları", note: "Besleme istasyonları sayesinde onlarca uysal kedi var." },
    { name: "Karaköy & Kemeraltı", category: "sokak", lat: 41.0226, lng: 28.9760, tag: "Kafe Bekçileri", note: "Kafelerin sandalyelerinde keyif yapan smokin ve tekirler meşhur." },
    { name: "Ortaköy Sahili", category: "sahil", lat: 41.0474, lng: 29.0268, tag: "Boğaz Manzaralılar", note: "Meydan çevresinde meraklı ve enerjik kediler bulunur." },
    { name: "Gülhane Parkı", category: "park", lat: 41.0134, lng: 28.9813, tag: "Tarihi Park", note: "Yeşil alanlarda insanlara alışık sakin kediler dolaşıyor." },
    { name: "Kuzguncuk (Üsküdar)", category: "sokak", lat: 41.0355, lng: 29.0314, tag: "Renkli Evlerin Kedileri", note: "Ahşap evlerin merdivenlerinde sevgi dolu kediler var." },
    { name: "Florya Atatürk Ormanı", category: "park", lat: 40.9806, lng: 28.7955, tag: "Doğa Severler", note: "Yürüyüş yapanlardan mama bekleyen uysal sokak kedileri." },
  ];
  let leafletMap = null, mapMarkersLayer = null, activeMapFilter = "all";

  function renderMapSpots() {
    if (!leafletMap || !mapMarkersLayer) return;
    mapMarkersLayer.clearLayers();
    const listEl = document.getElementById("map-spot-list");
    if (listEl) listEl.innerHTML = "";
    const filtered = activeMapFilter === "all" ? ISTANBUL_CAT_SPOTS : ISTANBUL_CAT_SPOTS.filter((s) => s.category === activeMapFilter);
    filtered.forEach((spot) => {
      const icon = L.divIcon({ className: "", html: `<div class="paw-map-icon">🐾</div>`, iconSize: [34, 34], iconAnchor: [17, 17] });
      const marker = L.marker([spot.lat, spot.lng], { icon }).addTo(mapMarkersLayer);
      marker.bindPopup(`<strong>${spot.name}</strong><br/><em>${spot.tag}</em><br/>${spot.note}`);
      if (listEl) {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "spot-item-btn";
        btn.innerHTML = `<strong>${spot.name}</strong><span>${spot.tag}</span>`;
        btn.addEventListener("click", () => { leafletMap.flyTo([spot.lat, spot.lng], 15, { duration: 0.7 }); marker.openPopup(); });
        listEl.appendChild(btn);
      }
    });
  }

  function initIstanbulMap() {
    if (!document.getElementById("istanbul-cat-map") || typeof L === "undefined") return;
    if (!leafletMap) {
      leafletMap = L.map("istanbul-cat-map").setView([41.015, 28.99], 12);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap" }).addTo(leafletMap);
      mapMarkersLayer = L.layerGroup().addTo(leafletMap);
    }
    renderMapSpots();
    setTimeout(() => leafletMap.invalidateSize(), 250);
  }

  document.querySelectorAll("#map-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#map-filters .filter-chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeMapFilter = chip.dataset.filter || "all";
      renderMapSpots();
    });
  });
  document.getElementById("reset-map-btn")?.addEventListener("click", () => { if (leafletMap) leafletMap.setView([41.015, 28.99], 12); });

  // Kişilik Testi
  const QUIZ_QUESTIONS = [
    { q: "Pazar günün nasıl geçer?", options: [{ text: "Battaniyeye sarılıp uyuyarak", breed: "british-shorthair" }, { text: "Bol bol sohbet ederek", breed: "siyam-kedisi" }, { text: "Yeni yerler keşfederek", breed: "bengal-kedisi" }, { text: "Güzel şeyler yiyerek", breed: "sarman" }] },
    { q: "Biri sana seslenince ilk tepkin?", options: [{ text: "Hemen cevap veririm", breed: "siyam-kedisi" }, { text: "Sakince başımı çeviririm", breed: "rus-mavisi" }, { text: "Merakla koşarım", breed: "tekir" }, { text: "Duymamış gibi devam ederim", breed: "scottish-fold" }] },
    { q: "Su ile aran nasıl?", options: [{ text: "Yüzmeye bayılırım!", breed: "van-kedisi" }, { text: "Sadece duş", breed: "ragdoll" }, { text: "Uzak dursun", breed: "ankara-kedisi" }, { text: "Yağmuru izlemeyi severim", breed: "maine-coon" }] },
    { q: "Arkadaşların seni nasıl tanımlar?", options: [{ text: "Şık ve zeki", breed: "smokin-kedi" }, { text: "Nazik ve sabırlı", breed: "maine-coon" }, { text: "Cana yakın", breed: "sarman" }, { text: "Enerjik ve maceracı", breed: "bengal-kedisi" }] },
    { q: "Hangi süper gücü seçersin?", options: [{ text: "Her yerde uyuyabilmek", breed: "ragdoll" }, { text: "Sürekli hızlı olmak", breed: "tekir" }, { text: "Tek bakışla ikna", breed: "van-kedisi" }, { text: "Her detayı fark etmek", breed: "rus-mavisi" }] },
  ];
  let quizIndex = 0, quizScores = {};

  function renderQuizStep() {
    const progressEl = document.getElementById("quiz-progress"), bodyEl = document.getElementById("quiz-body"), resultEl = document.getElementById("quiz-result");
    if (!progressEl || !bodyEl || !resultEl) return;
    if (quizIndex >= QUIZ_QUESTIONS.length) {
      let bestId = "siyam-kedisi", best = -1;
      for (const [id, sc] of Object.entries(quizScores)) { if (sc > best) { best = sc; bestId = id; } }
      const breed = BREED_CATALOG.find((b) => b.id === bestId) || BREED_CATALOG[0];
      progressEl.textContent = "Sonuç Hazır! 🎉"; bodyEl.hidden = true; resultEl.hidden = false;
      resultEl.innerHTML = `<div class="quiz-result-svg">${createCatSVG(breed.visual)}</div><h2 style="font-family:'Fredoka',sans-serif; margin-bottom:8px;">Sen bir <strong>${breed.name}</strong>sin!</h2><p style="margin-bottom:16px;">${breed.description}</p><button class="profile-nav-btn" id="quiz-go-breed" type="button">Katalogdaki Kartına Git</button>`;
      document.getElementById("quiz-go-breed")?.addEventListener("click", () => navigateWithClouds(mainSite, "🐾", `${breed.name} kartına gidiliyor...`, () => setTimeout(() => document.getElementById(`breed-${breed.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120)));
      return;
    }
    const cur = QUIZ_QUESTIONS[quizIndex];
    progressEl.textContent = `Soru ${quizIndex + 1} / ${QUIZ_QUESTIONS.length}`; bodyEl.hidden = false; resultEl.hidden = true;
    bodyEl.innerHTML = `<h2 class="quiz-question">${cur.q}</h2><div class="quiz-options">${cur.options.map((o, i) => `<button class="quiz-opt-btn" data-idx="${i}" type="button">${o.text}</button>`).join("")}</div>`;
    bodyEl.querySelectorAll(".quiz-opt-btn").forEach((btn) => btn.addEventListener("click", () => {
      const b = cur.options[Number(btn.dataset.idx)].breed; quizScores[b] = (quizScores[b] || 0) + 1; quizIndex += 1; renderQuizStep();
    }));
  }
  document.getElementById("restart-quiz-btn")?.addEventListener("click", () => { quizIndex = 0; quizScores = {}; renderQuizStep(); });

  // Kendi Kedini Tasarla
  const CAT_NAMES = ["Pamuk", "Mırmır", "Lokum", "Zeytin", "Tarçın", "Duman", "Pati", "Boncuk", "Badem", "Karamel", "Mia", "Luna", "Gofret", "Sütlaç", "Fındık", "Bıdık", "Maya", "Bulut"];
  const builderInputs = {
    pattern: document.getElementById("builder-pattern"), body: document.getElementById("builder-body-color"),
    leftEye: document.getElementById("builder-left-eye"), rightEye: document.getElementById("builder-right-eye"),
    ears: document.getElementById("builder-ears"), fluffy: document.getElementById("builder-fluffy"), cheeks: document.getElementById("builder-cheeks"),
  };

  function renderBuilderCat() {
    const p = document.getElementById("builder-cat-preview");
    if (!p || !builderInputs.pattern) return;
    p.innerHTML = createCatSVG({
      body: builderInputs.body.value, belly: "#FFF8F2",
      earOuter: builderInputs.pattern.value === "siamese" ? "#5C4033" : builderInputs.body.value,
      earInner: "#FFAEBE", tail: builderInputs.pattern.value === "siamese" ? "#5C4033" : builderInputs.body.value,
      paws: builderInputs.pattern.value === "siamese" ? "#5C4033" : "#FFFFFF",
      stroke: "#6B5B53", leftEye: builderInputs.leftEye.value, rightEye: builderInputs.rightEye.value,
      pattern: builderInputs.pattern.value, earStyle: builderInputs.ears.value === "normal" ? undefined : builderInputs.ears.value,
      fluffy: builderInputs.fluffy.checked, cheeks: builderInputs.cheeks.checked,
    });
  }
  Object.values(builderInputs).forEach((el) => el?.addEventListener("change", renderBuilderCat));
  document.getElementById("random-name-btn")?.addEventListener("click", () => { const n = document.getElementById("builder-cat-name"); if (n) n.textContent = CAT_NAMES[Math.floor(Math.random() * CAT_NAMES.length)]; });
  document.getElementById("random-cat-btn")?.addEventListener("click", () => {
    Object.values(builderInputs).forEach((el) => { if (!el) return; if (el.tagName === "SELECT") el.selectedIndex = Math.floor(Math.random() * el.options.length); else if (el.type === "checkbox") el.checked = Math.random() > 0.5; });
    const n = document.getElementById("builder-cat-name"); if (n) n.textContent = CAT_NAMES[Math.floor(Math.random() * CAT_NAMES.length)];
    renderBuilderCat();
  });

  // Sağ kenar kedi kafası
  const sideCatState = { clickTimestamps: [], lickTimer: null, angryTimer: null, swipeTimer: null, bubbleTimer: null, audioCtx: null };
  function playMeowSound(isAngry = false) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!sideCatState.audioCtx) sideCatState.audioCtx = new AC();
      const ctx = sideCatState.audioCtx; if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime, osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = isAngry ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(isAngry ? 520 : 640, now);
      osc.frequency.exponentialRampToValueAtTime(isAngry ? 340 : 880, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(isAngry ? 460 : 560, now + 0.32);
      g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.12, now + 0.04); g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.36);
    } catch {}
  }

  function showSideBubble(text, angry = false) {
    if (!sideCatBubble) return;
    if (sideCatState.bubbleTimer) clearTimeout(sideCatState.bubbleTimer);
    sideCatBubble.textContent = text; sideCatBubble.classList.toggle("is-angry", angry); sideCatBubble.hidden = false;
    sideCatState.bubbleTimer = setTimeout(() => { sideCatBubble.hidden = true; }, 1600);
  }

  sideCatBtn?.addEventListener("click", () => {
    const now = Date.now();
    sideCatState.clickTimestamps = sideCatState.clickTimestamps.filter((t) => now - t < 1300);
    sideCatState.clickTimestamps.push(now);
    sideCatWidget.classList.add("is-licking");
    clearTimeout(sideCatState.lickTimer); sideCatState.lickTimer = setTimeout(() => sideCatWidget.classList.remove("is-licking"), 520);
    if (sideCatState.clickTimestamps.length >= 3) {
      sideCatState.clickTimestamps = [];
      sideCatWidget.classList.add("is-angry"); sideCatWidget.classList.remove("is-swiping"); void sideCatWidget.offsetWidth; sideCatWidget.classList.add("is-swiping");
      playMeowSound(true); showSideBubble(currentLang === "en" ? "Hiss! Paw incoming! 😾" : "Hımm! Pati geliyor! 😾", true);
      clearTimeout(sideCatState.angryTimer); sideCatState.angryTimer = setTimeout(() => sideCatWidget.classList.remove("is-angry"), 1250);
      clearTimeout(sideCatState.swipeTimer); sideCatState.swipeTimer = setTimeout(() => sideCatWidget.classList.remove("is-swiping"), 650);
    } else { playMeowSound(false); showSideBubble(currentLang === "en" ? "Meow! 👅🐾" : "Miyav! 👅🐾", false); }
  });

  // SVG Kedi Çizim
  function buildCatPatterns(b) {
    if (b.pattern === "orangeWhite") return `<path d="M54 55 Q72 60 88 56 L86 71 Q68 74 52 70 Z" fill="${b.belly}" /><ellipse cx="97" cy="49" rx="10" ry="7" fill="${b.belly}" />`;
    if (b.pattern === "tabby") return `<path d="M52 57 Q70 62 86 58 L84 71 Q68 74 52 70 Z" fill="${b.belly}" /><path d="M45 46 L50 56 M55 44 L60 55 M66 44 L70 55" stroke="#4D4640" stroke-width="2.8" stroke-linecap="round" />`;
    if (b.pattern === "tuxedo") return `<path d="M55 57 Q72 62 88 57 L86 71 Q68 74 55 70 Z" fill="#FFFFFF" />`;
    if (b.pattern === "bengal") return `<path d="M52 57 Q70 62 86 58 L84 71 Q68 74 52 70 Z" fill="${b.belly}" /><circle cx="50" cy="50" r="4" fill="#8C4A19" /><circle cx="64" cy="49" r="4.5" fill="#8C4A19" /><circle cx="75" cy="52" r="3.8" fill="#8C4A19" />`;
    if (b.pattern === "siamese") return `<path d="M54 57 Q72 62 88 57 L86 71 Q68 74 52 70 Z" fill="#FAF0E4" />`;
    return "";
  }
  function buildCatHeadDetails(b) {
    if (b.pattern === "siamese") return `<ellipse cx="98" cy="43" rx="11.5" ry="9" fill="#5C4033" opacity="0.92" />`;
    if (b.pattern === "orangeWhite" || b.pattern === "tuxedo") return `<ellipse cx="98" cy="48" rx="9" ry="6" fill="#FFFFFF" opacity="0.9" />`;
    return "";
  }
  function buildCatEars(b) {
    if (b.earStyle === "folded") return `<path d="M82 36 Q81 24 91 27 Q89 34 83 37 Z" fill="${b.earOuter}" stroke="${b.stroke}" stroke-width="2" /><path d="M112 36 Q113 24 103 27 Q105 34 111 37 Z" fill="${b.earOuter}" stroke="${b.stroke}" stroke-width="2" />`;
    const tip = b.earStyle === "tufted" ? 10 : 13;
    return `<polygon points="83,31 87,${tip} 97,27" fill="${b.earOuter}" stroke="${b.stroke}" stroke-width="2" /><polygon points="99,28 107,${tip} 112,32" fill="${b.earOuter}" stroke="${b.stroke}" stroke-width="2" />`;
  }
  function createCatSVG(b) {
    const tail = b.fluffy ? `<path class="cat-tail" d="M36 56 Q10 47 13 26 Q18 17 28 24 Q30 33 27 42 Q33 46 39 50 Z" fill="${b.tail}" stroke="${b.stroke}" stroke-width="2" />` : `<path class="cat-tail" d="M35 55 Q14 48 16 31 Q18 24 25 27 Q23 41 37 49 Z" fill="${b.tail}" stroke="${b.stroke}" stroke-width="2" />`;
    return `<svg class="cat-svg" viewBox="0 0 140 105" xmlns="http://www.w3.org/2000/svg"><ellipse cx="68" cy="91" rx="34" ry="6" fill="rgba(70, 50, 30, 0.14)" /><g class="cat-body-group">${tail}<g class="leg-back-b"><rect x="36" y="65" width="9" height="22" rx="4.5" fill="${b.body}" stroke="${b.stroke}" stroke-width="2" /><ellipse cx="41" cy="87" rx="5.5" ry="3.5" fill="${b.paws}" /></g><g class="leg-front-b"><rect x="81" y="65" width="9" height="22" rx="4.5" fill="${b.body}" stroke="${b.stroke}" stroke-width="2" /><ellipse cx="86" cy="87" rx="5.5" ry="3.5" fill="${b.paws}" /></g><ellipse cx="64" cy="58" rx="30" ry="16" fill="${b.body}" stroke="${b.stroke}" stroke-width="2" />${buildCatPatterns(b)}<g class="leg-back-a"><rect x="42" y="66" width="10" height="23" rx="5" fill="${b.body}" stroke="${b.stroke}" stroke-width="2" /><ellipse cx="48" cy="89" rx="6" ry="3.8" fill="${b.paws}" /></g><g class="leg-front-a"><rect x="87" y="66" width="10" height="23" rx="5" fill="${b.body}" stroke="${b.stroke}" stroke-width="2" /><ellipse cx="93" cy="89" rx="6" ry="3.8" fill="${b.paws}" /></g>${buildCatEars(b)}<circle cx="97" cy="41" r="${b.cheeks ? 17.5 : 16}" fill="${b.body}" stroke="${b.stroke}" stroke-width="2" />${buildCatHeadDetails(b)}<g class="eyes-open"><circle class="eye-track glowing-eye" data-cx="92" data-cy="39" data-max="2.2" cx="92" cy="39" r="2.7" fill="${b.leftEye}" /><circle class="eye-track glowing-eye" data-cx="104" data-cy="39" data-max="2.2" cx="104" cy="39" r="2.7" fill="${b.rightEye}" /></g><g class="eyes-happy" style="display:none"><path d="M89 40 Q92 36 95 40" fill="none" stroke="#3D2C2E" stroke-width="2.2" /><path d="M101 40 Q104 36 107 40" fill="none" stroke="#3D2C2E" stroke-width="2.2" /></g><polygon points="97,43 100,43 98.5,46" fill="#FF8FA3" /></g></svg>`;
  }

  function spawnCats() {
    if (!catsStage) return;
    catsStage.innerHTML = "";
    const w = window.innerWidth, h = window.innerHeight;
    cats = BREED_CATALOG.map((breed, i) => {
      const lane = LANE_CONFIGS[i % LANE_CONFIGS.length];
      const el = document.createElement("div"); el.className = "cat-runner is-running";
      const flipEl = document.createElement("div"); flipEl.className = "cat-flip"; flipEl.innerHTML = createCatSVG(breed.visual);
      el.appendChild(flipEl); catsStage.appendChild(el);
      const obj = { breed, el, flipEl, x: ((w + 240) / BREED_CATALOG.length) * i - 100, y: (lane.topPct / 100) * h - 50, topPct: lane.topPct, dir: lane.dir, speed: lane.speed, scale: lane.scale, paused: false };
      obj.el.style.transform = `translate3d(${obj.x}px, ${obj.y}px, 0) scale(${obj.scale})`;
      obj.flipEl.style.transform = `scaleX(${obj.dir})`;
      return obj;
    });
  }

  function animateCats(ts) {
    if (!lastFrameTime) lastFrameTime = ts;
    const dt = Math.min((ts - lastFrameTime) / 1000, 0.05); lastFrameTime = ts;
    const w = window.innerWidth;
    for (const cat of cats) {
      if (cat.paused || cat === dragState.hoveredCat) continue;
      cat.x += cat.dir * cat.speed * dt;
      if (cat.dir === 1 && cat.x > w + 160) cat.x = -170;
      else if (cat.dir === -1 && cat.x < -170) cat.x = w + 160;
      cat.el.style.transform = `translate3d(${cat.x}px, ${cat.y}px, 0) scale(${cat.scale})`;
    }
    if (dragState.active) updateHoveredCat();
    requestAnimationFrame(animateCats);
  }

  function findCatUnderFood() {
    if (!catFood) return null;
    const fr = catFood.getBoundingClientRect(); let best = null, bestA = 0;
    for (const cat of cats) {
      const r = cat.el.getBoundingClientRect();
      const area = Math.max(0, Math.min(fr.right, r.right + 12) - Math.max(fr.left, r.left - 12)) * Math.max(0, Math.min(fr.bottom, r.bottom + 12) - Math.max(fr.top, r.top - 12));
      if (area > bestA) { bestA = area; best = cat; }
    }
    return best;
  }

  function updateHoveredCat() {
    const match = findCatUnderFood();
    if (dragState.hoveredCat && dragState.hoveredCat !== match) dragState.hoveredCat.el.classList.remove("is-targeted");
    dragState.hoveredCat = match;
    if (match && statusHint) { match.el.classList.add("is-targeted"); statusHint.textContent = currentLang === "en" ? `Great! Drop the food for ${match.breed.name}! 🍲` : `Harika! ${match.breed.name} mamayı bekliyor — bırakın! 🍲`; }
  }

  function spawnHeartsAround(el) {
    const r = el.getBoundingClientRect(), icons = ["💖", "🐾", "✨", "💛"];
    for (let i = 0; i < 6; i++) {
      const h = document.createElement("span"); h.className = "heart-particle"; h.textContent = icons[i % icons.length];
      h.style.left = `${r.left + r.width * (0.2 + Math.random() * 0.6)}px`; h.style.top = `${r.top + r.height * 0.25}px`;
      document.body.appendChild(h); setTimeout(() => h.remove(), 1200);
    }
  }

  function clearTransitionTimers() { transitionTimers.forEach(clearTimeout); transitionTimers = []; isCloudTransitioning = false; }
  function runCloudTransition({ paw = "🐾", message, initialDelay = 0, onMidpoint }) {
    if (isCloudTransitioning) return; isCloudTransitioning = true;
    if (transitionPaw) transitionPaw.textContent = paw; if (transitionText) transitionText.textContent = message;
    cloudCurtain.classList.remove("is-visible", "is-parting");
    transitionTimers.push(setTimeout(() => cloudCurtain.classList.add("is-visible"), initialDelay));
    transitionTimers.push(setTimeout(() => { onMidpoint?.(); cloudCurtain.classList.add("is-parting"); }, initialDelay + 1450));
    transitionTimers.push(setTimeout(() => { cloudCurtain.classList.remove("is-visible", "is-parting"); isCloudTransitioning = false; }, initialDelay + 4000));
  }

  function feedCatAndOpenSite(cat) {
    if (isSiteUnlocked) return; isSiteUnlocked = true; clearTransitionTimers();
    cat.paused = true; cat.el.classList.remove("is-running"); cat.el.classList.add("is-fed");
    catFood.classList.add("is-consumed"); spawnHeartsAround(cat.el);
    runCloudTransition({ paw: "🐾", message: currentLang === "en" ? "Welcome! The happy cat opened the door." : "Hoş geldin! Karnı doyan kedi kapıyı açtı.", initialDelay: 600, onMidpoint: () => { showOnlyView(mainSite); introGate.classList.add("is-opening"); } });
  }

  catFood?.addEventListener("pointerdown", (e) => {
    if (isSiteUnlocked) return; e.preventDefault(); const r = catFood.getBoundingClientRect();
    dragState = { active: true, pointerId: e.pointerId, offsetX: e.clientX - r.left, offsetY: e.clientY - r.top, hoveredCat: null };
    catFood.classList.add("is-dragging"); foodDock.classList.add("is-dragging");
    catFood.style.left = `${r.left}px`; catFood.style.top = `${r.top}px`; catFood.setPointerCapture(e.pointerId);
  });
  catFood?.addEventListener("pointermove", (e) => {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;
    catFood.style.left = `${e.clientX - dragState.offsetX}px`; catFood.style.top = `${e.clientY - dragState.offsetY}px`; updateHoveredCat();
  });
  catFood?.addEventListener("pointerup", (e) => {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;
    const t = findCatUnderFood(); dragState.active = false;
    if (t) feedCatAndOpenSite(t);
    else { catFood.classList.remove("is-dragging"); foodDock.classList.remove("is-dragging"); catFood.style.left = ""; catFood.style.top = ""; }
  });

  replayIntroBtn?.addEventListener("click", () => {
    stopMiniGame(); clearTransitionTimers(); isSiteUnlocked = false; showOnlyView(null);
    introGate.classList.remove("is-opening"); catFood.classList.remove("is-consumed", "is-dragging");
    catFood.style.left = ""; catFood.style.top = ""; lastFrameTime = 0; spawnCats();
  });

  // Mini Oyun
  const gameState = { active: false, rafId: null, lastTime: 0, score: 0, level: 1, energy: 100, cat: { x: 140, y: 180, dir: 1, w: 112, h: 84 }, mouse: { x: 460, y: 240, vx: 150, vy: 110, w: 64, h: 44 }, keys: { up: false, down: false, left: false, right: false } };
  const getBreedForLevel = (l) => BREED_CATALOG[Math.max(0, l - 1) % BREED_CATALOG.length];
  function stopMiniGame() { gameState.active = false; if (gameState.rafId) cancelAnimationFrame(gameState.rafId); }
  function startMiniGame() {
    if (!gameArena) return; stopMiniGame();
    Object.assign(gameState, { active: true, lastTime: 0, score: 0, level: 1, energy: 100, keys: { up: false, down: false, left: false, right: false } });
    gameOverOverlay.hidden = true; sleepZzzEl.hidden = true; levelUpToastEl.hidden = true;
    catchCounterEl.textContent = "0"; levelCounterEl.textContent = "1";
    const b = getBreedForLevel(1); activeBreedLabelEl.textContent = b.name.split(" (")[0];
    playerCatFlipEl.innerHTML = createCatSVG(b.visual);
    gameState.rafId = requestAnimationFrame(updateMiniGame);
  }
  function updateMiniGame(ts) {
    if (!gameState.active || !gameArena) return;
    if (!gameState.lastTime) gameState.lastTime = ts;
    const dt = Math.min((ts - gameState.lastTime) / 1000, 0.05); gameState.lastTime = ts;
    const aw = gameArena.clientWidth, ah = gameArena.clientHeight;
    let mx = (gameState.keys.right ? 1 : 0) - (gameState.keys.left ? 1 : 0), my = (gameState.keys.down ? 1 : 0) - (gameState.keys.up ? 1 : 0);
    if (mx || my) {
      const len = Math.hypot(mx, my); mx /= len; my /= len;
      gameState.cat.x = Math.max(8, Math.min(aw - gameState.cat.w - 8, gameState.cat.x + mx * 290 * dt));
      gameState.cat.y = Math.max(8, Math.min(ah - gameState.cat.h - 8, gameState.cat.y + my * 290 * dt));
      if (mx) gameState.cat.dir = mx > 0 ? 1 : -1;
      gameState.energy -= 10 * dt;
    } else gameState.energy -= 2 * dt;
    energyFillEl.style.width = `${Math.max(0, gameState.energy)}%`;
    energyLabelEl.textContent = `⚡ ${Math.max(0, Math.ceil(gameState.energy))}%`;
    if (gameState.energy <= 0) {
      gameState.active = false; sleepZzzEl.hidden = false; gameOverOverlay.hidden = false;
      gameOverSummary.innerHTML = currentLang === "en" ? `You caught <strong>${gameState.score}</strong> mice.` : `Toplam <strong>${gameState.score}</strong> fare yakaladın.`;
      return;
    }
    gameState.mouse.x += gameState.mouse.vx * dt; gameState.mouse.y += gameState.mouse.vy * dt;
    if (gameState.mouse.x < 10 || gameState.mouse.x > aw - 74) gameState.mouse.vx *= -1;
    if (gameState.mouse.y < 10 || gameState.mouse.y > ah - 54) gameState.mouse.vy *= -1;
    if (Math.hypot(gameState.mouse.x - gameState.cat.x, gameState.mouse.y - gameState.cat.y) < 58) {
      gameState.score += 1; gameState.level += 1; gameState.energy = Math.min(100, gameState.energy + 25);
      catchCounterEl.textContent = String(gameState.score); levelCounterEl.textContent = String(gameState.level);
      const nb = getBreedForLevel(gameState.level); activeBreedLabelEl.textContent = nb.name.split(" (")[0];
      playerCatFlipEl.innerHTML = createCatSVG(nb.visual);
      gameState.mouse.x = Math.random() * (aw - 100) + 20; gameState.mouse.y = Math.random() * (ah - 100) + 20;
    }
    playerCatEl.style.transform = `translate3d(${gameState.cat.x}px, ${gameState.cat.y}px, 0)`; playerCatFlipEl.style.transform = `scaleX(${gameState.cat.dir})`;
    gameMouseEl.style.transform = `translate3d(${gameState.mouse.x}px, ${gameState.mouse.y}px, 0)`;
    gameState.rafId = requestAnimationFrame(updateMiniGame);
  }
  function openMiniGameWithClouds() { navigateWithClouds(miniGameView, "🐭", currentLang === "en" ? "Starting game!" : "Oyun başlıyor!", startMiniGame); }
  openGameBtn?.addEventListener("click", openMiniGameWithClouds);
  backToCatalogBtn?.addEventListener("click", () => navigateWithClouds(mainSite, "🐾", currentLang === "en" ? "Returning to catalog..." : "Kataloğa dönülüyor..."));
  gameOverBackBtn?.addEventListener("click", () => navigateWithClouds(mainSite, "🐾", currentLang === "en" ? "Returning to catalog..." : "Kataloğa dönülüyor..."));
  restartGameBtn?.addEventListener("click", startMiniGame);

  const setKey = (e, d) => {
    const k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") gameState.keys.up = d;
    if (k === "arrowdown" || k === "s") gameState.keys.down = d;
    if (k === "arrowleft" || k === "a") gameState.keys.left = d;
    if (k === "arrowright" || k === "d") gameState.keys.right = d;
  };
  window.addEventListener("keydown", (e) => setKey(e, true));
  window.addEventListener("keyup", (e) => setKey(e, false));
  dpadButtons.forEach((b) => {
    b.addEventListener("pointerdown", () => { gameState.keys[b.dataset.dir] = true; });
    ["pointerup", "pointerleave"].forEach((ev) => b.addEventListener(ev, () => { gameState.keys[b.dataset.dir] = false; }));
  });

  function renderBreeds() {
    if (!breedsList) return;
    breedsList.innerHTML = "";
    for (const item of BREED_CATALOG) {
      const card = document.createElement("article"); card.className = "breed-card"; card.id = `breed-${item.id}`;
      card.innerHTML = `<div class="breed-illustration">${createCatSVG(item.visual)}</div><div class="breed-info"><div class="breed-title-row"><h2>${item.name}</h2><span class="breed-origin">${item.origin}</span></div><p class="breed-desc">${item.description}</p><ul class="breed-traits">${item.traits.map((t) => `<li class="breed-trait"><strong>${t.label}:</strong> ${t.value}</li>`).join("")}</ul></div>`;
      breedsList.appendChild(card);
    }
  }

  spawnCats();
  renderBreeds();
  renderEvents();
  renderBuilderCat();
  requestAnimationFrame(animateCats);
})();