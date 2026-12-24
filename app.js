/**
 * Demo 1 - Marmolería Chiloé
 * JS mínimo: menú móvil, modal de producto, enlaces de contacto.
 */
(function () {
  "use strict";

  // --- Configuración (edita estos valores cuando el cliente confirme) ---
  const CONFIG = {
    nombre: "Marmolería Chiloé",
    whatsappNumero: "56XXXXXXXXX", // formato internacional sin + ni espacios
    whatsappDisplay: "+56 X XXXX XXXX (POR CONFIRMAR)",
    correo: "POR CONFIRMAR",
    direccion: "Chiloé, Chile (dirección POR CONFIRMAR)",
    mapsQuery: "Marmolería Chiloé, Chiloé, Chile",
    facebook: "https://www.facebook.com/marmoleria.chiloe.5"
  };

  const WA_PLACEHOLDER = /X{5,}/i;

  function buildWhatsAppUrl(message) {
    const raw = (CONFIG.whatsappNumero || "").trim();
    const num = raw.replace(/[^\d]/g, "");
    const text = encodeURIComponent(message || "Hola, quisiera consultar por sus productos.");
    if (!num || WA_PLACEHOLDER.test(raw) || num.length < 8) {
      // Fallback: abre WhatsApp con mensaje (el usuario deberá elegir contacto)
      return "https://wa.me/?text=" + text;
    }
    return "https://wa.me/" + num + "?text=" + text;
  }

  function buildMailUrl(subject, body) {
    const mail = (CONFIG.correo || "").trim();
    const su = encodeURIComponent(subject || "Consulta - Marmolería Chiloé");
    const bo = encodeURIComponent(body || "Hola, quisiera hacer una consulta.");
    if (!mail || mail.toUpperCase().indexOf("POR CONFIRMAR") !== -1) {
      // Gmail compose sin destinatario (el visitante completa)
      return "https://mail.google.com/mail/?view=cm&fs=1&su=" + su + "&body=" + bo;
    }
    return "mailto:" + mail + "?subject=" + su + "&body=" + bo;
  }

  function mapsEmbedUrl(query) {
    return "https://www.google.com/maps?q=" + encodeURIComponent(query) + "&output=embed";
  }

  function mapsLinkUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  // --- Menú móvil ---
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });

    // Cierra el menú al navegar por anclas en la misma página
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.innerWidth <= 800) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Abrir menú");
        }
      });
    });
  }

  // --- Enlaces de contacto dinámicos ---
  function wireContactLinks() {
    document.querySelectorAll("[data-wa-message]").forEach(function (el) {
      const msg = el.getAttribute("data-wa-message");
      el.setAttribute("href", buildWhatsAppUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-mail-subject]").forEach(function (el) {
      const subject = el.getAttribute("data-mail-subject") || "";
      const body = el.getAttribute("data-mail-body") || "";
      el.setAttribute("href", buildMailUrl(subject, body));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-maps-link]").forEach(function (el) {
      el.setAttribute("href", mapsLinkUrl(CONFIG.mapsQuery));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-maps-embed]").forEach(function (el) {
      el.setAttribute("src", mapsEmbedUrl(CONFIG.mapsQuery));
    });

    // Texto de contacto configurable
    document.querySelectorAll("[data-config='whatsapp-display']").forEach(function (el) {
      el.textContent = CONFIG.whatsappDisplay;
    });
    document.querySelectorAll("[data-config='correo']").forEach(function (el) {
      el.textContent = CONFIG.correo;
    });
    document.querySelectorAll("[data-config='direccion']").forEach(function (el) {
      el.textContent = CONFIG.direccion;
    });
    document.querySelectorAll("[data-config='facebook']").forEach(function (el) {
      el.setAttribute("href", CONFIG.facebook);
      el.textContent = CONFIG.facebook.replace(/^https?:\/\/(www\.)?/, "");
    });
  }

  // --- Modal de producto ---
  const modal = document.getElementById("product-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalDescription = document.getElementById("modal-description");
  const modalMeasures = document.getElementById("modal-measures");
  const modalPrice = document.getElementById("modal-price");
  const modalWhatsapp = document.getElementById("modal-whatsapp");
  const modalImage = modal ? modal.querySelector(".modal-image") : null;
  const modalPlaceholder = modal ? modal.querySelector(".modal-media .photo-placeholder") : null;
  let lastFocus = null;

  function openModal(card) {
    if (!modal) return;
    lastFocus = card;
    const name = card.getAttribute("data-name") || "";
    const category = card.getAttribute("data-category") || "";
    const measures = card.getAttribute("data-measures") || "POR CONFIRMAR";
    const price = card.getAttribute("data-price") || "Consultar";
    const description = card.getAttribute("data-description") || "Trabajo realizado con dedicación. Consúltenos para más detalles y opciones disponibles.";
    const image = card.getAttribute("data-image");

    if (modalTitle) modalTitle.textContent = name;
    if (modalCategory) modalCategory.textContent = category;
    if (modalDescription) modalDescription.textContent = description;
    if (modalMeasures) modalMeasures.textContent = measures;
    if (modalPrice) modalPrice.textContent = price;

    if (modalImage && modalPlaceholder) {
      if (image) {
        modalImage.src = image;
        modalImage.alt = card.getAttribute("data-image-alt") || name;
        modalImage.hidden = false;
        modalPlaceholder.hidden = true;
      } else {
        modalImage.removeAttribute("src");
        modalImage.alt = "";
        modalImage.hidden = true;
        modalPlaceholder.hidden = false;
      }
    }

    if (modalWhatsapp) {
      const msg = "Hola, quisiera consultar por: " + name + (measures && measures !== "POR CONFIRMAR" ? " (medidas: " + measures + ")" : "") + ". ¿Me podría dar más información?";
      modalWhatsapp.setAttribute("href", buildWhatsAppUrl(msg));
      modalWhatsapp.setAttribute("target", "_blank");
      modalWhatsapp.setAttribute("rel", "noopener noreferrer");
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  function wireModal() {
    document.querySelectorAll(".product-card").forEach(function (card) {
      card.addEventListener("click", function () { openModal(card); });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card);
        }
      });
    });

    if (!modal) return;
    modal.querySelectorAll("[data-modal-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  // --- Init ---
  wireContactLinks();
  wireModal();
})();
