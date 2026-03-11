export type WasteCategory = "Plastic" | "Metal" | "Glass" | "Paper" | "BioHazard";

export interface WasteDetection {
  id: string;
  category: WasteCategory;
  timestamp: string;
  binId: string;
  locationName: string;
  confidence: number;
  contaminated: boolean;
}

export interface BinStatus {
  id: string;
  locationName: string;
  fillPercentage: number;
  lastUpdated: string;
  status: "normal" | "warning" | "critical";
}

export interface ContaminationAlert {
  id: string;
  binId: string;
  locationName: string;
  timestamp: string;
  severity: "low" | "medium" | "high";
  status: "open" | "resolved";
  description: string;
}

export interface DashboardStats {
  totalDetectionsToday: number;
  contaminationAlertsOpen: number;
  binsNearFull: number;
  activeCameras: number;
  wasteCategoryCounts: Record<WasteCategory, number>;
}
