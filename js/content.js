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
      close: ["A great tenancy begins with a thoughtful match.", "We don’t rush it. We get it right."] }
  ]
};
