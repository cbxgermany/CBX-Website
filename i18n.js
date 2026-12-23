/* CBX Germany · English / Chinese switch.
   English lives in the HTML. Text blocks are matched by their exact HTML; patterns cover repeated strings.
   Runs before script.js so headlines are translated before they are split into animated words. */
(function () {
  'use strict';

  var ZH = {
    "We produce the creatives, run your Facebook and Instagram ads and scale what sells. Once sales are proven, we connect you with retail partners in Germany, Austria and Switzerland.": "我们制作广告素材，投放 Facebook 和 Instagram 广告，并扩大有销量的广告。销售得到验证后，我们为您对接德国、奥地利和瑞士的零售合作伙伴。",
    "We start with paid social and build sales in your online store. Those results are the basis for talks with retailers.": "我们先通过社交媒体广告提升您网店的销量，再以这些业绩为基础与零售商洽谈。",
    "We acquire customers for your online store through Facebook and Instagram ads.": "我们通过 Facebook 和 Instagram 广告，为您的网店获取客户。",
    "Small and mid sized Asian brands with proven sales in their home market, for example on Tmall, Douyin, Coupang, Olive Young or Rakuten.": "在本土市场已有销售业绩的亚洲中小品牌，例如在天猫、抖音、Coupang、Olive Young 或乐天销售的品牌。",
    "Strategy, creative production, tracking, media buying and weekly reporting.": "策略、素材制作、数据追踪、广告投放和每周报告。",
    "A setup fee and a share of attributable online sales. You pay ad spend directly to Meta.": "一次性启动费，加上可归因线上销售额的分成。广告费由您直接支付给 Meta。",
    "We scale the campaigns that meet the target and assess whether your brand is ready for retail.": "我们扩大达到目标的广告投放，并评估您的品牌是否适合进入零售渠道。",
    "Brands with proven online sales, sufficient stock and margins that support wholesale pricing.": "线上销售已得到验证、库存充足、利润空间能够支持批发价的品牌。",
    "Market assessment, positioning and pricing, buyer introductions, support in negotiations, staff training and in store events.": "市场评估、定位与定价、引荐采购负责人、协助谈判、店员培训和店内活动。",
    "Your brand is presented by someone buyers already know. The listing decision stays with the retailer.": "由采购负责人熟悉的人介绍您的品牌。是否上架由零售商决定。",
    "How we run your campaigns": "我们如何运作您的广告",
    "You send us your product material. We produce the creatives, run the campaigns and report the results every week. Your store and ad account stay in your name.": "您把产品素材发给我们，我们制作广告素材、投放广告，并每周汇报结果。网店和广告账户始终归您所有。",
    "Strategy and targets": "目标与策略",
    "We calculate your break even ROAS from price, product cost, shipping and returns. This sets the target CPA, the test budget and the products we advertise first.": "我们根据售价、产品成本、运费和退货率计算盈亏平衡 ROAS，由此确定目标 CPA、测试预算和首推产品。",
    "Creative production": "素材制作",
    "You send us product photos, videos and brand guidelines. We develop the angles, write hooks and localized copy and edit the finished ads. If footage is missing, creators from our network can film it.": "您提供产品图片、视频和品牌规范。我们策划创意角度，撰写 Hook 和本地化文案，并剪辑成片。如果缺少素材，可由我们达人网络中的创作者拍摄。",
    "Tracking and setup": "追踪与搭建",
    "We set up the Meta Pixel and the Conversions API, verify purchase events with test orders and build the campaign structure in your ad account.": "我们配置 Meta Pixel 和 Conversions API，通过测试订单验证购买事件，并在您的广告账户中搭建广告结构。",
    "Creative testing": "素材测试",
    "We test angles, hooks and formats with enough budget per creative to compare them fairly. The results define the brief for the next round.": "我们测试不同的创意角度、Hook 和形式，并为每条素材分配足够预算，确保公平比较。测试结果决定下一轮素材的制作方向。",
    "Scaling and reporting": "放量与报告",
    "Creatives that meet the target CPA receive more budget step by step. The others are replaced. Your weekly report covers spend, revenue, CPA and ROAS.": "达到目标 CPA 的素材逐步增加预算，其余素材会被替换。每周报告包含支出、销售额、CPA 和 ROAS。",
    "How we operate": "我们的运作方式",
    "One product, several creatives, one target CPA. The example shows the process from the first creative to the scaled campaign.": "一款产品，多条素材，一个目标 CPA。示例展示从首条素材到放大投放的完整流程。",
    "We produce several creatives per product, each with a different angle, hook or format.": "我们为每款产品制作多条素材，分别采用不同的创意角度、Hook 或形式。",
    "The creatives go live in a test campaign once purchase tracking is verified.": "购买追踪验证完成后，素材在测试广告系列中上线。",
    "We compare CTR, CPA and ROAS per creative and check where viewers stop watching.": "我们比较每条素材的 CTR、CPA 和 ROAS，并分析观众在哪里停止观看。",
    "The strongest creative receives more budget. Weak creatives are paused and replaced with new versions.": "表现最好的素材获得更多预算，表现较差的素材暂停并由新版本替换。",
    "Your weekly report documents every change and the reason for it.": "每周报告会记录每一次调整及其原因。",
    "Send us your photos, videos and brand guidelines. We turn them into finished ads for Facebook and Instagram. New shoots with creators are quoted separately.": "请把图片、视频和品牌规范发给我们，我们将其制作成可直接投放的 Facebook 和 Instagram 广告。如需达人重新拍摄，费用另行报价。",
    "A creator presents the product on camera, demonstrates how it works and shares a personal experience.": "达人出镜介绍产品，演示使用方法并分享个人体验。",
    "Your product footage, edited with motion design, on screen text and voiceover.": "使用您的产品素材，配合动态设计、屏幕文字和旁白进行剪辑。",
    "Creator footage edited together with product shots, on screen text and voiceover.": "将达人视频与产品画面、屏幕文字和旁白剪辑在一起。",
    "Retailers want evidence of demand, and your online sales provide it. Our retail partners have contacts at premium department stores, pharmacies and specialist retailers and can introduce your brand.": "零售商希望看到需求的证明，而您的线上销售正好可以提供。我们的多家零售合作伙伴拥有高端百货、药房和专业零售商的人脉，可以引荐您的品牌。",
    "Build online sales": "建立线上销售",
    "Performance marketing shows which products sell, who buys them and what it costs to acquire a customer.": "效果营销可以显示哪些产品有销量、谁在购买，以及获取一位客户的成本。",
    "Assess retail readiness": "评估零售条件",
    "Our retail partners review product, pricing, margins and positioning for Germany, Austria and Switzerland.": "零售合作伙伴针对德国、奥地利和瑞士市场，评估产品、定价、利润和定位。",
    "Approach the buyers": "接洽采购负责人",
    "Our partners present your brand to suitable buyers and support you in negotiating terms.": "合作伙伴向合适的采购负责人介绍您的品牌，并协助您谈判合作条件。",
    "Launch in store": "门店上市",
    "Staff training, sampling and in store events support sales on the shelf. The online campaigns continue.": "店员培训、试用装派发和店内活动推动门店销售，线上广告继续投放。",
    "We handle the marketing ourselves and coordinate specialist partners for retail, logistics and compliance. You have one point of contact.": "营销由我们团队负责，零售、物流和合规由我们协调专业伙伴完成。您只需对接一个团队。",
    "Strategy, creatives, media buying and reporting for Facebook and Instagram.": "Facebook 和 Instagram 广告的策略、素材、投放和报告。",
    "European creators film your product for your ads.": "欧洲达人为您的广告拍摄产品内容。",
    "A store or landing page for European customers, including purchase tracking.": "面向欧洲客户的网店或落地页，包含购买追踪。",
    "We usually start with ads. A listing puts your product on the shelf but does not create demand. If your brand already sells well in Europe, we can involve our retail partners earlier.": "通常先从广告开始。上架能让产品进入货架，但不会带来需求。如果您的品牌在欧洲已有良好销量，我们可以更早引入零售合作伙伴。",
    "In the first call we review your product, margins, store and target market. You then receive a proposal with strategy, scope and budget. After your approval we collect your material, set up tracking and produce the first creatives.": "第一次沟通时，我们了解您的产品、利润、网店和目标市场。随后您会收到包含策略、服务范围和预算的方案。确认后，我们收集素材、设置追踪并制作首批广告素材。",
    "What material do you need from us?": "您需要我们提供哪些素材？",
    "Product photos, existing videos and your brand guidelines. We take care of concept, copy, editing and the right formats. If you have no usable footage, you can send samples and a creator from our network films the content. This is quoted separately.": "产品图片、现有视频和品牌规范。创意、文案、剪辑和格式由我们负责。如果没有可用素材，您可以寄送样品，由我们达人网络中的创作者拍摄，费用另行报价。",
    "Performance marketing for Asian brands in Europe": "面向亚洲品牌的欧洲效果营销",
    "Meta Ads that sell.": "真正带来销量的 Meta 广告。",
    "How we work": "我们如何工作",
    "Play with sound": "有声播放",
    "0:15 · English": "0:15 · 英文",
    "Pause": "暂停",
    "CBX Germany in 15 seconds": "15 秒了解 CBX Germany",
    "Germany market entry": "进入德国市场",
    "Creative": "广告素材",
    "Creatives made to sell<span class=\"dot\">.</span>": "为销售而做的广告素材<span class=\"dot\">。</span>",
    "UGC ads": "UGC 广告",
    "<b>Good for</b> trust and an honest product explanation.": "<b>适合</b>建立信任，真实讲解产品。",
    "Product ads": "产品广告",
    "<b>Good for</b> product benefits, design and your brand world.": "<b>适合</b>展示产品优势、设计和品牌形象。",
    "Hybrid ads": "混合广告",
    "<b>Good for</b> a personal voice with a premium product look.": "<b>适合</b>既有个人表达，又有高级产品质感的广告。",
    "Explore our creator network": "查看我们的达人网络",
    "Who is behind CBX Germany?": "CBX Germany 的团队是谁？",
    "We are a performance marketing team based in Germany. Our founders previously ran their own marketing agencies. We work with local creators and specialist partners when a campaign needs them.": "我们是位于德国的效果营销团队。创始人此前经营过自己的营销代理公司。项目需要时，我们与当地达人和专业伙伴合作。",
    "How do we get started?": "如何开始合作？",
    "Creatives": "广告素材",
    "What we do": "我们的服务",
    "See what we do": "了解我们的服务",
    "We run Meta ads for Asian brands and win customers for your online store. Once your product sells, we connect you with retail partners in Germany, Austria and Switzerland.": "我们为亚洲品牌投放 Meta 广告，为您的网店带来客户。产品有了销量后，我们为您对接德国、奥地利和瑞士的零售合作伙伴。",
    "Our core work": "我们的核心业务",
    "The next step": "下一步",
    "Performance marketing": "效果营销",
    "Retail connection": "零售对接",
    "Market check": "市场评估",
    "Buyer contacts": "采购人脉",
    "Store launch": "门店上市",
    "Events": "活动",
    "Performance marketing first. Retail next<span class=\"dot\">.</span>": "先做效果营销，再进入零售<span class=\"dot\">。</span>",
    "We connect you with our retail partners in Germany, Austria and Switzerland.": "我们为您对接德国、奥地利和瑞士的多家零售合作伙伴。",
    "See how retail works": "了解零售对接流程",
    "Introductions to buyers at department stores, pharmacies and specialist retailers.": "引荐百货、药房和专业零售商的采购负责人。",
    "Do we start with ads or with retail?": "先做广告还是先进入零售？",
    "Tell us about your brand<span class=\"dot\">.</span>": "请介绍您的品牌<span class=\"dot\">。</span>",
    "Tell us what you sell and where. In the first call we look at your products, your store and your goals for Europe.": "请告诉我们您销售什么、在哪里销售。第一次沟通时，我们会一起了解您的产品、网店和欧洲目标。",
    "What are you interested in?": "您对哪项服务感兴趣？",
    "We run Meta ads for Asian brands entering Europe. We track sales in your store and shift budget to the ads that win customers. Once demand is proven, we can introduce retail partners.": "我们帮助进入欧洲的亚洲品牌投放 Meta 广告。我们跟踪店铺销售额，将预算投向能带来客户的广告。市场需求得到验证后，我们可以引荐零售合作伙伴。",
    "Retail": "线下零售",
    "Fulfillment": "订单履约",
    "Performance marketing is our core work. We build your full funnel on Facebook and Instagram: creative strategy, localized copywriting, creative testing and scaling by ROAS, with European creators in front of the camera.": "效果营销是我们的核心业务。我们在 Facebook 和 Instagram 上为您搭建完整的营销漏斗：创意策略、本地化文案、创意测试，并按 ROAS 扩大投放，由欧洲达人出镜。",
    "Clean campaign structure with pixel and Conversions API, live on Facebook and Instagram.": "清晰的广告系列结构，配置 Pixel 和 Conversions API，在 Facebook 和 Instagram 上线。",
    "We introduce you to retail partners in Europe, along with warehouse, fulfillment and compliance partners.": "我们为您引荐欧洲的零售合作伙伴，以及仓储、履约和合规伙伴。",
    "We prepare your sales data, introduce your brand to our retail partner for Germany, Austria and Switzerland and coordinate the other partners you need.": "我们整理您的销售数据，将您的品牌引荐给负责德国、奥地利和瑞士市场的零售合作伙伴，并协调您所需的其他伙伴。",
    "One team in Germany coordinates the partners for you. Retailers decide which products they list.": "由一个德国团队为您协调各方伙伴。上架哪些产品由零售商决定。",
    "Agreed separately, depending on the scope.": "根据服务范围另行约定。",
    "Retail partners": "零售合作伙伴",
    "Introductions to retailers once your online sales support it.": "当线上销售达到要求后，我们为您引荐零售商。",
    "German warehouse and fulfillment partners for your European orders.": "德国仓储与履约伙伴，处理您的欧洲订单。",
    "For every brand, small or large, we use our network of creators, retail contacts and service partners. Our team is based in Germany and works with creators and service partners across Europe. Before CBX Germany, our founders ran agencies in a niche close to influencer marketing.": "无论品牌大小，我们都借助自己的达人、零售联系人和服务伙伴网络。我们的团队位于德国，与欧洲各地的达人和服务伙伴合作。创立 CBX Germany 之前，我们的创始人曾在与网红营销相近的领域经营代理公司。",
    "We know partners for retail, warehouse, fulfillment and compliance and introduce brands that fit.": "我们拥有零售、仓储、履约和合规方面的合作伙伴，并引荐合适的品牌。",
    "Landing pages, ads and creator content come from our team.": "落地页、广告和达人内容均由我们的团队完成。",
    "Yes. Once your online sales, stock and margins support it, we introduce you to our retail partners.": "可以。当您的线上销售、库存和利润达到要求后，我们会为您引荐零售合作伙伴。",
    "Europe market entry and Meta Ads for Asian brands · CBX Germany": "亚洲品牌进入欧洲市场与 Meta 广告投放 · CBX Germany",
    "Performance marketing for Asian brands in Europe<span class=\"dot\">.</span>": "亚洲品牌的欧洲效果营销<span class=\"dot\">。</span>",
    "Strategy": "策略",
    "We set up tracking, run campaigns and report on purchases, revenue and cost per purchase.": "我们设置追踪系统、投放广告，并报告购买量、销售额及每次购买成本。",
    "Sales reporting.": "销售报告。",
    "See what you spend, how many customers buy and which ads generate revenue.": "您可以了解广告支出、购买人数和带来销售额的广告。",
    "How do you charge for campaigns?": "广告服务如何收费？",
    "We agree on a setup fee and a share of attributable online sales in writing before launch. Ad spend, creator production and retail services are separate.": "投放前，我们会书面约定启动费和可归因的线上销售分成。广告预算、达人内容制作和零售服务另计。",
    "When can we approach retailers?": "何时可以洽谈线下零售？",
    "Once your shop has proven sales and your stock, margins and fulfillment support retail, we can introduce partners. Retailers decide on listings and orders.": "当网店已有实际销售业绩，库存、利润和履约能力满足零售要求后，我们可以引荐合作伙伴。是否上架和下单由零售商决定。",
    "Build demand online. Then enter retail.": "先建立线上需求，再进入线下零售。",
    "A retailer wants to know who already buys your product. Your online sales give you evidence to bring to that conversation.": "零售商想知道谁已经在购买您的产品。网店销售数据能为洽谈提供依据。",
    "Prepare the shop": "准备好网店",
    "We adapt your store and tracking for local buyers. Specialist partners can help with compliance and fulfillment.": "我们根据当地市场调整网店和数据追踪。专业合作伙伴可以协助合规和履约。",
    "Prove demand": "验证需求",
    "We use paid campaigns to find out which products people buy and what it costs to acquire a customer.": "我们通过广告了解消费者会购买哪些产品，以及获得一位客户的成本。",
    "Approach retailers": "接洽零售商",
    "When sales, margins and stock support retail, our partner can introduce your brand to retailers in Germany, Austria and Switzerland. Online campaigns continue.": "当销量、利润和库存符合零售条件时，合作伙伴可以引荐德国、奥地利和瑞士的零售商。线上广告将继续投放。",
    // navigation and shared
    'Skip to content': '跳到正文',
    'How we help': '我们的服务',
    'Contact': '联系我们',
    'Our UGC Creators': '我们的UGC达人',
    'Our UGC Creators <span class="label" aria-hidden="true">→</span>': '我们的UGC达人 <span class="label" aria-hidden="true">→</span>',
    'Our UGC Creators <span class="arrow" aria-hidden="true">→</span>': '我们的UGC达人 <span class="arrow" aria-hidden="true">→</span>',
    'How it works': '合作流程',
    'CN → DE / EU': '中国 → 德国 / 欧洲',
    'Ready to brief a creator?': '准备好对接达人了吗？',
    'Let\'s talk<span class="dot">.</span>': '我们聊聊<span class="dot">。</span>',
    'Scan with WeChat to add us': '用微信扫码添加我们',
    'China': '中国',
    'Asia': '亚洲',
    'Asia → DE / EU': '亚洲 → 德国 / 欧洲',
    '<span class="voy__from-sub">China, Korea, Japan</span>Asia': '<span class="voy__from-sub">中国、韩国、日本</span>亚洲',
    'Europe': '欧洲',
    'CN': '中国',
    'EU': '欧洲',
    'DE / EU': '德国 / 欧洲',
    'Legal Notice': '法律声明',
    'Privacy Policy': '隐私政策',

    // asia: ads with KPIs (2026-12-08)
    'Creative angles, hooks and localized copy. We brief the creators and produce performance creatives.': '创意角度、Hook 和本地化文案。我们向达人下达 brief，并制作效果类创意素材。',
    'We track CPM, CTR, CPC, CPA and ROAS for every creative.': '我们追踪每条素材的 CPM、CTR、CPC、CPA 和 ROAS。',
    'We cut the losers, iterate on the winners and scale budget by ROAS.': '关停表现差的素材，迭代优胜素材，并按 ROAS 扩大预算。',
    'Scale': '放量',
    'CTR': 'CTR',
    'ROAS': 'ROAS',

    // mobile region switch (2026-12-09)
    'For Europe': '欧洲版',

    // asia: compare (2026-12-08)
    "Ad copy written for Europe": "为欧洲市场撰写的广告文案",
    "One partner instead of several offers<span class=\"dot\">.</span>": "一个合作伙伴，胜过多份报价<span class=\"dot\">。</span>",
    "Usually one agency runs your ads and another makes the videos. CBX Germany builds and runs your whole European performance marketing, with one point of contact.": "通常一家机构负责投放广告，另一家负责制作视频。CBX Germany 则为您搭建并运营完整的欧洲效果营销，只需一个对接人。",
    "Shopify store, marketplaces and local partners": "Shopify 店铺、电商平台和本地合作伙伴",
    'Why CBX Germany': '为什么选择 CBX Germany',
    'One partner instead of four offers<span class="dot">.</span>': '一个合作伙伴，胜过四份报价<span class="dot">。</span>',
    'A brand from Korea asks four agencies for help with Europe. Agency A runs Meta Ads. Agency B produces UGC videos. Agency C connects influencers. CBX Germany builds and runs the whole European performance marketing, from ad strategy and creatives to new customers and scale.': '一个韩国品牌为进入欧洲向四家机构咨询。A 机构投放 Meta 广告，B 机构制作 UGC 视频，C 机构对接网红。CBX Germany 则为您搭建并运营完整的欧洲效果营销：从广告策略、创意素材到获取新客户和规模化增长。',
    'Service': '服务',
    'Ad agency': '广告代理',
    'UGC agency': 'UGC 机构',
    'Creator agency': '达人机构',
    'CBX Germany': 'CBX Germany',
    'Yes': '有',
    'No': '无',
    'Ad messages and copy written for Europe': '为欧洲市场撰写的广告信息和文案',
    'Performance creatives with European creators': '与欧洲达人合作的效果类创意素材',
    'Shopify store and tracking': 'Shopify 店铺与数据追踪',
    'Local partners for compliance, fulfillment and logistics': '合规、履约和物流的本地合作伙伴',
    'One point of contact for Europe': '欧洲业务的唯一对接人',
    '<b>The difference:</b> CBX Germany combines what you would otherwise buy from several providers. Your brand talks to one team in Germany.': '<b>区别在于：</b>CBX Germany 整合了您原本需要向多家服务商分别购买的服务。您的品牌只需对接德国的一个团队。',
    'CBX Germany is the performance marketing and growth partner for Asian brands entering Europe, from China, Korea, Japan and beyond. Ads, creatives, store, marketplaces and local partners, all with one point of contact.': 'CBX Germany 是亚洲品牌进入欧洲的效果营销与增长合作伙伴，服务来自中国、韩国、日本等地的品牌。广告、创意素材、店铺、电商平台和本地合作伙伴，全部由一个对接人负责。',

    // home: film and shared strings
    'Watch the videos': '观看视频',
    'Select your option': '选择您的方式',
    'See how we take your brand to Europe<span class="dot">.</span>': '看看我们如何把您的品牌带到欧洲<span class="dot">。</span>',
    'Play video': '播放视频',
    'Play the video with sound': '有声播放视频',
    'CBX Germany video for the selected option, with sound': 'CBX Germany 所选方式的介绍视频（有声）',
    '0:17 · Sound on': '0:17 · 有声播放',
    'UGC creators': 'UGC达人',
    'Start': '开始',
    'Launch': '上线',
    '12 on the roster': '达人库共12位',

    // home V4: market entry partner (Chinese copy follows the CN version of the brand SOP)
    'Two options': '两种方式',
    'Compliance': '合规',
    'FAQ': '常见问题',
    'Contact us': '联系我们',
    'Asia to Europe': '从亚洲到欧洲',
    'CBX Germany, back to top': 'CBX Germany，返回顶部',
    'Email': '邮箱',
    'WeChat': '微信',
    'Enlarge the WhatsApp QR code': '放大 WhatsApp 二维码',
    'Scan with your phone camera to chat with us': '用手机相机扫码，与我们聊天',

    // home V4: hero and route map
    'Your market entry partner for Europe<span class="dot">.</span>': '您在欧洲的市场准入合作伙伴<span class="dot">。</span>',
    'Ads': '广告',
    'Creators': '创作者',
    'Online store': '网店',
    'Warehouse': '仓储',

    // home V4: two options
    'Where does your brand stand today<span class="dot">?</span>': '您的品牌今天处在哪个阶段<span class="dot">？</span>',
    'For smaller brands': '适合中小品牌',
    'For larger brands': '适合较大品牌',
    'We test whether there is demand in Europe, then build your brand with ads, creators and a store.': '我们先测试您的产品在欧洲是否有市场需求，再通过广告、创作者和店铺打造您的品牌。',
    'For': '适合',
    'We do': '我们做',
    'Cost': '费用',
    'After': '之后',
    'Benefit': '优势',
    'Larger Asian brands with strong sales in their home market, ready to invest in Europe now, with products at fair prices.': '在本土市场销售强劲、准备好现在投入欧洲市场、产品价格合理的亚洲较大品牌。',
    'See the full package': '查看全套服务',

    // home V4: option 1, build and grow
    'Optimize': '优化',
    'Performance marketing <span class="pill">Our core work</span>': '效果营销 <span class="pill">我们的核心工作</span>',
    'Our European creators<span class="dot">.</span>': '我们的欧洲创作者<span class="dot">。</span>',
    'Every creator has a profile with photos and videos. You choose, we coordinate.': '每位创作者都有包含照片和视频的个人页面。您来挑选，我们来协调。',
    'See all 12 creators': '查看全部12位创作者',

    // home V4: option 2, connect and access
    'A direct connection to the partners we work with, not the standard sign up.': '直接对接我们的合作伙伴，而不是标准入驻。',
    'Your own dedicated agent': '您的专属对接人',
    'One person who takes care of your brand on the platform, from onboarding to growth.': '从入驻到增长，在平台上专门负责您品牌的人。',
    'A direct line to the Head of Europe': '直通欧洲负责人',
    'Access to the people who decide, which a brand on its own rarely gets.': '对接做决定的人，这是品牌自己很难获得的。',
    'An exclusive contract': '独家合同',
    'Better terms and closer support than a standard seller contract.': '比标准卖家合同更好的条款和更紧密的支持。',
    'Warehouse and fulfillment in Germany': '德国仓储与履约',
    'The German warehouse the platforms expect, through our fulfillment partners.': '通过我们的履约伙伴提供平台所需的德国仓库。',
    'Compliance partners': '合规伙伴',
    'EU rules on product, packaging and cosmetics.': '产品、包装和化妆品的欧盟规定。',
    'Check': '评估',
    'Agreement': '协议',
    'We sign a cooperation agreement with you before any introduction.': '在任何引荐之前，我们与您签订合作协议。',
    'Connection': '对接',
    'Grow further': '继续增长',
    'Introduction fee': '引荐费',
    'On request': '面议',
    'One time, depending on the scope. Agreed in the cooperation agreement.': '一次性，视范围而定。在合作协议中约定。',
    'Included': '包含内容',
    'Dedicated agent and direct line to the Head of Europe': '专属对接人及直通欧洲负责人',
    'Exclusive contract conditions': '独家合同条件',
    'Warehouse, fulfillment and compliance partners': '仓储、履约和合规伙伴',
    'Coordination of the launch': '协调上线流程',
    'Platform listings and approvals are decided by the platforms. CBX Germany makes the connection and supports the process, but cannot guarantee an approval. Partners are contracted and paid directly by you.': '平台上架和审核由平台决定。CBX Germany 负责对接并协助流程，但无法保证审核通过。合作伙伴由您直接签约并付费。',

    // home V4: network
    'Your brand': '您的品牌',
    'Seller and importer. Your store and ad accounts belong to you.': '卖家和进口商。店铺和广告账户归您所有。',
    'Warehouse and fulfillment': '仓储与履约',
    'Specialised European partners for packaging, product rules and cosmetics.': '负责包装、产品规定和化妆品的专业欧洲伙伴。',
    'You contract and pay the partners directly. CBX Germany introduces them and coordinates, without taking on operational responsibility.': '您直接与合作伙伴签约并付费。CBX Germany 负责引荐和协调，不承担运营责任。',

    // home V4: EU compliance

    // home V4: who pays for what

    // home V4: about
    'A team on the ground in Europe<span class="dot">.</span>': '一支扎根欧洲的团队<span class="dot">。</span>',
    'Founded': '成立',
    'Based in': '所在地',
    'Team': '团队',
    'Founders, creators and partners': '创始人、创作者和合作伙伴',
    'Market': '市场',
    'All of Europe': '全欧洲',
    'CBX Germany is a European growth and market access partner for Asian brands. We do the work ourselves instead of only giving advice: we build landing pages and stores, create ads and work with European creators.': 'CBX Germany 是为亚洲品牌服务的欧洲增长与市场准入合作伙伴。我们亲自执行，而不只是提供建议：我们搭建落地页和店铺、制作广告并与欧洲创作者合作。',
    'Why brands work with us': '品牌为什么选择我们',
    'We have the contacts.': '我们有人脉。',
    'We do the work.': '我们亲自执行。',
    'We follow the market.': '我们紧跟市场。',
    'We pick the categories where demand in Europe is growing right now, currently beauty, skincare and fragrance.': '我们选择欧洲需求正在增长的品类，目前是美妆、护肤和香水。',
    'We bring the faces.': '我们提供面孔。',
    'Our own pool of European creators makes your content.': '我们自己的欧洲创作者库为您制作内容。',

    // home V4: FAQ
    'What brands ask first<span class="dot">.</span>': '品牌方最先问的问题<span class="dot">。</span>',
    'Do you only work with Chinese brands?': '你们只和中国品牌合作吗？',
    'No. We work with brands from across Asia, for example from China, South Korea and Japan. What matters is a good product and the will to grow in Europe.': '不是。我们与来自亚洲各地的品牌合作，例如中国、韩国和日本。关键是产品好，并且有在欧洲发展的意愿。',
    // home: Europe (for European brands)
    'For European brands': '面向欧洲品牌',
    'Win customers in Germany<span class="dot">.</span>': '在德国赢得客户<span class="dot">。</span>',
    'We help beauty brands from across Europe grow in Germany with Meta Ads and real creator content. One team for both, so your ads always have fresh videos.': '我们帮助来自欧洲各地的美妆品牌，通过 Meta 广告和真实的达人内容在德国发展。一个团队同时负责两者，让您的广告始终有新鲜的视频。',
    'Meta Ads': 'Meta 广告',
    'We create the ad concepts, hooks and edits, set up your campaigns, test and optimize them, and send you a short report every week. Everything runs on your own ad account.': '我们制作广告创意、开头钩子和剪辑，搭建您的广告系列，进行测试和优化，并每周给您发送一份简短报告。一切都在您自己的广告账户中运行。',
    'German speaking creators from our own network film product demos, routines and reviews with your products. You approve every creator before they film.': '来自我们自有网络、会说德语的达人，用您的产品拍摄产品演示、使用流程和测评视频。每位达人拍摄前都需经过您的确认。',
    'EU to EU, no customs and no importer': '欧盟内部销售，无需清关，也无需进口商',
    'Your accounts and your data': '账户和数据都归您所有',
    'No markup on ad budget': '广告预算不加价',
    'Book a 20 minute call': '预约20分钟通话',
    'We go through the results with you. If there is demand, we propose next steps and agree scope and price individually. There is no obligation.': '我们和您一起分析结果。如果市场需求良好，我们会提出下一步，范围和价格单独约定。没有任何义务。',
    'We connect fitting brands personally with our contacts and support the process. The final decision is made by the platform.': '我们亲自为合适的品牌对接联系人并协助流程。最终决定由平台做出。',
    'Who handles EU compliance?': '欧盟合规由谁负责？',
    'You carry the legal responsibility. We introduce you to specialised partners and add no markup.': '法律责任由您承担。我们为您引荐专业伙伴，且不加价。',
    'Are you a distributor?': '你们是分销商吗？',
    'No. We are a service provider. We do not buy or resell products. You stay the seller and importer.': '不是。我们是服务商，不采购也不转售。您仍是卖家和进口商。',
    'Who owns the store and ad accounts?': '店铺和广告账户归谁？',
    'You do. We only get the access we need for the agreed work.': '归您。我们只获得约定工作所需的权限。',

    // home V4: contact
    'Not sure yet': '还不确定',
    'About your brand': '关于您的品牌',
    'Your brand, your products and where you sell today': '您的品牌、产品以及目前的销售渠道',
    'Send message': '发送消息',

    // home V5: ads first, full package
    'Full package': '全套服务',
    'We run your ads in Europe<span class="dot">.</span>': '我们在欧洲为您投放广告<span class="dot">。</span>',
    'Create': '制作',
    'We create the ads, brief the creators and have UGC produced.': '我们制作广告，向创作者下达简报，并制作 UGC。',
    'Analyse': '分析',
    'We read clicks, cost per click and visits for every ad.': '我们分析每条广告的点击、单次点击成本和访问量。',
    'We adjust audiences, messages and creatives based on the data.': '我们根据数据调整受众、文案和素材。',
    'You pay your ad budget directly through your own ad accounts.': '广告预算由您通过自己的广告账户直接支付。',
    'Your brand in Europe': '您的品牌在欧洲',
    'Sponsored': '赞助内容',
    'Shop now': '立即购买',
    'Video ad': '视频广告',
    'Photo ad': '图片广告',
    'Draft': '草稿',
    'Live': '投放中',
    'Best ad': '最佳广告',
    'Paused': '已暂停',
    'New version': '新版本',
    'Clicks': '点击',
    'Visits': '访问',
    'See how we run your ads': '看看我们如何投放广告',
    'One partner for your whole start in Europe<span class="dot">.</span>': '进入欧洲，一个合作伙伴就够了<span class="dot">。</span>',
    'One team in Germany, the full package': '一个德国团队，全套服务',
    'A dedicated agent and a direct line to the Head of Europe.': '专属对接人，以及欧洲业务负责人对接。',
    'Your products in front of European buyers.': '让您的产品出现在欧洲买家面前。',

    // creators page
    '<b>UGC</b> / Creators': '<b>UGC</b> / 达人',
    'Our UGC <em class="accent">creators.</em>': '我们的UGC<em class="accent">达人。</em>',
    'Western creators who make product videos for brands that sell in Europe. You brief us and we handle the creator. All contact runs through CBX Germany.': '为在欧洲销售的品牌拍摄产品视频的西方达人。您把需求告诉我们，达人由我们来对接。所有沟通都通过CBX Germany进行。',
    'View more →': '查看更多 →',
    'UGC video': 'UGC视频',
    '<b>Start</b> / here': '<b>开始</b> / 咨询',
    'Reply by email': '邮件回复',
    'Tell us who you <em class="accent">need.</em>': '告诉我们您需要<em class="accent">哪位达人。</em>',
    'Creator': '达人',
    'General inquiry': '一般咨询',
    'Your email': '您的邮箱',
    'What do you need this creator for?': '您需要这位达人做什么？',
    'Send inquiry <span class="arrow" aria-hidden="true">→</span>': '发送咨询 <span class="arrow" aria-hidden="true">→</span>',
    'We usually reply within one or two business days.': '我们通常在一到两个工作日内回复。',

    // niches
    'Beauty &amp; Skincare': '美妆护肤',
    'Makeup': '彩妆',
    'Fashion': '时尚',
    'Lifestyle': '生活方式',
    'Tech &amp; Gadgets': '科技数码',
    'Beauty': '美妆',
    'Skincare': '护肤',
    'Fitness': '健身',
    'Home &amp; Interior': '家居',
    'Outdoor': '户外',
    'Sports': '运动',
    'Travel': '旅行',
    'Family': '家庭',
    'Wellness': '健康生活',
    // origin and spoken languages
    'Germany': '德国',
    'Switzerland &amp; Ukraine': '瑞士与乌克兰',
    'Georgia': '格鲁吉亚',
    'Serbia': '塞尔维亚',
    'Spain &amp; Dubai': '西班牙与迪拜',
    'Switzerland &amp; Germany': '瑞士与德国',
    'Speaks English': '会说英语',
    'Speaks English, German': '会说英语、德语',
    'Speaks English, Georgian': '会说英语、格鲁吉亚语',
    'Speaks English, German, Italian': '会说英语、德语、意大利语',

    // bios
    'Swiss and Ukrainian, studying International Relations, with a background in music and modeling from Ukraine. Covers beauty &amp; skincare, makeup, fashion, and lifestyle content, with hands on skills across styling, filming, editing, singing, and dance for more concept driven shoots.':
      '拥有瑞士与乌克兰双重背景，国际关系专业在读，曾在乌克兰学习音乐与模特。内容涵盖美妆护肤、彩妆、时尚与生活方式，擅长造型、拍摄与剪辑，也会唱歌和跳舞，适合更有创意的概念拍摄。',
    "UGC creator and creative strategist from Germany. Her videos have reached more than 12M views on Instagram Reels and over 4M on TikTok, with her best single video at 27M. Films beauty and skincare, makeup, fashion, lifestyle and tech content. Writes her own scripts, records the voiceovers, edits every video herself and builds ad creatives around strong hooks.": "来自德国的UGC达人和创意策略师。她的视频在 Instagram Reels 上累计播放超过1200万次，在 TikTok 上超过400万次，单条视频最高达2700万次。内容涵盖美妆护肤、彩妆、时尚、生活方式和科技产品。她自己写脚本、录制配音、剪辑每一条视频，并围绕有力的开头打造广告素材。",
    'Psychology student and beauty focused creator making vlogs, everyday follow along videos, and product hauls for beauty, fashion, and lifestyle brands. A trained eye for photography and trend awareness keeps every video feeling like a real recommendation, not an ad.':
      '心理学专业学生，专注美妆内容，为美妆、时尚和生活方式品牌拍摄Vlog、日常跟拍和好物分享。专业的摄影眼光和敏锐的潮流嗅觉，让每支视频都像朋友的真实推荐，而不是广告。',
    'Works full time in the automotive industry and competes as a professional tennis player, with content spanning beauty, skincare, fashion, fitness, and lifestyle. Well traveled across 32 countries, and just as comfortable covering home and interior, outdoor, and sports content.':
      '全职从事汽车行业，同时是职业网球运动员，内容涵盖美妆、护肤、时尚、健身与生活方式。去过32个国家，同样擅长家居、户外和运动类内容。',
    'Law student with a sharp eye for detail and a natural talent for persuasive communication, creating premium yet relatable beauty, skincare, and fashion content built to perform on TikTok, Instagram, and ecommerce platforms like Amazon.':
      '法律专业学生，注重细节，擅长有说服力的表达，打造精致又亲切的美妆、护肤与时尚内容，专为TikTok、Instagram以及亚马逊等电商平台而做。',
    'Authentic, aesthetic driven creator covering fashion, beauty, fitness, and travel, with hands on skills across unboxing, try on content, voiceover, and product photography. Everything built natively for Reels and TikTok, from first frame to final cut.':
      '风格真实、注重美感的达人，内容涵盖时尚、美妆、健身与旅行，擅长开箱、试穿、配音和产品摄影。所有内容都为Reels和TikTok原生打造，从第一帧到最终成片。',
    'Lifestyle creator from Serbia, based in Belgrade and currently training to become a yoga teacher. Covers fitness, lifestyle, outdoor, and sports content, with hands on skills in aesthetic photo and video, yoga content, and visual storytelling. The style is minimal and natural, built around movement, natural light, and everyday moments.':
      '来自塞尔维亚的生活方式达人，现居贝尔格莱德，正在接受瑜伽教练培训。内容涵盖健身、生活方式、户外与运动，擅长有美感的照片和视频、瑜伽内容以及视觉叙事。风格简约自然，围绕身体律动、自然光和日常瞬间展开。',
    'UGC creator based in Dubai and Spain, focused on beauty and skincare, fashion, and lifestyle content, with a soft spot for wellness and travel. Makes product demonstrations, lifestyle videos, and social media ads that look aesthetic and feel natural. Experience with brands across different industries keeps every creative idea tied to a clear marketing goal.':
      '常驻迪拜和西班牙的UGC达人，专注美妆护肤、时尚与生活方式内容，也热爱健康生活和旅行。擅长产品演示、生活方式视频和社交媒体广告，画面有美感，观感自然。与不同行业品牌合作的经验，让每个创意都紧扣清晰的营销目标。',
    'Model and UGC creator based between Berlin and Hamburg, with over nine years of international modeling experience. Knows what a shoot needs and turns that polish into content that feels real, not staged, across beauty, fashion, lifestyle, and wellness. Films, styles, and edits everything personally and creates in German, English, and Italian. Has worked with brands such as Armedangels, Dior, Fendi, Levi\'s, Vogue, and Zalando.':
      '常驻柏林和汉堡的模特兼UGC达人，拥有九年以上的国际模特经验。深知拍摄需要什么，并把这份专业转化为真实自然、不刻意摆拍的内容，涵盖美妆、时尚、生活方式与健康生活。拍摄、造型和剪辑全部亲力亲为，可用德语、英语和意大利语创作。合作过的品牌包括Armedangels、Dior、Fendi、Levi\'s、Vogue和Zalando。',
    'UGC creator from Georgia focused on beauty, skincare, makeup, fashion, and interior and home content, with a knack for stepping fully into the target audience\'s world. Every piece is built to earn trust first and drive sales as a result.':
      '来自格鲁吉亚的UGC达人，专注美妆、护肤、彩妆、时尚和家居内容，善于真正站在目标受众的角度创作。每条内容都先建立信任，再带来销量。',
    'UGC creator living in Switzerland, right at the border of Constance, Germany with a second home in the Allgäu, a region in the alps of southern Germany. Focuses on beauty and skincare and films product showcases and hauls, try on and styling videos, mini vlogs, and voiceovers. Family content is possible too, with a young son whose face stays off camera. A background in international management and years in consulting and HR keep every video close to the brief. With the lake and the mountains right outside the door, outdoor content works in every season.':
      '居住在瑞士、紧邻德国康斯坦茨边境的UGC达人，在德国南部阿尔卑斯山区的阿尔高地区还有第二个住所。专注美妆护肤，拍摄产品展示与好物分享、试穿与穿搭视频、迷你Vlog和配音。也可以拍摄家庭内容，年幼的儿子可以出镜但不露脸。国际管理专业背景，加上多年咨询与人力资源工作经验，让每条视频都紧扣需求。湖泊和山脉就在家门口，一年四季都能拍户外内容。',
    'UGC creator, hair and makeup artist and founder of the matcha brand Meachy Matcha, based in Hamburg. Over ten years in the beauty and fashion industry bring a professional eye for styling, aesthetics and visual content. Films lifestyle content around wellness and everyday rituals: slow mornings, pilates and yoga, matcha recipes, events and travel. Turns the things she genuinely enjoys into content that feels personal and natural.':
      '常驻汉堡的UGC达人，同时是发型化妆师，也是抹茶品牌Meachy Matcha的创始人。十多年美妆与时尚行业经验，带来专业的造型、审美和视觉内容眼光。拍摄围绕健康生活与日常仪式感的生活方式内容：慢节奏的早晨、普拉提和瑜伽、抹茶食谱、活动和旅行。把自己真正喜欢的事情变成真实自然、有个人温度的内容。',

    // profile pages
    '← All creators': '← 全部达人',
    '<b>UGC</b> / Creator': '<b>UGC</b> / 达人',
    '<b>01</b> / <span id="photos-title">Photos</span>': '<b>01</b> / <span id="photos-title">照片</span>',
    '<b>02</b> / <span id="photos-title">Photos</span>': '<b>02</b> / <span id="photos-title">照片</span>',
    '<b>01</b> / <span id="videos-title">Videos</span>': '<b>01</b> / <span id="videos-title">视频</span>',
    '← Previous': '← 上一位',
    'All creators': '全部达人',
    'Next →': '下一位 →',

    // 404 and legal
    '← Back': '← 返回',
    '<b>404</b> / Not found': '<b>404</b> / 页面不存在',
    'This page is <em class="accent">missing.</em>': '这个页面<em class="accent">不见了。</em>',
    'The page you are looking for does not exist or has moved.': '您要找的页面不存在或已移动。',
    'Back to the start': '返回首页',

    // attributes
    'CBX Germany, home': 'CBX Germany 首页',
    'Main': '主导航',
    'Open menu': '打开菜单',
    'Close menu': '关闭菜单',
    'CBX Germany brand film, 34 seconds, with voice over': 'CBX Germany 品牌影片，34秒，含旁白',
    'Play the CBX Germany film with sound': '播放 CBX Germany 品牌影片（有声）',
    'Enlarge the WeChat QR code': '放大微信二维码',
    'Footer': '页脚',
    'Close': '关闭',
    'Jump to a creator': '跳转到达人',
    'Creator roster': '达人名单',
    'Niches': '内容领域',
    'More creators': '更多达人',
    'Photo viewer': '照片查看器',
    'Previous photo': '上一张',
    'Next photo': '下一张',
    'Your brand, the campaign and the timeline': '您的品牌、活动内容和时间安排',

    // strings used by script.js
    '00 / The problem': '00 / 问题所在',
    '01 / CBX Germany': '01 / CBX Germany',
    '02 / Route CN → EU': '02 / 路线 中国 → 欧洲',
    '03 / Store': '03 / 店铺',
    '04 / Ads': '04 / 广告',
    '05 / Creators': '05 / 达人',
    '07 / One team': '07 / 一个团队',
    '08 / Cleared': '08 / 通关',
    'Please enter a valid email address.': '请输入有效的邮箱地址。',
    'Please add a short message.': '请简单写几句您的需求。',
    'Sending…': '发送中…',
    'Sent. We will get back to you soon.': '已发送，我们会尽快回复您。',
    'Something went wrong. Please try again or email info@cbxgermany.de.': '出了点问题，请重试，或直接发邮件至 info@cbxgermany.de。'
  };

  var PATTERNS = [
    [/^<span class="visually-hidden">Height <\/span>(\d+) cm · <span class="visually-hidden">age <\/span>(\d+)$/, '<span class="visually-hidden">身高 </span>$1 cm · <span class="visually-hidden">年龄 </span>$2岁'],
    [/^(\d+) photos? · (\d+) videos?$/, '$1 张照片 · $2 个视频'],
    [/^(\d+) photos? · Tap to enlarge$/, '$1 张照片 · 点击放大'],
    [/^(\d+) videos? · Sound on$/, '$1 个视频 · 有声播放'],
    [/^(\d+) photos?$/, '$1 张照片'],
    [/^View more of (.+)$/, '查看 $1 的更多内容'],
    [/^(?:Second )?UGC video (?:\d+ )?by (.+)$/, '$1 的UGC视频'],
    [/^Open photo (\d+) of (\d+)$/, '打开第 $1 张照片，共 $2 张'],
    [/^(.+) · UGC Creator · CBX Germany$/, '$1 · UGC达人 · CBX Germany']
  ];

  var TITLES = {
    'CBX Germany · Market entry partner for Asian brands in Europe': 'CBX Germany · 亚洲品牌的欧洲市场准入合作伙伴',
    'UGC creators for Germany and Europe · CBX Germany': '德国与欧洲UGC达人 · CBX Germany',
    'Page not found · CBX Germany': '页面不存在 · CBX Germany',
    'Legal Notice · CBX Germany': '法律声明 · CBX Germany',
    'Privacy Policy · CBX Germany': '隐私政策 · CBX Germany'
  };

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var lookup = function (key) {
    if (Object.prototype.hasOwnProperty.call(ZH, key)) return ZH[key];
    for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i][0].test(key)) return key.replace(PATTERNS[i][0], PATTERNS[i][1]);
    return null;
  };

  /* collect text blocks: elements with their own text, skipping legal body copy */
  var SKIP = 'script,style,svg,noscript,.logo,[data-lang-toggle],[data-no-i18n],.legal .wrap > :not(.back)';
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

  /* /zh/ is already Chinese (built by tools/build-pages.mjs). The other pages still switch in place. */
  var isBuilt = document.documentElement.lang === 'zh-CN';
  var current = isBuilt ? 'zh' : 'en';
  var toggles = document.querySelectorAll('[data-lang-toggle]');

  function apply(lang) {
    current = lang === 'zh' ? 'zh' : 'en';
    var zh = current === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    units.forEach(function (u) { u.el.innerHTML = zh ? lookup(u.key) : u.en; });
    attrUnits.forEach(function (u) { u.el.setAttribute(u.attr, zh ? lookup(norm(u.en)) : u.en); });
    document.title = zh ? (TITLES[titleEn] || lookup(titleEn) || titleEn) : titleEn;
    toggles.forEach(function (b) {
      b.textContent = zh ? 'EN' : '中文';
      b.setAttribute('lang', zh ? 'en' : 'zh-CN');
      b.setAttribute('aria-label', zh ? '切换到英文' : 'Switch language to Chinese');
    });
    try { localStorage.setItem('cbx-lang', current); } catch (e) {}
    document.documentElement.classList.remove('i18n-pending');
    document.dispatchEvent(new CustomEvent('cbx:lang', { detail: current }));
  }

  window.CBX_I18N = {
    get lang() { return current; },
    t: function (s) { return current === 'zh' ? (lookup(norm(s)) || s) : s; },
    set: apply
  };

  toggles.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = current === 'zh' ? 'en' : 'zh';
      if (b.tagName === 'A') { try { localStorage.setItem('cbx-lang', next); } catch (e) {} } /* the link opens the other URL */
      else apply(next);
    });
  });

  var saved = null;
  try { saved = localStorage.getItem('cbx-lang'); } catch (e) {}
  var initial = saved || ((navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en');
  if (isBuilt) { try { localStorage.setItem('cbx-lang', 'zh'); } catch (e) {} }
  else if (initial === 'zh' && !document.querySelector('a[data-lang-toggle]')) apply('zh');
  else document.documentElement.classList.remove('i18n-pending');
})();
