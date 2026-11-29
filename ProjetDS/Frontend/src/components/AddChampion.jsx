import { useNavigate } from "react-router-dom";
import { api } from "../api";
import ChampionForm from "./ChampionForm";

function AddChampion() {
  const navigate = useNavigate();

  const handleSubmit = async (form) => {
    await api("/champions", { method: "POST", body: form });
    navigate("/list");
  };

  return (
    <>
      <h2 className="text-center">Ajouter un champion</h2>
      <ChampionForm onSubmit={handleSubmit} submitLabel="Ajouter" />
    </>
  );
}

export default AddChampion;