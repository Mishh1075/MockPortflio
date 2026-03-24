import "./style.css";

type Project = {
  title: string;
  description: string;
  tags: string[];
  metrics: string;
  link: string;
};

type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type Social = {
  label: string;
  url: string;
};

const profile = {
  name: "Misha Parekh",
  role: "Frontend Engineer & AI Enthusiast",
  headline:
    "I design and build fast, accessible web experiences that blend clean UI with practical AI workflows.",
  about:
    "I’m a product-focused developer with a love for thoughtful interactions, clean architecture, and scalable TypeScript systems. I collaborate with teams to ship delightful products that solve real problems.",
  highlights: [
    "5+ years building web products",
    "Led design systems for multi-brand teams",
    "Automated reporting with AI tooling",
  ],
  focusAreas: ["Design Systems", "Performance", "AI Workflows", "Product Strategy"],
  stats: {
    years: "5+",
    projects: "24",
    clients: "12",
  },
  availability: "Open to freelance and full-time roles",
  email: "hello@mishaparekh.dev",
  calendar: "https://cal.com/",
};

const socials: Social[] = [
  { label: "LinkedIn", url: "https://linkedin.com" },
  { label: "GitHub", url: "https://github.com" },
  { label: "Dribbble", url: "https://dribbble.com" },
];

const projects: Project[] = [
  {
    title: "Pulse Analytics",
    description:
      "A real-time product analytics dashboard with event streaming and anomaly alerts.",
    tags: ["TypeScript", "WebSockets", "D3.js"],
    metrics: "Reduced insights delivery time by 38%.",
    link: "https://example.com",
  },
  {
    title: "Nimbus Design System",
    description:
      "A multi-brand component library with theming, tokens, and accessibility baked in.",
    tags: ["React", "Storybook", "Tokens"],
    metrics: "Improved dev velocity by 42%.",
    link: "https://example.com",
  },
  {
    title: "Atlas AI Ops",
    description:
      "AI-assisted incident triage tool that summarizes logs and routes alerts.",
    tags: ["AI", "Node.js", "Automation"],
    metrics: "Cut response time by 55%.",
    link: "https://example.com",
  },
];

const experience: Experience[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Nova Labs",
    period: "2023 — Present",
    summary:
      "Leading a TypeScript platform team delivering core UI foundations and experimentation tooling.",
  },
  {
    role: "Product Engineer",
    company: "BrightWave",
    period: "2021 — 2023",
    summary:
      "Shipped analytics experiences and built the product design system for 4 SaaS suites.",
  },
  {
    role: "Frontend Developer",
    company: "Studio North",
    period: "2019 — 2021",
    summary:
      "Crafted responsive marketing sites and optimized Lighthouse scores to 95+.",
  },
];

const skills: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind",
  "Figma",
  "Design Systems",
  "Accessibility",
  "AI Tooling",
  "Testing",
];

const testimonials: Testimonial[] = [
  {
    quote:
      "Misha brings structure and clarity to complex interfaces. Our dashboards finally felt effortless.",
    name: "Ariana Patel",
    role: "Head of Product, Nova Labs",
  },
  {
    quote:
      "Fast, reliable, and thoughtful. The system he built reduced our launch time significantly.",
    name: "Daniel Cho",
    role: "Design Director, BrightWave",
  },
  {
    quote:
      "A powerhouse collaborator. She always finds the sweet spot between design and engineering.",
    name: "Lina Ruiz",
    role: "Founder, Studio North",
  },
];

const footerLinks: Social[] = [
  { label: "Resume", url: "https://example.com" },
  { label: "Blog", url: "blog.html" },
  { label: "Case Studies", url: "case-studies.html" },
];

function toggleTheme(): void {
  document.body.classList.toggle("dark");
}

function setText(id: string, value: string): void {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = value;
  }
}

function renderSocials(targetId: string, items: Social[]): void {
  const container = document.getElementById(targetId);
  if (!container) return;

  container.innerHTML = "";
  items.forEach((item) => {
    const link = document.createElement("a");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "chip";
    link.textContent = item.label;
    container.appendChild(link);
  });
}

function renderHighlights(): void {
  const aboutHighlights = document.getElementById("aboutHighlights");
  const focusAreas = document.getElementById("focusAreas");

  if (aboutHighlights) {
    aboutHighlights.innerHTML = `
      <h3>Highlights</h3>
      <ul>
        ${profile.highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    `;
  }

  if (focusAreas) {
    focusAreas.innerHTML = `
      <h3>Focus Areas</h3>
      <div class="chips">
        ${profile.focusAreas.map((item) => `<span class="chip">${item}</span>`).join("")}
      </div>
    `;
  }
}

function renderProjects(): void {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = "";
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card project-card";
    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-meta">
        ${project.tags.map((tag) => `<span>${tag}</span>`).join(" • ")}
      </div>
      <strong>${project.metrics}</strong>
      <a class="btn ghost" href="${project.link}" target="_blank" rel="noopener">View case study</a>
    `;
    grid.appendChild(card);
  });
}

function renderTimeline(): void {
  const timeline = document.getElementById("timeline");
  if (!timeline) return;

  timeline.innerHTML = "";
  experience.forEach((item) => {
    const entry = document.createElement("div");
    entry.className = "timeline-item";
    entry.innerHTML = `
      <h4>${item.role} · ${item.company}</h4>
      <small>${item.period}</small>
      <p>${item.summary}</p>
    `;
    timeline.appendChild(entry);
  });
}

function renderSkills(): void {
  const list = document.getElementById("skillsList");
  if (!list) return;

  list.innerHTML = "";
  skills.forEach((skill) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = skill;
    list.appendChild(chip);
  });
}

function renderTestimonials(): void {
  const grid = document.getElementById("testimonialsGrid");
  if (!grid) return;

  grid.innerHTML = "";
  testimonials.forEach((testimonial) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <p>“${testimonial.quote}”</p>
      <strong>${testimonial.name}</strong>
      <span class="subtitle">${testimonial.role}</span>
    `;
    grid.appendChild(card);
  });
}

function setupContact(): void {
  const emailLink = document.getElementById("emailLink") as HTMLAnchorElement | null;
  const calendarLink = document.getElementById("calendarLink") as HTMLAnchorElement | null;
  const form = document.getElementById("contactForm") as HTMLFormElement | null;
  const formStatus = document.getElementById("formStatus") as HTMLParagraphElement | null;

  if (emailLink) {
    emailLink.href = `mailto:${profile.email}`;
  }

  if (calendarLink) {
    calendarLink.href = profile.calendar;
  }

  if (form && formStatus) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "Thanks! I'll reply within 24-48 hours.";
      form.reset();
    });
  }
}

function setupCopyEmail(): void {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      copyBtn.textContent = "Email copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 2000);
    } catch {
      copyBtn.textContent = profile.email;
    }
  });
}

function init(): void {
  setText("name", profile.name);
  setText("role", profile.role);
  setText("headline", profile.headline);
  setText("aboutText", profile.about);
  setText("yearsExp", profile.stats.years);
  setText("projectsCount", profile.stats.projects);
  setText("clientCount", profile.stats.clients);
  setText("availabilityText", profile.availability);
  setText("contactText", `Reach me at ${profile.email} or book a quick intro call.`);

  renderSocials("socialLinks", socials);
  renderSocials("footerLinks", footerLinks);
  renderHighlights();
  renderProjects();
  renderTimeline();
  renderSkills();
  renderTestimonials();
  setupContact();
  setupCopyEmail();
}

document.getElementById("themeBtn")?.addEventListener("click", toggleTheme);

init();
