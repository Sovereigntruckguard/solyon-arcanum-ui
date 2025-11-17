// components/Layout.js
import Link from "next/link";

export default function Layout({ children, showBack = false, backHref = "/", backLabel }) {
  return (
    <div className="page">
      <div className="page-inner">
        <header
          style={{
            marginBottom: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12
          }}
        >
          <div style={{ fontSize: 10, letterSpacing: "0.24em", opacity: 0.7 }}>
            SOLYON · ARCANUM
          </div>
          {showBack && (
            <Link href={backHref}>
              <button className="btn-secondary" style={{ fontSize: 10, padding: "6px 14px" }}>
                ← {backLabel || "Volver"}
              </button>
            </Link>
          )}
        </header>
        {children}
      </div>
    </div>
  );
}
