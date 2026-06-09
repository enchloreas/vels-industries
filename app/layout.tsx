import type { Metadata, Viewport } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/provider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SceneBackground } from "@/components/three/SceneBackground";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vels.industries"),
  title: {
    default: "Vels Industries — внедрение AI-агентов в бизнес",
    template: "%s · Vels Industries",
  },
  description:
    "Vels Industries проектирует, обучает и внедряет автономных AI-агентов, которые автоматизируют рутину и масштабируют бизнес-процессы.",
  keywords: ["AI-агенты", "AI agents", "автоматизация бизнеса", "Vels Industries", "ML", "AI automation"],
  authors: [{ name: "Vels Industries" }],
  openGraph: {
    type: "website",
    title: "Vels Industries — AI-агенты, которые работают за вас",
    description:
      "Автономные AI-агенты для бизнеса: разработка, интеграция и поддержка под ключ.",
    siteName: "Vels Industries",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vels Industries — AI-агенты для бизнеса",
    description: "Автономные AI-агенты: разработка, интеграция и поддержка под ключ.",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable} ${jetbrains.variable}`}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla adds
          cz-shortcut-listen) mutate <body> before hydration — harmless. */}
      <body suppressHydrationWarning>
        <LanguageProvider>
          <SceneBackground />
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
