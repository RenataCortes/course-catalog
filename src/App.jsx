import { useState } from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { Plus, SearchX, BookOpen, X } from 'lucide-react';
import { useCourses } from './features/courses/hooks/useCourses';
import { MainLayout } from './shared/layout/MainLayout';
import { PageHeader } from './shared/components/PageHeader';
import { EmptyState } from './shared/components/EmptyState';
import { ConfirmDialog } from './shared/components/ConfirmDialog';
import { CourseFilters } from './features/courses/components/CourseFilters';
import { CourseList } from './features/courses/components/CourseList';
import { CourseFormDialog } from './features/courses/components/CourseFormDialog';
import { EMPTY_FILTERS, filterCourses, hasActiveFilters } from './features/courses/utils/courseFilters';

export default function App() {
  const { courses, isLoading, addCourse, updateCourse, deleteCourse } = useCourses();

  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);

  // Valores filtrados y si hay filtros activos
  const filteredCourses = filterCourses(courses, filters);
  const isFiltering = hasActiveFilters(filters);

  function getSubtitle() {
    if (isLoading) {
      return 'Cargando...';
    }

    if (isFiltering) {
      return `Mostrando ${filteredCourses.length} de ${courses.length} cursos`;
    }

    return courses.length === 1 ? '1 curso disponible' : `${courses.length} cursos disponibles`;
  }

  // Filtros
  function handleClearFilters() {
    setFilters(EMPTY_FILTERS);
  }

  // Formulario de curso
  function handleCreate() {
    setEditingCourse(null);
    setIsFormOpen(true);
  }

  function handleEdit(course) {
    setEditingCourse(course);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setIsFormOpen(false);
    setEditingCourse(null);
  }

  function handleSaveCourse(values) {
    if (editingCourse) {
      updateCourse(editingCourse.id, values);
    } else {
      addCourse(values);
    }

    handleCloseForm();
  }

  function handleDelete(course) {
    setCourseToDelete(course);
  }

  function handleCancelDelete() {
    setCourseToDelete(null);
  }

  function handleConfirmDelete() {
    deleteCourse(courseToDelete.id);
    setCourseToDelete(null);
  }

  // Muestra el contenido principal según el estado de la aplicación
  function renderContent() {
    if (isLoading) {
      return <p>Cargando cursos...</p>;
    }

    if (courses.length === 0) {
      return (
        <EmptyState
          icon={BookOpen}
          title="Aún no hay cursos"
          description="Crea tu primer curso para empezar a armar el catálogo."
          action={
            <Button themeColor="primary" onClick={handleCreate}>
              <Plus size={16} aria-hidden="true" />
              Crear curso
            </Button>
          }
        />
      );
    }

    if (filteredCourses.length === 0) {
      return (
        <EmptyState
          icon={SearchX}
          title="No se encontraron cursos"
          description="Prueba con otros filtros o límpialos para ver todos los cursos."
          action={
            <Button onClick={handleClearFilters}>
              <X size={16} aria-hidden="true" />
              Limpiar filtros
            </Button>
          }
        />
      );
    }

    return (
      <CourseList
        courses={filteredCourses}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    );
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
      <PageHeader title="Cursos" subtitle={getSubtitle()} />

      <CourseFilters
        filters={filters}
        onChange={setFilters}
        onClear={handleClearFilters}
        hasFilters={isFiltering}
      />

      {renderContent()}

      {isFormOpen && (
        <CourseFormDialog
          course={editingCourse}
          onSave={handleSaveCourse}
          onCancel={handleCloseForm}
        />
      )}

      {courseToDelete && (
        <ConfirmDialog
          title="Eliminar curso"
          message={
            <>
              <p>
                ¿Seguro que quieres eliminar el curso{' '}
                <strong>"{courseToDelete.title}"</strong>?
              </p>
              <p>Esta acción no se puede deshacer.</p>
            </>
          }
          confirmText="Eliminar"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </MainLayout>
  );
}