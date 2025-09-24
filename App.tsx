
import React, { useState, useEffect } from 'react';
import { Role } from './types';
import RoleSelector from './components/RoleSelector';
import ReportForm from './components/ReportForm';
import SearchContainer from './components/SearchContainer';
import OfflineBanner from './components/OfflineBanner';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { syncOfflineReports } from './services/dbService';

const App: React.FC = () => {
  const [role, setRole] = useState<Role | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const isOnline = useOnlineStatus();

  useEffect(() => {
    if (isOnline) {
      syncOfflineReports().then(syncedCount => {
        if (syncedCount > 0) {
          alert(`${syncedCount} offline report(s) have been successfully synced.`);
        }
      });
    }
  }, [isOnline]);


  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
    // This is a mock authentication. In a real app, this would be a proper login flow.
    setIsAuthenticated(true); 
  };
  
  const handleBack = () => {
      setRole(null);
      setIsAuthenticated(false);
  }

  const renderContent = () => {
    if (!isAuthenticated || !role) {
      return <RoleSelector onSelectRole={handleRoleSelect} />;
    }

    switch (role) {
      case Role.CIVILIAN:
        return <ReportForm onBack={handleBack} />;
      case Role.FINDER:
        return <SearchContainer onBack={handleBack} />;
      default:
        return <RoleSelector onSelectRole={handleRoleSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <header className="bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 11-2 0V4H6a1 1 0 11-2 0V4zm10.293 9.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414L10 14.586l2.293-2.293z" clipRule="evenodd" />
            </svg>
            <h1 className="text-2xl font-bold tracking-wider">VIN Finder PWA</h1>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        {!isOnline && <OfflineBanner />}
        {renderContent()}
      </main>
       <footer className="bg-gray-800 text-center py-4 mt-8">
        <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} VIN Finder. Community-driven vehicle recovery.</p>
      </footer>
    </div>
  );
};

export default App;
