import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt="gallery"
          className="w-full h-32 object-cover rounded-lg"
          aria-label={`Image ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default Gallery;