(() => {
  "use strict";

  const config = window.ARRUH_CONFIG;
  if (!config) return;

  const SVG_NS = "http://www.w3.org/2000/svg";

  const ICON_PATHS = {
    instagram: [
      { tag: "rect", attrs: { x: "2", y: "2", width: "20", height: "20", rx: "5" } },
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } },
      { tag: "circle", attrs: { cx: "17.5", cy: "6.5", r: "1", fill: "currentColor", stroke: "none" } }
    ],
    tiktok: [
      {
        tag: "path",
        attrs: {
          d: "M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"
        }
      }
    ],
    whatsapp: [
      {
        tag: "path",
        attrs: {
          d: "M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"
        }
      },
      {
        tag: "path",
        attrs: {
          d: "M9.2 7.5h-.8c-.5 0-.9.4-.9 1 0 1.4.8 3.1 2.2 4.5s3.1 2.2 4.5 2.2c.6 0 1-.4 1-.9v-.8c0-.3-.2-.5-.4-.6l-1.5-.7c-.3-.1-.6-.1-.8.2l-.5.6c-.2.2-.5.2-.7.1-.8-.4-1.6-1.2-2-2-.1-.2-.1-.5.1-.7l.6-.5c.2-.2.3-.5.2-.8l-.7-1.5c-.1-.2-.3-.4-.6-.4z",
          fill: "currentColor",
          stroke: "none"
        }
      }
    ],
    youtube: [
      { tag: "rect", attrs: { x: "2", y: "5", width: "20", height: "14", rx: "4" } },
      { tag: "polygon", attrs: { points: "10 9 16 12 10 15 10 9", fill: "currentColor", stroke: "none" } }
    ],
    maps: [
      { tag: "path", attrs: { d: "M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z" } },
      { tag: "circle", attrs: { cx: "12", cy: "11", r: "2.5" } }
    ],
    website: [
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
      { tag: "path", attrs: { d: "M2 12h20" } },
      { tag: "path", attrs: { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" } }
    ],
    wallet: [
      { tag: "rect", attrs: { x: "2", y: "5", width: "20", height: "14", rx: "2" } },
      { tag: "path", attrs: { d: "M2 10h20M6 15h4" } }
    ],
    passport: [
      { tag: "rect", attrs: { x: "5", y: "3", width: "14", height: "18", rx: "2" } },
      { tag: "circle", attrs: { cx: "12", cy: "10", r: "2.5" } },
      { tag: "path", attrs: { d: "M9 16h6" } }
    ],
    heart: [
      {
        tag: "path",
        attrs: {
          d: "M12 21s-7-4.35-9.33-8.28C.68 9.38 2.42 5 6.3 5c2.16 0 3.63 1.15 4.7 2.47C12.07 6.15 13.54 5 15.7 5c3.88 0 5.62 4.38 3.63 7.72C19 16.65 12 21 12 21z"
        }
      }
    ],
    users: [
      { tag: "path", attrs: { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" } },
      { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
      { tag: "path", attrs: { d: "M23 21v-2a4 4 0 0 0-3-3.87" } },
      { tag: "path", attrs: { d: "M16 3.13a4 4 0 0 1 0 7.75" } }
    ],
    video: [
      { tag: "rect", attrs: { x: "2", y: "6", width: "14", height: "12", rx: "2" } },
      { tag: "path", attrs: { d: "M22 8l-6 4 6 4V8z" } }
    ],
    shield: [
      { tag: "path", attrs: { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" } },
      { tag: "path", attrs: { d: "M9 12l2 2 4-4" } }
    ],
    receipt: [
      { tag: "path", attrs: { d: "M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2-3-2z" } },
      { tag: "path", attrs: { d: "M8 8h8M8 12h8M8 16h5" } }
    ],
    compass: [
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
      { tag: "polygon", attrs: { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" } }
    ],
    map: [
      { tag: "polygon", attrs: { points: "1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" } },
      { tag: "path", attrs: { d: "M8 2v16M16 6v16" } }
    ],
    chevron: [
      { tag: "path", attrs: { d: "M9 18l6-6-6-6" } }
    ],
    check: [
      { tag: "path", attrs: { d: "M20 6L9 17l-5-5" } }
    ]
  };

  function createSvg(iconName, className = "") {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);

    const shapes = ICON_PATHS[iconName] || ICON_PATHS.chevron;
    for (const shape of shapes) {
      const el = document.createElementNS(SVG_NS, shape.tag);
      for (const [k, v] of Object.entries(shape.attrs)) {
        el.setAttribute(k, v);
      }
      svg.appendChild(el);
    }
    return svg;
  }

  function showToast(message) {
    const toast = document.getElementById("toast-region");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  function sanitizeText(value, maxLength = 120) {
    return String(value || "")
      .replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLength);
  }

  function sanitizeHandle(value) {
    return String(value || "")
      .replace(/^@+/, "")
      .replace(/[^a-zA-Z0-9._-]/g, "")
      .slice(0, 40);
  }

  function sanitizeExternalUrl(rawUrl) {
    if (!rawUrl || rawUrl === "#") return "#";
    try {
      const parsed = new URL(String(rawUrl), window.location.origin);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch {
      // Invalid URL
    }
    return "#";
  }

  function sanitizeAssetPath(rawPath) {
    const val = String(rawPath || "").trim();
    if (!val || val.startsWith("//") || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(val)) {
      return "";
    }
    return val;
  }

  async function copyToClipboard(text, successMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.className = "visually-hidden";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      showToast(successMessage);
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin secara manual.");
    }
  }

  function detectLeadSource() {
    const params = new URLSearchParams(window.location.search);
    const utmSource = sanitizeHandle(params.get("utm_source")).toLowerCase();
    const igHandle = sanitizeHandle(params.get("ig"));
    const ttHandle = sanitizeHandle(params.get("tiktok"));
    const ref = sanitizeHandle(params.get("ref")).toLowerCase();

    if (utmSource === "ig" || utmSource === "instagram" || igHandle) {
      return {
        label: "Instagram",
        banner: igHandle
          ? `Khusus Sahabat Instagram (@${igHandle}) — Konsultasi Umroh Gratis`
          : "Khusus Sahabat Instagram — Konsultasi Umroh Gratis & Cek Seat"
      };
    }
    if (utmSource === "tiktok" || ttHandle || ref === "tiktok") {
      return {
        label: "TikTok",
        banner: ttHandle
          ? `Khusus Sahabat TikTok (@${ttHandle}) — Konsultasi Umroh Gratis`
          : "Khusus Sahabat TikTok — Konsultasi Umroh Gratis & Cek Seat"
      };
    }
    if (utmSource) {
      return {
        label: utmSource,
        banner: ""
      };
    }
    return {
      label: "Link Bio Resmi",
      banner: ""
    };
  }

  function buildWhatsAppUrl(messageText) {
    const number = (config.contact.whatsappNumber || "").replace(/\D/g, "");
    if (!number) return "#";
    return `https://wa.me/${number}?text=${encodeURIComponent(messageText)}`;
  }

  function hydrateBrand(leadSource) {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    setText("brand-greeting", config.brand.greetingArabic);
    setText("brand-name", config.brand.name);
    setText("brand-legal", config.brand.legalName);
    setText("brand-badge", config.brand.badge);
    setText("brand-location", config.brand.locationLabel);
    setText("brand-tagline", config.brand.tagline);
    setText("spotlight-eyebrow", config.spotlight.eyebrow);
    setText("spotlight-title", config.spotlight.title);
    setText("spotlight-desc", config.spotlight.description);
    setText("spotlight-cta-label", config.spotlight.ctaLabel);
    setText("office-legal-name", config.brand.legalName);
    setText("office-address", config.contact.officeAddress);
    setText("office-hours", config.contact.officeHours);
    setText("footer-legal", config.brand.legalName);
    setText("sticky-wa-display", `Admin: ${config.contact.whatsappDisplay}`);
    setText("current-year", String(new Date().getFullYear()));

    // Update banner & logo images from config.js only if different from initial HTML
    const safeBanner = sanitizeAssetPath(config.brand.bannerImage);
    const bannerImg = document.getElementById("hero-banner-img");
    if (bannerImg && safeBanner && bannerImg.getAttribute("src") !== safeBanner) {
      bannerImg.src = safeBanner;
    }

    const safeLogo = sanitizeAssetPath(config.brand.logoImage);
    const avatarImg = document.getElementById("brand-avatar-img");
    if (avatarImg && safeLogo && avatarImg.getAttribute("src") !== safeLogo) {
      avatarImg.src = safeLogo;
      avatarImg.alt = `Logo ${config.brand.name}`;
    }

    // Direct WhatsApp links with source context
    const directWa = document.getElementById("direct-wa-link");
    if (directWa) {
      const msg = `${config.contact.defaultMessage} (Sumber: ${leadSource.label})`;
      directWa.href = buildWhatsAppUrl(msg);
    }

    const mapsLink = document.getElementById("office-maps-link");
    if (mapsLink && config.contact.googleMapsUrl) {
      mapsLink.href = sanitizeExternalUrl(config.contact.googleMapsUrl);
    }

    // Source Ribbon for IG/TikTok visitors
    const ribbon = document.getElementById("source-ribbon");
    const ribbonText = document.getElementById("source-ribbon-text");
    if (ribbon && ribbonText && leadSource.banner) {
      ribbonText.textContent = leadSource.banner;
      ribbon.hidden = false;
    }
  }

  function renderSocialBar() {
    const bar = document.getElementById("social-bar");
    if (!bar) return;

    const fragment = document.createDocumentFragment();
    for (const item of config.socials) {
      if (item.hidden) continue;
      const a = document.createElement("a");
      a.className = "social-btn";
      if (item.maintenance) {
        a.href = "#";
        a.addEventListener("click", (event) => {
          event.preventDefault();
          const dialog = document.getElementById("maintenance-dialog");
          if (dialog && typeof dialog.showModal === "function") {
            dialog.showModal();
          }
        });
      } else {
        a.href = sanitizeExternalUrl(item.url);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.setAttribute("aria-label", `${item.label} ${config.brand.name}`);
      a.appendChild(createSvg(item.id));
      fragment.appendChild(a);
    }
    bar.appendChild(fragment);
  }

  function openConsultWithPreset(programValue) {
    const dialog = document.getElementById("consult-dialog");
    const select = document.getElementById("program-select");
    if (select && programValue) {
      const matchingOption = Array.from(select.options).find(
        (opt) => opt.value === programValue
      );
      if (matchingOption) {
        select.value = programValue;
      }
    }
    if (dialog && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  function renderQuickLinks(leadSource) {
    const list = document.getElementById("quick-links-list");
    if (!list) return;

    const fragment = document.createDocumentFragment();
    for (const item of config.quickLinks) {
      if (item.hidden) continue;
      const li = document.createElement("li");
      const isLink = item.action === "whatsapp" || item.action === "url";
      const control = document.createElement(isLink ? "a" : "button");
      control.className = "link-card-control";

      if (isLink) {
        control.href =
          item.action === "whatsapp"
            ? buildWhatsAppUrl(`${item.message} (Sumber: ${leadSource.label})`)
            : sanitizeExternalUrl(item.url);
        control.target = "_blank";
        control.rel = "noopener noreferrer";
      } else {
        control.type = "button";
        control.addEventListener("click", () => {
          openConsultWithPreset(item.programPreset);
        });
      }

      const iconBox = document.createElement("span");
      iconBox.className = "link-icon-box";
      iconBox.setAttribute("aria-hidden", "true");
      iconBox.appendChild(createSvg(item.icon));

      const copy = document.createElement("span");
      copy.className = "link-copy";

      const titleRow = document.createElement("span");
      titleRow.className = "link-title-row";

      const title = document.createElement("span");
      title.className = "link-title";
      title.textContent = item.title;
      titleRow.appendChild(title);

      copy.append(titleRow);
      control.append(iconBox, copy);
      li.appendChild(control);
      fragment.appendChild(li);
    }
    list.appendChild(fragment);
  }

  function renderPackages(filter = null) {
    const container = document.getElementById("packages-list");
    if (!container) return;
    container.replaceChildren();

    if (!filter) {
      container.hidden = true;
      return;
    }

    container.hidden = false;
    const visiblePackages = config.packages.filter((pkg) => !pkg.hidden);
    const filtered =
      filter === "all"
        ? visiblePackages
        : visiblePackages.filter((pkg) => pkg.category === filter);

    for (const pkg of filtered) {
      const article = document.createElement("article");
      article.className = "pkg-card";

      const header = document.createElement("header");
      header.className = "pkg-header";

      const headerLeft = document.createElement("div");

      const meta = document.createElement("div");
      meta.className = "pkg-meta";

      const cat = document.createElement("span");
      cat.className = "pkg-category";
      cat.textContent = pkg.categoryLabel;

      const dot = document.createElement("span");
      dot.className = "pkg-schedule";
      dot.setAttribute("aria-hidden", "true");
      dot.textContent = "•";

      const sched = document.createElement("span");
      sched.className = "pkg-schedule";
      sched.textContent = pkg.schedule;

      meta.append(cat, dot, sched);

      const title = document.createElement("h3");
      title.textContent = pkg.title;

      headerLeft.append(meta, title);
      header.appendChild(headerLeft);

      if (pkg.badge) {
        const badge = document.createElement("span");
        badge.className = "link-badge link-badge--gold";
        badge.textContent = pkg.badge;
        header.appendChild(badge);
      }

      const ul = document.createElement("ul");
      ul.className = "pkg-highlights";
      for (const point of pkg.highlights) {
        const li = document.createElement("li");
        li.appendChild(createSvg("check", "pkg-check"));
        const textSpan = document.createElement("span");
        textSpan.textContent = point;
        li.appendChild(textSpan);
        ul.appendChild(li);
      }

      const footer = document.createElement("footer");
      footer.className = "pkg-footer";

      const priceWrap = document.createElement("div");
      priceWrap.className = "pkg-price-wrap";

      const price = document.createElement("span");
      price.className = "pkg-price";
      price.textContent = pkg.price;

      const priceNote = document.createElement("span");
      priceNote.className = "pkg-price-note";
      priceNote.textContent = pkg.priceNote;

      priceWrap.append(price, priceNote);

      const cta = document.createElement("button");
      cta.type = "button";
      cta.className = "btn btn-primary btn-compact";
      cta.textContent = "Tanya Paket Ini";
      cta.addEventListener("click", () => {
        openConsultWithPreset(pkg.title);
      });

      footer.append(priceWrap, cta);
      article.append(header, ul, footer);
      container.appendChild(article);
    }
  }

  function setupPackageFilters() {
    const group = document.getElementById("package-filters");
    if (!group) return;

    group.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;

      const wasActive = btn.classList.contains("is-active");
      for (const pill of group.querySelectorAll("button[data-filter]")) {
        const active = !wasActive && pill === btn;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-pressed", String(active));
      }

      renderPackages(wasActive ? null : (btn.dataset.filter || "all"));
    });
  }

  function renderTrustGrid() {
    const grid = document.getElementById("trust-grid");
    if (!grid) return;

    for (const point of config.trustPoints) {
      const article = document.createElement("article");
      article.className = "trust-card";

      const iconWrap = document.createElement("span");
      iconWrap.className = "trust-icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(createSvg(point.icon));

      const title = document.createElement("h3");
      title.textContent = point.title;

      const desc = document.createElement("p");
      desc.textContent = point.description;

      article.append(iconWrap, title, desc);
      grid.appendChild(article);
    }
  }

  function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    config.faqs.forEach((item, index) => {
      const details = document.createElement("details");
      details.className = "faq-item";
      details.name = "arruh-faq";
      if (index === 0) details.open = true;

      const summary = document.createElement("summary");
      summary.textContent = item.question;

      const answer = document.createElement("p");
      answer.className = "faq-answer";
      answer.textContent = item.answer;

      details.append(summary, answer);
      list.appendChild(details);
    });
  }

  function setupDialogs() {
    // Fallback for browsers without Invoker Commands (command / commandfor)
    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      for (const trigger of document.querySelectorAll("[commandfor]")) {
        trigger.addEventListener("click", () => {
          const targetId = trigger.getAttribute("commandfor");
          const action = trigger.getAttribute("command");
          const dialog = targetId ? document.getElementById(targetId) : null;
          if (!dialog || typeof dialog.showModal !== "function") return;
          if (action === "show-modal" && !dialog.open) {
            dialog.showModal();
          } else if (action === "close" && dialog.open) {
            dialog.close("cancel");
          }
        });
      }
    }

    // Fallback for browsers without <dialog closedby="any">
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (e) => {
          pressedOutside = isOutside(e, dialog);
        });
        dialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && isOutside(e, dialog)) {
            dialog.close();
          }
        });
      }
    }

    for (const dialog of document.querySelectorAll("dialog")) {
      dialog.addEventListener("close", () => {
        dialog.returnValue = "";
      });
    }
  }

  function setupConsultForm(leadSource) {
    const form = document.getElementById("consult-form");
    const nameInput = document.getElementById("jamaah-name");
    const phoneInput = document.getElementById("jamaah-phone");
    const nameError = document.getElementById("name-error");
    const phoneError = document.getElementById("phone-error");
    const copyMsgBtn = document.getElementById("copy-consult-msg-btn");
    const dialog = document.getElementById("consult-dialog");

    if (!form || !nameInput || !phoneInput) return;

    const validateName = () => {
      const val = nameInput.value.trim();
      if (!val) {
        nameInput.setAttribute("aria-invalid", "true");
        nameError.textContent = "Mohon isi nama lengkap Anda.";
        return false;
      }
      nameInput.removeAttribute("aria-invalid");
      nameError.textContent = "";
      return true;
    };

    const validatePhone = () => {
      const digits = phoneInput.value.replace(/\D/g, "");
      if (digits.length < 9) {
        phoneInput.setAttribute("aria-invalid", "true");
        phoneError.textContent = "Masukkan nomor WhatsApp aktif minimal 9 digit.";
        return false;
      }
      phoneInput.removeAttribute("aria-invalid");
      phoneError.textContent = "";
      return true;
    };

    nameInput.addEventListener("blur", () => {
      if (nameInput.value.trim().length > 0) validateName();
    });
    nameInput.addEventListener("input", () => {
      if (nameInput.getAttribute("aria-invalid") === "true") validateName();
    });

    phoneInput.addEventListener("blur", () => {
      if (phoneInput.value.trim().length > 0) validatePhone();
    });
    phoneInput.addEventListener("input", () => {
      if (phoneInput.getAttribute("aria-invalid") === "true") validatePhone();
    });

    const composeMessage = () => {
      const data = new FormData(form);
      const name = sanitizeText(data.get("jamaahName"), 100);
      const phone = sanitizeText(data.get("jamaahPhone"), 25);
      const program = sanitizeText(data.get("program"), 80);
      const pax = sanitizeText(data.get("pax") || "1 Jamaah", 40);
      const departure = sanitizeText(data.get("departure"), 60);
      const notes = sanitizeText(data.get("notes"), 300);

      const lines = [
        `Assalamu'alaikum Admin ${config.brand.name},`,
        "Saya ingin konsultasi paket Umroh dengan detail berikut:",
        "",
        `• Nama: ${name || "-"}`,
        `• No. WhatsApp: ${phone || "-"}`,
        `• Program Diminati: ${program}`,
        `• Jumlah Jamaah: ${pax}`,
        `• Rencana Berangkat: ${departure}`
      ];

      if (notes) {
        lines.push(`• Catatan: ${notes}`);
      }
      lines.push(`• Sumber Link: ${leadSource.label}`);
      lines.push("", "Mohon dibantu info ketersediaan seat & rinciannya. Terima kasih.");
      return lines.join("\n");
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const validName = validateName();
      const validPhone = validatePhone();

      if (!validName) {
        nameInput.focus();
        return;
      }
      if (!validPhone) {
        phoneInput.focus();
        return;
      }

      const waUrl = buildWhatsAppUrl(composeMessage());
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast("Membuka WhatsApp Admin Arruh Travel...");
      if (dialog && dialog.open) dialog.close("submitted");
    });

    if (copyMsgBtn) {
      copyMsgBtn.addEventListener("click", () => {
        const validName = validateName();
        const validPhone = validatePhone();
        if (!validName) {
          nameInput.focus();
          return;
        }
        if (!validPhone) {
          phoneInput.focus();
          return;
        }
        copyToClipboard(composeMessage(), "Format pesan konsultasi disalin!");
      });
    }
  }

  function setupShareAndUtilities() {
    const copyPhoneBtn = document.getElementById("copy-phone-btn");
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener("click", () => {
        copyToClipboard(
          config.contact.whatsappDisplay,
          `Nomor Admin (${config.contact.whatsappDisplay}) disalin!`
        );
      });
    }

    const shareUrlInput = document.getElementById("share-url-input");
    const copyPageBtn = document.getElementById("copy-page-url-btn");
    const shareWaBtn = document.getElementById("share-whatsapp-btn");
    const nativeShareBtn = document.getElementById("native-share-btn");

    const cleanUrl = window.location.href.split("#")[0];
    if (shareUrlInput) shareUrlInput.value = cleanUrl;
    if (shareWaBtn) {
      const shareText = `Info & Konsultasi Umroh Resmi ${config.brand.name} (${config.brand.legalName}): ${cleanUrl}`;
      shareWaBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    }
    if (copyPageBtn) {
      copyPageBtn.addEventListener("click", () => {
        copyToClipboard(cleanUrl, "Tautan Arruh Travel disalin!");
      });
    }
    if (nativeShareBtn && typeof navigator.share === "function") {
      nativeShareBtn.hidden = false;
      nativeShareBtn.addEventListener("click", async () => {
        try {
          await navigator.share({
            title: `${config.brand.name} — Link Resmi & Konsultasi Umroh`,
            text: config.brand.tagline,
            url: cleanUrl
          });
        } catch {
          // User cancelled native share sheet
        }
      });
    }
  }

  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;

    const getPreferredTheme = () => {
      try {
        const stored = localStorage.getItem("arruh_theme");
        if (stored === "light" || stored === "dark") return stored;
      } catch {
        // Storage unavailable
      }
      return "dark";
    };

    const applyTheme = (theme, persist = false) => {
      document.documentElement.setAttribute("data-theme", theme);
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      if (persist) {
        try {
          localStorage.setItem("arruh_theme", theme);
        } catch {
          // Ignore
        }
      }
    };

    try {
      const stored = localStorage.getItem("arruh_theme");
      if (stored === "light" || stored === "dark") {
        applyTheme(stored, false);
      } else {
        applyTheme("dark", false);
      }
    } catch {
      applyTheme("dark", false);
    }

    btn.addEventListener("click", () => {
      const current = getPreferredTheme();
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  // Initialize Microsite
  const leadSource = detectLeadSource();
  hydrateBrand(leadSource);
  renderSocialBar();
  renderQuickLinks(leadSource);
  renderPackages(null);
  setupPackageFilters();
  renderTrustGrid();
  renderFaqs();
  setupDialogs();
  setupConsultForm(leadSource);
  setupShareAndUtilities();
  setupThemeToggle();
})();
