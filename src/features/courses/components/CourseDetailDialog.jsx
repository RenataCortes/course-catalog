import { GraduationCap, CalendarDays } from 'lucide-react';
import { Modal } from '../../../shared/components/Modal';
import { formatIsoDate } from '../../../shared/utils/formatDate';
import { LevelTab } from './LevelTab';
import './CourseDetailDialog.css';

export function CourseDetailDialog({ course, onClose }) {
    return (
        <Modal title={course.title} onClose={onClose} width={580}>
            <div className="course-detail">
                <LevelTab level={course.level} className="course-detail__tab"/>

                <p className="course-detail__description">
                    {course.description || 'Este curso aún no tiene descripción.'}
                </p>

                <div className="course-detail__info">
                    <div className="course-detail__box">
                        <span className="course-detail__label">Instructor</span>
                        <span className="course-detail__value">
                            <GraduationCap size={18} aria-hidden="true" />
                            {course.teacher}
                        </span>
                    </div>

                    <div className="course-detail__box">
                        <span className="course-detail__label">Fecha de inicio</span>
                        <span className="course-detail__value">
                            <CalendarDays size={18} aria-hidden="true" />
                            {formatIsoDate(course.start_date)}
                        </span>
                    </div>
                </div>
            </div>
        </Modal>
    );
}