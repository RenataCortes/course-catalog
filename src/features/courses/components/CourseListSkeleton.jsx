import './CourseList.css';
import './CourseListSkeleton.css';

function CourseCardSkeleton() {
    return (
        <div className="course-skeleton" aria-hidden="true">
            <span className="skeleton course-skeleton__tab" />

            <div className="course-skeleton__box">
                <span className="skeleton skeleton--title" />
                <span className="skeleton skeleton--line" />
                <span className="skeleton skeleton--line skeleton--short" />

                <div className="course-skeleton__meta">
                    <span className="skeleton skeleton--chip" />
                    <span className="skeleton skeleton--chip" />
                </div>
            </div>
        </div>
    );
}

export function CourseListSkeleton({ count = 6 }) {
    return (
        <div className="course-list" role="status" aria-label="Cargando cursos">
            {Array.from({ length: count }, (_, index) => (
                <CourseCardSkeleton key={index} />
            ))}
        </div>
    );
}