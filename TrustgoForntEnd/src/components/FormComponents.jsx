import '../styles/FormComponents.css';

/**
 * Componente para mostrar errores de formulario
 */
export function FormError({ message }) {
  if (!message) return null;
  
  return (
    <div className="form-error-container">
      <p className="form-error">{message}</p>
    </div>
  );
}

/**
 * Componente para mostrar éxito de formulario
 */
export function FormSuccess({ message }) {
  if (!message) return null;
  
  return (
    <div className="form-success-container">
      <p className="form-success">{message}</p>
    </div>
  );
}

/**
 * Componente para grupo de formulario
 */
export function FormGroup({ label, name, type = 'text', value, onChange, required = false, error, placeholder }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label} {required && <span className="required">*</span>}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={error ? 'form-input error' : 'form-input'}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

/**
 * Componente para select
 */
export function FormSelect({ label, name, value, onChange, options, required = false, error }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label} {required && <span className="required">*</span>}</label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={error ? 'form-select error' : 'form-select'}
      >
        <option value="">-- Seleccionar --</option>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

/**
 * Componente para textarea
 */
export function FormTextarea({ label, name, value, onChange, required = false, error, placeholder, rows = 4 }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label} {required && <span className="required">*</span>}</label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        rows={rows}
        className={error ? 'form-textarea error' : 'form-textarea'}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

/**
 * Componente para botón de submit
 */
export function FormButton({ label, loading = false, disabled = false, type = 'submit' }) {
  return (
    <button 
      type={type} 
      className="form-button"
      disabled={loading || disabled}
    >
      {loading ? 'Cargando...' : label}
    </button>
  );
}

export default {
  FormError,
  FormSuccess,
  FormGroup,
  FormSelect,
  FormTextarea,
  FormButton
};
