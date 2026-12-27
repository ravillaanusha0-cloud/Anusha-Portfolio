
"use strict";

/* =========================================
   1. CAREER CONTENT
========================================= */

const careerData = {
  all: {
    role: "Computer Science Graduate",
    description:
      "A curious Computer Science graduate passionate about turning data into insights and building intelligent solutions through technology.",
    aboutHeading: "A little about me.",
    aboutDescription:
      "I'm a 2026 BSc Computer Science graduate with Mathematics as my second major. I enjoy exploring data, solving problems and developing practical technology projects."
  },

  "data-analyst": {
    role: "Aspiring Data Analyst",
    description:
      "Interested in transforming raw data into meaningful insights through data analysis, SQL, dashboards and visualisation.",
    aboutHeading: "Data Analytics.",
    aboutDescription:
      "I enjoy working with data, exploring patterns, building dashboards and communicating insights that support better decisions."
  },

  "data-scientist": {
    role: "Aspiring Data Scientist",
    description:
      "Interested in data exploration, statistical analysis, machine learning and developing predictive solutions.",
    aboutHeading: "Data Science.",
    aboutDescription:
      "My interests include exploratory data analysis, statistical thinking, feature preparation and machine learning."
  },

  "ai-ml": {
    role: "Aspiring AI/ML Engineer",
    description:
      "Interested in Python development, machine learning, computer vision and building practical intelligent applications.",
    aboutHeading: "AI & Machine Learning.",
    aboutDescription:
      "I enjoy experimenting with intelligent systems, developing Python applications and exploring machine learning and computer vision."
  }
};


/* =========================================
   2. SKILLS
========================================= */

const skills = [
  {
    category: "Programming & Computer Science",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS", "OOP", "Data Structures", "Algorithms"],
    focus: ["all"]
  },
  {
    category: "Data Analytics",
    items: ["Pandas", "NumPy", "Advanced Excel", "Pivot Tables", "Data Cleaning", "Data Validation", "Exploratory Data Analysis", "Statistics"],
    focus: ["data-analyst", "data-scientist"]
  },
  {
    category: "Business Intelligence & Visualisation",
    items: ["Power BI", "Tableau", "Plotly", "Streamlit", "Dashboard Development", "Data Visualisation"],
    focus: ["data-analyst", "data-scientist"]
  },
  {
    category: "Databases & SQL",
    items: ["MySQL", "SQLite", "Joins", "CTEs", "Window Functions", "Query Optimisation"],
    focus: ["data-analyst", "data-scientist", "ai-ml"]
  },
  {
    category: "Machine Learning",
    items: ["Scikit-learn", "Regression", "Classification", "Feature Engineering", "Isolation Forest", "Anomaly Detection", "Model Evaluation"],
    focus: ["data-scientist", "ai-ml"]
  },
  {
    category: "Deep Learning & NLP",
    items: ["TensorFlow", "DistilBERT", "Natural Language Processing", "Sentiment Analysis", "TF-IDF", "Cosine Similarity", "OpenCV", "Computer Vision"],
    focus: ["data-scientist", "ai-ml"]
  },
  {
    category: "Generative AI & Retrieval",
    items: ["LLM API Integration", "Retrieval-Augmented Generation (RAG)", "BM25", "Hybrid Retrieval", "Reciprocal Rank Fusion (RRF)", "Source Citations"],
    focus: ["ai-ml"]
  },
  {
    category: "Backend & APIs",
    items: ["FastAPI", "Django", "REST APIs", "JSON", "Streamlit Applications"],
    focus: ["data-scientist", "ai-ml"]
  },
  {
    category: "Developer Tools & Testing",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "pytest", "Unit Testing"],
    focus: ["data-analyst", "data-scientist", "ai-ml"]
  }
];


/* =========================================
   3. PROJECTS
========================================= */

