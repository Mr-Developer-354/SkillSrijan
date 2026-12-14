/* =====================================================================
   SKILL SRIJAN — EDITABLE CONTENT
   ---------------------------------------------------------------------
   Edit the text, links and lists in this file to update the website.
   Layout, header and footer are generated from here, so changes show
   on every page. Keep the quotes and commas as they are.

   icon options: chip, bot, pcb, school, kit, gear, bolt, users,
                 briefcase, book, star, target, eye, home, tag
   ===================================================================== */
window.SITE = {

  /* ---------- Global ---------- */
  name: "Skill Srijan",
  tagline: "Build it. Learn it. Own your future.",
  description: "Skill Srijan: robotics training, PCB design, workshops, project kits and technical services for schools, colleges and students.",
  email: "hello@example.com",
  phone: "+91 00000 00000",
  address: "[Add your company address]",
  social: [
    { name: "YouTube",   url: "#" },
    { name: "LinkedIn",  url: "#" },
    { name: "Facebook",  url: "#" },
    { name: "Instagram", url: "#" }
  ],

  /* Main navigation (also used in the footer) */
  nav: [
    { label: "Home",         href: "index.html" },
    { label: "Company",      href: "company.html" },
    { label: "Skill Clubs",  href: "skill-clubs.html" },
    { label: "Products",     href: "products.html" },
    { label: "Services",     href: "services.html" },
    { label: "Gallery",      href: "gallery.html" },
    { label: "Contact",      href: "contact.html" }
  ],

  /* ---------- Home page ---------- */
  home: {
    eyebrow: "Robotics · PCB Design · Skill Training",
    headline: "Build it.",
    headlineAccent: "Learn it.",
    headlineEnd: "Own your future.",
    lead: "Skill Srijan turns curiosity into working machines. From your first LED blink to a full major project, we train students, schools and colleges with hands-on robotics, circuit design and real-world projects.",
    primaryCta: { label: "Explore Skill Clubs", href: "skill-clubs.html" },
    secondaryCta: { label: "Book a free demo", href: "contact.html" },
    stats: [
      { value: 6, label: "Skill Clubs" },
      { value: 6, label: "Product Kits" },
      { value: 5, label: "Services" }
    ],
    marquee: ["Embedded Systems", "Robotics", "Eagle", "DipTrace", "Proteus", "Minor Projects", "Major Projects", "Workshops"]
  },

  /* ---------- Company page ---------- */
  company: {
    aim: "Make practical robotics and electronics skills accessible to every student, from first project to first job.",
    motto: "Learn by building.",
    vision: "A country where every young mind can design, build and ship technology of its own.",
    intro: "Skill Srijan is a hands-on learning and technology company. We run skill clubs, workshops and project programmes, sell ready-to-build kits and modules, and offer technical services to schools, colleges, students and businesses.",
    whatWeDo: [
      "Structured courses from beginner to advanced",
      "Project guidance for school, college and final-year work",
      "Tutorials, posters, flyers and downloadable templates"
    ],
    founders: [
      {
        name: "[Founder name]",
        role: "Founder",
        photo: "",                       // e.g. "assets/img/founder.jpg"
        bio: "[Add a short bio: background, experience and what drives the company.]",
        skills: ["Robotics", "Embedded", "PCB", "Teaching"]
      }
    ],
    team: [
      {
        name: "[Team member name]",
        role: "[Role]",
        photo: "",
        bio: "[Add a short bio.]",
        skills: ["Skill"]
      }
    ]
  },

  /* ---------- Skill clubs ---------- */
  clubs: [
    {
      id: "embedded",
      title: "Embedded & Basic Robotics",
      level: "Beginner",
      icon: "chip",
      desc: "Microcontrollers, sensors, motors and your first working robot.",
      projects: ["Line follower", "Obstacle bot", "Smart light"],
      flyer: "#",
      details: "#"
    },
    {
      id: "advanced",
      title: "Advanced Robotics",
      level: "Advanced",
      icon: "bot",
      desc: "Control systems, vision and autonomous navigation for competition-level builds.",
      projects: ["Path planning bot", "Gesture-controlled arm"],
      flyer: "#",
      details: "#"
    },
    {
      id: "pcb",
      title: "PCB Designing",
      level: "PCB Design",
      icon: "pcb",
      desc: "Schematics to fabrication-ready boards in Eagle, DipTrace and Proteus.",
      projects: ["Eagle", "DipTrace", "Proteus"],
      flyer: "#",
      details: "#"
    },
    {
      id: "workshop",
      title: "Workshop Training",
      level: "Schools",
      icon: "school",
      desc: "On-site workshops for high school and intermediate students, run at your campus.",
      projects: ["School and college list", "Project list", "Demo day"],
      flyer: "#",
      details: "#"
    },
    {
      id: "projects",
      title: "Minor & Major Projects",
      level: "Projects",
      icon: "book",
      desc: "Guided academic projects with documentation, circuits, code and viva prep.",
      projects: ["Project selection", "Build", "Report"],
      flyer: "#",
      details: "#"
    },
    {
      id: "help",
      title: "Instructor Help for Projects",
      level: "Help",
      icon: "users",
      desc: "Stuck on a build? Get one-to-one help from an instructor for your project.",
      projects: ["Send your query", "We reply with a plan"],
      flyer: "#",
      details: "#"
    }
  ],

  offers: {
    eyebrow: "Special offers & schemes",
    title: "Bring Skill Srijan to your school or college",
    text: "Group discounts and bulk kit pricing. Ask for our current scheme sheet.",
    flyer: "#"
  },

  /* ---------- Products ---------- */
  products: [
    { title: "High/Intermediate School Kits", tag: "School",  icon: "kit",   desc: "Beginner-friendly kits with clear instructions and a project list." },
    { title: "Minor & Major Project Kits",    tag: "Project", icon: "kit",   desc: "Complete sets for academic projects, with components and guides." },
    { title: "Robotics Modules",              tag: "Modules", icon: "gear",  desc: "Motor drivers, sensor boards and controllers you can plug into any build." },
    { title: "Pre-made PCB Circuits",         tag: "PCB",     icon: "pcb",   desc: "Tested circuit boards for modules, kits and projects." },
    { title: "Home Appliance Projects",       tag: "Home",    icon: "home",  desc: "Smart-home style builds: automated fans, lights and safety alerts." },
    { title: "Robotics Parts & Accessories",  tag: "Parts",   icon: "chip",  desc: "Sensors, motors, wires, boards and tools sourced for builders." }
  ],

  /* ---------- Services ---------- */
  services: [
    { title: "Research & Development", icon: "gear",      desc: "Solar panel and battery design, social security camera systems and custom electronics prototypes." },
    { title: "Skill Srijan Electricals", icon: "bolt",    desc: "House wiring contracts and electrical solutions for homes and electric shops." },
    { title: "Man Power Provider",     icon: "users",     desc: "Trained technicians and skilled staff for electronics and robotics work." },
    { title: "Contractor",             icon: "briefcase", desc: "Project contracting for installation and electrical or technical work." },
    { title: "Job Fairs & Tech-fests", icon: "star",      desc: "We organise and support job fairs and technology festivals for colleges and schools." }
  ],

  /* ---------- Gallery ----------
     Add a photo: put the file in assets/img/ and set image: "assets/img/yourfile.jpg" */
  gallery: [
    { title: "Robot build day",     icon: "bot",    image: "", caption: "Robot build day" },
    { title: "PCB design lab",      icon: "pcb",    image: "", caption: "PCB design lab" },
    { title: "School workshop",     icon: "school", image: "", caption: "School workshop" },
    { title: "Tech-fest winners",   icon: "star",   image: "", caption: "Tech-fest winners" },
    { title: "Project showcase",    icon: "chip",   image: "", caption: "Project showcase" }
  ],

  /* Headline numbers (count-up on the gallery page) */
  stats: [
    { value: 6, label: "Skill tracks" },
    { value: 6, label: "Product kits" },
    { value: 5, label: "Service lines" },
    { value: 3, label: "PCB tools covered" }
  ],

  /* ---------- Contact ---------- */
  contact: {
    intro: "Tell us who you are, and we will reply with the right track, kit or workshop for you.",
    states: ["Uttar Pradesh", "Bihar", "Delhi", "Maharashtra", "Other"],
    interests: [
      "Embedded & Basic Robotics",
      "Advanced Robotics",
      "PCB Designing",
      "Workshop Training",
      "Project Help",
      "Kits & Products",
      "Services"
    ]
  }
};
