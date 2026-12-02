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
      close: ["This isn’t just onboarding, it’s relationship building.", "At Ènvoque, we treat lease sign-up and induction as a critical brand moment, ensuring every tenant walks away clear, confident, and aligned with a curated Welcome Pack."] },
    { id: "inspections", n: "06", name: "Routine inspections", img: "face", pos: "50% 40%", tint: "#0E5A4E", accent: "#CFE9DF",
      head: "Routine inspections.",
      lede: "One of the most powerful tools we have to protect your investment and keep tenants engaged and accountable.",
      title: "Our inspection schedule and what we look for",
      cols: 3,
      lists: [
        { h: "Our inspection schedule", li: ["First inspection: within 6 to 8 weeks of tenancy commencement (not 3 months, we bring it forward to catch any early red flags or settle-in issues)", "Ongoing inspections: every 6 months thereafter (or more frequently by request or need)"] },
        { h: "What we look for", li: ["General cleanliness and upkeep", "Signs of damage or misuse", "Minor maintenance required (before it becomes costly)", "Tenant care and compliance with lease terms", "Potential opportunities to improve rental yield or value"] },
        { h: "How we report", li: ["Digital reports with date-stamped photography", "Visual highlights of key areas (kitchens, bathrooms, flooring, outdoor)", "Commentary on tenant care, maintenance required, and action points", "PDF or app-based summary emailed to you with optional video snapshot"] }
      ] },
    { id: "inspections-detail", n: "06", name: "Routine inspections", img: "face", pos: "50% 40%", tint: "#0E5A4E", accent: "#CFE9DF", detailOnly: true,
      title: "Technology, transparency and added value",
      cols: 3,
      lists: [
        { h: "Our technology", li: ["Inspections are conducted using industry-grade apps with voice notes, image tags, and issue flagging", "Our reporting software syncs with your landlord file, giving you a digital record over the life of the tenancy"] },
        { h: "Tenant transparency", li: ["Tenants are given ample notice and clear expectations", "They are invited to be present and raise any concerns directly", "Inspection results are shared with them when appropriate, helping everyone stay informed."] },
        { h: "Added value", li: ["We use inspections not only to check the property, but to strengthen relationships with tenants", "This reduces conflict, improves communication, and often results in lease renewals or referrals"] }
      ],
      close: ["At Ènvoque, inspections are more than just compliance.", "They’re proactive protection, designed to help you feel confident in your asset, long before the lease ends."] },
    { id: "end-tenancy", n: "07", name: "End of tenancy", img: "boat", pos: "50% 50%", tint: "#0D5448", accent: "#FBC9B8",
      head: "End of tenancy.",
      lede: "The end of a tenancy is just as important as the beginning.",
      intro: "At Ènvoque, we manage this transition with clarity, structure, and empathy to ensure a smooth outcome for both landlord and tenant.",
      title: "When a tenant gives notice and preparing for re-lease",
      cols: 2,
      lists: [
        { h: "When a tenant gives notice", li: ["We confirm the vacate date and any conditions in writing", "Your property is automatically relisted unless you instruct otherwise", "Professional photography and inspection data are reviewed to update advertising if needed", "We guide tenants through a vacate checklist, helping to reduce disputes and ensure cleanliness"] },
        { h: "Preparing for re-lease", li: ["We arrange access for early advertising inspections (with tenant cooperation)", "We assess current condition and suggest minor improvements if market expectations have shifted", "We offer you updated market feedback on pricing, timing, and tenant interest"] }
      ] },
    { id: "end-tenancy-final", n: "07", name: "End of tenancy", img: "boat", pos: "50% 50%", tint: "#0D5448", accent: "#FBC9B8", detailOnly: true,
      title: "Final inspection and bond claims",
      cols: 2,
      lists: [
        { h: "Final inspection process", li: ["Scheduled after the property is vacated, and keys are returned", "Entry Condition Report is used as the baseline for assessment", "We check all appliances, surfaces, fittings, gardens, and hidden areas (e.g. behind doors, inside cupboards)", "Tenants are provided with a detailed report and any claims to be made"] },
        { h: "Bond and damage claims", li: ["We calculate any deductions for unpaid rent, cleaning, repairs, final invoices (such as water) or replacements (excluding fair wear and tear)", "Tenants are notified in writing and given an opportunity to respond", "Claims are submitted through the NSW Rental Bonds Online platform", "In cases of dispute, we prepare a full file to assist in Tribunal submission"] }
      ] },
    { id: "end-tenancy-wear", n: "07", name: "End of tenancy", img: "boat", pos: "50% 50%", tint: "#0D5448", accent: "#FBC9B8", detailOnly: true,
      title: "Fair wear and tear, and the turnaround",
      cols: 3,
      lists: [
        { h: "Fair wear and tear (not claimable)", li: ["Faded curtains, worn flooring, light paint marks, loose handles from use"] },
        { h: "Tenant damage (claimable)", li: ["Stains, broken glass, torn blinds, pet damage, unapproved paint, holes in walls"] },
        { h: "Post-tenancy turnaround", li: ["We coordinate any cleaning or repairs required between tenancies", "We keep vacancy minimal by pre-advertising wherever possible", "We offer feedback and options if a refresh or upgrade is advisable"] }
      ],
      close: ["The goal: hand over the keys to the next tenant with your investment protected, your experience seamless, and your income uninterrupted."] },
    { id: "maintenance", n: "08", name: "Maintenance & repairs", img: "glow", pos: "50% 50%", tint: "#0A4A40", accent: "#B9DDF5",
      head: "Maintenance & repairs.",
      lede: "Great tenants deserve great service.",
      intro: "Your investment deserves proactive care. At Ènvoque, we take maintenance seriously because it’s one of the most influential factors in tenant satisfaction, asset protection, and long-term property performance.",
      title: "Our approach to maintenance includes",
      cols: 2,
      lists: [
        { h: "Our approach to maintenance includes", li: ["Prompt response: Tenants can lodge maintenance requests directly through our app or email, 24/7", "Live triage: Our team assesses urgency, risk, and lease obligations before approving or escalating", "Landlord consultation: Non-urgent repairs are quoted and submitted for your approval before being scheduled", "Pre-qualified trades: We work with a vetted list of licensed, insured, and reliability-rated tradespeople to ensure work is completed professionally and promptly"] },
        { h: "Types of repairs we manage", li: ["General wear and tear (e.g. leaking taps, broken handles, appliance faults)", "Emergency repairs (e.g. burst pipes, power outages, no hot water, severe leaks)", "Preventative maintenance (e.g. gutter cleans, smoke alarm checks, pest treatment)", "Specialist trades (e.g. electricians, plumbers, handypersons, roofers)"] }
      ] },
    { id: "maintenance-detail", n: "08", name: "Maintenance & repairs", img: "glow", pos: "50% 50%", tint: "#0A4A40", accent: "#B9DDF5", detailOnly: true,
      title: "After hours, transparency and why it matters",
      cols: 3,
      lists: [
        { h: "After-hours protocol", li: ["Tenants are provided a clear list of what qualifies as an emergency", "Emergency trade partners are on standby for urgent callouts", "All emergency actions are followed up the next business day with you"] },
        { h: "Transparency for landlords", li: ["Every job is logged in our system with time/date stamps", "Invoices, photos, and contractor notes are uploaded to your owner portal", "You’ll receive real-time email or app updates as jobs progress"] },
        { h: "Maintenance matters, here’s why", li: ["Well-maintained properties attract longer tenancies and fewer disputes", "Attending to minor issues early prevents costly breakdowns later", "Tenants feel respected and respond with care, communication, and renewal loyalty"] }
      ],
      close: ["At Ènvoque, maintenance isn’t reactive. It’s relational.", "It’s how we protect your asset, reduce risk, and honour both the landlord and tenant experience."] }
  ],
  /* Chapter 6: Landlord protection. Eight "what if" cards. Every answer is built from the printed handbook only. */
  protect: {
    lede: "Even with meticulous screening and well-managed tenancies, risk is always part of owning an investment property. At Ènvoque, we believe in preparing for the unexpected, not reacting to it.",
    close: ["At Ènvoque, landlord protection isn’t an afterthought. It’s baked into our systems, our communication, and our culture.", "We don’t just react to problems. We help you prevent them before they cost you."],
    cards: [
      { id: "arrears", q: "What if the rent is late?", h: "Arrears risk management", tag: "Page 33",
        li: ["We action rent arrears immediately with a zero-tolerance policy.", "Our rent tracking systems notify us within hours of a missed payment.", "You are updated regularly and we work to protect your income while remaining legally compliant."] },
      { id: "damage", q: "What if there’s damage?", h: "Insurance claim support", tag: "Page 33",
        li: ["We photograph all damage with timestamps and create thorough file notes.", "In the event of malicious damage or major breach, we can provide a police event number where needed.", "Our team helps coordinate quotes, statements, and documentation for insurance lodgements."] },
      { id: "insurance", q: "What insurance should I hold?", h: "Landlord insurance guidance", tag: "Page 33",
        p: "We strongly recommend every landlord holds a comprehensive landlord insurance policy that includes:",
        li: ["Cover for loss of rent due to tenant default or Tribunal-ordered termination", "Damage caused by tenants (intentional or accidental)", "Malicious damage and theft", "Legal liability coverage"],
        p2: "We can connect you with reputable providers, or review your current policy with you to ensure it meets the needs of your specific property type." },
      { id: "emergency", q: "What if a pipe bursts at night?", h: "Emergency preparedness", tag: "Page 33",
        li: ["Emergency maintenance protocols (like after-hours burst pipes or no hot water) are in place and explained to tenants at induction.", "We have pre-vetted trades on standby to prevent damage escalation and support swift recovery."] },
      { id: "ncat", q: "What if it goes to the Tribunal?", h: "NCAT representation", tag: "Pages 34 and 35",
        p: "At Ènvoque, we offer full-service representation and support throughout the NSW Civil and Administrative Tribunal (NCAT) process. Our internal files are already Tribunal-ready: well-documented, compliant, and backed by digital records.",
        li: ["Prepare a comprehensive evidence file, including signed leases, entry and exit reports, breach notices, communications, photos, and rent ledgers", "Serve all legally required notices within statutory timelines", "Lodge the application to NCAT on your behalf (with correct grounds, evidence, and fee payments)", "Represent you in person or virtually at the Tribunal", "Collaborate with legal advisors or tenancy specialists in complex cases"],
        p2: "NCAT isn’t just about winning. It’s about protecting your time, income, and investment." },
      { id: "garden", q: "What if the garden gets away?", h: "Gardens and lawns", tag: "Page 37",
        p: "Unless otherwise agreed, tenants are responsible for regular lawn mowing, light weeding, watering (if permitted), and keeping pathways tidy. Landlords remain responsible for structural maintenance and larger horticultural works (e.g. hedge trimming, tree pruning, gutter clearing, irrigation systems).",
        li: ["Presentation baseline matters: the condition of lawns and gardens at the start of tenancy becomes the standard the tenant is expected to maintain", "Bundling services: we can include professional garden maintenance in the weekly rent and coordinate seasonal visits through our trade partners", "Tenants receive a pre-move-in garden condition report with photos"],
        p2: "With Ènvoque, curb appeal isn’t an afterthought. It’s a leasing lever." },
      { id: "pets", q: "What if they ask for a pet?", h: "Pets", tag: "Page 39",
        li: ["All pet requests must be submitted in writing by the tenant using the official Pet Request Form, available via NSW Fair Trading.", "You may refuse with written justification (e.g. small unit, allergies, pet restrictions in strata).", "Pet requests must be responded to within 21 days with written justification, or they will be automatically approved under NSW legislation.", "If accepted, pet conditions can be included in the lease (e.g. flea treatment, outdoor-only agreement, number of animals).", "You may request professional cleaning or pest treatment at vacate if pet damage is identified."] },
      { id: "pests", q: "What if there are pests?", h: "Pests", tag: "Page 39",
        p: "Landlords must ensure the property is pest-free at the start of tenancy. Once the tenancy begins:",
        li: ["Tenants must report infestations promptly.", "Pest issues caused by structural faults remain the landlord’s responsibility.", "Infestations due to neglect or lifestyle habits (e.g. excess rubbish) may be tenant liability."],
        p2: "We assist with ongoing pest control coordination and advise both parties on fair solutions when the cause is unclear." },
      { id: "mould", q: "What if mould appears?", h: "Mould", tag: "Page 39",
        p: "Mould is classified as a health hazard and must be addressed urgently.",
        li: ["Landlord: fix leaks, dampness, or ventilation faults that cause mould, and provide adequate airflow and extractor fans where required.", "Tenant: keep the property clean and well-ventilated (open windows, use fans), wipe condensation and prevent moisture buildup, and report mould early before it worsens."],
        p2: "Our goal is always balanced: protect the property, support tenant wellbeing, and stay fully aligned with current legislation." }
    ]
  },
  /* Chapter 7: Client Exclusives. Seven divisions as printed (Troy: no "coming next"). Loan Market becomes our Wealth Partners. */
  exclusives: {
    head: "It grows with you.",
    lede: "The best investment property experience doesn’t end with rent collection.",
    close: ["Together, they create an ecosystem of insight, action, and growth, all under one Ènvoque umbrella."],
    divs: [
      { id: "wealth", n: "01", name: "Wealth", page: "Page 42 and 43", colour: "#4A2A7A", accent: "#E4D2FA",
        line: "Our Wealth Division exists to give landlords more than reactive advice. It provides proactive momentum.",
        paras: ["Whether it’s building equity, accessing finance, or making tax-smart moves, this arm of Ènvoque supports your portfolio as a true investment class, not just a property.", "That’s where Ènvoque Wealth steps in. Your strategic partner designed to complement your Property Management journey."],
        lead: "They help you:",
        li: ["Unlock tax advantages through professional depreciation schedules (in partnership with BMT)", "Access tailored mortgage and refinancing support through our brokers (in partnership with our Wealth Partners)", "Book a portfolio strategy session to assess your growth options across multiple properties", "Align your asset performance with long-term lifestyle goals, not just today’s cash flow", "Flexible short-term funding access through our investor-aligned micro lending partnerships"],
        lead2: "Whether you’re:", li2: ["Holding for rental yield", "Planning renovations", "Expanding into a second or third property", "Refinancing to create leverage"],
        more: ["Ènvoque Wealth works alongside your Property Manager, Sales Agent, and Client Concierge to form a full-circle financial support structure. While your Investment Specialist handles operations, your Wealth Advisor identifies timing, tax, and capital opportunities, feeding strategy directly into your service. When it’s time to refinance, renovate, or sell, the plan is already in motion, not just starting from scratch.", "At Ènvoque, your Investment Specialist is your day-to-day specialist, guiding your asset with clarity, consistency, and care. But behind the scenes, your Wealth Advisor is watching the horizon, tracking market movement, identifying financial opportunities, and working in tandem with your Investment Specialist to unlock what’s next.", "This partnership isn’t transactional. It’s dynamic. Your Wealth Division doesn’t wait for you to ask. It anticipates your questions. From preparing for tax time with BMT to timing a refinance, to deciding whether to renew a lease or sell the property, these decisions are made together, not in isolation.", "While your PM ensures your asset runs efficiently, your Wealth Advisor ensures your strategy evolves intelligently."] },
      { id: "experience", n: "02", name: "Experience Services", page: "Pages 44 and 45", colour: "#0B6E73", accent: "#CDEFF0",
        line: "This is the operational heartbeat that supports everything we promise.",
        paras: ["The Ènvoque Experience Services team ensures that your investment is protected not only through care, but through execution. From trusted trades to concierge-style utility setup, this layer of our brand ensures quality control, precision, and ease, all behind the scenes.", "These services integrate seamlessly with your Investment Specialist, ensuring frictionless delivery, elevated beginnings, and consistent follow-through, from open home to exit report, and every moment in between."],
        lead: "It includes:", li: ["Trades & Services", "Utility Connections", "Concierge"],
        subs: [
          { h: "Trades & services", p: "This is more than a tradie network. It’s an ecosystem of trusted hands working behind the scenes to protect your asset and your peace of mind. Whether it’s a broken blind, a bathroom upgrade, or a full internal refresh, our trusted trade team is aligned to our pace, our culture, and your priorities. Our Trades Division works hand-in-hand with Property Managers, Sales Agents, and Client Concierge to ensure that presentation, performance, and timing are perfectly executed, whether for leasing, inspections, or market preparation.", p2: "With clear communication, quality outcomes, and attention to both detail and dignity, this team works side-by-side with our Investment Specialists to keep things seamless and stress-free, so your property feels cared for, not just maintained. From minor fixes to full-scale renovations, our team ensures:", li: ["Faster turnaround", "Quality control across trades", "Efficient project management", "Renovate-to-rent strategies"], p3: "This directly supports our Property Managers in reducing vacancy, lifting asset value, and creating seamless transition moments from lease to lease." },
          { h: "Utility connections", p: "Moving in should feel effortless. That’s why we’ve partnered to deliver our own white-labelled utility connection service, giving tenants a concierge-style experience the moment they say yes. It’s not just plug-and-play, it’s peace-of-mind. For landlords, that means happier tenants, quicker occupancy, and immediate activation of rent. For tenants, it means everything just works. Simple, fast, and thoughtful, because seamless beginnings create lasting impressions.", p2: "Our utility services onboarding team ensures tenants can connect gas, electricity, and broadband, reducing move-in friction and giving landlords:", li: ["Faster occupancy", "Happier tenants", "Immediate rent activation"], p3: "It also aligns with our ethos: smooth transitions, elevated beginnings, and stress-free service." },
          { h: "Concierge services", p: "Concierge at Ènvoque is your human gateway to the entire brand. This isn’t a front desk. It’s a curated connection experience. Our Concierge team exists to guide, refer, and elevate: ensuring that no matter your need, you’re connected to the right person, service, or division with intention and warmth. Whether it’s booking a wealth strategy session, confirming a styling consult, or helping you surprise your tenant with a LEGENDS experience, our Concierge is the touchpoint that makes every other service feel seamless, thoughtful, and synchronised. They track milestones, oversee gifting, and stay with you beyond the transaction. Because your experience deserves continuity. And your trust deserves a team that remembers.", p2: "The Concierge team ensures:", li: ["You’re always connected to the right person, fast", "No milestone is missed, from anniversaries to major transitions", "Gifting, experience packs, and emotional touchpoints feel personal, not generic", "Communication flows smoothly across divisions"], p3: "They transform service into experience, and experience into loyalty." }
        ] },
      { id: "development", n: "03", name: "Development", page: "Pages 46 and 47", colour: "#1F3A63", accent: "#CFE0F8",
        line: "Scaling your portfolio doesn’t have to mean leaving the Ènvoque ecosystem.",
        paras: ["Our Development Division exists for clients building duplexes, townhouses, boutique builds or mid-scale projects, offering support from concept to lease-out.", "Whether you’re unlocking land value or stepping into development for the first time, this division integrates directly with our Investment Specialist team, Wealth Advisors, and Sales Division to ensure every development becomes a home, every handover becomes a story, and every step of the process is cared for with the same style, clarity, and presence that defines our brand."],
        lead: "For landlords ready to scale, our Development Division offers end-to-end support for:", li: ["Feasibility studies", "Site acquisition", "DA/CC processes", "Project marketing and off-plan rollout", "Hand-over to PM for seamless leasing"],
        more: ["This means Ènvoque landlords can grow from single-property investors to multi-asset developers without ever leaving the brand.", "Your PM becomes the transition point, from build to tenant, all under one cohesive system."] },
      { id: "commercial", n: "04", name: "Commercial", page: "Page 48", colour: "#B4503F", accent: "#FFF6F2",
        line: "Commercial isn’t just bigger. It’s different.",
        paras: ["Our Commercial Division provides dedicated leadership across retail, office, medical, and mixed-use assets, giving you confidence that your lease structure, tenant profile, and risk planning are in good hands.", "Whether you’re a private landlord with a single retail site or a corporate owner scaling a portfolio, we keep your commercial management sharp, legally sound, and professionally represented.", "Our Commercial team works alongside Property Management, Sales, and Development to ensure your commercial strategy is aligned, agile, and expertly executed under one unified brand and voice."],
        lead: "Landlords with commercial assets benefit from a dedicated service line focused on:", li: ["Lease negotiation and strategy", "Commercial compliance", "Asset performance monitoring", "Vacancy minimisation"],
        more: ["Cross-managed by your Investment Specialist team and commercial lead, this ensures clients don’t need multiple agencies. Just one brand, fully aligned."] },
      { id: "sales", n: "05", name: "Residential Sales", page: "Page 49", colour: "#B3345F", accent: "#FCDEE8",
        line: "Whether your next move is selling your investment, upgrading your portfolio, or repositioning an asset, our Sales Division ensures you receive strategic advice with total brand continuity.",
        paras: ["No handover chaos. No disjointed messaging. Just a trusted, familiar team who knows your property, your goals, and your story.", "Our Sales team collaborates directly with your Property Manager, Wealth Advisor, and Client Concierge to deliver a smooth, emotionally intelligent, and data-driven campaign, so you’re not just going to market, you’re making a moment of it."],
        lead: "We specialise in:", li: ["Off-market and pre-market campaigns for existing clients", "On-market strategies with custom campaign pathways (auction, private treaty, E.O.I and many more)", "Styling, trade prep, and campaign readiness via our internal teams", "Seamless communication across your entire Ènvoque support team"],
        more: ["Our difference? We don’t pass you off. We carry you forward."] },
      { id: "holiday", n: "06", name: "Holiday Letting", page: "Page 49", colour: "#82570E", accent: "#FBE7B5",
        line: "Short stays. Long memories.",
        paras: ["Our Holiday Letting Division transforms lifestyle properties into high-performing, short-term assets without compromising care, quality, or control. Whether it’s a beach house, urban retreat, or seasonal luxury escape, we handle the guest journey from booking to cleaning with hotel-grade professionalism and human warmth.", "Holiday Letting collaborates with our PMs, Sales team, and Experience Division to ensure that even short-stay clients feel the consistency of our brand values, and owners feel secure, seen, and celebrated.", "Your PM team connects directly with our holiday letting crew to provide insight, continuity, and strategy, making sure you’re not just maximising yield, but offering something unforgettable."],
        lead: "Our short-stay and lifestyle rental service is perfect for:", li: ["Coastal and lifestyle assets", "Properties with seasonal appeal", "High-end executive apartments"],
        lead2: "We deliver:", li2: ["Premium guest experiences", "Owner dashboards and reporting", "Short- and mid-term flexibility", "Fast income activation between long-term leases"],
        more: ["For landlords looking to experiment with yield, diversify risk, or create lifestyle availability, this division offers flexibility and brand consistency."] }
    ]
  },
  /* Chapter 8: Behind the scenes and the Matrix. Copy from print p50 to 53. Matrix lists are NOT row-paired in print, so they are kept as two lists. */
  behind: {
    head: "How it works for you.",
    seen: "What you see as a landlord is just the beginning.",
    lede: "Behind the scenes, your Ènvoque team is operating with precision, care, and rhythm, ensuring your investment is not just managed, but advanced.",
    from: "From the moment your property is onboarded, we’re:",
    duties: [
      "Conducting macro and micro market reviews to ensure strategic positioning",
      "Monitoring legislation changes, compliance updates, and new landlord obligations",
      "Performing real-time profit and yield analysis to guide decisions before they’re needed",
      "Logging and tracking OH&S requirements for property safety and legal compliance",
      "Strategising tenant placement and rent positioning",
      "Coordinating trades to align with launch or upgrade timelines",
      "Running real-time compliance checks",
      "Documenting everything inside Ailo, from tenant notes to maintenance threads",
      "Tracking rent daily and managing arrears before they become problems",
      "Logging inspections with photos, notes, and pattern detection for repeat issues",
      "Reviewing your asset’s performance quietly, and bringing you the insight only when it matters most",
      "Tagging your property for future moments: EOFY prep, refinance windows, tax deductions, LEGENDS eligibility"
    ],
    unseen: "You may not see it all, but every part of Ènvoque is designed to work harmoniously, invisibly, and professionally on your behalf.",
    triad: ["We don’t just react. We anticipate.", "We don’t just report. We interpret.", "We don’t just manage. We lead."],
    matrixHead: "The matrix.",
    matrixSub: "Service comparison",
    matrixLede: "When choosing a property management partner, it’s not just about who collects the rent. It’s about who curates the experience.",
    matrixIntro: "Here’s how Ènvoque compares to the traditional model:",
    trad: { h: "Traditional property management", li: ["Focus on rent collection and routine tasks", "Siloed services, multiple handovers", "Minimal emotional or lifestyle connection", "Generic leasing, inspection and reporting tools", "Little to no integration with wealth-building strategy", "One-size-fits-all marketing and communication"] },
    way: { h: "The Ènvoque way", li: ["Emotionally intelligent, high-touch client experience (LEGENDS, Concierge)", "Fully integrated divisions (PM, Sales, Wealth, Trades, Holiday Letting, Commercial)", "Ailo-powered transparency (live rent view, instant comms, EOFY docs)", "Investor-first mindset: depreciation, lending, refinance, growth strategy", "Gifting, recognition and community moments that make you feel seen", "Property stewardship over property management"] },
    close: "Ènvoque isn’t just better. It’s different by design."
  },
  /* Chapter 9: Glossary and close (p54 to 56). 21 terms as printed; Ailo typo fixed; inspection frequency 6 monthly per Troy. */
  glossary: {
    head: "Premium landlord jargon.",
    sub: "Expanded glossary",
    lede: "The terms in real estate can feel foreign, especially if this is your first time leasing out a property. We’ve created this glossary to make sure you’re never left in the dark.",
    own: "This isn’t just industry language. It’s your language now, too.",
    terms: [
 {
  "t": "Ailo",
  "d": "Our live property portal where you can track rent, view maintenance, communicate, and download statements in real-time."
 },
 {
  "t": "Arrears",
  "d": "Rent that has not been paid on time. Ènvoque applies proactive, zero-tolerance procedures with respect and resolution."
 },
 {
  "t": "Break lease",
  "d": "When a tenant ends their lease before the agreed-upon end date. Fees may apply, and we manage this transition with speed and fairness."
 },
 {
  "t": "Bond",
  "d": "A security deposit paid by the tenant at the start of the lease, held by the NSW Rental Bond Board."
 },
 {
  "t": "Condition report",
  "d": "A legally required record of your property’s state at the start and end of the tenancy, used to protect your interest."
 },
 {
  "t": "Depreciation schedule",
  "d": "A tax document (often arranged via BMT) that allows you to claim deductions on the wear and tear of your property."
 },
 {
  "t": "EOFY statement",
  "d": "A full report provided at the end of financial year to support your tax claims and accounting."
 },
 {
  "t": "Fair wear & tear",
  "d": "The gradual deterioration of a property from normal use. This is not considered damage."
 },
 {
  "t": "LEGENDS program",
  "d": "Ènvoque’s signature recognition program that rewards respectful tenants and celebrates exceptional landlords."
 },
 {
  "t": "NCAT",
  "d": "NSW Civil and Administrative Tribunal. We represent you if there is a formal tenancy dispute."
 },
 {
  "t": "Notice to vacate",
  "d": "A written notice to end a tenancy, which must follow NSW legal guidelines."
 },
 {
  "t": "OH&S",
  "d": "Occupational Health & Safety. We help you ensure your property is safe, compliant, and legally protected."
 },
 {
  "t": "Proactive maintenance",
  "d": "Small, smart repairs and upgrades made before bigger issues develop, protecting your asset long term."
 },
 {
  "t": "Property Pulse report",
  "d": "A quarterly snapshot covering your asset’s health, market shifts, tenant performance, and opportunity flags."
 },
 {
  "t": "Rent review (price improvement)",
  "d": "A formal evaluation of your rental income compared to the current market. We manage this process and communicate all changes."
 },
 {
  "t": "Routine inspection",
  "d": "A 6 monthly property inspection where we check condition, maintenance, and tenant care. Photos and notes are provided."
 },
 {
  "t": "Sales appraisal",
  "d": "A valuation-style overview of your property’s sale potential, conducted if you’re exploring options to sell."
 },
 {
  "t": "Styling for rent",
  "d": "Optional service to help present your property in its best light to attract premium tenants."
 },
 {
  "t": "Tenant application",
  "d": "The screening process where prospective tenants are assessed before being recommended."
 },
 {
  "t": "Trust account",
  "d": "A regulated account where rent and bond monies are held, managed through Ailo for full compliance."
 },
 {
  "t": "Yield",
  "d": "The return you earn on your investment property, calculated from rental income relative to property value."
 }
],
    close: {
      site: "envoqueproperty.com.au",
      a: ["This isn’t just", "property", "management."],
      b: ["It’s investment stewardship,", "elevated."],
      p: "We believe landlords deserve respect, transparency, and service that reflects their vision, not just monthly rent summaries.",
      q: "Invest with intention. Partner with confidence. Leave a legacy.",
      seen: ["With Ènvoque,", "you’re seen."],
      r: ["Your asset is respected.", "Your goals are ours."]
    }
  }
};
