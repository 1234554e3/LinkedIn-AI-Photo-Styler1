
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center px-4 py-8 sm:py-12">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 tracking-tight">
        LinkedIn AI Photo Styler
      </h1>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Transform one photo into multiple professional LinkedIn-ready styles.
      </p>
    </header>
  );
};
