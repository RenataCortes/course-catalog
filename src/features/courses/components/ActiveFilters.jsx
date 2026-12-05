import { FilterChip } from '../../../shared/components/FilterChip';
import { formatIsoDate } from '../../../shared/utils/formatDate';
import './ActiveFilters.css';

// Muestra un chip por cada filtro aplicado
export function ActiveFilters({ filters, onRemove }) {
    const chips = [
        { field: 'title', label: 'Título', value: filters.title.trim() },
        { field: 'level', label: 'Nivel', value: filters.level },
        {
            field: 'startDate',
            label: 'Fecha',
            value: filters.startDate && formatIsoDate(filters.startDate),
        },
    ].filter((chip) => chip.value);

    if (chips.length === 0) {
        return null;
    }

    return (
        <div className="active-filters">
            <span className="active-filters__label">Filtros activos:</span>

            {chips.map((chip) => (
                <FilterChip
                    key={chip.field}
                    label={chip.label}
                    value={chip.value}
                    onRemove={() => onRemove(chip.field)}
                />
            ))}
        </div>
    );
}