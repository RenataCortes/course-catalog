import { useState } from 'react';
import { Plus, SearchX, BookOpen, BrushCleaning } from 'lucide-react';
import { useCourses } from './features/courses/hooks/useCourses';
import { AppButton } from './shared/components/AppButton';
import { SearchBox } from './shared/components/SearchBox';
import { MainLayout } from './shared/layout/MainLayout';
import { PageHeader } from './shared/components/PageHeader';
import { EmptyState } from './shared/components/EmptyState';
import { ConfirmDialog } from './shared/components/ConfirmDialog';
import { notify } from './shared/utils/notify';
import { CourseFilters } from './features/courses/components/CourseFilters';
import { ActiveFilters } from './features/courses/components/ActiveFilters';
import { CourseList } from './features/courses/components/CourseList';
import { CourseListSkeleton } from './features/courses/components/CourseListSkeleton';
import { CourseFormDialog } from './features/courses/components/CourseFormDialog';
import { CourseDetailDialog } from './features/courses/components/CourseDetailDialog';
import {
  EMPTY_FILTERS,
  filterCourses,
  hasActiveFilters,
  countActiveFilters,
} from './features/courses/utils/courseFilters';

export default function App() {
  const { courses, isLoading, addCourse, updateCourse, deleteCourse } = useCourses();

  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [viewingCourse, setViewingCourse] = useState(null);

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
  function handleSearch(title) {
    setFilters({ ...filters, title });
  }

  function handleApplyFilters(panelFilters) {
    setFilters({ ...filters, ...panelFilters });
  }

  function handleRemoveFilter(field) {
    setFilters({ ...filters, [field]: '' });
  }

  function handleClearFilters() {
    setFilters(EMPTY_FILTERS);
  }

  // Detalle del curso (Ver más)
  function handleView(course) {
    setViewingCourse(course);
  }

  function handleCloseView() {
    setViewingCourse(null);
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
      notify.info('Cambios guardados');
    } else {
      addCourse(values);
      notify.success('Curso creado correctamente');
    }

    handleCloseForm();
  }

  // Eliminar curso
  function handleDelete(course) {
    setCourseToDelete(course);
  }

  function handleCancelDelete() {
    setCourseToDelete(null);
  }

  function handleConfirmDelete() {
    deleteCourse(courseToDelete.id);
    notify.danger(`Se eliminó "${courseToDelete.title}"`);
    setCourseToDelete(null);
  }

  // Muestra el contenido principal según el estado de la aplicación
  function renderContent() {
    if (isLoading) {
      return <CourseListSkeleton />;
    }

    if (courses.length === 0) {
      return (
        <EmptyState
          icon={BookOpen}
          title="Aún no hay cursos"
          description="Crea tu primer curso para empezar a armar el catálogo."
          action={
            <AppButton variant="primary" icon={Plus} onClick={handleCreate}>
              Crear curso
            </AppButton>
          }
        />
      );
    }

    if (filteredCourses.length === 0) {
      return (
        <EmptyState
          icon={SearchX}
          title="No se encontraron cursos"
          description="Prueba con otros filtros o límpialos para ver todo el catálogo."
          action={
            <AppButton variant="primary" icon={BrushCleaning} onClick={handleClearFilters}>
              Limpiar filtros
            </AppButton>
          }
        />
      );
    }

    return (
      <CourseList
        courses={filteredCourses}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    );
  }

  return (
    <MainLayout
      headerCenter={
        <SearchBox
          value={filters.title}
          onChange={handleSearch}
          placeholder="Buscar cursos por título..."
          label="Buscar cursos por título"
        />
      }
    >
      <PageHeader
        title="Cursos"
        subtitle={getSubtitle()}
        actions={
          <>
            <CourseFilters
              filters={filters}
              activeCount={countActiveFilters(filters)}
              onApply={handleApplyFilters}
            />
            <AppButton variant="primary" icon={Plus} onClick={handleCreate}>
              Crear curso
            </AppButton>
          </>
        }
      />

      <ActiveFilters filters={filters} onRemove={handleRemoveFilter} />

      {renderContent()}

      {viewingCourse && (
        <CourseDetailDialog course={viewingCourse} onClose={handleCloseView} />
      )}

      {isFormOpen && (
        <CourseFormDialog
          course={editingCourse}
          onSave={handleSaveCourse}
          onCancel={handleCloseForm}
        />
      )}

      {courseToDelete && (
        <ConfirmDialog
          title="¿Eliminar este curso?"
          message={
            <p>
              Vas a eliminar <strong>"{courseToDelete.title}"</strong>. Esta acción no se puede
              deshacer.
            </p>
          }
          confirmText="Eliminar"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </MainLayout>
  );
}