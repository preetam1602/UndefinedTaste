import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex flex-col sm:flex-row justify-between items-center px-6 sm:px-16 py-6 gap-4 sm:gap-0">
      {/* Brand Logo with Playfair Display */}
      <NavLink 
        to="/" 
        className="font-playfair font-bold text-[1.7rem] text-brandTextPrimary tracking-wide hover:text-brandHighlight transition-all duration-300 flex items-center gap-2 group"
      >
        <span className="text-brandHighlight group-hover:rotate-12 transition-transform duration-300">✦</span>
        <span>UndefinedTaste</span>
      </NavLink>

      {/* Elegant Nav Pill */}
      <div className="flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 bg-brandSurface/80 border border-white/5 rounded-full backdrop-blur-md shadow-lg shadow-black/40 font-dmsans text-[0.95rem] font-medium">
        {[
          { path: "/", label: "Home" },
          { path: "/about", label: "About" },
          { path: "/menu", label: "Menu" },
          { path: "/contact", label: "Contact" },
        ].map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `px-3 sm:px-5 py-2 rounded-full transition-all duration-300 ease-out relative ${
                isActive 
                  ? "text-brandHighlight bg-white/5 font-semibold shadow-inner" 
                  : "text-brandTextSecondary hover:text-brandHighlight"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