const projects = [
  {
    number: "01",
    title: "XENTA – Payment Intelligence",
    description:
      "A payment intelligence project focused on analysing payment performance and presenting useful business insights through an interactive application.",
    tags: ["Python", "SQL", "SQLite", "Streamlit", "Plotly"],
    focus: ["data-analyst"],
    demo: "https://xenta-payment-intelligence-6gkmgmak8ppmryp9jdjwhs.streamlit.app/",
    github: "https://github.com/ravillaanusha0-cloud/XENTA-Payment-Intelligence"
  },
  {
    number: "02",
    title: "Predictive Maintenance Intelligence",
    description:
      "An industrial machine monitoring project using simulated sensor data, statistical anomaly detection and an interactive dashboard.",
    tags: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Plotly"],
    focus: ["data-scientist", "ai-ml"],
    demo: "https://predictivemaintenanceintelligence-kcw6e49a4qnopne6qbdtkq.streamlit.app/",
    github: "https://github.com/ravillaanusha0-cloud/PredictiveMaintenanceIntelligence"
  },
  {
    number: "03",
    title: "Payment Success Rate Dashboard",
    description:
      "An interactive dashboard designed to explore payment success performance and communicate key payment metrics.",
    tags: ["Python", "Data Analysis", "Dashboard", "Streamlit"],
    focus: ["data-analyst"],
    demo: "https://payment-success-analytics-jhodj3mtqgs3e4rz5p7jts.streamlit.app/",
    github: "https://github.com/ravillaanusha0-cloud/Payment-Success-Analytics"
  },
  {
    number: "04",
    title: "CineMuse – Movie Recommendation",
    description:
      "A movie recommendation application using TF-IDF and cosine similarity to identify movies with similar content.",
    tags: ["Python", "NLP", "TF-IDF", "Cosine Similarity", "Streamlit"],
    focus: ["data-scientist", "ai-ml"],
    demo: "https://cinemuse-4hdafnajlbhff7rg8hhskc5.streamlit.app/",
    github: "https://github.com/ravillaanusha0-cloud/CineMuse"
  },
  {
    number: "05",
    title: "Mobile Review Sentiment Analysis",
    description:
      "A sentiment analysis project exploring opinions and patterns in mobile application reviews.",
    tags: ["Python", "NLP", "Sentiment Analysis"],
    focus: ["data-scientist", "ai-ml"],
    demo: "https://sentimentanalysis-fzcdycqkzp3mf7kegyzmgo.streamlit.app/",
    github: "https://github.com/ravillaanusha0-cloud/Sentiment_Analysis"
  },
  {
    number: "06",
    title: "Retail Sales Analytics",
    description:
      "A retail analytics dashboard designed to explore sales performance and present business insights visually.",
    tags: ["Data Analysis", "Tableau", "Data Visualisation"],
    focus: ["data-analyst", "data-scientist"],
    demo: "https://public.tableau.com/app/profile/r.anusha2337/viz/RetailSalesAnalyticsDashboard_17980143487270/RetailSalesPerformanceDashboard",
    github: "https://github.com/ravillaanusha0-cloud/Retail-Sales-Analysis"
  },
  {
    number: "07",
    title: "Invisibility Cloak",
    description:
      "A computer vision project using OpenCV to detect selected cloak colours and create an invisibility effect.",
    tags: ["Python", "OpenCV", "Computer Vision"],
    focus: ["ai-ml"],
    github: "https://github.com/ravillaanusha0-cloud/invisibility-cloak"
  },
  {
    number: "08",
    title: "CodeRead – AI Code Explainer",
    description:
      "An AI-powered code explanation tool that helps users understand source code through a web interface, with support for multiple AI providers and structured JSON responses.",
    tags: ["Python", "Generative AI", "LLM APIs", "JSON", "Web Development"],
    focus: ["ai-ml"],
    demo: "https://ravillaanusha0-cloud.github.io/CodeRead/",
    github: "https://github.com/ravillaanusha0-cloud/CodeRead"
  },
  {
    number: "10",
    title: "Predictive Maintenance & Anomaly Detection Pipeline",
    description:
      "A hybrid anomaly detection pipeline combining Median/MAD statistical thresholds with Isolation Forest, rolling-window feature engineering and drift simulation, presented through a Streamlit and Plotly dashboard.",
    tags: ["Python", "Pandas", "Scikit-learn", "Anomaly Detection", "Streamlit", "Plotly"],
    focus: ["data-scientist", "ai-ml"],
    demo: "https://predictive-maintenance-pipeline-cequgthd6djedilavjxizd.streamlit.app/",
    github: "https://github.com/ravillaanusha0-cloud/Predictive-Maintenance-Pipeline"
  },
  {
    number: "09",
    title: "Indic Hybrid RAG Evaluation",
    description:
      "A multilingual retrieval-augmented question-answering application for English, Telugu, Kannada and Hindi, combining BM25, character n-gram similarity and Reciprocal Rank Fusion with extractive answers and source citations.",
    tags: ["Python", "NLP", "RAG", "BM25", "RRF", "FastAPI", "Streamlit"],
    focus: ["data-scientist", "ai-ml"],
    demo: "https://indic-hybrid-rag-evaluation-tfnmfpdgyzaq3dvv9xgsib.streamlit.app/",
    github: "https://github.com/ravillaanusha0-cloud/Indic-Hybrid-Rag-Evaluation"
  }
];


/* =========================================
   4. EXPERIENCE & TRAINING
========================================= */

const experience = [
  {
    title: "Full Stack Python Intern",
    organisation: "Hope Foundation",
    date: "December 2025 – January 2026",
    description:
      "Internship experience focused on Python and full-stack development.",
    focus: ["all"]
  },
  {
    title: "Data Analytics Job Simulation",
    organisation: "Deloitte – Forage",
    date: "June 2026",
    description:
      "Completed a virtual job simulation involving data analytics-related tasks.",
    focus: ["data-analyst", "data-scientist"]
  },
  {
    title: "Data Science Training",
    organisation: "ExcelR",
    date: "Completed",
    description:
      "Completed Data Science training covering data science and machine learning topics. Certificate pending.",
    focus: ["data-scientist", "ai-ml"]
  }
];


