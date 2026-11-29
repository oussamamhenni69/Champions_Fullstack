import { useEffect, useState } from "react";
import { api } from "../api";
import Detail from "./Detail";

function ListChampions() {
  const [champions, setChampions] = useState([]);

  useEffect(() => {
    api("/champions").then(setChampions).catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    await api(`/champions/${id}`, { method: "DELETE" });
    setChampions(champions.filter((c) => c.id !== id));
  };

  return (
    <>
      <h1>La tunisie est fière de ses champions</h1>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {champions.map((c) => (
          <Detail key={c.id} {...c} onDelete={handleDelete} />
        ))}
      </div>
    </>
  );
}

export default ListChampions;