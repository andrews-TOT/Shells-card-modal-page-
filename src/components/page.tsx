import React from "react";

/*
 * Page layout shell
 *
 * Purpose:
 *  - Provides a standard single-page shell used across the app with a header,
 *    responsive optional sidebar, a single main content area, and a footer.
 *
 * Styling & layout:
 *  - The component relies on Tailwind utility classes for spacing, colors and
 *    responsive behaviour. Ensure Tailwind is configured in the project.
 *  - The layout constrains content to `max-w-7xl` and provides consistent
 *    horizontal padding across breakpoints.
 *
 * Slots / props:
 *  - title?: ReactNode       -> Page title shown in header
 *  - subtitle?: ReactNode    -> Subtitle beneath the title for context
 *  - headerRight?: ReactNode -> Optional right-aligned header area (actions, buttons)
 *  - sidebar?: ReactNode     -> Optional sidebar content rendered only on lg+ screens
 *  - children?: ReactNode    -> Main page content
 *  - className?: string      -> Extra classes applied to the root container
 *
 * Accessibility:
 *  - Keep the header structure semantic (h1 used for `title`). If you render
 *    additional landmarks in `sidebar`/`children`, ensure correct heading levels
 *    to maintain a logical document outline.
 *
 * Responsive behaviour / notes:
 *  - The `sidebar` prop is hidden on smaller screens and displayed at `lg` and
 *    up. This keeps the mobile experience focused on primary content.
 *  - Consumers can pass different components into `sidebar` and `headerRight`
 *    (e.g. navigation, filters, action buttons) — ensure those components
 *    manage their own keyboard and aria behavior.
 */

type PageProps = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  sidebar?: React.ReactNode;
  headerRight?: React.ReactNode;
  className?: string;
};

export default function Page({
  title,
  subtitle,
  children,
  sidebar,
  headerRight,
  className = "",
}: PageProps) {
  return (
    <div
      className={`min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 ${className}`}
    >
      {/* Top navigation / page header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            {/* Use h1 for the page title; consumers should avoid rendering another h1 */}
            {title && <h1 className="text-2xl font-bold">{title}</h1>}
            {subtitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>
          {/* headerRight: actions/buttons placed on the right side of the header */}
          <div className="ml-4">{headerRight}</div>
        </div>
      </header>

      {/* Main content area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="lg:flex lg:gap-6">
          {/* Sidebar: hidden on small screens to keep mobile focused */}
          {sidebar && (
            <aside className="hidden lg:block lg:w-64">{sidebar}</aside>
          )}

          {/* Primary content */}
          <section className="flex-1">{children}</section>
        </div>
      </main>

      {/* Global footer */}
      <footer className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} · Company
        </div>
      </footer>
    </div>
  );
}
