import { X } from 'lucide-react';
import { formatIsoDate } from '../../../shared/utils/formatDate';
import './ActiveFilters.css';

// Muestra un chip por cada filtro aplicado
export function ActiveFilters({ filters, onRemove }) {
    const chips = [
        { field: 'title', label: 'Título', value: filters.title.trim() },
        { field: 'level', label: 'Nivel', value: filters.level },
        { field: 'startDate', label: 'Fecha', value: formatIsoDate(filters.startDate) },
    ].filter((chip) => chip.value);

    if (chips.length === 0) {
        return null;
    }

    return (
        <div className="active-filters">
            <span className="active-filters__label">Filtros activos:</span>

            {chips.map((chip) => (
                <span key={chip.field} className="active-filters__chip">
                    {chip.label}: <strong className="active-filters__value">{chip.value}</strong>
                    <button
                        type="button"
                        className="active-filters__remove"
                        aria-label={`Quitar filtro ${chip.label}`}
                        onClick={() => onRemove(chip.field)}
                    >
                        <X size={14} aria-hidden="true" />
                    </button>
                </span>
            ))}
        </div>
    );
}