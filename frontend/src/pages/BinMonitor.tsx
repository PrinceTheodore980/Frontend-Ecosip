import React, { useState, useMemo } from 'react';
import { 
  Trash2, 
  MapPin, 
  Hash, 
  Clock, 
  Settings2,
  AlertTriangle,
  CheckCircle2,
  LayoutGrid,
  List
} from 'lucide-react';
import { mockBins } from '../api/mockData';
import type { BinStatus } from '../types';

// Extend mock data to have enough bins for a grid/table demo
const extendedBins: BinStatus[] = [
  ...mockBins,
  { id: 'b5', locationName: 'Student Union - Plaza', fillPercentage: 15, lastUpdated: new Date().toISOString(), status: 'normal' },
  { id: 'b6', locationName: 'Sports Complex Main', fillPercentage: 92, lastUpdated: new Date(Date.now() - 1000 * 60 * 30).toISOString(), status: 'critical' },
  { id: 'b7', locationName: 'Admin Building', fillPercentage: 78, lastUpdated: new Date(Date.now() - 1000 * 60 * 15).toISOString(), status: 'warning' },
  { id: 'b8', locationName: 'Engineering Wing A', fillPercentage: 45, lastUpdated: new Date().toISOString(), status: 'normal' },
  { id: 'b9', locationName: 'Engineering Wing B', fillPercentage: 88, lastUpdated: new Date().toISOString(), status: 'warning' },
];

