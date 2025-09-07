import React from "react";

export default function AsideBar() {
  return (
    <aside>
      <h2>
        <i className="fa-solid fa-boxes-stacked"></i>
        Dashboard
      </h2>

      <ul className="links">
        <li className="linkItem">
          <i className="fa-solid fa-house-chimney"></i>
          Home
        </li>
        <li className="linkItem">
          <i className="fa-solid fa-address-card"></i>
          Profile
        </li>
        <li className="linkItem">
          <i className="fa-solid fa-message"></i>
          Message
        </li>
        <li className="linkItem">
          <i className="fa-solid fa-clock"></i>
          History
        </li>
        <li className="linkItem">
          <i className="fa-regular fa-newspaper"></i>
          Tasks
        </li>
        <li className="linkItem">
          <i className="fa-solid fa-people-line"></i>
          Communities
        </li>
      </ul>

      <ul className="links">
        <li className="linkItem">
          <i className="fa-solid fa-gear"></i>
          Settings
        </li>
        <li className="linkItem">
          <i className="fa-solid fa-right-from-bracket"></i>
          Logout
        </li>
        <li className="linkItem">
          <i className="fa-solid fa-circle-info"></i>
          Help
        </li>
      </ul>
    </aside>
  );
}
