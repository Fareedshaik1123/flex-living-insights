import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = (isActive: boolean) =>
    `block px-4 py-2 rounded-md mb-1 ${isActive ? 'bg-accent/20 text-white font-medium' : 'text-white/90 hover:bg-muted/20'}`;

  return (
    <aside className="hidden md:block fixed left-0 top-0 h-screen w-64 bg-primary text-white border-r border-border z-30">
      <div className="p-4 pt-10">
        <div className="mb-6 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent/20">
            {/* reuse a simple dashboard icon via CSS fallback */}
            <svg className="h-6 w-6 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="8" height="8" rx="1" fill="currentColor" opacity="0.9"/><rect x="13" y="3" width="8" height="5" rx="1" fill="currentColor" opacity="0.6"/><rect x="13" y="10" width="8" height="11" rx="1" fill="currentColor" opacity="0.4"/></svg>
          </div>
          <div>
            <div className="font-display text-lg font-bold text-white">Flex Living Reviews</div>
            <div className="text-xs text-white/80">Property performance & feedback</div>
          </div>
        </div>

        <nav>
          <NavLink end to="/" className={({ isActive }) => linkClass(isActive)}>
            Manager Dashboard
          </NavLink>
          <NavLink to="/reviews" className={({ isActive }) => linkClass(isActive)}>
            Reviews
          </NavLink>
          <NavLink to="/google-insights" className={({ isActive }) => linkClass(isActive)}>
            Google Insights
          </NavLink>
        </nav>
      </div>
    </aside>
  );
}
