import { NavLink } from "react-router-dom";

function Navbar() {
  const active =
    "text-blue-600 font-semibold";

  return (
    <nav className="shadow-md bg-white">
      <div className="container mx-auto flex justify-between p-4">
        <h1 className="font-bold text-xl">
          Campus Club Finder
        </h1>

        <div className="flex gap-5">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? active : ""
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/clubs"
            className={({ isActive }) =>
              isActive ? active : ""
            }
          >
            Clubs
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? active : ""
            }
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;