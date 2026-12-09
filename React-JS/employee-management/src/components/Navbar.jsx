
import {
  Menu,
  Search,
  Bell,
  ChevronDown
} from "lucide-react";

function Navbar({ onMenuClick }) {

  return (
    <header className="navbar">

      <div className="navbar-left">

        <button
          className="menu-toggle"
          onClick={onMenuClick}
        >
          <Menu size={23} />
        </button>

        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

      </div>

      <div className="navbar-right">

        <button className="icon-button">
          <Search size={20} />
        </button>

        <button className="notification-button">
          <Bell size={20} />
          <span></span>
        </button>

        <div className="profile">

          <div className="profile-avatar">AD</div>

          <div className="profile-details">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} />

        </div>

      </div>

    </header>
  );
}

export default Navbar;
