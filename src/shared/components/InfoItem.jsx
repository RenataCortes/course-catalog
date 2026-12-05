import './InfoItem.css';

export function InfoItem({ label, value, icon: Icon, initials }) {
    return (
        <div className="info-item">
            <span className="info-item__label">{label}</span>

            <span className={`info-item__chip ${initials ? 'info-item__chip--avatar' : ''}`}>
                {initials && (
                    <span className="info-item__avatar" aria-hidden="true">
                        {initials}
                    </span>
                )}
                {Icon && <Icon className="info-item__icon" size={14} aria-hidden="true" />}
                <span className="info-item__value">{value}</span>
            </span>
        </div>
    );
}