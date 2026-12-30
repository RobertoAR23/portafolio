"use client";
import { createContext, useContext, useState, useEffect } from "react";

const LangContext = createContext();

export function LangProvider({ children }) {
    const [lang, setLang] = useState("es");

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const savedLang = localStorage.getItem("lang");
            if (savedLang) setLang(savedLang);
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const toggleLang = () => {
        const newLang = lang === "es" ? "en" : "es";
        setLang(newLang);
        localStorage.setItem("lang", newLang);
    };

    return (
        <LangContext.Provider value={{ lang, toggleLang }}>
            {children}
        </LangContext.Provider>
    );
}

export function useLang() {
    return useContext(LangContext);
}
