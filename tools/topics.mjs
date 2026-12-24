/* Content of the search topic pages. Built by build-pages.mjs into /<slug>/index.html.
   Chinese versions with the same slugs: topics-zh.mjs. Change both files together.
   Rules: English, no hyphens or dashes, no prices, no invented results. */

export const faq = (items, tone = 'tone', title = 'Questions brands ask us') => `
  <section class="faq section scene scene--${tone}" id="faq" aria-labelledby="faq-title">
    <div class="wrap faq__grid">
      <h2 class="display" id="faq-title">${title}</h2>
      <div class="faq__list">
${items.map(([q, a]) => `        <details class="qa"><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
      </div>
    </div>
  </section>`;

export const steps = (title, lead, items) => `
  <section class="svc-sec section scene scene--base" id="services" aria-labelledby="services-title">
    <div class="wrap">
      <div class="sechead">
        <h2 class="display" id="services-title">${title}</h2>
        <p class="lead">${lead}</p>
      </div>
      <ol class="svc">
${items.map(([t, p]) => `        <li class="svc__card"><h3 class="svc__title">${t}</h3><p>${p}</p></li>`).join('\n')}
      </ol>
    </div>
  </section>`;

export const table = (id, tone, title, lead, head, rows, note = '') => `
  <section class="section scene scene--${tone}" id="${id}" aria-labelledby="${id}-title">
    <div class="wrap">
      <div class="sechead">
        <h2 class="display" id="${id}-title">${title}</h2>
        <p class="lead">${lead}</p>
      </div>
      <table class="ttable">
        <thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>
${rows.map(r => `          <tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-label="${head[i + 1]}">${c}</td>`).join('')}</tr>`).join('\n')}
        </tbody>
      </table>${note ? `\n      <p class="tnote">${note}</p>` : ''}
    </div>
  </section>`;

export const src = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

