import './CourseCardSkeleton.css';

export function CourseCardSkeleton() {
    return (
        <div className="course-skeleton" aria-hidden="true">
            <span className="course-skeleton__tab skeleton" />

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