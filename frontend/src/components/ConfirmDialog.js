import { useEffect, useRef } from 'react';
import Button from './Button';
import '../styles/admin.css';

const FOCUSABLE_SELECTOR = 'button, a[href], [tabindex]:not([tabindex="-1"])';

/* Required before any destructive row action. `aria-modal` is backed by real
   modal behaviour: focus moves into the dialog on open, Tab is trapped
   inside, Escape cancels, and focus returns to the trigger on close. */
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);
  const restoreRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    restoreRef.current = document.activeElement;
    dialogRef.current?.querySelector('button')?.focus();
    return () => {
      restoreRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel?.();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className="tf-dialog-overlay" onClick={onCancel}>
      <div
        className="tf-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tf-dialog-title"
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="tf-dialog__title" id="tf-dialog-title">{title}</h2>
        <p className="tf-dialog__message">{message}</p>
        <div className="tf-dialog__actions">
          <Button variant="ghost-dark" onClick={onCancel}>{cancelLabel}</Button>
          <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
