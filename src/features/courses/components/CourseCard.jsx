import { Card, CardBody } from '@progress/kendo-react-layout';
import { CalendarDays, Eye, Pencil, Trash2 } from 'lucide-react';
import { ActionMenu } from '../../../shared/components/ActionMenu';
import { formatIsoDate } from '../../../shared/utils/formatDate';
import { LevelTab } from './LevelTab';
import './CourseCard.css';

// Devuelve las iniciales de un nombre
function getInitials(name = '') {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
}

// Dato de la tarjeta
function InfoItem({ label, value, icon: Icon, initials }) {
    const chipClassNames = ['info-item__chip', initials ? 'info-item__chip--avatar' : '']
        .filter(Boolean)
        .join(' ');

    return (
        <div className="info-item">
            <span className="info-item__label">{label}</span>

            <span className={chipClassNames}>
                {initials && (
                    <span className="info-item__avatar" aria-hidden="true">
                        {initials}
                    </span>
                )}
                {Icon && <Icon className="info-item__icon" size={14} aria-hidden="true" />}
                <span className="info-item__value">{value}</span>
            </span>
        </div>
    );
}

export function CourseCard({ course, onView, onEdit, onDelete }) {
    const menuItems = [
        { label: 'Ver más', icon: Eye, onClick: () => onView(course) },
        { label: 'Editar', icon: Pencil, onClick: () => onEdit(course) },
        { label: 'Eliminar', icon: Trash2, variant: 'danger', onClick: () => onDelete(course) },
    ];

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
                    <ActionMenu label={`Opciones de ${course.title}`} items={menuItems} />
                </div>
            </Card>
        </article>
    );
}