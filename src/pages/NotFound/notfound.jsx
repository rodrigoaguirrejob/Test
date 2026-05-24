import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>404 - Pagina Non Trovata</h1>
      <p>Ops! Sembra che questa pagina non esista nel nostro menu.</p>
      <Link to="/">Torna alla Home</Link>
    </div>
  );
}

export default NotFound;
