import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Video, 
  RefreshCcw, 
  Wifi, 
  WifiOff,
  Clock,
  Zap
} from 'lucide-react';
import { mockDetections } from '../api/mockData';
import type { WasteDetection } from '../types';

// Extend mock data to represent cameras conceptually linked to bins
const mockCameras = [
  { id: 'cam-1', name: 'Main Campus East - Cam A', status: 'online', binId: 'b1', lastDetection: 'Plastic', lastDetectionTime: '2s ago' },
  { id: 'cam-2', name: 'Main Campus East - Cam B', status: 'online', binId: 'b1', lastDetection: 'BioHazard', lastDetectionTime: '5m ago' },
  { id: 'cam-3', name: 'Cafeteria North - Entrance', status: 'online', binId: 'b2', lastDetection: 'Paper', lastDetectionTime: '12m ago' },
  { id: 'cam-4', name: 'Cafeteria North - Exit', status: 'offline', binId: 'b2', lastDetection: 'Glass', lastDetectionTime: '1h ago' },
  { id: 'cam-5', name: 'Library West - Main', status: 'online', binId: 'b3', lastDetection: 'Metal', lastDetectionTime: '45m ago' },
  { id: 'cam-6', name: 'Science Block - Lab 1', status: 'online', binId: 'b4', lastDetection: 'None', lastDetectionTime: '--' },
  { id: 'cam-7', name: 'Science Block - Lab 2', status: 'online', binId: 'b4', lastDetection: 'Plastic', lastDetectionTime: '10m ago' },
  { id: 'cam-8', name: 'Student Union - Plaza', status: 'online', binId: 'b5', lastDetection: 'Paper', lastDetectionTime: '1m ago' },
];

