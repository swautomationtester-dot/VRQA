(function () {

  // ================= SAFETY GUARD =================
  if (window.__VRQA_HEADER_LOADED__) return;
  window.__VRQA_HEADER_LOADED__ = true;

  // ================= PATH DETECTION =================
  const path = window.location.pathname;
  const inLabs = path.includes("/labs/");
  const basePath = inLabs ? "../" : "";

  // ================= FIX IMAGE PATHS =================
  function fixImagePaths() {
    document.querySelectorAll("img").forEach(img => {
      const src = img.getAttribute("src");
      if (!src) return;

      // Skip absolute / external paths
      if (
        src.startsWith("http") ||
        src.startsWith("/") ||
        src.startsWith(basePath)
      ) return;

      const fileName = src.split("/").pop();
      img.src = basePath + "images/" + fileName;
    });
  }

  // ================= USER MENU =================
 function initUserMenu() {
  const avatarBtn = document.getElementById("avatarBtn");
  const dropdown = document.getElementById("userDropdown");

  if (!avatarBtn || !dropdown) return;

  avatarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
  });

  // Click outside closes
  document.addEventListener("click", () => {
    dropdown.classList.remove("show");
  });

  // Escape closes
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdown.classList.remove("show");
    }
  });
}


  // ================= BANNER SLIDER =================
  function initBannerSlider() {
    const strip = document.getElementById("bannerStrip");
    const prevBtn = document.getElementById("bannerPrevBtn");
    const nextBtn = document.getElementById("bannerNextBtn");

    if (!strip) return;

    const slides = strip.children;
    const total = slides.length;
    if (total <= 1) return;

    let index = 0;
    let timer = null;

    function update() {
      strip.style.transform = `translateX(-${index * 100}%)`;
    }

    function next() {
      index = (index + 1) % total;
      update();
    }

    function prev() {
      index = (index - 1 + total) % total;
      update();
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(next, 5000);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function restartAuto() {
      startAuto();
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        next();
        restartAuto();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prev();
        restartAuto();
      });
    }

    startAuto();
  }

  // ================= SEARCH =================
  function initSearch() {
    const searchInput = document.getElementById("labSearchInput");
    if (!searchInput) return;

    const cards = document.querySelectorAll(".lab-card");

    searchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();

      cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(query) ? "" : "none";
      });
    });
  }

function hideHeroOnLabs() {
  const isLabs = window.location.pathname.includes("/labs/");
  if (!isLabs) return;

  const hero = document.querySelector(".hero-section");
  const search = document.querySelector(".search-section");
  const subtitle = document.querySelector(".hero-subtitle");

  if (hero) hero.remove();
  if (search) search.remove();
  if (subtitle) subtitle.remove();
}

  // ================= INIT =================
  function init() {
  fixImagePaths();
  hideHeroOnLabs();   // ✅ ADD THIS
  initUserMenu();
  initBannerSlider();
  initSearch();
}

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();


(function () {
  const isLabsPage = window.location.pathname.includes("/labs/");
  const searchBox = document.getElementById("globalSearchBox");

  if (isLabsPage && searchBox) {
    searchBox.style.display = "none";
  }
})();