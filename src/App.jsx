import { Button } from '@progress/kendo-react-buttons';
import { Plus } from 'lucide-react';
import { useCourses } from './hooks/useCourses';
import { MainLayout } from './components/layout/MainLayout';
import { PageHeader } from './components/shared/PageHeader';
import { CourseList } from './components/courses/CourseList';

export default function App() {
  const { courses, isLoading } = useCourses();

  const courseCountText =
    courses.length === 1 ? '1 curso disponible' : `${courses.length} cursos disponibles`;

  function handleCreate() {
    console.log('Crear curso');
  }

  function handleEdit(course) {
    console.log('Editar:', course);
  }

  function handleDelete(course) {
    console.log('Eliminar:', course);
  }

  return (
    <MainLayout
      headerActions={
        <Button themeColor="primary" size="large" onClick={handleCreate}>
          <Plus size={18} aria-hidden="true" />
          Crear curso
        </Button>
      }
    >
      <PageHeader
        title="Cursos"
        subtitle={isLoading ? 'Cargando...' : courseCountText}
      />

      {isLoading ? (
        <p>Cargando cursos...</p>
      ) : (
        <CourseList
          courses={courses}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </MainLayout>
  );
}