
import React, { useState } from 'react';
import { findReportByVin } from '../services/dbService';
import { VehicleReport } from '../types';
import Layout from './Layout';
import ReportView from './ReportView';
import Spinner from './Spinner';

interface SearchContainerProps {
  onBack: () => void;
}

const SearchContainer: React.FC<SearchContainerProps> = ({ onBack }) => {
  const [vin, setVin] = useState('');
  const [searchResult, setSearchResult] = useState<VehicleReport | null | 'not_found'>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (vin.length !== 17) {
      setError('Please enter a valid 17-character VIN.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setSearchResult(null);
    try {
      const result = await findReportByVin(vin);
      setSearchResult(result || 'not_found');
    } catch (err: any) {
      setError(err.message || 'An error occurred during the search.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleNewSearch = () => {
      setVin('');
      setSearchResult(null);
      setError(null);
  }

  return (
    <Layout title="Find a Vehicle" onBack={onBack}>
      {!searchResult ? (
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label htmlFor="search-vin" className="block text-sm font-medium text-gray-300 mb-1">Enter Vehicle Identification Number (VIN)</label>
            <input
              type="text"
              id="search-vin"
              value={vin}
              onChange={e => setVin(e.target.value.toUpperCase())}
              className="block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm tracking-widest font-mono"
              placeholder="1G...C5..."
              maxLength={17}
              minLength={17}
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            {isLoading ? <Spinner /> : 'Search'}
          </button>
        </form>
      ) : searchResult === 'not_found' ? (
        <div className="text-center p-6 bg-gray-700 rounded-lg">
          <h3 className="text-2xl font-bold text-yellow-400">No Report Found</h3>
          <p className="text-gray-300 mt-2">We could not find a report for VIN: <span className="font-mono">{vin}</span>.</p>
          <p className="text-gray-400 mt-4 text-sm">You can subscribe to be notified if a report for this VIN is submitted in the future.</p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={handleNewSearch} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Perform New Search
            </button>
            <button onClick={() => alert("Notification feature coming soon!")} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Notify Me
            </button>
          </div>
        </div>
      ) : (
        <ReportView report={searchResult} onNewSearch={handleNewSearch} />
      )}
    </Layout>
  );
};

export default SearchContainer;
