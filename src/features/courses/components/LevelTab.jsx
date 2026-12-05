import './LevelTab.css';

// Clases CSS para los diferentes niveles de cursos
const LEVEL_CLASS_NAMES = {
    Principiante: 'level-tab--beginner',
    Intermedio: 'level-tab--intermediate',
    Avanzado: 'level-tab--advanced',
};

export function LevelTab({ level, className = '' }) {
    const levelClassName = LEVEL_CLASS_NAMES[level] ?? 'level-tab--none';
    const text = level || 'Sin nivel';
    const classNames = ['level-tab', levelClassName, className].filter(Boolean).join(' ');

    return <span className={classNames}>{text}</span>;
}