export const topics = [
  {
    slug: 'meta-ads-agency-germany',
    nav: 'Meta Ads in Germany',
    form: 'Performance marketing',
    title: 'Meta Ads agency for Germany · CBX Germany',
    description: 'We plan and manage Facebook and Instagram ads for consumer brands entering Germany. You keep the ad account and see cost per purchase and revenue every week.',
    service: 'Meta Ads management for Germany',
    h1: 'Meta Ads agency for brands entering Germany',
    lead: 'We plan, launch and manage your Facebook and Instagram ads in Germany. The ad account stays yours, and every week you see what each purchase cost.',
    media: '<img src="/images/web/sophia-poster-2.jpg" alt="Creator Sophie Hippe holds a face cream up to the camera" width="466" height="583" fetchpriority="high">',
    body: table('market', 'tone', 'What changes when you advertise in Germany',
      'An ad that sells at home often needs work before it sells here. We check these points before we spend your budget.',
      ['Area', 'What we look at', 'What we do'],
      [
        ['Language', 'Many brands run English ads in Germany or translate them word for word.', 'We write German copy for the ad and check that the product page says the same thing.'],
        ['Price', 'Shoppers compare. A lower price on a marketplace can take the sale you paid for.', 'We compare your price across shops before launch and choose the products with enough margin.'],
        ['Delivery', 'Shipping time, shipping cost and returns decide many purchases.', 'We make sure the answers are easy to find on the page behind the ad.'],
        ['Tracking', 'Visitors can decline tracking, so Meta does not see every purchase.', 'We compare Ads Manager with the orders in your shop and judge the campaign on both.'],
      ])
    + steps('How we run your Meta campaigns', 'You send us your product material. We produce the creatives and run the campaigns in your ad account.', [
        ['Set the targets', 'We calculate your break even ROAS from price, product cost, shipping and returns. This gives us the target CPA and the test budget.'],
        ['Produce the creatives', 'We turn your photos, videos and brand guidelines into finished ads with localized copy. If footage is missing, creators from our network can film it.'],
        ['Verify the tracking', 'We set up the Meta Pixel and the Conversions API and use test orders to check that each purchase is recorded once with the right value.'],
        ['Test and scale', 'We test angles, hooks and formats against the target CPA. Creatives that meet it receive more budget step by step. The others are replaced.'],
      ])
    + table('numbers', 'tone', 'The numbers in your weekly report',
      'Five numbers are enough to decide what happens next.',
      ['Number', 'What it tells you', 'What we decide with it'],
      [
        ['Spend', 'What you paid Meta in the period.', 'Whether an ad has had enough budget for a fair comparison.'],
        ['Click rate', 'How many people clicked after seeing the ad.', 'Whether the opening and the image need a new version.'],
        ['Cost per purchase', 'Spend divided by purchases.', 'Whether the ad stays on, based on your target cost.'],
        ['Revenue', 'The value of the orders from your ads.', 'Which products deserve more budget.'],
        ['Return on ad spend', 'Revenue divided by spend.', 'Whether the campaign earns money after product cost.'],
      ],
      'Example calculation: if 50 percent of your net price is left after product cost and shipping, you need a return on ad spend of 2 to break even. With 40 percent you need 2.5.')
    + faq([
        ['Can we start with our existing videos?', 'Yes. We review your material and edit it into ads for Germany, including copy and captions. If footage is missing, we can brief a creator from <a href="/creators.html">our network</a>. Creator production is quoted separately.'],
        ['Who pays for the ads?', 'You pay Meta directly through your own ad account. Our fee is separate and agreed in writing before launch.'],
        ['Do you guarantee a certain return?', 'No. Results depend on your product, price, shop and budget. We agree on a target cost per purchase and show you each week how close we are.'],
        ['What do we need before the first ad?', 'A working shop that ships to Germany, stock, access to your ad account and products that meet EU rules. Our <a href="/germany-market-entry/">Germany market entry guide</a> lists the details.'],
      ], 'base'),
  },
  {
    slug: 'germany-market-entry',
    nav: 'Germany market entry',
    form: 'Performance marketing',
    title: 'Germany market entry for consumer brands · CBX Germany',
    description: 'What a consumer brand needs before its first sale in Germany: EU rules, packaging registration, shop, ads and retail, in the order we recommend.',
    service: 'Germany market entry for consumer brands',
    h1: 'Germany market entry for consumer brands',
    lead: 'Here is what your brand needs before the first sale in Germany and the order we recommend. We run the ads and introduce partners for the rest.',
    media: '',
    body: steps('Sell online first, then talk to retailers', 'A listing puts your product on a shelf. It does not make people look for it. That is why we start with your online shop.', [
        ['Check the product', 'Clarify the EU rules for your product, the import and the price in Germany. Compare your price with similar products before you ship stock.'],
        ['Prepare the shop', 'German product pages, prices in euros, clear delivery times and a returns process. Then set up purchase tracking.'],
        ['Win the first customers', 'Run <a href="/meta-ads-agency-germany/">Meta Ads</a> with a fixed test budget. You learn which product sells, to whom and at what cost.'],
        ['Bring the results to retailers', 'Once sales, margins and stock support it, our retail partners can introduce your brand in Germany, Austria and Switzerland. Retailers decide what they list.'],
      ])
    + table('rules', 'tone', 'EU and German rules to check before you sell',
      'The main points for consumer products from outside the EU.',
      ['Topic', 'What it means', 'Who it affects'],
      [
        ['Product safety', `The General Product Safety Regulation requires a responsible person based in the EU. Online offers must show the contact details. See the ${src('https://eur-lex.europa.eu/eli/C/2025/6233/oj/eng', 'EU guidelines')}.`, 'Most consumer products from manufacturers outside the EU'],
        ['Packaging', `Register in the LUCID packaging register before you sell. Since 12 August 2026, companies without a branch in Germany that sell directly to end users there also need an ${src('https://www.verpackungsregister.org/en/ppwr/authorised-representative', 'authorised representative')}.`, 'Brands that ship packaged products to customers in Germany'],
        ['Cosmetics', `You need a responsible person in the EU, a safety report and a notification in the ${src('https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-product-notification-portal_en', 'EU cosmetics portal')} before the product goes on sale.`, 'Skincare, makeup, haircare and fragrance'],
        ['Electronics', 'Check CE marking and the registration of electrical devices and batteries.', 'Devices, beauty tools and products with a battery'],
        ['Customs and VAT', 'Clarify who imports the goods and where you register for VAT. Ask a tax adviser before the first shipment.', 'Brands that ship from outside the EU'],
      ],
      'This overview was checked in December 2026. It is not legal advice and does not cover every product. We can introduce specialist partners who review your case.')
    + table('roles', 'base', 'Who does what',
      'Your brand stays the seller and importer. This is how the work is shared.',
      ['Task', 'Who is responsible', 'What CBX Germany does'],
      [
        ['Ads on Facebook and Instagram', 'CBX Germany', 'Strategy, campaigns, tests and weekly reports'],
        ['Online shop', 'You', 'Adapts the shop and tracking for German buyers'],
        ['Creator videos', 'Creators from our network', 'Selection, brief and contact'],
        ['Compliance and registration', 'You, with a specialist', 'Introduces partners'],
        ['Storage and shipping', 'You, with a logistics partner', 'Introduces partners'],
        ['Retail', 'Our retail partners', 'Prepares the sales data and keeps the online ads running'],
      ])
    + faq([
        ['Do we need a German company to start?', 'Not always. It depends on how you import, where your stock is and what you sell. Clarify this with a tax adviser before the first shipment.'],
        ['Can you get us into stores right away?', 'That is not our approach. Retailers want to see that people already buy your product, so we build online sales first. We cannot guarantee a listing.'],
        ['Are you a distributor?', 'No. We do not buy and resell your products. You keep your shop, your accounts and your customer data.'],
        ['We are a brand from Asia. Is there a page for us?', 'Yes. Our <a href="/">main page</a> is written for Asian brands and is also available <a href="/zh/" hreflang="zh-CN" lang="zh-CN">in Chinese (中文)</a>.'],
        ['Why start with Germany?', 'If Germany is the right first market depends on your product. We compare demand, price and competition with you before you decide.'],
      ]),
  },
];
