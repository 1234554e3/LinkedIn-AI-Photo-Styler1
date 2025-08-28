
import React from 'react';
import { GeneratedImage } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface ImageGalleryProps {
  images: GeneratedImage[];
  onReset: () => void;
}

const ImageCard: React.FC<{ image: GeneratedImage }> = ({ image }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.imageUrl;
    const fileName = `linkedin-photo-${image.style.toLowerCase().replace(' ', '-')}.png`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg border border-gray-200 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <img src={image.imageUrl} alt={`AI styled photo - ${image.style}`} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100"></div>
      <div className="absolute bottom-0 left-0 p-4 w-full flex justify-between items-center">
        <h3 className="text-white text-lg font-semibold">{image.style}</h3>
        <button
          onClick={handleDownload}
          className="bg-white/20 text-white p-2 rounded-full backdrop-blur-sm hover:bg-white/40 transition-colors"
          aria-label={`Download ${image.style} style`}
        >
          <DownloadIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};


export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, onReset }) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Your LinkedIn-ready Photos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {images.map((image, index) => (
          <ImageCard key={index} image={image} />
        ))}
      </div>
      <div className="text-center mt-12">
        <button
          onClick={onReset}
          className="bg-primary text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all"
        >
          Start Over with a New Photo
        </button>
      </div>
    </div>
  );
};
