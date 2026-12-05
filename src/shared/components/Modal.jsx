import { Dialog, DialogActionsBar } from '@progress/kendo-react-dialogs';
import './Modal.css';

export function Modal({ title, onClose, width = 560, className = '', footer, children }) {
  const classNames = ['app-modal', className].filter(Boolean).join(' ');

  return (
    <Dialog title={title} onClose={onClose} width={width} className={classNames}>
      {children}

      {footer && <DialogActionsBar layout="stretched">{footer}</DialogActionsBar>}
    </Dialog>
  );
}