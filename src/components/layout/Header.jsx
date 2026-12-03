import '../../styles/Header.css';

export function Header({ actions }) {
    return (
        <header className="header">
            <div className="header__stripe" />

            <div className="container header__content">
                <a href="/" className="header__brand">
                    <img src="/logo.png" alt="" className="header__logo" />
                    <span className="header__name">abrhil-course</span>
                </a>

                {actions && <div className="header__actions">{actions}</div>}
            </div>
        </header>
    );
}