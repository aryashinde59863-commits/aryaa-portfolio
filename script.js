(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const linkForm = document.getElementById("linkForm");
  const inputName = document.getElementById("inputName");
  const inputRole = document.getElementById("inputRole");
  const generatedUrl = document.getElementById("generatedUrl");
  const copyLinkBtn = document.getElementById("copyLinkBtn");
  const copyStatus = document.getElementById("copyStatus");

  const DEFAULT_NAME = "Aryaa Shinde";
  const DEFAULT_ROLE = "Full Stack Web Developer & Python Developer";

  // Current year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Dark & Light Mode (identical content in both modes)
  function applyTheme(theme) {
    const mode = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", mode);
    try {
      localStorage.setItem("aryaa-portfolio-theme", mode);
    } catch (_) {}

    if (mode === "light") {
      themeIcon.textContent = "🌙";
      themeLabel.textContent = "Dark Mode";
    } else {
      themeIcon.textContent = "☀️";
      themeLabel.textContent = "Light Mode";
    }
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("aryaa-portfolio-theme") || "dark";
  } catch (_) {}
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Mobile menu
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Initials helper
  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "AS";
    return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  }

  function applyProfileData(name, role) {
    const cleanName = (name || "").trim() || DEFAULT_NAME;
    const cleanRole = (role || "").trim() || DEFAULT_ROLE;

    document.getElementById("navBrandName").textContent = cleanName;
    document.getElementById("heroName").textContent = cleanName;
    document.getElementById("heroRole").textContent = cleanRole;
    document.getElementById("cardName").textContent = cleanName;
    document.getElementById("cardRole").textContent = cleanRole;
    document.getElementById("footerName").textContent = cleanName;
    document.getElementById("avatarInitials").textContent = getInitials(cleanName);
    document.title = `${cleanName} | ${cleanRole}`;

    document.querySelectorAll(".about-name-inline").forEach((el) => {
      el.textContent = cleanName;
    });
  }

  function buildPortfolioLink(name, role) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = new URL(base.startsWith("http") ? base : "https://example.com/aryaa-portfolio/");
    const n = (name || "").trim();
    const r = (role || "").trim();
    if (n) url.searchParams.set("name", n);
    if (r) url.searchParams.set("role", r);
    return url.toString();
  }

  const params = new URLSearchParams(window.location.search);
  const urlName = params.get("name") || DEFAULT_NAME;
  const urlRole = params.get("role") || DEFAULT_ROLE;

  inputName.value = urlName;
  inputRole.value = urlRole;
  applyProfileData(urlName, urlRole);
  generatedUrl.value = buildPortfolioLink(urlName, urlRole);

  linkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyProfileData(inputName.value, inputRole.value);
    generatedUrl.value = buildPortfolioLink(inputName.value, inputRole.value);
    copyStatus.textContent = "Portfolio link generated!";
  });

  copyLinkBtn.addEventListener("click", async () => {
    const text = generatedUrl.value;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Link copied!";
    } catch (_) {
      generatedUrl.select();
      document.execCommand("copy");
      copyStatus.textContent = "Link selected — press Ctrl+C / Cmd+C to copy.";
    }
  });

  // Scroll animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();