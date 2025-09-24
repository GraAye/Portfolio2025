import { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import Register from "../Register";

type Props = {
  state: number;
  onClick: (value: number) => void;
  onMainStateChange: (state: string, token?: string) => void;
};

export default function Login({ state, onClick, onMainStateChange }: Props) {
  //* Estados para la visibilidad de las contraseñas
  const [passwordVisible, setPasswordVisible] = useState(false);

  //* Estados del componente
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handlePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage("Todos los campos son obligatorios.");
      return;
    }

    if (password.length < 8) {
      setErrorMessage("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setErrorMessage("");
    console.log("Formulario de inicio de sesión enviado");

    try {
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Inicio de sesión exitoso", data);
        alert("Inicio de sesión exitoso");
        onMainStateChange("logged-in", data.token);
      } else {
        setErrorMessage(data.message || "Error al iniciar sesión.");
      }
    } catch (e) {
      console.error("Error al enviar el formulario:", e);
      setErrorMessage(
        "Error al iniciar sesión. Por favor, inténtalo de nuevo."
      );
    }
  };

  if (state === 1) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="card" style={{ width: "24rem", marginLeft: "1100px" }}>
          <div className="card-body text-center">
            <h4>Inicio de sesión</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Ingresa tu correo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Contraseña
                </label>
                <div className="input-group mb-3">
                  <input
                    type={passwordVisible ? "text" : "password"}
                    className="form-control"
                    id="password"
                    placeholder="Ingresa tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span
                    className="input-group-text"
                    style={{ cursor: "pointer" }}
                    onClick={() => handlePasswordVisibility()}
                  >
                    {passwordVisible ? <FaRegEyeSlash /> : <FaRegEye />}
                  </span>
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Iniciar Sesión
              </button>
              <p className="mt-3 fw-bold" onClick={() => onClick(2)}>
                Aún no estoy registrado
              </p>
            </form>
          </div>
          {errorMessage && (
            <div className="alert alert-danger mt-2">{errorMessage}</div>
          )}
        </div>
      </div>
    );
  } else if (state === 2) {
    return (
      <Register
        state={state}
        onClick={onClick}
        onMainStateChange={onMainStateChange}
      />
    );
  } else {
    return null;
  }
}
