import { Inter, Space_Grotesk, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

// Not a variable font: weight and style must be listed. Only the italic is ever used.
const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const description =
  "Full-stack engineer building event-driven backends in Go, Python and Java, and fast interfaces in React and Next.js. Projects: NEXUS, Gauntlet, Peerlink.";

export const metadata = {
  title: "Anuj Gandhi — Full-Stack Software Engineer",
  description,
  keywords: [
    "Full-Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js",
    "Go",
    "Python",
    "FastAPI",
    "Microservices",
    "AWS Certified Solutions Architect",
    "Anuj Gandhi",
    "Portfolio",
  ],
  authors: [{ name: "Anuj Gandhi" }],
  openGraph: {
    title: "Anuj Gandhi — Full-Stack Software Engineer",
    description,
    type: "website",
  },
};

export const viewport = {
  themeColor: "#07070b",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  const fonts = [inter, spaceGrotesk, jetbrainsMono, instrumentSerif]
    .map((f) => f.variable)
    .join(" ");

  return (
    <html lang="en" className={fonts}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="noise" aria-hidden="true" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
