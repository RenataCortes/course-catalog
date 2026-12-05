import { Card, CardBody } from '@progress/kendo-react-layout';
import { CalendarDays, Eye, Pencil, Trash2 } from 'lucide-react';
import { ActionMenu } from '../../../shared/components/ActionMenu';
import { InfoItem } from '../../../shared/components/InfoItem';
import { formatIsoDate } from '../../../shared/utils/formatDate';
import { getInitials } from '../../../shared/utils/getInitials';
import { LevelTab } from './LevelTab';
import './CourseCard.css';

export function CourseCard({ course, onView, onEdit, onDelete }) {
    return (
        <article className="course-card">
            <LevelTab level={course.level} />

            <Card className="course-card__box">
                <CardBody className="course-card__body">
                    <h3 className="course-card__title">{course.title}</h3>

                    <p className="course-card__description">
                        {course.description || 'Sin descripción'}
                    </p>

                    <div className="course-card__meta">
                        <InfoItem
                            label="Instructor"
                            value={course.teacher}
                            initials={getInitials(course.teacher)}
                        />
                        <InfoItem
                            label="Fecha de inicio"
                            value={formatIsoDate(course.start_date)}
                            icon={CalendarDays}
                        />
                    </div>
                </CardBody>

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
            </Card>
        </article>
    );
}