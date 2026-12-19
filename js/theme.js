const STORAGE_KEY = "flageeks-theme";

const root = document.documentElement;
const picker = document.getElementById("theme-select");

function renderPicker() {
  const { theme } = root.dataset;
  picker.value = theme === "light" || theme === "dark" ? theme : "system";
}

function applyTheme(choice) {
  // Storage can be blocked: the theme still changes, but isn't remembered.
  if (choice === "system") {
    delete root.dataset.theme;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  } else {
    root.dataset.theme = choice;
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {}
  }
}

picker.addEventListener("change", () => applyTheme(picker.value));

renderPicker();
