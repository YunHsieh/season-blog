import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Moon, Sun, Menu, FileText, User } from "lucide-react";
import { useTheme } from "next-themes";

const navItems = [
  // { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: User },
  { name: "Notes", path: "/notes", icon: FileText },
  // { name: "Tools", path: "/tools", icon: Wrench },
];

const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => {
  const { pathname } = useLocation();

  return (
    <>
      {navItems.map(({ name, path, icon: Icon }) => (
        <Link
          key={path}
          to={path}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-smooth hover:bg-accent ${
            pathname === path ? "bg-primary text-primary-foreground" : ""
          } ${onNavigate ? "w-full" : ""}`}
          onClick={onNavigate}
        >
          <Icon size={18} />
          <span>{name}</span>
        </Link>
      ))}
    </>
  );
};

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center space-x-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow group-hover:shadow-elegant transition-smooth">
            <img src="/static/avatar-256.png" alt="" className="img-style"/>
          </div>
          <span className="text-xl font-bold text-foreground">Season Wang</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            <NavLinks />
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Switch between light and dark"
            className="ml-4"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Switch between light and dark"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open the menu">
                <Menu size={18} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72" aria-describedby={undefined}>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex flex-col space-y-4 mt-8">
                <NavLinks onNavigate={() => setIsOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;