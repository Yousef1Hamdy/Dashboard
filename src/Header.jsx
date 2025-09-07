import React from "react";

export default function Header({logo}) {
  return (
    <header className="dashboard-header">
      {/* <!-- top header bar --> */}
      <div className="top-bar">
        <div className="search-box">
          <i className="fa fa-search"></i>
          <input type="text" placeholder="Search..." />
        </div>
        <div className="top-right">
          <i className="fa fa-bell"></i>
          <div className="user-info">
            <img src={logo} alt="User" />
            <span>Morgan Oakley</span>
          </div>
        </div>
      </div>

      {/* <!-- bottom header bar --> */}
      <div className="bottom-bar">
        <div className="welcome">
          <img src={logo} alt="User" />
          <div>
            <p>Hi there,</p>
            <h2>
              Morgan Oakley <span>(@morgan)</span>
            </h2>
          </div>
        </div>
        <div className="actions">
          <button>New</button>
          <button>Upload</button>
          <button>Share</button>
        </div>
      </div>
    </header>
  );
}
