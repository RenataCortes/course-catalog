import toast from 'react-hot-toast';
import { CircleCheck, Info, Trash2 } from 'lucide-react';

const VARIANTS = {
    success: { icon: CircleCheck, color: 'success' },
    info: { icon: Info, color: 'info' },
    danger: { icon: Trash2, color: 'danger' },
};

function show(variant, message) {
    const { icon: Icon, color } = VARIANTS[variant];
    const text = color === 'danger' ? 'var(--color-danger)' : `var(--color-${color}-text)`;

    toast(message, {
        icon: <Icon size={18} aria-hidden="true" />,
        style: {
            background: `var(--color-${color}-bg)`,
            border: `1px solid var(--color-${color}-border)`,
            color: text,
        },
    });
}

export const notify = {
    success: (message) => show('success', message),
    info: (message) => show('info', message),
    danger: (message) => show('danger', message),
};