import { TextBox, InputPrefix } from '@progress/kendo-react-inputs';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { DatePicker } from '@progress/kendo-react-dateinputs';
import { Button } from '@progress/kendo-react-buttons';
import { Search, X } from 'lucide-react';
import { COURSE_LEVELS } from '../../utils/courseLevels';
import { isoToDate, dateToIso } from '../../utils/formatDate';
import '../../styles/CourseFilters.css';

// Opción de la lista para "no filtrar por nivel"
const ALL_LEVELS = 'Todos los niveles';

export function CourseFilters({ filters, onChange, onClear, hasFilters }) {
    // Cambia un solo filtro y conserva los demás
    function updateFilter(field, value) {
        onChange({ ...filters, [field]: value });
    }

    return (
        <div className="course-filters">
            <TextBox
                className="course-filters__search"
                value={filters.title}
                placeholder="Buscar por título..."
                aria-label="Buscar por título"
                onChange={(event) => updateFilter('title', event.value)}
                prefix={() => (
                    <InputPrefix>
                        <Search size={16} aria-hidden="true" />
                    </InputPrefix>
                )}
            />

            <DropDownList
                className="course-filters__level"
                data={COURSE_LEVELS}
                defaultItem={ALL_LEVELS}
                value={filters.level || ALL_LEVELS}
                ariaLabel="Filtrar por nivel"
                onChange={(event) =>
                    updateFilter('level', event.value === ALL_LEVELS ? '' : event.value)
                }
            />

            <DatePicker
                className="course-filters__date"
                value={isoToDate(filters.startDate)}
                format="dd/MM/yyyy"
                formatPlaceholder={{ day: 'dd', month: 'mm', year: 'aaaa' }}
                ariaLabel="Filtrar por fecha de inicio"
                onChange={(event) => updateFilter('startDate', dateToIso(event.value))}
            />

            <Button fillMode="flat" onClick={onClear} disabled={!hasFilters}>
                <X size={16} aria-hidden="true" />
                Limpiar
            </Button>
        </div>
    );
}