/**
 * ============================================================
 * SOCIAL GROW UP — EASY CONFIGURATION
 * ============================================================
 */
const SITE_CONFIG = {
  brandName: "Social Grow Up",
  whatsappNumber: "916267777534", // Country code + 10-digit number (6267777534)
  displayPhone: "+91 6267777534"
};

(function initLandingPage() {
  // Bind brand name dynamically where configured
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = SITE_CONFIG.brandName;
  });

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Helper to open WhatsApp with pre-filled text
  function buildWhatsAppUrl(message) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  // Keep static WhatsApp support & demo links synced with SITE_CONFIG
  document.querySelectorAll("[data-wa-support]").forEach((link) => {
    link.setAttribute(
      "href",
      buildWhatsAppUrl(`Hi ${SITE_CONFIG.brandName}, I need customer support regarding followers packages.`)
    );
  });

  document.querySelectorAll("[data-wa-demo]").forEach((link) => {
    link.setAttribute(
      "href",
      buildWhatsAppUrl(`Hi ${SITE_CONFIG.brandName}, I want to order the 100 Followers Demo Pack (₹40).`)
    );
  });

  function openWhatsAppOrder(packName, price, profileHandle, platformName, serviceType) {
    const numericPrice = Number(String(price).replace(/,/g, ""));
    const displayPrice = Number.isFinite(numericPrice) && numericPrice > 0
      ? numericPrice.toLocaleString("en-IN")
      : price;

    const profileLine = profileHandle && profileHandle.trim()
      ? `\n• Profile/Link: ${profileHandle.trim()}`
      : "\n• Profile/Link: (Sharing next)";

    const platformLine = platformName ? `\n• Platform: ${platformName}` : "";
    const serviceLine = serviceType ? `\n• Service: ${serviceType}` : "";

    const msg =
      `Hi ${SITE_CONFIG.brandName},\n` +
      `I want to order:` +
      `${platformLine}` +
      `${serviceLine}\n` +
      `• Package: ${packName}\n` +
      `• Price: ₹${displayPrice}` +
      `${profileLine}\n\n` +
      `Please share payment details to start.`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  }

  // Form & Order Builder elements
  const platformSelect = document.getElementById("platformSelect");
  const serviceSelect = document.getElementById("serviceSelect");
  const packSelect = document.getElementById("packSelect");
  const profileInput = document.getElementById("profileInput");
  const summaryPrice = document.getElementById("summaryPrice");
  const quickOrderForm = document.getElementById("quickOrderForm");

  // Package card & demo banner order buttons
  document.querySelectorAll(".order-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pack = btn.getAttribute("data-pack") || "Followers Package";
      const price = btn.getAttribute("data-price") || "";
      const activePlatform = platformSelect ? platformSelect.value : "";
      openWhatsAppOrder(pack, price, "", activePlatform, "Followers / Growth");
    });
  });

  // Platform cards click -> select platform and scroll to Order Builder
  const platformCards = document.querySelectorAll(".platform-card");
  platformCards.forEach((card) => {
    card.addEventListener("click", () => {
      const chosen = card.getAttribute("data-platform");
      if (!chosen || !platformSelect) return;

      platformCards.forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");

      platformSelect.value = chosen;
      if (quickOrderForm) {
        quickOrderForm.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (profileInput) {
        setTimeout(() => profileInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  function updateSummaryPrice() {
    if (!packSelect || !summaryPrice) return;
    const selectedOption = packSelect.options[packSelect.selectedIndex];
    const price = selectedOption.getAttribute("data-price") || "200";
    const formatted = Number(price).toLocaleString("en-IN");
    summaryPrice.textContent = `₹${formatted}`;
  }

  if (packSelect) {
    packSelect.addEventListener("change", updateSummaryPrice);
    updateSummaryPrice();
  }

  if (quickOrderForm && packSelect) {
    quickOrderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const selectedOption = packSelect.options[packSelect.selectedIndex];
      const packName = selectedOption.value;
      const price = selectedOption.getAttribute("data-price") || "200";
      const formattedPrice = Number(price).toLocaleString("en-IN");
      const profile = profileInput ? profileInput.value : "";
      const platform = platformSelect ? platformSelect.value : "Instagram";
      const service = serviceSelect ? serviceSelect.value : "Followers";
      openWhatsAppOrder(packName, formattedPrice, profile, platform, service);
    });
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.hasAttribute("hidden");
      if (isHidden) {
        mobileMenu.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");

      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherTrigger = other.querySelector(".faq-trigger");
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Proof Gallery Filter Tabs & Lightbox Modal
  const proofTabs = document.querySelectorAll(".proof-tab");
  const proofCards = Array.from(document.querySelectorAll(".proof-card"));
  const lightbox = document.getElementById("proofLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let activeLightboxIndex = 0;

  function getVisibleProofCards() {
    return proofCards.filter((card) => !card.hasAttribute("hidden"));
  }

  function showProofAt(index) {
    const visible = getVisibleProofCards();
    if (!visible.length || !lightbox || !lightboxImg) return;
    activeLightboxIndex = (index + visible.length) % visible.length;
    const card = visible[activeLightboxIndex];

    lightboxImg.src = card.getAttribute("data-src") || "";
    lightboxImg.alt = card.getAttribute("data-title") || "Client Proof";
    if (lightboxTitle) lightboxTitle.textContent = card.getAttribute("data-title") || "";
    if (lightboxDesc) lightboxDesc.textContent = card.getAttribute("data-caption") || "";
  }

  function openLightbox(card) {
    if (!lightbox) return;
    const visible = getVisibleProofCards();
    const idx = visible.indexOf(card);
    showProofAt(idx >= 0 ? idx : 0);
    lightbox.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  proofTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-proof-filter") || "all";
      proofTabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      proofCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.removeAttribute("hidden");
        } else {
          card.setAttribute("hidden", "");
        }
      });
    });
  });

  proofCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => showProofAt(activeLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => showProofAt(activeLightboxIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hasAttribute("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showProofAt(activeLightboxIndex - 1);
    if (e.key === "ArrowRight") showProofAt(activeLightboxIndex + 1);
  });
})();
