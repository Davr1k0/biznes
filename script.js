const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuButton = document.querySelector("[data-menu-button]");
const timeline = document.querySelector("[data-timeline]");
const tabButtons = document.querySelectorAll("[data-track]");
const range = document.querySelector("[data-hours-range]");
const rangeOutput = document.querySelector("[data-hours-output]");
const recommendation = document.querySelector("[data-recommendation]");
const form = document.querySelector("[data-apply-form]");
const formNote = document.querySelector("[data-form-note]");
const stageSelect = document.querySelector("[data-stage-select]");
const progress = document.querySelector("[data-scroll-progress]");
const backTop = document.querySelector("[data-back-top]");
const revealItems = document.querySelectorAll("[data-reveal]");
const counterItems = document.querySelectorAll("[data-counter]");
const chooseStageLinks = document.querySelectorAll("[data-choose-stage]");
const videoCards = [...document.querySelectorAll("[data-lesson]")];
const courseCount = document.querySelector("[data-course-count]");
const courseProgressFill = document.querySelector("[data-course-progress-fill]");
const panelAction = document.querySelector("[data-panel-action]");
const panelStepTitles = [...document.querySelectorAll("[data-panel-step-title]")];
const panelStepTexts = [...document.querySelectorAll("[data-panel-step-text]")];
const courseProgressKey = "biznesMaktabCourseProgress";

let completedLessons = Number(localStorage.getItem(courseProgressKey) || "0");
completedLessons = Math.min(Math.max(completedLessons, 0), videoCards.length);

const routePanelStates = [
  {
    button: "Start the first lesson",
    steps: [
      ["How to start", "business basics from zero"],
      ["Choose a niche", "idea, demand, first mistakes"],
      ["Build a plan", "first steps without chaos"]
    ]
  },
  {
    button: "Open lesson two",
    steps: [
      ["Lesson 1 opened", "the starting point is done"],
      ["Choose a niche", "test demand and market"],
      ["Prepare the idea", "keep only the strongest option"]
    ]
  },
  {
    button: "Open lesson three",
    steps: [
      ["Niche selected", "move into structure"],
      ["Create a business plan", "goals, costs, next steps"],
      ["Check the numbers", "understand your starting budget"]
    ]
  },
  {
    button: "Open lesson four",
    steps: [
      ["Plan prepared", "you have a launch route"],
      ["Set up marketing", "channels and first customers"],
      ["Package the offer", "make the value clear"]
    ]
  },
  {
    button: "Open lesson five",
    steps: [
      ["Marketing ready", "you know where to look"],
      ["Build sales", "funnel and contacts"],
      ["Turn interest into leads", "a cleaner customer path"]
    ]
  },
  {
    button: "Open lesson six",
    steps: [
      ["Sales path ready", "the customer journey is clear"],
      ["Understand finance", "expenses, reserve, tracking"],
      ["Finish the route", "final launch plan"]
    ]
  },
  {
    button: "Go to application",
    steps: [
      ["All lessons opened", "the route is complete"],
      ["Collect your notes", "niche, sales, finance"],
      ["Take the next step", "send your application"]
    ]
  }
];

const tracks = {
  start: [
    ["01", "Idea and niche", "Check demand, compare competitors, and choose a segment where people actually pay."],
    ["02", "Offer and product", "Create a clear offer that can be sold without long explanations."],
    ["03", "First sales", "Launch a simple funnel: contacts, script, presentation, and follow-ups."],
    ["04", "Launch plan", "Get a list of actions, a starting budget, and a clear route for the first weeks."]
  ],
  sales: [
    ["01", "Funnel diagnosis", "Find weak points: leads, conversion, average order value, and repeat sales."],
    ["02", "Scripts and negotiation", "Write call, message, and meeting scripts for different customer types."],
    ["03", "CRM and control", "Set deal stages, refusal reasons, and weekly performance metrics."],
    ["04", "Sales plan", "Build a quarterly sales plan with channels, tasks, and owners."]
  ],
  finance: [
    ["01", "Money tracking", "Separate revenue, profit, cash gaps, and the owner's personal expenses."],
    ["02", "Margin", "Calculate product profitability and understand what deserves scaling."],
    ["03", "Team and KPI", "Describe roles, areas of responsibility, and simple result metrics."],
    ["04", "Growth plan", "Set 90-day goals, budget, risks, and a management calendar."]
  ]
};

const recommendations = [
  {
    max: 4,
    text: "Light pace: 1 lesson per week and short tasks without overload."
  },
  {
    max: 8,
    text: "Optimal pace: 2 lessons, homework, and a short review."
  },
  {
    max: 12,
    text: "Intensive pace: 2 lessons, deeper tasks, and faster implementation."
  }
];

