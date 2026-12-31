"use client";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import PortfolioTooltip from "./PortfolioTooltip";
import { useLang } from "../context/LangContext";
import { getTranslations } from "../lib/i18n";
import { contact, getCv } from "../lib/contact";

export default function Footer() {
  const { lang } = useLang();
  const t = getTranslations(lang).footer;
  const cv = getCv(lang);

  const links = [
    { key: "cv", href: cv.href, download: cv.fileName, Icon: DescriptionOutlinedIcon, text: "CV", label: t.cv },
    { key: "email", href: `mailto:${contact.email}`, Icon: EmailIcon, text: "Gmail", label: t.email },
    { key: "github", href: contact.github, Icon: GitHubIcon, text: "GitHub", label: t.github, external: true },
    { key: "linkedin", href: contact.linkedin, Icon: LinkedInIcon, text: "LinkedIn", label: t.linkedin, external: true },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-item footer-location">
        <LocationOnIcon fontSize="small" />
        <span>{t.location}</span>
      </div>

      <div className="footer-links">
        {links.map(({ key, href, download, Icon, text, label, external }) => (
          <PortfolioTooltip title={label} placement="top" key={key}>
            <a
              className="footer-item"
              href={href}
              download={download}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
            >
              <Icon fontSize="small" />
              <span>{text}</span>
            </a>
          </PortfolioTooltip>
        ))}
      </div>
    </footer>
  );
}
