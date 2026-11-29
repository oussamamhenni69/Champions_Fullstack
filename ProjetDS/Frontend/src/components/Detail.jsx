import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Detail({ id, nom, image, qualif, age, actif, onDelete }) {
  const [isDetailsVisible, changeState] = useState(false);
  const navigate = useNavigate();

  function handleCarriereProfClick() {
    const wikipediaUrl = `https://fr.wikipedia.org/wiki/${encodeURIComponent(nom)}`;
    window.open(wikipediaUrl, "_blank");
  }

  function handleDelete() {
    if (window.confirm("Supprimer ce champion ?")) onDelete(id);
  }

  return (
    <div className="col">
      <div className="card h-100">
        <h5 className="card-title">{nom}</h5>
        <img src={`/images/${image}`} className="card-img-top" alt={nom} />
        <div className="card-body">
          {isDetailsVisible && (
            <ul className="list-group mb-2">
              <li className="list-group-item"><strong>{qualif}</strong></li>
              <li className="list-group-item"><strong>Age:</strong> {age}</li>
              <li className="list-group-item"><strong>Encore actif:</strong> {String(actif)}</li>
              <li className="list-group-item">
                <a className="btn btn-primary" href="#" role="button" onClick={handleCarriereProfClick}>
                  Carrière professionnelle
                </a>
              </li>
            </ul>
          )}
          <button className="btn btn-outline-primary me-2" onClick={() => changeState(!isDetailsVisible)}>
            {isDetailsVisible ? "Cacher Détails" : "Afficher Détails"}
          </button>
          <button className="btn btn-warning me-2" onClick={() => navigate("/edit/" + id)}>Modifier</button>
          <button className="btn btn-danger" onClick={handleDelete}>Supprimer</button>
        </div>
      </div>
    </div>
  );
}

export default Detail;