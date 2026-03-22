import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { EmployeePage } from "./pages/EmployeePage";
import { ReceptionPage } from "./pages/ReceptionPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter basename="/hotels-reservation-app">
      <header className="app-header">
        <h1>Rezervace hotelů</h1>
        <nav>
          <NavLink to="/">Nová žádost</NavLink>
          <NavLink to="/recepce">Recepce</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<EmployeePage />} />
        <Route path="/recepce" element={<ReceptionPage />} />
      </Routes>
    </BrowserRouter>
  );
}
