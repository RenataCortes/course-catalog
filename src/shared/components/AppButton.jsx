import { Button } from '@progress/kendo-react-buttons';
import './AppButton.css';

export function AppButton({
    variant = 'secondary',
    icon: Icon,
    fullWidth = false,
    className = '',
    children,
    ...props
}) {
    const classNames = [
        'app-button',
        `app-button--${variant}`,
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
            {Icon && <Icon size={16} aria-hidden="true" />}
            {children}
        </Button>
    );
}