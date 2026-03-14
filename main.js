document.addEventListener("DOMContentLoaded", function() {
  const storedEngine = localStorage.getItem("searchEngine");
  const storedTheme = localStorage.getItem("theme") || "dark";
  const storedFont = localStorage.getItem("font");
  const storedTitle = localStorage.getItem("customTitle");
  const storedSubtitle = localStorage.getItem("customSubtitle");

  const searchEngineSelect = document.getElementById("searchEngine");
  const fontChoiceSelect = document.getElementById("fontChoice");
  const themeSelect = document.getElementById("theme");
  const customTitleInput = document.getElementById("customTitle");
  const customSubtitleInput = document.getElementById("customSubtitle");
  const welcomeTitle = document.getElementById("welcomeTitle");
  const welcomeSubtitle = document.getElementById("welcomeSubtitle");
  const settingsMenu = document.getElementById("settingsMenu");
  const settingsBtn = document.querySelector(".settings-btn");
  const saveBtn = document.getElementById("saveSettings");
  const searchQuery = document.getElementById("searchQuery");
  const searchBtn = document.getElementById("searchBtn");
  const kagiDuckLink = document.getElementById("kagi_Duckduckgo_only");

  function updateKagiDuckLinkVisibility() {
    const engine = localStorage.getItem("searchEngine") || "https://www.google.com/search?q=";
    const isDuck = engine.startsWith("https://duckduckgo.com/");
    const isKagi = engine.startsWith("https://kagi.com/");
    kagiDuckLink.style.display = (isDuck || isKagi) ? "block" : "none";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.style.setProperty("--bg", "#121212");
      document.documentElement.style.setProperty("--color", "#f1f1f1");
      document.documentElement.style.setProperty("--card", "#1e1e1e");
      document.documentElement.style.setProperty("--border", "#333");
      document.documentElement.style.setProperty("--accent", "#60a5fa");
    } else if (theme === "blue") {
      document.documentElement.style.setProperty("--bg", "#eaf1ff");
      document.documentElement.style.setProperty("--color", "#00214d");
      document.documentElement.style.setProperty("--card", "#ffffff");
      document.documentElement.style.setProperty("--border", "#bfd7ff");
      document.documentElement.style.setProperty("--accent", "#2463eb");
    } else {
      document.documentElement.style.setProperty("--bg", "#f8f9fa");
      document.documentElement.style.setProperty("--color", "#202124");
      document.documentElement.style.setProperty("--card", "#ffffff");
      document.documentElement.style.setProperty("--border", "#e0e0e0");
      document.documentElement.style.setProperty("--accent", "#2563eb");
    }
  }

  // Initial values
  if (storedEngine) searchEngineSelect.value = storedEngine;
  if (storedTheme) applyTheme(storedTheme);
  if (storedFont) document.body.style.fontFamily = storedFont;
  if (storedTitle) { welcomeTitle.textContent = storedTitle; customTitleInput.value = storedTitle; }
  if (storedSubtitle) { welcomeSubtitle.textContent = storedSubtitle; customSubtitleInput.value = storedSubtitle; }

  updateKagiDuckLinkVisibility();

  // Settings button toggle
  settingsBtn.addEventListener("click", () => {
    settingsMenu.style.display = (settingsMenu.style.display === "block") ? "none" : "block";
  });

  // Save settings
  saveBtn.addEventListener("click", () => {
    const engine = searchEngineSelect.value;
    const theme = themeSelect.value;
    const font = fontChoiceSelect.value;
    const customTitle = customTitleInput.value.trim();
    const customSubtitle = customSubtitleInput.value.trim();

    localStorage.setItem("searchEngine", engine);
    localStorage.setItem("theme", theme);
    localStorage.setItem("font", font);

    if (customTitle) {
      localStorage.setItem("customTitle", customTitle);
      welcomeTitle.textContent = customTitle;
    } else {
      localStorage.removeItem("customTitle");
      welcomeTitle.innerHTML = 'Welcome <i>Your Name</i>!';
    }

    if (customSubtitle) {
      localStorage.setItem("customSubtitle", customSubtitle);
      welcomeSubtitle.textContent = customSubtitle;
    } else {
      localStorage.removeItem("customSubtitle");
      welcomeSubtitle.textContent = 'What are you going to do today?';
    }

    applyTheme(theme);
    document.body.style.fontFamily = font;
    updateKagiDuckLinkVisibility();

    alert("Settings saved!");
    settingsMenu.style.display = "none";
  });

  function doSearch() {
    const query = searchQuery.value;
    const engine = localStorage.getItem("searchEngine") || "https://www.google.com/search?q=";
    if (query.trim()) {
      window.open(engine + encodeURIComponent(query), "_blank");
      searchQuery.value = "";
    }
  }

  searchBtn.addEventListener("click", doSearch);
  searchQuery.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      doSearch();
    }
  });
});
