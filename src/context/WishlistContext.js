import React, { createContext, useContext, useState } from 'react';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [liked, setLiked] = useState([]);

  const toggleWishlist = (movie) => {
    setWishlist((prev) =>
      prev.find((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  const toggleLike = (id) => {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  return (
    <WishlistContext.Provider value={{
      wishlist,
      toggleWishlist,
      toggleLike,
      isWishlisted: (id) => wishlist.some((m) => m.id === id),
      isLiked: (id) => liked.includes(id),
    }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}