
/* =========================================
   ANUSHA PORTFOLIO
   Career selector + dynamic portfolio content
========================================= */

/* CAREER CONTENT */

const careerData = {
  all: {
    title: "Turning data into <span>meaningful decisions.</span>",
    description:
      "A Computer Science and Mathematics graduate exploring data analytics, data science and intelligent applications through practical projects.",
    about:
      "I am a 2026 B.Sc. Computer Science and Mathematics graduate from NMKRV College for Women, Bangalore University. I enjoy working with data, solving problems and building useful applications.",
    skillsIntro:
      "A practical toolkit developed through training and project work.",
    skills: [
      {
        title: "Programming & Data",
        items: ["Python", "SQL", "JavaScript", "Pandas", "NumPy"]
      },
      {
        title: "Analytics & Databases",
        items: ["Data Cleaning", "EDA", "Statistical Analysis", "MySQL", "Excel"]
      },
      {
        title: "Machine Learning",
        items: ["scikit-learn", "Classification", "Regression", "KNN", "Model Evaluation"]
      },
      {
        title: "Deep Learning & NLP",
        items: ["TensorFlow", "LSTM", "GRU", "DistilBERT", "TF-IDF"]
      },
      {
        title: "Visualization & Apps",
        items: ["Tableau", "Power BI", "Plotly", "Streamlit"]
      },
      {
        title: "Development Tools",
        items: ["Git", "GitHub", "Jupyter Notebook", "HTML", "CSS", "pytest"]
      }
    ]
  },

  "data-analyst": {
    title: "Finding the story <span>behind the data.</span>",
    description:
      "I use Python, SQL and visualization tools to explore data, investigate business questions and communicate findings through dashboards and reports.",
    about:
      "My analytics interests include data preparation, SQL-based investigation, exploratory analysis and business reporting. I enjoy turning raw datasets into clear dashboards and useful insights.",
    skillsIntro:
      "Analytics, reporting, data preparation and database tools.",
    skills: [
      {
        title: "Programming & Querying",
        items: ["Python", "SQL", "Pandas", "NumPy"]
      },
      {
        title: "Data Analysis",
        items: ["Data Cleaning", "EDA", "Statistical Analysis", "Data Validation"]
      },
      {
        title: "Databases",
        items: ["MySQL", "SQLite", "SQL Queries"]
      },
      {
        title: "Reporting & Visualization",
        items: ["Excel", "Tableau", "Power BI", "Plotly", "Dashboards"]
      },
      {
        title: "Tools",
        items: ["Jupyter Notebook", "Streamlit", "Git", "GitHub"]
      }
    ]
  },

  "data-scientist": {
    title: "Learning from data. <span>Building predictive models.</span>",
    description:
      "I explore datasets, prepare features, build machine learning models and evaluate their performance through practical applications.",
    about:
      "My data science projects combine exploratory analysis, data preparation, model development and evaluation. I am especially interested in NLP, recommendation systems and predictive analytics.",
    skillsIntro:
      "Data preparation, modelling, evaluation and visualization.",
    skills: [
      {
        title: "Programming & Data",
        items: ["Python", "SQL", "Pandas", "NumPy"]
      },
      {
        title: "Data Preparation",
        items: ["EDA", "Data Cleaning", "Feature Engineering", "Preprocessing"]
      },
      {
        title: "Machine Learning",
        items: ["scikit-learn", "Classification", "Regression", "KNN"]
      },
      {
        title: "Deep Learning & NLP",
        items: ["TensorFlow", "LSTM", "BiLSTM", "GRU", "DistilBERT", "TF-IDF"]
      },
      {
        title: "Evaluation & Visualization",
        items: ["Model Evaluation", "Precision", "Recall", "Macro F1", "Plotly"]
      },
      {
        title: "Tools",
        items: ["Jupyter Notebook", "Streamlit", "Git", "GitHub"]
      }
    ]
  },

  "ai-ml": {
    title: "Building intelligent <span>solutions with Python.</span>",
    description:
      "I explore machine learning, deep learning and computer vision to turn ideas into practical, testable applications.",
    about:
      "I am interested in building intelligent applications using Python, machine learning and deep learning. My project work includes NLP classification, recommendation systems, predictive maintenance and computer vision.",
    skillsIntro:
      "Machine learning, deep learning and application development.",
    skills: [
      {
        title: "Programming",
        items: ["Python", "SQL", "JavaScript"]
      },
      {
        title: "Machine Learning",
        items: ["scikit-learn", "Classification", "Regression", "KNN"]
      },
      {
        title: "Deep Learning & NLP",
        items: ["TensorFlow", "LSTM", "BiLSTM", "GRU", "DistilBERT", "TF-IDF"]
      },
      {
        title: "Data Processing",
        items: ["Pandas", "NumPy", "Preprocessing", "Model Evaluation"]
      },
      {
        title: "Application Development",
        items: ["Streamlit", "Plotly", "HTML", "CSS"]
      },
      {
        title: "Engineering Tools",
        items: ["Git", "GitHub", "pytest", "Jupyter Notebook", "OpenCV"]
      }
    ]
  }
};


