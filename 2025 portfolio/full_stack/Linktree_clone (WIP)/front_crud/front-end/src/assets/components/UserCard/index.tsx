import { useEffect, useState } from "react";
import { CiLogout } from "react-icons/ci";
import {
  FaPlus,
  FaMinus,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaGlobe,
  FaQuestion,
} from "react-icons/fa";

//* Mapa de iconos, relaciona una key que es un string con un JSX
const socialMediaIcons: { [key: string]: JSX.Element } = {
  facebook: (
    <FaFacebook style={{ position: "relative", bottom: "2px", right: "5px" }} />
  ),
  instagram: (
    <FaInstagram
      style={{ position: "relative", bottom: "2px", right: "5px" }}
    />
  ),
  youtube: (
    <FaYoutube style={{ position: "relative", bottom: "2px", right: "5px" }} />
  ),
  twitter: (
    <FaTwitter style={{ position: "relative", bottom: "2px", right: "5px" }} />
  ),
  linkedin: (
    <FaLinkedin style={{ position: "relative", bottom: "2px", right: "5px" }} />
  ),
  github: (
    <FaGithub style={{ position: "relative", bottom: "2px", right: "5px" }} />
  ),
  website: (
    <FaGlobe style={{ position: "relative", bottom: "2px", right: "5px" }} />
  ),
  unknown: (
    <FaQuestion style={{ position: "relative", bottom: "2px", right: "5px" }} />
  ),
};

type Props = {
  token: string;
  onMainStateChange: (state: string, token?: string) => void;
};

export default function index({ token, onMainStateChange }: Props) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [links, setLinks] = useState<any[]>([]);

  useEffect(() => {
    if (!token) {
      setError("Token inválido.");
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/user", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("No se pudo obtener el usuario");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError("Error al obtener datos del usuario");
      }
    };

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
          socialMedia: link.social_media,
          title: link.title,
          url: link.url,
          order: link.order,
        }));

        setLinks(listLinks);
        console.log("Lista de enlaces:", listLinks);
      } catch (err) {
        console.error("Error al obtener enlaces:", err);
      }
    };

    fetchUser();
    fetchLinks();
  }, [token]);

  const handleLogout = async () => {
    const confirmLogout = window.confirm(
      "¿Estás seguro de que quieres cerrar sesión?"
    );
    if (confirmLogout) {
      onMainStateChange("not-logged");
      setUser(null);
      setLinks([]);
      setError(null);
    }

    const response = await fetch("http://localhost:8000/api/logout", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      console.error("Error al cerrar sesión");
      return;
    }
    alert("Sesión cerrada exitosamente");
    console.log("Sesión cerrada exitosamente");
  };

  if (error) {
    return <div>{error}</div>;
  }

  if (!user) {
    return <div>Cargando usuario...</div>;
  }

  return (
    <div
      style={{
        border: "1px solid #ccc",
        marginLeft: "180px",
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "500px",
      }}
    >
      <h2 style={{ margin: "0 0 8px 0" }}>{user.name}</h2>
      <p style={{ margin: "4px 0 10px 0" }}>Email: {user.email}</p>
      <div className="d-flex gap-2">
        <button
          className="btn btn-primary"
          onClick={() => onMainStateChange("logged-in-add-link")}
        >
          <FaPlus
            style={{ position: "relative", bottom: "2px", right: "5px" }}
          />
          Añadir enlace
        </button>
        {links.length > 0 && (
          <button
            className="btn btn-primary"
            onClick={() => onMainStateChange("logged-in-delete-link")}
          >
            <FaMinus
              style={{ position: "relative", bottom: "2px", right: "5px" }}
            />
            Eliminar enlace
          </button>
        )}
      </div>
      <div>
        <h3 style={{ margin: "10px 0 0 0 " }}>Enlaces activos</h3>
        {links.length > 0 ? (
          <ul style={{ paddingLeft: "20px", margin: "0" }}>
            {links.map((link, index) => (
              <li key={index} style={{ marginBottom: "8px" }}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.socialMedia
                    ? socialMediaIcons[link.socialMedia]
                    : socialMediaIcons["unknown"]}
                  {/* Esto hace que se coloque un icono dentro del mapa dependiendo si tenemos algo dentro de link.socialMedia */}
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>No hay enlaces disponibles.</p>
        )}
      </div>
      <button className="btn btn-danger" onClick={handleLogout}>
        <CiLogout
          style={{ position: "relative", bottom: "2px", right: "5px" }}
        />
        Cerrar sesión
      </button>
    </div>
  );
}
