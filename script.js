/**
 * ==============================================================================
 * PORTFOLIO INTERACTIVE SCRIPT (Vanilla JavaScript)
 * Merender Biodata, Prestasi, 3 Projek Website, dan 2 Projek Game
 * secara dinamis dari portfolio-data.js.
 * ==============================================================================
 */

// --- HELPER: FORMAT HOSTNAME SINGKAT UNTUK URL BAR ---
function getShortUrlLabel(url) {
  if (!url) return "website-projek.com";
  try {
    const parsed = new URL(url);
    return parsed.hostname + (parsed.pathname !== "/" ? parsed.pathname : "");
  } catch (e) {
    return url.replace(/^https?:\/\//, "");
  }
}

// --- HELPER: ESCAPE HTML ---
function escapeHtml(text) {
  if (typeof text !== "string") return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// --- WEB AUDIO API SOUND SYSTEM ---
class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.init();
  }

  init() {
    const saved = localStorage.getItem("portfolio_sound");
    this.enabled = saved !== null ? saved === "true" : true;
    this.updateToggleUI();
  }

  getContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem("portfolio_sound", this.enabled);
    this.updateToggleUI();
    if (this.enabled) {
      this.play("pop");
    }
  }

  updateToggleUI() {
    const btn = document.getElementById("soundToggle");
    if (!btn) return;
    const icon = btn.querySelector("i");
    const tooltip = btn.querySelector(".btn-tooltip");
    if (this.enabled) {
      icon.className = "fa-solid fa-volume-high";
      tooltip.textContent = "Sound: ON";
      btn.style.color = "var(--color-primary)";
    } else {
      icon.className = "fa-solid fa-volume-xmark";
      tooltip.textContent = "Sound: OFF";
      btn.style.color = "var(--text-muted)";
    }
  }

  play(type = "click") {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.05);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "pop") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === "success") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "switch") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.07);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      }
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }
}

const sounds = new SoundManager();

