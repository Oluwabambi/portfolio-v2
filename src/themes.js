export const THEME_STORAGE_KEY = "portfolio-theme";

export const themes = [
  {
    id: "dark",
    label: "Dark",
    swatch: ["#0c0e12", "#161a22", "#93c5fd"],
    themeColor: "#0c0e12",
  },
  {
    id: "light",
    label: "Light",
    swatch: ["#f3f5f7", "#ffffff", "#0f766e"],
    themeColor: "#f3f5f7",
  },
  {
    id: "forest",
    label: "Forest",
    swatch: ["#0b1f1c", "#122a26", "#5af8ac"],
    themeColor: "#0b1f1c",
  },
  {
    id: "azure",
    label: "Azure",
    swatch: ["#0a1224", "#132038", "#60a5fa"],
    themeColor: "#0a1224",
  },
  {
    id: "sand",
    label: "Sand",
    swatch: ["#f3ece2", "#ebe2d4", "#8b5e3c"],
    themeColor: "#f3ece2",
  },
];

export const DEFAULT_THEME = "dark";

export const isValidTheme = (id) => themes.some((theme) => theme.id === id);
