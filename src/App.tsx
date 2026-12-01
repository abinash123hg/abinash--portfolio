import Landing from "./pendulum/Landing";
import PortfolioLanding from "./pages/PortfolioLanding";

export default function App() {
  return (
    <Landing>
      <PortfolioLanding contentOnly />
    </Landing>
  );
}