// --- RENDER BIODATA & KONTAK DARI PORTFOLIO_DATA ---
function renderBiodataSection() {
  const data = window.PORTFOLIO_DATA;
  if (!data || !data.biodata) return;

  const bio = data.biodata;
  const webList = (data.projekWebsite || []).slice(0, 3);
  const gameList = (data.projekGame || []).slice(0, 2);
  const achieveList = data.prestasi || [];

  // Document Title & Brand
  document.title = `${bio.namaLengkap} | Portofolio Website & Game`;
  const brandHtml = `<span class="logo-badge">⚡</span><span class="logo-text">${escapeHtml(bio.brandPrefix)}<span class="text-accent">${escapeHtml(bio.brandAccent)}</span></span>`;
  const navBrand = document.getElementById("navBrandLogo");
  const footerBrand = document.getElementById("footerBrandLogo");
  if (navBrand) navBrand.innerHTML = brandHtml;
  if (footerBrand) footerBrand.innerHTML = `⚡ ${escapeHtml(bio.brandPrefix)}<span class="text-accent">${escapeHtml(bio.brandAccent)}</span>`;

  // Hero Texts & Stats
  const heroStatus = document.getElementById("heroStatusBadge");
  const heroHeadline = document.getElementById("heroHeadline");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const heroAvatar = document.getElementById("heroAvatarImg");

  if (heroStatus) heroStatus.textContent = bio.statusKetersediaan;
  if (heroHeadline) heroHeadline.innerHTML = bio.headline;
  if (heroSubtitle) heroSubtitle.textContent = bio.ringkasanHero;
  if (heroAvatar && bio.fotoProfil) {
    heroAvatar.src = bio.fotoProfil;
    heroAvatar.alt = `Foto Profil ${bio.namaLengkap}`;
  }

  const statWeb = document.getElementById("statWebCount");
  const statGame = document.getElementById("statGameCount");
  const statAchieve = document.getElementById("statAchieveCount");
  if (statWeb) statWeb.dataset.count = webList.length;
  if (statGame) statGame.dataset.count = gameList.length;
  if (statAchieve) statAchieve.dataset.count = achieveList.length;

  // Biodata Card
  const bioMap = {
    bioName: bio.namaLengkap,
    bioRole: bio.gelarSingkat,
    bioDomisili: bio.domisili,
    bioPendidikan: bio.pendidikan,
    bioEmailText: bio.email,
    bioFokus: bio.fokusUtama,
    bioBahasa: bio.bahasa,
    bioStatus: bio.statusKetersediaan,
    bioTentangSaya: bio.tentangSaya
  };

  Object.entries(bioMap).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  });

  const bioAvatarImg = document.getElementById("bioAvatarImg");
  if (bioAvatarImg && bio.fotoProfil) {
    bioAvatarImg.src = bio.fotoProfil;
    bioAvatarImg.alt = bio.namaLengkap;
  }

  // Highlight Poin Singkat
  const highlightsGrid = document.getElementById("bioHighlightsGrid");
  if (highlightsGrid && Array.isArray(bio.poinSingkat)) {
    highlightsGrid.innerHTML = bio.poinSingkat
      .map(
        (item) => `
        <div class="fact-card card-pop">
          <div class="fact-icon">${escapeHtml(item.ikon)}</div>
          <h4>${escapeHtml(item.judul)}</h4>
          <p>${escapeHtml(item.isi)}</p>
        </div>
      `
      )
      .join("");
  }

  // Contact Details
  const contactEmailLink = document.getElementById("contactEmailLink");
  const contactEmailVal = document.getElementById("contactEmailVal");
  const contactWaLink = document.getElementById("contactWaLink");
  const contactWaVal = document.getElementById("contactWaVal");
  const contactDomisiliVal = document.getElementById("contactDomisiliVal");

  if (contactEmailLink && bio.email) contactEmailLink.href = `mailto:${bio.email}`;
  if (contactEmailVal && bio.email) contactEmailVal.textContent = bio.email;
  if (contactWaLink && bio.whatsapp) contactWaLink.href = bio.whatsapp;
  if (contactWaVal && bio.whatsappLabel) contactWaVal.textContent = bio.whatsappLabel;
  if (contactDomisiliVal && bio.domisili) contactDomisiliVal.textContent = bio.domisili;

  // Social Links
  const socialIconsList = document.getElementById("socialIconsList");
  if (socialIconsList && bio.sosmed) {
    const socialMeta = [
      { key: "github", icon: "fa-brands fa-github", label: "GitHub" },
      { key: "linkedin", icon: "fa-brands fa-linkedin-in", label: "LinkedIn" },
      { key: "instagram", icon: "fa-brands fa-instagram", label: "Instagram" },
      { key: "itchio", icon: "fa-brands fa-itch-io", label: "Itch.io" }
    ];

    socialIconsList.innerHTML = socialMeta
      .filter((s) => bio.sosmed[s.key])
      .map(
        (s) => `
        <a href="${escapeHtml(bio.sosmed[s.key])}" target="_blank" rel="noopener noreferrer" class="social-btn" title="${s.label}" aria-label="${s.label}">
          <i class="${s.icon}"></i>
        </a>
      `
      )
      .join("");
  }

  const footerCopyright = document.getElementById("footerCopyright");
  if (footerCopyright) {
    footerCopyright.innerHTML = `&copy; ${new Date().getFullYear()} ${escapeHtml(bio.namaLengkap)}. Dibuat dengan penuh kreativitas.`;
  }
}

