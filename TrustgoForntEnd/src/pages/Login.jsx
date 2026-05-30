import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import loginBg from '../assets/login-bg.png';
import '../styles/Auth.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [errores, setErrores] = useState({});
  const [tocado, setTocado] = useState({});
  const [cargando, setCargando] = useState(false);
  const [errorGlobal, setErrorGlobal] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    validarFormulario();
  }, [username, password]);

  const validarFormulario = () => {
    const nuevosErrores = {};

    // Validar username (Identificación)
    if (!username) nuevosErrores.username = "La identificación es obligatoria";
    else if (username.length < 7) nuevosErrores.username = "Mínimo 7 dígitos";
    else if (username.length > 12) nuevosErrores.username = "Máximo 12 dígitos";

    // Validar contraseña (longitud básica, las reglas fuertes fueron en registro)
    if (!password) nuevosErrores.password = "La contraseña es obligatoria";
    else if (password.length < 8) nuevosErrores.password = "Mínimo 8 caracteres";

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarBlur = (e) => {
    setTocado({ ...tocado, [e.target.name]: true });
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    const esValido = validarFormulario();
    setTocado({ username: true, password: true });

    if (!esValido) {
      setErrorGlobal('Corrige los errores en rojo antes de continuar');
      return;
    }

    setCargando(true);
    setErrorGlobal('');
    try {
      const usuario = await login(username, password);
      if (usuario.rol === 'admin') navigate('/admin');
      else if (usuario.rol === 'mensajero') navigate('/mensajero');
      else navigate('/dashboard');
    } catch (err) {
      setErrorGlobal(err.message || 'Error al iniciar sesión');
    } finally {
      setCargando(false);
    }
  };

  const formInvalido = Object.keys(errores).length > 0;

  return (
    <div className="auth-page">
      <div className="auth-illustration">
        <img src={loginBg} alt="TrustGO" />
        <div className="auth-illustration-text">
          <h2>Bienvenido a Trust<span>GO</span></h2>
          <p>Tu plataforma de logística y mensajería confiable</p>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-form-wrapper">
          <h1 className="auth-title">Iniciar Sesión</h1>
          <p className="auth-subtitle">Ingresa tus credenciales para acceder</p>

          {errorGlobal && <div className="alert alert-danger">{errorGlobal}</div>}

          <form onSubmit={manejarSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Identificación <span style={{color:'red'}}>*</span></label>
              <input
                type="text"
                name="username"
                className={`form-input ${tocado.username && errores.username ? 'input-error' : ''}`}
                placeholder="Ingresa tu número (7 a 12 dígitos)"
                value={username}
                onChange={(e) => setUsername(e.target.value.replace(/\D/g, '').slice(0, 12))}
                onBlur={manejarBlur}
                disabled={cargando}
                style={tocado.username && errores.username ? { borderColor: 'red' } : {}}
              />
              {tocado.username && errores.username && <small style={{ color: 'red' }}>{errores.username}</small>}
            </div>

            <div className="form-group">
              <label className="form-label">Contraseña <span style={{color:'red'}}>*</span></label>
              <input
                type="password"
                name="password"
                className={`form-input ${tocado.password && errores.password ? 'input-error' : ''}`}
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={manejarBlur}
                disabled={cargando}
                style={tocado.password && errores.password ? { borderColor: 'red' } : {}}
              />
              {tocado.password && errores.password && <small style={{ color: 'red' }}>{errores.password}</small>}
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={cargando || formInvalido}>
              {cargando ? 'Ingresando...' : 'Iniciar Sesión'}
            </button>
          </form>

          <p className="auth-switch">
            ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
