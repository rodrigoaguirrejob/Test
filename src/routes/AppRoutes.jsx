import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Componente Layout (Navbar + Footer)
import Layout from "../components/Layout/layout.jsx";

// Pagine del ristorante
import Home from "../pages/Home/home.jsx";
import MenuPage from "../pages/Menu/menupage.jsx";
import Prenotazioni from "../pages/Prenotazioni/prenotazioni.jsx";
import DettaglioPiatto from "../pages/DettaglioPiatto/dettagliopiatto.jsx";
import NotFound from "../pages/NotFound/notfound.jsx";

// ScrollToTop: resetta la pagina in alto quando cambi rotta
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Il Layout avvolge tutte le pagine: Navbar e Footer saranno fissi */}
        <Route element={<Layout />}>
          {/* Home del ristorante */}
          <Route path="/" element={<Home />} />

          {/* Pagina del Menu con i filtri */}
          <Route path="/menu" element={<MenuPage />} />

          {/* Modulo di prenotazione tavolo */}
          <Route path="/prenota" element={<Prenotazioni />} />

          {/* Rotta dinamica: es. /piatto/carbonara o /piatto/4 */}
          <Route path="/piatto/:id" element={<DettaglioPiatto />} />

          {/* Pagina Errore 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
