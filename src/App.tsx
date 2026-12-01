import { lazy, Suspense, useState } from "react";
import Landing from "./pendulum/Landing";
import PortfolioLanding from "./pages/PortfolioLanding";

const MacOSPortfolio = lazy(() => import("./MacOSPortfolio"));

export default function App() {
  const [osOpen, setOsOpen] = useState(false);
  const enterPortfolio = () => setOsOpen(true);

  if (osOpen) {
    return (
      <Suspense fallback={<div className="fixed inset-0 grid place-items-center bg-neutral-950 text-white">Starting portfolio…</div>}>
        <MacOSPortfolio openDirectly />
      </Suspense>
    );
  }

  return (
    <Landing onEnterPortfolio={enterPortfolio}>
      <PortfolioLanding contentOnly onEnterPortfolio={enterPortfolio} />
    </Landing>
  );
}
