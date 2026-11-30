// ========== DANE PROJEKTÓW (edytuj lub dodawaj tutaj) ==========
const PROJECTS = [
  {
    id: "portfolio",
    title: "Portfolio na GitHub Pages",
    category: "web",
    categoryLabel: "Web",
    shortDesc: "Lekka strona wizytówka w czystym HTML, CSS i JS bez zewnętrznych frameworków.",
    fullDesc:
      "Responsywna strona portfolio z przełącznikiem motywu zapisywanym w localStorage, filtrowaniem projektów i natywnym oknem modalnym <dialog>.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    learned:
      "Praca ze zmiennymi CSS (custom properties), dostępność modali oraz czyste oddzielenie struktury, stylów i logiki.",
    repoUrl: "https://github.com/twoj-nick/twoj-nick.github.io",
    demoUrl: "https://twoj-nick.github.io"
  },
  {
    id: "md-pipeline",
    title: "Konwerter dokumentacji do Markdown",
    category: "automation",
    categoryLabel: "Automatyzacja",
    shortDesc: "Skrypt porządkujący notatki i eksporty PDF/HTML do spójnego formatu Markdown.",
    fullDesc:
      "Narzędzie stworzone na potrzeby uporządkowania bazy wiedzy. Czyści nadmiarowe znaczniki, standaryzuje nagłówki i przygotowuje pliki pod dalsze wyszukiwanie.",
    tags: ["Python", "Markdown", "CLI"],
    learned:
      "Parsowanie tekstu wyrażeniami regularnymi, obsługa kodowania znaków i projektowanie powtarzalnego pipeline'u plików.",
    repoUrl: "https://github.com/twoj-nick/md-pipeline",
    demoUrl: ""
  },
  {
    id: "workout-calc",
    title: "Prosty kalkulator objętości treningowej",
    category: "web",
    categoryLabel: "Web",
    shortDesc: "Aplikacja w przeglądarce do szybkiego liczenia tonażu i zapisywania serii lokalnie.",
    fullDesc:
      "Niewielka aplikacja webowa pozwalająca dodać ćwiczenie, ciężar i powtórzenia, a następnie podliczająca łączną objętość sesji z zapisem w localStorage.",
    tags: ["HTML5", "CSS Grid", "JavaScript", "localStorage"],
    learned:
      "Dynamiczne renderowanie elementów DOM, delegacja zdarzeń i walidacja formularzy po stronie przeglądarki.",
    repoUrl: "https://github.com/twoj-nick/workout-calc",
    demoUrl: ""
  }
];

// ========== MOTYW (DARK / LIGHT) ==========
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = themeToggleBtn.querySelector(".theme-icon");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
applyTheme(savedTheme || "dark");

themeToggleBtn.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ========== RENDEROWANIE I FILTROWANIE PROJEKTÓW ==========
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div>
          <div class="project-meta">
            <span>${project.categoryLabel}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.shortDesc}</p>
        </div>

        <div>
          <ul class="tag-list">
            ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
          </ul>

          <div class="project-footer">
            <button class="link-btn" type="button" data-open-modal="${project.id}">
              Szczegóły →
            </button>
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">
              Kod ↗
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

// ========== MODAL ZE SZCZEGÓŁAMI ==========
const modal = document.getElementById("project-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalTags = document.getElementById("modal-tags");
const modalLearned = document.getElementById("modal-learned");
const modalLinks = document.getElementById("modal-links");

projectsGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-modal]");
  if (!trigger) return;

  const project = PROJECTS.find((p) => p.id === trigger.dataset.openModal);
  if (!project) return;

  modalTitle.textContent = project.title;
  modalDescription.textContent = project.fullDesc;
  modalLearned.textContent = project.learned;
  modalTags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join("");

  let linksHtml = `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Repozytorium ↗</a>`;
  if (project.demoUrl) {
    linksHtml += `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Podgląd live ↗</a>`;
  }
  modalLinks.innerHTML = linksHtml;

  modal.showModal();
});

modalCloseBtn.addEventListener("click", () => modal.close());

// Zamknięcie po kliknięciu w tło poza oknem modala
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

// ========== KOPIOWANIE E-MAILA + TOAST ==========
const copyEmailBtn = document.getElementById("copy-email-btn");
const toast = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2500);
}

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Skopiowano: ${email}`);
  } catch {
    showToast("Nie udało się skopiować — zaznacz adres poniżej.");
  }
});

// ========== ANIMACJA SEKCJI PRZY PRZEWIJANIU ==========
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// ========== AKTUALNY ROK W STOPCE ==========
document.getElementById("year").textContent = new Date().getFullYear();