import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <nav>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/libros">Libros</NavLink>
        <NavLink to="/autores">Autores</NavLink>
      </nav>
    </header>
  );
}