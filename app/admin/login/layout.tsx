/**
 * Login Layout - Overrides parent admin layout
 * This ensures the login page is independent and not wrapped by admin layout
 * 
 * IMPORTANT: This layout prevents the parent admin layout from wrapping the login page.
 * The parent admin layout checks for '/admin/login' and returns children directly.
 */
export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Return children without any wrapper - parent admin layout will skip its UI
  return <>{children}</>;
}

