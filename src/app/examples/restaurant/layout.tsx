import "./ember-kitchen-fonts.css";

/**
 * Scopes the Fraunces serif import to this route only — see
 * ember-kitchen-fonts.css. No other markup or styling lives here; the
 * page itself owns the full layout.
 */
export default function RestaurantDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