/* =========================================
   5. HELPER FUNCTIONS
========================================= */

const skillsGrid = document.getElementById("skills-grid");
const projectsGrid = document.getElementById("projects-grid");
const experienceList = document.getElementById("experience-list");

const validFocuses = [
  "all",
  "data-analyst",
  "data-scientist",
  "ai-ml"
];

let currentFocus = "all";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function matchesFocus(item, focus) {
  return focus === "all" ||
    item.focus.includes("all") ||
    item.focus.includes(focus);
}


/* =========================================
   6. RENDER SKILLS
========================================= */

function renderSkills(focus) {
  const visibleSkills = skills.filter(skill =>
    matchesFocus(skill, focus)
  );

  skillsGrid.innerHTML = visibleSkills.map(skill => `
    <article class="skill-card">
      <h3>${escapeHTML(skill.category)}</h3>
      <div class="skill-tags">
        ${skill.items.map(item =>
          `<span>${escapeHTML(item)}</span>`
        ).join("")}
      </div>
    </article>
  `).join("");
}


/* =========================================
   7. RENDER PROJECTS
========================================= */

function renderProjects(focus) {
  const visibleProjects = projects.filter(project =>
    matchesFocus(project, focus)
  );

  projectsGrid.innerHTML = visibleProjects.map(project => {
    const links = [];

    if (project.demo) {
      links.push(`
        <a href="${escapeHTML(project.demo)}"
           target="_blank"
           rel="noopener noreferrer">Live Demo ↗</a>
      `);
    }

    if (project.github) {
      links.push(`
        <a href="${escapeHTML(project.github)}"
           target="_blank"
           rel="noopener noreferrer">GitHub ↗</a>
      `);
    }

    return `
      <article class="project-card">
        <span class="project-number">PROJECT ${project.number}</span>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>

        <div class="project-tags">
          ${project.tags.map(tag =>
            `<span class="project-tag">${escapeHTML(tag)}</span>`
          ).join("")}
        </div>

        ${links.length ? `
          <div class="project-links">
            ${links.join("")}
          </div>
        ` : ""}
      </article>
    `;
  }).join("");
}


/* =========================================
   8. RENDER EXPERIENCE
========================================= */

function renderExperience(focus) {
  const visibleExperience = experience.filter(item =>
    matchesFocus(item, focus)
  );

  experienceList.innerHTML = visibleExperience.map(item => `
    <article class="timeline-item">
      <h3>${escapeHTML(item.title)}</h3>
      <p><strong>${escapeHTML(item.organisation)}</strong></p>
      <p class="timeline-date">${escapeHTML(item.date)}</p>
      <p>${escapeHTML(item.description)}</p>
    </article>
  `).join("");
}


/* =========================================
   9. UPDATE ABOUT SECTION
========================================= */

function updateAbout(focus) {
  const data = careerData[focus];

  document.getElementById("hero-role").textContent = data.role;
  document.getElementById("hero-description").textContent = data.description;
  document.getElementById("about-heading").textContent = data.aboutHeading;
  document.getElementById("about-description").textContent =
    data.aboutDescription;
}


/* =========================================
   10. UPDATE SELECTED BUTTON
========================================= */

function updateSelectedButton(focus) {
  document.querySelectorAll(".career-tab").forEach(button => {
    const isSelected = button.dataset.focus === focus;

    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}


/* =========================================
   11. UPDATE URL
========================================= */

function updateURL(focus) {
  const url = new URL(window.location.href);

  if (focus === "all") {
    url.searchParams.delete("focus");
  } else {
    url.searchParams.set("focus", focus);
  }

  window.history.pushState(
    { focus },
    "",
    url.pathname + url.search + url.hash
  );
}


/* =========================================
   12. CHANGE CAREER FOCUS
========================================= */

function setFocus(focus, updateHistory = true) {
  if (!validFocuses.includes(focus)) {
    focus = "all";
  }

  currentFocus = focus;

  updateSelectedButton(focus);
  updateAbout(focus);
  renderSkills(focus);
  renderProjects(focus);
  renderExperience(focus);

  if (updateHistory) {
    updateURL(focus);
  }
}


/* =========================================
   13. CAREER BUTTON EVENTS
========================================= */

document.querySelectorAll(".career-tab").forEach(button => {
  button.addEventListener("click", () => {
    const selectedFocus = button.dataset.focus;
    setFocus(selectedFocus);
  });
});


/* =========================================
   14. BROWSER BACK / FORWARD
========================================= */

window.addEventListener("popstate", () => {
  const params = new URLSearchParams(window.location.search);
  const focus = params.get("focus") || "all";

  setFocus(focus, false);
});


/* =========================================
   15. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* =========================================
   16. FOOTER YEAR
========================================= */

document.getElementById("current-year").textContent =
  new Date().getFullYear();


/* =========================================
   17. INITIALISE PORTFOLIO
========================================= */

const initialParams = new URLSearchParams(window.location.search);
const requestedFocus = initialParams.get("focus") || "all";

setFocus(requestedFocus, false);