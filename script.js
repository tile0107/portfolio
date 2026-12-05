// ========== DANE PROJEKTÓW (wspólne dla Portfolio i Linkowni) ==========
const PROJECTS = [
  {
    id: "gargantua-simulator",
    title: "Gargantua Simulator",
    category: "web",
    categoryLabel: "Web",
    shortDesc:
      "Interaktywna symulacja czarnej dziury Gargantua z dyskiem akrecyjnym i soczewkowaniem grawitacyjnym działająca w przeglądarce.",
    fullDesc:
      "Przeglądarkowa wizualizacja i symulator supermasywnej czarnej dziury Gargantua, pozwalający obserwować dysk akrecyjny oraz zakrzywienie światła w czasie rzeczywistym.",
    tags: ["HTML5", "CSS3", "JavaScript", "Canvas / WebGL"],
    learned:
      "Renderowanie grafiki w czasie rzeczywistym w przeglądarce, praca z kamerą i parametrami symulacji oraz optymalizacja animacji.",
    demoUrl: "https://tile0107.github.io/gargantua-simulator/",
    repoUrl: "https://github.com/tile0107/gargantua-simulator"
  },
  {
    id: "messenger-voice-dl",
    title: "messenger-voice-dl",
    category: "automation",
    categoryLabel: "Automatyzacja",
    shortDesc:
      "Narzędzie do wygodnego pobierania i zapisywania wiadomości głosowych z komunikatora Messenger.",
    fullDesc:
      "Skrypt działający w przeglądarce, stworzony do szybkiego wyciągania i zapisywania nagrań głosowych z rozmów w Messengerze jako lokalne pliki audio.",
    tags: ["JavaScript", "Browser", "Audio", "DOM"],
    learned:
      "Analiza żądań sieciowych i struktury DOM w przeglądarce, obsługa strumieni audio oraz pobieranie plików po stronie klienta.",
    demoUrl: "",
    repoUrl: "https://github.com/tile0107/messenger-voice-dl"
  },
  {
    id: "mib-std2-aatokombi0369t",
    title: "mib-std2-AAtoKombi0369t",
    category: "automation",
    categoryLabel: "Automatyzacja",
    shortDesc:
      "Narzędzie i modyfikacja dla jednostek MIB STD2 (0369T) umożliwiająca przekazywanie danych z Android Auto na wyświetlacz zegarów (Kombi).",
    fullDesc:
      "Projekt przygotowany z myślą o jednostkach multimedialnych MIB STD2 w wersji 0369T w celu obsługi komunikacji między Android Auto a zestawem wskaźników (Kombi).",
    tags: ["MIB STD2", "Android Auto", "Automotive", "Scripting"],
    learned:
      "Praca ze strukturą oprogramowania jednostek MIB STD2, konfiguracją interfejsów komunikacyjnych oraz testowaniem modyfikacji w środowisku docelowym.",
    demoUrl: "",
    repoUrl: "https://github.com/tile0107/mib-std2-AAtoKombi0369t"
  },
  {
    id: "mdchan-downloader",
    title: "md-chan downloader",
    category: "web",
    categoryLabel: "Web",
    shortDesc:
      "Aplikacja w przeglądarce do szybkiego pobierania filmów z YouTube, Twittera (X), Instagrama, TikToka i Pinteresta.",
    fullDesc:
      "Niewielka aplikacja webowa pozwalająca pobierać filmy w formacie MP4 z popularnych portali społecznościowych bezpośrednio z poziomu przeglądarki.",
    tags: ["HTML5", "CSS Grid", "JavaScript", "localStorage"],
    learned:
      "Implementacja rozwiązań opartych o API takie jak cobalt, obsługa formularzy i asynchronicznych zapytań w JavaScript.",
    demoUrl: "https://tile0107.github.io/mdchandownloader/",
    repoUrl: "https://github.com/tile0107/mdchandownloader"
  },
  {
    id: "mdchan-clicker",
    title: "md-chan clicker",
    category: "web",
    categoryLabel: "Web",
    shortDesc:
      "Przeglądarkowa gra typu clicker z ulepszeniami, progresją i zapisem stanu rozgrywki.",
    fullDesc:
      "Interaktywna gra typu clicker działająca w przeglądarce, w której gracz zdobywa punkty, odblokowuje ulepszenia i rozwija swój wynik.",
    tags: ["HTML5", "CSS3", "JavaScript", "localStorage"],
    learned:
      "Zarządzanie stanem gry w JavaScript, pętle czasowe, obsługa zdarzeń oraz zapisywanie postępów w localStorage.",
    demoUrl: "https://tile0107.github.io/klikxorr/",
    repoUrl: "https://github.com/tile0107/klikxorr"
  },
  {
    id: "republic-of-markdown",
    title: "Republic of Markdown",
    category: "web",
    categoryLabel: "Web",
    shortDesc:
      "Projekt webowy poświęcony pracy z formatem Markdown i przejrzystej prezentacji treści.",
    fullDesc:
      "Strona i narzędzie webowe skupione wokół składni Markdown — wygodnego tworzenia, formatowania i organizacji dokumentów tekstowych.",
    tags: ["HTML5", "CSS3", "JavaScript", "Markdown"],
    learned:
      "Praca ze składnią i renderowaniem Markdown w przeglądarce, projektowanie czytelnego interfejsu oraz publikacja na GitHub Pages.",
    demoUrl: "https://tile0107.github.io/republicofmarkdown/",
    repoUrl: "https://github.com/tile0107/republicofmarkdown"
  },
  {
    id: "md-pipeline",
    title: "Konwerter dokumentacji do Markdown",
    category: "automation",
    categoryLabel: "Automatyzacja",
    shortDesc:
      "Narzędzie porządkujące notatki i eksporty PDF/HTML do spójnego formatu Markdown.",
    fullDesc:
      "Narzędzie stworzone na potrzeby uporządkowania bazy wiedzy. Czyści nadmiarowe znaczniki, standaryzuje nagłówki i przygotowuje pliki pod dalsze wyszukiwanie.",
    tags: ["Python", "Markdown", "CLI"],
    learned:
      "Parsowanie tekstu wyrażeniami regularnymi, obsługa kodowania znaków i projektowanie powtarzalnego pipeline'u plików.",
    demoUrl: "https://tile0107.github.io/konwerteronline/",
    repoUrl: "https://github.com/tile0107/konwerteronline"
  }
];

