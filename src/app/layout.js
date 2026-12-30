import "./globals.css";
import "./pause-menu.css";
import { Almendra, Inter } from "next/font/google";
import AppShell from "../components/AppShell";
import { siteUrl } from "../lib/site";

const almendra = Almendra({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-adventure",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const title = "Roberto Arregui | Full Stack Developer";
const description =
  "Desarrollador Full Stack en Ciudad de México. React, Angular, React Native, TypeScript, Node.js, NestJS y PHP.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Roberto Arregui Rosas", url: "https://github.com/RobertoAR23" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Roberto Arregui",
    title,
    description,
    locale: "es_MX",
    alternateLocale: ["en_US"],
  },
  twitter: { card: "summary", title, description },
};

const themeScript = `
  try {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch (_) {}
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${almendra.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex flex-col min-h-screen">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
