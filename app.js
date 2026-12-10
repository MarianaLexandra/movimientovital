// DATOS DEL SITIO: edita este objeto para actualizar horarios, precios, enlaces y contacto.
// Para Mercado Pago, pega la URL de pago en paymentUrl. Si queda vacía, el pedido se coordina por WhatsApp.
const SITE_DATA = {
  whatsappNumber: "56956845116", // Código de país + número, solo dígitos.
  instagramUrl: "https://www.instagram.com/",
  location: "Santiago, Chile · Dirección por confirmar",
  classes: [
    { id: "contemporaneo-lun", name: "Contemporáneo", day: "Lunes", time: "19:00 — 20:15", level: "Principiante", spots: 4, price: 32000, priceLabel: "mes", paymentUrl: "" },
    { id: "urbano-mie", name: "Danza urbana", day: "Miércoles", time: "19:30 — 20:45", level: "Intermedio", spots: 6, price: 32000, priceLabel: "mes", paymentUrl: "" },
    { id: "movimiento-sab", name: "Movimiento libre", day: "Sábado", time: "11:00 — 12:15", level: "Principiante", spots: 3, price: 8000, priceLabel: "clase", paymentUrl: "" },
    { id: "contemporaneo-mie", name: "Contemporáneo", day: "Miércoles", time: "18:00 — 19:15", level: "Principiante", spots: 5, price: 32000, priceLabel: "mes", paymentUrl: "" },
    { id: "fusion-sab", name: "Fusión & flow", day: "Sábado", time: "12:30 — 13:45", level: "Intermedio", spots: 2, price: 8000, priceLabel: "clase", paymentUrl: "" },
    { id: "urbano-lun", name: "Danza urbana", day: "Lunes", time: "20:30 — 21:45", level: "Intermedio", spots: 7, price: 32000, priceLabel: "mes", paymentUrl: "" }
  ],
  workshops: [
    { id: "workshop-am", name: "Intensivo de movimiento", date: "Sábado 23 de enero", time: "10:00 — 13:00", spots: 15, price: 18000, paymentUrl: "" },
    { id: "workshop-pm", name: "Intensivo de movimiento", date: "Sábado 23 de enero", time: "15:00 — 18:00", spots: 15, price: 18000, paymentUrl: "" }
  ],
  movementPrograms: [
    {
      id: "encuentros",
      name: "Encuentros en Movimiento",
      tagline: "Un escenario para compartir el arte de la danza.",
      images: [
        { src: "images/encuentrosenmovimiento1.jpeg", alt: "Grupos de danza reunidos sobre el escenario al finalizar un encuentro." },
        { src: "images/encuentrosenmovmiento2.jpeg", alt: "Integrantes de una agrupación de danza posando juntas en una escalera." }
      ],
      paragraphs: [
        "Encuentros en Movimiento es un encuentro artístico que reúne a grupos, academias y escuelas de danza, brindándoles la oportunidad de presentar sus trabajos y procesos creativos sobre un escenario, compartir con otras agrupaciones y ser parte de una experiencia colectiva en torno al arte y el movimiento.",
        "Creemos que estos encuentros son fundamentales, porque permiten abrir espacios de participación, expresión y difusión para la danza, reconociendo el esfuerzo, la dedicación y el compromiso que existe detrás de cada agrupación y de cada propuesta artística.",
        "Más allá de una presentación, buscamos generar una instancia de encuentro entre distintas comunidades de la danza, donde cada escuela y agrupación pueda mostrar su identidad, su lenguaje y su manera de entender el movimiento.",
        "Creemos profundamente en la importancia de generar escenarios para el arte, porque el arte necesita espacios donde manifestarse, ser visto, compartido y valorado. Necesitamos encontrarnos, reconocernos y construir comunidad a través de nuestras expresiones artísticas.",
        "Encuentros en Movimiento es una invitación a compartir el escenario, celebrar la diversidad de la danza y seguir fortaleciendo el desarrollo artístico y cultural de nuestra comunidad.",
        "Porque cada agrupación tiene algo que mostrar, cada proceso merece un escenario y cada encuentro nos permite hacer crecer el arte."
      ],
      cta: "Quiero participar"
    },
    {
      id: "noches",
      name: "Noches en Movimiento",
      tagline: "Danza, música y fiesta en una sola experiencia.",
      images: [
        { src: "images/nochesenmovimiento1.jpeg", alt: "Bailarinas presentan una coreografía con vestuario negro bajo luces violetas." },
        { src: "images/nochesenmovimiento2.jpeg", alt: "Dos bailarinas en escena con vestuario blanco y luces rojas." },
        { src: "images/nochesenmovimiento3.jpeg", alt: "Show de danza con vestuario rojo y luces de escenario." },
        { src: "images/nochesenmovimiento4.jpeg", alt: "Artistas de danza posan durante una presentación nocturna." }
      ],
      paragraphs: [
        "Noches en Movimiento es un showcase de danza que reúne a bailarines, academias, escuelas y agrupaciones en una noche dedicada al arte, la expresión y el movimiento. Un espacio para presentar propuestas artísticas sobre el escenario, compartir el talento y disfrutar de la danza en sus distintas expresiones.",
        "La experiencia continúa después del espectáculo con música y DJ, transformando la noche en una gran fiesta donde artistas, participantes y público se encuentran para bailar, compartir y celebrar.",
        "¿Quieres ser parte de esta experiencia? Escríbenos y súmate a Noches en Movimiento."
      ],
      cta: "Súmate a la experiencia"
    }
  ],
  events: [
    { id: "cuerpos-en-escena", name: "Cuerpos en escena", date: "Sábado 13 de febrero · 19:00", venue: "Teatro por confirmar · Santiago", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=80", alt: "Escenario iluminado para un espectáculo de danza", generalPrice: 12000, vipPrice: 22000, paymentUrl: "" },
    { id: "ritmo-colectivo", name: "Ritmo colectivo", date: "Sábado 20 de marzo · 20:00", venue: "Recinto por confirmar · Santiago", image: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&q=80", alt: "Bailarina contemporánea en escena", generalPrice: 10000, vipPrice: 18000, paymentUrl: "" }
  ],
  membership: { name: "MV En Casa", price: 9900, period: "mes", paymentUrl: "" }
};

const money = (amount) => new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0
}).format(amount);

