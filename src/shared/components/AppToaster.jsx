import { Toaster } from 'react-hot-toast';

export function AppToaster() {
    return (
        <Toaster
            position="top-right"
            containerStyle={{ top: 80 }}
            toastOptions={{
                duration: 3000,
                style: {
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    boxShadow: 'var(--shadow-hover)',
                    fontFamily: 'var(--font-family)',
                    fontSize: '14px',
                    fontWeight: 500,
                },
            }}
        />
    );
}