// ========== MOTYW (DARK / LIGHT) ==========
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  if (themeToggleBtn) {
    const themeIcon = themeToggleBtn.querySelector(".theme-icon");
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme || "dark");

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

// ========== MENU MOBILNE ==========
const menuToggleBtn = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

function setMobileMenuOpen(isOpen) {
  if (!menuToggleBtn || !mainNav) return;
  mainNav.classList.toggle("open", isOpen);
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  const menuIcon = menuToggleBtn.querySelector(".menu-icon");
  if (menuIcon) {
    menuIcon.textContent = isOpen ? "✕" : "☰";
  }
}

if (menuToggleBtn && mainNav) {
  menuToggleBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !mainNav.classList.contains("open");
    setMobileMenuOpen(isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (
      mainNav.classList.contains("open") &&
      !mainNav.contains(event.target) &&
      !menuToggleBtn.contains(event.target)
    ) {
      setMobileMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      setMobileMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820 && mainNav.classList.contains("open")) {
      setMobileMenuOpen(false);
    }
  });
}

// ========== TOAST & KOPIOWANIE DO SCHOWKA ==========
const toast = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2500);
}

async function copyToClipboard(text, customLabel) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(customLabel || `Skopiowano: ${text}`);
  } catch {
    showToast("Nie udało się skopiować — zaznacz adres ręcznie.");
  }
}