// --- RENDER PRESTASI ---
function renderAchievementsSection() {
  const achieveGrid = document.getElementById("achieveGrid");
  const list = window.PORTFOLIO_DATA?.prestasi || [];
  if (!achieveGrid) return;

  achieveGrid.innerHTML = list
    .map(
      (item) => `
      <div class="achieve-card card-pop" data-category="${escapeHtml(item.kategori)}">
        <div class="achieve-badge-rank ${escapeHtml(item.warnaBadge || "gold")}">${escapeHtml(item.peringkat)}</div>
        <div class="achieve-icon-wrapper">
          <i class="${escapeHtml(item.ikon || "fa-solid fa-trophy")}"></i>
        </div>
        <div class="achieve-content">
          <span class="achieve-year">${escapeHtml(item.tahun)}</span>
          <h3 class="achieve-title">${escapeHtml(item.judul)}</h3>
          <p class="achieve-org">${escapeHtml(item.penyelenggara)}</p>
          <p class="achieve-desc">${escapeHtml(item.keterangan)}</p>
          <div class="achieve-tags">
            ${(item.tag || []).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// --- RENDER 5 PROJEK (3 WEBSITE + 2 GAME) ---
function getCombinedProjects() {
  const websites = (window.PORTFOLIO_DATA?.projekWebsite || []).slice(0, 3).map((p) => ({
    ...p,
    jenis: "website"
  }));
  const games = (window.PORTFOLIO_DATA?.projekGame || []).slice(0, 2).map((p) => ({
    ...p,
    jenis: "game"
  }));
  return { websites, games, all: [...websites, ...games] };
}

function renderProjectsSection() {
  const projectsGrid = document.getElementById("projectsGrid");
  if (!projectsGrid) return;

  const { websites, games, all } = getCombinedProjects();

  // Update Filter Counts
  const countAll = document.getElementById("countAll");
  const countWebsite = document.getElementById("countWebsite");
  const countGame = document.getElementById("countGame");
  if (countAll) countAll.textContent = all.length;
  if (countWebsite) countWebsite.textContent = websites.length;
  if (countGame) countGame.textContent = games.length;

  projectsGrid.innerHTML = all
    .map((proj) => {
      if (proj.jenis === "website") {
        const shortUrl = getShortUrlLabel(proj.urlWebsite);
        return `
          <article class="project-card card-pop" data-category="website" data-id="${escapeHtml(proj.id)}">
            <!-- Mini Browser Header untuk Website -->
            <div class="project-frame-bar">
              <div class="frame-dots" aria-hidden="true">
                <span class="frame-dot red"></span>
                <span class="frame-dot yellow"></span>
                <span class="frame-dot green"></span>
              </div>
              <a href="${escapeHtml(proj.urlWebsite)}" target="_blank" rel="noopener noreferrer" class="frame-url-pill" title="Buka ${escapeHtml(proj.urlWebsite)}">
                <i class="fa-solid fa-lock"></i>
                <span>${escapeHtml(shortUrl)}</span>
              </a>
            </div>

            <div class="project-media open-modal-trigger" data-id="${escapeHtml(proj.id)}" data-default-tab="live">
              <img src="${escapeHtml(proj.gambarPratinjau)}" alt="Pratinjau ${escapeHtml(proj.judul)}" class="project-img" loading="lazy" onerror="this.src='assets/thumbnails/web-1.svg'">
              <div class="project-overlay">
                <button type="button" class="btn btn-light open-modal-btn" data-id="${escapeHtml(proj.id)}" data-default-tab="live">
                  <i class="fa-solid fa-desktop"></i> Tampilan Web
                </button>
                <a href="${escapeHtml(proj.urlWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" onclick="event.stopPropagation()">
                  <i class="fa-solid fa-arrow-up-right-from-square"></i> Kunjungi
                </a>
              </div>
              <span class="project-category-badge website">🌐 Website</span>
            </div>

            <div class="project-body">
              <div class="project-meta">
                <span class="project-date"><i class="fa-regular fa-calendar"></i> ${escapeHtml(proj.tahun)}</span>
                <span class="project-rating">${escapeHtml(proj.tag || "Website")}</span>
              </div>
              <h3 class="project-title">${escapeHtml(proj.judul)}</h3>
              <p class="project-excerpt">${escapeHtml(proj.keterangan)}</p>
              <div class="tech-stack-pills">
                ${(proj.teknologi || []).map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
              </div>

              <div class="project-actions">
                <button type="button" class="btn btn-outline open-modal-btn" data-id="${escapeHtml(proj.id)}" data-default-tab="preview">
                  <i class="fa-regular fa-eye"></i> Pratinjau
                </button>
                <a href="${escapeHtml(proj.urlWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                  <i class="fa-solid fa-arrow-up-right-from-square"></i> Menuju Website
                </a>
              </div>
            </div>
          </article>
        `;
      }

      // PROJEK GAME: Hanya Gambar Pratinjau & Keterangan
      return `
        <article class="project-card card-pop" data-category="game" data-id="${escapeHtml(proj.id)}">
          <!-- Mini Game Frame Header -->
          <div class="project-frame-bar">
            <span class="game-bar-label">
              <i class="fa-solid fa-gamepad"></i>
              <span>Game Preview</span>
            </span>
            <span class="game-platform-pill">${escapeHtml(proj.platform || "PC / Mobile")}</span>
          </div>

          <div class="project-media open-modal-trigger" data-id="${escapeHtml(proj.id)}">
            <img src="${escapeHtml(proj.gambarPratinjau)}" alt="Pratinjau Game ${escapeHtml(proj.judul)}" class="project-img" loading="lazy" onerror="this.src='assets/thumbnails/game-1.svg'">
            <div class="project-overlay">
              <button type="button" class="btn btn-light open-modal-btn" data-id="${escapeHtml(proj.id)}">
                <i class="fa-solid fa-image"></i> Lihat Pratinjau & Keterangan
              </button>
            </div>
            <span class="project-category-badge game">🎮 Game</span>
          </div>

          <div class="project-body">
            <div class="project-meta">
              <span class="project-date"><i class="fa-regular fa-calendar"></i> ${escapeHtml(proj.tahun)}</span>
              <span class="project-rating">${escapeHtml(proj.genre || "Game")}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.judul)}</h3>
            <p class="project-excerpt">${escapeHtml(proj.keterangan)}</p>
            <div class="tech-stack-pills">
              ${(proj.teknologi || []).map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
            </div>

            <div class="project-actions">
              <button type="button" class="btn btn-secondary open-modal-btn" data-id="${escapeHtml(proj.id)}">
                <i class="fa-solid fa-magnifying-glass-plus"></i> Lihat Pratinjau & Keterangan
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// --- THEME & COLOR PALETTE MANAGER ---
function initThemeManager() {
  const root = document.documentElement;
  const paletteToggle = document.getElementById("paletteToggle");
  const paletteDropdown = document.getElementById("paletteDropdown");
  const paletteOpts = document.querySelectorAll(".palette-opt");

  const savedTheme = localStorage.getItem("portfolio_theme") || "vibrant";
  setTheme(savedTheme);

  paletteToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    sounds.play("click");
    paletteDropdown.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!paletteDropdown.contains(e.target) && e.target !== paletteToggle) {
      paletteDropdown.classList.remove("show");
    }
  });

  paletteOpts.forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.palette;
      setTheme(theme);
      sounds.play("switch");
      showToast(`Tema warna diubah ke: ${btn.textContent.trim()} 🎨`, "info");
      paletteDropdown.classList.remove("show");
    });
  });

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    paletteOpts.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.palette === theme);
    });
  }
}

