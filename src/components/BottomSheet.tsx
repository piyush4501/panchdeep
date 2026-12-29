import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { pushBackLayer } from '../lib/backStack';

interface BottomSheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  elevated?: boolean;
}

export function BottomSheet({
  open,
  title,
  onClose,
  children,
  elevated = false,
}: BottomSheetProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Phone Back button closes the sheet; focus moves in and returns afterwards
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const release = pushBackLayer(() => onCloseRef.current());
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      release();
      opener?.focus?.({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, elevated);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey, elevated);
    };
  }, [open, onClose, elevated]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={`fixed inset-0 flex items-end justify-center bg-black/55 backdrop-blur-xs sm:items-center sm:p-4 ${
        elevated ? 'z-[60]' : 'z-50'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          e.stopPropagation();
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="pb-sheet max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-3xl border border-[var(--gold)]/70 bg-[var(--surface)] px-4 shadow-xl outline-none sm:rounded-2xl sm:px-6"
      >
        {/* Stays in view while the sheet scrolls, so Close is always reachable */}
        <div className="sticky top-0 z-20 -mx-4 mb-3 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 sm:-mx-6 sm:px-6">
          <h2 id={titleId} className="text-xl font-bold leading-snug">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={document.documentElement.lang === 'hi' ? 'बंद करें' : 'Close'}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {children}
      </div>
    </div>,
    document.body
  );
}
