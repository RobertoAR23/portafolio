"use client";

import { useEffect, useState } from "react";
import { LangProvider } from "../context/LangContext";
import Header from "./Header";
import Footer from "./Footer";

export default function AppShell({ children }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
        document.documentElement.style.colorScheme = savedTheme;
      }
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    document.documentElement.style.colorScheme = newTheme;
  };

  return (
    <LangProvider>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="site-main flex-grow">{children}</main>
      <Footer />
    </LangProvider>
  );
}
