
import React from 'react';

const messages = [
  "Warming up the AI stylist...",
  "Analyzing your photo's best angles...",
  "Crafting your professional looks...",
  "Applying the finishing touches...",
  "Almost ready to impress!",
];

export const Loader: React.FC = () => {
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prev => {
        const currentIndex = messages.indexOf(prev);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-200 max-w-md mx-auto">
       <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div>
       <h2 className="mt-6 text-xl font-semibold text-gray-800">AI is working its magic...</h2>
       <p className="mt-2 text-gray-600 transition-opacity duration-500 ease-in-out">{message}</p>
    </div>
  );
};
