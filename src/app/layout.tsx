import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Model A80 — Transform Photos into Paintings",
  description: "Experience the future of artistic AI. Model A80 transforms your photographs into stunning paintings with a single click.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          data-design-ignore="true"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Design Mode navigation reporter required
          dangerouslySetInnerHTML={{
            __html: `(function() {
  if (window === window.parent || window.__DESIGN_NAV_REPORTER__) return;
  window.__DESIGN_NAV_REPORTER__ = true;
  function report() {
    try { window.parent.postMessage({ type: 'IFRAME_URL_CHANGE', payload: { url: location.origin + location.pathname + location.hash } }, '*'); } catch(e) {}
  }
  report();
  var ps = history.pushState, rs = history.replaceState;
  history.pushState = function() { ps.apply(this, arguments); report(); };
  history.replaceState = function() { rs.apply(this, arguments); report(); };
  window.addEventListener('popstate', report);
  window.addEventListener('hashchange', report);
  window.addEventListener('load', report);
})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased font-[family-name:var(--font-sora)]">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
