import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  AlertTriangle,
  Zap,
  Trash2,
  Truck,
  VideoOff,
  Info
} from 'lucide-react';
import { mockDetections, mockAlerts, mockBins } from '../api/mockData';

// Generate mock audit log data by combining and adapting other mock sources
const generateMockAuditLogs = () => {
  const logs = [];
  const eventTypes = ['Detection', 'Contamination', 'Bin Full', 'Collection', 'Camera Offline'];

  // 1. Add detections (Info)
  mockDetections.forEach(d => {
    logs.push({
      id: `log-det-${d.id}`,
      timestamp: d.timestamp,
      type: 'Detection',
      location: d.locationName,
      details: `${d.category} detected (${(d.confidence * 100).toFixed(0)}% confidence)`,
      severity: 'info'
    });
  });

  // 2. Add alerts (Warning/Critical)
  mockAlerts.forEach(a => {
    logs.push({
      id: `log-alt-${a.id}`,
      timestamp: a.timestamp,
      type: 'Contamination',
      location: a.locationName,
      details: a.description,
      severity: a.severity === 'high' ? 'critical' : 'warning'
    });
  });

  // 3. Add bin statuses
  mockBins.forEach(b => {
    if (b.fillPercentage >= 90) {
      logs.push({
        id: `log-bin-${b.id}`,
        timestamp: b.lastUpdated,
        type: 'Bin Full',
        location: b.locationName,
        details: `Bin reached critical capacity (${b.fillPercentage}%)`,
        severity: 'critical'
      });
    }
  });

  // 4. Generate random historical logs to fill out pagination
  for (let i = 0; i < 45; i++) {
    const randomDate = new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7); // Up to 7 days old
    const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    let severity = 'info';
    let details = '';

    if (type === 'Collection') {
      details = 'Scheduled waste collection completed.';
      severity = 'info';
    } else if (type === 'Camera Offline') {
      details = 'Connection lost to optical sensor.';
      severity = 'warning';
    } else if (type === 'Bin Full') {
      details = 'Bin capacity threshold exceeded.';
      severity = 'warning';
    } else {
      details = 'System event recorded.';
    }

    logs.push({
      id: `log-rnd-${i}`,
      timestamp: randomDate.toISOString(),
      type,
      location: mockBins[Math.floor(Math.random() * mockBins.length)].locationName,
      details,
      severity
    });
  }

  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

const mockLogs = generateMockAuditLogs();

export const AuditLog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 20;

  // Filter Logic
  const filteredLogs = useMemo(() => {
    return mockLogs.filter(log => {
      const matchSearch = log.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.details.toLowerCase().includes(searchTerm.toLowerCase());
      const matchType = typeFilter === 'All' || log.type === typeFilter;
      const matchSeverity = severityFilter === 'All' || log.severity === severityFilter.toLowerCase();
      
      return matchSearch && matchType && matchSeverity;
    });
  }, [searchTerm, typeFilter, severityFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredLogs.length / rowsPerPage);
  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredLogs.slice(start, start + rowsPerPage);
  }, [filteredLogs, currentPage]);

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, typeFilter, severityFilter]);

  const handleExportCSV = () => {
    const headers = ['Timestamp', 'Event Type', 'Location', 'Severity', 'Details'];
    const csvContent = [
      headers.join(','),
      ...filteredLogs.map(log => 
        `"${log.timestamp}","${log.type}","${log.location}","${log.severity}","${log.details}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `ecosight_audit_log_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'Detection': return <Zap className="w-4 h-4 text-blue-500" />;
      case 'Contamination': return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'Bin Full': return <Trash2 className="w-4 h-4 text-red-500" />;
      case 'Collection': return <Truck className="w-4 h-4 text-emerald-500" />;
      case 'Camera Offline': return <VideoOff className="w-4 h-4 text-slate-500" />;
      default: return <Info className="w-4 h-4 text-slate-500" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/20">Critical</span>;
      case 'warning':
        return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20">Warning</span>;
      case 'info':
        return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">Info</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      
      {/* Top Header & Controls */}
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-5 shadow-sm space-y-4 lg:space-y-0 lg:flex lg:items-center lg:justify-between">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-[var(--text-muted)]" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-[var(--border-color)] rounded-lg leading-5 bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)] sm:text-sm transition-colors"
            placeholder="Search location or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters & Export */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          
          {/* Event Type Filter */}
          <div className="relative w-full sm:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-4 w-4 text-[var(--text-muted)]" />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="block w-full pl-9 pr-8 py-2 text-sm border border-[var(--border-color)] rounded-lg bg-[var(--bg-surface)] text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)] appearance-none cursor-pointer"
            >
              <option value="All">All Event Types</option>
              <option value="Detection">Detection</option>
              <option value="Contamination">Contamination</option>
              <option value="Bin Full">Bin Full</option>
              <option value="Collection">Collection</option>
              <option value="Camera Offline">Camera Offline</option>
            </select>
          </div>

          {/* Severity Filter */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="block w-full sm:w-auto px-3 py-2 text-sm border border-[var(--border-color)] rounded-lg bg-[var(--bg-surface)] text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)] focus:border-[var(--accent-primary)] appearance-none cursor-pointer"
          >
            <option value="All">All Severities</option>
            <option value="Info">Info</option>
            <option value="Warning">Warning</option>
            <option value="Critical">Critical</option>
          </select>

          {/* Export Button */}
          <button
            onClick={handleExportCSV}
            className="w-full sm:w-auto flex items-center justify-center px-4 py-2 border border-[var(--accent-primary)] text-sm font-medium rounded-lg text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Primary Table Content */}
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[var(--border-color)]">
            <thead className="bg-[var(--bg-surface)]">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                  Timestamp
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                  Event Type
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                  Location
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                  Severity
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {paginatedLogs.length > 0 ? (
                paginatedLogs.map((log, index) => (
                  <tr 
                    key={log.id} 
                    className={`hover:bg-[var(--bg-surface)]/80 transition-colors ${index % 2 === 0 ? 'bg-[var(--bg-card)]' : 'bg-[var(--bg-surface)]/30'}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-secondary)] font-mono">
                      {new Date(log.timestamp).toLocaleString([], { 
                        month: 'short', 
                        day: 'numeric', 
                        hour: '2-digit', 
                        minute: '2-digit',
                        second: '2-digit'
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm font-medium text-[var(--text-primary)]">
                        <div className="mr-2 p-1.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-color)]">
                          {getEventIcon(log.type)}
                        </div>
                        {log.type}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-primary)]">
                      {log.location}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getSeverityBadge(log.severity)}
                    </td>
                    <td className="px-6 py-4 text-sm text-[var(--text-secondary)] max-w-md truncate" title={log.details}>
                      {log.details}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-[var(--text-muted)]">
                    No logs match your current filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="bg-[var(--bg-surface)] px-6 py-4 border-t border-[var(--border-color)] flex items-center justify-between sm:px-6">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-[var(--text-secondary)]">
                Showing <span className="font-medium text-[var(--text-primary)]">{filteredLogs.length === 0 ? 0 : ((currentPage - 1) * rowsPerPage) + 1}</span> to <span className="font-medium text-[var(--text-primary)]">{Math.min(currentPage * rowsPerPage, filteredLogs.length)}</span> of <span className="font-medium text-[var(--text-primary)]">{filteredLogs.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-[var(--border-color)] bg-[var(--bg-card)] text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                
                {/* Simple page numbers */}
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors ${
                      currentPage === i + 1
                        ? 'z-10 bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white'
                        : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-[var(--border-color)] bg-[var(--bg-card)] text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span className="sr-only">Next</span>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
