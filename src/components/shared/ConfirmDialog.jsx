import { Dialog, DialogActionsBar } from '@progress/kendo-react-dialogs';
import { Button } from '@progress/kendo-react-buttons';
import { TriangleAlert, Trash2 } from 'lucide-react';
import '../../styles/ConfirmDialog.css';

export function ConfirmDialog({
    title,
    message,
    confirmText = 'Confirmar',
    onConfirm,
    onCancel,
}) {
    return (
        <Dialog title={title} onClose={onCancel} width="min(440px, calc(100vw - 32px))">
            <div className="confirm-dialog">
                <div className="confirm-dialog__icon">
                    <TriangleAlert size={24} aria-hidden="true" />
                </div>

                <div className="confirm-dialog__message">{message}</div>
            </div>

            <DialogActionsBar layout="end">
                <Button onClick={onCancel}>Cancelar</Button>

                <Button themeColor="error" onClick={onConfirm}>
                    <Trash2 size={16} aria-hidden="true" />
                    {confirmText}
                </Button>
            </DialogActionsBar>
        </Dialog>
    );
}