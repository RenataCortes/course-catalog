import { useContext } from 'react';
import { CoursesContext } from '../context/CoursesContext';

// Hook para usar los cursos en los componentes de la aplicación
export function useCourses() {
    const context = useContext(CoursesContext);

    if (context == null) {
        throw new Error('useCourses debe ser usado dentro de un CoursesProvider');
    }

    return context;
}