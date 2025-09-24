
import React from 'react';

const OfflineBanner: React.FC = () => {
  return (
    <div className="bg-yellow-500 text-black p-4 rounded-lg mb-6 text-center shadow-lg flex items-center justify-center space-x-3">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m-12.728 0a9 9 0 010-12.728m12.728 0L5.636 18.364" />
      </svg>
      <p className="font-semibold">You are currently offline. Reports will be saved and synced when you reconnect.</p>
    </div>
  );
};

export default OfflineBanner;
