/* Builds the page from talks.js. You should not need to edit this file. */

(function () {
  "use strict";

  const UI = {
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
    cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>`,
    video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/></svg>`,
    chev: `<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  };

  /* ---------- Helpers ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function safeLink(u) {
    return /^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "";
  }

  // Slides can be a web link, or a file uploaded to the "slides" folder.
  function slidesLink(u) {
    const s = String(u || "").trim();
    return safeLink(s) || (/^slides\/[^\\]+$/i.test(s) && !s.includes("..") ? encodeURI(s) : "");
  }

  function paragraphs(s) {
    return String(s || "").trim().split(/\n\s*\n/).filter(Boolean)
      .map(p => `<p>${esc(p.trim())}</p>`).join("");
  }

  function parseDate(str) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(str || "").trim());
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d) ? null : d;
  }

  function niceTime(t) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "").trim());
    if (!m) return t || "";
    let h = +m[1];
    const ampm = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return `${h}:${m[2]} ${ampm}`;
  }

  const fmt = (d, opts) => d.toLocaleDateString("en-GB", opts);
  const longDate = d => fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const shortDate = d => fmt(d, { day: "numeric", month: "short", year: "numeric" });

  function initials(name) {
    return String(name || "?").trim().split(/\s+/).filter(Boolean)
      .map(w => w[0]).slice(0, 2).join("").toUpperCase();
  }

  function whenBadge(diffDays) {
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays <= 7) return `In ${diffDays} days`;
    return "";
  }

  /* ---------- Site details ---------- */

  const site = Object.assign({
    name: "Chalk & Chai",
    tagline: "",
    institute: "",
    instituteFull: "",
    since: "",
    email: "",
  }, typeof SITE === "object" ? SITE : {});

  document.querySelectorAll("[data-site]").forEach(el => {
    const v = site[el.dataset.site];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-mail]").forEach(el => {
    if (!site.email) return;
    el.textContent = site.email;
    if (el.tagName === "A") el.href = "mailto:" + site.email;
  });

  /* ---------- Top picture slideshow ---------- */

  const hero = document.querySelector(".hero, .page-hero");
  const heroImgs = hero ? Array.from(hero.querySelectorAll(".hero-art")) : [];
  if (heroImgs.length > 1) {
    const SLIDE_MS = 4000; // time each picture stays, in milliseconds
    let current = 0;
    let wanted = 0;
    let timer = null;
    const controls = document.createElement("div");
    controls.className = "hero-controls";
    const load = img => { if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } };

    const show = i => {
      const img = heroImgs[i];
      wanted = i;
      load(img);
      const swap = () => {
        if (wanted !== i) return; // another picture was chosen while this one loaded
        current = i;
        heroImgs.forEach((el, k) => {
          el.classList.toggle("is-on", k === i);
          el.setAttribute("aria-hidden", String(k !== i || !el.alt));
        });
        dots.forEach((d, k) => d.setAttribute("aria-current", String(k === i)));
        load(heroImgs[(i + 1) % heroImgs.length]);
      };
      // wait for the picture, so the top never goes blank
      if (img.complete && img.naturalWidth) swap();
      else img.addEventListener("load", swap, { once: true });
    };

    const dots = heroImgs.map((img, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dot";
      b.setAttribute("aria-label", `Show picture ${i + 1} of ${heroImgs.length}`);
      b.addEventListener("click", () => { show(i); if (timer) { stop(); play(); } });
      controls.appendChild(b);
      return b;
    });

    const toggle = document.createElement("button");
    toggle.type = "button";
    const stop = () => { clearInterval(timer); timer = null; toggle.textContent = "▶"; toggle.setAttribute("aria-label", "Play slideshow"); };
    const play = () => { timer = setInterval(() => show((current + 1) % heroImgs.length), SLIDE_MS); toggle.textContent = "❚❚"; toggle.setAttribute("aria-label", "Pause slideshow"); };
    toggle.addEventListener("click", () => timer ? stop() : play());
    controls.appendChild(toggle);
    hero.appendChild(controls);

    show(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) stop(); else play();
  }

  /* ---------- Organisers ---------- */

  const orgEl = document.getElementById("organiser-list");
  if (orgEl) {
    const orgs = (typeof ORGANISERS !== "undefined" && Array.isArray(ORGANISERS)) ? ORGANISERS : [];
    orgEl.innerHTML = orgs.length ? orgs.map(o => `
      <li>
        <span class="avatar" aria-hidden="true">${esc(initials(o.name || o.email))}</span>
        <span>
          ${o.name ? `<span class="org-name">${esc(o.name)}</span>` : ""}
          ${o.role ? `<span class="org-role">${esc(o.role)}</span>` : ""}
          ${o.email ? `<a class="org-mail" href="mailto:${esc(o.email)}">${esc(o.email)}</a>` : ""}
        </span>
      </li>`).join("")
      : (site.email ? `<li><a class="org-mail" href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>` : "");
  }

  const pastOrgs = (typeof PAST_ORGANISERS !== "undefined" && Array.isArray(PAST_ORGANISERS)) ? PAST_ORGANISERS : [];
  const pastOrgBox = document.getElementById("past-organisers");
  if (pastOrgBox && pastOrgs.length) {
    document.getElementById("past-organiser-list").innerHTML = pastOrgs.map(o => `
      <li>
        <span class="avatar" aria-hidden="true">${esc(initials(o.name))}</span>
        <span>
          <span class="org-name">${esc(o.name)}</span>
          ${(o.role || o.years) ? `<span class="org-role">${esc([o.role, o.years].filter(Boolean).join(" · "))}</span>` : ""}
        </span>
      </li>`).join("");
    pastOrgBox.hidden = false;
  }

  /* ---------- Talks ---------- */

  const upEl = document.getElementById("upcoming-list");
  const pastEl = document.getElementById("past-list");

  if (!upEl || !pastEl) {
    // not the home page
  } else if (typeof TALKS === "undefined" || !Array.isArray(TALKS)) {
    upEl.innerHTML = `<div class="empty"><strong>The talk list could not be read.</strong>
      There is probably a small typo in <code>talks.js</code> — often a missing comma, quote or bracket.
      Check the last change you made to that file.</div>`;
    pastEl.innerHTML = "";
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const talks = TALKS
      .map(t => Object.assign({}, t, { _d: parseDate(t.date) }))
      .filter(t => {
        if (!t._d) console.warn("Skipping talk with a bad date (use YYYY-MM-DD):", t);
        return t._d;
      });

    const byTime = (a, b) => (a._d - b._d) || String(a.time || "").localeCompare(String(b.time || ""));
    const upcoming = talks.filter(t => t._d >= today).sort(byTime);
    const past = talks.filter(t => t._d < today).sort((a, b) => byTime(b, a));

    // Upcoming
    if (upcoming.length) {
      upEl.innerHTML = upcoming.map(t => {
        const diff = Math.round((t._d - today) / 86400000);
        const badge = whenBadge(diff);
        return `
        <article class="talk">
          <div class="talk-date" aria-label="${esc(longDate(t._d))}">
            <span class="d-month">${esc(fmt(t._d, { month: "short" }))}</span>
            <span class="d-day">${t._d.getDate()}</span>
            <span class="d-week">${esc(fmt(t._d, { weekday: "long" }))}</span>
            <span class="d-year">${t._d.getFullYear()}</span>
          </div>
          <div class="talk-body">
            ${(badge || t.online) ? `<div class="talk-top">${t.online ? `<span class="online-pill">Online talk</span>` : ""}${badge ? `<span class="soon">${badge}</span>` : ""}</div>` : ""}
            <div class="speaker">
              <span class="avatar" aria-hidden="true">${esc(initials(t.speaker))}</span>
              <div>
                <div class="speaker-name">${esc(t.speaker)}${safeLink(t.website) ? ` <a class="speaker-web" href="${esc(safeLink(t.website))}" target="_blank" rel="noopener">Website ↗</a>` : ""}</div>
                ${t.about ? `<div class="speaker-about">${esc(t.about)}</div>` : ""}
              </div>
            </div>
            <h3>${esc(t.title)}</h3>
            ${t.oneLine ? `<p class="one-line">${esc(t.oneLine)}</p>` : ""}
            <ul class="facts">
              <li>${UI.cal}${esc(longDate(t._d))}</li>
              ${t.time ? `<li>${UI.clock}${esc(niceTime(t.time))}</li>` : ""}
              ${t.venue ? `<li>${UI.pin}${esc(t.venue)}</li>` : ""}
              ${t.online ? `<li>${UI.video}${safeLink(t.link) ? `<a href="${esc(safeLink(t.link))}" target="_blank" rel="noopener">Join online</a>` : "Online (link shared before the talk)"}</li>` : ""}
            </ul>
            ${t.abstract ? `<p class="abstract">${esc(t.abstract)}</p>` : ""}
          </div>
        </article>`;
      }).join("");

      const n = upcoming[0];
      const nt = document.getElementById("next-talk");
      nt.innerHTML = `
        <span class="nt-label">Next talk</span>
        <span class="nt-title">${esc(n.title)}</span>
        <span class="nt-meta">${esc(n.speaker)} · ${esc(fmt(n._d, { weekday: "short", day: "numeric", month: "short" }))}${n.time ? " · " + esc(niceTime(n.time)) : ""}${n.venue ? " · " + esc(n.venue) : ""}${n.online ? " · Online" : ""}</span>`;
      nt.hidden = false;
    } else {
      upEl.innerHTML = `<div class="empty"><strong>No talks scheduled right now.</strong>
        The next one is being planned. Want it to be yours? <a href="#about">Get in touch.</a></div>`;
    }

    // Past
    if (past.length) {
      pastEl.innerHTML = past.map(t => {
        const slides = slidesLink(t.slides);
        const recording = safeLink(t.recording);
        const website = safeLink(t.website);
        const links = [
          slides ? `<a href="${esc(slides)}" target="_blank" rel="noopener">View slides →</a>` : "",
          recording ? `<a href="${esc(recording)}" target="_blank" rel="noopener">Watch recording →</a>` : "",
          website ? `<a href="${esc(website)}" target="_blank" rel="noopener">Speaker's website ↗</a>` : "",
        ].join("");
        return `
        <details class="past-item">
          <summary>
            <span class="past-date">${esc(shortDate(t._d))}</span>
            <span class="past-main">
              <span class="past-title">${esc(t.title)}</span><br>
              <span class="past-speaker">${esc(t.speaker)}${t.about ? " · " + esc(t.about) : ""}</span>
            </span>
            ${UI.chev}
          </summary>
          <div class="past-detail">
            ${t.oneLine ? `<p><strong>${esc(t.oneLine)}</strong></p>` : ""}
            ${t.abstract ? `<p>${esc(t.abstract)}</p>` : ""}
            ${t.summary ? `<div class="talk-summary"><h4>Summary from the speaker</h4>${paragraphs(t.summary)}</div>` : ""}
            <p class="meta">${esc(longDate(t._d))}${t.time ? " · " + esc(niceTime(t.time)) : ""}${t.venue ? " · " + esc(t.venue) : ""}${t.online ? " · Online talk" : ""}</p>
            ${links ? `<p class="past-links">${links}</p>` : ""}
          </div>
        </details>`;
      }).join("");
    } else {
      pastEl.innerHTML = `<p class="section-sub" style="padding-top:16px">Past talks will appear here.</p>`;
    }
  }

})();
