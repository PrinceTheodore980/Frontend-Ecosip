import React, { useState } from 'react';
import { 
  Camera, 
  Bell, 
  Sliders, 
  Monitor, 
  Save, 
  Moon, 
  Sun,
  LayoutTemplate
} from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

// Initial Mock States
const initialCameras = [
  { id: 'cam-1', name: 'Main Campus East', location: 'Location A', status: true, url: 'rtsp://10.0.0.51:554/stream1' },
  { id: 'cam-2', name: 'Student Union', location: 'Location B', status: true, url: 'rtsp://10.0.0.52:554/stream1' },
  { id: 'cam-3', name: 'Library West', location: 'Location C', status: false, url: 'rtsp://10.0.0.53:554/stream1' },
];

export const Settings: React.FC = () => {
  const { theme, setTheme } = useThemeStore();
  
  // States
  const [cameras, setCameras] = useState(initialCameras);
  
  const [thresholds, setThresholds] = useState({
    warning: 75,
    critical: 90,
    confidence: 85
  });

  const [notifications, setNotifications] = useState({
    emailCritical: true,
    soundAlerts: false,
    autoResolve: true
  });

  const [density, setDensity] = useState<'compact' | 'comfortable'>('comfortable');

  // Handlers
  const handleCameraChange = (id: string, field: string, value: string | boolean) => {
    setCameras(cameras.map(cam => cam.id === id ? { ...cam, [field]: value } : cam));
  };

  const saveCamera = (id: string) => {
    // In a real app this would trigger an API call
    console.log(`Saved settings for camera ${id}`);
    alert(`Settings saved for camera: ${id}`);
  };

  // Generic Save for Sections
  const handleSectionSave = (section: string) => {
    alert(`${section} settings saved successfully.`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">System Settings</h2>
        <p className="text-[var(--text-secondary)] mt-1">Configure global application parameters and device integrations.</p>
      </div>

      {/* SECTION 1: Cameras */}
      <section className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between">
          <div className="flex items-center">
            <div className="p-2 bg-[var(--accent-primary)]/10 rounded-lg mr-4">
              <Camera className="w-5 h-5 text-[var(--accent-primary)]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">Camera Integrations</h3>
              <p className="text-sm text-[var(--text-muted)] mt-0.5">Manage optical sensor endpoints and stream URLs.</p>
            </div>
          </div>
        </div>
        
        <div className="p-6 overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-[var(--border-color)]">
                <th className="pb-3 px-4 text-xs font-semibold text-[var(--text-secondary)] uppercase">Camera Name</th>
                <th className="pb-3 px-4 text-xs font-semibold text-[var(--text-secondary)] uppercase">Location</th>
                <th className="pb-3 px-4 text-xs font-semibold text-[var(--text-secondary)] uppercase">Status</th>
                <th className="pb-3 px-4 text-xs font-semibold text-[var(--text-secondary)] uppercase">Stream URL</th>
                <th className="pb-3 px-4 text-xs font-semibold text-[var(--text-secondary)] uppercase text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {cameras.map((cam) => (
                <tr key={cam.id}>
                  <td className="py-4 px-4 text-sm font-medium text-[var(--text-primary)]">{cam.name}</td>
                  <td className="py-4 px-4 text-sm text-[var(--text-secondary)]">{cam.location}</td>
                  <td className="py-4 px-4">
                    <button 
                      onClick={() => handleCameraChange(cam.id, 'status', !cam.status)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${cam.status ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-color)]'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${cam.status ? 'translate-x-4' : 'translate-x-1'}`} />
                    </button>
                  </td>
                  <td className="py-4 px-4">
                    <input 
                      type="text" 
                      value={cam.url}
                      onChange={(e) => handleCameraChange(cam.id, 'url', e.target.value)}
                      className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-md px-3 py-1.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)]"
                    />
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button onClick={() => saveCamera(cam.id)} className="text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/10 p-2 rounded-md transition-colors">
                      <Save className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>


      {/* SECTION 2: Alert Thresholds */}
      <section className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col sm:flex-row">
        <div className="p-6 sm:w-1/3 sm:border-r border-[var(--border-color)] bg-[var(--bg-surface)]/30">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-amber-500/10 rounded-lg mr-3">
              <Sliders className="w-5 h-5 text-amber-500" />
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Alert Thresholds</h3>
          </div>
          <p className="text-sm text-[var(--text-muted)]">Configure the sensitivity of the AI system and hardware triggers.</p>
        </div>
        
        <div className="p-6 sm:w-2/3 space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-[var(--text-primary)]">Bin Fullness Warning</label>
              <span className="text-sm font-bold text-[var(--text-primary)]">{thresholds.warning}%</span>
            </div>
            <input 
              type="range" 
              min="50" max="95" 
              value={thresholds.warning} 
              onChange={(e) => setThresholds({...thresholds, warning: parseInt(e.target.value)})}
              className="w-full h-2 bg-[var(--bg-surface)] rounded-lg appearance-none cursor-pointer accent-[var(--warning)]"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-[var(--text-primary)]">Bin Fullness Critical</label>
              <span className="text-sm font-bold text-[var(--danger)]">{thresholds.critical}%</span>
            </div>
            <input 
              type="range" 
              min="70" max="100" 
              value={thresholds.critical} 
              onChange={(e) => setThresholds({...thresholds, critical: parseInt(e.target.value)})}
              className="w-full h-2 bg-[var(--bg-surface)] rounded-lg appearance-none cursor-pointer accent-[var(--danger)]"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-[var(--text-primary)]">Contamination Confidence Minimum</label>
              <span className="text-sm font-bold text-[var(--accent-primary)]">{thresholds.confidence}%</span>
            </div>
            <input 
              type="range" 
              min="50" max="99" 
              value={thresholds.confidence} 
              onChange={(e) => setThresholds({...thresholds, confidence: parseInt(e.target.value)})}
              className="w-full h-2 bg-[var(--bg-surface)] rounded-lg appearance-none cursor-pointer accent-[var(--accent-primary)]"
            />
          </div>

          <div className="pt-4 border-t border-[var(--border-color)] flex justify-end">
            <button onClick={() => handleSectionSave('Thresholds')} className="px-4 py-2 bg-[var(--accent-primary)] text-white text-sm font-medium rounded-lg hover:bg-[var(--accent-hover)] transition-colors">
              Save Thresholds
            </button>
          </div>
        </div>
      </section>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* SECTION 3: Notifications */}
        <section className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-[var(--border-color)] flex items-center">
            <div className="p-2 bg-blue-500/10 rounded-lg mr-3">
              <Bell className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">Notifications</h3>
            </div>
          </div>
          
          <div className="p-6 space-y-5 flex-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[var(--text-primary)] text-sm">Email Alerts for Critical Events</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Send emails immediately when issues occur.</p>
              </div>
              <button 
                onClick={() => setNotifications({...notifications, emailCritical: !notifications.emailCritical})}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${notifications.emailCritical ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-color)]'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications.emailCritical ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[var(--text-primary)] text-sm">Dashboard Sound Alerts</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Play audio cues for live feed detections.</p>
              </div>
              <button 
                onClick={() => setNotifications({...notifications, soundAlerts: !notifications.soundAlerts})}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${notifications.soundAlerts ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-color)]'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications.soundAlerts ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[var(--text-primary)] text-sm">Auto-resolve Low Severity Alerts</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Automatically clear low priority items after 24h.</p>
              </div>
              <button 
                onClick={() => setNotifications({...notifications, autoResolve: !notifications.autoResolve})}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${notifications.autoResolve ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-color)]'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications.autoResolve ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>

          <div className="p-4 bg-[var(--bg-surface)]/50 border-t border-[var(--border-color)] flex justify-end mt-auto">
            <button onClick={() => handleSectionSave('Notification')} className="px-4 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] text-sm font-medium rounded-lg hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors">
              Apply Preferences
            </button>
          </div>
        </section>


        {/* SECTION 4: Appearance */}
        <section className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-[var(--border-color)] flex items-center">
            <div className="p-2 bg-purple-500/10 rounded-lg mr-3">
              <Monitor className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">Appearance</h3>
            </div>
          </div>
          
          <div className="p-6 space-y-6 flex-1">
            
            <div>
              <p className="font-medium text-[var(--text-primary)] text-sm mb-3">Color Theme</p>
              <div className="flex bg-[var(--bg-surface)] p-1 rounded-lg border border-[var(--border-color)]">
                <button 
                  onClick={() => setTheme('light')}
                  className={`flex-1 py-2 px-3 flex items-center justify-center text-sm font-medium transition-colors rounded-md ${theme === 'light' ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
                >
                  <Sun className="w-4 h-4 mr-2" />
                  Light
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`flex-1 py-2 px-3 flex items-center justify-center text-sm font-medium transition-colors rounded-md ${theme === 'dark' ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
                >
                  <Moon className="w-4 h-4 mr-2" />
                  Dark
                </button>
              </div>
            </div>

            <div>
              <p className="font-medium text-[var(--text-primary)] text-sm mb-3">Data Density</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setDensity('comfortable')}
                  className={`flex-1 flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${density === 'comfortable' ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/5 text-[var(--accent-primary)]' : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'}`}
                >
                  <LayoutTemplate className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">Comfortable</span>
                </button>
                <button 
                  onClick={() => setDensity('compact')}
                  className={`flex-1 flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${density === 'compact' ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/5 text-[var(--accent-primary)]' : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'}`}
                >
                  <LayoutTemplate className="w-5 h-5 mb-2" />
                  <span className="text-sm font-medium">Compact</span>
                </button>
              </div>
            </div>

          </div>
          
          <div className="p-4 bg-[var(--bg-surface)]/50 border-t border-[var(--border-color)] flex justify-end mt-auto">
            <button onClick={() => handleSectionSave('Appearance')} className="px-4 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] text-sm font-medium rounded-lg hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors">
              Save Appearance
            </button>
          </div>
        </section>

      </div>

    </div>
  );
};
