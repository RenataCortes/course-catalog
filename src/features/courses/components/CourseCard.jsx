import { Card, CardHeader, CardBody, CardActions } from '@progress/kendo-react-layout';
import { Button } from '@progress/kendo-react-buttons';
import { GraduationCap, FileText, CalendarDays, Pencil, Trash2 } from 'lucide-react';
import { LevelBadge } from './LevelBadge';
import { InfoItem } from '../../../shared/components/InfoItem';
import { formatIsoDate } from '../../../shared/utils/formatDate';
import './CourseCard.css';

// Componente que representa una tarjeta de curso
export function CourseCard({ course, onEdit, onDelete }) {
    return (
        <Card className="course-card">
            <CardHeader className="course-card__header">
                <LevelBadge level={course.level} />
                <h3 className="course-card__title">{course.title}</h3>
            </CardHeader>

            <CardBody className="course-card__body">
                <InfoItem icon={GraduationCap} label="Instructor" value={course.teacher} />
                <InfoItem
                    icon={FileText}
                    label="Descripción"
                    value={course.description || 'Sin descripción'}
                />
                <InfoItem
                    icon={CalendarDays}
                    label="Fecha de inicio"
                    value={formatIsoDate(course.start_date)}
                />
            </CardBody>

            <CardActions className="course-card__actions">
                <Button themeColor="primary" onClick={() => onEdit(course)}>
                    <Pencil size={16} aria-hidden="true" />
                    Editar
                </Button>

                <Button themeColor="error" onClick={() => onDelete(course)}>
                    <Trash2 size={16} aria-hidden="true" />
                    Eliminar
                </Button>
            </CardActions>
        </Card>
    );
}