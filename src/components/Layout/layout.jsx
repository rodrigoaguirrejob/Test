import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div
      className="layout-container"
      style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}
    >
      {/* NAVBAR: Sfondo del sito, testo scuro/chiaro dinamico e bordo inferiore */}
      <nav
        style={{
          padding: "24px 32px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "var(--bg)",
        }}
      >
        {/* Logo che usa il colore del testo dei titoli */}
        <Link
          to="/"
          style={{
            color: "var(--text-h)",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "20px",
          }}
        >
          🍽️ Da Mario
        </Link>

        {/* Link di navigazione che usano il colore del testo standard */}
        <div style={{ display: "flex", gap: "24px" }}>
          <Link
            to="/menu"
            style={{ color: "var(--text)", textDecoration: "none" }}
          >
            Menu
          </Link>
          <Link
            to="/prenota"
            style={{ color: "var(--text)", textDecoration: "none" }}
          >
            Prenota Tavolo
          </Link>
        </div>
      </nav>

      {/* CONTENUTO DINAMICO */}
      <main style={{ padding: "40px 32px", flexGrow: 1, textAlign: "left" }}>
        <Outlet />
      </main>

      {/* FOOTER: Separato da un bordo superiore */}
      <footer
        style={{
          padding: "32px",
          borderTop: "1px solid var(--border)",
          fontSize: "14px",
          color: "var(--text)",
          background: "var(--bg)",
        }}
      >
        <p>© 2026 Ristorante Da Mario</p>
      </footer>
    </div>
  );
}

export default Layout;
