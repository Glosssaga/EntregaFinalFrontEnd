import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarSesion = () => {
    logout();
    setMenuAbierto(false);
    navigate('/');
  };

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <NavLink to="/" className="navbar-logo" onClick={cerrarMenu}>
          Trust<span className="logo-accent">GO</span>
        </NavLink>

        {/* Botón hamburguesa móvil */}
        <button
          className={`navbar-toggle ${menuAbierto ? 'active' : ''}`}
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Enlaces de navegación */}
        <div className={`navbar-links ${menuAbierto ? 'open' : ''}`}>
          <NavLink to="/" className="nav-link" onClick={cerrarMenu}>Inicio</NavLink>
          <NavLink to="/servicios" className="nav-link" onClick={cerrarMenu}>Servicios</NavLink>
          <NavLink to="/rastreo" className="nav-link" onClick={cerrarMenu}>Rastreo</NavLink>
          <NavLink to="/contacto" className="nav-link" onClick={cerrarMenu}>Contacto</NavLink>

          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" className="nav-link" onClick={cerrarMenu}>
                Mi Panel
              </NavLink>
              {user?.rol === 'admin' && (
                <NavLink to="/admin" className="nav-link nav-link-admin" onClick={cerrarMenu}>
                  Administración
                </NavLink>
              )}
              {user?.rol === 'mensajero' && (
                <NavLink to="/mensajero" className="nav-link" onClick={cerrarMenu}>
                  Mis Entregas
                </NavLink>
              )}
            </>
          )}

          {/* Sección de usuario */}
          <div className="navbar-auth">
            {isAuthenticated ? (
              <div className="navbar-user">
                <span className="user-name">{user?.nombre}</span>
                <span className={`badge badge-${user?.rol}`}>{user?.rol}</span>
                <button className="btn btn-sm btn-outline" onClick={cerrarSesion}>
                  Salir
                </button>
              </div>
            ) : (
              <div className="navbar-guest">
                <NavLink to="/login" className="btn btn-sm btn-outline" onClick={cerrarMenu}>
                  Ingresar
                </NavLink>
                <NavLink to="/register" className="btn btn-sm btn-primary" onClick={cerrarMenu}>
                  Registrarse
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
