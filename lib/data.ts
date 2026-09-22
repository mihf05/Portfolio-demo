export type Project = {
  slug: string
  title: string
  client: string
  year: string
  discipline: string
  summary: string
  cover: string
  tags: string[]
  role: string[]
  timeline: string
  stack: string[]
  liveUrl?: string
  featured: boolean
  challenge: string
  approach: string[]
  outcome: string
  results: { value: string; label: string }[]
  gallery: { src: string; caption: string }[]
}

export const siteData = {
  personal: {
    name: "Jordan Ellis",
    firstName: "Jordan",
    initials: "JE",
    role: "Product Designer & Creative Developer",
    email: "hello@example.com",
    phone: "+1 (555) 014-2200",
    location: "Lisbon, PT — working worldwide",
    timezone: "WEST (UTC+1)",
    availability: "Taking on two projects for Q4",
    tagline: "I design calm interfaces for products that refuse to be boring.",
    intro:
      "Ten years of shaping brands, design systems and the front-ends that carry them. I work with small teams who care about the details nobody notices until they are missing.",
    bio: [
      "I started out building websites for local record shops and never really stopped. Today I partner with founders and product teams to turn fuzzy ambitions into interfaces people actually enjoy using.",
      "My work sits in the seam between design and engineering. I draw in Figma, but I ship in code — which means fewer handoffs, fewer surprises, and prototypes you can click on the same week we start.",
      "When I am not working you will find me printing risographs, running slowly, and collecting typefaces I will probably never use.",
    ],
    avatar: "/portrait.svg",
    resumeUrl: "/resume.pdf",
  },

  social: [
    { name: "Email", href: "mailto:hello@example.com" },
    { name: "GitHub", href: "https://github.com" },
    { name: "Dribbble", href: "https://dribbble.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Read.cv", href: "https://read.cv" },
  ],

  navigation: [
    { name: "Work", href: "/work" },
    { name: "About", href: "/about" },
    { name: "Journal", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],

  marquee: [
    "Brand systems",
    "Product design",
    "Design engineering",
    "Motion",
    "Art direction",
    "Design systems",
    "Webflow to Next.js",
    "Prototyping",
  ],

  clients: ["Northwind", "Halcyon", "Meridian Labs", "Fieldnote", "Orbit & Co", "Ostrom", "Paper Tiger"],

  stats: [
    { value: "10", suffix: "yrs", label: "Designing and shipping on the web" },
    { value: "60", suffix: "+", label: "Products launched with teams of 2–200" },
    { value: "4", suffix: "", label: "Design systems still in production" },
    { value: "2", suffix: "", label: "Awwwards honourable mentions" },
  ],

  services: [
    {
      title: "Brand & identity",
      description:
        "Naming, wordmarks, type systems and the rules that keep them coherent once a team of twenty starts using them.",
      deliverables: ["Visual identity", "Typography", "Brand guidelines", "Art direction"],
    },
    {
      title: "Product design",
      description:
        "End-to-end interface work: research, flows, high-fidelity screens and the unglamorous empty states that make a product feel finished.",
      deliverables: ["UX research", "Flows & wireframes", "UI design", "Usability testing"],
    },
    {
      title: "Design engineering",
      description:
        "I build what I draw. Accessible, fast React front-ends with a component library your engineers will not quietly rewrite.",
      deliverables: ["Next.js builds", "Design systems", "Motion", "Performance"],
    },
    {
      title: "Advisory",
      description:
        "Embedded design leadership for teams between hires — critique, hiring support, and a roadmap that survives contact with reality.",
      deliverables: ["Design audits", "Team coaching", "Hiring", "Roadmapping"],
    },
  ],

  process: [
    {
      title: "Listen",
      description: "A week of questions, existing research, analytics and interviews. No pixels yet — just a shared understanding of the problem.",
    },
    {
      title: "Frame",
      description: "We agree on what success looks like and what we are deliberately not building. Scope written down beats scope remembered.",
    },
    {
      title: "Make",
      description: "Short loops: sketch, design, build a real prototype, put it in front of someone. Repeat until it stops surprising us.",
    },
    {
      title: "Land",
      description: "Production-ready components, documentation and a handover session so the work keeps its shape long after I am gone.",
    },
  ],

  projects: [
    {
      slug: "northwind-banking",
      title: "A bank that finally explains itself",
      client: "Northwind",
      year: "2025",
      discipline: "Product design · Design engineering",
      summary:
        "Rebuilt a business banking dashboard around the three questions owners actually open it to answer.",
      cover: "/work/northwind.svg",
      tags: ["Fintech", "Design system", "Next.js"],
      role: ["Lead product designer", "Front-end"],
      timeline: "14 weeks, 2025",
      stack: ["Next.js", "TypeScript", "Tailwind", "Radix"],
      liveUrl: "https://example.com",
      featured: true,
      challenge:
        "Northwind's dashboard had grown one feature request at a time. Owners logged in to check cash position and ended up hunting through six tabs, so support handled thousands of questions the interface should have answered itself.",
      approach: [
        "Shadowed eleven business owners for a week and counted what they actually looked at — balance, what is landing this week, and what looks wrong.",
        "Rebuilt the information architecture around those three questions and let everything else live one level deeper.",
        "Shipped a component library alongside the redesign so the in-house team could keep building in the same language.",
      ],
      outcome:
        "The new dashboard launched to all customers over six weeks with no increase in support volume — then a steep drop as the obvious questions answered themselves.",
      results: [
        { value: "41%", label: "Fewer support tickets about balances" },
        { value: "2.4×", label: "Faster time to first useful action" },
        { value: "98", label: "Lighthouse accessibility score" },
      ],
      gallery: [
        { src: "/work/northwind-2.svg", caption: "Cash position, forecast and alerts on one screen." },
        { src: "/work/northwind-3.svg", caption: "The component library that shipped with it." },
      ],
    },
    {
      slug: "halcyon-identity",
      title: "An identity built for a decade of noise",
      client: "Halcyon",
      year: "2024",
      discipline: "Brand identity · Art direction",
      summary:
        "A calm, typographic identity for a climate research group who needed to be taken seriously by scientists and read easily by everyone else.",
      cover: "/work/halcyon.svg",
      tags: ["Brand", "Typography", "Editorial"],
      role: ["Art director", "Designer"],
      timeline: "9 weeks, 2024",
      stack: ["Figma", "Adobe Illustrator", "Framer"],
      featured: true,
      challenge:
        "Halcyon published genuinely important research in a template that made it look like a student project. Their credibility problem was a design problem.",
      approach: [
        "Built the identity from the data outwards: a chart style first, then the type system that had to sit beside it.",
        "Paired a workhorse grotesque with a high-contrast serif so reports read as editorial rather than academic.",
        "Wrote a 40-page guideline covering the cases that actually break — long names, dense tables, bad projector colour.",
      ],
      outcome:
        "The first report in the new system was picked up by three national outlets, and the team now produces publications without design support.",
      results: [
        { value: "3×", label: "Increase in report downloads" },
        { value: "40pp", label: "Guidelines the team actually uses" },
        { value: "0", label: "Designers needed per publication" },
      ],
      gallery: [
        { src: "/work/halcyon-2.svg", caption: "Report covers across the first publication year." },
        { src: "/work/halcyon-3.svg", caption: "Chart and colour system for dense data." },
      ],
    },
    {
      slug: "fieldnote-app",
      title: "Field research without the clipboard",
      client: "Fieldnote",
      year: "2024",
      discipline: "Product design · Motion",
      summary:
        "An offline-first mobile tool for ecologists recording surveys in places with no signal and a lot of rain.",
      cover: "/work/fieldnote.svg",
      tags: ["Mobile", "Offline-first", "Motion"],
      role: ["Product designer"],
      timeline: "11 weeks, 2024",
      stack: ["React Native", "Figma", "Rive"],
      featured: true,
      challenge:
        "Surveys were recorded on paper and typed up days later. Every existing app assumed a connection, two free hands, and dry weather.",
      approach: [
        "Designed for the worst case first: gloved thumbs, one hand, bright sun, no signal for eight hours.",
        "Made sync state a first-class part of the interface so nobody has to wonder whether their morning survived.",
        "Used motion sparingly — only to confirm a record was captured, which is the one thing people need to trust.",
      ],
      outcome:
        "Rolled out across four research stations in a season. Records now reach the database the same day instead of the following week.",
      results: [
        { value: "6 days", label: "Cut from record-to-database time" },
        { value: "92%", label: "Of surveys captured in-app by month two" },
        { value: "1-hand", label: "Every primary task, by design" },
      ],
      gallery: [
        { src: "/work/fieldnote-2.svg", caption: "Capture flow designed for gloves and glare." },
        { src: "/work/fieldnote-3.svg", caption: "Sync states that survive a day without signal." },
      ],
    },
    {
      slug: "meridian-systems",
      title: "One design system, nine product teams",
      client: "Meridian Labs",
      year: "2023",
      discipline: "Design systems · Design engineering",
      summary:
        "Consolidated nine divergent front-ends into a single accessible component library without stopping the roadmap.",
      cover: "/work/meridian.svg",
      tags: ["Design system", "Accessibility", "React"],
      role: ["Design system lead"],
      timeline: "8 months, 2023",
      stack: ["React", "TypeScript", "Storybook", "Tokens Studio"],
      featured: false,
      challenge:
        "Nine teams had produced nine button components, four date pickers and a lot of quiet disagreement about grey.",
      approach: [
        "Audited every interface in production and published the inventory internally — the mess was the argument.",
        "Shipped tokens before components so teams got value in week two, not month six.",
        "Ran a weekly open critique where any engineer could push back on the system in public.",
      ],
      outcome:
        "Adoption reached eight of nine teams within two quarters, with the ninth migrating as part of its own rewrite.",
      results: [
        { value: "9→1", label: "Component libraries in production" },
        { value: "AA+", label: "WCAG conformance across components" },
        { value: "31%", label: "Less front-end code shipped per feature" },
      ],
      gallery: [
        { src: "/work/meridian-2.svg", caption: "Token architecture across themes and brands." },
        { src: "/work/meridian-3.svg", caption: "Documentation built into the review workflow." },
      ],
    },
    {
      slug: "orbit-commerce",
      title: "A storefront that loads before you blink",
      client: "Orbit & Co",
      year: "2023",
      discipline: "Design engineering · Performance",
      summary:
        "Rebuilt an independent retailer's storefront on the edge and cut the time from tap to product in half.",
      cover: "/work/orbit.svg",
      tags: ["E-commerce", "Performance", "Next.js"],
      role: ["Designer", "Engineer"],
      timeline: "7 weeks, 2023",
      stack: ["Next.js", "Shopify", "Vercel"],
      featured: false,
      challenge:
        "Mobile shoppers abandoned the old storefront before the first image appeared. Every new marketing script made it worse.",
      approach: [
        "Set a performance budget on day one and treated it as a design constraint, not an engineering afterthought.",
        "Redesigned product pages around a single decisive image and a price you can see without scrolling.",
        "Moved rendering to the edge and dropped third-party scripts that could not justify their weight.",
      ],
      outcome:
        "Launched ahead of the holiday season with the fastest storefront the team had ever run.",
      results: [
        { value: "1.1s", label: "Largest contentful paint on 4G" },
        { value: "+24%", label: "Mobile conversion rate" },
        { value: "−63%", label: "JavaScript shipped per page" },
      ],
      gallery: [
        { src: "/work/orbit-2.svg", caption: "Product pages designed around one decisive image." },
        { src: "/work/orbit-3.svg", caption: "Performance budget tracked on every pull request." },
      ],
    },
    {
      slug: "ostrom-editorial",
      title: "A publication that reads like paper",
      client: "Ostrom",
      year: "2022",
      discipline: "Editorial · Front-end",
      summary:
        "A long-form publishing platform with a reading experience good enough to keep people off the print edition.",
      cover: "/work/ostrom.svg",
      tags: ["Editorial", "Typography", "CMS"],
      role: ["Designer", "Front-end"],
      timeline: "10 weeks, 2022",
      stack: ["Next.js", "Sanity", "Variable fonts"],
      featured: false,
      challenge:
        "Ostrom's essays were excellent and nearly unreadable on screen: tight measure, grey-on-grey, ads in the gutter.",
      approach: [
        "Rebuilt the type scale around a comfortable measure and a baseline grid that survives images and pull quotes.",
        "Gave editors real layout tools in the CMS instead of a wall of rich-text and hope.",
        "Made dark mode a designed state rather than an inverted accident.",
      ],
      outcome:
        "Average read time nearly doubled, and the print edition now follows the web layout rather than the other way around.",
      results: [
        { value: "+86%", label: "Average time on article" },
        { value: "7 min", label: "Median read, up from 4" },
        { value: "100", label: "Lighthouse best-practices score" },
      ],
      gallery: [
        { src: "/work/ostrom-2.svg", caption: "The type scale, from caption to cover headline." },
        { src: "/work/ostrom-3.svg", caption: "Editor layout tools inside the CMS." },
      ],
    },
  ] as Project[],

  experience: [
    {
      role: "Independent designer & design engineer",
      company: "Self-employed",
      period: "2020 — now",
      description: "Partnering with founders and product teams on brand, product and the front-ends that carry them.",
    },
    {
      role: "Design lead",
      company: "Meridian Labs",
      period: "2017 — 2020",
      description: "Built and led a four-person product design team; owned the design system across nine product squads.",
    },
    {
      role: "Senior product designer",
      company: "Paper Tiger",
      period: "2015 — 2017",
      description: "Shipped consumer apps for media clients, mostly at the intersection of editorial and interface.",
    },
    {
      role: "Designer",
      company: "Studio Ostrom",
      period: "2013 — 2015",
      description: "Identity and web work for cultural institutions, plus a lot of late-night print production.",
    },
  ],

  testimonials: [
    {
      quote:
        "Jordan asked the questions our team had been avoiding for a year, then quietly answered most of them in the first prototype.",
      name: "Priya Raman",
      role: "VP Product, Northwind",
    },
    {
      quote:
        "The rare designer who hands you a repository instead of a folder of screenshots. Our engineers stopped dreading handoff.",
      name: "Tomas Lindgren",
      role: "CTO, Meridian Labs",
    },
    {
      quote:
        "Our reports finally look as serious as the research inside them. Two journalists mentioned the charts before the findings.",
      name: "Dr. Amara Osei",
      role: "Research Director, Halcyon",
    },
    {
      quote:
        "Fast, calm, and honest about what we should not build. That last part saved us a quarter.",
      name: "Lena Fischer",
      role: "Founder, Fieldnote",
    },
  ],

  faqs: [
    {
      question: "How do you price work?",
      answer:
        "Fixed price per phase, agreed before anything starts. You get a number and a scope, not an hourly meter running in the background.",
    },
    {
      question: "Do you work with in-house teams?",
      answer:
        "Most of the time, yes. I am usually embedded alongside your product and engineering people rather than working in a sealed studio.",
    },
    {
      question: "Can you build as well as design?",
      answer:
        "That is the point of hiring me. Production React and Next.js are part of the deliverable on most projects.",
    },
    {
      question: "What is the smallest project you take?",
      answer:
        "A two-week design sprint or an audit. Anything shorter and you are paying mostly for the ramp-up.",
    },
  ],

  posts: [
    {
      slug: "designing-for-the-worst-case",
      title: "Designing for the worst case first",
      excerpt:
        "Gloves, glare and no signal. Why the edge case should set the layout instead of arriving as a bug report in week nine.",
      date: "2025-08-14",
      readTime: "6 min read",
      category: "Process",
      cover: "/work/fieldnote.svg",
      body: [
        "Most interfaces are designed in a warm room, on a large screen, with a fast connection and two free hands. Almost none are used that way.",
        "The habit worth building is simple: before drawing the happy path, write down the three hardest conditions the product will meet in the wild, and design the primary task under those conditions. The comfortable version comes for free afterwards. The reverse never does.",
        "On Fieldnote this meant one-handed capture, offline by default, and sync state visible without asking for it. Those constraints did not make the app uglier. They made every screen shorter.",
        "The side effect is political as much as practical. Once the worst case is in the first prototype, nobody has to argue for it in week nine — it is already the thing everyone has been looking at.",
      ],
    },
    {
      slug: "tokens-before-components",
      title: "Ship tokens before components",
      excerpt:
        "Design systems fail in the gap between kickoff and first value. Tokens close it in a fortnight.",
      date: "2025-06-02",
      readTime: "8 min read",
      category: "Design systems",
      cover: "/work/meridian.svg",
      body: [
        "The standard design system plan front-loads six months of component work before anyone outside the team sees a benefit. By month four, the roadmap has eaten it.",
        "Tokens invert that. Colour, type, spacing and radius can land in a fortnight, apply to code teams already own, and make the next argument — about components — much easier to have.",
        "At Meridian we published the token set in week two and let teams adopt it piecemeal. By the time we shipped the first components, eight teams were already speaking the same visual language, so the components read as a convenience rather than a mandate.",
        "Start with the smallest thing that changes what people see. Authority in a design system is earned in public.",
      ],
    },
    {
      slug: "the-case-for-boring-motion",
      title: "The case for boring motion",
      excerpt:
        "Animation should confirm something happened. Everything past that is a tax on the person using your product.",
      date: "2025-04-21",
      readTime: "5 min read",
      category: "Craft",
      cover: "/work/halcyon.svg",
      body: [
        "Motion has one reliable job: to tell you that the thing you did worked, and where the result went. Almost every other use is decoration paid for by everybody who opens the page more than once.",
        "The test I use is the hundredth-time test. Delightful on first visit is easy. Tolerable on the hundredth visit is design.",
        "Practically: keep transitions under 250ms, animate position and opacity rather than layout, and respect reduced-motion as a real preference instead of an accessibility checkbox.",
        "Boring motion ages well. That is the whole argument.",
      ],
    },
  ],
}

export const featuredProjects = siteData.projects.filter((p) => p.featured)

export function getProject(slug: string) {
  return siteData.projects.find((p) => p.slug === slug)
}

export function getPost(slug: string) {
  return siteData.posts.find((p) => p.slug === slug)
}
