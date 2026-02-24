import React from "react";

const Header = () => {
  return (
    <div className="header">
      <h3>Admin Dashboard</h3>
      <div className="profile">
        <span>Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="profile-img"
        />
      </div>
    </div>
  );
};

export default Header;
