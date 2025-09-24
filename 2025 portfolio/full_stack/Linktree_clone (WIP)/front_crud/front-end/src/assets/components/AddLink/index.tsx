import { useState } from "react";
import { IoMdReturnLeft } from "react-icons/io";
import { FaPlus } from "react-icons/fa";

type Props = {
  token: string;
  state: string;
  onMainStateChange: (state: string, token?: string) => void;
};

export default function index({ token, onMainStateChange }: Props) {
  //* Estados del componente
  const [socialMedia, setSocialMedia] = useState("");
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!link || !title || !socialMedia) {
      setErrorMessage("Todos los campos son obligatorios.");
      return;
    }

    console.log("Enviando datos al backend...");
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:8000/api/storeLinks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          social_media: socialMedia,
          title,
          url: link,
          is_active: true,
        }),
      });

      if (!response.ok) {
        throw new Error("Error al enviar los datos al servidor");
      }

      const data = await response.json();
      console.log("Respuesta del servidor:", data);
      setSocialMedia("");
      setTitle("");
      setLink("");
      alert("Link añadido exitosamente");
      onMainStateChange("logged-in", token);
    } catch (e) {
      console.error("Error al enviar los datos:", e);
      setErrorMessage(
        "Error al enviar los datos. Inténtalo de nuevo más tarde."
      );
    }
  };

  return (
    <div
      className="container mt-4"
      style={{
        border: "1px solid #ccc",
        marginLeft: "1080px",
        backgroundColor: "#FFFFFF",
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "350px",
      }}
    >
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="socialMedia" className="form-label">
            Link a añadir:
          </label>
          <select
            id="socialMedia"
            name="socialMedia"
            className="form-select"
            value={socialMedia}
            onChange={(e) => setSocialMedia(e.target.value)}
          >
            <option value="" disabled>
              Selecciona una red social
            </option>
            <option value="facebook">Facebook</option>
            <option value="instagram">Instagram</option>
            <option value="youtube">YouTube</option>
            <option value="tiktok">TikTok</option>
            <option value="twitter">Twitter</option>
            <option value="linkedin">LinkedIn</option>
            <option value="github">GitHub</option>
            <option value="website">Sitio Web</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Título:
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Título del link"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="link" className="form-label">
            Link:
          </label>
          <input
            type="url"
            id="link"
            name="link"
            placeholder="https://example.com"
            className="form-control"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-danger"
            onClick={() => onMainStateChange("logged-in")}
          >
            <IoMdReturnLeft
              style={{ position: "relative", bottom: "2px", right: "5px" }}
            />
            Regresar al inicio
          </button>
          <button type="submit" className="btn btn-primary">
            <FaPlus
              style={{ position: "relative", bottom: "2px", right: "5px" }}
            />
            Añadir link
          </button>
        </div>
      </form>
      {errorMessage && (
        <div className="alert alert-danger mt-2">{errorMessage}</div>
      )}
    </div>
  );
}
