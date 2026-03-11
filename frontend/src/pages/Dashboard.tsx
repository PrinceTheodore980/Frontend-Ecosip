import React, { useState, useEffect, useMemo } from 'react';
import { 
  Zap, 
  AlertTriangle, 
  Trash2, 
  Camera, 
  CheckCircle2, 
  XCircle,
  Clock
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

import { mockStats, mockBins, mockDetections, mockAlerts } from '../api/mockData';
import type { WasteCategory } from '../types';

export const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate network data fetching
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // --- ROW 1: Stats Cards --- //
  const statCards = [
    {
      title: 'Total Detections Today',
      value: mockStats.totalDetectionsToday.toLocaleString(),
      subtitle: '+12% from yesterday',
      icon: Zap,
      accent: 'var(--success)', // Green
    },
    {
      title: 'Open Contamination Alerts',
      value: mockStats.contaminationAlertsOpen,
      subtitle: 'Requires immediate action',
      icon: AlertTriangle,
      accent: 'var(--danger)', // Red
    },
    {
      title: 'Bins Near Full',
      value: mockStats.binsNearFull,
      subtitle: '> 85% capacity',
      icon: Trash2,
      accent: 'var(--warning)', // Amber
    },
    {
      title: 'Active Cameras',
      value: mockStats.activeCameras,
      subtitle: 'All feeds operational',
      icon: Camera,
      accent: '#3b82f6', // Blue (Tailwind text-blue-500)
    },
  ];

  // --- ROW 2: Left: Bar Chart Data --- //
  const chartData = useMemo(() => {
    return Object.entries(mockStats.wasteCategoryCounts).map(([name, value]) => ({
      name,
      value
    }));
  }, []);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Plastic': return '#3b82f6'; // Blue
      case 'Metal': return '#a855f7'; // Purple
      case 'Glass': return '#06b6d4'; // Cyan
      case 'Paper': return '#f59e0b'; // Amber
      case 'BioHazard': return '#ef4444'; // Red
      default: return '#94a3b8'; // Slate
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return <span className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/20">High</span>;
      case 'medium':
        return <span className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20">Medium</span>;
      case 'low':
        return <span className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20">Low</span>;
      default:
        return null;
    }
  };

  const getCategoryBadge = (category: WasteCategory) => {
    const color = getCategoryColor(category);
    return (
      <span 
        className="px-2.5 py-1 rounded-full text-xs font-medium border"
        style={{ backgroundColor: `${color}15`, color: color, borderColor: `${color}30` }}
      >
        {category}
      </span>
    );
  };

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 90) return 'var(--danger)';
    if (percentage >= 75) return 'var(--warning)';
    return 'var(--success)';
  };

  const getProgressBgColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-[var(--danger)]';
    if (percentage >= 75) return 'bg-[var(--warning)]';
    return 'bg-[var(--success)]';
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      
      {/* ROW 1: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div 
            key={idx} 
            className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-5 shadow-sm relative overflow-hidden"
          >
            {/* Left Accent Bar */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-1" 
              style={{ backgroundColor: card.accent }} 
            />
            
            {isLoading ? (
              <div className="animate-pulse flex flex-col h-full justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-4 bg-[var(--bg-surface)] rounded w-1/2"></div>
                  <div className="h-8 w-8 bg-[var(--bg-surface)] rounded-lg"></div>
                </div>
                <div>
                  <div className="h-8 bg-[var(--bg-surface)] rounded w-1/3 mb-2"></div>
                  <div className="h-3 bg-[var(--bg-surface)] rounded w-2/3"></div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-medium text-[var(--text-secondary)]">
                    {card.title}
                  </h3>
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${card.accent}15`, color: card.accent }}
                  >
                    <card.icon className="w-5 h-5" />
                  </div>
                </div>
                
                <div>
                  <p className="text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                    {card.value}
                  </p>
                  <p className="text-sm mt-1 text-[var(--text-muted)]">
                    {card.subtitle}
                  </p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* ROW 2: Charts and Bin Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Bar Chart */}
        <div className="lg:col-span-2 bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-6 shadow-sm flex flex-col">
          <h3 className="text-base font-semibold text-[var(--text-primary)] mb-6">
            Waste Breakdown Today
          </h3>
          <div className="flex-1 min-h-[300px] h-full">
            {isLoading ? (
              <div className="w-full h-full flex items-end justify-between space-x-4 animate-pulse pt-8 pb-4 px-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="bg-[var(--bg-surface)] w-full rounded-t-md opacity-70" style={{ height: `${Math.random() * 50 + 30}%` }}></div>
                ))}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'var(--text-secondary)', fontSize: 13 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'var(--text-secondary)', fontSize: 13 }}
                  />
                  <Tooltip 
                    cursor={{ fill: 'var(--border-color)', opacity: 0.4 }}
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-surface)', 
                      borderColor: 'var(--border-color)',
                      borderRadius: '8px',
                      color: 'var(--text-primary)'
                    }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={60}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getCategoryColor(entry.name)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Right: Bin Status */}
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Live Bin Status
            </h3>
            <span className="text-xs font-medium bg-[var(--bg-surface)] px-2.5 py-1 rounded-md text-[var(--text-secondary)] border border-[var(--border-color)]">
              Top 4 Active
            </span>
          </div>
          
          <div className="space-y-6 flex-1">
            {isLoading ? (
              [1, 2, 3, 4].map(i => (
                <div key={i} className="animate-pulse space-y-2 mt-4">
                  <div className="flex justify-between">
                    <div className="h-4 bg-[var(--bg-surface)] rounded w-2/3"></div>
                    <div className="h-4 bg-[var(--bg-surface)] rounded w-10"></div>
                  </div>
                  <div className="w-full h-2.5 bg-[var(--bg-surface)] rounded-full"></div>
                </div>
              ))
            ) : (
              mockBins.map((bin) => (
                <div key={bin.id} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-medium text-[var(--text-primary)] truncate max-w-[150px]">
                      {bin.locationName}
                    </span>
                    <span 
                      className="text-sm font-bold"
                      style={{ color: getPercentageColor(bin.fillPercentage) }}
                    >
                      {bin.fillPercentage}%
                    </span>
                  </div>
                  {/* Progress Bar Track */}
                  <div className="w-full h-2.5 bg-[var(--bg-surface)] rounded-full overflow-hidden border border-[var(--border-color)]">
                    {/* Progress Bar Fill */}
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ease-out ${getProgressBgColor(bin.fillPercentage)}`}
                      style={{ width: `${bin.fillPercentage}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ROW 3: Recent Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Recent Detections Table */}
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-[var(--border-color)] flex justify-between items-center">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Recent Detections
            </h3>
            <button className="text-sm text-[var(--accent-primary)] hover:text-[var(--accent-hover)] font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-surface)] border-b border-[var(--border-color)]">
                  <th className="py-3 px-5 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Category</th>
                  <th className="py-3 px-5 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Location</th>
                  <th className="py-3 px-5 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Confidence</th>
                  <th className="py-3 px-5 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {isLoading ? (
                  [1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className="animate-pulse">
                      <td className="py-4 px-5"><div className="h-6 w-16 bg-[var(--bg-surface)] rounded-full"></div></td>
                      <td className="py-4 px-5"><div className="h-4 w-32 bg-[var(--bg-surface)] rounded"></div></td>
                      <td className="py-4 px-5"><div className="h-4 w-12 bg-[var(--bg-surface)] rounded"></div></td>
                      <td className="py-4 px-5"><div className="h-4 w-20 bg-[var(--bg-surface)] rounded"></div></td>
                    </tr>
                  ))
                ) : mockDetections.length > 0 ? (
                  mockDetections.slice(0, 5).map((det) => (
                    <tr key={det.id} className="hover:bg-[var(--bg-surface)]/50 transition-colors">
                      <td className="py-3 px-5 whitespace-nowrap">
                        {getCategoryBadge(det.category)}
                      </td>
                      <td className="py-3 px-5 text-sm text-[var(--text-primary)]">
                        {det.locationName}
                      </td>
                      <td className="py-3 px-5 text-sm font-mono text-[var(--text-secondary)]">
                        {(det.confidence * 100).toFixed(0)}%
                      </td>
                      <td className="py-3 px-5 whitespace-nowrap">
                        {det.contaminated ? (
                          <div className="flex items-center space-x-1.5 text-[var(--danger)]">
                            <XCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">Contaminated</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-1.5 text-[var(--success)]">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="text-sm font-medium">Clean</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-[var(--text-muted)]">
                      <CheckCircle2 className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      No recent detections found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Open Alerts List */}
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm flex flex-col overflow-hidden">
          <div className="p-5 border-b border-[var(--border-color)] flex justify-between items-center">
            <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center">
              Active Alerts
              <span className="ml-2 bg-[var(--danger)] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {mockAlerts.filter(a => a.status === 'open').length}
              </span>
            </h3>
            <button className="text-sm text-[var(--accent-primary)] hover:text-[var(--accent-hover)] font-medium transition-colors">
              Manage
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {mockAlerts.length > 0 ? (
              <div className="divide-y divide-[var(--border-color)]">
                {mockAlerts.map((alert) => (
                  <div 
                    key={alert.id} 
                    className={`p-5 transition-colors ${alert.status === 'open' ? 'hover:bg-[var(--bg-surface)]/80' : 'opacity-60 hover:opacity-100 bg-[var(--bg-surface)]/30'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-2">
                        {getSeverityBadge(alert.severity)}
                        <span className="font-semibold text-sm text-[var(--text-primary)]">{alert.locationName}</span>
                      </div>
                      <span className="text-xs text-[var(--text-muted)] flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-1.5">
                      {alert.description}
                    </p>
                    {alert.status === 'resolved' && (
                      <div className="mt-3 flex items-center text-xs text-[var(--success)] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Resolved
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-[var(--text-muted)] py-12">
                <CheckCircle2 className="w-12 h-12 mb-3 text-[var(--success)] opacity-50" />
                <p>No active alerts. All systems normal.</p>
              </div>
            )}
          </div>
        </div>
        
      </div>
      
    </div>
  );
};
