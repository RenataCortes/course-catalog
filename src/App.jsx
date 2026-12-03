import { Button } from '@progress/kendo-react-buttons';
import { Plus } from 'lucide-react';

import { useCourses } from './hooks/useCourses';
import { Header } from './components/layout/Header';
import { CourseList } from './components/courses/CourseList';

export default function App() {
  const { courses, isLoading } = useCourses();

  function handleCreate() {
    console.log('Crear curso');
  }

  function handleEdit(course) {
    console.log('Editar:', course);
  }

  function handleDelete(course) {
    console.log('Eliminar:', course);
  }

  if (isLoading) {
    return <p>Cargando cursos...</p>;
  }

  return (
    <>
      <Header
        actions={
          <Button themeColor="primary" size="large" onClick={handleCreate}>
            <Plus size={18} aria-hidden="true" />
            Crear curso
          </Button>
        }
      />

      <main className="container" style={{ paddingTop: 32 }}>
        <h1>Cursos</h1>

        <CourseList
          courses={courses}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </>
  );
}