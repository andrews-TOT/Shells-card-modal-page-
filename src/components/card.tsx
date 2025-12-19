import React from "react";

/*
 * Card component (shell)
 *
 * Purpose:
 *  - A lightweight, presentational card shell used across the app.
 *  - Keeps layout consistent: header (title/subtitle/actions), body, and footer.
 *
 * Styling:
 *  - Uses Tailwind utility classes. The project must have Tailwind configured
 *    for the utility classes to take effect.
 *
 * Accessibility:
 *  - This is a presentational container. If you pass actionable items into
 *    `actions` or `footer`, make sure they are keyboard-focusable and have
 *    appropriate accessible names.
 *
 * API (props):
 *  - as?: React.ElementType  -> Override root element (div, section, article, li, etc.)
 *  - title?: React.ReactNode -> Title shown in the header (optional)
 *  - subtitle?: React.ReactNode -> Smaller subtitle under the title (optional)
 *  - children?: React.ReactNode -> Main body content
 *  - footer?: React.ReactNode -> Footer slot (optional)
 *  - actions?: React.ReactNode -> Right-aligned actions in header (optional)
 *  - className?: string -> Additional classes applied to the root
 *
 * Notes / edge cases:
 *  - If nothing is provided for title/subtitle/actions the header will be
 *    omitted entirely to keep the DOM simpler.
 *  - `as` is typed as React.ElementType so consumers can render semantic
 *    elements like `article` or `section` when appropriate.
 *
 * Example:
 *  <Card title="Title" actions={<button>Edit</button>} footer={<div>meta</div>}>
 *    Body content
 *  </Card>
 */

/**
 * Props for the Card component.
 */
type CardProps = {
  // allow overriding the root element (div, section, article, etc.)
  as?: React.ElementType;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

/**
 * Card component implementation.
 * We cast the dynamic root to `React.ElementType` then render it as `Comp` to
 * avoid TSX errors while allowing consumers to choose the root element.
 */
export default function Card({
  as: Component = "div",
  title,
  subtitle,
  children,
  footer,
  actions,
  className = "",
}: CardProps) {
  const Comp = Component as React.ElementType;

  // Root container: white surface with rounded corners and a subtle border.
  // `className` is intentionally appended so callers can tweak sizing/margins.
  return (
    <Comp
      className={`bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-sm ${className}`}
    >
      {/* Header: only render when we have a title, subtitle, or actions */}
      {(title || subtitle || actions) && (
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 flex items-start justify-between gap-4">
          <div>
            {/* Title: use an h3 because cards are often nested inside pages */}
            {title && (
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {title}
              </h3>
            )}
            {/* Subtitle: muted text for context */}
            {subtitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>

          {/* Actions slot: place interactive controls here (buttons, menus) */}
          {actions && <div className="ml-auto">{actions}</div>}
        </div>
      )}

      {/* Body */}
      <div className="p-4">{children}</div>

      {/* Footer slot: useful for metadata, pagination controls, or secondary actions */}
      {footer && (
        <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700">
          {footer}
        </div>
      )}
    </Comp>
  );
}
