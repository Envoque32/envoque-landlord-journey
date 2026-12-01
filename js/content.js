/* ÈNVOQUE LANDLORD HANDBOOK: THE JOURNEY (copy as data)
   Source: Landlord Handbook (print), corrected per corrections.md. No em or en dashes. */
window.HB = {
  fees: [
    { n: "01", t: "Management fee", d: "An ongoing percentage fee applied to rent collected. Covers your full-service investment management: communication, tenant care, trust accounting, compliance, maintenance oversight, arrears handling, and strategy integration.", tag: "Ongoing" },
    { n: "02", t: "Letting fee", d: "Charged when sourcing a new tenant. Includes listing preparation, open inspections, application vetting, tenancy negotiations, lease preparation and execution.", tag: "New tenant" },
    { n: "03", t: "Re-letting fee", d: "Applied when re-listing is required due to lease expiry, termination, or early vacate. Covers market research, showing coordination, and new tenancy setup.", tag: "New tenant" },
    { n: "04", t: "Lease renewal fee", d: "For renewals with an existing tenant. Includes market rent comparison, negotiation, agreement preparation, and execution.", tag: "Renewal" },
    { n: "05", t: "Marketing costs", d: "May include professional photography, print and digital brochure production, copywriting, signboard installation, and premium listings on REA/Domain. Custom packages available.", tag: "Per campaign" },
    { n: "06", t: "Routine inspection fee", d: "Covers scheduled inspections, condition reporting, maintenance identification, and delivery of written and photographic updates.", tag: "Ongoing" },
    { n: "07", t: "Administrative fee", d: "Applies to document handling, postage, archiving, technology, and administrative support such as monthly statements and invoicing.", tag: "Ongoing" },
    { n: "08", t: "NCAT attendance fee (if required)", d: "For full preparation and in-person representation at the NSW Civil and Administrative Tribunal, should a tenancy dispute arise.", tag: "If required" },
    { n: "09", t: "Disbursement fee", d: "Charged if Ènvoque pays outgoings (e.g., water, council rates, strata levies) on your behalf and reimburses from rent collected.", tag: "If applicable" },
    { n: "10", t: "EOFY statement fee (not a ‘statement’)", d: "For a collated end-of-financial-year summary of all income and expenses, formatted for tax reporting. Make no mistake, there is an EOFY statement, and then there are tactical financial packages.", tag: "Yearly" },
    { n: "11", t: "Furnishings catalogue / inventory report", d: "Detailed documentation of contents for fully furnished homes, often used for insurance protection and tenant onboarding.", tag: "Furnished homes" }
  ],
  moments: [
    { t: "Welcome Experience Moments", d: "Curated emotional and human-first moments, designed to make every client feel acknowledged, appreciated, and remembered." },
    { t: "Anniversary Recognition", d: "Reminders that you’re not just a client. You’re part of something thoughtful, elegant, and people-focused." },
    { t: "Milestone Gifting", d: "Birthday gestures, property milestone gifts, and personalised experience packs. We don’t wait for celebration, we create it." },
    { t: "Tailored Lifestyle Invitations", d: "A specially curated range of over 3000 experiences designed by Ènvoque." },
    { t: "LEGENDS Rewards & Event Access", d: "Our signature recognition program, which rewards respectful tenants and celebrates exceptional landlords." },
    { t: "Quarterly Investor Nights & Private Dinners", d: "An invitation to an investor night, and a rhythm of trust, emotional care, and considered moments." }
  ],
  does: [
    "Lease coordination with emotional EQ and legal precision",
    "Maintenance management that prioritises protection and dignity",
    "Tenant relationships built on trust, clarity, and mutual respect",
    "Compliance, reporting, and performance delivered through live Ailo tracking",
    "Early intervention and prevention strategies to avoid costly disruptions"
  ],
  how: [
    "Structured onboarding to build confidence from day one",
    "Transparent comms via Ailo",
    "A rhythm of reviews, reminders and respect",
    "Internal collaboration across Sales, Wealth, Concierge and Trades",
    "LEGENDS moments that anchor the relationship"
  ],
  regions: ["Newcastle", "Lake Macquarie", "Maitland & The Hunter Valley", "Central Coast", "Port Stephens"],
  /* The tenancy timeline. One object per stop; every stop renders through the same template.
     blocks: [ {h:"HEADING", p:"text"} ... ]  lists: [ {h:"HEADING", li:[...]} ... ] */
  stops: [
    { id: "tenant", n: "01", name: "Finding the right tenant", img: "dusk", pos: "50% 50%", tint: "#0E5A4E", accent: "#CFE9DF",
      head: "Finding the right tenant.",
      lede: "The right tenant can turn a property into a long-term win.",
      sub: "…the wrong one can do the opposite.",
      intro: "At Ènvoque, we don’t leave that to chance. Tenant selection is emotional, not just operational. We believe in placing people who will treat your investment like their own.",
      title: "Our process includes:",
      blocks: [
        { h: "Strategic positioning", p: "We position your property in the market to attract strong applicants from the outset, not just filter from the back." },
        { h: "Emotional marketing", p: "Every ad, brochure, and image is designed to resonate with the right person, so you don’t just get more applications, you get better ones." },
        { h: "Application screening", p: "Our process reviews not just income and references, but reliability, behavioural history, and cultural alignment. We use national tenancy databases, conduct personal interviews, and assess how the applicant fits the property and your long-term goals." },
        { h: "Concierge coordination", p: "Our Client Experience and Concierge teams support the handover journey, ensuring the transition from applicant to tenant is seamless, respectful, and well-orchestrated." },
        { h: "Pre-selection walk-throughs", p: "When appropriate, we invite high-quality applicants to a curated walk-through before lease offer, to emotionally engage them and increase pride of tenancy." }
      ],
      close: ["A great tenancy begins with a thoughtful match.", "We don’t rush it. We get it right."] },
    { id: "market", n: "02", name: "Taking your property to market", img: "glow", pos: "50% 40%", tint: "#12594C", accent: "#F8DF7C",
      head: "Taking your property to market.",
      lede: "Great tenants don’t just apply, they’re inspired to.",
      intro: "At Ènvoque, we treat your property launch like a campaign, not a checklist. Every asset deserves presentation, positioning, and emotional engagement, because the right exposure creates the right result. We invest in visually led, professionally produced photography that tells a lifestyle story, not just a room count. Our team works with lighting, angles, and curated styling to ensure your home is framed as an aspirational rental, designed to attract emotionally engaged applicants.",
      title: "Here’s how we take your property to market:",
      cols: 3,
      blocks: [
        { h: "Pre-listing preparation", p: "Our Investment Specialist and Marketing Team conduct a final walkthrough to confirm presentation, scent, lighting, and compliance. Styling recommendations and trade support are handled in-house if needed." },
        { h: "Customised digital advertising", p: "Your property is promoted via premium listings across REA, Domain, the Ènvoque website, social platforms, and other curated channels. Messaging is emotionally led, not just feature based." },
        { h: "Visual storytelling", p: "We use high-impact photography, brochure-grade layouts, and copywriting that attracts aligned tenant profiles." },
        { h: "Experience touchpoints", p: "High-value tenants may be walked through personally. This isn’t just an inspection, it’s a hosted experience." },
        { h: "Immediate listings", p: "When an existing tenant gives notice, your property is reactivated through our internal system and prepared for immediate online launch. With professional photography and brochure assets already on file, we can go live within hours, minimising vacancy and maximising continuity." },
        { h: "Local and internal database activation", p: "We contact warm prospects through Ènvoque’s tenant database, ensuring applications flow before general launch." }
      ],
      extra: "All Ènvoque campaigns are also supported by a custom-designed digital brochure: a branded, interactive asset showcasing your property’s highlights, narrative, and inspection details in a tactile and memorable way.",
      close: ["We don’t just advertise. We activate.", "Because when your property is positioned with intention, quality follows."] },
    { id: "presentation", n: "03", name: "Presentation & preparation", img: "marble", pos: "50% 50%", tint: "#0B4F44", accent: "#F8DF7C",
      head: "Presentation & preparation.",
      lede: "We know first impressions count.",
      intro: "A beautifully presented property can directly influence the type of tenant it attracts, the rental return it secures, and the ease of long-term management. We approach this step with intention and precision to ensure your investment achieves the attention and respect it deserves. At Ènvoque, presentation isn’t just about appearances. It’s about performance.",
      title: "The Ènvoque approach",
      cols: 2,
      blocks: [
        { h: "The Ènvoque approach", p: "We provide personalised guidance to prepare your home so it doesn’t just look good, it feels like a home worth protecting. Tenants who value presentation tend to maintain it." }
      ],
      lists: [
        { h: "We assist you with", li: ["Styling recommendations for emotional connection", "High-impact positioning", "Coordination of cleaning, maintenance and trades", "Pre-market walkthroughs to identify enhancements that elevate value"] }
      ],
      close: ["Your property isn’t just being cleaned or checked. It’s being prepared to perform.", "With Ènvoque, that preparation is deliberate, strategic, and stylish. That’s the difference."] },
    { id: "presentation-checks", n: "03", name: "Presentation & preparation", img: "marble", pos: "50% 50%", tint: "#0B4F44", accent: "#F8DF7C", detailOnly: true,
      title: "We ask every landlord to consider",
      cols: 2,
      blocks: [
        { h: "Market expectations", p: "Does the property meet the expectations of the market? How does your property stack up against others in your area? Are you expecting premium rent from a tenant, but showing them a property that doesn’t reflect that standard?" },
        { h: "Appliances, fittings and chattels", p: "Are all appliances, fittings and chattels in working order? Anything provided with the property must be functional. That includes: oven, dishwasher, fridge, air conditioners, fans, exhausts, door handles, garage motors, wardrobe tracks, security systems, clotheslines, blinds, taps, lights, keys, remotes, and more. Addressing these issues early avoids early-tenancy frustrations, minimises disputes, and can often fast-track an ideal application." },
        { h: "Grounds and gardens", p: "Are the grounds and gardens maintained to inspection-ready standard? Even if future lawn care becomes the tenant’s responsibility, the first impression is yours to set. We ensure the property is shown at its peak, and your inspection photos will become the benchmark the tenant is expected to maintain." },
        { h: "NSW Residential Tenancies Act requirements", p: "The law requires all rental properties to be clean, fit to live in, and in good repair. While this standard may seem subjective, we encourage landlords to exceed the minimum. Properties that are professionally cleaned, well-presented, and emotionally appealing tend to attract more interest, better tenants, and shorter vacancy periods." }
      ] },
    { id: "application", n: "04", name: "Application process", img: "violet", pos: "50% 50%", tint: "#0E5A4E", accent: "#FAD0E2",
      head: "Application process.",
      lede: "Tenant applications are the gateway to everything that follows.",
      intro: "Every application is carefully reviewed not only for compliance, but for lifestyle alignment, financial reliability, and behavioural signals that help us place tenants who are house-proud, respectful, and consistent. So at Ènvoque, we don’t treat them as paperwork. We treat them as early performance screening tools.",
      title: "What our application process includes",
      cols: 2,
      blocks: [
        { h: "Identity verification", p: "Valid government ID, visa status if applicable, and proof of legal right to rent." },
        { h: "Employment & income checks", p: "We verify pay slips, employment letters, and conduct employer reference calls to confirm financial stability." },
        { h: "Rental history", p: "We seek written references and conduct direct calls to former property managers to understand prior conduct, payment timeliness, and property condition upon exit." },
        { h: "Tenancy database checks", p: "We screen every applicant against national databases (e.g., TICA or NTD) for past breaches, Tribunal listings, or red flags." }
      ] },
    { id: "application-further", n: "04", name: "Application process", img: "violet", pos: "50% 50%", tint: "#0E5A4E", accent: "#FAD0E2", detailOnly: true,
      title: "But we go further",
      cols: 2,
      lists: [
        { h: "But we go further", li: ["We assess communication quality and response times during the application process.", "We consider the suitability of the applicant’s lifestyle to your property (e.g., family home vs city pad).", "We involve our Client Experience team for final screening, bringing a human lens to what can otherwise be a form-based process."] },
        { h: "Multi-applicant assessments", li: ["Rent-to-income ratio", "Stability of tenancy request (long-term vs short-term)", "Overall presentation and responsiveness", "References and behavioural cues"] },
        { h: "Documentation standards: every successful applicant is required to", li: ["Sign their lease digitally through our system", "Pay the bond and initial rent in full before keys are handed over", "Acknowledge and agree to house rules, maintenance responsibilities, and the presentation standard outlined at induction"] }
      ],
      extra: "In competitive scenarios, we don’t just choose ‘the first’. We choose ‘the best’. We compare application strengths across key factors including those above.",
      close: ["Our goal: not just to fill your property, but to secure a tenant who adds value to it.", "We protect your peace of mind with process, insight, and a curated lens on every application."] },
    { id: "lease", n: "05", name: "Lease sign-up & tenant induction", img: "dancer", pos: "50% 50%", tint: "#0A4A40", accent: "#F8DF7C",
      head: "Lease sign-up & tenant induction.",
      lede: "Once your ideal tenant is selected, the experience doesn’t just begin. It’s formally activated.",
      title: "Lease documentation and financial onboarding",
      cols: 2,
      lists: [
        { h: "Lease documentation", li: ["Leases are issued via secure digital platforms for instant, trackable signing", "Bond lodgement is processed immediately in accordance with NSW legislation", "Rent commencement date and method of payment are confirmed upfront"] },
        { h: "Financial onboarding", li: ["Tenants must pay their bond and first two weeks’ rent in advance", "Direct debit or automated Ailo payments are set up before key handover", "A traditional trust account option is provided", "Payment cycles are locked in and explained clearly, avoiding confusion"] }
      ] },
    { id: "lease-induction", n: "05", name: "Lease sign-up & tenant induction", img: "dancer", pos: "50% 50%", tint: "#0A4A40", accent: "#F8DF7C", detailOnly: true,
      title: "Induction and touchpoints",
      cols: 3,
      lists: [
        { h: "Induction pack", li: ["Key contacts (PM, after-hours emergency team, maintenance concierge)", "Rent policy & arrears process", "Routine inspection calendar", "Property-specific notes (bin days, utility metering, etc.)", "Strata Bylaws if in a strata complex", "Tenant information statement"] },
        { h: "Connection & utility assistance", li: ["Access to our Home Now concierge to assist with energy, internet, and water setups", "Optional fast-track move-in coordination for premium tenancies"] },
        { h: "Cultural touchpoints", li: ["Optional welcome card or gift at key collection", "A 30-day follow-up check-in via SMS or email to ensure smooth settling-in", "Initial inspection benchmark explained so tenants understand expectations from day one"] }
      ],
      extra: "Our process helps tenants feel seen and respected, which often translates to better care of your property over time.",
      close: ["This isn’t just onboarding, it’s relationship building.", "At Ènvoque, we treat lease sign-up and induction as a critical brand moment, ensuring every tenant walks away clear, confident, and aligned with a curated Welcome Pack."] }
  ]
};
