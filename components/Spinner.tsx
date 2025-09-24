
import React from 'react';

interface SpinnerProps {
    message?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-3 my-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-400"></div>
      {message && <p className="text-gray-300 text-lg">{message}</p>}
    </div>
  );
};

export default Spinner;
