import { useEffect, useState } from 'react';
import { CoursesContext } from './CoursesContext';
import { loadCourses, saveCourses } from '../utils/storage';

const INITIAL_COURSES = '/courses.json';

// Tiempo de la "carga fingida" para que se vea el esqueleto
const LOADING_DELAY_MS = 800;

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export function CoursesProvider({ children }) {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        async function loadInitialCourses() {
            // Simula que los datos vienen de un servidor
            await wait(LOADING_DELAY_MS);

            if (ignore) {
                return;
            }

            // En caso de que ya existan cursos guardados, tienen prioridad sobre los cursos iniciales
            const savedCourses = loadCourses();

            if (savedCourses !== null) {
                setCourses(savedCourses);
                setIsLoading(false);
                return;
            }

            // En caso de no haber cursos guardados, se cargan los cursos desde el JSON
            try {
                const response = await fetch(INITIAL_COURSES);

                if (!response.ok) {
                    throw new Error(`Error ${response.status} al cargar ${INITIAL_COURSES}`);
                }

                const initialCourses = await response.json();

                if (!ignore) {
                    setCourses(initialCourses);
                }
            } catch (error) {
                console.error('No se pudieron cargar los cursos iniciales', error);
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadInitialCourses();

        return () => {
            ignore = true;
        };
    }, []);

    // Guarda los cursos en el localStorage cada vez que cambian
    useEffect(() => {
        if (isLoading) {
            return;
        }

        saveCourses(courses);
    }, [courses, isLoading]);

    // Funciones para agregar, actualizar y eliminar cursos
    function addCourse(newCourse) {
        const courseWithId = {
            ...newCourse,
            id: crypto.randomUUID(),
        };

        setCourses((currentCourses) => [courseWithId, ...currentCourses]);
    }

    function updateCourse(id, updateData) {
        setCourses((currentCourses) =>
            currentCourses.map((course) =>
                course.id === id ? { ...course, ...updateData, id } : course
            )
        );
    }

    function deleteCourse(id) {
        setCourses((currentCourses) =>
            currentCourses.filter((course) => course.id !== id)
        );
    }

    const value = { courses, isLoading, addCourse, updateCourse, deleteCourse };

    return <CoursesContext value={value}>{children}</CoursesContext>;
}