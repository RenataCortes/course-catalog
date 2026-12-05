import { CircleAlert } from 'lucide-react';
import './FormField.css';

export function FormField({ label, htmlFor, required = false, error, hint, children }) {
    const hasFooter = Boolean(error || hint);

    return (
        <div className="form-field">
            <label className="form-field__label" htmlFor={htmlFor}>
                {label}
                {required ? (
                    <span className="form-field__required" aria-hidden="true"> *</span>
                ) : (
                    <span className="form-field__optional"> (opcional)</span>
                )}
            </label>

            {children}

            {hasFooter && (
                <div className="form-field__footer">
                    {error && (
                        <p className="form-field__error" role="alert">
                            <CircleAlert size={14} aria-hidden="true" />
                            {error}
                        </p>
                    )}

                    {hint && <span className="form-field__hint">{hint}</span>}
                </div>
            )}
        </div>
    );
}