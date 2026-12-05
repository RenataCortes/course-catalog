import { COURSE_LEVELS } from './courseLevels';

// Límites de caracteres
export const TITLE_MAX_LENGTH = 50;
export const TEACHER_MAX_LENGTH = 20;

// Valores del formulario vacío
export const EMPTY_COURSE_FORM = {
    title: '',
    description: '',
    teacher: '',
    level: '',
    start_date: '', // formato ISO
};

// Valida un curso y devuelve un objeto con los errores encontrados.
export function validateCourse(course) {
    const errors = {};
    const title = course.title.trim();

    if (title === '') {
        errors.title = 'El título es obligatorio.';
    } else if (title.length > TITLE_MAX_LENGTH) {
        errors.title = `El título debe tener máximo ${TITLE_MAX_LENGTH} caracteres.`;
    }

    const teacher = course.teacher.trim();

    if (teacher === '') {
        errors.teacher = 'El instructor es obligatorio.';
    } else if (teacher.length > TEACHER_MAX_LENGTH) {
        errors.teacher = `El instructor debe tener máximo ${TEACHER_MAX_LENGTH} caracteres.`;
    }

    if (course.level !== '' && !COURSE_LEVELS.includes(course.level)) {
        errors.level = 'Selecciona un nivel válido.';
    }

    if (course.start_date === '') {
        errors.start_date = 'La fecha de inicio es obligatoria.';
    }

    return errors;
}

// Comprueba si hay algún error en el objeto de errores
export function hasErrors(errors) {
    return Object.keys(errors).length > 0;
}