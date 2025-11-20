export const setTheme = (mode) => {
  const root = document.documentElement;

  if (mode === "dark") {
    root.classList.add("dark");

    // EXACT COLORS FROM BOOK A SERVICE PAGE
    root.style.setProperty("--bg", "#0d1513");   // full background
    root.style.setProperty("--bg2", "#0f1b17");  // card sections
    root.style.setProperty("--text", "#dfe7e3"); // text color

  } else {
    root.classList.remove("dark");

    // YOUR LIGHT MODE (UNCHANGED)
    root.style.setProperty("--bg", "#f9faf9");
    root.style.setProperty("--bg2", "#eef1ee");
    root.style.setProperty("--text", "#111a16");
  }

  localStorage.setItem("theme", mode);
};

export const initTheme = () => {
  const saved = localStorage.getItem("theme") || "light";
  setTheme(saved);
};