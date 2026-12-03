import { CourseCard } from './CourseCard';
import '../../styles/CourseList.css';

export function CourseList({ courses, onEdit, onDelete }) {
    return (
        <div className="course-list">
            {courses.map((course) => (
                <CourseCard
                    key={course.id}
                    course={course}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}