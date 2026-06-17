import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem";
import "./ImageGallery.css";

export default function ImageGallery({ images, onItemClick }) {
  return (
    <ul className="image-gallery">
      {images.map((img) => (
        <ImageGalleryItem key={img.id} item={img} onClick={onItemClick} />
      ))}
    </ul>
  );
}
