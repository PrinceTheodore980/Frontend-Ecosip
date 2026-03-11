import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Leaf, 
  LayoutDashboard, 
  Video, 
  BarChart2, 
  AlertTriangle, 
  MonitorSmartphone, 
  FileText, 
  Settings,
  X
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Live Feed', path: '/live-feed', icon: Video },
  { name: 'Waste Stats', path: '/waste-stats', icon: BarChart2 },
  { name: 'Contamination Alerts', path: '/alerts', icon: AlertTriangle },
  { name: 'Bin Monitor', path: '/bin-monitor', icon: MonitorSmartphone },
  { name: 'Audit Log', path: '/audit-log', icon: FileText },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { isSidebarOpen, setSidebarOpen } = useUIStore();

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 bg-[var(--bg-card)] border-r border-[var(--border-color)] flex flex-col h-screen transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'} 
          md:relative md:translate-x-0 md:w-20 lg:w-64`}
      >
        {/* Logo Area */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-[var(--border-color)] shrink-0">
          <div className="flex items-center justify-center md:justify-start w-full lg:w-auto">
            <Leaf className="w-6 h-6 text-[var(--accent-primary)] md:mr-0 lg:mr-3 shrink-0" />
            <span className="font-mono text-xl font-bold tracking-tight text-[var(--text-primary)] md:hidden lg:block truncate ml-3 md:ml-0 lg:ml-0">
              EcoSight
            </span>
          </div>
          <button 
            className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 overflow-x-hidden scrollbar-hide">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-colors duration-200 group font-medium md:justify-center lg:justify-start ${
                isActive
                  ? 'bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
              }`
            }
            title={item.name}
          >
            {({ isActive }) => (
              <>
                <item.icon
                  className={`w-5 h-5 transition-colors duration-200 shrink-0 md:mr-0 lg:mr-3 ${
                    isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                  }`}
                />
                <span className="ml-3 md:hidden lg:inline-block truncate">
                  {item.name}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

        {/* Status Area */}
        <div className="p-4 border-t border-[var(--border-color)] shrink-0">
          <div className="flex items-center justify-center lg:justify-start lg:px-4 py-3 bg-[var(--bg-surface)] rounded-lg border border-[var(--border-color)]">
            <div className="relative flex h-3 w-3 lg:mr-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--success)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--success)]"></span>
            </div>
            <span className="text-xs font-medium text-[var(--text-secondary)] md:hidden lg:inline-block truncate">
              All systems operational
            </span>
          </div>
        </div>
      </aside>
    </>
  );
};
