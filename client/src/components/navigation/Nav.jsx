import { NavLink } from "react-router-dom";
import { useState } from "react";
import classes from "./Nav.module.css";
import logo from "../../assets/stay-positive.png";

// Icons
import { FaUser, FaBars, FaTimes, FaCog, FaEdit, FaSignOutAlt } from "react-icons/fa";
//icons
import { LiaVolleyballBallSolid } from "react-icons/lia";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false); // ✅ Added

  return (
    <nav className={classes.nav}>
      {/* Logo */}
      <div className={classes.logo_image}>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? classes.active : classes.link)}
        >
          <img src={logo} alt="stay_positive" />
        </NavLink>
      </div>

      {/* Hamburger icon (mobile) */}
      <div className={classes.hamburger} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Menu Links */}
      <div className={`${classes.menu} ${isOpen ? classes.open : ""}`}>
        {/* Left group */}
        <div className={`${classes.linkGroup} ${classes.group_1}`}>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? classes.active : classes.link)}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? classes.active : classes.link)}
            onClick={() => setIsOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? classes.active : classes.link)}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </NavLink>
        </div>

        {/* Right group */}
        <div className={`${classes.linkGroup} ${classes.group_2}`}>
          <NavLink
            to="/register"
            className={({ isActive }) => (isActive ? classes.active : classes.link)}
            onClick={() => setIsOpen(false)}
          >
            Register
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? classes.active : classes.link)}
            onClick={() => setIsOpen(false)}
          >
            Login
          </NavLink>

          {/* Profile with Dropdown */}
          <div
            className={classes.profileWrapper}
            onMouseEnter={() => setProfileMenuOpen(true)}
            onMouseLeave={() => setProfileMenuOpen(false)}
          >
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive ? classes.active : classes.link
              }
              onClick={() => setIsOpen(false)}
            >
              <FaUser style={{ marginRight: "5px" }} />
              Profile
            </NavLink>

            {/* Dropdown Menu */}
            {profileMenuOpen && (
              <div className={classes.dropdownMenu}>
                <NavLink
                  to="/settings"
                  className={classes.dropdownLink}
                  onClick={() => setProfileMenuOpen(false)}
                >
                  <FaCog style={{ marginRight: "5px" }} /> Settings
                </NavLink>
                <NavLink
                  to="/update-account"
                  className={classes.dropdownLink}
                  onClick={() => setProfileMenuOpen(false)}
                >
                  <FaEdit style={{ marginRight: "5px" }} /> Update Account
                </NavLink>
                <NavLink
                  to="/logout"
                  className={classes.dropdownLink}
                  onClick={() => setProfileMenuOpen(false)}
                >
                  <FaSignOutAlt style={{ marginRight: "5px" }} /> Logout
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
