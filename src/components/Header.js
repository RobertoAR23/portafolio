"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "../context/LangContext";
import { getTranslations } from "../lib/i18n";
import IconButton from "@mui/material/IconButton";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import PushPinIcon from "@mui/icons-material/PushPin";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PortfolioTooltip from "./PortfolioTooltip";

export default function Header({ theme, toggleTheme }) {
    const { lang, toggleLang } = useLang();
    const t = getTranslations(lang);
    const [isPinned, setIsPinned] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuToggle = useRef(null);

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const savedPinned = localStorage.getItem("headerPinned");
            setIsPinned(savedPinned === "true");
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    const togglePinned = () => {
        const nextPinned = !isPinned;
        setIsPinned(nextPinned);
        localStorage.setItem("headerPinned", String(nextPinned));
    };

    const pinTooltip = isPinned
        ? t.header.tooltip.unpinHeader
        : t.header.tooltip.pinHeader;

    return (
        <header
            className={`site-header shadow-md ${isPinned ? "site-header-pinned" : ""}`}
            onKeyDown={(event) => {
                if (event.key !== "Escape" || !menuOpen) return;
                setMenuOpen(false);
                menuToggle.current?.focus();
            }}
        >
            <button
                type="button"
                className="header-menu-toggle"
                ref={menuToggle}
                aria-controls="portfolio-navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
            >
                {menuOpen ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
                {t.header.menu}
            </button>

            <nav id="portfolio-navigation" className="header-nav" aria-label={t.home.menu.label} data-open={menuOpen}>
                {["home", "about", "projects", "contact"].map((section) => (
                    <Link
                        key={section}
                        href={"/#" + section}
                        onNavigate={(event) => {
                            if (menuOpen) menuToggle.current?.focus();
                            setMenuOpen(false);
                            if (window.location.pathname !== "/") return;
                            event.preventDefault();
                            window.location.hash = section;
                            window.scrollTo({ top: 0 });
                        }}
                    >
                        {t.header[section]}
                    </Link>
                ))}
            </nav>

            <div className="header-actions">
                <PortfolioTooltip title={pinTooltip}>
                    <IconButton
                        onClick={togglePinned}
                        aria-label={pinTooltip}
                        aria-pressed={isPinned}
                        size="large"
                        color="inherit"
                    >
                        <PushPinIcon className={isPinned ? "pin-icon-active" : "pin-icon"} />
                    </IconButton>
                </PortfolioTooltip>

                <PortfolioTooltip title={t.header.tooltip.toggleTheme}>
                    <IconButton
                        onClick={toggleTheme}
                        aria-label={t.header.tooltip.toggleTheme}
                        size="large"
                        color="inherit"
                    >
                        {theme === "dark" ? (
                            <WbSunnyIcon sx={{ color: "#FFD700" }} />
                        ) : (
                            <BedtimeIcon />
                        )}
                    </IconButton>
                </PortfolioTooltip>

                <PortfolioTooltip title={t.header.tooltip.toggleLang}>
                    <button
                        onClick={toggleLang}
                        className="px-3 py-1 border rounded"
                        aria-label={t.header.tooltip.toggleLang}
                    >
                        {(t.langCode || lang).toUpperCase()}
                    </button>
                </PortfolioTooltip>
            </div>
        </header>
    );
}
