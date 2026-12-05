import { Header } from './Header';
import { Footer } from './Footer';
import './MainLayout.css';

export function MainLayout({ headerCenter, headerActions, children }) {
    return (
        <div className="main-layout">
            <Header actions={headerActions}>{headerCenter}</Header>

            <main className="main-layout__content">
                <div className="container">{children}</div>
            </main>

            <Footer />
        </div>
    );
}