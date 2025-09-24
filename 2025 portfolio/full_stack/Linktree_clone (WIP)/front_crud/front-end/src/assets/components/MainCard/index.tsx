import Login from "../Login";
import Register from "../Register";

type Props = {
  state: number;
  onClick: (value: number) => void;
  onMainStateChange: (state: string) => void;
};

export default function index({ state, onClick, onMainStateChange }: Props) {
  if (state === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="card" style={{ width: "24rem", marginLeft: "1100px" }}>
          <div className="card-body text-center">
            <h4>Bienvenido</h4>
            <button className="btnLogin" onClick={() => onClick(1)}>
              Iniciar Sesión
            </button>
            <h4 className="mt-4">¿Es tu primera vez aquí?</h4>
            <button className="btnRegister" onClick={() => onClick(2)}>
              Registrarse
            </button>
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
