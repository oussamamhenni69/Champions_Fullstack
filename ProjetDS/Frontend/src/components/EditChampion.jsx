import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import ChampionForm from "./ChampionForm";

function EditChampion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [champion, setChampion] = useState(null);

  useEffect(() => {
    api(`/champions/${id}`).then(setChampion).catch((err) => console.error(err));
  }, [id]);

  const handleSubmit = async (form) => {
    await api(`/champions/${id}`, { method: "PUT", body: form });
    navigate("/list");
  };

  if (!champion) return <p>Chargement...</p>;

  return (
    <>
      <h2 className="text-center">Modifier un champion</h2>
      <ChampionForm initial={champion} onSubmit={handleSubmit} submitLabel="Modifier" />
    </>
  );
}

export default EditChampion;