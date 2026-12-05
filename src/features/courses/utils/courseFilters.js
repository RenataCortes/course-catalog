export const EMPTY_FILTERS = {
    title: '',
    level: '',
    startDate: '', // Formato ISO
};

// Convierte un texto a minúsculas y le quita los acentos
function normalizeText(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

// Filtra los cursos según los filtros proporcionados
export function filterCourses(courses, filters) {
    const searchText = normalizeText(filters.title.trim());

    return courses.filter((course) => {
        const matchesTitle =
            searchText === '' || normalizeText(course.title).includes(searchText);

        const matchesLevel = filters.level === '' || course.level === filters.level;

        const matchesDate =
            filters.startDate === '' || course.start_date === filters.startDate;

        return matchesTitle && matchesLevel && matchesDate;
    });
}

// Cuenta cuántos filtros están activos
export function countActiveFilters(filters) {
    return [filters.title.trim(), filters.level, filters.startDate].filter(Boolean).length;
}

// Comprueba si hay algún filtro activo
export function hasActiveFilters(filters) {
    return countActiveFilters(filters) > 0;
}