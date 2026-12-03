import '../../styles/FormField.css';

// Componente que representa un campo de formulario
export function FormField({ label, htmlFor, required, hint, error, children }) {
    return (
        <div className="form-field">
            <label htmlFor={htmlFor} className="form-field__label">
                {label}
                {required && (
                    <span className="form-field__required" aria-hidden="true">
                        {' '}*
                    </span>
                )}
            </label>

            {children}

            {(error || hint) && (
                <div className="form-field__messages">
                    {error && <p className="form-field__error">{error}</p>}
                    {hint && <p className="form-field__hint">{hint}</p>}
                </div>
            )}
        </div>
    );
}