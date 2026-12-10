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
    "The 3 week test": "Der Testlauf",
    "After the test": "Nach dem Test",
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
    "Performance marketing and growth for European brands": "Performance Marketing für europäische Marken",
    "Meta and TikTok Ads that sell<span class=\"dot\">.</span>": "Meta und TikTok Ads, die verkaufen<span class=\"dot\">.</span>",
    "Meta and TikTok Ads that sell.": "Meta und TikTok Ads, die verkaufen.",
    "We run your Meta and TikTok Ads in Germany, from the first ad to scaling the ones that sell. Start with a free 3 week test and see the results.": "Wir übernehmen Ihre Meta und TikTok Ads in Deutschland: von der ersten Anzeige bis zur Skalierung der Kampagnen, die verkaufen. Zum Start testen wir drei Wochen kostenlos, damit Sie echte Zahlen sehen.",
    "Book a 20 minute call": "Erstgespräch vereinbaren",
    "Watch the video": "Video ansehen",
    "Play video": "Video abspielen",
    "Play the video with sound": "Video mit Ton abspielen",
    "CBX Germany video: Meta Ads and UGC for Germany, with sound": "Video von CBX Germany: Meta Ads und UGC für Deutschland, mit Ton",
    "Meta Ads and UGC for Germany": "Meta Ads und UGC für Deutschland",
    "0:14 · Sound on": "0:14 · Mit Ton",
    "Our core": "Unser Schwerpunkt",
    "Meta Ads": "Meta Ads",
    "Full funnel campaigns on Facebook and Instagram: creative testing, Advantage+ and budget scaling by ROAS.": "Kampagnen über den ganzen Funnel auf Facebook und Instagram, mit Creative Testing, Advantage+ und einem Budget, das dem ROAS folgt.",
    "TikTok Ads": "TikTok Ads",
    "Spark Ads and native TikTok creatives, tested on hook rate, CTR and CPA.": "Spark Ads und Creatives im typischen TikTok Stil, gemessen an Hook Rate, CTR und CPA.",
    "Bonus": "Bonus",
    "Performance creatives from our own creator network, booked as a creator package.": "Neue Videos von Creatorn aus unserem Netzwerk, als Paket zusätzlich buchbar.",
    "You start with": "So fangen wir an",
    "A free 3 week test": "Drei Wochen kostenlos testen",
    "See what works in Germany. You pay the ad budget in your own ad account.": "Sie sehen, was in Deutschland funktioniert. Das Werbebudget läuft über Ihr eigenes Werbekonto.",
    "What we do<span class=\"dot\">.</span>": "Unsere Leistungen<span class=\"dot\">.</span>",
    "Four services that work together, so that people who see your ads end up buying. One team plans, produces and steers all of it.": "Vier Bausteine, die ineinandergreifen, damit aus Klicks Käufe werden. Planung, Produktion und Steuerung liegen bei einem Team.",
    "Meta and TikTok performance marketing": "Meta und TikTok Performance Marketing",
    "We plan, run and scale your paid campaigns on Facebook, Instagram and TikTok. Budget follows the data: we test audiences and creatives, cut what doesn't sell and scale what brings customers at a profitable CPA and ROAS.": "Wir planen und steuern Ihre bezahlten Kampagnen auf Facebook, Instagram und TikTok. Das Budget geht dorthin, wo die Zahlen stimmen: Wir testen Zielgruppen und Creatives, schalten ab, was nicht verkauft, und bauen aus, was Kunden zu einem profitablen CPA und ROAS bringt.",
    "Campaign structure": "Kampagnenstruktur",
    "Advantage+ and Spark Ads": "Advantage+ und Spark Ads",
    "Budget scaling": "Skalierung des Budgets",
    "Weekly KPI report": "KPI Report jede Woche",
    "Creative strategy and production": "Creative Strategie und Produktion",
    "Paid social is won or lost on the creative. We find the angles that make your buyers stop scrolling, write hooks and scripts and produce UGC, product and hybrid ads with creators from our own network.": "Ob eine Anzeige funktioniert, entscheidet meist das Creative. Wir suchen die Ansätze, bei denen Ihre Zielgruppe hängen bleibt, schreiben Hooks und Skripte und produzieren UGC, Produkt und Hybrid Ads mit Creatorn aus unserem Netzwerk.",
    "Creative angles and hooks": "Creative Angles und Hooks",
    "UGC from our creators": "UGC aus unserem Netzwerk",
    "Product and hybrid ads": "Produkt und Hybrid Ads",
    "Creative testing": "Creative Testing",
    "Copywriting and conversion optimization": "Texte und Conversion Optimierung",
    "A strong ad needs a page that converts. We write ad copy and product pages in native German, tell your brand story the way German buyers want to hear it and improve every step from click to checkout.": "Die beste Anzeige bringt wenig, wenn die Seite dahinter nicht überzeugt. Wir schreiben Anzeigen und Produktseiten auf Deutsch, so wie Ihre Kunden hier sprechen, und verbessern jeden Schritt vom Klick bis zum Kauf.",
    "Native German copy": "Texte von Muttersprachlern",
    "Product page copy": "Texte für Produktseiten",
    "Landing page optimization": "Optimierte Landing Pages",
    "Conversion rate": "Conversion Rate",
    "E-commerce and Shopify": "E-Commerce und Shopify",
    "We check and improve your shop for the German market: clean tracking with pixel and Conversions API, a smooth checkout, trust elements and speed. Where it is needed, we build landing pages or a Shopify store.": "Wir machen Ihren Shop fit für Deutschland: sauberes Tracking mit Pixel und Conversions API, ein einfacher Checkout, Vertrauenselemente und kurze Ladezeiten. Wenn nötig, bauen wir Landing Pages oder einen Shopify Shop.",
    "Pixel and Conversions API": "Pixel und Conversions API",
    "Shopify setup": "Shopify Setup",
    "Landing pages": "Landing Pages",
    "Checkout and trust": "Checkout und Vertrauen",
    "Ads are our core work<span class=\"dot\">.</span>": "Anzeigen sind unser Handwerk<span class=\"dot\">.</span>",
    "We build your full funnel on Meta and TikTok: campaign structure, creative testing, copywriting and scaling by ROAS. We work with your existing assets and add UGC from our creators when it helps.": "Wir bauen Ihre Kampagnen auf Meta und TikTok von Grund auf: Struktur, Creative Testing, Texte und Skalierung nach ROAS. Dafür nutzen wir Ihr vorhandenes Material und ergänzen es bei Bedarf mit UGC aus unserem Netzwerk.",
    "Create": "Konzept",
    "Creative strategy, angles, hooks and copywriting. We turn your assets into performance creatives for every placement.": "Strategie, Ansätze, Hooks und Texte. Aus Ihrem Material entstehen Creatives für jede Platzierung.",
    "Launch": "Start",
    "Clean campaign structure, pixel and Conversions API check, then live on your own Meta and TikTok ad accounts.": "Wir richten die Kampagnen sauber ein, prüfen Pixel und Conversions API und gehen in Ihren eigenen Werbekonten live.",
    "Analyse": "Analyse",
    "We track CPM, CTR, CPC, add to cart rate, CPA and ROAS for every creative.": "Für jedes Creative messen wir CPM, CTR, CPC, Add to Cart Rate, CPA und ROAS.",
    "Scale": "Skalierung",
    "We cut the losers, iterate on the winning hooks and scale budget on the creatives with the best ROAS.": "Schwache Anzeigen fliegen raus, starke Hooks entwickeln wir weiter, und das Budget wandert zu den Creatives mit dem besten ROAS.",
    "Every Monday you get a performance report with all KPIs.": "Jeden Montag bekommen Sie einen Report mit allen KPIs.",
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
    "Performance creatives, not just videos. We develop creative angles, hooks and scripts, produce UGC, product and hybrid ads and test them systematically on Meta and TikTok.": "Wir entwickeln Ansätze, Hooks und Skripte, produzieren UGC, Produkt und Hybrid Ads und testen sie gezielt auf Meta und TikTok. So sehen Sie, welche Anzeige wirklich verkauft.",
    "UGC ads": "UGC Ads",
    "A creator talks to the camera, shows how the product is used and shares a personal experience.": "Ein Creator spricht direkt in die Kamera, zeigt das Produkt in Aktion und erzählt von eigenen Erfahrungen.",
    "<b>Good for</b> trust and an honest product explanation.": "<b>Stark bei</b> Vertrauen und ehrlicher Produkterklärung.",
    "Product ads": "Produkt Ads",
    "Strong product shots, text, animation and voiceover, without a creator.": "Hochwertige Produktaufnahmen mit Text, Animation und Sprecher, ganz ohne Creator.",
    "<b>Good for</b> product benefits, design and your brand world.": "<b>Stark bei</b> Produktvorteilen, Design und Markenauftritt.",
    "Hybrid ads": "Hybrid Ads",
    "Creator footage combined with product shots, text on screen and voiceover.": "Creator Aufnahmen, kombiniert mit Produktbildern, Texteinblendungen und Sprecher.",
    "<b>Good for</b> a personal voice with a premium product look.": "<b>Stark bei</b> persönlicher Ansprache mit edlem Produktlook.",
    "Three weeks of ads in Germany<span class=\"dot\">.</span>": "Drei Wochen Testlauf in Deutschland<span class=\"dot\">.</span>",
    "A free test to see what performance ads can do for your brand in Germany. After three weeks you decide if we continue.": "Ein kostenloser Test, der zeigt, was bezahlte Anzeigen für Ihre Marke in Deutschland bringen. Nach drei Wochen entscheiden Sie, ob es weitergeht.",
    "Before the start": "Vor dem Start",
    "Prepare": "Vorbereitung",
    "Hero product, German ad copy, tracking check and the first creatives. About one week.": "Wir wählen das Hauptprodukt, schreiben deutsche Anzeigentexte, prüfen das Tracking und erstellen die ersten Creatives. Dauer etwa eine Woche.",
    "Week 1": "Woche 1",
    "Campaigns go live with several creatives and hooks in parallel.": "Die Kampagnen starten mit mehreren Creatives und Hooks gleichzeitig.",
    "Week 2": "Woche 2",
    "Optimize": "Optimierung",
    "We cut what doesn't perform and iterate on the winners.": "Was nicht läuft, schalten wir ab. Was läuft, bauen wir aus.",
    "Week 3": "Woche 3",
    "Results": "Auswertung",
    "Budget on the best creatives and a results call with all KPIs.": "Das Budget geht auf die besten Creatives, danach besprechen wir alle Zahlen mit Ihnen.",
    "<b>Ad budget:</b> paid by you directly to Meta or TikTok through your own ad account. We agree on the daily budget with you before the start.": "<b>Werbebudget:</b> Sie zahlen direkt an Meta oder TikTok, über Ihr eigenes Werbekonto. Das Tagesbudget stimmen wir vorher mit Ihnen ab.",
    "<b>The 3 weeks start with the first day of ads,</b> not with the first call.": "<b>Die drei Wochen zählen ab dem ersten Tag mit Anzeigen,</b> nicht ab dem ersten Gespräch.",
    "<b>If the numbers are weak,</b> you have lost nothing but a small ad budget, and you know much more about German buyers than before.": "<b>Und wenn die Zahlen schwach sind?</b> Dann haben Sie ein kleines Werbebudget eingesetzt und wissen deutlich mehr über deutsche Käufer als vorher.",
    "Real faces from our network<span class=\"dot\">.</span>": "Echte Gesichter aus unserem Netzwerk<span class=\"dot\">.</span>",
    "If you want new videos, German speaking creators film product demos, routines and reviews with your products, booked as a creator package. Every creator has a profile with photos and videos, and you approve them before they film.": "Wenn Sie neues Videomaterial möchten, drehen deutschsprachige Creator Produktdemos, Routinen und Erfahrungsberichte mit Ihren Produkten. Das buchen Sie als Paket dazu. Zu jedem Creator gibt es ein Profil mit Fotos und Videos, und gedreht wird erst nach Ihrer Freigabe.",
    "See all 12 creators": "Alle 12 Creator ansehen",
    "You decide how we continue<span class=\"dot\">.</span>": "Wie es weitergeht, entscheiden Sie<span class=\"dot\">.</span>",
    "After three weeks you know what works in Germany. Then we plan the next steps together.": "Nach drei Wochen wissen Sie, was in Deutschland funktioniert. Die nächsten Schritte planen wir dann gemeinsam.",
    "Results call": "Auswertungsgespräch",
    "We go through the KPIs together: which creatives, hooks and angles performed, and what the results mean for Germany.": "Wir gehen die Zahlen gemeinsam durch: Welche Creatives, Hooks und Ansätze haben funktioniert, und was heißt das für den deutschen Markt?",
    "Plan for the next months": "Plan für die nächsten Monate",
    "Ad budget, which products come next, creator videos if you want them and the next countries after Germany.": "Werbebudget, die nächsten Produkte, auf Wunsch Creator Videos und die nächsten Länder nach Deutschland.",
    "Early partner rate": "Konditionen für erste Partner",
    "If you want to continue, our first partner brands get a reduced monthly rate. We agree on it with you, based on your goals and scope.": "Wenn Sie weitermachen, bekommen unsere ersten Partnermarken einen reduzierten Monatspreis. Den legen wir gemeinsam fest, je nach Zielen und Umfang.",
    "<b>No obligation.</b> If you don't want to continue after the test, we part as friends and you keep all the data.": "<b>Ohne Verpflichtung.</b> Wenn Sie nach dem Test nicht weitermachen, gehen wir im Guten auseinander, und alle Daten bleiben bei Ihnen.",
    "Strong at home, ready for Germany<span class=\"dot\">.</span>": "Zuhause erfolgreich, bereit für Deutschland<span class=\"dot\">.</span>",
    "European brands, for example from Portugal, Spain and Italy": "Marken aus Europa, zum Beispiel aus Portugal, Spanien oder Italien",
    "Your own online store and real customer reviews": "Ein eigener Onlineshop und echte Kundenbewertungen",
    "Not yet widely sold in Germany": "In Deutschland noch kaum erhältlich",
    "Based in the EU, so there are no customs and no importer": "Firmensitz in der EU, also weder Zoll noch Importeur nötig",
    "Products that are easy to show on camera": "Produkte, die sich vor der Kamera gut zeigen lassen",
    "Four things to start.": "Das brauchen wir zum Start.",
    "<b>Partner access</b> to your Meta Business Manager and TikTok Ads Manager": "<b>Partnerzugang</b> zu Ihrem Meta Business Manager und TikTok Ads Manager",
    "<b>Access to your online store,</b> so we can check conversion rate and real sales": "<b>Zugang zu Ihrem Onlineshop,</b> damit wir Conversion Rate und echte Verkäufe sehen",
    "<b>Your product assets,</b> photos and videos for the first creatives": "<b>Ihr Produktmaterial,</b> also Fotos und Videos für die ersten Creatives",
    "<b>One contact person</b> who can decide quickly": "<b>Einen Ansprechpartner,</b> der schnell entscheiden kann",
    "Your shop should ship to Germany with clear shipping costs. The legal responsibility for your products and the German label information stays with you.": "Ihr Shop sollte nach Deutschland liefern und die Versandkosten klar ausweisen. Für Ihre Produkte und die deutsche Kennzeichnung bleiben Sie rechtlich verantwortlich.",
    "A small team in Germany<span class=\"dot\">.</span>": "Ein kleines Team aus Deutschland<span class=\"dot\">.</span>",
    "Founded": "Gegründet",
    "Based in": "Sitz",
    "Germany": "Deutschland",
    "Focus": "Fokus",
    "Performance marketing and growth": "Performance Marketing",
    "Start market": "Startmarkt",
    "CBX Germany was founded in 2026. Our team is based in Germany and works with creators across the country. Before CBX Germany, our founders ran their own marketing agencies.": "CBX Germany gibt es seit 2026. Unser Team sitzt in Deutschland und arbeitet mit Creatorn aus dem ganzen Land. Vorher haben unsere Gründer eigene Marketingagenturen geführt.",
    "We are building our first European case studies right now, and we say that openly. That is why the test is free and why our first partner brands work directly with the founders.": "Unsere ersten europäischen Case Studies entstehen gerade, und das sagen wir offen. Deshalb ist der Test kostenlos, und unsere ersten Partnermarken arbeiten direkt mit den Gründern.",
    "Why brands work with us": "Warum Marken mit uns arbeiten",
    "The test is free.": "Der Test ist kostenlos.",
    "Our work during the three weeks costs you nothing. You only pay the ad budget.": "Für unsere Arbeit in den drei Wochen zahlen Sie nichts, nur das Werbebudget.",
    "Built to scale.": "Auf Wachstum ausgelegt.",
    "Germany is the start. When the ads work there, we take them to more countries.": "Wir starten in Deutschland. Laufen die Anzeigen hier, nehmen wir weitere Länder dazu.",
    "One team instead of three.": "Ein Team statt drei.",
    "Strategy, creatives, creators and ads from one team. You don't need three agencies.": "Strategie, Creatives, Creator und Anzeigen kommen aus einer Hand. Drei Agenturen zu koordinieren fällt weg.",
    "Real faces.": "Echte Gesichter.",
    "Our creators have profiles with photos and videos on this website.": "Alle Creator stellen sich hier mit Fotos und Videos vor.",
    "Full transparency.": "Volle Transparenz.",
    "Every KPI in your own ad account and a performance report every week.": "Alle Zahlen liegen in Ihrem eigenen Werbekonto, dazu kommt jede Woche ein Report.",
    "What brands ask first<span class=\"dot\">.</span>": "Häufige Fragen<span class=\"dot\">.</span>",
    "Is the test really free?": "Ist der Test wirklich kostenlos?",
    "Yes. Our work during the three weeks is free. You only pay the ad budget directly to Meta or TikTok through your own ad account. Creator packages are booked separately.": "Ja. Unsere Arbeit in den drei Wochen kostet nichts. Sie zahlen nur das Werbebudget, direkt an Meta oder TikTok über Ihr eigenes Konto. Creator Pakete sind nicht enthalten und werden extra gebucht.",
    "Why is it free?": "Warum kostenlos?",
    "We are building our first European case studies. In return we ask for access to the results and the right to publish a case study, after your approval.": "Wir bauen gerade unsere ersten Case Studies in Europa auf. Im Gegenzug möchten wir die Ergebnisse sehen und daraus nach Ihrer Freigabe eine Case Study machen dürfen.",
    "Do you have case studies?": "Gibt es schon Case Studies?",
    "Not yet in Europe, and we say that openly. That is why the test is free and you see every number in your own account.": "In Europa noch nicht, das sagen wir ganz offen. Deshalb ist der Test kostenlos, und Sie sehen jede Zahl in Ihrem eigenen Konto.",
    "What happens after the test?": "Was passiert nach dem Test?",
    "We meet for a results call. If you want to continue, you get our early partner rate. There is no obligation.": "Wir besprechen die Ergebnisse in einem Termin. Wenn Sie weitermachen, gelten unsere Konditionen für erste Partner. Verpflichtet sind Sie zu nichts.",
    "Do we need new creator videos?": "Brauchen wir neue Videos von Creatorn?",
    "No. We can start with the photos and videos you already have. New videos from our creators are an optional package on top.": "Nein. Wir können mit Ihren vorhandenen Fotos und Videos starten. Neue Videos von unseren Creatorn gibt es auf Wunsch als Zusatzpaket.",
    "What comes after Germany?": "Was kommt nach Deutschland?",
    "Germany is the starting point. When your ads work there, we scale them to more European countries and grow your sales step by step.": "Deutschland ist der Anfang. Wenn Ihre Anzeigen hier laufen, gehen wir Schritt für Schritt in weitere europäische Länder.",
    "Who are the creators?": "Wer sind die Creator?",
    "German speaking creators from our own network. You can see their profiles on this website and you approve them before they film.": "Deutschsprachige Creator aus unserem eigenen Netzwerk. Ihre Profile finden Sie auf dieser Website, und jeder dreht erst nach Ihrer Freigabe.",
    "Who owns the ad account and the data?": "Wem gehören Werbekonto und Daten?",
    "You do. We only get the access we need for the work.": "Ihnen. Wir bekommen nur die Zugänge, die wir für die Arbeit brauchen.",
    "We already work with an agency.": "Wir haben schon eine Agentur.",
    "The test can run next to them, only for the German market, without touching what they do in your home market.": "Kein Problem. Der Test läuft nur für den deutschen Markt und berührt nicht, was Ihre Agentur im Heimatmarkt macht.",
    "Are you a distributor?": "Sind Sie ein Händler oder Distributor?",
    "No. We don't buy stock. We build demand and sales for your own shop in Germany.": "Nein. Wir kaufen keine Ware an, sondern sorgen für Nachfrage und Verkäufe in Ihrem eigenen Shop.",
    "Book a 20 minute call<span class=\"dot\">.</span>": "Lassen Sie uns 20 Minuten sprechen<span class=\"dot\">.</span>",
    "Tell us about your brand and your products. In a short intro call we look at your shop together and see if the 3 week test fits.": "Erzählen Sie uns von Ihrer Marke und Ihren Produkten. In einem kurzen Gespräch schauen wir uns gemeinsam Ihren Shop an und klären, ob der Testlauf passt.",
    "Email": "E-Mail",
    "What are you interested in?": "Wofür interessieren Sie sich?",
    "The free 3 week test": "Den kostenlosen Testlauf",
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
    "Privacy Policy": "Datenschutz"
  };

  var TITLES = {
    'CBX Germany · Meta and TikTok Ads for European brands in Germany': 'CBX Germany · Meta und TikTok Ads für europäische Marken in Deutschland'
  };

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

  var current = 'en';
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
    try { localStorage.setItem('cbx-lang-eu', current); } catch (e) {}
    document.documentElement.classList.remove('i18n-pending');
    document.dispatchEvent(new CustomEvent('cbx:lang', { detail: current }));
  }

  window.CBX_I18N = {
    get lang() { return current; },
    t: function (s) { return current === 'de' ? (lookup(norm(s)) || s) : s; },
    set: apply
  };

  toggles.forEach(function (b) {
    b.addEventListener('click', function () { apply(current === 'de' ? 'en' : 'de'); });
  });

  var saved = null;
  try { saved = localStorage.getItem('cbx-lang-eu'); } catch (e) {}
  if (saved === 'de') apply('de');
  else document.documentElement.classList.remove('i18n-pending');
})();
