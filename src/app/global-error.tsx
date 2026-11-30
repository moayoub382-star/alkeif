"use client"; // Error boundaries must be Client Components

import { site } from "@/content/site";

/**
 * Last-resort error page: only shown when the root layout
 * (src/app/[locale]/layout.tsx) itself fails to render. Per-page errors are
 * handled by src/app/[locale]/error.tsx inside the normal layout.
 *
 * This replaces the whole document, so it ships its own <html>/<body> and
 * inline styles (globals.css, fonts and the dictionary provider all live in
 * the layout that just failed). The locale isn't reliably known here, so the
 * message is shown in both English and Arabic. No error details are shown.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const phone = site.contact.phoneDisplay;
  const tel = `tel:${site.contact.phoneHref}`;

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          background: "#0a0f1e",
          color: "#eaf1fb",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Tahoma, Arial, sans-serif",
          textAlign: "center",
        }}
      >
        <title>ALKEIF</title>
        <main style={{ maxWidth: 480 }}>
          <section>
            <h1 style={{ fontSize: 28, fontWeight: 600, margin: "0 0 12px" }}>Something went wrong.</h1>
            <p style={{ margin: 0, lineHeight: 1.6, color: "#b9c6dc" }}>
              Please try again, or call us at{" "}
              <a href={tel} style={{ color: "#6fb3e8" }} dir="ltr">
                {phone}
              </a>
              .
            </p>
          </section>

          <hr style={{ border: 0, borderTop: "1px solid #24304d", margin: "28px auto", width: 96 }} />

          <section lang="ar" dir="rtl">
            <h2 style={{ fontSize: 26, fontWeight: 600, margin: "0 0 12px" }}>حدث خطأ ما.</h2>
            <p style={{ margin: 0, lineHeight: 1.8, color: "#b9c6dc" }}>
              يرجى المحاولة مرة أخرى، أو الاتصال بنا على{" "}
              <a href={tel} style={{ color: "#6fb3e8" }} dir="ltr">
                {phone}
              </a>
              .
            </p>
          </section>

          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 32,
              minHeight: 44,
              padding: "10px 28px",
              border: "1px solid #6fb3e8",
              borderRadius: 6,
              background: "transparent",
              color: "#eaf1fb",
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Try again · حاول مرة أخرى
          </button>
        </main>
      </body>
    </html>
  );
}
