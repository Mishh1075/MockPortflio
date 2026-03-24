var profile = {
    name: "Misha Parekh",
    role: "Frontend Engineer & AI Enthusiast",
    headline: "I design and build fast, accessible web experiences that blend clean UI with practical AI workflows.",
    about: "I’m a product-focused developer with a love for thoughtful interactions, clean architecture, and scalable TypeScript systems. I collaborate with teams to ship delightful products that solve real problems.",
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
var socials = [
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "GitHub", url: "https://github.com" },
    { label: "Dribbble", url: "https://dribbble.com" },
];
var projects = [
    {
        title: "Pulse Analytics",
        description: "A real-time product analytics dashboard with event streaming and anomaly alerts.",
        tags: ["TypeScript", "WebSockets", "D3.js"],
        metrics: "Reduced insights delivery time by 38%.",
        link: "https://example.com",
    },
    {
        title: "Nimbus Design System",
        description: "A multi-brand component library with theming, tokens, and accessibility baked in.",
        tags: ["React", "Storybook", "Tokens"],
        metrics: "Improved dev velocity by 42%.",
        link: "https://example.com",
    },
    {
        title: "Atlas AI Ops",
        description: "AI-assisted incident triage tool that summarizes logs and routes alerts.",
        tags: ["AI", "Node.js", "Automation"],
        metrics: "Cut response time by 55%.",
        link: "https://example.com",
    },
];
var experience = [
    {
        role: "Senior Frontend Engineer",
        company: "Nova Labs",
        period: "2023 — Present",
        summary: "Leading a TypeScript platform team delivering core UI foundations and experimentation tooling.",
    },
    {
        role: "Product Engineer",
        company: "BrightWave",
        period: "2021 — 2023",
        summary: "Shipped analytics experiences and built the product design system for 4 SaaS suites.",
    },
    {
        role: "Frontend Developer",
        company: "Studio North",
        period: "2019 — 2021",
        summary: "Crafted responsive marketing sites and optimized Lighthouse scores to 95+.",
    },
];
var skills = [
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
var testimonials = [
    {
        quote: "Misha brings structure and clarity to complex interfaces. Our dashboards finally felt effortless.",
        name: "Ariana Patel",
        role: "Head of Product, Nova Labs",
    },
    {
        quote: "Fast, reliable, and thoughtful. The system he built reduced our launch time significantly.",
        name: "Daniel Cho",
        role: "Design Director, BrightWave",
    },
    {
        quote: "A powerhouse collaborator. She always finds the sweet spot between design and engineering.",
        name: "Lina Ruiz",
        role: "Founder, Studio North",
    },
];
var footerLinks = [
    { label: "Resume", url: "https://example.com" },
    { label: "Blog", url: "blog.html" },
    { label: "Case Studies", url: "case-studies.html" },
];
function toggleTheme() {
    document.body.classList.toggle("dark");
}
function setText(id, value) {
    var el = document.getElementById(id);
    if (el) {
        el.textContent = value;
    }
}
function renderSocials(targetId, items) {
    var container = document.getElementById(targetId);
    if (!container)
        return;
    container.innerHTML = "";
    items.forEach(function (item) {
        var link = document.createElement("a");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener";
        link.className = "chip";
        link.textContent = item.label;
        container.appendChild(link);
    });
}
function renderHighlights() {
    var aboutHighlights = document.getElementById("aboutHighlights");
    var focusAreas = document.getElementById("focusAreas");
    if (aboutHighlights) {
        aboutHighlights.innerHTML = "\n      <h3>Highlights</h3>\n      <ul>\n        ".concat(profile.highlights.map(function (item) { return "<li>".concat(item, "</li>"); }).join(""), "\n      </ul>\n    ");
    }
    if (focusAreas) {
        focusAreas.innerHTML = "\n      <h3>Focus Areas</h3>\n      <div class=\"chips\">\n        ".concat(profile.focusAreas.map(function (item) { return "<span class=\"chip\">".concat(item, "</span>"); }).join(""), "\n      </div>\n    ");
    }
}
function renderProjects() {
    var grid = document.getElementById("projectsGrid");
    if (!grid)
        return;
    grid.innerHTML = "";
    projects.forEach(function (project) {
        var card = document.createElement("article");
        card.className = "card project-card";
        card.innerHTML = "\n      <h3>".concat(project.title, "</h3>\n      <p>").concat(project.description, "</p>\n      <div class=\"project-meta\">\n        ").concat(project.tags.map(function (tag) { return "<span>".concat(tag, "</span>"); }).join(" • "), "\n      </div>\n      <strong>").concat(project.metrics, "</strong>\n      <a class=\"btn ghost\" href=\"").concat(project.link, "\" target=\"_blank\" rel=\"noopener\">View case study</a>\n    ");
        grid.appendChild(card);
    });
}
function renderTimeline() {
    var timeline = document.getElementById("timeline");
    if (!timeline)
        return;
    timeline.innerHTML = "";
    experience.forEach(function (item) {
        var entry = document.createElement("div");
        entry.className = "timeline-item";
        entry.innerHTML = "\n      <h4>".concat(item.role, " · ").concat(item.company, "</h4>\n      <small>").concat(item.period, "</small>\n      <p>").concat(item.summary, "</p>\n    ");
        timeline.appendChild(entry);
    });
}
function renderSkills() {
    var list = document.getElementById("skillsList");
    if (!list)
        return;
    list.innerHTML = "";
    skills.forEach(function (skill) {
        var chip = document.createElement("span");
        chip.className = "chip";
        chip.textContent = skill;
        list.appendChild(chip);
    });
}
function renderTestimonials() {
    var grid = document.getElementById("testimonialsGrid");
    if (!grid)
        return;
    grid.innerHTML = "";
    testimonials.forEach(function (testimonial) {
        var card = document.createElement("article");
        card.className = "card";
        card.innerHTML = "\n      <p>“".concat(testimonial.quote, "”</p>\n      <strong>").concat(testimonial.name, "</strong>\n      <span class=\"subtitle\">".concat(testimonial.role, "</span>\n    ");
        grid.appendChild(card);
    });
}
function setupContact() {
    var emailLink = document.getElementById("emailLink");
    var calendarLink = document.getElementById("calendarLink");
    var form = document.getElementById("contactForm");
    var formStatus = document.getElementById("formStatus");
    if (emailLink) {
        emailLink.href = "mailto:".concat(profile.email);
    }
    if (calendarLink) {
        calendarLink.href = profile.calendar;
    }
    if (form && formStatus) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            formStatus.textContent = "Thanks! I'll reply within 24-48 hours.";
            form.reset();
        });
    }
}
function setupCopyEmail() {
    var copyBtn = document.getElementById("copyEmailBtn");
    if (!copyBtn)
        return;
    copyBtn.addEventListener("click", function () {
        if (!navigator.clipboard) {
            copyBtn.textContent = profile.email;
            return;
        }
        navigator.clipboard
            .writeText(profile.email)
            .then(function () {
            copyBtn.textContent = "Email copied";
            setTimeout(function () {
                copyBtn.textContent = "Copy Email";
            }, 2000);
        })
            .catch(function () {
            copyBtn.textContent = profile.email;
        });
    });
}
function init() {
    setText("name", profile.name);
    setText("role", profile.role);
    setText("headline", profile.headline);
    setText("aboutText", profile.about);
    setText("yearsExp", profile.stats.years);
    setText("projectsCount", profile.stats.projects);
    setText("clientCount", profile.stats.clients);
    setText("availabilityText", profile.availability);
    setText("contactText", "Reach me at ".concat(profile.email, " or book a quick intro call."));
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
var themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
}
init();
