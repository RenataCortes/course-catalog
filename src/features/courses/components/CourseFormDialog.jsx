import { useState } from 'react';
import { Dialog, DialogActionsBar } from '@progress/kendo-react-dialogs';
import { TextBox, TextArea } from '@progress/kendo-react-inputs';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { DatePicker } from '@progress/kendo-react-dateinputs';
import { Button } from '@progress/kendo-react-buttons';
import { Save, X } from 'lucide-react';
import { FormField } from '../../../shared/components/FormField';
import { COURSE_LEVELS } from '../utils/courseLevels';
import { isoToDate, dateToIso } from '../../../shared/utils/formatDate';
import { EMPTY_COURSE_FORM,
    TITLE_MAX_LENGTH,
    TEACHER_MAX_LENGTH,
    validateCourse,
    hasErrors }
    from '../utils/courseValidation';
import './CourseFormDialog.css';

const NO_LEVEL = 'Sin nivel';

export function CourseFormDialog({ course, onSave, onCancel }) {
    const isEditing = Boolean(course);

    // Valores vacíos del formulario
    const [values, setValues] = useState({ ...EMPTY_COURSE_FORM, ...course });
    const [showErrors, setShowErrors] = useState(false);

    const errors = validateCourse(values);
    const visibleErrors = showErrors ? errors : {};

    // Cambia un solo campo y conserva los demás
    function updateField(field, value) {
        setValues({ ...values, [field]: value });
    }

    function handleSave() {
        if (hasErrors(errors)) {
            setShowErrors(true); // muestra los errores y NO guarda
            return;
        }

        onSave({
            ...values,
            title: values.title.trim(),
            teacher: values.teacher.trim(),
            description: values.description.trim(),
        });
    }

    return (
        <Dialog
            title={isEditing ? 'Editar curso' : 'Nuevo curso'}
            onClose={onCancel}
            width="min(560px, calc(100vw - 32px))"
        >
            <div className="course-form">
                <FormField
                    label="Título"
                    htmlFor="course-title"
                    required
                    hint={`${values.title.length}/${TITLE_MAX_LENGTH}`}
                    error={visibleErrors.title}
                >
                    <TextBox
                        id="course-title"
                        value={values.title}
                        maxLength={TITLE_MAX_LENGTH}
                        placeholder="Ej. Introducción a React"
                        valid={!visibleErrors.title}
                        onChange={(event) => updateField('title', event.value)}
                    />
                </FormField>

                <FormField
                    label="Instructor"
                    htmlFor="course-teacher"
                    required
                    hint={`${values.teacher.length}/${TEACHER_MAX_LENGTH}`}
                    error={visibleErrors.teacher}
                >
                    <TextBox
                        id="course-teacher"
                        value={values.teacher}
                        maxLength={TEACHER_MAX_LENGTH}
                        placeholder="Ej. Ana Pérez"
                        valid={!visibleErrors.teacher}
                        onChange={(event) => updateField('teacher', event.value)}
                    />
                </FormField>

                <FormField label="Descripción" htmlFor="course-description">
                    <TextArea
                        id="course-description"
                        value={values.description}
                        rows={4}
                        placeholder="¿De qué trata el curso?"
                        onChange={(event) => updateField('description', event.value)}
                    />
                </FormField>

                <div className="course-form__row">
                    <FormField
                        label="Nivel"
                        htmlFor="course-level"
                        error={visibleErrors.level}
                    >
                        <DropDownList
                            id="course-level"
                            data={COURSE_LEVELS}
                            defaultItem={NO_LEVEL}
                            value={values.level || NO_LEVEL}
                            valid={!visibleErrors.level}
                            onChange={(event) =>
                                updateField('level', event.value === NO_LEVEL ? '' : event.value)
                            }
                        />
                    </FormField>

                    <FormField
                        label="Fecha de inicio"
                        htmlFor="course-start-date"
                        required
                        error={visibleErrors.start_date}
                    >
                        <DatePicker
                            id="course-start-date"
                            value={isoToDate(values.start_date)}
                            format="dd/MM/yyyy"
                            formatPlaceholder={{ day: 'dd', month: 'mm', year: 'aaaa' }}
                            valid={!visibleErrors.start_date}
                            onChange={(event) => updateField('start_date', dateToIso(event.value))}
                        />
                    </FormField>
                </div>
            </div>

            <DialogActionsBar layout="end">
                <Button themeColor="error" onClick={onCancel}>
                    <X size={16} aria-hidden="true" />
                    Cancelar
                </Button>

                <Button themeColor="primary" onClick={handleSave}>
                    <Save size={16} aria-hidden="true" />
                    Guardar
                </Button>
            </DialogActionsBar>
        </Dialog>
    );
}