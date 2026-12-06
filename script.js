const CONFIG = {
  werknaam: "RegioRonde",
  sublabelRegel1: "Onderhoud & Inspectie",
  sublabelRegel2: "Klantreactivatie",
  telefoonWeergave: "06 - 48640646",
  whatsappNummer: "31648640646",
  email: "info@regioronde.nl",
  vestigingsplaats: "Breda",
  kvk: "",
  privacyUrl: "privacy.html"
};

(function () {
  var $ = function (id) { return document.getElementById(id); };

  // 1. Configuratie invullen
  document.title = CONFIG.werknaam + " | Verlopen REOB- en SCIOS-klanten terug in uw planning";
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = CONFIG[el.getAttribute("data-bind")];
    if (v) el.textContent = v;
  });

  var telHref = "tel:+" + CONFIG.whatsappNummer;
  var mailHref = "mailto:" + CONFIG.email;
  $("footer-tel").href = telHref;
  $("direct-tel-link").href = telHref;
  $("footer-mail").href = mailHref;
  $("direct-mail-link").href = mailHref;

  if (CONFIG.kvk) {
    $("footer-kvk").textContent = "· KvK " + CONFIG.kvk;
    $("footer-kvk").hidden = false;
  }
  if (CONFIG.privacyUrl) {
    $("footer-privacy").href = CONFIG.privacyUrl;
    $("footer-privacy").hidden = false;
  }

  // 2. Interactieve klantdemo (gesynchroniseerd met bevestig.html)
  var DEMO = {
    reob: {
      badge: "REOB · NEN 2559",
      img: "assets/fire.jpg",
      url: "regioronde.nl/bevestig?id=k8m4x9",
      avatar: "VB",
      provider: "Van der Berg Brandbeveiliging B.V.",
      providerSub: "Erkend REOB-onderhoudsbedrijf · Regio Brabant",
      status: "Nog in te plannen",
      client: "Van Dijk Logistiek B.V. — Breda",
      workType: "Jaarlijks NEN 2559-onderhoud",
      lastDate: "Mei 2025 (19 mnd geleden)",
      scope: "14 blusmiddelen & 2 brandslanghaspels"
    },
    scios: {
      badge: "SCIOS · Scope 8 & 10",
      img: "assets/meterkast.jpg",
      url: "regioronde.nl/bevestig?id=m3p7w2",
      avatar: "BE",
      provider: "Brabant Elektra Inspectie B.V.",
      providerSub: "SCIOS-gecertificeerd (Scope 8 & 10) · Regio Zuid",
      status: "Nog in te plannen",
      client: "Metaalwerk Jansen B.V. — Oosterhout",
      workType: "Periodieke SCIOS Scope 10-herinspectie",
      lastDate: "Juli 2023 (3 jaar en 5 mnd geleden)",
      scope: "Hoofdverdeler + 3 onderverdelers (1.400 m²)"
    }
  };

  var niches = ["reob", "scios"];
  var active = "reob";
  var pref = "Geen voorkeur";
  var formState = $("demo-form-state");
  var successState = $("demo-success-state");
  var preview = $("planner-preview");
  var badge = $("planner-badge");
  var statusPill = $("demo-status-pill");
  var actionTitle = $("demo-action-title");
  var actionSub = $("demo-action-sub");

  function resetDemo() {
    var d = DEMO[active];
    formState.style.display = "block";
    successState.classList.remove("visible");

    if (statusPill) {
      statusPill.textContent = d.status;
      statusPill.classList.remove("is-ok");
    }
    if (actionTitle) actionTitle.textContent = "Ronde inplannen";
    if (actionSub) actionSub.textContent = "Kies in 20 seconden wanneer onze monteur het beste langs kan komen.";

    document.querySelectorAll(".portal-day-chip").forEach(function (c) {
      c.classList.remove("selected");
      c.setAttribute("aria-pressed", "false");
    });

    if ($("demo-contact")) $("demo-contact").value = "";
    if ($("demo-note")) $("demo-note").value = "";

    badge.textContent = "Voorbeeldmelding planner";
    preview.textContent = 'Klik hierboven in het voorbeeld op "Ja, plan mij in" om te zien welke melding uw planner ontvangt.';
  }

  function render(n) {
    active = DEMO[n] ? n : "reob";
    var d = DEMO[active];
    document.querySelectorAll(".niche-tab").forEach(function (b) {
      var on = b.getAttribute("data-niche") === active;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    $("showcase-badge").textContent = d.badge;
    $("showcase-img").src = d.img;
    $("demo-url").textContent = d.url;
    if ($("demo-avatar")) $("demo-avatar").textContent = d.avatar;
    $("demo-provider").textContent = d.provider;
    $("demo-provider-sub").textContent = d.providerSub;
    $("demo-client-name").textContent = d.client;
    $("demo-work-type").textContent = d.workType;
    $("demo-last-date").textContent = d.lastDate;
    $("demo-scope").textContent = d.scope;
    resetDemo();
  }

  document.querySelectorAll(".niche-tab").forEach(function (b) {
    b.addEventListener("click", function () { render(b.getAttribute("data-niche")); });
  });
  function cycle() { render(niches[(niches.indexOf(active) + 1) % niches.length]); }
  $("prev-niche").addEventListener("click", cycle);
  $("next-niche").addEventListener("click", cycle);

  // Dagdeel kiezen
  document.querySelectorAll("#pref-options .pref-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      pref = chip.getAttribute("data-pref");
      document.querySelectorAll("#pref-options .pref-chip").forEach(function (o) {
        o.classList.toggle("selected", o === chip);
        o.setAttribute("aria-pressed", o === chip ? "true" : "false");
      });
    });
  });

  // Werkdagen kiezen
  document.querySelectorAll(".portal-day-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var on = !chip.classList.contains("selected");
      chip.classList.toggle("selected", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
  });

  function buildDemoVoorkeur() {
    var dagen = [];
    document.querySelectorAll(".portal-day-chip.selected").forEach(function (c) {
      dagen.push(c.getAttribute("data-day"));
    });
    if (dagen.length > 0 && dagen.length < 5) {
      return pref + " (" + dagen.join(", ") + ")";
    }
    return pref;
  }

  function buildDemoOpmerking() {
    var contact = $("demo-contact") ? $("demo-contact").value.trim() : "";
    var note = $("demo-note") ? $("demo-note").value.trim() : "";
    var parts = [];
    if (contact) parts.push("Contact: " + contact);
    if (note) parts.push(note);
    return parts.join(" | ");
  }

  $("demo-confirm-btn").addEventListener("click", function () {
    var d = DEMO[active];
    var voorkeur = buildDemoVoorkeur();
    var opmerking = buildDemoOpmerking();
    var now = new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });

    formState.style.display = "none";
    successState.classList.add("visible");

    if (statusPill) {
      statusPill.textContent = "✓ Aangemeld";
      statusPill.classList.add("is-ok");
    }
    if (actionTitle) actionTitle.textContent = "Aanmelding ontvangen";
    if (actionSub) actionSub.textContent = "Uw klant hoeft op dit moment niets meer te doen.";

    if ($("demo-r-pref")) $("demo-r-pref").textContent = voorkeur;
    if ($("demo-r-note-row") && $("demo-r-note")) {
      if (opmerking) {
        $("demo-r-note").textContent = opmerking;
        $("demo-r-note-row").hidden = false;
      } else {
        $("demo-r-note-row").hidden = true;
      }
    }

    badge.textContent = "Nieuwe planaanvraag (" + now + ")";
    preview.textContent =
      "Klant:          " + d.client + "\n" +
      "Werkzaamheden:  " + d.workType + "\n" +
      "Voorkeur:       " + voorkeur + "\n" +
      "Opmerking:      " + (opmerking || "Geen bijzonderheden") + "\n" +
      "Status:         Bevestigd via unieke reactivatielink\n" +
      "Actie planner:  Inplannen in eerstvolgende regioronde.";
  });
  $("demo-reset-btn").addEventListener("click", resetDemo);

  var q = new URLSearchParams(window.location.search).get("niche");
  render(q && DEMO[q.toLowerCase()] ? q.toLowerCase() : "reob");

  // 3. Interactieve Omzet-calculator
  var sliderClients = $("calc-clients");
  var sliderValue = $("calc-value");
  var outClients = $("calc-clients-out");
  var outValue = $("calc-value-out");
  var outBookings = $("calc-bookings-out");
  var outRevenue = $("calc-revenue-out");
  var presetBtns = document.querySelectorAll(".preset-btn");

  function updateCalc() {
    var clients = parseInt(sliderClients.value, 10);
    var val = parseInt(sliderValue.value, 10);
    var bookings = Math.max(1, Math.round(clients * 0.2));
    var revenue = bookings * val;

    outClients.textContent = clients;
    outValue.textContent = val.toLocaleString("nl-NL");
    outBookings.textContent = bookings + " afspraken";
    outRevenue.textContent = "€ " + revenue.toLocaleString("nl-NL");
  }

  if (sliderClients && sliderValue) {
    sliderClients.addEventListener("input", function () {
      presetBtns.forEach(function (b) { b.classList.remove("active"); });
      updateCalc();
    });
    sliderValue.addEventListener("input", function () {
      presetBtns.forEach(function (b) { b.classList.remove("active"); });
      updateCalc();
    });
    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        presetBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        sliderClients.value = btn.getAttribute("data-clients");
        sliderValue.value = btn.getAttribute("data-value");
        updateCalc();
      });
    });
    updateCalc();
  }

  // 4. FAQ Accordeon
  document.querySelectorAll(".faq-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.parentElement;
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 5. Scroll Progress Bar & Reveal Animaties
  var progressBar = $("scroll-progress");
  window.addEventListener("scroll", function () {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (docHeight > 0 && progressBar) {
      progressBar.style.width = ((scrollTop / docHeight) * 100) + "%";
    }
  }, { passive: true });

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  // 6. Pilot formulier
  function pilotMessage() {
    var form = $("pilot-form");
    if (!form.reportValidity()) return null;
    return "Hoi " + CONFIG.werknaam + ", ik wil graag vrijblijvend de proef met 30-50 slapende klanten bespreken.\n\n" +
      "Naam: " + $("naam").value.trim() + "\n" +
      "Bedrijf: " + $("bedrijf").value.trim() + "\n" +
      "Contact: " + $("contact").value.trim() + "\n" +
      "Specialisme: " + $("specialisme").value;
  }

  $("pilot-form").addEventListener("submit", function (e) { e.preventDefault(); });
  $("btn-send-wa").addEventListener("click", function () {
    var m = pilotMessage();
    if (m) window.open("https://wa.me/" + CONFIG.whatsappNummer + "?text=" + encodeURIComponent(m), "_blank", "noopener,noreferrer");
  });
  $("btn-send-mail").addEventListener("click", function () {
    var m = pilotMessage();
    if (m) window.location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Proefaanvraag reactivatie (30-50 klanten)") + "&body=" + encodeURIComponent(m);
  });
})();