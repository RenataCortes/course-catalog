import './Header.css';

export function Header({ children, actions }) {
    return (
        <header className="header">
            <div className="container header__content">
                <a href="/" className="header__brand" aria-label="Cursia, inicio">
                    <span className="header__name">Cursia</span>
                </a>

                {/* Espacio del centro (aquí irá el buscador en el paso 12) */}
                {children && <div className="header__center">{children}</div>}

                {actions && <div className="header__actions">{actions}</div>}
            </div>

            <div className="header__stripe" />
        </header>
    );
}