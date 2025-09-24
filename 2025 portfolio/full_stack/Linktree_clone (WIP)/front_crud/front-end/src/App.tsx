import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import MainCard from "./assets/components/MainCard";
import UserCard from "./assets/components/UserCard";
import AddLink from "./assets/components/AddLink";
import DeleteLink from "./assets/components/DeleteLink";
import { useState } from "react";

function App() {
  const [mainButton, setMainButton] = useState(0);
  const [mainState, setMainState] = useState("not-logged");
  const [token, setToken] = useState("");
  // const [addLinkState, setAddLinkState] = useState(false);

  const handleMainButtonClick = (value: number) => {
    setMainButton(value);
  };

  const handleMainStateChange = (state: string, token?: string) => {
    setMainState(state);

    // const handleButtonAddLink = () => {
    //   setAddLinkState(!addLinkState);
    // };

    if (token) {
      setToken(token);
    }
  };

  if (mainState === "not-logged") {
    return (
      <MainCard
        state={mainButton}
        onClick={handleMainButtonClick}
        onMainStateChange={handleMainStateChange}
      />
    );
  } else if (mainState === "logged-in") {
    return <UserCard token={token} onMainStateChange={handleMainStateChange} />;
  } else if (mainState === "logged-in-add-link") {
    return (
      <AddLink
        token={token}
        state={mainState}
        onMainStateChange={handleMainStateChange}
      />
    );
  } else if (mainState === "logged-in-delete-link") {
    return (
      <DeleteLink
        token={token}
        state={mainState}
        onMainStateChange={handleMainStateChange}
      />
    );
  }
}

export default App;
