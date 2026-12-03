import '../../styles/LevelBadge.css';

// Clases CSS para los diferentes niveles de cursos
const LEVEL_CLASS_NAMES = {
    Principiante: 'level-badge--beginner',
    Intermedio: 'level-badge--intermediate',
    Avanzado: 'level-badge--advanced',
};

// En caso de que no tenga un nivel definido, se asigna 'Sin nivel'
export function LevelBadge({ level }) {
    const levelClassName = LEVEL_CLASS_NAMES[level] ?? 'level-badge--none';
    const text = level || 'Sin nivel';

    return <span className={`level-badge ${levelClassName}`}>{text}</span>;
}