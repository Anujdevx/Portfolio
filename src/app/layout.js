import { Inter, Space_Grotesk } from "next/font/google";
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

export const metadata = {
  title: "Anuj Gandhi — Full-Stack Software Engineer",
  description:
    "I design and build performant web applications, brand experiences, and scalable platforms. React.js · Node.js · Java · MongoDB.",
  keywords: [
    "Full-Stack Developer",
    "Web Developer",
    "React Developer",
    "Software Engineer",
    "Anuj Gandhi",
    "Portfolio",
  ],
  authors: [{ name: "Anuj Gandhi" }],
  openGraph: {
    title: "Anuj Gandhi — Full-Stack Software Engineer",
    description:
      "I design and build performant web applications, brand experiences, and scalable platforms.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className="noise" aria-hidden="true" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
