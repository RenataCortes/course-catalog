import '../../styles/EmptyState.css';

// Componente para mostrar un estado vacío
export function EmptyState({ icon: Icon, title, description, action }) {
    return (
        <div className="empty-state">
            {Icon && (
                <div className="empty-state__icon">
                    <Icon size={32} aria-hidden="true" />
                </div>
            )}

            <h2 className="empty-state__title">{title}</h2>

            {description && <p className="empty-state__description">{description}</p>}

            {action && <div className="empty-state__action">{action}</div>}
        </div>
    );
}