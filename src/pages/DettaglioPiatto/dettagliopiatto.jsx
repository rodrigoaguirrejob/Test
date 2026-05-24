import { useParams } from "react-router-dom";

function DettaglioPiatto() {
  // useParams serve a leggere l'id dall'URL (es. /piatto/carbonara)
  const { id } = useParams();

  return (
    <div>
      <h1>Dettaglio Piatto</h1>
      <p>
        Stai guardando il piatto con ID o Nome: <strong>{id}</strong>
      </p>
    </div>
  );
}

export default DettaglioPiatto;