// --- PROJECT & ACHIEVEMENTS FILTER SYSTEM ---
function initFilters() {
  const projectFilterBtns = document.querySelectorAll("#projectFilters .filter-btn");
  const projectCards = document.querySelectorAll("#projectsGrid .project-card");

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      sounds.play("pop");
      projectFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.dataset.filter;
      projectCards.forEach((card) => {
        const cat = card.dataset.category;
        if (filterVal === "all" || cat === filterVal) {
          card.style.display = "flex";
          card.style.animation = "fadeInCard 0.35s ease forwards";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  const achieveFilterBtns = document.querySelectorAll("#achieveFilters .filter-btn");
  const achieveCards = document.querySelectorAll("#achieveGrid .achieve-card");

  achieveFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      sounds.play("pop");
      achieveFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.dataset.filter;
      achieveCards.forEach((card) => {
        const cat = card.dataset.category;
        if (filterVal === "all" || cat === filterVal) {
          card.style.display = "flex";
          card.style.animation = "fadeInCard 0.35s ease forwards";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// --- MODAL LIGHTBOX SYSTEM (WEBSITE LIVE PREVIEW / GAME GALLERY & KETERANGAN) ---
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalCloseBtn");
  const projectsGrid = document.getElementById("projectsGrid");

  const { all } = getCombinedProjects();
  const projectMap = new Map(all.map((p) => [String(p.id), p]));

  function openModal(projectId, defaultTab = "preview") {
    const data = projectMap.get(String(projectId));
    if (!data) return;

    sounds.play("pop");

    if (data.jenis === "website") {
      const showLiveTab = data.tampilanLiveIframe !== false;
      const activeTab = showLiveTab && defaultTab === "live" ? "live" : "preview";

      modalBody.innerHTML = `
        ${
          showLiveTab
            ? `
          <div class="modal-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${activeTab === "preview" ? "true" : "false"}" class="modal-tab-btn ${activeTab === "preview" ? "active" : ""}" data-tab="preview">
              <i class="fa-regular fa-image"></i> Pratinjau & Keterangan
            </button>
            <button type="button" role="tab" aria-selected="${activeTab === "live" ? "true" : "false"}" class="modal-tab-btn ${activeTab === "live" ? "active" : ""}" data-tab="live">
              <i class="fa-solid fa-globe"></i> Tampilan Website (Live)
            </button>
          </div>
        `
            : ""
        }

        <div class="modal-tab-panel ${activeTab === "preview" ? "active" : ""}" data-panel="preview">
          <img src="${escapeHtml(data.gambarPratinjau)}" alt="${escapeHtml(data.judul)}" class="modal-project-img" onerror="this.src='assets/thumbnails/web-1.svg'">
          <div class="modal-project-meta">
            <span class="project-category-badge website" style="position:static;">🌐 Projek Website</span>
            <span class="tech-pill"><i class="fa-regular fa-calendar"></i> ${escapeHtml(data.tahun)}</span>
            ${data.tag ? `<span class="tech-pill">${escapeHtml(data.tag)}</span>` : ""}
          </div>
          <h2 class="modal-project-title">${escapeHtml(data.judul)}</h2>
          <p class="modal-project-desc">${escapeHtml(data.keterangan)}</p>
          <h3 class="modal-features-title">✨ Ringkasan Fitur:</h3>
          <ul class="modal-features-list">
            ${(data.fitur || []).map((f) => `<li><i class="fa-solid fa-circle-check"></i> <span>${escapeHtml(f)}</span></li>`).join("")}
          </ul>
          <div style="margin-bottom: 24px;">
            <h4 style="font-size: 0.9rem; text-transform: uppercase; margin-bottom: 10px; color: var(--text-muted);">Teknologi:</h4>
            <div class="tech-stack-pills" style="margin-bottom:0;">
              ${(data.teknologi || []).map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </div>

        ${
          showLiveTab
            ? `
          <div class="modal-tab-panel ${activeTab === "live" ? "active" : ""}" data-panel="live">
            <div class="live-preview-wrapper">
              <div class="viewport-toolbar">
                <span style="font-weight:700; font-size:0.84rem;"><i class="fa-solid fa-window-maximize"></i> ${escapeHtml(getShortUrlLabel(data.urlWebsite))}</span>
                <div class="viewport-buttons">
                  <button type="button" class="viewport-btn active" data-viewport="desktop"><i class="fa-solid fa-desktop"></i> Desktop</button>
                  <button type="button" class="viewport-btn" data-viewport="tablet"><i class="fa-solid fa-tablet-screen-button"></i> Tablet</button>
                  <button type="button" class="viewport-btn" data-viewport="mobile"><i class="fa-solid fa-mobile-screen"></i> Mobile</button>
                </div>
              </div>
              <div class="live-iframe-stage">
                <iframe src="${escapeHtml(data.urlWebsite)}" title="Tampilan Live ${escapeHtml(data.judul)}" class="live-iframe-frame" loading="lazy" referrerpolicy="no-referrer"></iframe>
              </div>
              <div class="live-preview-note">
                <span><i class="fa-solid fa-circle-info"></i> Jika website tujuan memblokir tampilan frame, gunakan tombol di samping untuk membukanya langsung.</span>
                <a href="${escapeHtml(data.urlWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding:7px 14px; font-size:0.8rem;">
                  Buka Tab Baru <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </div>
            </div>
            <h2 class="modal-project-title" style="font-size:1.4rem;">${escapeHtml(data.judul)}</h2>
            <p class="modal-project-desc" style="margin-bottom:18px;">${escapeHtml(data.keterangan)}</p>
          </div>
        `
            : ""
        }

        <div class="modal-actions">
          <a href="${escapeHtml(data.urlWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Kunjungi Website Sekarang
          </a>
        </div>
      `;

      // Bind modal tabs & viewport switcher
      modalBody.querySelectorAll(".modal-tab-btn").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          sounds.play("click");
          const target = tabBtn.dataset.tab;
          modalBody.querySelectorAll(".modal-tab-btn").forEach((b) => {
            const isSel = b === tabBtn;
            b.classList.toggle("active", isSel);
            b.setAttribute("aria-selected", isSel ? "true" : "false");
          });
          modalBody.querySelectorAll(".modal-tab-panel").forEach((p) => p.classList.toggle("active", p.dataset.panel === target));
        });
      });

      const iframeEl = modalBody.querySelector(".live-iframe-frame");
      modalBody.querySelectorAll(".viewport-btn").forEach((vpBtn) => {
        vpBtn.addEventListener("click", () => {
          sounds.play("click");
          modalBody.querySelectorAll(".viewport-btn").forEach((b) => b.classList.toggle("active", b === vpBtn));
          if (iframeEl) {
            iframeEl.classList.remove("tablet", "mobile");
            if (vpBtn.dataset.viewport !== "desktop") {
              iframeEl.classList.add(vpBtn.dataset.viewport);
            }
          }
        });
      });
    } else {
      // GAME MODAL: Hanya Gambar Pratinjau & Keterangan
      const gallery = Array.isArray(data.galeriPratinjau) && data.galeriPratinjau.length > 0
        ? data.galeriPratinjau
        : [data.gambarPratinjau];

      modalBody.innerHTML = `
        <img src="${escapeHtml(gallery[0])}" alt="Pratinjau Game ${escapeHtml(data.judul)}" id="modalGameMainImg" class="modal-project-img" onerror="this.src='assets/thumbnails/game-1.svg'">
        ${
          gallery.length > 1
            ? `
          <div class="game-gallery-thumbs">
            ${gallery
              .map(
                (imgSrc, idx) => `
                <button type="button" class="game-thumb-btn ${idx === 0 ? "active" : ""}" data-src="${escapeHtml(imgSrc)}">
                  <img src="${escapeHtml(imgSrc)}" alt="Screenshot ${idx + 1}">
                </button>
              `
              )
              .join("")}
          </div>
        `
            : ""
        }

        <div class="modal-project-meta">
          <span class="project-category-badge game" style="position:static;">🎮 Projek Game</span>
          ${data.genre ? `<span class="tech-pill"><i class="fa-solid fa-masks-theater"></i> ${escapeHtml(data.genre)}</span>` : ""}
          ${data.platform ? `<span class="tech-pill"><i class="fa-solid fa-desktop"></i> ${escapeHtml(data.platform)}</span>` : ""}
          <span class="tech-pill"><i class="fa-regular fa-calendar"></i> ${escapeHtml(data.tahun)}</span>
        </div>

        <h2 class="modal-project-title">${escapeHtml(data.judul)}</h2>
        <p class="modal-project-desc">${escapeHtml(data.keterangan)}</p>

        <h3 class="modal-features-title">🕹️ Keterangan & Fitur Gameplay:</h3>
        <ul class="modal-features-list">
          ${(data.fitur || []).map((f) => `<li><i class="fa-solid fa-circle-check"></i> <span>${escapeHtml(f)}</span></li>`).join("")}
        </ul>

        <div>
          <h4 style="font-size: 0.9rem; text-transform: uppercase; margin-bottom: 10px; color: var(--text-muted);">Tools & Engine:</h4>
          <div class="tech-stack-pills" style="margin-bottom:0;">
            ${(data.teknologi || []).map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      `;

      const mainImg = document.getElementById("modalGameMainImg");
      modalBody.querySelectorAll(".game-thumb-btn").forEach((thumbBtn) => {
        thumbBtn.addEventListener("click", () => {
          sounds.play("click");
          modalBody.querySelectorAll(".game-thumb-btn").forEach((b) => b.classList.remove("active"));
          thumbBtn.classList.add("active");
          if (mainImg) mainImg.src = thumbBtn.dataset.src;
        });
      });
    }

    const modalCardEl = modal.querySelector(".modal-card");
    if (modalCardEl) modalCardEl.scrollTop = 0;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    sounds.play("click");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalBody.innerHTML = "";
  }

  if (projectsGrid) {
    projectsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".open-modal-btn");
      if (btn) {
        e.stopPropagation();
        openModal(btn.dataset.id, btn.dataset.defaultTab || "preview");
        return;
      }

      // Jangan buka modal jika user mengklik link eksternal di dalam kartu
      if (e.target.closest("a")) return;

      const media = e.target.closest(".open-modal-trigger");
      if (media) {
        openModal(media.dataset.id, media.dataset.defaultTab || "preview");
      }
    });
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

// --- NUMBER COUNTER ANIMATION ---
function initCounterAnimation() {
  const statNumbers = document.querySelectorAll(".stat-num");
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          statNumbers.forEach((num) => {
            const target = parseInt(num.dataset.count, 10) || 0;
            const duration = 900;
            const stepTime = 30;
            const steps = Math.max(1, duration / stepTime);
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                num.textContent = target;
                clearInterval(timer);
              } else {
                num.textContent = Math.floor(current);
              }
            }, stepTime);
          });
        }
      });
    },
    { threshold: 0.25 }
  );

  const heroSection = document.getElementById("hero");
  if (heroSection) observer.observe(heroSection);
}

