import { Button } from '@progress/kendo-react-buttons';
import './AppButton.css';

// Tamaño del ícono según el tamaño del botón
const ICON_SIZES = { md: 16, sm: 15 };

export function AppButton({
    variant = 'secondary',
    size = 'md',
    icon: Icon,
    fullWidth = false,
    className = '',
    children,
    ...props
}) {
    const classNames = [
        'app-button',
        `app-button--${variant}`,
        `app-button--${size}`,
        fullWidth ? 'app-button--full' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Button
            {...props}
            className={classNames}
            themeColor={null}
            fillMode={null}
            size={null}
            rounded={null}
        >
            {Icon && <Icon size={ICON_SIZES[size]} aria-hidden="true" />}
            {children}
        </Button>
    );
}