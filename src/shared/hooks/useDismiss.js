import { useEffect } from 'react';

// Llama al evento cuando el usuario presiona fuera del modal o en 'esc'
export function useDismiss(ref, isOpen, onDismiss) {
    useEffect(() => {
        if (!isOpen) return;

        function handleClickOutside(event) {
            if (!ref.current.contains(event.target)) {
                onDismiss();
            }
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                onDismiss();
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [ref, isOpen, onDismiss]);
}