import { useEffect, useState } from "react";
import { IoMdReturnLeft } from "react-icons/io";

type Props = {
  token: string;
  state: string;
  onMainStateChange: (state: string, token?: string) => void;
};

export default function index({ token, onMainStateChange }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [links, setLinks] = useState<any[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Token inválido.");
      return;
    }
    const fetchLinks = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/links", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("No se pudieron obtener los enlaces");
        }

        const data = await response.json();
        console.log("Enlaces obtenidos:", data);

        const listLinks = data.links.map((link: any) => ({
          title: link.title,
          url: link.url,
          order: link.order,
        }));

        setLinks(listLinks);
      } catch (err) {
        console.error("Error al obtener enlaces:", err);
      }
    };

    fetchLinks();
  }, [token]);

  const handleDelete = async (url: string) => {
    const confirmDelete = window.confirm(
      "¿Estás seguro de que quieres eliminar este enlace?"
    );
    if (!confirmDelete) return;

    console.log("Eliminando enlace:", url);
    try {
      const response = await fetch(`http://localhost:8000/api/deleteLink`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          url,
        }),
      });

      if (!response.ok) {
        console.log("Error al eliminar el enlace:", response.statusText);
        setErrorMessage(
          "Error al eliminar el enlace. Inténtalo de nuevo más tarde."
        );
      }

      alert("Enlace eliminado exitosamente");
      onMainStateChange("logged-in");
    } catch (e) {
      console.error("Error al eliminar el enlace:", e);
      setErrorMessage(
        "Error al eliminar el enlace. Inténtalo de nuevo más tarde."
      );
    }
  };

  if (error) {
    return <div>{error}</div>;
  }

  if (!links || links.length === 0) {
    return <div>Cargando enlaces...</div>;
  }

  return (
    <div
      className="container mt-4"
      style={{
        border: "1px solid #ccc",
        marginLeft: "1080px",
        backgroundColor: "#FFFFFF",
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "300px",
      }}
    >
      <form>
        <div className="mb-3">
          <label htmlFor="socialMedia" className="form-label">
            Selecciona el link a eliminar:
          </label>
          {links.length > 0 ? (
            <ul style={{ paddingLeft: "20px", margin: "0" }}>
              {links.map((link, index) => (
                <li key={index} style={{ marginBottom: "8px" }}>
                  <p
                    className="text-primary fw-semibold"
                    onClick={() => handleDelete(link.url)}
                  >
                    {link.title}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No hay enlaces disponibles.</p>
          )}
        </div>
        <button
          className="btn btn-danger"
          onClick={() => onMainStateChange("logged-in")}
        >
          <IoMdReturnLeft
            style={{ position: "relative", bottom: "2px", right: "5px" }}
          />
          Regresar al inicio
        </button>
      </form>
      {errorMessage && (
        <div className="alert alert-danger mt-2">{errorMessage}</div>
      )}
    </div>
  );
}
