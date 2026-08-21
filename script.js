// Menu hamburger, card prezzi, form e animazione .reveal.
// Tutto vanilla JS, senza librerie.

// --- Menu mobile -----------------------------------------------------------

var pulsanteMenu = document.querySelector(".menu-toggle");
var menu = document.querySelector(".main-nav");
var vociMenu = document.querySelectorAll(".main-nav a");

// Sfondo scuro dietro il pannello: lo creo qui per non toccare l'HTML
var sfondoMenu = document.createElement("div");
sfondoMenu.className = "menu-backdrop";
sfondoMenu.setAttribute("aria-hidden", "true");
document.body.appendChild(sfondoMenu);

function menuAperto() {
  return menu.classList.contains("is-open");
}

function aggiornaEtichettaMenu() {
  var aperto = menuAperto();
  pulsanteMenu.setAttribute("aria-expanded", aperto ? "true" : "false");
  pulsanteMenu.setAttribute(
    "aria-label",
    aperto ? "Chiudi il menu" : "Apri il menu"
  );
  document.body.classList.toggle("menu-open", aperto);
  sfondoMenu.classList.toggle("is-open", aperto);
}

function apriChiudiMenu() {
  menu.classList.toggle("is-open");
  aggiornaEtichettaMenu();
}

function chiudiMenu() {
  menu.classList.remove("is-open");
  aggiornaEtichettaMenu();
}

pulsanteMenu.addEventListener("click", apriChiudiMenu);
sfondoMenu.addEventListener("click", chiudiMenu);

vociMenu.forEach(function (voce) {
  voce.addEventListener("click", chiudiMenu);
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    chiudiMenu();
  }
});

// --- Prezzi: un array di oggetti diventa delle card nell’HTML --------------

var listino = [
  {
    tipo: "Self-service",
    titolo: "Lavaggio in vasca",
    prezzo: "8€",
    nota: "Acqua calda, shampoo e turbine. Paghi scalandoli dalla tessera.",
    completo: false
  },
  {
    tipo: "Self-service",
    titolo: "Solo asciugatura",
    prezzo: "5€",
    nota: "Se il cane è già bagnato e ti serve solo la turbine. Stessa tessera.",
    completo: false
  },
  {
    tipo: "Self-service",
    titolo: "Ricarica tessera",
    prezzo: "da 8€",
    nota: "Contanti al bancone. Il credito non scade. Non è un abbonamento.",
    completo: false
  },
  {
    tipo: "Toelettatura",
    titolo: "Cane piccolo, fino a 10 kg",
    prezzo: "25€",
    nota: "Lavaggio, asciugatura, taglio, unghie e orecchie. Un cane alla volta.",
    completo: true
  },
  {
    tipo: "Toelettatura",
    titolo: "Cane medio, 11–25 kg",
    prezzo: "35€",
    nota: "Stesso lavoro del piccolo, tempi più lunghi. Prezzo detto al telefono.",
    completo: true
  },
  {
    tipo: "Toelettatura",
    titolo: "Cane grande, oltre 25 kg",
    prezzo: "45€",
    nota: "Pastori, retriever, simili. Se il pelo è infeltrito, lo diciamo prima.",
    completo: true
  }
];

var contenitorePrezzi = document.getElementById("prezzi-lista");

listino.forEach(function (voce) {
  var card = document.createElement("article");
  card.className = "price-card";
  if (voce.completo) {
    card.classList.add("is-full");
  }

  var etichetta = document.createElement("span");
  etichetta.className = "tag";
  etichetta.textContent = voce.tipo;

  var titolo = document.createElement("h3");
  titolo.textContent = voce.titolo;

  var importo = document.createElement("p");
  importo.className = "price-amount";
  importo.textContent = voce.prezzo;

  var nota = document.createElement("p");
  nota.textContent = voce.nota;

  card.appendChild(etichetta);
  card.appendChild(titolo);
  card.appendChild(importo);
  card.appendChild(nota);
  contenitorePrezzi.appendChild(card);
});

// --- Form: niente invio se manca qualcosa, messaggio in pagina -------------

var form = document.getElementById("form-appuntamento");
var messaggio = document.getElementById("form-messaggio");

function mostraMessaggio(testo, tipo) {
  messaggio.hidden = false;
  messaggio.textContent = testo;
  messaggio.classList.remove("is-error", "is-ok");
  messaggio.classList.add(tipo === "ok" ? "is-ok" : "is-error");
}

form.addEventListener("submit", function (evento) {
  // Blocca l’invio reale: questo sito non ha un backend
  evento.preventDefault();

  var nome = document.getElementById("nome").value.trim();
  var cane = document.getElementById("cane").value.trim();
  var telefono = document.getElementById("telefono").value.trim();
  var servizio = document.getElementById("servizio").value;

  if (!nome || !cane || !telefono || !servizio) {
    mostraMessaggio(
      "Manca qualcosa: nome, cane, telefono e servizio sono obbligatori.",
      "errore"
    );
    return;
  }

  mostraMessaggio(
    "Richiesta registrata in questa pagina (sito dimostrativo: non parte nessun messaggio reale). Ti richiamerei al " +
      telefono +
      " per confermare.",
    "ok"
  );
  form.reset();
});

// --- Ingresso elementi: IntersectionObserver su .reveal --------------------

var daRivelare = document.querySelectorAll(
  ".hero-copy, .hero-facts article, .section-head, .compare-card, .price-card, .steps li, .about-copy, .about-panel, .review-grid blockquote, .contact-info, .booking-form, .site-footer"
);

daRivelare.forEach(function (el) {
  el.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  var osservatore = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          osservatore.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  daRivelare.forEach(function (el) {
    osservatore.observe(el);
  });
} else {
  daRivelare.forEach(function (el) {
    el.classList.add("is-visible");
  });
}
