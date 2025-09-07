import React from "react";

export default function CartTrending({ trending }) {
  const { img: logo, title, description } = trending;
  return (
    <div className="trending">
      <img src={logo} alt="img" />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
