import { useState } from "react";
import "./Button.css";

export default function Button({ onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="button-container">
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={hovered ? "button button--hovered" : "button"}
      >
        Load more
      </button>
    </div>
  );
}