// --- COPY EMAIL TO CLIPBOARD ---
function initClipboard() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("bioEmailText");

  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", async () => {
      sounds.play("pop");
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email berhasil disalin ke clipboard! 📋", "success");
        copyBtn.innerHTML = '<i class="fa-solid fa-check" style="color: var(--color-success)"></i>';
        setTimeout(() => {
          copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
        }, 2000);
      } catch (err) {
        showToast("Gagal menyalin email.", "info");
      }
    });
  }
}

// --- CONTACT FORM VALIDATION & HANDLING ---
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const subjectInput = document.getElementById("subjectInput");
  const messageInput = document.getElementById("messageInput");
  const submitBtn = document.getElementById("submitFormBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = submitBtn.querySelector(".spinner");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sounds.play("click");

    let isValid = true;

    if (!nameInput.value.trim()) {
      nameInput.classList.add("invalid");
      isValid = false;
    } else {
      nameInput.classList.remove("invalid");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailInput.classList.add("invalid");
      isValid = false;
    } else {
      emailInput.classList.remove("invalid");
    }

    if (!subjectInput.value) {
      subjectInput.classList.add("invalid");
      isValid = false;
    } else {
      subjectInput.classList.remove("invalid");
    }

    if (messageInput.value.trim().length < 10) {
      messageInput.classList.add("invalid");
      isValid = false;
    } else {
      messageInput.classList.remove("invalid");
    }

    if (!isValid) {
      showToast("Harap periksa kembali isian formulir Anda ⚠️", "info");
      return;
    }

    btnText.style.display = "none";
    spinner.style.display = "inline-block";
    submitBtn.disabled = true;

    setTimeout(() => {
      btnText.style.display = "inline-block";
      spinner.style.display = "none";
      submitBtn.disabled = false;

      sounds.play("success");
      showToast("Pesan berhasil dikirim! Terima kasih telah menghubungi. 🚀", "success");
      form.reset();
    }, 900);
  });

  [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
    });
  });
}

