import React, { useState, useMemo } from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Filter, 
  Clock, 
  MapPin, 
  Hash
} from 'lucide-react';
import { mockAlerts } from '../api/mockData';
import type { ContaminationAlert } from '../types';

export const ContaminationAlerts: React.FC = () => {
  // Local state for interactive alerts
  const [alerts, setAlerts] = useState<ContaminationAlert[]>(() => {
    // Generate some extra mock data for demonstration
    const extraAlerts = [
      { id: 'a3', binId: 'b3', locationName: 'Library West', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), severity: 'low', status: 'open', description: 'Plastic detected in BioHazard bin.' } as ContaminationAlert,
      { id: 'a4', binId: 'b4', locationName: 'Science Block', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), severity: 'high', status: 'open', description: 'Multiple foreign objects detected.' } as ContaminationAlert,
      ...mockAlerts
    ];
    return extraAlerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  });

  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  // Mark an alert as resolved locally
  const handleResolve = (id: string) => {
    setAlerts(prev => prev.map(a => 
      a.id === id ? { ...a, status: 'resolved' as const } : a
    ));
  };

  // Filtered and sorted alerts
  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      const matchStatus = statusFilter === 'all' || alert.status === statusFilter;
      const matchSeverity = severityFilter === 'all' || alert.severity === severityFilter;
      return matchStatus && matchSeverity;
    });
  }, [alerts, statusFilter, severityFilter]);

  // Summary counts
  const summary = useMemo(() => {
    const openAlerts = alerts.filter(a => a.status === 'open');
    return {
      totalOpen: openAlerts.length,
      high: openAlerts.filter(a => a.severity === 'high').length,
      medium: openAlerts.filter(a => a.severity === 'medium').length,
      low: openAlerts.filter(a => a.severity === 'low').length,
    };
  }, [alerts]);

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'high':
        return { color: 'var(--danger)', bg: 'var(--danger)', border: 'bg-[var(--danger)]', bgAlpha: 'bg-[var(--danger)]/10', textBadge: 'text-[var(--danger)]' };
      case 'medium':
        return { color: 'var(--warning)', bg: 'var(--warning)', border: 'bg-[var(--warning)]', bgAlpha: 'bg-[var(--warning)]/10', textBadge: 'text-[var(--warning)]' };
      case 'low':
        return { color: '#3b82f6', bg: '#3b82f6', border: 'bg-blue-500', bgAlpha: 'bg-blue-500/10', textBadge: 'text-blue-500' };
      default:
        return { color: 'var(--text-muted)', bg: 'var(--text-muted)', border: 'bg-[var(--border-color)]', bgAlpha: 'bg-[var(--bg-surface)]', textBadge: 'text-[var(--text-muted)]' };
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      
      {/* Top Section: Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4 shadow-sm flex items-center justify-between col-span-1 border-l-4 border-l-[var(--text-secondary)]">
           <div>
             <p className="text-sm font-medium text-[var(--text-muted)] mb-1">Total Open Alerts</p>
             <p className="text-3xl font-bold text-[var(--text-primary)]">{summary.totalOpen}</p>
           </div>
           <div className="p-3 bg-[var(--bg-surface)] rounded-lg">
             <AlertTriangle className="w-6 h-6 text-[var(--text-secondary)]" />
           </div>
        </div>

        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4 shadow-sm flex items-center justify-between col-span-1 border-l-4 border-l-[var(--danger)]">
           <div>
             <p className="text-sm font-medium text-[var(--text-muted)] mb-1">High Severity</p>
             <p className="text-3xl font-bold text-[var(--text-primary)]">{summary.high}</p>
           </div>
           <div className="p-3 bg-[var(--danger)]/10 rounded-lg">
             <AlertTriangle className="w-6 h-6 text-[var(--danger)]" />
           </div>
        </div>

        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4 shadow-sm flex items-center justify-between col-span-1 border-l-4 border-l-[var(--warning)]">
           <div>
             <p className="text-sm font-medium text-[var(--text-muted)] mb-1">Medium Severity</p>
             <p className="text-3xl font-bold text-[var(--text-primary)]">{summary.medium}</p>
           </div>
           <div className="p-3 bg-[var(--warning)]/10 rounded-lg">
             <AlertTriangle className="w-6 h-6 text-[var(--warning)]" />
           </div>
        </div>

        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4 shadow-sm flex items-center justify-between col-span-1 border-l-4 border-l-blue-500">
           <div>
             <p className="text-sm font-medium text-[var(--text-muted)] mb-1">Low Severity</p>
             <p className="text-3xl font-bold text-[var(--text-primary)]">{summary.low}</p>
           </div>
           <div className="p-3 bg-blue-500/10 rounded-lg">
             <AlertTriangle className="w-6 h-6 text-blue-500" />
           </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Status Filters */}
        <div className="flex items-center space-x-1.5 bg-[var(--bg-surface)] p-1 rounded-lg border border-[var(--border-color)] self-start">
          {(['all', 'open', 'resolved'] as const).map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize transition-colors ${
                statusFilter === status 
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Severity Filters */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center text-sm font-medium text-[var(--text-secondary)] mr-2">
            <Filter className="w-4 h-4 mr-2" />
            Severity:
          </div>
          <div className="flex items-center space-x-2">
            <select 
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as 'all' | 'high' | 'medium' | 'low')}
              className="bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-primary)] text-sm rounded-lg focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)] block w-full p-2.5 appearance-none outline-none cursor-pointer"
            >
              <option value="all">All Levels</option>
              <option value="high">High Only</option>
              <option value="medium">Medium Only</option>
              <option value="low">Low Only</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[var(--text-secondary)]">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

      </div>

      {/* Main Content: Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => {
            const styles = getSeverityStyles(alert.severity);
            const isResolved = alert.status === 'resolved';

            return (
              <div 
                key={alert.id}
                className={`group bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col sm:flex-row relative transition-all duration-300 ${
                  isResolved ? 'opacity-60 grayscale-[0.2] bg-[var(--bg-surface)]/40' : 'hover:border-[var(--text-muted)] hover:shadow-md'
                }`}
              >
                {/* Left Colored Border Line */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${styles.border}`} />

                <div className="flex-1 p-5 pl-7 flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                    {/* Header Info */}
                    <div className="mb-2 sm:mb-0 space-y-2">
                      <div className="flex items-center space-x-3">
                        {/* Status Badge */}
                        {isResolved ? (
                           <span className="px-2.5 py-1 rounded text-xs font-semibold bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20 flex items-center">
                             <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                             Resolved
                           </span>
                        ) : (
                           <span className="px-2.5 py-1 rounded text-xs font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-color)]">
                             Open
                           </span>
                        )}

                        {/* Severity Badge */}
                        <span className={`px-2.5 py-1 rounded text-xs font-semibold border border-transparent ${styles.bgAlpha} ${styles.textBadge} uppercase tracking-wider`}>
                          {alert.severity}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center text-[var(--text-primary)]">
                        <span className="font-semibold text-lg flex items-center mr-4">
                          <MapPin className="w-4 h-4 mr-1.5 text-[var(--text-muted)]" />
                          {alert.locationName}
                        </span>
                        <span className="font-mono text-sm text-[var(--text-muted)] flex items-center mt-1 sm:mt-0">
                          <Hash className="w-3.5 h-3.5 mr-1" />
                          Bin ID: {alert.binId}
                        </span>
                      </div>
                    </div>

                    {/* Timestamp */}
                    <div className="text-sm font-medium text-[var(--text-secondary)] flex items-center bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-[var(--border-color)] self-start">
                      <Clock className="w-4 h-4 mr-2" />
                      {new Date(alert.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border-color)]/50">
                    <p className={`text-[var(--text-secondary)] ${isResolved ? 'line-through text-[var(--text-muted)]' : ''}`}>
                      {alert.description}
                    </p>
                    
                    {/* Resolve Button */}
                    {!isResolved && (
                      <button 
                        onClick={() => handleResolve(alert.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-[var(--success)]/10 text-[var(--success)] hover:bg-[var(--success)] hover:text-white rounded-lg transition-colors font-medium text-sm ml-4 border border-[var(--success)]/20 hover:border-[var(--success)]"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="hidden sm:inline">Mark as Resolved</span>
                        <span className="sm:hidden">Resolve</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-12 flex flex-col items-center justify-center text-center shadow-sm">
            <div className="w-16 h-16 bg-[var(--bg-surface)] rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-[var(--success)]" />
            </div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">Filters matching no alerts</h3>
            <p className="text-[var(--text-secondary)] max-w-sm">
              There are no contamination alerts matching your current filter criteria.
            </p>
            <button 
              onClick={() => { setStatusFilter('all'); setSeverityFilter('all'); }}
              className="mt-6 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
