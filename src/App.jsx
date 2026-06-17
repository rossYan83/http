import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Searchbar from "./components/Searchbar/Searchbar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import Button from "./components/Button/Button";
import Modal from "./components/Modal/Modal";

const API_KEY = "54018086-4743ed0a7fd1bc6bcbbf9c225";
const PER_PAGE = 12;
const api = axios.create({
  baseURL: "https://pixabay.com/api/",
  params: {
    key: API_KEY,
    image_type: "photo",
    orientation: "horizontal",
    per_page: PER_PAGE,
  },
});

export default function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalImage, setModalImage] = useState(null);
  const [totalHits, setTotalHits] = useState(0);

  const fetchImages = useCallback(async (searchQuery, pageNum) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get("", {
        params: { q: searchQuery, page: pageNum },
      });
      setTotalHits(data.totalHits);
      setImages((prev) => (pageNum === 1 ? data.hits : [...prev, ...data.hits]));
    } catch (err) {
      setError(err?.message || "Failed to fetch images");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!query) return;
    fetchImages(query, page);
  }, [query, page, fetchImages]);

  const handleSearch = (newQuery) => {
    setImages([]);
    if (newQuery === query) {
      setPage(1);
      fetchImages(newQuery, 1);
    } else {
      setQuery(newQuery);
      setPage(1);
    }
  };

  const handleLoadMore = () => {
    setPage((p) => p + 1);
  };

  const hasMore = images.length < totalHits;

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: "sans-serif" }}>
      <Searchbar onSubmit={handleSearch} />

      {error && (
        <p style={{ textAlign: "center", color: "#c62828", padding: "32px" }}>
          {error}
        </p>
      )}

      {images.length > 0 && (
        <ImageGallery images={images} onItemClick={setModalImage} />
      )}

      {loading && <Loader />}

      {!loading && images.length > 0 && hasMore && (
        <Button onClick={handleLoadMore} />
      )}

      {!loading && !error && query && images.length === 0 && (
        <p style={{ textAlign: "center", color: "#666", padding: "60px 0", fontSize: "18px" }}>
          No images found for "{query}"
        </p>
      )}

      {modalImage && (
        <Modal image={modalImage} onClose={() => setModalImage(null)} />
      )}
    </div>
  );
}