
import React, { useState, useCallback } from 'react';
import { useGeolocation } from '../hooks/useGeolocation';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { extractVinFromImage } from '../services/geminiService';
import { addReport } from '../services/dbService';
import { VehicleReport } from '../types';
import Layout from './Layout';
import Spinner from './Spinner';

interface ReportFormProps {
    onBack: () => void;
}

const ReportForm: React.FC<ReportFormProps> = ({ onBack }) => {
  const [vin, setVin] = useState('');
  const [vinPhotoBase64, setVinPhotoBase64] = useState<string | null>(null);
  const [vinPhotoMimeType, setVinPhotoMimeType] = useState<string | null>(null);
  const [locationDescription, setLocationDescription] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [color, setColor] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { coordinates, loading: geoLoading, error: geoError, fetchLocation } = useGeolocation();
  const isOnline = useOnlineStatus();
  
  const fileTo_base64 = <T,>(file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
  }

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setStatusMessage('Analyzing image for VIN...');
    setIsLoading(true);
    setVin('');

    try {
      const base64 = await fileTo_base64(file);
      setVinPhotoBase64(base64);
      setVinPhotoMimeType(file.type);
      const extractedVin = await extractVinFromImage(base64, file.type);
      setVin(extractedVin);
      setStatusMessage('VIN extracted successfully!');
    } catch (err: any) {
      setError(err.message || 'Could not process image.');
      setStatusMessage('');
      setVinPhotoBase64(null);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vin || !vinPhotoBase64) {
        setError("A valid VIN and a photo are required.");
        return;
    }
    
    setError(null);
    setStatusMessage('Submitting report...');
    setIsLoading(true);

    const report: VehicleReport = {
        id: crypto.randomUUID(),
        vin,
        vinPhotoBase64,
        locationDescription,
        geolocation: coordinates,
        timestamp: new Date().toISOString(),
        make,
        model,
        color,
        reporterEmail: 'user@example.com' // Mocked user email
    };

    try {
        await addReport(report, isOnline);
        setStatusMessage(isOnline ? 'Report submitted successfully!' : 'Report saved! It will be synced when you are back online.');
        setIsSubmitted(true);
    } catch (err: any) {
        setError(err.message || 'Failed to submit report.');
        setStatusMessage('');
    } finally {
        setIsLoading(false);
    }
  };

  if (isSubmitted) {
      return (
          <Layout title="Thank You!" onBack={onBack}>
              <div className="text-center p-8">
                  <p className="text-lg text-green-400">{statusMessage}</p>
                  <p className="text-gray-300 mt-2">Your community thanks you for your help.</p>
                  <button onClick={onBack} className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                      Submit Another Report
                  </button>
              </div>
          </Layout>
      );
  }

  return (
    <Layout title="Report a Found Vehicle" onBack={onBack}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="vin-photo" className="block text-sm font-medium text-gray-300 mb-2">
            1. Upload a clear photo of the VIN
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              {vinPhotoBase64 ? (
                <img src={`data:${vinPhotoMimeType};base64,${vinPhotoBase64}`} alt="VIN Preview" className="mx-auto h-24 w-auto rounded-lg" />
              ) : (
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <div className="flex text-sm text-gray-400">
                <label htmlFor="vin-photo" className="relative cursor-pointer bg-gray-700 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-800 focus-within:ring-indigo-500 p-1">
                  <span>Upload a file</span>
                  <input id="vin-photo" name="vin-photo" type="file" accept="image/*" className="sr-only" onChange={handlePhotoUpload} disabled={isLoading} />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
        </div>
        
        {isLoading && statusMessage.includes("Analyzing") && <Spinner message={statusMessage} />}

        <div>
            <label htmlFor="vin" className="block text-sm font-medium text-gray-300">2. Confirm VIN</label>
            <input 
                type="text" 
                id="vin"
                value={vin}
                onChange={e => setVin(e.target.value.toUpperCase())}
                className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="17-Character VIN"
                required
                maxLength={17}
                minLength={17}
            />
            {statusMessage.includes("successfully") && <p className="text-green-400 text-sm mt-1">{statusMessage}</p>}
        </div>

        <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-300">3. Location Description</label>
            <textarea
                id="location"
                rows={3}
                value={locationDescription}
                onChange={e => setLocationDescription(e.target.value)}
                className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="e.g., 'Parked near the old oak tree on Main St.'"
                required
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-300">4. Attach GPS Coordinates</label>
            <button type="button" onClick={fetchLocation} disabled={geoLoading} className="mt-1 w-full flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:opacity-50">
                {geoLoading ? <Spinner /> : (
                    <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Get Current Location
                    </>
                )}
            </button>
            {coordinates && <p className="text-green-400 text-sm mt-2">Location captured: {coordinates.latitude.toFixed(4)}, {coordinates.longitude.toFixed(4)}</p>}
            {geoError && <p className="text-red-400 text-sm mt-2">{geoError}</p>}
        </div>
        
        <div className="pt-4 border-t border-gray-700">
          <h3 className="text-lg font-medium text-gray-200">Optional Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <input type="text" value={make} onChange={e => setMake(e.target.value)} placeholder="Make (e.g., Ford)" className="bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              <input type="text" value={model} onChange={e => setModel(e.target.value)} placeholder="Model (e.g., Mustang)" className="bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              <input type="text" value={color} onChange={e => setColor(e.target.value)} placeholder="Color (e.g., Red)" className="bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
        </div>

        {error && <p className="text-red-400 text-center font-semibold">{error}</p>}
        {isLoading && !statusMessage.includes("Analyzing") && <Spinner message={statusMessage} />}

        <button type="submit" disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg">
          Submit Report
        </button>
      </form>
    </Layout>
  );
};

export default ReportForm;