// --- TOAST NOTIFICATION ---
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const iconMarkup =
    type === "success"
      ? '<i class="fa-solid fa-circle-check toast-icon"></i>'
      : '<i class="fa-solid fa-circle-info toast-icon"></i>';

  toast.innerHTML = `${iconMarkup}<span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hiding");
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3500);
}

// --- BACK TO TOP & SCROLLSPY ---
function initScrollFeatures() {
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollPos > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  backToTop.addEventListener("click", () => {
    sounds.play("pop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// --- MOBILE MENU TOGGLE ---
function initMobileMenu() {
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!mobileToggle || !navMenu) return;

  mobileToggle.addEventListener("click", () => {
    sounds.play("click");
    navMenu.classList.toggle("show");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });
}

// --- 3D TILT EFFECT ON HERO CARD ---
function init3DTilt() {
  const avatarCard = document.getElementById("avatarCard");
  if (!avatarCard) return;

  avatarCard.addEventListener("mousemove", (e) => {
    const rect = avatarCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    avatarCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  avatarCard.addEventListener("mouseleave", () => {
    avatarCard.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    avatarCard.style.transition = "transform 0.5s ease";
  });

  avatarCard.addEventListener("mouseenter", () => {
    avatarCard.style.transition = "none";
  });
}

// --- SOUND TRIGGER FOR INTERACTIVE BUTTONS ---
function initButtonSounds() {
  const soundBtn = document.getElementById("soundToggle");
  if (soundBtn) {
    soundBtn.addEventListener("click", () => sounds.toggle());
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest(".btn, .nav-link, .social-btn")) {
      sounds.play("click");
    }
  });
}

// --- INITIALIZE EVERYTHING ON DOM READY ---
document.addEventListener("DOMContentLoaded", () => {
  renderBiodataSection();
  renderAchievementsSection();
  renderProjectsSection();

  initThemeManager();
  initFilters();
  initProjectModal();
  initCounterAnimation();
  initClipboard();
  initContactForm();
  initScrollFeatures();
  initMobileMenu();
  init3DTilt();
  initButtonSounds();
});
