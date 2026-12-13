import { createContext, useEffect, useState } from "react";

// Shared context for application theme.
export const ThemeContext = createContext(null);

const THEME_STORAGE_KEY = "finpulse-theme";

// Read the previously saved theme.
function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch (error) {
    // Storage may be unavailable in some browser environments.
  }

  return "light";
}

export function ThemeProvider({ children }) {
  const [theme, setCurrentTheme] = useState(getInitialTheme);

  // Apply the selected theme and persist it.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      // The theme still works for the current session.
    }
  }, [theme]);

  // Switch between light and dark.
  function toggleTheme() {
    setCurrentTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  }

  // Allow a component to select a specific valid theme.
  function setTheme(nextTheme) {
    if (nextTheme === "light" || nextTheme === "dark") {
      setCurrentTheme(nextTheme);
    }
  }

  const contextValue = {
    theme,
    isDark: theme === "dark",
    toggleTheme,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
