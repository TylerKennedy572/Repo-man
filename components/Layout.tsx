
import React from 'react';

interface LayoutProps {
  title: string;
  onBack?: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ title, onBack, children }) => {
  return (
    <div className="max-w-2xl mx-auto bg-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-gray-700">
      <div className="flex items-center mb-6">
        {onBack && (
          <button 
            onClick={onBack} 
            className="mr-4 p-2 rounded-full hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        )}
        <h2 className="text-3xl font-bold text-indigo-400 tracking-tight">{title}</h2>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default Layout;
