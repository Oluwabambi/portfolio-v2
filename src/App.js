import { BrowserRouter as Router } from "react-router-dom";
import "./App.css";
import Sidebar from "./components/Sidebar";
import PageTransition from "./components/PageTransition";
import ThemeSwitcher from "./components/ThemeSwitcher";
import useAos from "./hooks/useAos";

function AppRoutes() {
  useAos();

  return (
    <div className="app-shell">
      <Sidebar />
      <PageTransition />
      <ThemeSwitcher />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
