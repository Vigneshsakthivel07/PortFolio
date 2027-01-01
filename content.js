/**
 * ============================================================================
 *  DYNAMIC PORTFOLIO DATA  —  content.js
 * ============================================================================
 *  ALL personal info, sections, links, projects, themes, and hero guides live
 *  here. Nothing personal is hard-coded in index.html.
 *
 *  HOW IT GROWS:
 *  - Add/reorder sections inside `sections` -> navigation, colors, hero guide,
 *    and animations update automatically.
 *  - Set `visible: false` to hide any section without deleting its data.
 *  - Empty strings, empty arrays, or missing links are hidden automatically.
 *  - Supported section types:
 *      "hero" | "text" | "timeline" | "cards" | "badges" |
 *      "gallery" | "links" | "contact"
 *
 *  ----------------------------------------------------------------------------
 *  EXAMPLE 1 — ADDING A NEW PROJECT (paste inside the "projects" section's `items`):
 *  ----------------------------------------------------------------------------
 *  {
 *    title: "My New Project",
 *    date: "Jan 2027",
 *    subtitle: "Full-Stack Web App",
 *    description: "Short summary of what the project solves and how it works.",
 *    tags: ["Java", "Spring Boot", "PostgreSQL"],
 *    links: [
 *      { label: "GitHub", url: "https://github.com/Vigneshsakthivel07/My-New-Project", icon: "github" },
 *      { label: "Live Demo", url: "https://example.com", icon: "external" }
 *    ],
 *    highlight: "Featured" // Optional small comic corner badge
 *  }
 *
 *  ----------------------------------------------------------------------------
 *  EXAMPLE 2 — ADDING A NEW SECTION (paste anywhere inside `sections`):
 *  ----------------------------------------------------------------------------
 *  {
 *    id: "workshops",
 *    navLabel: "Workshops",
 *    kicker: "Issue #10 • Training",
 *    title: "Workshops & Talks",
 *    subtitle: "Hands-on sessions and technical talks attended or hosted.",
 *    type: "timeline",          // Any supported type listed above
 *    theme: "emerald",          // "crimson" | "cobalt" | "emerald" | "gold" OR { from: "#...", to: "#..." }
 *    heroGuide: "chronox",      // Pick any key from `heroes` below
 *    visible: true,
 *    items: [
 *      {
 *        title: "Cloud Architecture Bootcamp",
 *        organization: "Tech Community",
 *        period: "Feb 2027",
 *        description: "Built serverless pipelines and automated deployments.",
 *        tags: ["AWS", "Serverless"]
 *      }
 *    ]
 *  }
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Vignesh Sakthivel — Software Developer Portfolio",
    brandName: "Vignesh",
    brandSuffix: "Origin",
    brandEmblem: "solaris",
    introStamp: "ORIGIN ISSUE #01",
    introTitle: "Vignesh Sakthivel",
    introSubtitle: "Software Developer • Java • Cloud • AI/ML",
    footerTagline: "Built as an expanding comic-cinema engineering portfolio.",
    copyrightName: "Vignesh Sakthivel",
    defaultShowMoreCount: 6,
    enableClickBursts: true,
    burstWords: ["ZAP!", "POW!", "FLASH!", "BOOM!", "SPARK!"],
  },

  /**
   * Shifting theme gradients used by sections.
   * Assign a preset name (e.g. "crimson") or a custom object { from, to, glow }.
   */
  themePresets: {
    crimson: {
      name: "Crimson Flame",
      from: "#e63946",
      to: "#ff6b00",
      glow: "rgba(255, 84, 38, 0.42)",
    },
    cobalt: {
      name: "Cobalt Pulse",
      from: "#2563eb",
      to: "#7c3aed",
      glow: "rgba(99, 102, 241, 0.42)",
    },
    emerald: {
      name: "Emerald Surge",
      from: "#059669",
      to: "#06b6d4",
      glow: "rgba(6, 182, 212, 0.4)",
    },
    gold: {
      name: "Solar Gold",
      from: "#f59e0b",
      to: "#ec4899",
      glow: "rgba(245, 158, 11, 0.4)",
    },
  },

  /**
   * Original superhero guides (one distinct guide & effect per section).
   * Emblems are rendered as original inline SVG art in script.js.
   */
  heroes: {
    solaris: {
      name: "Solaris",
      role: "Origin Guide",
      power: "Photon Surge",
      effect: "sparks",
      emblem: "solaris",
      tagline: "High-energy launch sequence",
    },
    voltara: {
      name: "Voltara",
      role: "Identity Guide",
      power: "Arc Field",
      effect: "pulse",
      emblem: "voltara",
      tagline: "Precision under pressure",
    },
    chronox: {
      name: "Chronox",
      role: "Timeline Guide",
      power: "Temporal Flux",
      effect: "orbit",
      emblem: "chronox",
      tagline: "Tracking every milestone",
    },
    helix: {
      name: "Helix",
      role: "Experience Guide",
      power: "Kinetic Link",
      effect: "bolts",
      emblem: "helix",
      tagline: "Systems built in motion",
    },
    vulcanix: {
      name: "Vulcanix",
      role: "Build Guide",
      power: "Plasma Craft",
      effect: "burst",
      emblem: "vulcanix",
      tagline: "Forging scalable code",
    },
    prismara: {
      name: "Prismara",
      role: "Arsenal Guide",
      power: "Spectrum Shift",
      effect: "matrix",
      emblem: "prismara",
      tagline: "Full-spectrum engineering stack",
    },
    astraea: {
      name: "Astraea",
      role: "Honors Guide",
      power: "Starfall Crest",
      effect: "sparks",
      emblem: "astraea",
      tagline: "Proven in competition",
    },
    cipheron: {
      name: "Cipheron",
      role: "Vault Guide",
      power: "Quantum Seal",
      effect: "shield",
      emblem: "cipheron",
      tagline: "Verified credentials",
    },
    polyvox: {
      name: "Polyvox",
      role: "Signal Guide",
      power: "Resonance Wave",
      effect: "aurora",
      emblem: "polyvox",
      tagline: "Bridging worlds & languages",
    },
    beacon: {
      name: "Beacon",
      role: "Comms Guide",
      power: "Signal Flare",
      effect: "pulse",
      emblem: "beacon",
      tagline: "Open channel for collaboration",
    },
    // Guides for future-ready hidden sections
    scribe: {
      name: "Scribe-X",
      role: "Journal Guide",
      power: "Ink Nova",
      effect: "aurora",
      emblem: "scribe",
      tagline: "Notes from the lab",
    },
    vault: {
      name: "Keystone",
      role: "Archive Guide",
      power: "Prism Vault",
      effect: "shield",
      emblem: "vault",
      tagline: "Visual credential showcase",
    },
    titan: {
      name: "Apex Nine",
      role: "Arena Guide",
      power: "Shockwave",
      effect: "burst",
      emblem: "titan",
      tagline: "Built for hackathon sprints",
    },
    oracle: {
      name: "Lumis",
      role: "Voice Guide",
      power: "Echo Mirror",
      effect: "orbit",
      emblem: "oracle",
      tagline: "Words from collaborators",
    },
    metric: {
      name: "Vector-7",
      role: "Telemetry Guide",
      power: "Data Stream",
      effect: "matrix",
      emblem: "metric",
      tagline: "Live engineering metrics",
    },
    reel: {
      name: "Kinetix",
      role: "Cinema Guide",
      power: "Frame Shift",
      effect: "bolts",
      emblem: "reel",
      tagline: "Demos & walkthroughs",
    },
  },

  /**
   * Ordered list of portfolio sections.
   * Reorder, toggle `visible`, or add new sections — everything updates automatically.
   */
  sections: [
    /* ----------------------------------------------------------------------
     * 1. HERO
     * -------------------------------------------------------------------- */
    {
      id: "hero",
      navLabel: "Home",
      type: "hero",
      theme: "crimson",
      heroGuide: "solaris",
      visible: true,
      items: [
        {
          kicker: "Issue #01 • Origin Story",
          name: "Vignesh Sakthivel",
          role: "Software Developer | Java | Cloud | AI/ML",
          location: "Tiruppur, Tamil Nadu, India",
          summary:
            "Building database-driven, efficient, and scalable software across Java, Cloud, DSA, and AI/ML.",
          primaryAction: {
            label: "View Resume",
            url: "assets/Resume_Vignesh_Sakthivel.pdf",
            icon: "download",
          },
          secondaryAction: {
            label: "Explore Projects",
            url: "#projects",
            icon: "arrowDown",
          },
          highlights: [
            { label: "CGPA", value: "9.11 / 10" },
            { label: "LeetCode", value: "500+" },
            { label: "GeeksforGeeks", value: "700+" },
          ],
          quickLinks: [
            {
              label: "LinkedIn",
              url: "https://linkedin.com/in/vigneshsakthivel07",
              icon: "linkedin",
            },
            {
              label: "GitHub",
              url: "https://github.com/Vigneshsakthivel07",
              icon: "github",
            },
            {
              label: "LeetCode (500+)",
              url: "https://leetcode.com/u/Omniverse_001/",
              icon: "code",
            },
            {
              label: "GeeksforGeeks (700+)",
              url: "https://geeksforgeeks.org/profile/vignesh3otj",
              icon: "trophy",
            },
          ],
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 2. ABOUT
     * -------------------------------------------------------------------- */
    {
      id: "about",
      navLabel: "About",
      kicker: "Issue #02 • Profile",
      title: "About Me",
      subtitle: "Engineering mindset & core mission",
      type: "text",
      theme: "cobalt",
      heroGuide: "voltara",
      visible: true,
      items: [
        {
          heading: "The Developer Behind the Code",
          body: "IT undergraduate with hands-on experience in Java, DSA, AWS and AI/ML, building database-driven, efficient and scalable software.",
          tags: ["Java", "DSA", "AWS", "AI/ML", "Data Science"],
          meta: [
            { label: "Location", value: "Tiruppur, Tamil Nadu, India" },
            { label: "Degree", value: "B.Tech IT (Honors in Data Science)" },
            { label: "Institution", value: "Kongu Engineering College" },
          ],
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 3. EDUCATION
     * -------------------------------------------------------------------- */
    {
      id: "education",
      navLabel: "Education",
      kicker: "Issue #03 • Training Arc",
      title: "Education",
      subtitle: "Academic foundation and specialization",
      type: "timeline",
      theme: "emerald",
      heroGuide: "chronox",
      visible: true,
      items: [
        {
          title: "B.Tech Information Technology (Honors in Data Science)",
          organization: "Kongu Engineering College",
          period: "2024 – 2028",
          badge: "CGPA 9.11 / 10",
          description:
            "Pursuing B.Tech IT with Honors in Data Science. Current semester GPA: 8.58.",
          tags: ["CGPA 9.11/10", "Current Semester GPA 8.58", "Honors in Data Science"],
        },
        {
          title: "HSC & SSLC",
          organization: "GHSS Koduvai",
          period: "2022 – 2024",
          badge: "HSC 88.83%",
          description: "HSC (2024): 88.83% | SSLC (2022): 80.6%.",
          tags: ["HSC 2024: 88.83%", "SSLC 2022: 80.6%"],
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 4. INTERNSHIPS
     * -------------------------------------------------------------------- */
    {
      id: "internships",
      navLabel: "Experience",
      kicker: "Issue #04 • Field Missions",
      title: "Internships",
      subtitle: "Hands-on industry and research experience",
      type: "timeline",
      theme: "gold",
      heroGuide: "helix",
      visible: true,
      items: [
        {
          title: "AI and ML Intern",
          organization: "Indian Institute of Computing and Technology",
          period: "Dec 2026 – Present",
          badge: "Active",
          description:
            "Working across Python, Data Science, Neural Networks, and Cybersecurity.",
          tags: ["Python", "Data Science", "Neural Networks", "Cybersecurity"],
        },
        {
          title: "Software Development Intern",
          organization: "Right Angle Solutions",
          period: "Jul 2025",
          badge: "Cloud & Backend",
          description:
            "Hands-on experience with AWS EC2, S3, RDS, SQS, SNS, Lambda, backend automation, and maintenance.",
          tags: ["AWS EC2", "S3", "RDS", "SQS", "SNS", "Lambda", "Backend Automation"],
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 5. PROJECTS
     * -------------------------------------------------------------------- */
    {
      id: "projects",
      navLabel: "Projects",
      kicker: "Issue #05 • Featured Builds",
      title: "Projects",
      subtitle: "Interactive builds — filter by technology stack",
      type: "cards",
      theme: "crimson",
      heroGuide: "vulcanix",
      visible: true,
      layoutOptions: {
        enableFilters: true,
        initialCount: 6,
      },
      items: [
        {
          title: "UMS Console",
          date: "Dec 2026",
          subtitle: "Java • DAO CRUD Application",
          description:
            "Console-based management application built with Java, JDBC, and MySQL following the DAO CRUD pattern.",
          tags: ["Java", "JDBC", "MySQL", "DAO"],
          highlight: "Console App",
          links: [
            {
              label: "GitHub Repo",
              url: "https://github.com/Vigneshsakthivel07/UMS-Console",
              icon: "github",
            },
          ],
        },
        {
          title: "Query Bomb Detector",
          date: "Dec 2026",
          subtitle: "SQL Analysis Tool",
          description: "Finds risky, resource-heavy SQL queries before they impact performance.",
          tags: ["SQL", "Analysis", "Performance"],
          highlight: "Analyzer",
          links: [
            {
              label: "GitHub Repo",
              url: "https://github.com/Vigneshsakthivel07/Query-Bomb-Detector",
              icon: "github",
            },
          ],
        },
        {
          title: "LRU Cache Management",
          date: "Jun 2026",
          subtitle: "Data Structures & Algorithms",
          description:
            "LRU cache implementation achieving O(1) average time complexity using hashing and a doubly linked list.",
          tags: ["DSA", "Hashing", "Doubly Linked List", "O(1)"],
          highlight: "Core DSA",
          links: [
            {
              label: "GitHub Repo",
              url: "https://github.com/Vigneshsakthivel07/LRU-Cache-Management",
              icon: "github",
            },
          ],
        },
        {
          title: "Gift Shop Management",
          date: "Oct 2025",
          subtitle: "Desktop Inventory & Billing",
          description:
            "Inventory and billing management application developed with Java Swing, JDBC, and MySQL.",
          tags: ["Java Swing", "JDBC", "MySQL", "Desktop"],
          highlight: "Swing GUI",
          links: [
            {
              label: "GitHub Repo",
              url: "https://github.com/Vigneshsakthivel07/Giftshop-Management",
              icon: "github",
            },
          ],
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 6. SKILLS
     * -------------------------------------------------------------------- */
    {
      id: "skills",
      navLabel: "Skills",
      kicker: "Issue #06 • Power Arsenal",
      title: "Skills & Tech Stack",
      subtitle: "Core languages, frameworks, databases, tools, and domains",
      type: "badges",
      theme: "cobalt",
      heroGuide: "prismara",
      visible: true,
      items: [
        { label: "Java", category: "Languages" },
        { label: "C", category: "Languages" },
        { label: "Python", category: "Languages" },
        { label: "SQL", category: "Languages" },

        { label: "FastAPI", category: "Frameworks & Libraries" },
        { label: "Streamlit", category: "Frameworks & Libraries" },
        { label: "scikit-learn", category: "Frameworks & Libraries" },
        { label: "JDBC", category: "Frameworks & Libraries" },

        { label: "MySQL", category: "Databases" },
        { label: "Oracle", category: "Databases" },
        { label: "PostgreSQL", category: "Databases" },
        { label: "MongoDB", category: "Databases" },

        { label: "AWS", category: "Cloud & Tools" },
        { label: "Maven", category: "Cloud & Tools" },
        { label: "Git", category: "Cloud & Tools" },
        { label: "GitHub", category: "Cloud & Tools" },
        { label: "IntelliJ IDEA", category: "Cloud & Tools" },
        { label: "VS Code", category: "Cloud & Tools" },

        { label: "DSA", category: "Core Domains" },
        { label: "OOP", category: "Core Domains" },
        { label: "Cloud Computing", category: "Core Domains" },
        { label: "AI/ML", category: "Core Domains" },
      ],
    },

    /* ----------------------------------------------------------------------
     * 7. ACHIEVEMENTS
     * -------------------------------------------------------------------- */
    {
      id: "achievements",
      navLabel: "Achievements",
      kicker: "Issue #07 • Hall of Triumphs",
      title: "Achievements",
      subtitle: "Competitions, recognitions, and milestones",
      type: "cards",
      theme: "gold",
      heroGuide: "astraea",
      visible: true,
      layoutOptions: {
        enableFilters: false,
        initialCount: 8,
        columns: 2,
      },
      items: [
        {
          title: "SIH Internal Rounds",
          subtitle: "Smart India Hackathon",
          description: "Selected twice in SIH internal rounds.",
          highlight: "2× Selected",
          tags: ["Hackathon", "Innovation"],
        },
        {
          title: "Odoo Hackathon 2026 Finalist",
          subtitle: "Gandhinagar",
          description: "Reached the finals of Odoo Hackathon 2026 in Gandhinagar.",
          highlight: "Finalist",
          tags: ["Hackathon", "2026"],
        },
        {
          title: "Elite PACC Student",
          subtitle: "First Batch",
          description: "Recognized as an Elite PACC Student in the first batch.",
          highlight: "First Batch",
          tags: ["Recognition"],
        },
        {
          title: "Intra-College Cricket Champions",
          subtitle: "Fresh Fusion 2024",
          description: "Part of the winning team at Fresh Fusion 2024.",
          highlight: "Champion",
          tags: ["Sports", "2024"],
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 8. CERTIFICATIONS
     * -------------------------------------------------------------------- */
    {
      id: "certifications",
      navLabel: "Certs",
      kicker: "Issue #08 • Verified Seals",
      title: "Certifications",
      subtitle: "Official credentials and completed coursework",
      type: "cards",
      theme: "emerald",
      heroGuide: "cipheron",
      visible: true,
      layoutOptions: {
        enableFilters: false,
        initialCount: 6,
        columns: 2,
      },
      items: [
        {
          title: "Oracle Certified Professional: Java SE 21 Developer",
          subtitle: "Oracle",
          description: "Professional-level certification covering modern Java SE 21 development.",
          highlight: "Certified",
          tags: ["Java", "Oracle"],
        },
        {
          title: "Demystifying Networks",
          subtitle: "NPTEL",
          description: "Completed NPTEL certification course on computer networks.",
          highlight: "NPTEL",
          tags: ["Networking"],
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 9. LANGUAGES
     * -------------------------------------------------------------------- */
    {
      id: "languages",
      navLabel: "Languages",
      kicker: "Issue #09 • Communication",
      title: "Languages",
      subtitle: "Read and write proficiency",
      type: "badges",
      theme: "cobalt",
      heroGuide: "polyvox",
      visible: true,
      items: [
        { label: "English", value: "Read & Write" },
        { label: "Tamil", value: "Read & Write" },
        { label: "Hindi", value: "Read & Write" },
      ],
    },

    /* ----------------------------------------------------------------------
     * 10. LINKS & PROFILES
     * -------------------------------------------------------------------- */
    {
      id: "profiles",
      navLabel: "Profiles",
      kicker: "Issue #10 • Command Links",
      title: "Coding & Social Profiles",
      subtitle: "Connect, review code, or inspect problem-solving streaks",
      type: "links",
      theme: "crimson",
      heroGuide: "solaris",
      visible: true,
      items: [
        {
          label: "LinkedIn",
          handle: "in/vigneshsakthivel07",
          url: "https://linkedin.com/in/vigneshsakthivel07",
          icon: "linkedin",
        },
        {
          label: "GitHub",
          handle: "Vigneshsakthivel07",
          url: "https://github.com/Vigneshsakthivel07",
          icon: "github",
        },
        {
          label: "LeetCode",
          handle: "Omniverse_001",
          badge: "500+",
          url: "https://leetcode.com/u/Omniverse_001/",
          icon: "code",
        },
        {
          label: "GeeksforGeeks",
          handle: "vignesh3otj",
          badge: "700+",
          url: "https://geeksforgeeks.org/profile/vignesh3otj",
          icon: "trophy",
        },
        {
          label: "Resume PDF",
          handle: "Resume_Vignesh_Sakthivel.pdf",
          url: "assets/Resume_Vignesh_Sakthivel.pdf",
          icon: "download",
        },
      ],
    },

    /* ----------------------------------------------------------------------
     * 11. CONTACT
     * -------------------------------------------------------------------- */
    {
      id: "contact",
      navLabel: "Contact",
      kicker: "Issue #11 • Signal Beacon",
      title: "Get In Touch",
      subtitle: "Direct channels for roles, internships, and collaborations",
      type: "contact",
      theme: "gold",
      heroGuide: "beacon",
      visible: true,
      items: [
        {
          email: "vigneshsakthivel004@gmail.com",
          phone: "+91 7010797382",
          location: "Tiruppur, Tamil Nadu, India",
          availabilityNote: "Send a message directly via email or reach out on LinkedIn.",
        },
      ],
    },

    /* ======================================================================
     * FUTURE-READY SECTIONS (visible: false — flip to true when ready!)
     * ====================================================================== */
    {
      id: "blog",
      navLabel: "Blog",
      kicker: "Future Issue • Journal",
      title: "Blog & Write-Ups",
      subtitle: "Technical articles, lessons learned, and project deep dives",
      type: "cards",
      theme: "cobalt",
      heroGuide: "scribe",
      visible: false,
      layoutOptions: { enableFilters: true, initialCount: 6 },
      items: [],
    },
    {
      id: "certificates-gallery",
      navLabel: "Cert Gallery",
      kicker: "Future Issue • Vault",
      title: "Certificates Gallery",
      subtitle: "Visual archive of earned certificates and badges",
      type: "gallery",
      theme: "emerald",
      heroGuide: "vault",
      visible: false,
      items: [],
    },
    {
      id: "hackathons",
      navLabel: "Hackathons",
      kicker: "Future Issue • Arena",
      title: "Hackathons",
      subtitle: "Sprint builds, team challenges, and demo days",
      type: "timeline",
      theme: "crimson",
      heroGuide: "titan",
      visible: false,
      items: [],
    },
    {
      id: "testimonials",
      navLabel: "Testimonials",
      kicker: "Future Issue • Voices",
      title: "Testimonials",
      subtitle: "Feedback from mentors, teammates, and collaborators",
      type: "cards",
      theme: "gold",
      heroGuide: "oracle",
      visible: false,
      layoutOptions: { enableFilters: false, initialCount: 6, columns: 2 },
      items: [],
    },
    {
      id: "coding-stats",
      navLabel: "Stats",
      kicker: "Future Issue • Telemetry",
      title: "Coding Stats",
      subtitle: "Problem-solving milestones and platform analytics",
      type: "badges",
      theme: "emerald",
      heroGuide: "metric",
      visible: false,
      items: [],
    },
    {
      id: "videos",
      navLabel: "Videos",
      kicker: "Future Issue • Cinema",
      title: "Demo Videos",
      subtitle: "Project walkthroughs, talks, and screen recordings",
      type: "gallery",
      theme: "crimson",
      heroGuide: "reel",
      visible: false,
      items: [],
    },
  ],
};