// Circular progress gauge component
const FillGauge: React.FC<{ percentage: number; size?: number }> = ({ percentage, size = 120 }) => {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  const getColor = (p: number) => {
    if (p >= 90) return 'var(--danger)';
    if (p >= 75) return 'var(--warning)';
    return 'var(--success)';
  };

  const color = getColor(percentage);

  return (
    <div className="relative flex items-center justify-center font-bold" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--bg-surface)"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="transition-colors duration-300"
        />
        {/* Fill track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      {/* Percentage text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[var(--text-primary)]">
        <span className="text-2xl">{percentage}%</span>
        {percentage >= 90 && <AlertTriangle className="w-4 h-4 mt-1 text-[var(--danger)] animate-pulse" />}
      </div>
    </div>
  );
};

export const BinMonitor: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [requestedBins, setRequestedBins] = useState<Set<string>>(new Set());

  // Handle mock collection request
  const handleRequestCollection = (binId: string) => {
    setRequestedBins(prev => {
      const newSet = new Set(prev);
      newSet.add(binId);
      return newSet;
    });
  };

  // Summaries
  const summary = useMemo(() => {
    return {
      normal: extendedBins.filter(b => b.status === 'normal').length,
      warning: extendedBins.filter(b => b.status === 'warning').length,
      critical: extendedBins.filter(b => b.status === 'critical').length,
      total: extendedBins.length
    };
  }, []);

  const getStatusBadge = (status: BinStatus['status']) => {
    switch (status) {
      case 'critical':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/20 animate-pulse">Critical</span>;
      case 'warning':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20">Warning</span>;
      case 'normal':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20">Normal</span>;
    }
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      
      {/* Top Section: Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-5 shadow-sm flex items-center justify-between border-t-4 border-t-[var(--danger)] transition-transform hover:-translate-y-1 duration-200">
           <div>
             <p className="text-sm font-medium text-[var(--text-secondary)] mb-1 flex items-center">
               <AlertTriangle className="w-4 h-4 mr-1.5 text-[var(--danger)]" />
               Critical Bins (&gt;90%)
             </p>
             <p className="text-4xl font-bold text-[var(--text-primary)] mt-2">{summary.critical}</p>
           </div>
           <div className="w-16 h-16 rounded-full border-4 border-[var(--danger)]/20 flex items-center justify-center">
             <span className="text-lg font-bold text-[var(--danger)]">{Math.round((summary.critical / summary.total) * 100)}%</span>
           </div>
        </div>

        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-5 shadow-sm flex items-center justify-between border-t-4 border-t-[var(--warning)] transition-transform hover:-translate-y-1 duration-200">
           <div>
             <p className="text-sm font-medium text-[var(--text-secondary)] mb-1 flex items-center">
               <Settings2 className="w-4 h-4 mr-1.5 text-[var(--warning)]" />
               Warning Bins (75-89%)
             </p>
             <p className="text-4xl font-bold text-[var(--text-primary)] mt-2">{summary.warning}</p>
           </div>
           <div className="w-16 h-16 rounded-full border-4 border-[var(--warning)]/20 flex items-center justify-center">
             <span className="text-lg font-bold text-[var(--warning)]">{Math.round((summary.warning / summary.total) * 100)}%</span>
           </div>
        </div>

        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-5 shadow-sm flex items-center justify-between border-t-4 border-t-[var(--success)] transition-transform hover:-translate-y-1 duration-200">
           <div>
             <p className="text-sm font-medium text-[var(--text-secondary)] mb-1 flex items-center">
               <CheckCircle2 className="w-4 h-4 mr-1.5 text-[var(--success)]" />
               Normal Bins (&lt;75%)
             </p>
             <p className="text-4xl font-bold text-[var(--text-primary)] mt-2">{summary.normal}</p>
           </div>
           <div className="w-16 h-16 rounded-full border-4 border-[var(--success)]/20 flex items-center justify-center">
             <span className="text-lg font-bold text-[var(--success)]">{Math.round((summary.normal / summary.total) * 100)}%</span>
           </div>
        </div>

      </div>

      {/* Controls */}
      <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)] pb-4">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">All Managed Bins</h3>
        
        <div className="flex bg-[var(--bg-surface)] p-1 rounded-lg border border-[var(--border-color)]">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md flex items-center transition-colors ${viewMode === 'grid' ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-md flex items-center transition-colors ${viewMode === 'table' ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
            title="Table View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content Areas */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {extendedBins.map((bin) => {
            const isRequested = requestedBins.has(bin.id);
            const needsAttention = bin.status !== 'normal';

            return (
              <div key={bin.id} className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col hover:border-[var(--text-muted)] transition-colors">
                {/* Header */}
                <div className="p-4 border-b border-[var(--border-color)] flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)] flex items-center truncate max-w-[180px]" title={bin.locationName}>
                      <MapPin className="w-4 h-4 mr-1.5 text-[var(--text-secondary)] shrink-0" />
                      <span className="truncate">{bin.locationName}</span>
                    </h4>
                    <p className="text-xs font-mono text-[var(--text-muted)] flex items-center mt-1">
                      <Hash className="w-3 h-3 mr-1" />
                      ID: {bin.id}
                    </p>
                  </div>
                  {getStatusBadge(bin.status)}
                </div>

                {/* Gauge Area */}
                <div className="p-6 flex justify-center bg-[var(--bg-surface)]/30 py-8 relative">
                   <FillGauge percentage={bin.fillPercentage} />
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-[var(--border-color)] flex flex-col gap-3 mt-auto">
                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      Updated:
                    </span>
                    <span className="font-medium">{new Date(bin.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  
                  <button 
                    onClick={() => handleRequestCollection(bin.id)}
                    disabled={isRequested || !needsAttention}
                    className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                      isRequested 
                        ? 'bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-color)] cursor-not-allowed' 
                        : needsAttention
                          ? 'bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)] shadow-sm'
                          : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-color)] opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{isRequested ? 'Collection Requested' : 'Request Collection'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-surface)] border-b border-[var(--border-color)]">
                  <th className="py-4 px-6 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Location & ID</th>
                  <th className="py-4 px-6 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Fill Level</th>
                  <th className="py-4 px-6 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Last Updated</th>
                  <th className="py-4 px-6 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {extendedBins.sort((a,b) => b.fillPercentage - a.fillPercentage).map((bin) => {
                  const isRequested = requestedBins.has(bin.id);
                  const needsAttention = bin.status !== 'normal';
                  
                  return (
                    <tr key={bin.id} className="hover:bg-[var(--bg-surface)]/50 transition-colors">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="font-semibold text-[var(--text-primary)]">{bin.locationName}</div>
                        <div className="text-xs text-[var(--text-muted)] font-mono mt-0.5">ID: {bin.id}</div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        {getStatusBadge(bin.status)}
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="flex items-center min-w-[120px]">
                          <div className="w-full bg-[var(--bg-surface)] rounded-full h-2 mr-3 border border-[var(--border-color)]">
                            <div 
                              className={`h-2 rounded-full ${bin.fillPercentage >= 90 ? 'bg-[var(--danger)]' : bin.fillPercentage >= 75 ? 'bg-[var(--warning)]' : 'bg-[var(--success)]'}`}
                              style={{ width: `${bin.fillPercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-bold text-[var(--text-primary)] w-9">{bin.fillPercentage}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap text-sm text-[var(--text-secondary)]">
                        {new Date(bin.lastUpdated).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap text-right">
                        <button 
                          onClick={() => handleRequestCollection(bin.id)}
                          disabled={isRequested || !needsAttention}
                          className={`text-sm font-medium px-4 py-1.5 rounded-lg transition-colors border ${
                            isRequested 
                              ? 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-color)] cursor-not-allowed'
                              : needsAttention
                                ? 'bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border-[var(--accent-primary)]/20 hover:bg-[var(--accent-primary)] hover:text-white'
                                : 'bg-transparent text-[var(--text-muted)] border-transparent opacity-50 cursor-not-allowed'
                          }`}
                        >
                          {isRequested ? 'Requested' : 'Request'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
