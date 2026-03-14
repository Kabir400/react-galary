import React, { useState, useMemo, useCallback, useReducer } from "react";
import Header from "./components/Header";
import PhotoCard from "./components/PhotoCard";
import Footer from "./components/Footer";
import Skeleton from "./components/Skeleton";
import ErrorMessage from "./components/ErrorMessage";
import useFetchPhotos from "./hooks/useFetchPhotos";
import { favoritesReducer, initialState } from "./reducers/favoritesReducer";

function App() {
  const { photos, loading, error, refetch } = useFetchPhotos();
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, dispatch] = useReducer(favoritesReducer, initialState);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const toggleFavorite = useCallback((id) => {
    dispatch({ type: "TOGGLE_FAVORITE", payload: id });
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [photos, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-gray-200">
      <Header searchQuery={searchQuery} onSearch={handleSearch} />

      <main className="max-w-7xl mx-auto px-6 pb-20">
        {error ? (
          <ErrorMessage message={error} onRetry={refetch} />
        ) : (
          <section
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            data-purpose="photo-grid"
            id="gallery-grid"
          >
            {loading ? (
              Array.from({ length: 12 }).map((_, index) => (
                <Skeleton key={index} />
              ))
            ) : filteredPhotos.length > 0 ? (
              filteredPhotos.map((photo) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  isFavorite={favorites.includes(photo.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-gray-400">
                No photos found for "{searchQuery}"
              </div>
            )}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