export const LiveFeed: React.FC = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [liveDetections, setLiveDetections] = useState<WasteDetection[]>(mockDetections.slice(0, 8)); // Local copy for simulation

  const onlineCount = mockCameras.filter(c => c.status === 'online').length;
  const offlineCount = mockCameras.filter(c => c.status === 'offline').length;

  // Simulate incoming detections
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random category and location
      const categories = ['Plastic', 'Metal', 'Glass', 'Paper', 'BioHazard'] as const;
      const category = categories[Math.floor(Math.random() * categories.length)];
      
      const newDetection: WasteDetection = {
        id: `d-${Date.now()}`,
        category,
        timestamp: new Date().toISOString(),
        binId: 'b1',
        locationName: mockCameras[Math.floor(Math.random() * mockCameras.length)].name,
        confidence: 0.85 + Math.random() * 0.14, // 85% to 99%
        contaminated: Math.random() > 0.8
      };

      setLiveDetections(prev => [newDetection, ...prev].slice(0, 15)); // Keep last 15
    }, 5000); // Every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Plastic': return '#3b82f6';
      case 'Metal': return '#a855f7';
      case 'Glass': return '#06b6d4';
      case 'Paper': return '#f59e0b';
      case 'BioHazard': return '#ef4444';
      default: return '#94a3b8';
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] animate-in fade-in duration-500">
      
      {/* Top Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)] relative inline-flex items-center">
            <span className="flex h-3 w-3 relative mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--danger)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--danger)]"></span>
            </span>
            Live Camera Matrix
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1 flex items-center">
            <span className="text-[var(--success)] font-medium">{onlineCount} Active</span>
            <span className="mx-2">•</span>
            {offlineCount > 0 ? (
              <span className="text-[var(--danger)] font-medium">{offlineCount} Offline</span>
            ) : (
              <span>0 Offline</span>
            )}
            <span className="mx-2">•</span>
            System functioning normally
          </p>
        </div>
        
        <button 
          onClick={handleRefresh}
          className="flex items-center space-x-2 px-4 py-2 bg-[var(--bg-surface)] hover:bg-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg border border-[var(--border-color)] transition-colors text-sm font-medium"
        >
          <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Refresh All</span>
        </button>
      </div>

      <div className="flex flex-1 gap-6 min-h-0">
        
        {/* Main Grid: Cameras */}
        <div className="flex-1 overflow-y-auto pb-4 pr-2 custom-scrollbar">
          {mockCameras.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {mockCameras.map((cam) => {
                const isOnline = cam.status === 'online';
                return (
                  <div 
                    key={cam.id} 
                    className={`bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] overflow-hidden transition-all duration-300 ${
                      !isOnline ? 'opacity-60 grayscale-[0.5]' : 'hover:border-[var(--accent-primary)]/50 hover:shadow-lg hover:shadow-[var(--accent-primary)]/5'
                    }`}
                  >
                    {/* Video Area Placeholder */}
                    <div className="aspect-video bg-black relative flex items-center justify-center group">
                      {/* Noise texture overlay for realism */}
                      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
                      
                      {isOnline ? (
                        <Video className="w-12 h-12 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <WifiOff className="w-10 h-10 text-[var(--danger)]/50" />
                      )}

                      {/* Live Badge */}
                      <div className="absolute top-3 right-3 flex items-center bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
                        {isOnline ? (
                          <>
                            <div className="w-2 h-2 rounded-full bg-[var(--danger)] mr-2 animate-pulse shadow-[0_0_8px_var(--danger)]" />
                            <span className="text-[10px] font-bold text-white tracking-widest uppercase">Live</span>
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 rounded-full bg-[var(--text-muted)] mr-2" />
                            <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Offline</span>
                          </>
                        )}
                      </div>
                      
                      {/* Camera Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-8">
                        <div className="flex items-center text-white/90">
                          <Camera className="w-4 h-4 mr-2" />
                          <span className="text-sm font-semibold truncate shadow-sm">{cam.name}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="p-3 bg-[var(--bg-surface)] flex justify-between items-center text-xs border-t border-[var(--border-color)]">
                      <div className="flex items-center space-x-2">
                         {isOnline ? (
                           <Wifi className="w-3.5 h-3.5 text-[var(--success)]" />
                         ) : (
                           <WifiOff className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                         )}
                         <span className={isOnline ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}>
                           {isOnline ? 'Connected (5ms ping)' : 'Connection Lost'}
                         </span>
                      </div>
                      {isOnline && cam.lastDetection !== 'None' && (
                        <div className="flex items-center text-[var(--text-secondary)]">
                          <Clock className="w-3.5 h-3.5 mr-1" />
                          Last: {cam.lastDetection}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-[var(--text-muted)] py-12 bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)]">
              <Video className="w-12 h-12 mb-3 opacity-50" />
              <p>No active cameras connected to the system.</p>
            </div>
          )}
        </div>

        {/* Right Sidebar: Live Detection Feed */}
        <div className="w-80 bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm flex flex-col hidden xl:flex overflow-hidden">
          
          <div className="p-4 border-b border-[var(--border-color)] bg-[var(--bg-surface)] flex justify-between items-center">
            <h3 className="font-semibold text-sm text-[var(--text-primary)] flex items-center">
              <Zap className="w-4 h-4 mr-2 text-[var(--accent-primary)]" />
              Latest Detections
            </h3>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--success)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--success)]"></span>
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-2 relative">
            <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[var(--bg-card)] to-transparent z-10 pointer-events-none"></div>
            
            {liveDetections.length > 0 ? (
              liveDetections.map((det, index) => {
                const color = getCategoryColor(det.category);
                return (
                  <div 
                    key={det.id}
                    className={`p-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] hover:bg-[var(--bg-main)] transition-all duration-300 transform origin-top
                      ${index === 0 ? 'animate-in slide-in-from-top-4 fade-in font-bold border-[var(--accent-primary)]/30 ring-1 ring-[var(--accent-primary)]/20' : ''}
                    `}
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <span 
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border`}
                        style={{ backgroundColor: `${color}15`, color: color, borderColor: `${color}30` }}
                      >
                        {det.category}
                      </span>
                      <span className="text-[10px] text-[var(--text-muted)]">
                        {new Date(det.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>
                    
                    <div className="text-sm text-[var(--text-primary)] font-medium truncate mb-1">
                      {det.locationName}
                    </div>
                    
                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center">
                        <div className="w-full bg-[var(--bg-main)] rounded-full h-1.5 w-16 mr-2 border border-[var(--border-color)]">
                          <div 
                            className="bg-[var(--accent-primary)] h-1.5 rounded-full" 
                            style={{ width: `${det.confidence * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-mono text-[var(--text-secondary)]">
                          {(det.confidence * 100).toFixed(1)}% Conf
                        </span>
                      </div>
                      
                      {det.contaminated && (
                        <span className="text-[10px] text-[var(--danger)] font-medium flex items-center">
                          Contaminated
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-[var(--text-muted)] py-8 px-4 text-center">
                <Zap className="w-8 h-8 mb-2 opacity-50 text-[var(--text-muted)]" />
                <p className="text-sm">No live detections at this time.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