document.addEventListener("click", (event) => {
  const copyTrigger = event.target.closest("[data-copy-text]");
  if (!copyTrigger) return;
  copyToClipboard(copyTrigger.dataset.copyText);
});

const copyLinkowniaUrlBtn = document.getElementById("copy-linkownia-url");
if (copyLinkowniaUrlBtn) {
  copyLinkowniaUrlBtn.addEventListener("click", () => {
    const cleanUrl = window.location.href.split("#")[0];
    copyToClipboard(cleanUrl, `Skopiowano adres Linkowni: ${cleanUrl}`);
  });
}

// ========== RENDEROWANIE PROJEKTÓW NA STRONIE GŁÓWNEJ ==========
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll("[data-filter]");

function renderProjects(filter = "all") {
  if (!projectsGrid) return;

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div>
          <div class="project-meta">
            <span>${project.categoryLabel}</span>
            ${project.demoUrl ? '<span class="badge-live">Live</span>' : ""}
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
            <div class="project-footer-links">
              <a href="linkownia.html#projekty-linkownia">Linkownia</a>
              ${
                project.demoUrl
                  ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Live ↗</a>`
                  : ""
              }
              <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Kod ↗</a>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

if (projectsGrid) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects();
}

// ========== MODAL ZE SZCZEGÓŁAMI (STRONA GŁÓWNA) ==========
const modal = document.getElementById("project-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalTags = document.getElementById("modal-tags");
const modalLearned = document.getElementById("modal-learned");
const modalLinks = document.getElementById("modal-links");

if (projectsGrid && modal) {
  projectsGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-modal]");
    if (!trigger) return;

    const project = PROJECTS.find((p) => p.id === trigger.dataset.openModal);
    if (!project) return;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.fullDesc;
    modalLearned.textContent = project.learned;
    modalTags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join("");

    let linksHtml = "";
    if (project.demoUrl) {
      linksHtml += `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Otwórz aplikację ↗</a>`;
    }
    linksHtml += `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Repozytorium ↗</a>`;
    linksHtml += `<a href="linkownia.html" class="btn btn-secondary">Linkownia →</a>`;
    modalLinks.innerHTML = linksHtml;

    modal.showModal();
  });

  modalCloseBtn.addEventListener("click", () => modal.close());

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
}

// ========== RENDEROWANIE KART NA PODSTRONIE LINKOWNIA ==========
const linkowniaGrid = document.getElementById("linkownia-projects-grid");
const linkowniaFilterButtons = document.querySelectorAll("[data-linkownia-filter]");

function renderLinkownia(filter = "all") {
  if (!linkowniaGrid) return;

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  linkowniaGrid.innerHTML = filtered
    .map((project) => {
      const targetUrl = project.demoUrl || project.repoUrl;
      return `
      <article class="linkownia-card">
        <div>
          <div class="project-meta">
            <span>${project.categoryLabel}</span>
            ${project.demoUrl ? '<span class="badge-live">Live ↗</span>' : ""}
          </div>
          <h3>${project.title}</h3>
          <p>${project.shortDesc}</p>
          <a class="linkownia-url" href="${targetUrl}" target="_blank" rel="noopener noreferrer">
            ${targetUrl}
          </a>
        </div>

        <div>
          <ul class="tag-list">
            ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
          </ul>

          <div class="linkownia-actions">
            <div class="linkownia-actions-group">
              <a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                Otwórz ↗
              </a>
              <button class="btn btn-secondary btn-sm" type="button" data-copy-text="${targetUrl}">
                Kopiuj link
              </button>
            </div>
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="link-btn">
              Kod ↗
            </a>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

if (linkowniaGrid) {
  linkowniaFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      linkowniaFilterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderLinkownia(btn.dataset.linkowniaFilter);
    });
  });

  renderLinkownia();
}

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
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
