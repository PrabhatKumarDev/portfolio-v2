import { Link, useLocation } from "react-router-dom";
import { Settings,ChevronRight } from "lucide-react";
const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const navItems = [
    { label: "Home", path: "/" },
    { label: "My Projects", path: "/projects" },
    { label: "Blog", path: "/blog" },
  ];
  return (
    <nav className="max-w-screen-lg  mx-auto pt-9 flex items-center">
      <Link to={"/"} className="font-bold text-lg mr-6">
        &lt;P&gt;
        <span className="text-green-500">.</span>
      </Link>
      <div className="flex items-center justify-between flex-grow">
        <div className="flex items-center gap-4">
          {navItems.map(({ label, path }) => {
            const isActive = currentPath === path;
            return (
              <Link
                key={path}
                to={path}
                className={`rounded-md text-neutral-200 px-3 py-2 transition-colors duration-200
                  ${isActive ? "bg-[#333239]" : "hover:bg-[#333239]"}`}
              >
                {label}
              </Link>
            );
          })}
          <div className="group relative">
            <button className="flex items-center rounded-md text-neutral-200 px-3 py-2 transition-colors duration-200 hover:bg-[#333239]">
              More
              <ChevronRight
                size={16}
                className="ml-1 transition-transform duration-300 group-hover:rotate-90"
              />
            </button>
          </div>
        </div>
      </div>
      <div>
        <Settings size={20} className="transition-transform hover:rotate-90 cursor-pointer"/>
      </div>
    </nav>
  );
};

export default Navbar;
