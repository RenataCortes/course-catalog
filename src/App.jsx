import { useCourses } from './hooks/useCourses';
import { formatIsoDate } from './utils/formatDate';

export default function App() {
  const { courses, isLoading } = useCourses();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <main>
      <h1>Lista de cursos</h1>

      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <strong>{course.title}</strong> · {course.teacher} ·{' '}
            {course.level || 'Sin nivel'} · {formatIsoDate(course.start_date)}
          </li>
        ))}
      </ul>
    </main>
  );
}
