/* CBX Germany · English / German switch for the Europe page (index.html).
   English lives in the HTML. Text blocks are matched by their exact HTML, like i18n.js on the Asia page.
   Runs before script.js so headlines are translated before they are split into animated words. */
(function () {
  'use strict';

  var DE = {
    "Skip to content": "Zum Inhalt springen",
    "Europe": "Europa",
    "Asia": "Asien",
    "UGC creators": "UGC Creator",
    "Contact us": "Kontakt",
    "What we do": "Leistungen",
    "Meta and TikTok Ads": "Meta und TikTok Ads",
    "Creatives": "Creatives",
    "FAQ": "FAQ",
    "Contact": "Kontakt",
    "Made for Germany": "Für den deutschen Markt",
    "Open menu": "Menü öffnen",
    "Close menu": "Menü schließen",
    "Main": "Hauptnavigation",
    "Footer": "Fußzeile",
    "Close": "Schließen",
    "CBX Germany, home": "CBX Germany, Startseite",
    "CBX Germany, back to top": "CBX Germany, nach oben",
    "Book a 20-minute call": "Erstgespräch vereinbaren",
    "Book a 20 minute call": "Erstgespräch vereinbaren",
    "Meta Ads": "Meta Ads",
    "TikTok Ads": "TikTok Ads",
    "Create": "Konzept",
    "Launch": "Start",
    "Analyse": "Analyse",
    "Scale": "Skalieren",
    "Your brand in Germany": "Ihre Marke in Deutschland",
    "Your brand": "Ihre Marke",
    "Sponsored": "Gesponsert",
    "Shop now": "Jetzt kaufen",
    "Draft": "Entwurf",
    "Live": "Live",
    "Best ad": "Beste Ad",
    "Paused": "Pausiert",
    "New version": "Neue Version",
    "Creatives made to sell<span class=\"dot\">.</span>": "Creatives, die sich verkaufen<span class=\"dot\">.</span>",
    "UGC ads": "UGC Ads",
    "A creator talks to the camera, shows how the product is used and shares a personal experience.": "Ein Creator spricht direkt in die Kamera, zeigt das Produkt in Aktion und erzählt von eigenen Erfahrungen.",
    "<b>Good for</b> trust and an honest product explanation.": "<b>Stark bei</b> Vertrauen und ehrlicher Produkterklärung.",
    "Product ads": "Produkt Ads",
    "Strong product shots, text, animation and voiceover, without a creator.": "Hochwertige Produktaufnahmen mit Text, Animation und Sprecher, ganz ohne Creator.",
    "<b>Good for</b> product benefits, design and your brand world.": "<b>Stark bei</b> Produktvorteilen, Design und Markenauftritt.",
    "Hybrid ads": "Hybrid Ads",
    "Creator footage combined with product shots, text on screen and voiceover.": "Creator Aufnahmen, kombiniert mit Produktbildern, Texteinblendungen und Sprecher.",
    "<b>Good for</b> a personal voice with a premium product look.": "<b>Stark bei</b> persönlicher Ansprache mit edlem Produktlook.",
    "Prepare": "Vorbereitung",
    "Germany": "Deutschland",
    "What brands ask first<span class=\"dot\">.</span>": "Häufige Fragen<span class=\"dot\">.</span>",
    "Are you a distributor?": "Sind Sie ein Distributor?",
    "Email": "E-Mail",
    "What are you interested in?": "Wofür interessieren Sie sich?",
    "Not sure yet": "Weiß ich noch nicht",
    "Your email": "Ihre E-Mail",
    "About your brand": "Zu Ihrer Marke",
    "you@brand.com": "sie@brand.de",
    "Your brand, your products and where you sell today": "Ihre Marke, Ihre Produkte und wo Sie heute verkaufen",
    "Send message": "Nachricht senden",
    "We usually reply within one or two business days.": "Wir melden uns meist innerhalb von ein bis zwei Werktagen.",
    "Sending…": "Wird gesendet…",
    "Sent. We will get back to you soon.": "Danke, Ihre Nachricht ist angekommen. Wir melden uns bald.",
    "Something went wrong. Please try again or email info@cbxgermany.de.": "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie an info@cbxgermany.de.",
    "Enlarge the WhatsApp QR code": "WhatsApp QR Code vergrößern",
    "Scan with your phone camera to chat with us": "Mit der Handykamera scannen und mit uns chatten",
    "Legal Notice": "Impressum",
    "Privacy Policy": "Datenschutz",
    "Performance marketing for consumer brands": "Performance Marketing für Konsumgütermarken",
    "Meta and TikTok Ads that sell.": "Meta und TikTok Ads, die verkaufen.",
    "Contact us<span class=\"dot\">.</span>": "Kontakt<span class=\"dot\">.</span>",
    "Germany market entry": "Markteintritt Deutschland",
    "Please enter a valid email address.": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    "Please add a short message.": "Bitte schreiben Sie uns eine kurze Nachricht.",
    "We run Meta and TikTok ads to win customers for your online store. We track which ads drive sales and put more budget behind them.": "Wir gewinnen mit Meta Ads und TikTok Ads Kunden für Ihren Onlineshop. Wir messen, welche Anzeigen zu Käufen führen, und investieren dort mehr Budget.",
    "How we work": "So arbeiten wir",
    "Retail expansion": "Einzelhandel",
    "Plan the campaign": "Kampagne planen",
    "We review your product, pricing and margins. Together we choose a market, define your audience and set a target cost per purchase.": "Wir prüfen Produkt, Preis und Marge. Gemeinsam wählen wir einen Markt, bestimmen die Zielgruppe und legen fest, wie viel ein Kauf kosten darf.",
    "Launch on Meta and TikTok": "Auf Meta und TikTok starten",
    "We set up campaigns in your accounts and test different messages, product shots and videos. We can start with your existing materials.": "Wir richten Kampagnen in Ihren Konten ein und testen verschiedene Botschaften, Produktbilder und Videos. Dafür können wir Ihr vorhandenes Material nutzen.",
    "Track purchases and revenue": "Käufe und Umsatz messen",
    "We connect your store to the ad platforms and check that purchases are recorded correctly. You see spend, clicks, cost per purchase, revenue and return on ad spend in your report.": "Wir verbinden Ihren Shop mit den Werbeplattformen und prüfen, ob Käufe richtig erfasst werden. Ihr Bericht zeigt Ausgaben, Klicks, Kosten pro Kauf, Umsatz und Umsatz pro eingesetztem Werbe-Euro.",
    "Reallocate the budget": "Budget neu verteilen",
    "An ad can get plenty of clicks and still generate few orders. We pause those ads and increase spend where the cost per purchase fits your margins.": "Viele Klicks bedeuten noch keine Bestellungen. Wir stoppen Anzeigen, die kaum verkaufen, und erhöhen das Budget dort, wo die Kosten pro Kauf zu Ihrer Marge passen.",
    "How we manage your ad budget": "So steuern wir Ihr Werbebudget",
    "You own the shop and ad accounts. We manage the campaigns and show you how much revenue your ads generate.": "Shop und Werbekonten gehören Ihnen. Wir steuern die Kampagnen und zeigen Ihnen, wie viel Umsatz Ihre Anzeigen erzielen.",
    "Prepare the shop": "Shop vorbereiten",
    "We adapt your store and tracking for local buyers. Specialist partners can help with compliance and fulfillment.": "Wir passen Shop und Tracking an den Markt an. Fachpartner unterstützen bei Bedarf bei Produktvorgaben und Versand.",
    "Prove demand": "Nachfrage belegen",
    "We use paid campaigns to find out which products people buy and what it costs to acquire a customer.": "Mit bezahlten Anzeigen prüfen wir, welche Produkte gekauft werden und wie viel ein neuer Kunde kostet.",
    "Approach retailers": "Händler ansprechen",
    "When sales, margins and stock support retail, our partner can introduce your brand to retailers in Germany, Austria and Switzerland. Online campaigns continue.": "Wenn Absatz, Margen und Bestand passen, kann unser Partner Kontakte zu Händlern in Deutschland, Österreich und der Schweiz herstellen. Die Onlinekampagnen laufen weiter.",
    "Build demand online. Then enter retail.": "Erst online verkaufen. Dann in den Handel.",
    "A retailer wants to know who already buys your product. Your online sales give you evidence to bring to that conversation.": "Händler möchten wissen, wer Ihr Produkt bereits kauft. Mit den Verkaufszahlen aus Ihrem Shop können Sie diese Nachfrage belegen.",
    "We agree on retail services separately. Retailers decide which products to list and order.": "Leistungen für den Einzelhandel vereinbaren wir separat. Über Listungen und Bestellungen entscheiden die Händler.",
    "Which brands do you work with?": "Mit welchen Marken arbeiten Sie?",
    "We work with consumer brands that already sell in their home market and want to reach customers in Europe. Our team in Germany works with brands from China, South Korea, Europe and other markets.": "Wir arbeiten mit Konsumgütermarken, die bereits in ihrem Heimatmarkt verkaufen und Kunden in Europa gewinnen möchten. Unser Team in Deutschland betreut Marken aus China, Südkorea, Europa und weiteren Märkten.",
    "How do we get started?": "Wie starten wir?",
    "In a first call we review your product, shop and target market. We then propose a strategy, scope and budget. Once agreed, we set up tracking and launch the first ads.": "Im Erstgespräch schauen wir uns Ihr Produkt, Ihren Shop und den Zielmarkt an. Danach schlagen wir Strategie, Leistungsumfang und Budget vor. Nach der Abstimmung richten wir das Tracking ein und starten die ersten Anzeigen.",
    "How do you charge?": "Wie berechnen Sie Ihre Vergütung?",
    "We charge a one-time setup fee and a share of the online sales attributable to our work. We agree in writing how sales are attributed before launch. You pay Meta and TikTok directly for ads. Creator production and retail services are quoted separately.": "Wir berechnen eine einmalige Einrichtungsgebühr und einen Anteil am nachweislich durch uns erzielten Shopumsatz. Die Zuordnung der Umsätze vereinbaren wir vor dem Start schriftlich. Werbeausgaben zahlen Sie direkt an Meta und TikTok. Creator-Produktionen und Leistungen für den Einzelhandel bieten wir separat an.",
    "Do we need creator videos?": "Brauchen wir Creator-Videos?",
    "No. We can test your existing images and videos first. If a local product demonstration would help, we can brief a creator from our network.": "Nein. Wir können zuerst Ihre vorhandenen Bilder und Videos testen. Ist eine lokale Produktvorführung sinnvoll, können wir einen Creator aus unserem Netzwerk beauftragen.",
    "Who owns the accounts and data?": "Wem gehören die Konten und Daten?",
    "Your store and ad accounts stay with you. You give us the access we need to run campaigns and measure sales.": "Shop und Werbekonten bleiben bei Ihnen. Sie geben uns die Zugriffsrechte, die wir für Kampagnen und Erfolgsmessung brauchen.",
    "No. Your brand remains the seller and importer. You are responsible for your products, stock, shipping and compliance. We can introduce specialist partners.": "Nein. Ihre Marke bleibt Verkäufer und Importeur. Produkte, Warenbestand, Versand und die Einhaltung der Vorschriften liegen in Ihrer Verantwortung. Wir können Fachpartner vermitteln.",
    "How we test ads": "So testen wir Anzeigen",
    "We compare several versions of an ad for the same product. Follow the example to see what happens after launch.": "Wir vergleichen mehrere Anzeigen für dasselbe Produkt. Das Beispiel zeigt, wie wir nach dem Start entscheiden.",
    "We pause weak ads, test a new version and increase the budget for the strongest ad.": "Wir pausieren schwache Anzeigen, testen eine neue Version und erhöhen das Budget für die stärkste Anzeige.",
    "We test product shots, creator footage and combinations of both. If you need new footage, you can book production separately.": "Wir testen Produktaufnahmen, Creator-Videos und Kombinationen aus beidem. Neue Aufnahmen können Sie separat beauftragen.",
    "Explore our creator network": "Unser Creator-Netzwerk ansehen",
    "Tell us what you sell and where. We’ll review your shop, current campaigns and goals for Europe together.": "Was verkaufen Sie und in welchen Märkten? Gemeinsam schauen wir uns Ihren Shop, Ihre Kampagnen und Ihre Ziele für Europa an.",
    "Performance marketing": "Performance Marketing",
    "We make different versions of the same ad, changing the opening, product image or offer.": "Wir erstellen Varianten einer Anzeige und verändern den Einstieg, das Produktbild oder das Angebot.",
    "We check purchase tracking and launch the ads in your Meta and TikTok accounts.": "Wir prüfen die Kaufmessung und starten die Anzeigen in Ihren Meta- und TikTok-Konten.",
    "We compare what each ad costs, how many orders it brings in and what those orders are worth.": "Wir vergleichen die Kosten jeder Anzeige mit der Anzahl und dem Wert der Bestellungen.",
    "Your weekly report shows which ads we changed and why.": "Im Wochenbericht sehen Sie, welche Anzeigen wir angepasst haben und warum.",
    "Book a 20-minute call<span class=\"dot\">.</span>": "20 Minuten für Ihre Marke<span class=\"dot\">.</span>",
    "Sales tracking": "Verkaufsmessung",
    "Who is behind CBX Germany?": "Wer steckt hinter CBX Germany?",
    "We are a performance marketing team based in Germany. Our founders previously ran their own marketing agencies. We work with local creators and specialist partners when a campaign needs them.": "Wir sind ein Performance-Marketing-Team mit Sitz in Deutschland. Unsere Gründer haben zuvor eigene Marketingagenturen geführt. Je nach Kampagne arbeiten wir mit lokalen Creatorn und Fachpartnern zusammen.",
    "Play with sound": "Mit Ton abspielen",
    "0:15 · English": "0:15 · Englisch",
    "Pause": "Pause",
    "CBX Germany in 15 seconds": "CBX Germany in 15 Sekunden"
};

  var TITLES = {"Meta and TikTok Ads for brands entering Germany · CBX Germany":"Meta und TikTok Ads für den Start in Deutschland · CBX Germany"};

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var lookup = function (key) {
    return Object.prototype.hasOwnProperty.call(DE, key) ? DE[key] : null;
  };

  var SKIP = 'script,style,svg,noscript,.logo,[data-lang-toggle],[data-no-i18n]';
  var units = [];
  (function walk(el) {
    for (var i = 0; i < el.children.length; i++) {
      var c = el.children[i];
      if (c.matches(SKIP)) continue;
      var direct = false;
      for (var k = 0; k < c.childNodes.length; k++) {
        var n = c.childNodes[k];
        if (n.nodeType === 3 && /\S/.test(n.nodeValue)) { direct = true; break; }
      }
      if (direct) { var key = norm(c.innerHTML); if (lookup(key) !== null) units.push({ el: c, en: c.innerHTML, key: key }); }
      else walk(c);
    }
  })(document.body);

  var attrUnits = [];
  document.querySelectorAll('[aria-label],[placeholder]').forEach(function (el) {
    if (el.closest('[data-lang-toggle]')) return;
    ['aria-label', 'placeholder'].forEach(function (a) {
      var v = el.getAttribute(a);
      if (v && lookup(norm(v)) !== null) attrUnits.push({ el: el, attr: a, en: v });
    });
  });
  var titleEn = document.title;

  /* /de/ is already German (built by tools/build-pages.mjs), so nothing is translated there */
  var current = document.documentElement.lang === 'de' ? 'de' : 'en';
  var toggles = document.querySelectorAll('[data-lang-toggle]');

  function apply(lang) {
    current = lang === 'de' ? 'de' : 'en';
    var de = current === 'de';
    document.documentElement.lang = de ? 'de' : 'en';
    units.forEach(function (u) { u.el.innerHTML = de ? lookup(u.key) : u.en; });
    attrUnits.forEach(function (u) { u.el.setAttribute(u.attr, de ? lookup(norm(u.en)) : u.en); });
    document.title = de ? (TITLES[titleEn] || titleEn) : titleEn;
    toggles.forEach(function (b) {
      b.textContent = de ? 'EN' : 'DE';
      b.setAttribute('lang', de ? 'en' : 'de');
      b.setAttribute('aria-label', de ? 'Switch language to English' : 'Sprache auf Deutsch umstellen');
    });
    document.documentElement.classList.remove('i18n-pending');
    document.dispatchEvent(new CustomEvent('cbx:lang', { detail: current }));
  }

  function remember(lang) { try { localStorage.setItem('cbx-lang-eu', lang); } catch (e) {} }

  window.CBX_I18N = {
    get lang() { return current; },
    t: function (s) { return current === 'de' ? (lookup(norm(s)) || s) : s; },
    set: apply
  };

  toggles.forEach(function (b) {
    b.addEventListener('click', function () { remember(current === 'de' ? 'en' : 'de'); });
  });

  if (current === 'de') remember('de');
})();
