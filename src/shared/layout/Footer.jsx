import './Footer.css';

const APP_NAME = 'Cursia';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                © {currentYear} {APP_NAME}. Todos los derechos reservados
            </div>
        </footer>
    );
}