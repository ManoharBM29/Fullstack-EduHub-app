import React, { useState } from 'react';

interface ImageUploaderProps {
  onImageSelect: (url: string) => void;
  currentImage?: string;
  label?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, currentImage, label }) => {
  const [imageUrl, setImageUrl] = useState(currentImage || '');

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setImageUrl(url);
    onImageSelect(url);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.startsWith('http')) {
        setImageUrl(text);
        onImageSelect(text);
      }
    } catch (err) {
      console.error('Failed to read clipboard contents');
    }
  };

  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>}
      
      <div className="flex space-x-4">
        <div className="flex-1">
          <input
            type="url"
            value={imageUrl}
            onChange={handleUrlChange}
            placeholder="Paste image URL here..."
            className="input-field"
          />
        </div>
        
        <button
          type="button"
          onClick={handlePaste}
          className="btn-secondary whitespace-nowrap"
        >
          Paste URL
        </button>
      </div>
      
      {imageUrl && (
        <div className="mt-4">
          <img
            src={imageUrl}
            alt="Preview"
            className="max-w-full h-48 object-cover rounded-lg border"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80';
            }}
          />
        </div>
      )}
      
      <p className="mt-2 text-sm text-gray-500">
        Paste an image URL from Unsplash, your website, or any online source
      </p>
    </div>
  );
};

export default ImageUploader;