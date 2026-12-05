import { TextBox, InputPrefix, InputSuffix } from '@progress/kendo-react-inputs';
import { Search, X } from 'lucide-react';
import './SearchBox.css';

export function SearchBox({ value, onChange, placeholder = 'Buscar...', label = 'Buscar', className = '' }) {
    const classNames = ['search-box', className].filter(Boolean).join(' ');

    return (
        <TextBox
            className={classNames}
            value={value}
            placeholder={placeholder}
            aria-label={label}
            onChange={(event) => onChange(event.value)}
            prefix={() => (
                <InputPrefix>
                    <Search size={16} aria-hidden="true" />
                </InputPrefix>
            )}
            suffix={() =>
                value && (
                    <InputSuffix>
                        <button
                            type="button"
                            className="search-box__clear"
                            aria-label="Borrar búsqueda"
                            onClick={() => onChange('')}
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    </InputSuffix>
                )
            }
        />
    );
}