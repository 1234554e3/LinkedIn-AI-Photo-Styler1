import React, { useRef } from 'react';
import { ACCEPTED_FILE_TYPES, MAX_FILE_SIZE_MB } from '../constants';
import { UploadIcon } from './icons/UploadIcon';

interface UploaderProps {
  // Fix: Update type to allow null, matching the parent component's handler.
  onFileChange: (file: File | null) => void;
  onGenerate: () => void;
  previewUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

export const Uploader: React.FC<UploaderProps> = ({ onFileChange, onGenerate, previewUrl, isLoading, error }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileChange(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileChange(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleAreaClick = () => {
    fileInputRef.current?.click();
  };
  
  return (
    <div className="w-full max-w-xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">1. Upload Your Photo</h2>
      <p className="text-center text-gray-500 mb-6">Upload a clear, front-facing photo with good lighting.</p>
      
      {!previewUrl && (
        <div
          onClick={handleAreaClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs text-gray-500">PNG or JPG (MAX. {MAX_FILE_SIZE_MB}MB)</p>
          </div>
          <input
            ref={fileInputRef}
            id="dropzone-file"
            type="file"
            className="hidden"
            accept={ACCEPTED_FILE_TYPES.join(',')}
            onChange={handleFileSelect}
          />
        </div>
      )}

      {error && <p className="mt-4 text-sm text-red-600 bg-red-100 p-3 rounded-md text-center">{error}</p>}
      
      {previewUrl && (
        <div className="mt-4 text-center">
          <img src={previewUrl} alt="Image preview" className="max-h-64 mx-auto rounded-lg shadow-md"/>
          <button
            onClick={() => onFileChange(null)} // Fix: Removed 'as any' since the onFileChange prop type is now correct.
            className="mt-4 text-sm text-gray-600 hover:text-primary transition-colors"
          >
            Choose a different photo
          </button>
        </div>
      )}

      <div className="mt-8">
        <button
          onClick={onGenerate}
          disabled={!previewUrl || isLoading}
          className="w-full bg-primary text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
        >
          {isLoading ? 'Generating Styles...' : 'Generate Photos'}
        </button>
      </div>
    </div>
  );
};