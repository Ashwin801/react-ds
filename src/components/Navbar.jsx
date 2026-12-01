import { useLocation, useNavigate } from "react-router-dom";
import homeIcon from "../assets/house-simple.svg";
import searchIcon from "../assets/magnifying-glass.svg";
import filmIcon from "../assets/film-slate.svg";
import tvIcon from "../assets/monitor.svg";
import trendIcon from "../assets/trend-up.svg";
import plusIcon from "../assets/plus.svg";
import gamepadIcon from "../assets/gamepad.svg";
import "./navbar.css";

const NAV_ITEMS = [
  { path: "/search", icon: searchIcon, label: "Search" },
  { path: "/home", icon: homeIcon, label: "Home" },
  { path: "/movies", icon: filmIcon, label: "Movies" },
  { path: "/tvshows", icon: tvIcon, label: "TV Shows" },
  { path: "/trending", icon: trendIcon, label: "Trending" },
  { path: "/playlist", icon: plusIcon, label: "My Playlist" },
  { path: "/games", icon: gamepadIcon, label: "Games" },
];

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Check if the current URL matches a sidebar icon
  const isActive = (path) => {
    if (path === "/home") return pathname === "/home" || pathname === "/";
    return pathname.startsWith(path);
  };

  // Clear saved user and return to login page
  const handleLogout = () => {
    localStorage.removeItem("netflix_user");
    navigate("/login");
  };

  return (
    <>
      <aside className="sidebar" aria-label="Sidebar Navigation">
        {NAV_ITEMS.map((item) => (
          <img
            key={item.path}
            src={item.icon}
            alt={item.label}
            title={item.label}
            className={isActive(item.path) ? "active" : ""}
            onClick={() => navigate(item.path)}
          />
        ))}
      </aside>

      <button type="button" className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </>
  );
}

export default Navbar;