function renderTimeline(track) {
  timeline.innerHTML = tracks[track]
    .map(
      ([week, title, text], index) => `
        <article class="timeline-item" style="animation-delay: ${index * 70}ms">
          <span class="timeline-week">${week}</span>
          <div>
            <h3>${title}</h3>
            <p>${text}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function setHeaderState() {
  const scrolled = window.scrollY > 24;
  header.classList.toggle("scrolled", scrolled);
  backTop.classList.toggle("visible", window.scrollY > 520);

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progress.style.width = `${percent}%`;
}

function closeMenu() {
  nav.classList.remove("open");
  header.classList.remove("menu-active");
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
}

function setStage(stage) {
  if (!stageSelect) return;
  stageSelect.value = stage;
  stageSelect.classList.remove("invalid");
}

function updateRange() {
  const value = Number(range.value);
  rangeOutput.value = value;
  recommendation.textContent = recommendations.find((item) => value <= item.max).text;
}

function validateForm() {
  let isValid = true;
  const fields = form.querySelectorAll("input, select");

  fields.forEach((field) => {
    const invalid = !field.value.trim();
    field.classList.toggle("invalid", invalid);
    if (invalid) isValid = false;
  });

  return isValid;
}

function animateCounter(element) {
  const target = Number(element.dataset.target);
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progressValue = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progressValue, 3);
    element.textContent = Math.round(target * eased);

    if (progressValue < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function updateCourseProgress() {
  const total = videoCards.length || 1;
  const percent = (completedLessons / total) * 100;
  const panelState = routePanelStates[Math.min(completedLessons, routePanelStates.length - 1)];

  if (courseCount) {
    courseCount.textContent = `${completedLessons} / ${total}`;
  }

  if (courseProgressFill) {
    courseProgressFill.style.width = `${percent}%`;
  }

  videoCards.forEach((card) => {
    const lesson = Number(card.dataset.lesson);
    const isCompleted = lesson <= completedLessons;
    const isUnlocked = lesson <= completedLessons + 1;

    card.classList.toggle("completed", isCompleted);
    card.classList.toggle("locked", !isUnlocked);
    card.querySelector("iframe")?.setAttribute("tabindex", isUnlocked ? "0" : "-1");
  });

  panelStepTitles.forEach((title, index) => {
    title.textContent = panelState.steps[index][0];
  });

  panelStepTexts.forEach((text, index) => {
    text.textContent = panelState.steps[index][1];
  });

  if (panelAction) {
    panelAction.textContent = panelState.button;
  }
}

function completeLesson(lesson) {
  if (!lesson || lesson > completedLessons + 1) return;
  if (lesson <= completedLessons) return;

  completedLessons = lesson;
  localStorage.setItem(courseProgressKey, String(completedLessons));
  updateCourseProgress();
}

function handleLessonClick(card) {
  const lesson = Number(card.dataset.lesson);
  const isUnlocked = lesson <= completedLessons + 1;

  if (!isUnlocked) return;
  completeLesson(lesson);
}

function openLesson(card) {
  const youtubeUrl = card.dataset.youtubeUrl;

  handleLessonClick(card);

  if (youtubeUrl) {
    window.open(youtubeUrl, "_blank", "noopener");
  }
}

function handlePanelAction() {
  if (completedLessons >= videoCards.length) {
    document.querySelector("#apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const nextCard = videoCards[completedLessons];
  if (nextCard) {
    openLesson(nextCard);
  }
}

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  header.classList.toggle("menu-active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    closeMenu();
  }
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-selected", String(item === button));
    });
    renderTimeline(button.dataset.track);
  });
});

range.addEventListener("input", updateRange);

chooseStageLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setStage(link.dataset.chooseStage);
  });
});

videoCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("[data-open-lesson]")) {
      openLesson(card);
      return;
    }

    if (event.target.closest("iframe")) {
      handleLessonClick(card);
    }
  });
});

form.addEventListener("input", (event) => {
  if (event.target.matches("input, select")) {
    event.target.classList.remove("invalid");
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateForm()) {
    formNote.textContent = "Please fill in all fields to submit the application.";
    formNote.classList.remove("success");
    return;
  }

  const lead = Object.fromEntries(new FormData(form).entries());
  const leads = JSON.parse(localStorage.getItem("biznesMaktabLeads") || "[]");
  leads.push({ ...lead, createdAt: new Date().toISOString() });
  localStorage.setItem("biznesMaktabLeads", JSON.stringify(leads));

  form.reset();
  formNote.textContent = "Application saved. For a real website, connect Telegram, email, or CRM.";
  formNote.classList.add("success");
});

document.querySelectorAll("details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll("details").forEach((other) => {
      if (other !== item) other.removeAttribute("open");
    });
  });
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

panelAction?.addEventListener("click", handlePanelAction);
window.addEventListener("scroll", setHeaderState, { passive: true });

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".program-card, .video-card, .trust-item").forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
});

revealItems.forEach((item) => revealObserver.observe(item));
counterItems.forEach((item) => counterObserver.observe(item));

renderTimeline("start");
updateRange();
updateCourseProgress();
setHeaderState();
