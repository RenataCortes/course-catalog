import { useEffect, useState } from "react";
import { CoursesContext } from "./CoursesContext";
import { loadCourses, saveCourses } from "../utils/storage";

// Ruta del archivo JSON que contiene los cursos iniciales
const INITIAL_COURSES = '/courses.json';

// Manejo de los estados de los cursos
export function CoursesProvider({ children }) {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Carga los cursos iniciales
    useEffect(() => {
        let ignore = false;

        async function loadInitialCourses() {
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
            id: Date.now(),
        }

        setCourses((currentCourse) => [...currentCourse, courseWithId]);
    }

    function updateCourse(id, updateData) {
        setCourses((currentCourses) =>
            currentCourses.map((course) =>
                course.id === id ? { ...course, ...updateData, id } : course
            ),
        )
    }

    function deleteCourse(id) {
        setCourses((currentCourses) =>
            currentCourses.filter((course) => course.id !== id),
        );
    }

    // Contexto que se comparte con los componentes de la aplicación
    const value = { courses, isLoading, addCourse, updateCourse, deleteCourse };

    return <CoursesContext value={value}>
        {children}
    </CoursesContext>
}