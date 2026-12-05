import { Trash2, X } from 'lucide-react';
import { Modal } from './Modal';
import { AppButton } from './AppButton';
import './ConfirmDialog.css';

export function ConfirmDialog({ title, message, confirmText = 'Confirmar', onConfirm, onCancel }) {
    return (
        <Modal
            onClose={onCancel}
            width={440}
            footer={
                <>
                    <AppButton variant="danger-solid" icon={Trash2} onClick={onConfirm}>
                        {confirmText}
                    </AppButton>
                    <AppButton variant="secondary" icon={X} onClick={onCancel}>
                        Cancelar
                    </AppButton>
                </>
            }
        >
            <div className="confirm-dialog">
                <span className="confirm-dialog__icon">
                    <Trash2 size={26} aria-hidden="true" />
                </span>
                <h2 className="confirm-dialog__title">{title}</h2>
                <div className="confirm-dialog__message">{message}</div>
            </div>
        </Modal>
    );
}