/* PROJECT DATA
   Add a career tag to control which views display each project.
*/

const projects = [
  {
    name: "XENTA Payment Intelligence",
    type: "Payment Analytics",
    focus: ["data-analyst"],
    description:
      "A payment intelligence project designed to explore payment performance and present transaction-related insights through an interactive application.",
    tags: ["Python", "SQL", "SQLite", "Streamlit", "Plotly"],
    github:
      "https://github.com/ravillaanusha0-cloud/XENTA-Payment-Intelligence",
    demo:
      "https://xenta-payment-intelligence-6gkmgmak8ppmryp9jdjwhs.streamlit.app/"
  },

  {
    name: "Predictive Maintenance Intelligence",
    type: "Predictive Analytics",
    focus: ["data-scientist", "ai-ml"],
    description:
      "An industrial predictive maintenance project using simulated machine sensor data, statistical anomaly detection, automated tests and an interactive dashboard.",
    tags: ["Python", "Statistics", "Streamlit", "Plotly", "pytest"],
    github:
      "https://github.com/ravillaanusha0-cloud/PredictiveMaintenanceIntelligence",
    demo:
      "https://predictivemaintenanceintelligence-kcw6e49a4qnopne6qbdtkq.streamlit.app/"
  },

  {
    name: "Payment Success Rate Dashboard",
    type: "Business Dashboard",
    focus: ["data-analyst"],
    description:
      "An interactive payment success rate dashboard built to present payment performance information in a clear visual format.",
    tags: ["Python", "Streamlit", "Data Analytics", "Dashboard"],
    github: null,
    demo:
      "https://payment-success-analytics-jhodj3mtqgs3e4rz5p7jts.streamlit.app/"
  },

  {
    name: "CineMuse",
    type: "Recommendation System",
    focus: ["data-scientist", "ai-ml"],
    description:
      "A content-based movie recommendation application using TF-IDF vectorization and cosine similarity, with movie discovery features.",
    tags: ["Python", "Pandas", "scikit-learn", "TF-IDF", "Streamlit"],
    github:
      "https://github.com/ravillaanusha0-cloud/CineMuse",
    demo:
      "https://cinemuse-4hdafnajlbhff7rg8hhskc.streamlit.app/"
  },

  {
    name: "Mobile Review Sentiment Analysis",
    type: "NLP & Deep Learning",
    focus: ["data-scientist", "ai-ml"],
    description:
      "A sentiment analysis project using mobile app reviews to explore text preprocessing and compare machine learning and deep learning approaches.",
    tags: ["Python", "NLP", "Machine Learning", "Deep Learning"],
    github: null,
    demo:
      "https://sentimentanalysis-fzcdycqkzp3mf7kegyzmgo.streamlit.app/"
  },

  {
    name: "Retail Sales Analytics",
    type: "Business Intelligence",
    focus: ["data-analyst", "data-scientist"],
    description:
      "A retail sales analysis project exploring sales performance and business trends, presented through an interactive Tableau dashboard.",
    tags: ["Data Analysis", "Excel", "Tableau", "Business Intelligence"],
    github: null,
    demo:
      "https://public.tableau.com/app/profile/r.anusha2337/viz/RetailSalesAnalyticsDashboard_17980143487270/RetailSalesPerformanceDashboard"
  },

  {
    name: "Invisibility Cloak",
    type: "Computer Vision",
    focus: ["ai-ml"],
    description:
      "A computer vision project using OpenCV to detect selected cloak colours, with modular detection code and automated tests.",
    tags: ["Python", "OpenCV", "NumPy", "Computer Vision", "pytest"],
    github:
      "https://github.com/ravillaanusha0-cloud/invisibility-cloak",
    demo: null
  },

  {
    name: "DataMind",
    type: "CSV Analytics Tool",
    focus: ["data-analyst", "data-scientist"],
    description:
      "A CSV analytics and prediction tool added to the portfolio to showcase data exploration and interactive analysis.",
    tags: ["Data Analytics", "CSV", "JavaScript"],
    github: null,
    demo: null
  }
];


