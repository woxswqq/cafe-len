import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface SideSheetProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}

export function SideSheet({
  open,
  title,
  subtitle,
  onClose,
  children,
}: SideSheetProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="side-sheet-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Закрыть панель"
        onClick={onClose}
        className="fixed inset-0 bg-[#0b0908]/75 backdrop-blur-xs cursor-pointer"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-xl h-full bg-[#161310] border-l border-[#f3ede4]/12 flex flex-col shadow-2xl fade-reveal">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#f3ede4]/10 shrink-0">
          <div className="min-w-0">
            <h2
              id="side-sheet-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[#f3ede4] leading-tight"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-sm text-[#aba194]">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-[#aba194] hover:text-[#f3ede4] hover:bg-[#f3ede4]/10 shrink-0 btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
