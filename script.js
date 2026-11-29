(() => {
  const introGate = document.getElementById("intro-gate");
  const cloudCurtain = document.getElementById("cloud-curtain");
  const catsStage = document.getElementById("cats-stage");
  const catFood = document.getElementById("cat-food");
  const foodDock = document.querySelector(".food-dock");
  const statusHint = document.getElementById("status-hint");
  const mainSite = document.getElementById("main-site");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  const breedsList = document.getElementById("breeds-list");

  const CAT_BREEDS = [
    {
      id: "van",
      name: "Van Kedisi",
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
    },
    {
      id: "orange-white",
      name: "Turuncu Beyaz Kedi",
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
    {
      id: "tabby",
      name: "Tekir Kedi",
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
    {
      id: "calico",
      name: "Üç Renkli Kedi",
      body: "#FFFDF9",
      belly: "#FFFDF9",
      earOuter: "#F28B30",
      earInner: "#FFAEBE",
      tail: "#3D322E",
      paws: "#FFFDF9",
      stroke: "#C4B4A9",
      leftEye: "#3E2723",
      rightEye: "#3E2723",
      pattern: "calico",
    },
    {
      id: "tuxedo",
      name: "Smokin Kedi",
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
    {
      id: "cream-tabby",
      name: "Krem Sarman Kedi",
      body: "#F7C57A",
      belly: "#FFF3DC",
      earOuter: "#EDA94E",
      earInner: "#FFB5C2",
      tail: "#EDA94E",
      paws: "#FFF3DC",
      stroke: "#C4842E",
      leftEye: "#3E2723",
      rightEye: "#3E2723",
      pattern: "tabby",
    },
  ];

  const LANE_CONFIGS = [
    { topPct: 12, dir: 1, speed: 125, scale: 0.78 },
    { topPct: 24, dir: -1, speed: 150, scale: 0.86 },
    { topPct: 68, dir: 1, speed: 165, scale: 0.98 },
    { topPct: 77, dir: -1, speed: 140, scale: 1.05 },
    { topPct: 84, dir: 1, speed: 185, scale: 1.12 },
    { topPct: 58, dir: -1, speed: 132, scale: 0.9 },
  ];

  let cats = [];
  let animationFrameId = null;
  let lastFrameTime = 0;
  let isSiteUnlocked = false;
  let transitionTimers = [];

  let dragState = {
    active: false,
    pointerId: null,
    offsetX: 0,
    offsetY: 0,
    hoveredCat: null,
  };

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

    cats = CAT_BREEDS.map((breed, index) => {
      const lane = LANE_CONFIGS[index % LANE_CONFIGS.length];
      const el = document.createElement("div");
      el.className = "cat-runner is-running";
      el.dataset.breed = breed.name;

      const flipEl = document.createElement("div");
      flipEl.className = "cat-flip";
      flipEl.innerHTML = createCatSVG(breed);
      el.appendChild(flipEl);

      catsStage.appendChild(el);

      const startX = ((stageWidth + 240) / CAT_BREEDS.length) * index - 100;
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

    transitionTimers.push(
      setTimeout(() => {
        if (cloudCurtain) cloudCurtain.classList.add("is-visible");
      }, 650)
    );

    transitionTimers.push(
      setTimeout(() => {
        if (mainSite) mainSite.hidden = false;
        if (introGate) introGate.classList.add("is-opening");
        if (cloudCurtain) cloudCurtain.classList.add("is-parting");
      }, 2150)
    );

    transitionTimers.push(
      setTimeout(() => {
        if (cloudCurtain) cloudCurtain.classList.remove("is-visible", "is-parting");
      }, 4800)
    );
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
    clearTransitionTimers();
    isSiteUnlocked = false;
    if (mainSite) mainSite.hidden = true;
    if (introGate) introGate.classList.remove("is-opening");
    if (cloudCurtain) cloudCurtain.classList.remove("is-visible", "is-parting");
    if (catFood) catFood.classList.remove("is-consumed");
    resetFoodPosition();
    if (statusHint) statusHint.textContent = "Mamayı tutup bir kedinin üstüne sürükleyin ve bırakın 🐾";
    lastFrameTime = 0;
    spawnCats();
  }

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

  const BREED_CATALOG = [
    {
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

  function renderBreeds() {
    if (!breedsList) return;
    breedsList.innerHTML = "";

    for (const item of BREED_CATALOG) {
      const card = document.createElement("article");
      card.className = "breed-card";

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