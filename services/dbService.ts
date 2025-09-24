
import { VehicleReport } from '../types';

const REPORTS_KEY = 'vin_reports';
const OFFLINE_QUEUE_KEY = 'offline_reports_queue';

// --- Helper Functions ---

const getReports = (): VehicleReport[] => {
  try {
    const reportsJson = localStorage.getItem(REPORTS_KEY);
    return reportsJson ? JSON.parse(reportsJson) : [];
  } catch (error) {
    console.error("Error reading reports from localStorage:", error);
    return [];
  }
};

const saveReports = (reports: VehicleReport[]) => {
  try {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
  } catch (error) {
    console.error("Error saving reports to localStorage:", error);
  }
};

// --- Public API ---

// Simulates saving a report to a remote server
const saveReportToServer = async (report: VehicleReport): Promise<void> => {
  console.log('Simulating saving report to server:', report);
  // In a real app, this would be an actual API call (e.g., fetch, axios).
  // For demonstration, we'll just add it to our local "database".
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network latency
  
  const reports = getReports();
  reports.push(report);
  saveReports(reports);
};


export const addReport = async (report: VehicleReport, isOnline: boolean): Promise<void> => {
  if (isOnline) {
    await saveReportToServer(report);
  } else {
    // Queue for later sync
    const queue = getOfflineQueue();
    queue.push(report);
    saveOfflineQueue(queue);
    console.log('Report saved to offline queue.');
    // Optionally, save to local reports immediately for offline viewing by the reporter.
    const reports = getReports();
    reports.push(report);
    saveReports(reports);
  }
};

export const findReportByVin = async (vin: string): Promise<VehicleReport | null> => {
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulate search latency
    const reports = getReports();
    const found = reports.find(report => report.vin.toUpperCase() === vin.toUpperCase());
    return found || null;
};

// --- Offline Syncing Logic ---

const getOfflineQueue = (): VehicleReport[] => {
  try {
    const queueJson = localStorage.getItem(OFFLINE_QUEUE_KEY);
    return queueJson ? JSON.parse(queueJson) : [];
  } catch (error) {
    console.error("Error reading offline queue from localStorage:", error);
    return [];
  }
};

const saveOfflineQueue = (queue: VehicleReport[]) => {
  try {
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  } catch (error) {
    console.error("Error saving offline queue to localStorage:", error);
  }
};

export const syncOfflineReports = async (): Promise<number> => {
  const queue = getOfflineQueue();
  if (queue.length === 0) {
    return 0;
  }

  console.log(`Syncing ${queue.length} offline reports...`);
  
  // In a real app, you would send these to a bulk-upload endpoint.
  // Here we process them one by one.
  for (const report of queue) {
    try {
      // We don't need to save it again, as it was already added to the main DB
      // on submission for offline viewing. This step is just simulating the server POST.
      await new Promise(resolve => setTimeout(resolve, 500)); 
      console.log(`Synced report for VIN: ${report.vin}`);
    } catch (error) {
      console.error(`Failed to sync report for VIN: ${report.vin}`, error);
      // If one fails, you might want to stop or retry later.
      // For simplicity, we continue.
    }
  }

  // Clear the queue after successful sync
  saveOfflineQueue([]);
  console.log('Offline queue cleared.');
  return queue.length;
};
