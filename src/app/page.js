"use client";

import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLang } from "../context/LangContext";
import { getTranslations } from "../lib/i18n";
import { contact, getCv } from "../lib/contact";
import LocationMap from "../components/LocationMap";
import Image from "next/image";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import InsertChartOutlinedIcon from "@mui/icons-material/InsertChartOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneAndroidOutlinedIcon from "@mui/icons-material/PhoneAndroidOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import ShieldIcon from "@mui/icons-material/Shield";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import TimerOutlinedIcon from "@mui/icons-material/TimerOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

import PortfolioTooltip from "../components/PortfolioTooltip";

const profilePhoto = process.env.NEXT_PUBLIC_PROFILE_PHOTO_URL;

const techStack = [
  { name: "React / React Native", logo: "reactnative" },
  { name: "Next.js", logo: "nextjs" },
  { name: "Angular", logo: "angular" },
  { name: "Material UI", logo: "materialui" },
  { name: "Tailwind CSS", logo: "tailwindcss" },
  { name: "JavaScript", logo: "javascript" },
  { name: "TypeScript", logo: "typescript" },
  { name: "Node.js", logo: "nodejs" },
  { name: "NestJS", logo: "nestjs" },
  { name: "PHP", logo: "php" },
  { name: "Kotlin", logo: "kotlin" },
  { name: "Java", logo: "java" },
  { name: "Google Cloud Console", logo: "googlecloud" },
  { name: "HTML", logo: "html5" },
  { name: "CSS", logo: "css3" },
  { name: "MongoDB", logo: "mongodb" },
  { name: "PostgreSQL", logo: "postgresql" },
  { name: "SQL Server", logo: "microsoftsqlserver" },
  { name: "Firebase", logo: "firebase" },
  { name: "AWS", logo: "amazonwebservices" },
  { name: "Azure", logo: "azure" },
  { name: "Git", logo: "git" },
  { name: "GitHub", logo: "github" },
  { name: "Docker", logo: "docker" },
  { name: "Nginx", logo: "nginx" },
];

// Same order as home.about.focus in the locale files.
const skillIcons = [
  LockOutlinedIcon,
  InsertChartOutlinedIcon,
  HubOutlinedIcon,
  PaymentsOutlinedIcon,
  PictureAsPdfOutlinedIcon,
  ShoppingCartOutlinedIcon,
  PlaceOutlinedIcon,
  PhoneAndroidOutlinedIcon,
  StorageOutlinedIcon,
  ShieldIcon,
];

// Texts live in home.projects.items, under the same keys.
const projects = [
  { key: "kukulcan", Icon: MenuBookOutlinedIcon, href: "https://www.edicioneskukulcan.com/" },
  { key: "sneacare", Icon: PhoneAndroidOutlinedIcon, href: "https://sneacaremiami.com/" },
  { key: "grupoEditorial", Icon: SchoolOutlinedIcon, href: "https://www.grupoeditorialmx.com/catalogo/index.html" },
  { key: "cuanto", Icon: TimerOutlinedIcon },
];

const sectionIds = ["home", "about", "projects", "contact"];
const sectionIcons = [ExploreOutlinedIcon, PersonOutlineIcon, WorkOutlineIcon, MailOutlineIcon];
const faceCount = sectionIds.length;

/*
 * Each face is memoized: rotating the cube only changes the wrapper classes,
 * so React only re-renders the ones whose props change.
 */
const HeroFace = memo(function HeroFace({ t, cv, onNavigate }) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-identity">
          <div className="hero-portrait">
            {profilePhoto ? (
              <Image src={profilePhoto} alt="Roberto" fill sizes="136px" unoptimized />
            ) : (
              <span aria-hidden="true">RA</span>
            )}
          </div>
          <div>
            <h1 id="hero-title">{t.home.title}</h1>
            <p className="hero-role">{t.home.hero.role}</p>
          </div>
        </div>
        <p className="hero-description">{t.home.desc}</p>
        <div className="hero-actions" aria-label={t.home.hero.actionsLabel}>
          <a className="quest-button primary" href={cv.href} download={cv.fileName}>
            {t.home.hero.primaryAction}
          </a>
          <button className="quest-button" onClick={() => onNavigate(3)}>
            {t.home.hero.secondaryAction}
          </button>
        </div>
      </div>
      <LocationMap labels={t.home.hero} />
    </section>
  );
});

