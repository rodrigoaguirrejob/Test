import { useState, useEffect } from "react";

// URL dell'API per cercare cocktail che contengono una determinata lettera o nome
// Usiamo la "s" (search) per cercare ad esempio tutti i cocktail con la "m" (Margarita, Mojito, ecc.)
const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=m";

export function useFetchCocktails() {
  const [cocktails, setCocktails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const prendiDati = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Errore nel recupero dei dati dal server");
        }

        const data = await response.json();
        // L'API restituisce un oggetto che contiene l'array "drinks"
        setCocktails(data.drinks || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    prendiDati();
  }, []); // Array di dipendenze vuoto = la chiamata viene fatta una sola volta all'avvio

  return { cocktails, loading, error };
}
