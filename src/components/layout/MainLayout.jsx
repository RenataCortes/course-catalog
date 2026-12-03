import { Header } from './Header';
import { Footer } from './Footer';
import '../../styles/MainLayout.css';

export function MainLayout({ headerActions, children }) {
    return (
        <div className="main-layout">
            <Header actions={headerActions} />

            <main className="main-layout__content">
                <div className="container">{children}</div>
            </main>

            <Footer />
        </div>
    );
}