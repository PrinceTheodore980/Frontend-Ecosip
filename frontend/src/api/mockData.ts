import type { WasteDetection, BinStatus, ContaminationAlert, DashboardStats } from '../types/index';

export const mockDetections: WasteDetection[] = [
  { id: 'd1', category: 'Plastic', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), binId: 'b1', locationName: 'Main Campus East', confidence: 0.95, contaminated: false },
  { id: 'd2', category: 'Paper', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), binId: 'b2', locationName: 'Cafeteria North', confidence: 0.88, contaminated: false },
  { id: 'd3', category: 'BioHazard', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), binId: 'b1', locationName: 'Main Campus East', confidence: 0.99, contaminated: true },
  { id: 'd4', category: 'Metal', timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), binId: 'b3', locationName: 'Library West', confidence: 0.92, contaminated: false },
  { id: 'd5', category: 'Glass', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), binId: 'b2', locationName: 'Cafeteria North', confidence: 0.85, contaminated: true }
];

export const mockBins: BinStatus[] = [
  { id: 'b1', locationName: 'Main Campus East', fillPercentage: 45, lastUpdated: new Date().toISOString(), status: 'normal' },
  { id: 'b2', locationName: 'Cafeteria North', fillPercentage: 85, lastUpdated: new Date().toISOString(), status: 'warning' },
  { id: 'b3', locationName: 'Library West', fillPercentage: 95, lastUpdated: new Date().toISOString(), status: 'critical' },
  { id: 'b4', locationName: 'Science Block', fillPercentage: 20, lastUpdated: new Date().toISOString(), status: 'normal' }
];

export const mockAlerts: ContaminationAlert[] = [
  { id: 'a1', binId: 'b1', locationName: 'Main Campus East', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), severity: 'high', status: 'open', description: 'BioHazard material detected in general waste.' },
  { id: 'a2', binId: 'b2', locationName: 'Cafeteria North', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), severity: 'medium', status: 'resolved', description: 'Glass disposed in paper bin.' }
];

export const mockStats: DashboardStats = {
  totalDetectionsToday: 1245,
  contaminationAlertsOpen: 3,
  binsNearFull: 2,
  activeCameras: 12,
  wasteCategoryCounts: {
    Plastic: 450,
    Paper: 380,
    Metal: 210,
    Glass: 180,
    BioHazard: 25
  }
};
