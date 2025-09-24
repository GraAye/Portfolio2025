import { useState } from "react";
import Login from "../Login";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

type Props = {
  state: number;
  onClick: (value: number) => void;
  onMainStateChange: (state: string) => void;
};

export default function index({ state, onClick, onMainStateChange }: Props) {
  //* Estados para la visibilidad de las contraseñas
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  //* Estados para el formulario de registro
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handlePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleConfirmPasswordVisibility = () => {
    setConfirmPasswordVisible(!confirmPasswordVisible);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage("Las contraseñas no coinciden.");
      return;
    }

    if (!name || !email || !password) {
      setErrorMessage("Todos los campos son obligatorios.");
      return;
    }

    if (password.length < 8 || confirmPassword.length < 8) {
      setErrorMessage("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setErrorMessage("");
    console.log("Formulario válido, enviar a backend...");

    try {
      const response = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Registro exitoso:", data);
        alert("Registro exitoso. Ahora puedes iniciar sesión.");

        onClick(1);
      } else {
        console.error("Error en el registro:", data);
        setErrorMessage(
          data.message || "Error al registrar. Inténtalo de nuevo."
        );
      }
    } catch (e) {
      console.error("Error al enviar el formulario:", e);
      setErrorMessage(
        "Ocurrió un error al enviar el formulario. Por favor, inténtalo de nuevo más tarde."
      );
    }
  };

  if (state === 2) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="card" style={{ width: "24rem", marginLeft: "1100px" }}>
          <div className="card-body text-center">
            <h4>Registrate</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Nombre
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Ingresa tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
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
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Confirmar Contraseña
                </label>
                <div className="input-group mb-3">
                  <input
                    type={confirmPasswordVisible ? "text" : "password"}
                    className="form-control"
                    id="confirm-password"
                    placeholder="Confirma contraseña"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <span
                    className="input-group-text"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleConfirmPasswordVisibility()}
                  >
                    {confirmPasswordVisible ? <FaRegEyeSlash /> : <FaRegEye />}
                  </span>
                </div>
                {errorMessage && (
                  <div className="alert alert-danger mt-2">{errorMessage}</div>
                )}
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Registrarse
              </button>
              <p className="mt-3 fw-bold" onClick={() => onClick(1)}>
                Ya estoy registrado
              </p>
            </form>
          </div>
        </div>
      </div>
    );
  } else if (state === 1) {
    return (
      <Login
        state={state}
        onClick={onClick}
        onMainStateChange={onMainStateChange}
      />
    );
  } else {
    return null;
  }
}
