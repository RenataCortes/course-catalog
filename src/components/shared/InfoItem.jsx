import '../../styles/InfoItem.css';

// Componente que muestra la información del curso
export function InfoItem({ icon: Icon, label, value }) {
    return (
        <div className="info-item">
            <Icon className="info-item__icon" size={18} aria-hidden="true" />

            <div className="info-item__content">
                <span className="info-item__label">{label}</span>
                <span className="info-item__value">{value}</span>
            </div>
        </div>
    );
}