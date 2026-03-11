
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { LiveFeed } from './pages/LiveFeed';
import { ContaminationAlerts } from './pages/ContaminationAlerts';
import { BinMonitor } from './pages/BinMonitor';
import { WasteStats } from './pages/WasteStats';
import { AuditLog } from './pages/AuditLog';
import { Settings } from './pages/Settings';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="live-feed" element={<LiveFeed />} />
          <Route path="waste-stats" element={<WasteStats />} />
          <Route path="alerts" element={<ContaminationAlerts />} />
          <Route path="bin-monitor" element={<BinMonitor />} />
          <Route path="audit-log" element={<AuditLog />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
