import '../../styles/Footer.css';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                © {currentYear} abrhil-course. Todos los derechos reservados.
            </div>
        </footer>
    );
}