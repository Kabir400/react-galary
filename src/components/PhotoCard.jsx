import React, { useState } from 'react';
import { HiHeart, HiOutlineHeart } from 'react-icons/hi';

const PhotoCard = React.memo(({ photo, isFavorite, onToggleFavorite }) => {
  return (
    <article
      className="group overflow-hidden bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
      data-purpose="photo-card"
    >
      <div className="relative overflow-hidden aspect-3/2 bg-gray-200">
        <img
          src={photo.download_url}
          alt={`Photo by ${photo.author}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex items-center justify-between">
        <div className="overflow-hidden">
          <p className="text-xs text-gray-400 uppercase tracking-tight mb-0.5">Photographer</p>
          <h2 className="text-sm font-medium text-gray-800 truncate">{photo.author}</h2>
        </div>
        <button
          className={`transition-all duration-300 ease-in-out transform active:scale-125 p-1 focus:outline-none ${
            isFavorite ? 'text-red-500' : 'text-gray-300 hover:text-red-500'
          }`}
          aria-label="Like photo"
          onClick={() => onToggleFavorite(photo.id)}
        >
          {isFavorite ? (
            <HiHeart className="w-6 h-6" />
          ) : (
            <HiOutlineHeart className="w-6 h-6" />
          )}
        </button>
      </div>
    </article>
  );
});

export default PhotoCard;
