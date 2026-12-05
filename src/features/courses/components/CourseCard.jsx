import { Card, CardHeader, CardBody } from '@progress/kendo-react-layout';
import { GraduationCap, FileText, CalendarDays, Eye, Pencil, Trash2 } from 'lucide-react';
import { ActionMenu } from '../../../shared/components/ActionMenu';
import { LevelBadge } from './LevelBadge';
import { InfoItem } from '../../../shared/components/InfoItem';
import { formatIsoDate } from '../../../shared/utils/formatDate';
import './CourseCard.css';

export function CourseCard({ course, onView, onEdit, onDelete }) {
    return (
        <Card className="course-card">
            <CardHeader className="course-card__header">
                <LevelBadge level={course.level} />
                <h3 className="course-card__title">{course.title}</h3>

                <div className="course-card__menu">
                    <ActionMenu
                        label={`Opciones de ${course.title}`}
                        items={[
                            { label: 'Ver más', icon: Eye, onClick: () => onView(course) },
                            { label: 'Editar', icon: Pencil, onClick: () => onEdit(course) },
                            {
                                label: 'Eliminar',
                                icon: Trash2,
                                variant: 'danger',
                                onClick: () => onDelete(course),
                            },
                        ]}
                    />
                </div>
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
        </Card>
    );
}