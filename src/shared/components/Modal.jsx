import { Dialog, DialogActionsBar } from '@progress/kendo-react-dialogs';
import './Modal.css';

export function Modal({ title, onClose, width = 560, footer, children }) {
    return (
        <Dialog title={title} onClose={onClose} width={width} className="app-modal">
            {children}

            {footer && <DialogActionsBar layout="stretched">{footer}</DialogActionsBar>}
        </Dialog>
    );
}