import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import loginBg from '../assets/login-bg.png';
import '../styles/Auth.css';

export default function Register() {
  const [formulario, setFormulario] = useState({
    idCliente: '',
    nombreCliente: '',
    direccionCliente: '',
    telefonoCliente: '',
    password: '',
    confirmPassword: '',
  });
  
  const [errores, setErrores] = useState({});
  const [tocado, setTocado] = useState({});
  const [cargando, setCargando] = useState(false);
  const [errorGlobal, setErrorGlobal] = useState('');
  const [exito, setExito] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  // Validar en tiempo real cuando cambia el formulario
  useEffect(() => {
    validarFormulario();
  }, [formulario]);

  const validarFormulario = () => {
    const nuevosErrores = {};
    const passwordRegex = /^(?=(?:.*[a-zA-Z]){2})(?=(?:.*\d){2})(?=.*[A-Z])(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]).{8,30}$/;

    // idCliente
    if (!formulario.idCliente) nuevosErrores.idCliente = "La identificación es obligatoria";
    else if (formulario.idCliente.length < 7) nuevosErrores.idCliente = "Mínimo 7 dígitos";
    else if (formulario.idCliente.length > 12) nuevosErrores.idCliente = "Máximo 12 dígitos";

    // nombreCliente
    if (!formulario.nombreCliente) nuevosErrores.nombreCliente = "El nombre es obligatorio";
    else if (formulario.nombreCliente.trim().length < 3) nuevosErrores.nombreCliente = "Mínimo 3 caracteres";
    else if (formulario.nombreCliente.length > 50) nuevosErrores.nombreCliente = "Máximo 50 caracteres";

    // direccionCliente (Obligatoria)
    if (!formulario.direccionCliente) nuevosErrores.direccionCliente = "La dirección es obligatoria para envíos";
    else if (formulario.direccionCliente.trim().length < 5) nuevosErrores.direccionCliente = "Dirección muy corta (Mínimo 5 caracteres)";
    else if (formulario.direccionCliente.length > 100) nuevosErrores.direccionCliente = "Máximo 100 caracteres";

    // telefonoCliente
    if (!formulario.telefonoCliente) nuevosErrores.telefonoCliente = "El teléfono es obligatorio";
    else if (formulario.telefonoCliente.length !== 10) nuevosErrores.telefonoCliente = "Debe tener exactamente 10 dígitos";

    // password
    if (!formulario.password) nuevosErrores.password = "La contraseña es obligatoria";
    else if (!passwordRegex.test(formulario.password)) {
      nuevosErrores.password = "No cumple los requisitos de seguridad";
    }

    // confirmPassword
    if (!formulario.confirmPassword) nuevosErrores.confirmPassword = "Debes confirmar la contraseña";
    else if (formulario.password !== formulario.confirmPassword) nuevosErrores.confirmPassword = "Las contraseñas no coinciden";

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarCambio = (e) => {
    let { name, value } = e.target;
    
    // Restricciones de tipeo (limpieza instantánea)
    if (name === 'idCliente') {
      value = value.replace(/\D/g, '').slice(0, 12);
    } else if (name === 'telefonoCliente') {
      value = value.replace(/\D/g, '').slice(0, 10);
    } else if (name === 'nombreCliente') {
      value = value.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚ\s]/g, '').slice(0, 50);
    } else if (name === 'direccionCliente') {
      value = value.slice(0, 100);
    } else if (name === 'password' || name === 'confirmPassword') {
      value = value.slice(0, 30);
    }
    
    setFormulario({ ...formulario, [name]: value });
  };

  const manejarBlur = (e) => {
    setTocado({ ...tocado, [e.target.name]: true });
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    
    // Forzar validación completa y mostrar todos los errores tocados
    const esValido = validarFormulario();
    setTocado({
      idCliente: true, nombreCliente: true, direccionCliente: true,
      telefonoCliente: true, password: true, confirmPassword: true
    });

    if (!esValido) {
      setErrorGlobal('Por favor corrige los errores resaltados en rojo');
      return;
    }

    setErrorGlobal('');
    setCargando(true);
    try {
      await register({
        idCliente: formulario.idCliente,
        nombreCliente: formulario.nombreCliente,
        direccionCliente: formulario.direccionCliente,
        telefonoCliente: formulario.telefonoCliente,
        password: formulario.password,
        activo: 'SI',
      });
      setExito('¡Registro exitoso! Redirigiendo al login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setErrorGlobal(err.message || 'Error al registrarse');
    } finally {
      setCargando(false);
    }
  };

  // Saber si el formulario tiene errores (para desactivar el botón)
  const formInvalido = Object.keys(errores).length > 0;

  return (
    <div className="auth-page">
      <div className="auth-illustration">
        <img src={loginBg} alt="TrustGO Registro" />
        <div className="auth-illustration-text">
          <h2>Únete a Trust<span>GO</span></h2>
          <p>Crea tu cuenta y empieza a enviar paquetes</p>
        </div>
      </div>

      <div className="auth-form-side" style={{ overflowY: 'auto' }}>
        <div className="auth-form-wrapper" style={{ padding: '2rem 0' }}>
          <h1 className="auth-title">Crear Cuenta</h1>
          <p className="auth-subtitle">Regístrate como cliente para acceder a nuestros servicios</p>

          {errorGlobal && <div className="alert alert-danger">{errorGlobal}</div>}
          {exito && <div className="alert alert-success">{exito}</div>}

          <form onSubmit={manejarSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Número de Identificación <span style={{color:'red'}}>*</span></label>
              <input 
                type="text" name="idCliente" 
                className={`form-input ${tocado.idCliente && errores.idCliente ? 'input-error' : ''}`} 
                placeholder="Mínimo 7 y Máximo 12 dígitos" 
                value={formulario.idCliente} onChange={manejarCambio} onBlur={manejarBlur} disabled={cargando} 
                style={tocado.idCliente && errores.idCliente ? { borderColor: 'red' } : {}}
              />
              {tocado.idCliente && errores.idCliente && <small style={{ color: 'red' }}>{errores.idCliente}</small>}
            </div>

            <div className="form-group">
              <label className="form-label">Nombre Completo <span style={{color:'red'}}>*</span></label>
              <input 
                type="text" name="nombreCliente" 
                className={`form-input ${tocado.nombreCliente && errores.nombreCliente ? 'input-error' : ''}`} 
                placeholder="Ej: Juan Pérez" 
                value={formulario.nombreCliente} onChange={manejarCambio} onBlur={manejarBlur} disabled={cargando} 
                style={tocado.nombreCliente && errores.nombreCliente ? { borderColor: 'red' } : {}}
              />
              {tocado.nombreCliente && errores.nombreCliente && <small style={{ color: 'red' }}>{errores.nombreCliente}</small>}
            </div>

            <div className="form-group">
              <label className="form-label">Dirección <span style={{color:'red'}}>*</span></label>
              <input 
                type="text" name="direccionCliente" 
                className={`form-input ${tocado.direccionCliente && errores.direccionCliente ? 'input-error' : ''}`} 
                placeholder="Ej: Calle 10 #25-30" 
                value={formulario.direccionCliente} onChange={manejarCambio} onBlur={manejarBlur} disabled={cargando} 
                style={tocado.direccionCliente && errores.direccionCliente ? { borderColor: 'red' } : {}}
              />
              {tocado.direccionCliente && errores.direccionCliente && <small style={{ color: 'red' }}>{errores.direccionCliente}</small>}
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono Celular <span style={{color:'red'}}>*</span></label>
              <input 
                type="text" name="telefonoCliente" 
                className={`form-input ${tocado.telefonoCliente && errores.telefonoCliente ? 'input-error' : ''}`} 
                placeholder="Ej: 3001234567 (10 dígitos)" 
                value={formulario.telefonoCliente} onChange={manejarCambio} onBlur={manejarBlur} disabled={cargando} 
                style={tocado.telefonoCliente && errores.telefonoCliente ? { borderColor: 'red' } : {}}
              />
              {tocado.telefonoCliente && errores.telefonoCliente && <small style={{ color: 'red' }}>{errores.telefonoCliente}</small>}
            </div>

            <div className="form-group">
              <label className="form-label">Contraseña <span style={{color:'red'}}>*</span></label>
              <input 
                type="password" name="password" 
                className={`form-input ${tocado.password && errores.password ? 'input-error' : ''}`} 
                placeholder="Ingresa tu contraseña segura" 
                value={formulario.password} onChange={manejarCambio} onBlur={manejarBlur} disabled={cargando} 
                style={tocado.password && errores.password ? { borderColor: 'red' } : {}}
              />
              {tocado.password && errores.password && <small style={{ color: 'red', display: 'block', marginTop: '5px' }}>{errores.password}</small>}
              <small style={{ display: 'block', marginTop: '5px', color: '#666', fontSize: '0.80rem' }}>
                Reglas: 8-30 caracteres, incl. al menos <strong>2 letras</strong> (<strong>1 mayúscula</strong>), <strong>2 números</strong> y <strong>1 símbolo</strong>.
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Confirmar Contraseña <span style={{color:'red'}}>*</span></label>
              <input 
                type="password" name="confirmPassword" 
                className={`form-input ${tocado.confirmPassword && errores.confirmPassword ? 'input-error' : ''}`} 
                placeholder="Repite la contraseña" 
                value={formulario.confirmPassword} onChange={manejarCambio} onBlur={manejarBlur} disabled={cargando} 
                style={tocado.confirmPassword && errores.confirmPassword ? { borderColor: 'red' } : {}}
              />
              {tocado.confirmPassword && errores.confirmPassword && <small style={{ color: 'red' }}>{errores.confirmPassword}</small>}
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={cargando || formInvalido}>
              {cargando ? 'Registrando...' : 'Crear Cuenta'}
            </button>
          </form>

          <p className="auth-switch">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
