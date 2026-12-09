(() => {
  const trigger = document.getElementById("discover-menu"),
    panel = document.getElementById("language-panel"),
    label = document.getElementById("discover-menu-label");
  if (!trigger || !panel) return;
  const copy = {
    it: {
      order: "Ordina da asporto o a domicilio",
      reserve: "Prenota",
      contacts: { title: "Contatti e social", map: "Indicazioni stradali", phone: "Chiama Capri Blu", mail: "Scrivi un’email" },
      menu: "Scopri il nostro menu",
      book: "Prenota con TheFork",
      review: "Recensioni Google",
      slider: "L'anima di Capri Blu",
      phrases: [
        "Sorrento",
        "Pizzeria & Trattoria Napoletana",
        "Sapori Autentici",
        "Cucina Mediterranea",
        "Un Agrumeto Tutto l'Anno",
      ],
    },
    en: {
      order: "Order takeaway or delivery",
      reserve: "Book",
      contacts: { title: "Contact and social media", map: "Directions", phone: "Call Capri Blu", mail: "Send an email" },
      menu: "Discover our menu",
      book: "Book with TheFork",
      review: "Google reviews",
      slider: "The soul of Capri Blu",
      phrases: [
        "Sorrento",
        "Neapolitan Pizzeria & Trattoria",
        "Authentic Flavours",
        "Mediterranean Cuisine",
        "A Citrus Grove All Year Round",
      ],
    },
    es: {
      order: "Pide para llevar o a domicilio",
      reserve: "Reserva",
      contacts: { title: "Contacto y redes sociales", map: "Cómo llegar", phone: "Llama a Capri Blu", mail: "Envía un correo" },
      menu: "Descubre nuestro menú",
      book: "Reserva con TheFork",
      review: "Reseñas de Google",
      slider: "El alma de Capri Blu",
      phrases: [
        "Sorrento",
        "Pizzería y Trattoria Napolitana",
        "Sabores auténticos",
        "Cocina mediterránea",
        "Un jardín de cítricos todo el año",
      ],
    },
    pt: {
      order: "Pedir para levar ou ao domicílio",
      reserve: "Reserve",
      contacts: { title: "Contactos e redes sociais", map: "Como chegar", phone: "Ligar para Capri Blu", mail: "Enviar um e-mail" },
      menu: "Descubra o nosso menu",
      book: "Reserve com TheFork",
      review: "Avaliações Google",
      slider: "A alma de Capri Blu",
      phrases: [
        "Sorrento",
        "Pizzaria e Trattoria Napolitana",
        "Sabores autênticos",
        "Cozinha mediterrânica",
        "Um jardim de citrinos todo o ano",
      ],
    },
    pl: {
      order: "Zamów na wynos lub z dostawą",
      reserve: "Zarezerwuj",
      contacts: { title: "Kontakt i media społecznościowe", map: "Wskazówki dojazdu", phone: "Zadzwoń do Capri Blu", mail: "Wyślij e-mail" },
      menu: "Odkryj nasze menu",
      book: "Zarezerwuj przez TheFork",
      review: "Opinie Google",
      choose: "Wybierz język menu",
      slider: "Dusza Capri Blu",
      phrases: [
        "Sorrento",
        "Pizzeria i trattoria neapolitańska",
        "Autentyczne smaki",
        "Kuchnia śródziemnomorska",
        "Ogród cytrusowy przez cały rok",
      ],
    },
    de: {
      order: "Zur Abholung oder Lieferung",
      reserve: "Reservieren",
      contacts: { title: "Kontakt und soziale Medien", map: "Anfahrt", phone: "Capri Blu anrufen", mail: "E-Mail schreiben" },
      menu: "Unsere Speisekarte",
      book: "Mit TheFork reservieren",
      review: "Google-Bewertungen",
      choose: "Sprache der Speisekarte wählen",
      slider: "Die Seele von Capri Blu",
      phrases: [
        "Sorrento",
        "Neapolitanische Pizzeria & Trattoria",
        "Authentische Aromen",
        "Mediterrane Küche",
        "Ein Zitrusgarten das ganze Jahr",
      ],
    },
    fr: {
      order: "Commander à emporter / livraison",
      reserve: "Réserver",
      contacts: { title: "Contact et réseaux sociaux", map: "Itinéraire", phone: "Appeler Capri Blu", mail: "Envoyer un e-mail" },
      menu: "Découvrez notre menu",
      book: "Réserver avec TheFork",
      review: "Avis Google",
      choose: "Choisir la langue du menu",
      slider: "L’âme de Capri Blu",
      phrases: [
        "Sorrento",
        "Pizzeria et trattoria napolitaine",
        "Saveurs authentiques",
        "Cuisine méditerranéenne",
        "Un jardin d’agrumes toute l’année",
      ],
    },
    vi: {
      order: "Đặt mang đi hoặc giao tận nơi",
      reserve: "Đặt bàn",
      contacts: { title: "Liên hệ và mạng xã hội", map: "Chỉ đường", phone: "Gọi cho Capri Blu", mail: "Gửi email" },
      menu: "Khám phá thực đơn",
      book: "Đặt bàn qua TheFork",
      review: "Đánh giá Google",
      choose: "Chọn ngôn ngữ thực đơn",
      slider: "Tinh thần Capri Blu",
      phrases: [
        "Sorrento",
        "Pizzeria & Trattoria kiểu Napoli",
        "Hương vị đích thực",
        "Ẩm thực Địa Trung Hải",
        "Vườn cam chanh quanh năm",
      ],
    },
  };
  const languages = Object.keys(copy),
    motion = matchMedia("(prefers-reduced-motion: reduce)");
  let saved;
  try {
    saved = localStorage.getItem("capriblu-menu-language");
  } catch {}
  let language = [
      new URL(location.href).searchParams.get("lang"),
      saved,
      "it",
    ].find((value) => languages.includes(value)),
    index = languages.indexOf(language),
    timer,
    fade,
    hovered = false;
  const contactLayout = matchMedia("(max-width: 600px)");
  const contactTitles = {
    it: "Contatti", en: "Contact", es: "Contacto", pt: "Contactos",
    pl: "Kontakt", de: "Kontakt", fr: "Contact", vi: "Liên hệ",
  };
  const tableTitles = {
    it: "Prenota un tavolo", en: "Book a table", es: "Reserva una mesa",
    pt: "Reserve uma mesa", pl: "Zarezerwuj stolik", de: "Tisch reservieren",
    fr: "Réserver une table", vi: "Đặt bàn",
  };
  const contacts = document.getElementById("home-contacts");
  const socialNav = document.getElementById("home-social-mobile");
  const socialIcons = contacts.querySelector(".home-social-icons");
  const reserve = document.getElementById("home-reserve-link");
  const brand = document.querySelector(".top-brand");
  const shell = contacts.parentElement;
  const contactIcons = contacts.querySelector(".home-contact-icons");
  const booking = document.querySelector(".thefork-button");
  const bookingLabel = document.getElementById("book-label");
  const theforkHref = booking.getAttribute("href");
  const theforkIcon = booking.querySelector("svg");
  const whatsappIcon = reserve.querySelector("svg").cloneNode(true);
  whatsappIcon.setAttribute("class", "secondary-icon");

  function syncContactLayout() {
    const mobile = contactLayout.matches;
    const active = document.activeElement;
    const moved = mobile !== contacts.classList.contains("home-contacts--mobile");
    if (moved && mobile) {
      socialNav.hidden = false;
      socialNav.append(socialIcons);
      shell.append(contacts);
      theforkIcon.replaceWith(whatsappIcon);
    } else if (moved) {
      contacts.append(socialIcons);
      shell.insertBefore(contacts, brand);
      socialNav.hidden = true;
      whatsappIcon.replaceWith(theforkIcon);
    }
    contacts.classList.toggle("home-contacts--mobile", mobile);
    contacts.setAttribute("aria-label", mobile ? contactTitles[language] : copy[language].contacts.title);
    reserve.hidden = mobile;
    booking.setAttribute("href", mobile ? reserve.getAttribute("href") : theforkHref);
    bookingLabel.textContent = mobile ? tableTitles[language] : copy[language].book;
    if (moved && active === reserve && mobile) {
      booking.focus({ preventScroll: true });
    } else if (moved && active && active !== document.body && document.activeElement !== active && active.isConnected) {
      active.focus({ preventScroll: true });
    }
  }
  contactLayout.addEventListener("change", syncContactLayout);

  function render() {
    const boutique = document.getElementById("boutique-link");
    if (boutique) boutique.href = "./shop.html?lang=" + language;
    const text = copy[language];
    syncContactLayout();
    for (const link of contacts.querySelectorAll("[data-contact]")) {
      link.setAttribute("aria-label", text.contacts[link.dataset.contact]);
    }
    document.getElementById("home-reserve-label").textContent = text.reserve;
    document.getElementById("home-reserve-link").setAttribute("aria-label", text.reserve + " · WhatsApp");

    const order = document.getElementById("home-order-link");
    if (order) {
      const url = new URL(order.href);
      url.searchParams.set("lang", language);
      order.href = url.href;
      document.getElementById("home-order-label").textContent = text.order;
    }
    document.documentElement.lang = language;
    label.textContent = text.menu;
    label.lang = language;
    if (text.choose) {
      trigger.setAttribute("aria-label", text.choose);
      panel.setAttribute("aria-label", text.choose);
    } else {
      trigger.setAttribute("aria-label", text.menu);
      panel.setAttribute("aria-label", text.menu);
    }
    const slider = document.querySelector(".brand-slider");
    if (slider) {
      slider.lang = language;
      slider.setAttribute("aria-label", text.slider);
      slider
        .querySelectorAll(".brand-slider-phrase")
        .forEach((el, i) => (el.textContent = text.phrases[i]));
      slider
        .querySelectorAll(".brand-slider-description li")
        .forEach((el, i) => (el.textContent = text.phrases[i]));
    }
    bookingLabel.textContent = contactLayout.matches ? tableTitles[language] : text.book;
    document.getElementById("review-label").textContent = text.review;
  }
  function stop() {
    clearInterval(timer);
    clearTimeout(fade);
    label.classList.remove("is-changing");
  }
  function sync() {
    stop();
    if (
      motion.matches ||
      !panel.hidden ||
      document.hidden ||
      hovered ||
      document.activeElement === trigger
    )
      return;
    timer = setInterval(() => {
      label.classList.add("is-changing");
      fade = setTimeout(() => {
        index = (index + 1) % languages.length;
        label.textContent = copy[languages[index]].menu;
        label.lang = languages[index];
        label.classList.remove("is-changing");
      }, 300);
    }, 3200);
  }
  function open(value, focus = false) {
    panel.hidden = !value;
    trigger.setAttribute("aria-expanded", String(value));
    sync();
    if (value && focus) panel.querySelector("a").focus();
  }
  trigger.addEventListener("click", () => open(panel.hidden));
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      open(true, true);
    }
  });
  document.addEventListener("click", (event) => {
    if (
      !panel.hidden &&
      !panel.contains(event.target) &&
      !trigger.contains(event.target)
    )
      open(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      open(false);
      trigger.focus();
    }
  });
  panel.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-language]");
    if (!link) return;
    language = link.dataset.language;
    try {
      localStorage.setItem("capriblu-menu-language", language);
    } catch {}
    render();
  });
  trigger.addEventListener("mouseenter", () => {
    hovered = true;
    sync();
  });
  trigger.addEventListener("mouseleave", () => {
    hovered = false;
    sync();
  });
  trigger.addEventListener("focus", sync);
  trigger.addEventListener("blur", sync);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  render();
  sync();
})();