/* EXPERIENCE AND ACHIEVEMENTS */

const experience = [
  {
    date: "DEC 2025 – JAN 2026",
    title: "Full Stack Python Intern",
    organization: "Hope Foundation",
    focus: ["all", "data-analyst", "data-scientist", "ai-ml"],
    description:
      "Completed a full stack Python internship, gaining practical exposure to Python development."
  },

  {
    date: "JUNE 2026",
    title: "Data Analytics Job Simulation",
    organization: "Deloitte · Virtual Experience",
    focus: ["data-analyst", "data-scientist"],
    description:
      "Completed a virtual job simulation focused on data analytics activities. This was a job simulation, not employment."
  },

  {
    date: "COMPLETED · CERTIFICATE PENDING",
    title: "Data Science Training",
    organization: "ExcelR",
    focus: ["data-scientist", "ai-ml"],
    description:
      "Completed Data Science training covering statistics, Python, machine learning, deep learning and MLOps."
  },

  {
    date: "UNDERGRADUATE YEARS",
    title: "Sanskrit Department Topper",
    organization: "NMKRV College for Women",
    focus: ["all", "data-analyst", "data-scientist", "ai-ml"],
    description:
      "Achieved department topper recognition across all three undergraduate years."
  }
];


/* DISPLAY LABELS */

const focusLabels = {
  all: "All Areas",
  "data-analyst": "Data Analyst",
  "data-scientist": "Data Scientist",
  "ai-ml": "AI/ML Engineer"
};


/* DOM ELEMENTS */

const careerTabs = document.querySelectorAll(".career-tab");

const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");

const aboutTitle = document.getElementById("about-title");
const aboutCopy = document.getElementById("about-copy");

const skillsGrid = document.getElementById("skills-grid");
const skillsLabel = document.getElementById("skills-label");
const skillsIntro = document.getElementById("skills-intro");

const projectsGrid = document.getElementById("projects-grid");
const projectsLabel = document.getElementById("projects-label");

const experienceList = document.getElementById("experience-list");
const filterStatus = document.getElementById("filter-status");


/* RENDER SKILLS */

function renderSkills(skillGroups) {
  skillsGrid.replaceChildren();

  skillGroups.forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill-card";

    const heading = document.createElement("h3");
    heading.textContent = group.title;

    const tagsContainer = document.createElement("div");
    tagsContainer.className = "skill-tags";

    group.items.forEach((item) => {
      const tag = document.createElement("span");
      tag.textContent = item;
      tagsContainer.appendChild(tag);
    });

    card.append(heading, tagsContainer);
    skillsGrid.appendChild(card);
  });
}


/* RENDER PROJECTS */

