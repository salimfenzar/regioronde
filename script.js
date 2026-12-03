
(function () {
      var $ = function (id) { return document.getElementById(id); };

      document.title = CONFIG.werknaam + " | Reactivatie voor REOB & SCIOS Inspectiebedrijven";
      document.querySelectorAll("[data-bind]").forEach(function (el) {
        var v = CONFIG[el.getAttribute("data-bind")];
        if (v) el.textContent = v;
      });

      var telHref = "tel:+" + CONFIG.whatsappNummer, mailHref = "mailto:" + CONFIG.email;
      $("footer-tel").href = telHref; $("direct-tel-link").href = telHref;
      $("footer-mail").href = mailHref; $("direct-mail-link").href = mailHref;

      if (CONFIG.kvk) { $("footer-kvk").textContent = "· KvK " + CONFIG.kvk; $("footer-kvk").hidden = false; }
      if (CONFIG.privacyUrl) { $("footer-privacy").href = CONFIG.privacyUrl; $("footer-privacy").hidden = false; }

      var DEMO = {
        reob: {
          badge: "REOB · NEN 2559",
          img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1000&q=80",
          url: "planning.uwbedrijf.nl/bevestig/van-dijk-bv",
          provider: "Van der Berg Brandbeveiliging B.V.",
          providerSub: "Erkend REOB-onderhoudsbedrijf · Regio Brabant",
          status: "Termijn verstreken",
          client: "Van Dijk Logistiek B.V. — Breda",
          workType: "Jaarlijks NEN 2559-onderhoud",
          lastDate: "Mei 2025 (19 mnd geleden)",
          scope: "14 blusmiddelen & 2 brandslanghaspels"
        },
        scios: {
          badge: "SCIOS · Scope 8 & 10",
          img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1000&q=80",
          url: "planning.uwbedrijf.nl/bevestig/metaalwerk-jansen",
          provider: "Brabant Elektra Inspectie B.V.",
          providerSub: "SCIOS-gecertificeerd (Scope 8 & 10) · Regio Zuid",
          status: "Herinspectie vereist",
          client: "Metaalwerk Jansen B.V. — Oosterhout",
          workType: "Periodieke SCIOS Scope 10-herinspectie",
          lastDate: "Juli 2023 (3 jaar en 5 mnd geleden)",
          scope: "Hoofdverdeler + 3 onderverdelers (1.400 m²)"
        }
      };

      var niches = ["reob", "scios"], active = "reob", pref = "Geen voorkeur";
      var formState = $("demo-form-state"), successState = $("demo-success-state");
      var preview = $("planner-preview"), badge = $("planner-badge");

      function resetDemo() {
        formState.style.display = "block";
        successState.classList.remove("visible");
        badge.textContent = "Wacht op voorbeeldklik";
        preview.textContent = 'Klik in de demo hierboven op "Ja, plan mij in" om de melding voor uw planner te bekijken.';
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
        $("demo-provider").textContent = d.provider;
        $("demo-provider-sub").textContent = d.providerSub;
        $("demo-status-pill").textContent = d.status;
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

      document.querySelectorAll(".pref-chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          pref = chip.getAttribute("data-pref");
          document.querySelectorAll(".pref-chip").forEach(function (o) {
            o.classList.toggle("selected", o === chip);
            o.setAttribute("aria-pressed", o === chip ? "true" : "false");
          });
        });
      });

      $("demo-confirm-btn").addEventListener("click", function () {
        var d = DEMO[active];
        var note = $("demo-note").value.trim() || "Geen bijzonderheden";
        var now = new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
        formState.style.display = "none";
        successState.classList.add("visible");
        badge.textContent = "Nieuwe planaanvraag (" + now + ")";
        preview.textContent =
          "Klant:          " + d.client + "\n" +
          "Werkzaamheden:  " + d.workType + "\n" +
          "Voorkeur:       " + pref + "\n" +
          "Opmerking:      " + note + "\n" +
          "Status:         Bevestigd via unieke reactivatielink\n" +
          "Actie planner:  Inplannen in eerstvolgende regioronde.";
      });
      $("demo-reset-btn").addEventListener("click", resetDemo);

      var q = new URLSearchParams(window.location.search).get("niche");
      render(q && DEMO[q.toLowerCase()] ? q.toLowerCase() : "reob");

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
