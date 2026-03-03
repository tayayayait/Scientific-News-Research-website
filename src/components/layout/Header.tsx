import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Strategic Model", path: "/strategic-model" },
  { label: "Partnerships", path: "/partnerships" },
  { label: "CEO", path: "/ceo" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-header w-full border-b border-border bg-bg/95 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <div className="mx-auto flex h-[64px] max-w-content items-center justify-between px-4 md:h-[72px] md:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 ring-offset-bg" aria-label="홈으로 이동">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary border-border border">
            <span className="text-body-sm font-bold text-surface">GLS</span>
          </div>
          <span className="hidden text-h4 font-bold text-text sm:inline-block">
            Global Life Science
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="메인 네비게이션">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "rounded-md px-3 py-2 text-btn transition-colors hover:bg-bg-subtle hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                location.pathname === item.path
                  ? "text-primary font-bold bg-bg-subtle/50"
                  : "text-text-muted font-medium"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6 text-text" /> : <Menu className="h-6 w-6 text-text" />}
        </Button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          className="border-t border-border bg-bg px-4 pb-4 md:hidden shadow-2"
          aria-label="모바일 네비게이션"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block rounded-md px-3 py-3 text-btn font-medium transition-colors mb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                location.pathname === item.path
                  ? "bg-primary-subtle text-primary font-bold"
                  : "text-text-muted hover:bg-bg-subtle hover:text-text"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
