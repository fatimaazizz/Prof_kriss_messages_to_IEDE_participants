import { HomeIcon } from "lucide-react";
import Index from "./pages/Index.jsx";
import FullLog from "./pages/FullLog.jsx";

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "Full Log",
    to: "/full-log",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <FullLog />,
  },
];