function renderProjects(focus) {
  projectsGrid.replaceChildren();

  const visibleProjects = projects.filter((project) => {
    return focus === "all" || project.focus.includes(focus);
  });

  visibleProjects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const top = document.createElement("div");
    top.className = "project-top";

    const number = document.createElement("span");
    number.className = "project-index";
    number.textContent = `PROJECT / ${String(index + 1).padStart(2, "0")}`;

    const type = document.createElement("span");
    type.className = "project-type";
    type.textContent = project.type;

    top.append(number, type);

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "project-tags";

    project.tags.forEach((item) => {
      const tag = document.createElement("span");
      tag.textContent = item;
      tags.appendChild(tag);
    });

    const links = document.createElement("div");
    links.className = "project-links";

    if (project.github) {
      links.appendChild(
        createProjectLink(project.github, "GitHub ↗")
      );
    }

    if (project.demo) {
      links.appendChild(
        createProjectLink(project.demo, "Live Demo ↗")
      );
    }

    card.append(top, title, description, tags);

    if (links.children.length > 0) {
      card.appendChild(links);
    }

    projectsGrid.appendChild(card);
  });

  projectsLabel.textContent =
    `${visibleProjects.length} PROJECT${visibleProjects.length === 1 ? "" : "S"}`;

  return visibleProjects.length;
}


/* CREATE SAFE EXTERNAL LINKS */

function createProjectLink(url, label) {
  const link = document.createElement("a");

  link.href = url;
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  return link;
}


/* RENDER EXPERIENCE */

function renderExperience(focus) {
  experienceList.replaceChildren();

  const visibleExperience = experience.filter((item) => {
    return item.focus.includes("all") ||
           item.focus.includes(focus);
  });

  visibleExperience.forEach((item) => {
    const row = document.createElement("article");
    row.className = "timeline-item";

    const date = document.createElement("div");
    date.className = "timeline-date";
    date.textContent = item.date;

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = item.title;

    const organization = document.createElement("div");
    organization.className = "timeline-org";
    organization.textContent = item.organization;

    const description = document.createElement("p");
    description.textContent = item.description;

    details.append(title, organization, description);
    row.append(date, details);

    experienceList.appendChild(row);
  });
}


/* UPDATE ABOUT HEADING */

function updateAboutHeading(focus) {
  const headings = {
    all: "Analytical thinking.<br><span>Practical building.</span>",
    "data-analyst": "Curious about data.<br><span>Focused on impact.</span>",
    "data-scientist": "Exploring patterns.<br><span>Testing predictions.</span>",
    "ai-ml": "Engineering ideas.<br><span>Building intelligent tools.</span>"
  };

  aboutTitle.innerHTML = headings[focus];
}


/* UPDATE URL */

function updateCareerURL(focus) {
  const url = new URL(window.location.href);

  if (focus === "all") {
    url.searchParams.delete("focus");
  } else {
    url.searchParams.set("focus", focus);
  }

  window.history.pushState({ focus }, "", url);
}


/* MAIN CAREER FILTER */

function setFocus(focus, updateURL = true) {
  if (!Object.prototype.hasOwnProperty.call(careerData, focus)) {
    focus = "all";
  }

  const data = careerData[focus];

  heroTitle.innerHTML = data.title;
  heroDescription.textContent = data.description;

  aboutCopy.textContent = data.about;

  skillsIntro.textContent = data.skillsIntro;
  skillsLabel.textContent = focusLabels[focus].toUpperCase();

  updateAboutHeading(focus);

  renderSkills(data.skills);

  const projectCount = renderProjects(focus);

  renderExperience(focus);

  careerTabs.forEach((tab) => {
    const isActive = tab.dataset.focus === focus;

    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });

  if (focus === "all") {
    filterStatus.textContent =
      `Showing the complete portfolio · ${projectCount} projects`;
  } else {
    filterStatus.textContent =
      `Showing ${focusLabels[focus]} content · ${projectCount} relevant projects`;
  }

  if (updateURL) {
    updateCareerURL(focus);
  }
}


/* CAREER TAB EVENTS */

careerTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setFocus(tab.dataset.focus);
  });
});


/* BROWSER BACK AND FORWARD SUPPORT */

window.addEventListener("popstate", () => {
  const params = new URLSearchParams(window.location.search);
  const focus = params.get("focus") || "all";

  setFocus(focus, false);
});


/* MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


/* FOOTER YEAR */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* INITIAL PAGE LOAD
   Opens the career view contained in the URL.
*/

const initialParams = new URLSearchParams(window.location.search);
const initialFocus = initialParams.get("focus") || "all";

setFocus(initialFocus, false);
