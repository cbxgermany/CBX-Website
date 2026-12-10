/* CBX Germany · English / German switch for the Europe page (index.html).
   English lives in the HTML. Text blocks are matched by their exact HTML, like i18n.js on the Asia page.
   Runs before script.js so headlines are translated before they are split into animated words. */
(function () {
  'use strict';

  var DE = {
    // navigation and shared
    'Skip to content': 'Zum Inhalt springen',
    'Europe': 'Europa',
    'Asia': 'Asien',
    'UGC creators': 'UGC Creator',
    'Contact us': 'Kontakt',
    'What we do': 'Leistungen',
    'Meta and TikTok Ads': 'Meta und TikTok Ads',
    'Creatives': 'Creatives',
    'The 3 week test': 'Der 3 Wochen Test',
    'After the test': 'Nach dem Test',
    'FAQ': 'FAQ',
    'Contact': 'Kontakt',
    'Made for Germany': 'Gemacht für Deutschland',
    'Open menu': 'Menü öffnen',
    'Close menu': 'Menü schließen',
    'Main': 'Hauptmenü',
    'Footer': 'Fußzeile',
    'Close': 'Schließen',
    'CBX Germany, home': 'CBX Germany, Startseite',
    'CBX Germany, back to top': 'CBX Germany, nach oben',

    // hero
    'Performance marketing and growth for European brands': 'Performance Marketing und Growth für europäische Brands',
    'Meta and TikTok Ads that sell<span class="dot">.</span>': 'Meta und TikTok Ads, die verkaufen<span class="dot">.</span>',
    'Meta and TikTok Ads that sell.': 'Meta und TikTok Ads, die verkaufen.',
    'We run your Meta and TikTok Ads in Germany, from the first ad to scaling the ones that sell. Start with a free 3 week test and see the results.': 'Wir betreuen Ihre Meta und TikTok Ads in Deutschland, von der ersten Anzeige bis zur Skalierung der Ads, die verkaufen. Starten Sie mit einem kostenlosen 3 Wochen Test und sehen Sie die Ergebnisse.',
    'Book a 20 minute call': '20 Minuten Call buchen',
    'Watch the video': 'Video ansehen',
    'Play video': 'Video abspielen',
    'Play the video with sound': 'Video mit Ton abspielen',
    'CBX Germany video: Meta Ads and UGC for Germany, with sound': 'Video von CBX Germany: Meta Ads und UGC für Deutschland, mit Ton',
    'Meta Ads and UGC for Germany': 'Meta Ads und UGC für Deutschland',
    '0:14 · Sound on': '0:14 · Mit Ton',
    'Our core': 'Unser Kern',
    'Meta Ads': 'Meta Ads',
    'Full funnel campaigns on Facebook and Instagram: creative testing, Advantage+ and budget scaling by ROAS.': 'Full Funnel Kampagnen auf Facebook und Instagram: Creative Testing, Advantage+ und Budget Skalierung nach ROAS.',
    'TikTok Ads': 'TikTok Ads',
    'Spark Ads and native TikTok creatives, tested on hook rate, CTR and CPA.': 'Spark Ads und native TikTok Creatives, getestet auf Hook Rate, CTR und CPA.',
    'Bonus': 'Bonus',
    'Performance creatives from our own creator network, booked as a creator package.': 'Performance Creatives aus unserem eigenen Creator Netzwerk, buchbar als Creator Paket.',
    'You start with': 'Sie starten mit',
    'A free 3 week test': 'Einem kostenlosen 3 Wochen Test',
    'See what works in Germany. You pay the ad budget in your own ad account.': 'Sehen Sie, was in Deutschland funktioniert. Das Werbebudget zahlen Sie in Ihrem eigenen Werbekonto.',

    // services
    'What we do<span class="dot">.</span>': 'Was wir machen<span class="dot">.</span>',
    'Four services that work together, so that people who see your ads end up buying. One team plans, produces and steers all of it.': 'Vier Leistungen, die zusammenarbeiten, damit aus Menschen, die Ihre Ads sehen, Käufer werden. Ein Team plant, produziert und steuert alles.',
    'Meta and TikTok performance marketing': 'Meta und TikTok Performance Marketing',
    'We plan, run and scale your paid campaigns on Facebook, Instagram and TikTok. Budget follows the data: we test audiences and creatives, cut what doesn\'t sell and scale what brings customers at a profitable CPA and ROAS.': 'Wir planen, betreuen und skalieren Ihre Paid Kampagnen auf Facebook, Instagram und TikTok. Das Budget folgt den Daten: Wir testen Zielgruppen und Creatives, stoppen, was nicht verkauft, und skalieren, was Kunden zu einem profitablen CPA und ROAS bringt.',
    'Campaign structure': 'Kampagnenstruktur',
    'Advantage+ and Spark Ads': 'Advantage+ und Spark Ads',
    'Budget scaling': 'Budget Skalierung',
    'Weekly KPI report': 'Wöchentlicher KPI Report',
    'Creative strategy and production': 'Creative Strategie und Produktion',
    'Paid social is won or lost on the creative. We find the angles that make your buyers stop scrolling, write hooks and scripts and produce UGC, product and hybrid ads with creators from our own network.': 'Paid Social wird über das Creative gewonnen oder verloren. Wir finden die Angles, bei denen Ihre Käufer aufhören zu scrollen, schreiben Hooks und Skripte und produzieren UGC, Product und Hybrid Ads mit Creatorn aus unserem eigenen Netzwerk.',
    'Creative angles and hooks': 'Creative Angles und Hooks',
    'UGC from our creators': 'UGC von unseren Creatorn',
    'Product and hybrid ads': 'Product und Hybrid Ads',
    'Creative testing': 'Creative Testing',
    'Copywriting and conversion optimization': 'Copywriting und Conversion Optimierung',
    'A strong ad needs a page that converts. We write ad copy and product pages in native German, tell your brand story the way German buyers want to hear it and improve every step from click to checkout.': 'Eine starke Ad braucht eine Seite, die konvertiert. Wir schreiben Anzeigentexte und Produktseiten in muttersprachlichem Deutsch, erzählen Ihre Markengeschichte so, wie deutsche Käufer sie hören wollen, und verbessern jeden Schritt vom Klick bis zum Checkout.',
    'Native German copy': 'Muttersprachliche Texte',
    'Product page copy': 'Produktseiten Texte',
    'Landing page optimization': 'Landing Page Optimierung',
    'Conversion rate': 'Conversion Rate',
    'E-commerce and Shopify': 'E-Commerce und Shopify',
    'We check and improve your shop for the German market: clean tracking with pixel and Conversions API, a smooth checkout, trust elements and speed. Where it is needed, we build landing pages or a Shopify store.': 'Wir prüfen und verbessern Ihren Shop für den deutschen Markt: sauberes Tracking mit Pixel und Conversions API, ein reibungsloser Checkout, Vertrauenselemente und Ladezeit. Wo nötig, bauen wir Landing Pages oder einen Shopify Store.',
    'Pixel and Conversions API': 'Pixel und Conversions API',
    'Shopify setup': 'Shopify Setup',
    'Landing pages': 'Landing Pages',
    'Checkout and trust': 'Checkout und Vertrauen',

    // ads
    'Ads are our core work<span class="dot">.</span>': 'Ads sind unser Kerngeschäft<span class="dot">.</span>',
    'We build your full funnel on Meta and TikTok: campaign structure, creative testing, copywriting and scaling by ROAS. We work with your existing assets and add UGC from our creators when it helps.': 'Wir bauen Ihren Full Funnel auf Meta und TikTok: Kampagnenstruktur, Creative Testing, Copywriting und Skalierung nach ROAS. Wir arbeiten mit Ihren vorhandenen Assets und ergänzen UGC von unseren Creatorn, wenn es hilft.',
    'Create': 'Erstellen',
    'Creative strategy, angles, hooks and copywriting. We turn your assets into performance creatives for every placement.': 'Creative Strategie, Angles, Hooks und Copywriting. Wir machen aus Ihren Assets Performance Creatives für jedes Placement.',
    'Launch': 'Launch',
    'Clean campaign structure, pixel and Conversions API check, then live on your own Meta and TikTok ad accounts.': 'Saubere Kampagnenstruktur, Check von Pixel und Conversions API, dann live in Ihren eigenen Meta und TikTok Werbekonten.',
    'Analyse': 'Analyse',
    'We track CPM, CTR, CPC, add to cart rate, CPA and ROAS for every creative.': 'Wir tracken CPM, CTR, CPC, Add to Cart Rate, CPA und ROAS für jedes Creative.',
    'Scale': 'Skalieren',
    'We cut the losers, iterate on the winning hooks and scale budget on the creatives with the best ROAS.': 'Wir stoppen die Verlierer, entwickeln die erfolgreichen Hooks weiter und skalieren das Budget auf die Creatives mit dem besten ROAS.',
    'Every Monday you get a performance report with all KPIs.': 'Jeden Montag erhalten Sie einen Performance Report mit allen KPIs.',
    'Your brand in Germany': 'Ihre Brand in Deutschland',
    'Your brand': 'Ihre Brand',
    'Sponsored': 'Gesponsert',
    'Shop now': 'Jetzt kaufen',
    'Draft': 'Entwurf',
    'Live': 'Live',
    'Best ad': 'Beste Ad',
    'Paused': 'Pausiert',
    'New version': 'Neue Version',

    // creatives
    'Creatives made to sell<span class="dot">.</span>': 'Creatives, die verkaufen<span class="dot">.</span>',
    'Performance creatives, not just videos. We develop creative angles, hooks and scripts, produce UGC, product and hybrid ads and test them systematically on Meta and TikTok.': 'Performance Creatives statt einfach nur Videos. Wir entwickeln Creative Angles, Hooks und Skripte, produzieren UGC, Product und Hybrid Ads und testen sie systematisch auf Meta und TikTok.',
    'UGC ads': 'UGC Ads',
    'A creator talks to the camera, shows how the product is used and shares a personal experience.': 'Ein Creator spricht in die Kamera, zeigt die Anwendung und teilt eine persönliche Erfahrung.',
    '<b>Good for</b> trust and an honest product explanation.': '<b>Gut für</b> Vertrauen und eine ehrliche Produkterklärung.',
    'Product ads': 'Product Ads',
    'Strong product shots, text, animation and voiceover, without a creator.': 'Starke Produktaufnahmen, Text, Animation und Voiceover, ohne Creator.',
    '<b>Good for</b> product benefits, design and your brand world.': '<b>Gut für</b> Produktvorteile, Design und Ihre Markenwelt.',
    'Hybrid ads': 'Hybrid Ads',
    'Creator footage combined with product shots, text on screen and voiceover.': 'Creator Aufnahmen kombiniert mit Produktaufnahmen, Texteinblendungen und Voiceover.',
    '<b>Good for</b> a personal voice with a premium product look.': '<b>Gut für</b> persönliche Ansprache mit hochwertigem Produktlook.',

    // test
    'Three weeks of ads in Germany<span class="dot">.</span>': 'Drei Wochen Ads in Deutschland<span class="dot">.</span>',
    'A free test to see what performance ads can do for your brand in Germany. After three weeks you decide if we continue.': 'Ein kostenloser Test, der zeigt, was Performance Ads für Ihre Brand in Deutschland leisten. Nach drei Wochen entscheiden Sie, ob wir weitermachen.',
    'Before the start': 'Vor dem Start',
    'Prepare': 'Vorbereiten',
    'Hero product, German ad copy, tracking check and the first creatives. About one week.': 'Hero Produkt, deutsche Anzeigentexte, Tracking Check und die ersten Creatives. Etwa eine Woche.',
    'Week 1': 'Woche 1',
    'Campaigns go live with several creatives and hooks in parallel.': 'Die Kampagnen gehen mit mehreren Creatives und Hooks parallel live.',
    'Week 2': 'Woche 2',
    'Optimize': 'Optimieren',
    'We cut what doesn\'t perform and iterate on the winners.': 'Wir stoppen, was nicht performt, und entwickeln die Gewinner weiter.',
    'Week 3': 'Woche 3',
    'Results': 'Ergebnisse',
    'Budget on the best creatives and a results call with all KPIs.': 'Budget auf die besten Creatives und ein Ergebnis Call mit allen KPIs.',
    '<b>Ad budget:</b> paid by you directly to Meta or TikTok through your own ad account. We agree on the daily budget with you before the start.': '<b>Werbebudget:</b> zahlen Sie direkt an Meta oder TikTok über Ihr eigenes Werbekonto. Das Tagesbudget legen wir vor dem Start gemeinsam fest.',
    '<b>The 3 weeks start with the first day of ads,</b> not with the first call.': '<b>Die 3 Wochen starten mit dem ersten Tag der Ads,</b> nicht mit dem ersten Call.',
    '<b>If the numbers are weak,</b> you have lost nothing but a small ad budget, and you know much more about German buyers than before.': '<b>Wenn die Zahlen schwach sind,</b> haben Sie nur ein kleines Werbebudget eingesetzt und wissen viel mehr über deutsche Käufer als vorher.',

    // creators
    'Real faces from our network<span class="dot">.</span>': 'Echte Gesichter aus unserem Netzwerk<span class="dot">.</span>',
    'If you want new videos, German speaking creators film product demos, routines and reviews with your products, booked as a creator package. Every creator has a profile with photos and videos, and you approve them before they film.': 'Wenn Sie neue Videos möchten, drehen deutschsprachige Creator Produktdemos, Routinen und Reviews mit Ihren Produkten, buchbar als Creator Paket. Jeder Creator hat ein Profil mit Fotos und Videos, und Sie geben jeden frei, bevor gedreht wird.',
    'See all 12 creators': 'Alle 12 Creator ansehen',

    // after the test
    'You decide how we continue<span class="dot">.</span>': 'Sie entscheiden, wie es weitergeht<span class="dot">.</span>',
    'After three weeks you know what works in Germany. Then we plan the next steps together.': 'Nach drei Wochen wissen Sie, was in Deutschland funktioniert. Dann planen wir die nächsten Schritte gemeinsam.',
    'Results call': 'Ergebnis Call',
    'We go through the KPIs together: which creatives, hooks and angles performed, and what the results mean for Germany.': 'Wir gehen die KPIs gemeinsam durch: welche Creatives, Hooks und Angles performt haben und was die Ergebnisse für Deutschland bedeuten.',
    'Plan for the next months': 'Plan für die nächsten Monate',
    'Ad budget, which products come next, creator videos if you want them and the next countries after Germany.': 'Werbebudget, welche Produkte als Nächstes kommen, Creator Videos nach Wunsch und die nächsten Länder nach Deutschland.',
    'Early partner rate': 'Early Partner Konditionen',
    'If you want to continue, our first partner brands get a reduced monthly rate. We agree on it with you, based on your goals and scope.': 'Wenn Sie weitermachen möchten, erhalten unsere ersten Partner Brands eine reduzierte Monatsrate. Wir legen sie gemeinsam fest, passend zu Ihren Zielen und dem Umfang.',
    '<b>No obligation.</b> If you don\'t want to continue after the test, we part as friends and you keep all the data.': '<b>Keine Verpflichtung.</b> Wenn Sie nach dem Test nicht weitermachen möchten, trennen wir uns im Guten und Sie behalten alle Daten.',

    // fit
    'Strong at home, ready for Germany<span class="dot">.</span>': 'Stark im Heimatmarkt, bereit für Deutschland<span class="dot">.</span>',
    'European brands, for example from Portugal, Spain and Italy': 'Europäische Brands, zum Beispiel aus Portugal, Spanien und Italien',
    'Your own online store and real customer reviews': 'Ein eigener Onlineshop und echte Kundenbewertungen',
    'Not yet widely sold in Germany': 'In Deutschland noch nicht breit verkauft',
    'Based in the EU, so there are no customs and no importer': 'Sitz in der EU, also kein Zoll und kein Importeur',
    'Products that are easy to show on camera': 'Produkte, die sich gut vor der Kamera zeigen lassen',
    'Four things to start.': 'Vier Dinge zum Start.',
    '<b>Partner access</b> to your Meta Business Manager and TikTok Ads Manager': '<b>Partnerzugang</b> zu Ihrem Meta Business Manager und TikTok Ads Manager',
    '<b>Access to your online store,</b> so we can check conversion rate and real sales': '<b>Zugang zu Ihrem Onlineshop,</b> damit wir Conversion Rate und echte Verkäufe prüfen können',
    '<b>Your product assets,</b> photos and videos for the first creatives': '<b>Ihre Produkt Assets,</b> Fotos und Videos für die ersten Creatives',
    '<b>One contact person</b> who can decide quickly': '<b>Eine Ansprechperson,</b> die schnell entscheiden kann',
    'Your shop should ship to Germany with clear shipping costs. The legal responsibility for your products and the German label information stays with you.': 'Ihr Shop sollte nach Deutschland liefern, mit klaren Versandkosten. Die rechtliche Verantwortung für Ihre Produkte und die deutschen Kennzeichnungen bleibt bei Ihnen.',

    // about
    'A small team in Germany<span class="dot">.</span>': 'Ein kleines Team in Deutschland<span class="dot">.</span>',
    'Founded': 'Gegründet',
    'Based in': 'Sitz',
    'Germany': 'Deutschland',
    'Focus': 'Fokus',
    'Performance marketing and growth': 'Performance Marketing und Growth',
    'Start market': 'Startmarkt',
    'CBX Germany was founded in 2026. Our team is based in Germany and works with creators across the country. Before CBX Germany, our founders ran their own marketing agencies.': 'CBX Germany wurde 2026 gegründet. Unser Team sitzt in Deutschland und arbeitet mit Creatorn im ganzen Land. Vor CBX Germany haben unsere Gründer eigene Marketingagenturen geführt.',
    'We are building our first European case studies right now, and we say that openly. That is why the test is free and why our first partner brands work directly with the founders.': 'Wir bauen gerade unsere ersten europäischen Case Studies auf und sagen das offen. Deshalb ist der Test kostenlos und unsere ersten Partner Brands arbeiten direkt mit den Gründern.',
    'Why brands work with us': 'Warum Brands mit uns arbeiten',
    'The test is free.': 'Der Test ist kostenlos.',
    'Our work during the three weeks costs you nothing. You only pay the ad budget.': 'Unsere Arbeit in den drei Wochen kostet Sie nichts. Sie zahlen nur das Werbebudget.',
    'Built to scale.': 'Gebaut zum Skalieren.',
    'Germany is the start. When the ads work there, we take them to more countries.': 'Deutschland ist der Start. Wenn die Ads dort funktionieren, bringen wir sie in weitere Länder.',
    'One team instead of three.': 'Ein Team statt drei.',
    'Strategy, creatives, creators and ads from one team. You don\'t need three agencies.': 'Strategie, Creatives, Creator und Ads aus einem Team. Sie brauchen keine drei Agenturen.',
    'Real faces.': 'Echte Gesichter.',
    'Our creators have profiles with photos and videos on this website.': 'Unsere Creator haben Profile mit Fotos und Videos auf dieser Website.',
    'Full transparency.': 'Volle Transparenz.',
    'Every KPI in your own ad account and a performance report every week.': 'Jede KPI in Ihrem eigenen Werbekonto und jede Woche ein Performance Report.',

    // faq
    'What brands ask first<span class="dot">.</span>': 'Was Brands zuerst fragen<span class="dot">.</span>',
    'Is the test really free?': 'Ist der Test wirklich kostenlos?',
    'Yes. Our work during the three weeks is free. You only pay the ad budget directly to Meta or TikTok through your own ad account. Creator packages are booked separately.': 'Ja. Unsere Arbeit in den drei Wochen ist kostenlos. Sie zahlen nur das Werbebudget direkt an Meta oder TikTok über Ihr eigenes Werbekonto. Creator Pakete werden separat gebucht.',
    'Why is it free?': 'Warum ist er kostenlos?',
    'We are building our first European case studies. In return we ask for access to the results and the right to publish a case study, after your approval.': 'Wir bauen unsere ersten europäischen Case Studies auf. Im Gegenzug bitten wir um Einblick in die Ergebnisse und das Recht, nach Ihrer Freigabe eine Case Study zu veröffentlichen.',
    'Do you have case studies?': 'Haben Sie Case Studies?',
    'Not yet in Europe, and we say that openly. That is why the test is free and you see every number in your own account.': 'In Europa noch nicht, und das sagen wir offen. Deshalb ist der Test kostenlos und Sie sehen jede Zahl in Ihrem eigenen Konto.',
    'What happens after the test?': 'Was passiert nach dem Test?',
    'We meet for a results call. If you want to continue, you get our early partner rate. There is no obligation.': 'Wir treffen uns zu einem Ergebnis Call. Wenn Sie weitermachen möchten, erhalten Sie unsere Early Partner Konditionen. Es gibt keine Verpflichtung.',
    'Do we need new creator videos?': 'Brauchen wir neue Creator Videos?',
    'No. We can start with the photos and videos you already have. New videos from our creators are an optional package on top.': 'Nein. Wir können mit den Fotos und Videos starten, die Sie schon haben. Neue Videos von unseren Creatorn sind ein optionales Zusatzpaket.',
    'What comes after Germany?': 'Was kommt nach Deutschland?',
    'Germany is the starting point. When your ads work there, we scale them to more European countries and grow your sales step by step.': 'Deutschland ist der Startpunkt. Wenn Ihre Ads dort funktionieren, skalieren wir sie in weitere europäische Länder und steigern Ihre Verkäufe Schritt für Schritt.',
    'Who are the creators?': 'Wer sind die Creator?',
    'German speaking creators from our own network. You can see their profiles on this website and you approve them before they film.': 'Deutschsprachige Creator aus unserem eigenen Netzwerk. Ihre Profile sehen Sie auf dieser Website, und Sie geben jeden frei, bevor gedreht wird.',
    'Who owns the ad account and the data?': 'Wem gehören Werbekonto und Daten?',
    'You do. We only get the access we need for the work.': 'Ihnen. Wir bekommen nur die Zugänge, die wir für die Arbeit brauchen.',
    'We already work with an agency.': 'Wir arbeiten schon mit einer Agentur.',
    'The test can run next to them, only for the German market, without touching what they do in your home market.': 'Der Test kann parallel laufen, nur für den deutschen Markt, ohne die Arbeit in Ihrem Heimatmarkt zu berühren.',
    'Are you a distributor?': 'Sind Sie ein Distributor?',
    'No. We don\'t buy stock. We build demand and sales for your own shop in Germany.': 'Nein. Wir kaufen keine Ware ein. Wir bauen Nachfrage und Verkäufe für Ihren eigenen Shop in Deutschland auf.',

    // contact
    'Book a 20 minute call<span class="dot">.</span>': 'Buchen Sie einen 20 Minuten Call<span class="dot">.</span>',
    'Tell us about your brand and your products. In a short intro call we look at your shop together and see if the 3 week test fits.': 'Erzählen Sie uns von Ihrer Brand und Ihren Produkten. In einem kurzen Kennenlerncall schauen wir uns gemeinsam Ihren Shop an und prüfen, ob der 3 Wochen Test passt.',
    'Email': 'E-Mail',
    'What are you interested in?': 'Wofür interessieren Sie sich?',
    'The free 3 week test': 'Den kostenlosen 3 Wochen Test',
    'Not sure yet': 'Noch unsicher',
    'Your email': 'Ihre E-Mail',
    'About your brand': 'Über Ihre Brand',
    'you@brand.com': 'sie@brand.de',
    'Your brand, your products and where you sell today': 'Ihre Brand, Ihre Produkte und wo Sie heute verkaufen',
    'Send message': 'Nachricht senden',
    'We usually reply within one or two business days.': 'Wir antworten in der Regel innerhalb von ein bis zwei Werktagen.',
    'Sending…': 'Wird gesendet…',
    'Sent. We will get back to you soon.': 'Gesendet. Wir melden uns bald bei Ihnen.',
    'Something went wrong. Please try again or email info@cbxgermany.de.': 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie an info@cbxgermany.de.',
    'Enlarge the WhatsApp QR code': 'WhatsApp QR Code vergrößern',
    'Scan with your phone camera to chat with us': 'Mit der Handykamera scannen und mit uns chatten',
    'Legal Notice': 'Impressum',
    'Privacy Policy': 'Datenschutz'
  };

  var TITLES = {
    'CBX Germany · Meta and TikTok Ads for European brands in Germany': 'CBX Germany · Meta und TikTok Ads für europäische Brands in Deutschland'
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
