import { useEffect, useRef, useState } from 'react';
import { Ellipsis } from 'lucide-react';
import './ActionMenu.css';

export function ActionMenu({ items, label = 'Más opciones' }) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        function handleClickOutside(event) {
            if (!menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    function handleItemClick(item) {
        setIsOpen(false);
        item.onClick();
    }

    return (
        <div className="action-menu" ref={menuRef}>
            <button
                type="button"
                className="action-menu__trigger"
                aria-label={label}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
            >
                <Ellipsis size={18} aria-hidden="true" />
            </button>

            {isOpen && (
                <div className="action-menu__list" role="menu" aria-label={label}>
                    {items.map((item) => {
                        const Icon = item.icon;
                        const classNames = [
                            'action-menu__item',
                            item.variant === 'danger' ? 'action-menu__item--danger' : '',
                        ].filter(Boolean).join(' ');

                        return (
                            <button
                                key={item.label}
                                type="button"
                                role="menuitem"
                                className={classNames}
                                onClick={() => handleItemClick(item)}
                            >
                                {Icon && <Icon size={18} aria-hidden="true" />}
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}