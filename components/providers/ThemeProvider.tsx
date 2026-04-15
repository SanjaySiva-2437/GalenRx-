"use client";

import { useEffect } from "react";

export default function ThemeProvider() {
  useEffect(() => {
    const darkMode =
      localStorage.getItem("dark_mode") === "true";

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return null;
}