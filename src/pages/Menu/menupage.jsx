import { useFetchCocktails } from "../../hooks/useFetchCocktails";

function MenuPage() {
  // Richiamiamo il nostro hook personalizzato
  const { cocktails, loading, error } = useFetchCocktails();

  // 1. Stato di Caricamento (Mostra uno spinner di Bootstrap)
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Caricamento...</span>
        </div>
        <strong className="ms-2">Caricamento dei drink in corso...</strong>
      </div>
    );
  }

  // 2. Gestione Errore (Mostra un alert rosso di Bootstrap)
  if (error) {
    return (
      <div className="alert alert-danger my-4" role="alert">
        <i className="bi bi-exclamation-triangle-fill me-2"></i>
        Si è verificato un errore: {error}
      </div>
    );
  }

  // 3. Pagina pronta con i dati veri dell'API
  return (
    <div className="container my-4">
      <h1 className="display-4 fw-bold mb-2">La nostra Carta dei Cocktail</h1>
      <p className="text-muted mb-5">
        Dati reali sincronizzati in tempo reale con TheCocktailDB.
      </p>

      {/* Griglia responsive di Bootstrap */}
      <div className="row g-4">
        {cocktails.map((drink) => (
          <div key={drink.idDrink} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-light">
              {/* Immagine del cocktail dall'API */}
              <img
                src={drink.strDrinkThumb}
                className="card-img-top"
                alt={drink.strDrink}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title fw-bold text-primary mb-2">
                    {drink.strDrink}
                  </h5>
                  <h6 className="card-subtitle mb-3 text-muted small">
                    <i className="bi bi-tag-fill me-1"></i>
                    {drink.strCategory}
                  </h6>
                  {/* Mostra le istruzioni in italiano se ci sono, altrimenti in inglese */}
                  <p className="card-text text-secondary small text-truncate-3">
                    {drink.strInstructionsIT || drink.strInstructions}
                  </p>
                </div>

                <div className="mt-3">
                  <span className="badge bg-info text-dark rounded-pill">
                    {drink.strAlcoholic}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MenuPage;
