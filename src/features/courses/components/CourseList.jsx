import { CourseCard } from './CourseCard';
import './CourseList.css';

export function CourseList({ courses, onView, onEdit, onDelete }) {
    return (
        <div className="course-list">
            {courses.map((course) => (
                <CourseCard
                    key={course.id}
                    course={course}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}