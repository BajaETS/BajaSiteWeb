"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

type Theme = "light" | "dark";

export default function ThemeToggle() {
    const t = useTranslations("nav");
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => {
        const syncTheme = () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            setTheme(currentTheme === "light" ? "light" : "dark");
        };

        try {
            const savedTheme = localStorage.getItem("theme");

            document.documentElement.setAttribute(
            "data-theme",
            savedTheme === "light" ? "light" : "dark"
            );
        } catch {
            // Keep the current theme if browser storage is unavailable.
        }

        syncTheme();

        window.addEventListener("themechange", syncTheme);

        return () => {
            window.removeEventListener("themechange", syncTheme);
        };
    }, []);

    const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);
    setTheme(newTheme);

    try {
        localStorage.setItem("theme", newTheme);
    } catch {
        // Theme switching still works if browser storage is unavailable.
    }

    window.dispatchEvent(new Event("themechange"));
        };

    return (
        <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? t("switchToLightMode") : t("switchToDarkMode")}
        title={theme === "dark" ? t("switchToLightMode") : t("switchToDarkMode")}
        className="flex items-center justify-center w-9 h-9 rounded-full
                    border border-current/30 hover:bg-current/10
                    transition-colors duration-200"
        >
        {theme === "dark" ? (
            <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2
                    M4.93 4.93l1.42 1.42
                    M17.65 17.65l1.42 1.42
                    M4.93 19.07l1.42-1.42
                    M17.65 6.35l1.42-1.42" />
            </svg>
        ) : (
            <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            >
            <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1
                    9 9 0 1 0 20.9 13.35Z" />
            </svg>
        )}
        </button>
  );
}