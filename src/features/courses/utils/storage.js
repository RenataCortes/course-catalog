// Funciones para el manejo de almacenamiento local (localStorage)

// Llave para almacenar los cursos en localStorage
const STORAGE_KEY = 'courses';

// Lee los cursos guardados en localStorage y devuelve la lista
export function loadCourses() {
    const savedCourses = localStorage.getItem(STORAGE_KEY);

    if (savedCourses === null) {
        return null;
    }

    try {
        return JSON.parse(savedCourses);
    } catch (error) {
        console.warn('No se pudieron leer los cursos guardados', error);
        return null;
    }
}

// Almacena la lista de cursos en el localStorage
export function saveCourses(courses) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}