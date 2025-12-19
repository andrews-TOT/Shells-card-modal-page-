import React, { useEffect, useRef } from "react";

/*
 * Modal component (shell)
 *
 * Purpose:
 *  - A simple modal/dialog wrapper that provides an overlay, centered panel,
 *    and basic close behaviors (Escape key and click-outside).
 *
 * Important implementation notes & accessibility:
 *  - role="dialog" and aria-modal="true" are applied to the overlay container
 *    to signal assistive technologies that this is a modal.
 *  - This component prevents body scrolling while open by setting
 *    `document.body.style.overflow = 'hidden'`. It restores the previous value
 *    when unmounted.
 *  - It listens for Escape and calls `onClose`.
 *  - It supports closing when clicking on the overlay (click-outside).
 *
 * Accessibility limitations / recommended improvements:
 *  - This component does NOT implement focus trapping or return-focus after close.
 *    For full a11y, integrate a focus-trap (e.g. `focus-trap` or `focus-trap-react`),
 *    or implement manual focus management to ensure keyboard users cannot tab
 *    to elements behind the modal and that focus returns to the triggering
 *    element when the modal closes.
 *
 * API (props):
 *  - isOpen: boolean        -> controls visibility
 *  - onClose: () => void    -> required close callback (Escape/overlay/close btn)
 *  - title?: ReactNode      -> optional header title
 *  - children?: ReactNode   -> modal body content
 *  - size?: 'sm'|'md'|'lg'|'full' -> width/height presets
 *  - className?: string     -> extra classes for the panel
 *  - showClose?: boolean    -> whether to show the X button
 */

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "full";
  className?: string;
  showClose?: boolean;
};

// Map semantic size names to Tailwind utility classes. Consumers can override
// panel sizing with `className` if needed.
const sizeMap: Record<NonNullable<ModalProps["size"]>, string> = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
  full: "w-full h-full",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  className = "",
  showClose = true,
}: ModalProps) {
  // Keep a ref to the overlay so we can detect clicks directly on it (click-outside)
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Close on Escape key
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    // Prevent body scroll while the modal is open. Save previous state to restore later.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // If the user clicks directly on the overlay (not the panel), close the modal.
  const onOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={onOverlayClick}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
    >
      {/* Panel: consumers can pass `className` to further customize sizing */}
      <div
        className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-auto ${
          size === "full" ? "h-full" : ""
        } ${sizeMap[size]} w-full ${className}`}
      >
        {/* Header: title + optional close button */}
        <div className="flex items-start justify-between p-4 border-b border-gray-100 dark:border-gray-700">
          <div className="min-w-0">
            {title && (
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {title}
              </h2>
            )}
          </div>
          {showClose && (
            <button
              onClick={onClose}
              aria-label="Close"
              className="ml-4 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              ✕
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
