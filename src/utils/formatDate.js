// Funciones de conversión de fechas (DD/MM/YYYY)

// Convierte una fecha en formato ISO (YYYY-MM-DD) a un objeto Date
export function isoToDate(isoString) {
    if (!isoString) {
        return null;
    }

    const [year, month, day] = isoString.split('-').map(Number);

    return new Date(year, month - 1, day);
}

// Convierte un objeto Date a una cadena en formato ISO (YYYY-MM-DD)
export function dateToIso(date) {
    if (!date) {
        return '';
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export function formatIsoDate(isoString) {
    if (!isoString) {
        return '';
    }

    const [year, month, day] = isoString.split('-');
    
    return `${day}/${month}/${year}`;
}