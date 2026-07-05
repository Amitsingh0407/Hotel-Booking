/** Wraps page content so every route mount fades/slides in consistently. */
export default function PageTransition({ children }) {
  return <div className="page-enter">{children}</div>;
}
