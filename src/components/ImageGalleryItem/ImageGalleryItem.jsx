import "./ImageGalleryItem.css";

export default function ImageGalleryItem({ item, onClick }) {
  return (
    <li className="gallery-item" onClick={() => onClick(item)}>
      <img
        className="gallery-item__image"
        src={item.webformatURL}
        alt={item.tags || "image"}
        loading="lazy"
      />
    </li>
  );
}