const AboutFace = memo(function AboutFace({ t, isActive }) {
  return (
    <section className="portfolio-section" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="pixel-kicker">{t.home.about.kicker}</p>
        <h2 id="about-title">{t.home.about.title}</h2>
      </div>
      <div className="about-grid about-grid--stacked">
        <p>{t.home.about.body}</p>
        <div>
          <h3 className="about-skills-title">{t.home.about.skillsTitle}</h3>
          <ul className="focus-list focus-list--skills" role="list">
            {t.home.about.focus.map((item, index) => {
              const SkillIcon = skillIcons[index] ?? ShieldIcon;
              return <li key={item}><SkillIcon fontSize="small" aria-hidden="true" /><span>{item}</span></li>;
            })}
          </ul>
        </div>
        <TechInventory title={t.home.tech.title} isActive={isActive} />
      </div>
    </section>
  );
});

function TechInventory({ title, isActive }) {
  const [activeTech, setActiveTech] = useState(null);
  // Close any open tooltip when the face rotates away.
  if (!isActive && activeTech) setActiveTech(null);

  return (
    <div>
      <h3 className="about-skills-title">{title}</h3>
      <ul className="tech-grid" role="list">
        {techStack.map(({ name, logo }) => (
          <li key={name}>
            <PortfolioTooltip
              title={name}
              placement="top"
              open={activeTech?.name === name}
              onOpen={() => setActiveTech((current) => current?.name === name ? current : { name })}
              onClose={(event) => {
                setActiveTech((current) => {
                  if (current?.name !== name || (current.touched && event.type === "mouseleave")) return current;
                  return null;
                });
              }}
              disableTouchListener
            >
              <button
                className="tech-chip"
                type="button"
                aria-label={name}
                onPointerUp={(event) => {
                  if (event.pointerType === "touch") setActiveTech({ name, touched: true });
                }}
              >
                <Image src={"/technology/" + logo + ".svg"} width={36} height={36} alt="" unoptimized />
              </button>
            </PortfolioTooltip>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ProjectsFace = memo(function ProjectsFace({ t }) {
  const p = t.home.projects;

  return (
    <section className="portfolio-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="pixel-kicker">{p.kicker}</p>
        <h2 id="projects-title">{p.title}</h2>
      </div>
      <div className="projects-grid projects-grid--work">
        {projects.map(({ key, Icon, href }) => {
          const { status, title, body, stack } = p.items[key];
          const content = (
            <>
              <div className="project-icon" aria-hidden="true"><Icon /></div>
              <p className="project-status">{status}</p>
              <h3>{title}</h3>
              <p>{body}</p>
              {stack && <p className="project-stack">{stack}</p>}
              {href && <p className="project-visit">{p.visit} <span aria-hidden="true">→</span></p>}
            </>
          );
          return href ? (
            <a className="project-card project-card-link contact-card" href={href} target="_blank" rel="noopener noreferrer" key={key}>
              {content}
            </a>
          ) : (
            <article className="project-card" key={key}>{content}</article>
          );
        })}
      </div>
    </section>
  );
});

const ContactFace = memo(function ContactFace({ t, cv }) {
  const c = t.home.contact;
  const cards = [
    { key: "cv", Icon: DescriptionOutlinedIcon, href: cv.href, download: cv.fileName, ...c.cv },
    { key: "email", Icon: EmailIcon, href: `mailto:${contact.email}`, value: contact.email, ...c.email },
    { key: "github", Icon: GitHubIcon, href: contact.github, value: contact.githubHandle, external: true, ...c.github },
    { key: "linkedin", Icon: LinkedInIcon, href: contact.linkedin, value: "Roberto Arregui Rosas", external: true, ...c.linkedin },
  ];

  return (
    <section className="portfolio-section" aria-labelledby="contact-title">
      <div className="section-heading">
        <p className="pixel-kicker">{c.kicker}</p>
        <h2 id="contact-title">{c.title}</h2>
      </div>
      <p className="contact-intro">{c.body}</p>
      <div className="projects-grid contact-grid">
        {cards.map(({ key, Icon, href, download, external, label, action, value }) => (
          <a
            className="project-card project-card-link contact-card"
            href={href}
            download={download}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            key={key}
          >
            <div className="project-icon" aria-hidden="true"><Icon /></div>
            <p className="project-status">{label}</p>
            <h3>{action}</h3>
            {value && <p className="contact-value">{value}</p>}
          </a>
        ))}
      </div>
      <StatusPanel status={c.status} />
    </section>
  );
});

function StatusPanel({ status }) {
  // idle | copied | error
  const [copyState, setCopyState] = useState("idle");

  useEffect(() => {
    if (copyState === "idle") return undefined;
    const timeout = setTimeout(() => setCopyState("idle"), 2600);
    return () => clearTimeout(timeout);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <div className="contact-status">
      <div className="contact-status__header">
        <h3>{status.title}</h3>
        <p className="contact-status__available">
          <span className="contact-status__dot" aria-hidden="true" />
          {status.available}
        </p>
        <div className="contact-status__actions">
          <button type="button" className="quest-button" onClick={copyEmail}>
            <ContentCopyIcon fontSize="inherit" aria-hidden="true" />
            {status.copy}
          </button>
          <p className="contact-status__toast" role="status" aria-live="polite" data-state={copyState}>
            {copyState !== "idle" && (
              <>
                <Image src="/navi.webp" alt="" width={28} height={27} />
                <span>
                  {copyState === "copied" ? status.copied : `${status.copyError} ${contact.email}`}
                </span>
              </>
            )}
          </p>
        </div>
      </div>
      <dl className="contact-status__rows">
        {status.rows.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const SWIPE_MIN_DISTANCE = 50;
// Swipes starting this close to the edge belong to the phone's back gesture.
const SWIPE_EDGE_GUARD = 24;

// Faces the cube sweeps through when going from `from` to `from + distance`.
function facesOnPath(from, distance) {
  const step = Math.sign(distance);
  const path = [from];
  for (let i = 1; i <= Math.abs(distance); i += 1) {
    path.push((from + step * i + faceCount) % faceCount);
  }
  return path;
}

export default function Home() {
  const { lang } = useLang();
  const t = getTranslations(lang);
  const cv = getCv(lang);
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationStep, setRotationStep] = useState(0);
  // Only faces that can be on screen get painted; the rest stay hidden.
  const [renderedFaces, setRenderedFaces] = useState(() => new Set([0]));
  const stageRef = useRef(null);
  const activeIndexRef = useRef(0);
  const transitionAudioRef = useRef(null);
  const hasSyncedHashRef = useRef(false);
  const swipeStartRef = useRef(null);

  const openSection = useCallback((index, updateHash = true, playSound = updateHash) => {
    const normalizedIndex = (index + faceCount) % faceCount;
    const currentIndex = activeIndexRef.current;
    let distance = normalizedIndex - currentIndex;
    if (distance > 2) distance -= faceCount;
    if (distance < -2) distance += faceCount;

    if (playSound && normalizedIndex !== currentIndex) {
      const audio = transitionAudioRef.current;
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    }

    if (distance !== 0) {
      setRenderedFaces((current) => new Set([...current, ...facesOnPath(currentIndex, distance)]));
    }
    activeIndexRef.current = normalizedIndex;
    setActiveIndex(normalizedIndex);
    setRotationStep((currentStep) => currentStep + distance);

    if (updateHash) {
      window.history.replaceState(null, "", `#${sectionIds[normalizedIndex]}`);
    }
  }, []);

  const handleRotationEnd = useCallback((event) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    setRenderedFaces(new Set([activeIndexRef.current]));
  }, []);

  useEffect(() => {
    const syncWithHash = () => {
      const sectionIndex = sectionIds.indexOf(window.location.hash.slice(1));
      openSection(
        sectionIndex >= 0 ? sectionIndex : 0,
        false,
        hasSyncedHashRef.current
      );
      hasSyncedHashRef.current = true;
    };

    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, [openSection]);

  // Cube depth only depends on the stage width.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    let width = -1;
    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.round(entry.contentRect.width);
      if (nextWidth === width) return;
      width = nextWidth;
      stage.style.setProperty("--pause-depth", `${nextWidth / 2}px`);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const isTyping = target instanceof HTMLElement && (
        target.isContentEditable
        || target.tagName === "INPUT"
        || target.tagName === "TEXTAREA"
        || target.tagName === "SELECT"
      );

      if (isTyping || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;

      const key = event.key.toLowerCase();
      if (key === "arrowleft" || key === "z") {
        event.preventDefault();
        openSection(activeIndexRef.current - 1);
      }
      if (key === "arrowright" || key === "r") {
        event.preventDefault();
        openSection(activeIndexRef.current + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openSection]);

  const handleTouchStart = (event) => {
    const { clientX: x, clientY: y } = event.touches[0];
    const nearEdge = x < SWIPE_EDGE_GUARD || x > window.innerWidth - SWIPE_EDGE_GUARD;
    swipeStartRef.current = event.touches.length === 1 && !nearEdge ? { x, y } : null;
  };

  const handleTouchCancel = () => {
    swipeStartRef.current = null;
  };

  // Rotating on touchend (not touchmove) is what lets the browser play the sound.
  const handleTouchEnd = (event) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;

    const { clientX, clientY } = event.changedTouches[0];
    const deltaX = clientX - start.x;
    const deltaY = clientY - start.y;
    if (Math.abs(deltaX) < SWIPE_MIN_DISTANCE || Math.abs(deltaX) < Math.abs(deltaY) * 1.5) return;

    openSection(activeIndexRef.current + (deltaX < 0 ? 1 : -1));
    // Sections differ in height on phones, so start the new one from its top.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const faces = [
    <HeroFace t={t} cv={cv} onNavigate={openSection} key="home" />,
    <AboutFace t={t} isActive={activeIndex === 1} key="about" />,
    <ProjectsFace t={t} key="projects" />,
    <ContactFace t={t} cv={cv} key="contact" />,
  ];

  const sectionLabels = [t.header.home, t.header.about, t.header.projects, t.header.contact];

  return (
    <div className="pause-menu" aria-label={t.home.menu.label}>
      <audio
        ref={transitionAudioRef}
        src="/menu-transition.mp3"
        preload="auto"
        onLoadedMetadata={(event) => { event.currentTarget.volume = 0.35; }}
      />
      <div className="pause-menu__navigation view-shell">
        <div className="pause-menu__heading">
          <span>{String(activeIndex + 1).padStart(2, "0")} / {String(faceCount).padStart(2, "0")}</span>
          <strong>{sectionLabels[activeIndex]}</strong>
        </div>
        <button className="pause-menu__arrow pause-menu__arrow--left" onClick={() => openSection(activeIndex - 1)} aria-label={t.home.menu.previous}>
          <span className="pause-menu__arrow-key">Z</span>
        </button>
        <div
          className="pause-menu__viewport"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
        >
          <div className="pause-menu__stage" ref={stageRef}>
            <div
              className="pause-menu__cube"
              onTransitionEnd={handleRotationEnd}
              style={{
                transform: `translateZ(calc(0px - var(--pause-depth))) rotateY(${-rotationStep * 90}deg)`,
              }}
            >
              {faces.map((face, index) => (
                <div
                  className={`pause-menu__face pause-menu__face--${index}${index === activeIndex ? " is-active" : ""}${renderedFaces.has(index) || index === activeIndex ? "" : " is-culled"}`}
                  aria-hidden={index !== activeIndex}
                  inert={index !== activeIndex}
                  key={sectionIds[index]}
                >
                  {face}
                </div>
              ))}
            </div>
          </div>
        </div>
        <button className="pause-menu__arrow pause-menu__arrow--right" onClick={() => openSection(activeIndex + 1)} aria-label={t.home.menu.next}>
          <span className="pause-menu__arrow-key">R</span>
        </button>
      </div>

      <div className="pause-menu__tabs" role="tablist" aria-label={t.home.menu.label}>
        {sectionLabels.map((label, index) => {
          const SectionIcon = sectionIcons[index];
          return (
            <button
              role="tab"
              aria-selected={index === activeIndex}
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => openSection(index)}
              key={sectionIds[index]}
            >
              <span className="pause-menu__tab-icon"><SectionIcon fontSize="small" /></span>
              <span className="pause-menu__tab-label">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
