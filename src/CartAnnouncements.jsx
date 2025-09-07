import React from 'react'

export default function CartAnnouncements({ announcement}) {
  const { title, description } = announcement;
  return (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
