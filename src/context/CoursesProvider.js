import { useEffect, useState } from "react";
import { CoursesContext } from "./CoursesContext";
import { loadCourses, saveCourse } from "../utils/storage";

const INITIAL_COURSES = '/courses.json';

export function CoursesProvider({ children }) {
    const [courses, setCourses] = useState([]);
    const [loading, setIsLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        async function loadInitialCourses() {
            const savedCourses = loadCourses();

            if (savedCourses !== null) {
                setCourses(savedCourses);
                setIsLoading(false);
                return;
            }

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

    useEffect(() => {
        if (isLoading) {
            return;
        }

        saveCourses(courses);
    }, [courses, isLoading]);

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

    const value = { courses, isLoading, addCourse, updateCourse, deleteCourse };

    return <CoursesContext value={value}>
        {children}
    </CoursesContext>
}