import { useState } from "react";
import Landing from "./pendulum/Landing";
import PortfolioApp from "../macos_repo/src/App";

export default function App() {
  const [entered, setEntered] = useState(() => {
    try {
      return sessionStorage.getItem("abinash_enter_portfolio") === "1";
    } catch {
      return false;
    }
  });

  if (!entered) {
    return (
      <Landing
        onEnterPortfolio={() => {
          try {
            sessionStorage.setItem("abinash_enter_portfolio", "1");
          } catch {}
          setEntered(true);
        }}
      />
    );
  }

  return <PortfolioApp />;
}
