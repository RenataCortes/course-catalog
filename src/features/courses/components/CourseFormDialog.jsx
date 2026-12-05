import { useState } from 'react';
import { TextBox, TextArea } from '@progress/kendo-react-inputs';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { DatePicker } from '@progress/kendo-react-dateinputs';
import { Save, X } from 'lucide-react';
import { Modal } from '../../../shared/components/Modal';
import { AppButton } from '../../../shared/components/AppButton';
import { FormField } from '../../../shared/components/FormField';
import { COURSE_LEVELS } from '../utils/courseLevels';
import { isoToDate, dateToIso } from '../../../shared/utils/formatDate';
import {
    EMPTY_COURSE_FORM,
    TITLE_MAX_LENGTH,
    TEACHER_MAX_LENGTH,
    validateCourse,
    hasErrors,
} from '../utils/courseValidation';
import './CourseFormDialog.css';

const NO_LEVEL = 'Selecciona un nivel';

export function CourseFormDialog({ course, onSave, onCancel }) {
    const isEditing = Boolean(course);

    // Valores vacíos del formulario
    const [values, setValues] = useState({ ...EMPTY_COURSE_FORM, ...course });
    const [showErrors, setShowErrors] = useState(false);

    const errors = validateCourse(values);
    const visibleErrors = showErrors ? errors : {};

    function updateField(field, value) {
        setValues({ ...values, [field]: value });
    }

    function handleSave() {
        if (hasErrors(errors)) {
            setShowErrors(true);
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
        <Modal
            title={isEditing ? 'Editar curso' : 'Nuevo curso'}
            onClose={onCancel}
            width={580}
            footer={
                <>
                    <AppButton variant="primary" icon={Save} onClick={handleSave}>
                        Guardar curso
                    </AppButton>
                    <AppButton variant="danger" icon={X} onClick={onCancel}>
                        Cancelar
                    </AppButton>
                </>
            }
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
                        resizable="none"
                        placeholder="Describe de qué trata el curso, qué aprenderán y cómo se imparte..."
                        onChange={(event) => updateField('description', event.value)}
                    />
                </FormField>

                <div className="course-form__row">
                    <FormField label="Nivel" htmlFor="course-level" error={visibleErrors.level}>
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
        </Modal>
    );
}