const whatsappUrl = (message) => `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
const openWhatsApp = (message) => window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");

function renderClasses(day = "all", level = "all") {
  const list = document.querySelector("#class-list");
  const filtered = SITE_DATA.classes.filter((item) =>
    (day === "all" || item.day === day) && (level === "all" || item.level === level)
  );
  if (!filtered.length) {
    list.innerHTML = '<p class="empty-state">No encontramos clases para esos filtros. Prueba otra combinación.</p>';
    return;
  }
  list.innerHTML = filtered.map((item) => `
    <article class="class-card">
      <div class="class-card-top"><span>${item.day} · ${item.time}</span><span class="class-level">${item.level}</span></div>
      <h3>${item.name}</h3>
      <p class="class-time">${item.priceLabel === "mes" ? "Plan mensual · " : "Clase suelta · "}${item.time}</p>
      <div class="class-meta"><span class="class-spots">${item.spots} ${item.spots === 1 ? "cupo disponible" : "cupos disponibles"}</span><span class="class-price">${money(item.price)} <small>/ ${item.priceLabel}</small></span></div>
      <button class="card-button" type="button" data-class="${item.id}">Reservar y pagar cupo ↗</button>
    </article>
  `).join("");
}

function renderWorkshops() {
  document.querySelector("#workshop-list").innerHTML = SITE_DATA.workshops.map((item) => `
    <article class="workshop-slot">
      <div><h3>${item.name}</h3><p>${item.date} · ${item.time} · ${item.spots} cupos</p></div>
      <button class="button button-dark" type="button" data-workshop="${item.id}">${money(item.price)} <span aria-hidden="true">↗</span></button>
    </article>
  `).join("");
}

function renderEvents() {
  document.querySelector("#event-list").innerHTML = SITE_DATA.events.map((item) => `
    <article class="event-card" data-event="${item.id}">
      <div class="event-image"><img src="${item.image}" alt="${item.alt}" loading="lazy"></div>
      <div class="event-info">
        <span class="event-date">${item.date}</span>
        <h3>${item.name}</h3>
        <p class="event-venue">⌖ ${item.venue}</p>
        <div class="event-spacer"></div>
        <div class="ticket-controls">
          <div class="ticket-row"><label for="${item.id}-general">Entrada general <small>${money(item.generalPrice)}</small></label><input id="${item.id}-general" type="number" min="0" max="10" value="0" inputmode="numeric" data-ticket="general" aria-label="Cantidad de entradas generales"></div>
          <div class="ticket-row"><label for="${item.id}-vip">Entrada VIP <small>${money(item.vipPrice)}</small></label><input id="${item.id}-vip" type="number" min="0" max="10" value="0" inputmode="numeric" data-ticket="vip" aria-label="Cantidad de entradas VIP"></div>
        </div>
        <div class="event-total"><span>Total del pedido</span><strong data-total>${money(0)}</strong></div>
        <button class="card-button" type="button" data-buy-event="${item.id}">Comprar entradas ↗</button>
      </div>
    </article>
  `).join("");
}

function renderMovementPrograms() {
  document.querySelector("#movement-program-list").innerHTML = SITE_DATA.movementPrograms.map((item, index) => `
    <article class="movement-program">
      <div class="program-topline"><span>0${index + 1} · EXPERIENCIAS MV</span><span class="eyebrow-dot" aria-hidden="true"></span></div>
      <h3>${item.name}</h3>
      <p class="program-tagline">${item.tagline}</p>
      <div class="program-carousel" data-carousel="${item.id}" role="region" aria-roledescription="carrusel" aria-label="Galería fotográfica: ${item.name}">
        <div class="carousel-frame">
          ${item.images.map((image, imageIndex) => `
            <figure class="carousel-slide" data-carousel-slide="${imageIndex}" role="group" aria-roledescription="diapositiva" aria-label="${imageIndex + 1} de ${item.images.length}" ${imageIndex ? "hidden" : ""}>
              <img src="${image.src}" alt="${image.alt}" loading="${imageIndex ? "lazy" : "eager"}">
            </figure>
          `).join("")}
        </div>
        <div class="carousel-controls">
          <div class="carousel-dots" role="group" aria-label="Elegir imagen de ${item.name}">
            ${item.images.map((image, imageIndex) => `<button class="carousel-dot${imageIndex ? "" : " is-active"}" type="button" data-carousel-index="${imageIndex}" aria-label="Mostrar imagen ${imageIndex + 1} de ${item.images.length}" aria-pressed="${imageIndex === 0}"></button>`).join("")}
          </div>
          <div class="carousel-navigation">
            <span class="carousel-counter" aria-live="polite" aria-atomic="true" data-carousel-counter>01 / ${String(item.images.length).padStart(2, "0")}</span>
            <button class="carousel-arrow" type="button" data-carousel-step="-1" aria-label="Imagen anterior de ${item.name}">←</button>
            <button class="carousel-arrow" type="button" data-carousel-step="1" aria-label="Imagen siguiente de ${item.name}">→</button>
          </div>
        </div>
      </div>
      <div class="program-copy">${item.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>
      <button class="program-cta" type="button" data-program="${item.id}">${item.cta} <span aria-hidden="true">↗</span></button>
    </article>
  `).join("");
  setupCarousels();
}

function setupCarousels() {
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
    const dots = Array.from(carousel.querySelectorAll("[data-carousel-index]"));
    const counter = carousel.querySelector("[data-carousel-counter]");
    let activeIndex = 0;

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== activeIndex;
      });
      dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-pressed", String(isActive));
      });
      counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    };

    carousel.addEventListener("click", (event) => {
      const stepButton = event.target.closest("[data-carousel-step]");
      if (stepButton) {
        showSlide(activeIndex + Number(stepButton.dataset.carouselStep));
        return;
      }
      const dotButton = event.target.closest("[data-carousel-index]");
      if (dotButton) showSlide(Number(dotButton.dataset.carouselIndex));
    });
  });
}

function renderMembership() {
  const item = SITE_DATA.membership;
  document.querySelector("#membership-card").innerHTML = `
    <div class="membership-offer"><strong>${money(item.price)} <small>/ ${item.period}</small></strong>
      <button class="button button-dark" type="button" data-membership>Suscribirme <span aria-hidden="true">↗</span></button>
    </div>`;
}

function paymentOrWhatsApp(paymentUrl, message) {
  if (paymentUrl) {
    window.open(paymentUrl, "_blank", "noopener,noreferrer");
  } else {
    openWhatsApp(message);
  }
}

function setupFilters() {
  let selectedDay = "all";
  const levelSelect = document.querySelector("#level-filter");
  document.querySelectorAll("[data-day]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedDay = button.dataset.day;
      document.querySelectorAll("[data-day]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderClasses(selectedDay, levelSelect.value);
    });
  });
  levelSelect.addEventListener("change", () => renderClasses(selectedDay, levelSelect.value));
}

function setupInteractions() {
  document.addEventListener("click", (event) => {
    const classButton = event.target.closest("[data-class]");
    if (classButton) {
      const item = SITE_DATA.classes.find((entry) => entry.id === classButton.dataset.class);
      paymentOrWhatsApp(item.paymentUrl, `Hola, quiero reservar un cupo en ${item.name} (${item.day}, ${item.time}). Valor: ${money(item.price)} por ${item.priceLabel}.`);
    }

    const workshopButton = event.target.closest("[data-workshop]");
    if (workshopButton) {
      const item = SITE_DATA.workshops.find((entry) => entry.id === workshopButton.dataset.workshop);
      paymentOrWhatsApp(item.paymentUrl, `Hola, quiero reservar el workshop ${item.name}, ${item.date} de ${item.time}. Valor: ${money(item.price)}.`);
    }

    const programButton = event.target.closest("[data-program]");
    if (programButton) {
      const item = SITE_DATA.movementPrograms.find((entry) => entry.id === programButton.dataset.program);
      openWhatsApp(`Hola, quiero más información para participar en ${item.name}.`);
    }

    const eventBuyButton = event.target.closest("[data-buy-event]");
    if (eventBuyButton) {
      const item = SITE_DATA.events.find((entry) => entry.id === eventBuyButton.dataset.buyEvent);
      const card = eventBuyButton.closest("[data-event]");
      const general = Number(card.querySelector('[data-ticket="general"]').value) || 0;
      const vip = Number(card.querySelector('[data-ticket="vip"]').value) || 0;
      if (general + vip === 0) {
        card.querySelector('[data-ticket="general"]').focus();
        return;
      }
      const total = general * item.generalPrice + vip * item.vipPrice;
      const message = `Hola, quiero comprar entradas para ${item.name} (${item.date}). Entrada general: ${general}, VIP: ${vip}. Total: ${money(total)}.`;
      paymentOrWhatsApp(item.paymentUrl, message);
    }
  });

  document.addEventListener("input", (event) => {
    const input = event.target.closest("[data-ticket]");
    if (!input) return;
    const raw = Number(input.value) || 0;
    const quantity = Math.min(10, Math.max(0, Math.floor(raw)));
    input.value = String(quantity);
    const card = input.closest("[data-event]");
    const item = SITE_DATA.events.find((entry) => entry.id === card.dataset.event);
    const general = Number(card.querySelector('[data-ticket="general"]').value) || 0;
    const vip = Number(card.querySelector('[data-ticket="vip"]').value) || 0;
    card.querySelector("[data-total]").textContent = money(general * item.generalPrice + vip * item.vipPrice);
  });

  document.querySelector("[data-membership]").addEventListener("click", () => {
    const item = SITE_DATA.membership;
    paymentOrWhatsApp(item.paymentUrl, `Hola, quiero suscribirme a ${item.name} por ${money(item.price)} al ${item.period}.`);
  });

  document.querySelector("#hire-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const date = data.get("date") ? new Date(`${data.get("date")}T12:00:00`).toLocaleDateString("es-CL") : "Por definir";
    const message = [
      "Hola, quiero cotizar un show.",
      `Nombre: ${data.get("name")}`,
      `Empresa / tipo de evento: ${data.get("eventType")}`,
      `Fecha estimada: ${date}`,
      `Ciudad: ${data.get("city") || "Por definir"}`,
      `Mensaje: ${data.get("message") || "Sin detalles adicionales"}`
    ].join("\n");
    openWhatsApp(message);
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("is-open", isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    nav.classList.remove("is-open");
  }));
}

function setupContactLinks() {
  const hello = "Hola, quiero más información sobre Movimiento Vital.";
  const url = whatsappUrl(hello);
  document.querySelector("#whatsapp-float").href = url;
  document.querySelector("#footer-whatsapp").href = url;
  document.querySelector("#instagram-link").href = SITE_DATA.instagramUrl;
  document.querySelector("#location-text").textContent = SITE_DATA.location;
  document.querySelector("#year").textContent = new Date().getFullYear();
}

// OPCIONAL: para sincronizar con Google Sheets, publica una hoja como CSV/JSON y transforma
// las filas al mismo esquema de SITE_DATA antes de renderizar. No pegues tokens ni datos privados.
// async function loadSiteData(sheetUrl) {
//   const response = await fetch(sheetUrl);
//   if (!response.ok) throw new Error(`No se pudieron cargar los datos (${response.status})`);
//   const data = await response.json(); // Para CSV, convierte las filas con un parser adecuado.
//   Object.assign(SITE_DATA, data);
//   renderClasses();
//   renderWorkshops();
//   renderEvents();
//   renderMembership();
// }

renderClasses();
renderWorkshops();
renderMovementPrograms();
renderEvents();
renderMembership();
setupFilters();
setupInteractions();
setupContactLinks();
