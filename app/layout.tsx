import type { Metadata } from "next";
import { copy, site } from "../content/site";
import "./globals.css";

export const metadata: Metadata = {
  ...copy.meta,
  ...(site.url ? { alternates: { canonical: site.url } } : {}),
};

const themeScript = `try {
  const theme = localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={copy.lang} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
