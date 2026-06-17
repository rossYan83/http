import { useEffect } from "react";
import "./Modal.css";

export default function Modal({ image, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img
          className="modal-image"
          src={image.largeImageURL}
          alt={image.tags || "image"}
        />
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>
      </div>
    </div>
  );
}
