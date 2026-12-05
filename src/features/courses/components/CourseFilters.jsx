import { useRef, useState } from 'react';
import { DatePicker } from '@progress/kendo-react-dateinputs';
import { SlidersHorizontal, Search } from 'lucide-react';
import { AppButton } from '../../../shared/components/AppButton';
import { useDismiss } from '../../../shared/hooks/useDismiss';
import { isoToDate, dateToIso } from '../../../shared/utils/formatDate';
import { COURSE_LEVELS } from '../utils/courseLevels';
import './CourseFilters.css';

// '' significa "Todos"
const LEVEL_OPTIONS = [{ value: '', label: 'Todos' }].concat(
    COURSE_LEVELS.map((level) => ({ value: level, label: level }))
);

export function CourseFilters({ filters, activeCount, onApply }) {
    const [isOpen, setIsOpen] = useState(false);
    const [draft, setDraft] = useState({ level: '', startDate: '' });
    const [panelElement, setPanelElement] = useState(null);
    const containerRef = useRef(null);

    useDismiss(containerRef, isOpen, () => setIsOpen(false));

    function handleToggle() {
        if (!isOpen) {
            setDraft({ level: filters.level, startDate: filters.startDate });
        }
        setIsOpen(!isOpen);
    }

    function handleApply() {
        onApply(draft);
        setIsOpen(false);
    }

    return (
        <div className="course-filters" ref={containerRef}>
            <AppButton
                icon={SlidersHorizontal}
                className={isOpen ? 'course-filters__trigger--open' : ''}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                onClick={handleToggle}
            >
                Filtros
                {activeCount > 0 && <span className="course-filters__count">{activeCount}</span>}
            </AppButton>

            {isOpen && (
                <section
                    ref={setPanelElement}
                    className="course-filters__panel"
                    aria-label="Panel de filtros"
                >
                    <h2 className="course-filters__title">Filtrar cursos</h2>

                    <div className="course-filters__group">
                        <span className="course-filters__label" id="filter-level-label">
                            Nivel
                        </span>

                        <div
                            className="course-filters__options"
                            role="radiogroup"
                            aria-labelledby="filter-level-label"
                        >
                            {LEVEL_OPTIONS.map((option) => (
                                <button
                                    key={option.label}
                                    type="button"
                                    role="radio"
                                    aria-checked={draft.level === option.value}
                                    className="course-filters__option"
                                    onClick={() => setDraft({ ...draft, level: option.value })}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="course-filters__group">
                        <label className="course-filters__label" htmlFor="filter-start-date">
                            Fecha de inicio
                        </label>

                        <DatePicker
                            id="filter-start-date"
                            value={isoToDate(draft.startDate)}
                            format="dd/MM/yyyy"
                            formatPlaceholder={{ day: 'dd', month: 'mm', year: 'aaaa' }}
                            popupSettings={{ appendTo: panelElement }}
                            onChange={(event) =>
                                setDraft({ ...draft, startDate: dateToIso(event.value) })
                            }
                        />
                    </div>

                    <AppButton variant="primary" icon={Search} fullWidth onClick={handleApply}>
                        Ver resultados
                    </AppButton>
                </section>
            )}
        </div>
    );
}