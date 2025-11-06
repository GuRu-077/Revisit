import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Home, LayoutDashboard, HelpCircle } from "lucide-react";

export const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="border-b bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-2xl">🔧</span>
            </div>
            <h1 className="text-xl font-bold">Fix It Campus!</h1>
          </Link>
          
          <div className="flex items-center gap-2">
            <Button
              variant={isActive("/") ? "secondary" : "ghost"}
              size="sm"
              asChild
            >
              <Link to="/">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </Button>
            
            <Button
              variant={isActive("/dashboard") ? "secondary" : "ghost"}
              size="sm"
              asChild
            >
              <Link to="/dashboard">
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
            </Button>
            
            <Button
              variant={isActive("/about") ? "secondary" : "ghost"}
              size="sm"
              asChild
            >
              <Link to="/about">
                <HelpCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Help</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
