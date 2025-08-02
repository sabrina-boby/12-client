import { useContext, useState, useRef, useEffect, use } from "react";
// import userImg from "../../assets/images.png";
import userImg from "../../../src/assets/images.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { CgMenuMotion } from "react-icons/cg";
import { RiMenuAddLine } from "react-icons/ri";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();
  // console.log("=== ",user.photoURL);
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logOut();
    navigate("/login");
  };

  const commonLinks = [
    { name: "Home", path: "/" },
    { name: "Donation Requests", path: "/donation-requests" },
    { name: "Blog", path: "/blog" },
  ];

  const privateLinks = [
    { name: "Funding", path: "/funding" },
    { name: "Search Donors", path: "/search" },
  ];

  return (
    <nav className="shadow-md bg-white">
      <div className="w-11/12 mx-auto py-4 flex justify-between items-center relative">
        <Link to="/" className="text-xl font-bold text-red-600">
          BloodCare ❤️
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-6">
          {commonLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "text-red-500 font-semibold" : "text-gray-600"
              }
            >
              {item.name}
            </NavLink>
          ))}

          {user?.email ? (
            <>
              {privateLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "text-red-500 font-semibold" : "text-gray-600"
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {/* Avatar Dropdown - Click-based */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full ring ring-red-400 ring-offset-2">
                    <img
                      alt="User Avatar"
                      src={user?.photoURL || userImg}
                    />
                  </div>
                </button>

                {isDropdownOpen && (
                  <ul className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md z-50">
                    <li>
                      <Link
                        to="/dashboard"
                        className="block px-4 py-2 hover:bg-gray-100"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/registration">Register</NavLink>
            </>
          )}
        </ul>

        {/* Mobile menu toggle */}
        <div className="lg:hidden z-50">
          {isMenuOpen ? (
            <CgMenuMotion
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <RiMenuAddLine
              onClick={() => setIsMenuOpen(true)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <ul className="lg:hidden absolute top-16 left-0 w-full bg-white shadow-md z-40 flex flex-col p-4 gap-2">
            {commonLinks.map((item) => (
              <NavLink key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)}>
                {item.name}
              </NavLink>
            ))}
            {user?.email ? (
              <>
                {privateLinks.map((item) => (
                  <NavLink key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)}>
                    {item.name}
                  </NavLink>
                ))}
                <NavLink to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  Dashboard
                </NavLink>
                <button onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setIsMenuOpen(false)}>
                  Login
                </NavLink>
                <NavLink to="/registration" onClick={() => setIsMenuOpen(false)}>
                  Register
                </NavLink>
              </>
            )}
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;


