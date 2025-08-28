import React, { useState } from 'react';
import { Header } from './components/Header';
import { Uploader } from './components/Uploader';
import { Loader } from './components/Loader';
import { ImageGallery } from './components/ImageGallery';
import { generateStyledImage } from './services/geminiService';
// Fix: Import MAX_FILE_SIZE_MB to use in the error message.
import { STYLING_PROMPTS, ACCEPTED_FILE_TYPES, MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from './constants';
import { GeneratedImage } from './types';

const App: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const resetState = () => {
    setUploadedFile(null);
    setPreviewUrl(null);
    setGeneratedImages([]);
    setIsLoading(false);
    setError(null);
  };

  const handleFileChange = (file: File | null) => {
    setError(null);
    if (!file) {
      setUploadedFile(null);
      setPreviewUrl(null);
      return;
    }

    if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
      setError(`Invalid file type. Please upload a ${ACCEPTED_FILE_TYPES.join(' or ')} file.`);
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      // Fix: Use the MAX_FILE_SIZE_MB constant for a more maintainable error message.
      setError(`File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }
    
    setUploadedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };
  
  const handleGenerate = async () => {
    if (!uploadedFile) {
      setError("Please upload a photo first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const imageGenerationPromises = STYLING_PROMPTS.map(prompt => 
        generateStyledImage(uploadedFile, prompt.instruction)
          .then(imageUrl => ({ style: prompt.style, imageUrl }))
      );

      const results = await Promise.all(imageGenerationPromises);
      setGeneratedImages(results);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(`Generation failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (generatedImages.length > 0) {
      return <ImageGallery images={generatedImages} onReset={resetState} />;
    }
    return (
      <Uploader 
        onFileChange={handleFileChange}
        onGenerate={handleGenerate}
        previewUrl={previewUrl}
        isLoading={isLoading}
        error={error}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <Header />
        <main className="mt-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
