
import React from 'react';
import { VehicleReport } from '../types';

interface ReportViewProps {
  report: VehicleReport;
  onNewSearch: () => void;
}

const InfoRow: React.FC<{ label: string; value?: string | null }> = ({ label, value }) => (
  value ? (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
      <dt className="text-sm font-medium text-gray-400">{label}</dt>
      <dd className="mt-1 text-sm text-white sm:mt-0 sm:col-span-2">{value}</dd>
    </div>
  ) : null
);

const ReportView: React.FC<ReportViewProps> = ({ report, onNewSearch }) => {
  const mapUrl = report.geolocation 
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${report.geolocation.longitude - 0.005},${report.geolocation.latitude - 0.005},${report.geolocation.longitude + 0.005},${report.geolocation.latitude + 0.005}&layer=mapnik&marker=${report.geolocation.latitude},${report.geolocation.longitude}`
    : null;

  return (
    <div className="bg-gray-700 shadow-xl rounded-lg overflow-hidden">
        <div className="p-6">
            <h3 className="text-2xl font-bold text-green-400">Vehicle Found!</h3>
            <p className="text-gray-300 mt-1">A community member submitted the following report.</p>
        </div>
      <div className="border-t border-gray-600 px-6 py-5">
        <dl className="divide-y divide-gray-600">
          <InfoRow label="VIN" value={report.vin} />
          <InfoRow label="Reported At" value={new Date(report.timestamp).toLocaleString()} />
          <InfoRow label="Location Description" value={report.locationDescription} />
          <InfoRow label="Make" value={report.make} />
          <InfoRow label="Model" value={report.model} />
          <InfoRow label="Color" value={report.color} />
          <div className="py-3">
             <dt className="text-sm font-medium text-gray-400 mb-2">Submitted VIN Photo</dt>
             <dd><img src={`data:image/png;base64,${report.vinPhotoBase64}`} alt="VIN Photo" className="rounded-lg max-h-48" /></dd>
          </div>
          {mapUrl && (
             <div className="py-3">
                <dt className="text-sm font-medium text-gray-400 mb-2">Reported Location</dt>
                <dd>
                    <iframe
                        width="100%"
                        height="300"
                        className="rounded-lg border border-gray-600"
                        loading="lazy"
                        allowFullScreen
                        src={mapUrl}
                    ></iframe>
                </dd>
            </div>
          )}
        </dl>
      </div>
      <div className="px-6 py-4 bg-gray-800 flex flex-col sm:flex-row gap-4 justify-end">
        <button onClick={() => alert("In-app messaging coming soon!")} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            Contact Reporter
        </button>
        <button onClick={onNewSearch} className="w-full sm:w-auto bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            New Search
        </button>
      </div>
    </div>
  );
};

export default ReportView;
