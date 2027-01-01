/**
 * ============================================================================
 *  DYNAMIC PORTFOLIO DATA  —  content.js
 * ============================================================================
 *  ALL personal info, sections, links, projects, 13 multiverse color themes
 *  (7 heroic power themes + 6 cosmic gem themes), and background silhouettes
 *  live here. Nothing personal is hard-coded in index.html.
 *
 *  HOW IT GROWS:
 *  - Add or reorder objects inside `sections` -> navigation, colors,
 *    power animations, symbols, and scroll reveals update automatically.
 *  - Set `visible: false` to hide any section without deleting its data.
 *  - Empty fields, missing URLs, or empty sections are hidden automatically.
 *  - Supported section types:
 *      "hero" | "text" | "timeline" | "cards" | "badges" |
 *      "gallery" | "links" | "contact"
 *
 *  EXAMPLE 1 — ADDING A NEW PROJECT (inside "projects" -> `items`):
 *  {
 *    title: "My New Project",
 *    date: "Jan 2027",
 *    subtitle: "Backend API Service",
 *    description: "Short summary of what the project solves.",
 *    tags: ["Java", "Spring Boot", "PostgreSQL"],
 *    links: [{ label: "View Repository", url: "https://github.com/Vigneshsakthivel07/My-New-Project", icon: "github" }],
 *    highlight: "Featured"
 *  }
 *
 *  EXAMPLE 2 — ADDING A NEW SECTION (anywhere inside `sections`):
 *  {
 *    id: "workshops",
 *    navLabel: "Workshops",
 *    kicker: "11 • Training",
 *    title: "Workshops",
 *    subtitle: "Hands-on technical labs attended.",
 *    type: "timeline",
 *    theme: "space",
 *    silhouette: "architect",
 *    visible: true,
 *    items: []
 *  }
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Vignesh Sakthivel — B.Tech IT Portfolio",
    brandName: "Vignesh Sakthivel",
    brandInitials: "VS",
    introStamp: "B.TECH INFORMATION TECHNOLOGY",
    introTitle: "Vignesh Sakthivel",
    introSubtitle: "Software Developer • Java • Cloud • AI/ML",
    footerTagline: "Software Developer Portfolio • 13 dynamic themes & live power effects.",
    copyrightName: "Vignesh Sakthivel",
    defaultShowMoreCount: 6,
  },

  /**
   * 13 Dynamic Color & Power-FX Themes:
   * - 7 Heroic Power-Inspired Themes (original geometric symbols & animations)
   * - 6 Cosmic Infinity-Gem Color Themes
   * `fx` selects the live Canvas animation mode:
   *   "reactor" | "aurora" | "lightning" | "kinetic" | "mandala" | "photon" | "steel" | "gems"
   */
  themePresets: {
    // --- 7 Heroic Power Themes ---
    reactor: {
      name: "Arc Core",
      group: "Power",
      from: "#dc2626",
      to: "#f59e0b",
      mid: "#fbbf24",
      glow: "rgba(245, 158, 11, 0.38)",
      fx: "reactor",
      symbol: "reactor",
    },
    trickster: {
      name: "Emerald Mist",
      group: "Power",
      from: "#047857",
      to: "#84cc16",
      mid: "#10b981",
      glow: "rgba(16, 185, 129, 0.38)",
      fx: "aurora",
      symbol: "horns",
    },
    storm: {
      name: "Storm Bolt",
      group: "Power",
      from: "#0284c7",
      to: "#38bdf8",
      mid: "#e0f2fe",
      glow: "rgba(56, 189, 248, 0.42)",
      fx: "lightning",
      symbol: "bolt",
    },
    panther: {
      name: "Kinetic Violet",
      group: "Power",
      from: "#6d28d9",
      to: "#c084fc",
      mid: "#a855f7",
      glow: "rgba(168, 85, 247, 0.4)",
      fx: "kinetic",
      symbol: "kinetic",
    },
    mystic: {
      name: "Eldritch Gold",
      group: "Power",
      from: "#ea580c",
      to: "#facc15",
      mid: "#fb923c",
      glow: "rgba(251, 146, 60, 0.4)",
      fx: "mandala",
      symbol: "mandala",
    },
    photon: {
      name: "Photon Flare",
      group: "Power",
      from: "#e11d48",
      to: "#38bdf8",
      mid: "#f59e0b",
      glow: "rgba(225, 29, 72, 0.38)",
      fx: "photon",
      symbol: "starburst",
    },
    vanguard: {
      name: "Valor Steel",
      group: "Power",
      from: "#1d4ed8",
      to: "#ef4444",
      mid: "#cbd5e1",
      glow: "rgba(59, 130, 246, 0.38)",
      fx: "steel",
      symbol: "starshield",
    },

    // --- 6 Cosmic Infinity-Gem Color Themes ---
    space: {
      name: "Space Blue",
      group: "Gem",
      from: "#1d4ed8",
      to: "#38bdf8",
      mid: "#60a5fa",
      glow: "rgba(56, 189, 248, 0.44)",
      fx: "photon",
      symbol: "gem",
    },
    mind: {
      name: "Mind Gold",
      group: "Gem",
      from: "#ca8a04",
      to: "#fef08a",
      mid: "#facc15",
      glow: "rgba(250, 204, 21, 0.42)",
      fx: "mandala",
      symbol: "gem",
    },
    reality: {
      name: "Reality Crimson",
      group: "Gem",
      from: "#b91c1c",
      to: "#fb7185",
      mid: "#ef4444",
      glow: "rgba(239, 68, 68, 0.44)",
      fx: "kinetic",
      symbol: "gem",
    },
    power: {
      name: "Power Violet",
      group: "Gem",
      from: "#7e22ce",
      to: "#e879f9",
      mid: "#a855f7",
      glow: "rgba(192, 132, 252, 0.44)",
      fx: "lightning",
      symbol: "gem",
    },
    time: {
      name: "Time Emerald",
      group: "Gem",
      from: "#047857",
      to: "#34d399",
      mid: "#10b981",
      glow: "rgba(52, 211, 153, 0.42)",
      fx: "mandala",
      symbol: "gem",
    },
    soul: {
      name: "Soul Amber",
      group: "Gem",
      from: "#c2410c",
      to: "#fbbf24",
      mid: "#f97316",
      glow: "rgba(249, 115, 22, 0.44)",
      fx: "aurora",
      symbol: "gem",
    },
  },

  /**
   * Ordered list of portfolio sections.
   */
  sections: [
    {
      id: "hero",
      navLabel: "Home",
      type: "hero",
      theme: "reactor",
      silhouette: "sentinel",
      visible: true,
      items: [
        {
          kicker: "B.Tech Information Technology",
          name: "Vignesh Sakthivel",
          role: "Software Developer | Java | Cloud | AI/ML",
          location: "Tiruppur, Tamil Nadu, India",
          summary:
            "IT undergraduate focused on building database-driven, efficient, and scalable software across Java, DSA, AWS, and AI/ML.",
          primaryAction: {
            label: "View Resume",
            url: "assets/Resume_Vignesh_Sakthivel.pdf",
            icon: "download",
          },
          secondaryAction: {
            label: "View Projects",
            url: "#projects",
            icon: "arrowDown",
          },
          highlights: [
            { label: "CGPA", value: "9.11/10" },
            { label: "LeetCode", value: "500+" },
            { label: "GeeksforGeeks", value: "700+" },
          ],
          quickLinks: [
            { label: "LinkedIn", url: "https://linkedin.com/in/vigneshsakthivel07", icon: "linkedin" },
            { label: "GitHub", url: "https://github.com/Vigneshsakthivel07", icon: "github" },
            { label: "LeetCode (500+)", url: "https://leetcode.com/u/Omniverse_001/", icon: "code" },
            { label: "GeeksforGeeks (700+)", url: "https://geeksforgeeks.org/profile/vignesh3otj", icon: "trophy" },
          ],
        },
      ],
    },
    {
      id: "about",
      navLabel: "About",
      kicker: "01 • Profile",
      title: "About",
      subtitle: "Engineering focus, academic foundation, and software principles",
      type: "text",
      theme: "storm",
      silhouette: "architect",
      visible: true,
      items: [
        {
          heading: "Engineering Summary",
          body: "IT undergraduate with hands-on experience in Java, DSA, AWS and AI/ML, building database-driven, efficient and scalable software.",
          tags: ["Java", "DSA", "AWS", "AI/ML", "Data Science"],
          meta: [
            { label: "Location", value: "Tiruppur, Tamil Nadu, India" },
            { label: "Program", value: "B.Tech IT (Honors in Data Science)" },
            { label: "Institution", value: "Kongu Engineering College" },
          ],
        },
      ],
    },
    {
      id: "education",
      navLabel: "Education",
      kicker: "02 • Academics",
      title: "Education",
      subtitle: "Academic progression and honors specialization",
      type: "timeline",
      theme: "trickster",
      silhouette: "monolith",
      visible: true,
      items: [
        {
          title: "B.Tech Information Technology (Honors in Data Science)",
          organization: "Kongu Engineering College",
          period: "2024 – 2028",
          badge: "CGPA 9.11/10",
          description: "Pursuing B.Tech IT with Honors in Data Science. Current semester GPA: 8.58.",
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
    {
      id: "internships",
      navLabel: "Experience",
      kicker: "03 • Experience",
      title: "Internships",
      subtitle: "Applied software engineering, cloud automation, and AI/ML",
      type: "timeline",
      theme: "mystic",
      silhouette: "striker",
      visible: true,
      items: [
        {
          title: "AI and ML Intern",
          organization: "Indian Institute of Computing and Technology",
          period: "Dec 2026 – Present",
          badge: "Present",
          description: "Working across Python, Data Science, Neural Networks, and Cybersecurity.",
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
    {
      id: "projects",
      navLabel: "Projects",
      kicker: "04 • Selected Work",
      title: "Projects",
      subtitle: "Database-driven applications, analysis tools, and core data structures",
      type: "cards",
      theme: "panther",
      silhouette: "guardian",
      visible: true,
      layoutOptions: { enableFilters: true, initialCount: 6 },
      items: [
        {
          title: "UMS Console",
          date: "Dec 2026",
          subtitle: "Java • DAO CRUD Application",
          description:
            "Console-based management application built with Java, JDBC, and MySQL following the DAO CRUD pattern.",
          tags: ["Java", "JDBC", "MySQL", "DAO"],
          highlight: "Backend",
          links: [
            { label: "View Repository", url: "https://github.com/Vigneshsakthivel07/UMS-Console", icon: "github" },
          ],
        },
        {
          title: "Query Bomb Detector",
          date: "Dec 2026",
          subtitle: "SQL Performance Analysis",
          description: "Finds risky, resource-heavy SQL queries before they impact performance.",
          tags: ["SQL", "Analysis", "Performance"],
          highlight: "Tooling",
          links: [
            {
              label: "View Repository",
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
          highlight: "Algorithms",
          links: [
            {
              label: "View Repository",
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
          highlight: "Application",
          links: [
            {
              label: "View Repository",
              url: "https://github.com/Vigneshsakthivel07/Giftshop-Management",
              icon: "github",
            },
          ],
        },
      ],
    },
    {
      id: "skills",
      navLabel: "Skills",
      kicker: "05 • Technical Stack",
      title: "Skills & Technologies",
      subtitle: "Languages, frameworks, databases, cloud tools, and core domains",
      type: "badges",
      theme: "vanguard",
      silhouette: "architect",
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
    {
      id: "achievements",
      navLabel: "Achievements",
      kicker: "06 • Highlights",
      title: "Achievements",
      subtitle: "Hackathons, recognitions, and campus milestones",
      type: "cards",
      theme: "photon",
      silhouette: "sentinel",
      visible: true,
      layoutOptions: { enableFilters: false, initialCount: 8, columns: 2 },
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
    {
      id: "certifications",
      navLabel: "Certs",
      kicker: "07 • Credentials",
      title: "Certifications",
      subtitle: "Industry-recognized certifications and technical coursework",
      type: "cards",
      theme: "time",
      silhouette: "monolith",
      visible: true,
      layoutOptions: { enableFilters: false, initialCount: 6, columns: 2 },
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
    {
      id: "languages",
      navLabel: "Languages",
      kicker: "08 • Communication",
      title: "Languages",
      subtitle: "Read and write proficiency",
      type: "badges",
      theme: "space",
      silhouette: "none",
      visible: true,
      items: [
        { label: "English", value: "Read & Write" },
        { label: "Tamil", value: "Read & Write" },
        { label: "Hindi", value: "Read & Write" },
      ],
    },
    {
      id: "profiles",
      navLabel: "Profiles",
      kicker: "09 • Platforms",
      title: "Developer Profiles",
      subtitle: "Source code, competitive programming, and professional network",
      type: "links",
      theme: "power",
      silhouette: "striker",
      visible: true,
      items: [
        { label: "LinkedIn", handle: "in/vigneshsakthivel07", url: "https://linkedin.com/in/vigneshsakthivel07", icon: "linkedin" },
        { label: "GitHub", handle: "Vigneshsakthivel07", url: "https://github.com/Vigneshsakthivel07", icon: "github" },
        { label: "LeetCode", handle: "Omniverse_001", badge: "500+", url: "https://leetcode.com/u/Omniverse_001/", icon: "code" },
        { label: "GeeksforGeeks", handle: "vignesh3otj", badge: "700+", url: "https://geeksforgeeks.org/profile/vignesh3otj", icon: "trophy" },
        { label: "Resume PDF", handle: "Resume_Vignesh_Sakthivel.pdf", url: "assets/Resume_Vignesh_Sakthivel.pdf", icon: "download" },
      ],
    },
    {
      id: "contact",
      navLabel: "Contact",
      kicker: "10 • Connect",
      title: "Contact",
      subtitle: "Reach out for internships, software roles, and collaborations",
      type: "contact",
      theme: "soul",
      silhouette: "guardian",
      visible: true,
      items: [
        {
          email: "vigneshsakthivel004@gmail.com",
          phone: "+91 7010797382",
          location: "Tiruppur, Tamil Nadu, India",
          availabilityNote: "Direct email or LinkedIn messages receive the fastest response.",
        },
      ],
    },

    /* FUTURE-READY SECTIONS (visible: false) */
    { id: "blog", navLabel: "Blog", kicker: "Articles", title: "Blog & Write-Ups", subtitle: "Technical articles and deep dives", type: "cards", theme: "mind", silhouette: "architect", visible: false, layoutOptions: { enableFilters: true, initialCount: 6 }, items: [] },
    { id: "certificates-gallery", navLabel: "Cert Gallery", kicker: "Archive", title: "Certificates Gallery", subtitle: "Visual archive of earned certificates", type: "gallery", theme: "time", silhouette: "monolith", visible: false, items: [] },
    { id: "hackathons", navLabel: "Hackathons", kicker: "Competitions", title: "Hackathons", subtitle: "Sprint builds and demo days", type: "timeline", theme: "reality", silhouette: "striker", visible: false, items: [] },
    { id: "testimonials", navLabel: "Testimonials", kicker: "Endorsements", title: "Testimonials", subtitle: "Feedback from mentors and teammates", type: "cards", theme: "soul", silhouette: "none", visible: false, layoutOptions: { enableFilters: false, initialCount: 6, columns: 2 }, items: [] },
    { id: "coding-stats", navLabel: "Stats", kicker: "Metrics", title: "Coding Stats", subtitle: "Problem-solving milestones", type: "badges", theme: "space", silhouette: "none", visible: false, items: [] },
    { id: "videos", navLabel: "Videos", kicker: "Demos", title: "Demo Videos", subtitle: "Project walkthroughs and demos", type: "gallery", theme: "power", silhouette: "guardian", visible: false, items: [] },
  ],
};
