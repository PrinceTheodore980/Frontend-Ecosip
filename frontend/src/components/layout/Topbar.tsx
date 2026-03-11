import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Sun, Moon, User, Menu } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { useUIStore } from '../../store/uiStore';

const routeDetails: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'System overview and key metrics' },
  '/live-feed': { title: 'Live Feed', subtitle: 'Real-time camera streams' },
  '/waste-stats': { title: 'Waste Statistics', subtitle: 'Detailed analytics and trends' },
  '/alerts': { title: 'Contamination Alerts', subtitle: 'Active warnings requiring attention' },
  '/bin-monitor': { title: 'Bin Monitor', subtitle: 'Fill levels and collection status' },
  '/audit-log': { title: 'Audit Log', subtitle: 'System activities and records' },
  '/settings': { title: 'Settings', subtitle: 'System configuration' },
};

export const Topbar: React.FC = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useThemeStore();
  const { toggleSidebar } = useUIStore();
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 60000); // UI updates every minute

    return () => clearInterval(timer);
  }, []);

  const currentRoute = routeDetails[location.pathname] || {
    title: 'EcoSight',
    subtitle: 'AI Powered Waste Monitoring System',
  };

  const formattedDate = currentDateTime.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  
  const formattedTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <header className="h-16 bg-[var(--bg-card)] border-b border-[var(--border-color)] flex items-center justify-between px-4 sm:px-6 transition-colors duration-200">
      {/* Page Title & Subtitle */}
      <div className="flex items-center">
        <button 
          className="mr-3 p-2 -ml-2 rounded-md hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] md:hidden transition-colors"
          onClick={toggleSidebar}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] truncate">
            {currentRoute.title}
          </h1>
          <p className="hidden sm:block text-xs text-[var(--text-muted)] mt-0.5">
            {currentRoute.subtitle}
          </p>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center space-x-4">
        {/* Date and Time */}
        <div className="hidden md:flex flex-col items-end mr-4">
          <span className="text-sm font-medium text-[var(--text-primary)]">{formattedTime}</span>
          <span className="text-xs text-[var(--text-muted)]">{formattedDate}</span>
        </div>

        {/* Global Search */}
        <button className="p-2 rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors">
          <Search className="w-5 h-5" />
        </button>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors relative overflow-hidden"
          aria-label="Toggle theme"
        >
          <div className={`transition-transform duration-500 flex items-center justify-center ${theme === 'dark' ? 'rotate-0' : 'rotate-90 scale-0 absolute'}`}>
            <Sun className="w-5 h-5" />
          </div>
          <div className={`transition-transform duration-500 flex items-center justify-center ${theme === 'light' ? 'rotate-0' : '-rotate-90 scale-0 absolute'}`}>
            <Moon className="w-5 h-5" />
          </div>
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--danger)] rounded-full border border-[var(--bg-card)]"></span>
        </button>

        {/* User Chip */}
        <div className="flex items-center space-x-2 pl-4 border-l border-[var(--border-color)] ml-2">
          <div className="w-8 h-8 rounded-full bg-[var(--accent-primary)]/20 flex items-center justify-center border border-[var(--accent-primary)]/30">
            <User className="w-4 h-4 text-[var(--accent-primary)]" />
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-medium text-[var(--text-primary)]">Admin User</p>
            <p className="text-xs text-[var(--text-muted)]">admin@ecosight.ai</p>
          </div>
        </div>
      </div>
    </header>
  );
};
