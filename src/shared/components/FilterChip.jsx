import { X } from 'lucide-react';
import './FilterChip.css';

export function FilterChip({ label, value, onRemove }) {
    return (
        <span className="filter-chip">
            {label}: <strong className="filter-chip__value">{value}</strong>
            <button
                type="button"
                className="filter-chip__remove"
                aria-label={`Quitar filtro ${label}`}
                onClick={onRemove}
            >
                <X size={14} aria-hidden="true" />
            </button>
        </span>
    );
}