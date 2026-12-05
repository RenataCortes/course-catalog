import { CourseCardSkeleton } from './CourseCardSkeleton';
import './CourseList.css';

export function CourseListSkeleton({ count = 6 }) {
    return (
        <div className="course-list" role="status" aria-label="Cargando cursos">
            {Array.from({ length: count }, (_, index) => (
                <CourseCardSkeleton key={index} />
            ))}
        </div>
    );
}