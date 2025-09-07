import React from "react";

export default function Cart({ project }) {
  console.log(project);
  const { title, description, icons } = project;
  console.log(icons);
  return (
    <div className="cart">
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="icon">
        {icons.map((icon, i) => (
          <i key={i} className={`fa-${icon.type} fa-${icon.name}`}></i>
        ))}
      </div>
    </div>
  );
}
