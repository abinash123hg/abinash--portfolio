import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import Landing from "./pendulum/Landing";
import PortfolioApp from "../macos_repo/src/App";
import { Navigation } from "./components/Navigation";
import { PendulumFooter } from "./components/PendulumFooter";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Work } from "./pages/Work";
import { Expertise } from "./pages/Expertise";
import { Contact } from "./pages/Contact";

function PortfolioLayout() {
  const location = useLocation();

  return (
    <div className="portfolio-layout">
      <Navigation />
      <main className="portfolio-main">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/expertise" element={<Expertise />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <PendulumFooter />
    </div>
  );
}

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

  return (
    <BrowserRouter>
      <PortfolioLayout />
    </BrowserRouter>
  );
}
