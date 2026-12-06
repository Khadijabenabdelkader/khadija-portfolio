import React, { useCallback, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Accessible modal dialog shared by projects and certifications:
 * focuses the close button, traps Tab inside, closes on Escape or backdrop click,
 * and locks page scroll while open. The opener restores focus in its onClose.
 */
export default function Dialog({ labelledBy, className = '', onClose, children }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const focusables = dialogRef.current.querySelectorAll('a[href], button');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal ${className}`} role="dialog" aria-modal="true" aria-labelledby={labelledBy} ref={dialogRef}>
        <button className="modal-close" onClick={onClose} ref={closeRef} aria-label="Close"><X size={20} /></button>
        {children}
      </div>
    </div>
  );
}

/** Remembers which element opened a dialog and returns focus to it on close. */
export function useDialogTrigger(setOpen) {
  const triggerRef = useRef(null);
  // Stable callbacks: Dialog's effect depends on onClose, so it must not change between renders.
  const open = useCallback((value, trigger) => { triggerRef.current = trigger; setOpen(value); }, [setOpen]);
  const close = useCallback(() => { setOpen(null); requestAnimationFrame(() => triggerRef.current?.focus()); }, [setOpen]);
  return { open, close };
}
