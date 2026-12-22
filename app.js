/**
 * Sri Kantamaheswara Marriage Bureau — Interactive Logic
 * Pure vanilla JS, zero build step, localStorage persistence.
 */
(function () {
  "use strict";

  const CONFIG = window.SITE_CONFIG || {};
  const TRANSLATIONS = window.SITE_TRANSLATIONS || {};
  const SHORTLIST_KEY = "skm_shortlist_ids_v1";
  const SUBMISSION_KEY = "skm_last_submission_v1";
  const LANG_KEY = "skm_lang_v1";

  /* ------------------------------------------------------------------
   * Illustrative Telangana Sample Profiles (replace or expand as needed)
   * ------------------------------------------------------------------ */
  const SAMPLE_PROFILES = [
    {
      id: "SKM-101",
      initials: "AP",
      gender: "Bride",
      title: "Bride • Software Engineer",
      age: 26,
      height: "5 ft 4 in",
      education: "B.Tech (CSE), JNTUH",
      sector: "IT & Engineering",
      profession: "Senior Software Engineer",
      location: "Hyderabad, Telangana",
      region: "Hyderabad",
      income: "₹18 LPA",
      motherTongue: "Telugu",
      nakshatra: "Rohini / Vrishabha",
      gotra: "Shared privately",
      familyType: "Moderate & Traditional",
      about:
        "Warm, career-focused, and deeply respectful of family traditions. Enjoys Carnatic music and spending weekends with family. Seeking an educated, understanding groom from Telangana with grounded values."
    },
    {
      id: "SKM-102",
      initials: "VR",
      gender: "Groom",
      title: "Groom • Physician (MD)",
      age: 29,
      height: "5 ft 10 in",
      education: "MBBS, MD (Internal Medicine)",
      sector: "Healthcare",
      profession: "Consultant Physician",
      location: "Hanumakonda, Warangal",
      region: "Warangal",
      income: "₹26 LPA",
      motherTongue: "Telugu",
      nakshatra: "Swati / Tula",
      gotra: "Shared privately",
      familyType: "Joint & Well-Educated",
      about:
        "Soft-spoken, compassionate doctor from a respected family of educators in Warangal. Balances hospital service with reading and fitness. Looking for a kind, family-oriented life partner."
    },
    {
      id: "SKM-103",
      initials: "SN",
      gender: "Bride",
      title: "Bride • Asst. Manager (IT)",
      age: 25,
      height: "5 ft 5 in",
      education: "B.Tech (ECE)",
      sector: "IT & Engineering",
      profession: "Software Analyst",
      location: "Jangaon, Telangana",
      region: "Jangaon",
      income: "₹12 LPA",
      motherTongue: "Telugu",
      nakshatra: "Pushyami / Karkataka",
      gotra: "Shared privately",
      familyType: "Traditional Telugu Family",
      about:
        "Raised with strong Telangana cultural roots and close family values. Loves cooking traditional dishes, festivals, and music. Seeking a settled, caring Telugu groom."
    },
    {
      id: "SKM-104",
      initials: "KR",
      gender: "Groom",
      title: "Groom • Chartered Accountant",
      age: 28,
      height: "5 ft 9 in",
      education: "CA, B.Com (Hons)",
      sector: "Finance & Business",
      profession: "Finance Manager",
      location: "Hyderabad, Telangana",
      region: "Hyderabad",
      income: "₹22 LPA",
      motherTongue: "Telugu",
      nakshatra: "Mrigashira / Mithuna",
      gotra: "Shared privately",
      familyType: "Respected Business Family",
      about:
        "Dependable, cheerful, and grounded professional who values mutual respect and humor. Enjoys badminton, temple visits, and family gatherings."
    },
    {
      id: "SKM-105",
      initials: "ML",
      gender: "Bride",
      title: "Bride • Dentist (MDS)",
      age: 25,
      height: "5 ft 3 in",
      education: "BDS, MDS",
      sector: "Healthcare",
      profession: "Dental Surgeon",
      location: "Warangal, Telangana",
      region: "Warangal",
      income: "₹14 LPA",
      motherTongue: "Telugu",
      nakshatra: "Hasta / Kanya",
      gotra: "Shared privately",
      familyType: "Loving Nuclear Family",
      about:
        "Articulate, gentle, and family-loving dentist who values simplicity and kindness. Fond of painting, classical music, and family trips."
    },
    {
      id: "SKM-106",
      initials: "PK",
      gender: "Groom",
      title: "Groom • Govt. Teacher / Lecturer",
      age: 29,
      height: "5 ft 11 in",
      education: "M.Sc, B.Ed",
      sector: "Govt & Banking",
      profession: "Government Junior Lecturer",
      location: "Siddipet, Telangana",
      region: "Other Telangana",
      income: "₹11 LPA",
      motherTongue: "Telugu",
      nakshatra: "Shravana / Makara",
      gotra: "Shared privately",
      familyType: "Traditional & Respected",
      about:
        "Settled in a respected government post in Siddipet with strong roots in Telangana. Seeking a warm, cultured partner to build a happy family together."
    },
    {
      id: "SKM-107",
      initials: "DR",
      gender: "Bride",
      title: "Bride • Assistant Professor",
      age: 27,
      height: "5 ft 4 in",
      education: "Ph.D. (Life Sciences)",
      sector: "Education",
      profession: "University Lecturer",
      location: "Karimnagar, Telangana",
      region: "Other Telangana",
      income: "₹10 LPA",
      motherTongue: "Telugu",
      nakshatra: "Anuradha / Vrischika",
      gotra: "Shared privately",
      familyType: "Academic & Traditional",
      about:
        "Thoughtful, cultured academic with calm temperament and deep respect for elders. Looking for an educated, caring Telangana partner with harmonious family values."
    },
    {
      id: "SKM-108",
      initials: "NR",
      gender: "Groom",
      title: "Groom • Bank Officer (PO)",
      age: 28,
      height: "5 ft 8 in",
      education: "MBA (Finance), B.Tech",
      sector: "Govt & Banking",
      profession: "Scale-II Officer, PSU Bank",
      location: "Zaffargadh / Jangaon, Telangana",
      region: "Jangaon",
      income: "₹13 LPA",
      motherTongue: "Telugu",
      nakshatra: "Magha / Simha",
      gotra: "Shared privately",
      familyType: "Close-Knit Traditional",
      about:
        "Honest, well-settled banking officer with a steady career and warm personality. Appreciates simple living, family unity, and Telugu cultural traditions."
    }
  ];

  /* ------------------------------------------------------------------
   * Helper Utilities
   * ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsappUrl(message) {
    const digits = (CONFIG.whatsappNumber || "919676115798").replace(/\D/g, "");
    const text = encodeURIComponent(
      message || CONFIG.whatsappDefaultMessage || "Namaste, I would like to inquire about Sri Kantamaheswara Marriage Bureau."
    );
    return `https://wa.me/${digits}?text=${text}`;
  }

  function loadShortlist() {
    try {
      const raw = JSON.parse(localStorage.getItem(SHORTLIST_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function saveShortlist(ids) {
    localStorage.setItem(SHORTLIST_KEY, JSON.stringify(ids));
    updateShortlistBadge(ids.length);
  }

  function updateShortlistBadge(count) {
    const badge = $("#shortlistCount");
    if (badge) badge.textContent = String(count);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    if ($$(".modal-backdrop:not([hidden])").length === 0) {
      document.body.style.overflow = "";
    }
  }

  /* ------------------------------------------------------------------
   * Apply Site Config
   * ------------------------------------------------------------------ */
  function applyConfig() {
    $$("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (CONFIG[key]) el.textContent = CONFIG[key];
    });
    $$("[data-config-href]").forEach((el) => {
      const key = el.getAttribute("data-config-href");
      if (CONFIG[key]) el.setAttribute("href", CONFIG[key]);
    });

    const emailLink = $("#contactEmailLink");
    if (emailLink && CONFIG.email) {
      emailLink.setAttribute("href", `mailto:${CONFIG.email}`);
      emailLink.textContent = CONFIG.email;
    }

    const defaultWa = buildWhatsappUrl();
    ["#topWhatsappLink", "#contactWhatsappLink", "#footerWhatsappLink", "#floatingWhatsapp"].forEach((sel) => {
      const el = $(sel);
      if (el) el.setAttribute("href", defaultWa);
    });

    const demoNotice = $("#demoNotice");
    if (demoNotice && CONFIG.showDemoNotice === false) {
      demoNotice.hidden = true;
    }

    const yearEl = $("#currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
   * Navigation & Scroll Effects
   * ------------------------------------------------------------------ */
  function initNavigation() {
    const header = $("#siteHeader");
    const scrollTopBtn = $("#scrollTopBtn");
    const menuToggle = $("#menuToggle");
    const mobileDrawer = $("#mobileDrawer");

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      header?.classList.toggle("scrolled", y > 24);
      if (scrollTopBtn) scrollTopBtn.hidden = y < 480;
    }, { passive: true });

    scrollTopBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function toggleDrawer(forceOpen) {
      const isOpen = typeof forceOpen === "boolean" ? forceOpen : !mobileDrawer.classList.contains("open");
      mobileDrawer.classList.toggle("open", isOpen);
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    menuToggle?.addEventListener("click", () => toggleDrawer());
    $$("#mobileDrawer a").forEach((a) => a.addEventListener("click", () => toggleDrawer(false)));
  }

  function initRevealObserver() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
  }

  /* ------------------------------------------------------------------
   * Sample Profiles Filtering, Cards & Shortlist
   * ------------------------------------------------------------------ */
  let state = {
    gender: "All",
    sector: "All",
    location: "All",
    query: ""
  };

  function getFilteredProfiles() {
    const q = state.query.trim().toLowerCase();
    return SAMPLE_PROFILES.filter((p) => {
      if (state.gender !== "All" && p.gender !== state.gender) return false;
      if (state.sector !== "All" && p.sector !== state.sector) return false;
      if (state.location !== "All" && p.region !== state.location) return false;
      if (q) {
        const hay = `${p.id} ${p.title} ${p.education} ${p.profession} ${p.location} ${p.nakshatra} ${p.sector} ${p.motherTongue}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderProfiles() {
    const grid = $("#profilesGrid");
    const countEl = $("#resultsCount");
    const resetBtn = $("#resetFiltersBtn");
    if (!grid) return;

    const filtered = getFilteredProfiles();
    const shortlist = new Set(loadShortlist());
    const hasFilters = state.gender !== "All" || state.sector !== "All" || state.location !== "All" || state.query.trim() !== "";

    if (resetBtn) resetBtn.hidden = !hasFilters;
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${SAMPLE_PROFILES.length} sample profiles`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p><strong>No sample profiles match those filters right now.</strong></p>
          <p>Reset filters or register your requirements so our matchmaker can search our private offline registry.</p>
          <button type="button" class="btn btn-outline btn-sm" id="emptyResetBtn">Clear Filters</button>
        </div>
      `;
      $("#emptyResetBtn")?.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const isSaved = shortlist.has(p.id);
      return `
        <article class="profile-card">
          <div class="profile-banner ${p.gender === "Groom" ? "groom" : "bride"}">
            <div class="profile-top-row">
              <span class="profile-id">${escapeHtml(p.id)}</span>
              <button type="button" class="fav-btn ${isSaved ? "active" : ""}" data-fav-id="${escapeHtml(p.id)}" aria-label="${isSaved ? "Remove from shortlist" : "Add to shortlist"}" title="${isSaved ? "Shortlisted" : "Shortlist profile"}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
            </div>
            <div class="profile-monogram" aria-hidden="true">${escapeHtml(p.initials)}</div>
            <span class="profile-role-badge">✓ Verified Sample</span>
          </div>
          <div class="profile-body">
            <h3 class="profile-title">${escapeHtml(p.title)}</h3>
            <p class="profile-sub">${escapeHtml(p.age)} yrs • ${escapeHtml(p.height)} • ${escapeHtml(p.motherTongue)}</p>
            <ul class="profile-specs">
              <li><span>Education</span><span>${escapeHtml(p.education)}</span></li>
              <li><span>Location</span><span>${escapeHtml(p.location)}</span></li>
              <li><span>Nakshatra</span><span>${escapeHtml(p.nakshatra)}</span></li>
            </ul>
            <button type="button" class="btn btn-outline btn-sm btn-block" data-view-id="${escapeHtml(p.id)}">View Full Biodata</button>
          </div>
        </article>
      `;
    }).join("");

    $$("[data-fav-id]", grid).forEach((btn) => {
      btn.addEventListener("click", () => toggleShortlist(btn.getAttribute("data-fav-id")));
    });
    $$("[data-view-id]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openProfileDetail(btn.getAttribute("data-view-id")));
    });
  }

  function toggleShortlist(id) {
    const ids = loadShortlist();
    const idx = ids.indexOf(id);
    if (idx === -1) ids.push(id);
    else ids.splice(idx, 1);
    saveShortlist(ids);
    renderProfiles();
    if (!$("#shortlistModal").hidden) renderShortlistModal();
  }

  function openProfileDetail(id) {
    const p = SAMPLE_PROFILES.find((item) => item.id === id);
    if (!p) return;
    const isSaved = loadShortlist().includes(p.id);
    const waMsg = `Namaste, I am interested in learning more about profile ${p.id} (${p.title}, ${p.location}) — Sri Kantamaheswara Marriage Bureau.`;

    $("#profileModalBody").innerHTML = `
      <div class="detail-top">
        <div class="profile-monogram" aria-hidden="true">${escapeHtml(p.initials)}</div>
        <div>
          <span class="profile-id">${escapeHtml(p.id)} • Sample Profile</span>
          <h3 id="modalProfileTitle" style="margin:0.35rem 0 0.15rem;font-family:var(--font-display);font-size:1.75rem;color:var(--maroon-deep);">${escapeHtml(p.title)}</h3>
          <p style="margin:0;color:var(--ink-muted);font-size:0.9rem;">${escapeHtml(p.age)} yrs • ${escapeHtml(p.height)} • ${escapeHtml(p.location)}</p>
        </div>
      </div>

      <div class="detail-grid">
        <div class="detail-field"><span>Education</span><strong>${escapeHtml(p.education)}</strong></div>
        <div class="detail-field"><span>Profession</span><strong>${escapeHtml(p.profession)}</strong></div>
        <div class="detail-field"><span>Annual Income</span><strong>${escapeHtml(p.income)}</strong></div>
        <div class="detail-field"><span>Mother Tongue</span><strong>${escapeHtml(p.motherTongue)}</strong></div>
        <div class="detail-field"><span>Nakshatra / Raasi</span><strong>${escapeHtml(p.nakshatra)}</strong></div>
        <div class="detail-field"><span>Family Background</span><strong>${escapeHtml(p.familyType)}</strong></div>
      </div>

      <p class="detail-about">${escapeHtml(p.about)}</p>

      <div class="modal-actions">
        <a href="${buildWhatsappUrl(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp">Inquire on WhatsApp</a>
        <button type="button" class="btn btn-outline" id="modalShortlistToggle">${isSaved ? "Remove Shortlist" : "Shortlist Profile"}</button>
        <a href="#register" class="btn btn-secondary" id="modalRegisterLink">Register Interest</a>
      </div>
    `;

    $("#modalShortlistToggle")?.addEventListener("click", () => {
      toggleShortlist(p.id);
      openProfileDetail(p.id);
    });
    $("#modalRegisterLink")?.addEventListener("click", () => {
      closeModal("profileModal");
      const exp = $("#expectations");
      if (exp && !exp.value.includes(p.id)) {
        exp.value = `Interested in profile similar to ${p.id} (${p.title}). ${exp.value}`.trim();
      }
    });

    openModal("profileModal");
  }

  function renderShortlistModal() {
    const body = $("#shortlistBody");
    const ids = loadShortlist();
    const items = ids.map((id) => SAMPLE_PROFILES.find((p) => p.id === id)).filter(Boolean);

    if (items.length === 0) {
      body.innerHTML = `
        <p style="color:var(--ink-muted);margin:0 0 1.2rem;">You haven't shortlisted any sample profiles yet. Click the heart icon on any profile card to save it here.</p>
        <button type="button" class="btn btn-primary" data-close-modal="shortlistModal">Browse Sample Matches</button>
      `;
      $("[data-close-modal='shortlistModal']", body)?.addEventListener("click", () => closeModal("shortlistModal"));
      return;
    }

    const listText = items.map((p) => `• ${p.id} — ${p.title} (${p.location})`).join("\n");
    const waMsg = `Namaste, I have shortlisted these sample profiles at Sri Kantamaheswara Marriage Bureau and would like similar verified matches:\n${listText}`;

    body.innerHTML = `
      <p style="color:var(--ink-muted);margin:0 0 1rem;">Forward your shortlisted profile references to our bureau desk via WhatsApp to receive matching verified biodatas privately.</p>
      ${items.map((p) => `
        <div class="shortlist-row">
          <div>
            <strong>${escapeHtml(p.id)} • ${escapeHtml(p.title)}</strong>
            <small>${escapeHtml(p.age)} yrs • ${escapeHtml(p.education)} • ${escapeHtml(p.location)}</small>
          </div>
          <button type="button" class="text-btn" data-remove-id="${escapeHtml(p.id)}">Remove</button>
        </div>
      `).join("")}
      <div class="modal-actions" style="margin-top:1.35rem;">
        <a href="${buildWhatsappUrl(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp">Send Shortlist on WhatsApp</a>
        <button type="button" class="btn btn-outline" id="clearShortlistBtn">Clear All</button>
      </div>
    `;

    $$("[data-remove-id]", body).forEach((btn) => {
      btn.addEventListener("click", () => toggleShortlist(btn.getAttribute("data-remove-id")));
    });
    $("#clearShortlistBtn")?.addEventListener("click", () => {
      saveShortlist([]);
      renderProfiles();
      renderShortlistModal();
    });
  }

  function resetFilters() {
    state = { gender: "All", sector: "All", location: "All", query: "" };
    $$(".filter-tab").forEach((t) => {
      const active = t.getAttribute("data-gender") === "All";
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    $("#sectorFilter").value = "All";
    $("#locationFilter").value = "All";
    $("#searchInput").value = "";
    renderProfiles();
  }

  function initFilters() {
    $$(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.gender = tab.getAttribute("data-gender");
        $$(".filter-tab").forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });
        renderProfiles();
      });
    });

    $("#sectorFilter")?.addEventListener("change", (e) => {
      state.sector = e.target.value;
      renderProfiles();
    });

    $("#locationFilter")?.addEventListener("change", (e) => {
      state.location = e.target.value;
      renderProfiles();
    });

    $("#searchInput")?.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderProfiles();
    });

    $("#resetFiltersBtn")?.addEventListener("click", resetFilters);

    $("#openShortlistBtn")?.addEventListener("click", () => {
      renderShortlistModal();
      openModal("shortlistModal");
    });

    updateShortlistBadge(loadShortlist().length);
    renderProfiles();
  }

  /* ------------------------------------------------------------------
   * Plan Selection Shortcuts
   * ------------------------------------------------------------------ */
  function initPlans() {
    $$(".select-plan-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const plan = btn.getAttribute("data-plan");
        const select = $("#selectedPlan");
        if (select && plan) select.value = plan;
        $("#register")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------
   * Registration Form + Instant Summary + Download + WhatsApp Forward
   * ------------------------------------------------------------------ */
  function calcAge(dobStr) {
    if (!dobStr) return null;
    const dob = new Date(dobStr);
    if (Number.isNaN(dob.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    return age >= 0 && age < 120 ? age : null;
  }

  function formatSummary(data) {
    return [
      `${CONFIG.fullName || "Sri Kantamaheswara Marriage Bureau"}`,
      `Registration Reference: ${data.refId}`,
      `Date: ${data.submittedAt}`,
      `------------------------------------`,
      `Profile For: ${data.profileFor}`,
      `Full Name: ${data.fullName}`,
      `Gender: ${data.gender}`,
      `Date of Birth: ${data.dob}${data.age ? ` (${data.age} yrs)` : ""}`,
      `Height: ${data.height}`,
      `Marital Status: ${data.maritalStatus}`,
      `Education: ${data.education}`,
      `Occupation: ${data.occupation}`,
      `Work Location: ${data.workLocation || "—"}`,
      `Annual Income: ${data.income}`,
      `Community / Language: ${data.community || "—"}`,
      `Native Place: ${data.nativePlace || "—"}`,
      `Raasi & Nakshatra: ${data.nakshatra || "—"}`,
      `Gotra: ${data.gotra || "—"}`,
      `Plan Interest: ${data.selectedPlan}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Email: ${data.email || "—"}`,
      `Preferences: ${data.expectations || "—"}`
    ].join("\n");
  }

  function showSubmissionModal(data) {
    const summaryText = formatSummary(data);
    const waUrl = buildWhatsappUrl(`Namaste, I am sharing my marriage bureau registration summary:\n\n${summaryText}`);

    $("#successModalBody").innerHTML = `
      <span class="ref-badge">Reference ID: ${escapeHtml(data.refId)}</span>
      <h3 id="successTitle" style="margin:0 0 0.45rem;font-family:var(--font-display);font-size:2rem;color:var(--maroon-deep);">Registration Summary Ready</h3>
      <p style="margin:0;color:var(--ink-muted);font-size:0.93rem;">Thank you, <strong>${escapeHtml(data.fullName)}</strong>. Your biodata summary is saved locally in your browser. Forward it directly to our bureau desk on WhatsApp or download a copy for your family.</p>
      <pre class="summary-box">${escapeHtml(summaryText)}</pre>
      <div class="modal-actions">
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">Send via WhatsApp</a>
        <button type="button" class="btn btn-secondary" id="downloadSummaryBtn">Download Summary (.txt)</button>
        <button type="button" class="btn btn-outline" id="printSummaryBtn">Print Biodata</button>
      </div>
    `;

    $("#downloadSummaryBtn")?.addEventListener("click", () => {
      const blob = new Blob([summaryText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.refId}-biodata.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    $("#printSummaryBtn")?.addEventListener("click", () => {
      const win = window.open("", "_blank", "width=720,height=800");
      if (!win) return;
      win.document.write(`
        <html><head><title>${escapeHtml(data.refId)} — Biodata Summary</title>
        <style>body{font-family:Georgia,serif;padding:40px;color:#261A16;line-height:1.7}h1{color:#6B1422;border-bottom:2px solid #C5963A;padding-bottom:10px}pre{white-space:pre-wrap;font-family:sans-serif;font-size:14px;background:#FBF6EE;padding:24px;border:1px solid #E5D7C3;border-radius:10px}</style>
        </head><body><h1>${escapeHtml(CONFIG.fullName || "Sri Kantamaheswara Marriage Bureau")}</h1><pre>${escapeHtml(summaryText)}</pre></body></html>
      `);
      win.document.close();
      win.focus();
      win.print();
    });

    openModal("successModal");
  }

  function refreshSavedBanner() {
    const banner = $("#savedSubmissionBanner");
    const refEl = $("#savedSubmissionRef");
    try {
      const saved = JSON.parse(localStorage.getItem(SUBMISSION_KEY) || "null");
      if (saved && saved.refId && banner && refEl) {
        banner.hidden = false;
        refEl.textContent = `Ref: ${saved.refId} • ${saved.fullName}`;
      }
    } catch {
      /* ignore */
    }
  }

  function initRegistrationForm() {
    const form = $("#registrationForm");
    const dobInput = $("#dob");
    const agePreview = $("#agePreview");
    const errEl = $("#formError");

    dobInput?.addEventListener("change", () => {
      const age = calcAge(dobInput.value);
      agePreview.textContent = age !== null ? `(${age} yrs)` : "";
    });

    $("#viewSavedSubmissionBtn")?.addEventListener("click", () => {
      try {
        const saved = JSON.parse(localStorage.getItem(SUBMISSION_KEY) || "null");
        if (saved) showSubmissionModal(saved);
      } catch {
        /* ignore */
      }
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      errEl.hidden = true;

      const fullName = $("#fullName").value.trim();
      const gender = $("#gender").value;
      const dob = $("#dob").value;
      const education = $("#education").value.trim();
      const occupation = $("#occupation").value.trim();
      const phone = $("#phone").value.trim();
      const consent = $("#consentCheck").checked;

      const missing = [];
      if (!fullName) missing.push("Full Name");
      if (!gender) missing.push("Gender");
      if (!dob) missing.push("Date of Birth");
      if (!education) missing.push("Highest Qualification");
      if (!occupation) missing.push("Occupation / Role");
      if (phone.replace(/\D/g, "").length < 8) missing.push("a valid Phone / WhatsApp number");
      if (!consent) missing.push("contact consent checkbox");

      if (missing.length > 0) {
        errEl.textContent = `Please complete: ${missing.join(", ")}.`;
        errEl.hidden = false;
        return;
      }

      const age = calcAge(dob);
      if (age !== null && age < 18) {
        errEl.textContent = "Candidate must be at least 18 years old to register.";
        errEl.hidden = false;
        return;
      }

      const refId = `SKM-REG-${Math.floor(1000 + Math.random() * 9000)}`;
      const data = {
        refId,
        submittedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        profileFor: $("#profileFor").value,
        fullName,
        gender,
        dob,
        age,
        height: $("#height").value,
        maritalStatus: $("#maritalStatus").value,
        education,
        occupation,
        workLocation: $("#workLocation").value.trim(),
        income: $("#income").value,
        community: $("#community").value.trim(),
        nativePlace: $("#nativePlace").value.trim(),
        nakshatra: $("#nakshatra").value.trim(),
        gotra: $("#gotra").value.trim(),
        phone,
        email: $("#email").value.trim(),
        selectedPlan: $("#selectedPlan").value,
        expectations: $("#expectations").value.trim()
      };

      try {
        localStorage.setItem(SUBMISSION_KEY, JSON.stringify(data));
      } catch {
        /* ignore quota issues */
      }

      refreshSavedBanner();
      showSubmissionModal(data);
    });

    refreshSavedBanner();
  }

  /* ------------------------------------------------------------------
   * FAQ Accordion & Callback Form
   * ------------------------------------------------------------------ */
  function initFaq() {
    $$(".faq-item").forEach((item) => {
      const btn = $(".faq-question", item);
      const ans = $(".faq-answer", item);
      btn?.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        $$(".faq-item").forEach((other) => {
          other.classList.remove("open");
          $(".faq-question", other)?.setAttribute("aria-expanded", "false");
          const otherAns = $(".faq-answer", other);
          if (otherAns) otherAns.style.maxHeight = "0px";
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          ans.style.maxHeight = `${ans.scrollHeight}px`;
        }
      });
    });
  }

  function initCallbackForm() {
    const form = $("#callbackForm");
    const feedback = $("#callbackFeedback");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cbName").value.trim();
      const phone = $("#cbPhone").value.trim();
      const lookingFor = $("#cbLookingFor").value;
      const time = $("#cbTime").value;

      if (!name || phone.replace(/\D/g, "").length < 8) {
        feedback.textContent = "Please enter your name and a valid phone number.";
        feedback.hidden = false;
        feedback.style.background = "#FDECEA";
        feedback.style.color = "#8E1B1B";
        feedback.style.borderColor = "#F3B8B2";
        return;
      }

      const waUrl = buildWhatsappUrl(
        `Namaste, callback request from ${name} (${phone}). Looking for: ${lookingFor}. Preferred call time: ${time}.`
      );
      feedback.style.background = "";
      feedback.style.color = "";
      feedback.style.borderColor = "";
      feedback.innerHTML = `Thank you, <strong>${escapeHtml(name)}</strong>! Your callback request is noted for <strong>${escapeHtml(time)}</strong>. <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">Send directly on WhatsApp →</a>`;
      feedback.hidden = false;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------
   * Global Modal Controls
   * ------------------------------------------------------------------ */
  function initModals() {
    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $$(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
      }
    });
  }

  /* ------------------------------------------------------------------
   * Bilingual Language Engine (English / Telugu)
   * ------------------------------------------------------------------ */
  function applyLanguage(lang) {
    const chosen = TRANSLATIONS[lang] ? lang : "en";
    const dict = TRANSLATIONS[chosen] || {};
    document.documentElement.setAttribute("lang", chosen);

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    $$("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    $$(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === chosen;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem(LANG_KEY, chosen);
    } catch {
      /* ignore */
    }
  }

  function initLanguageToggle() {
    let initial = CONFIG.defaultLang || "en";
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && TRANSLATIONS[saved]) initial = saved;
    } catch {
      /* ignore */
    }
    applyLanguage(initial);

    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  /* ------------------------------------------------------------------
   * Initialize Everything
   * ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    initLanguageToggle();
    initNavigation();
    initRevealObserver();
    initFilters();
    initPlans();
    initRegistrationForm();
    initFaq();
    initCallbackForm();
    initModals();
  });
})();
