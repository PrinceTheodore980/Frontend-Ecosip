import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  BarChart2, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  AlertTriangle 
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';
import { mockStats } from '../api/mockData';

// Generate mock time-series data
const generateTimeSeriesData = () => {
  const data = [];
  const now = new Date();
  for (let i = 14; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Plastic: Math.floor(Math.random() * 500) + 200,
      Paper: Math.floor(Math.random() * 400) + 150,
      Metal: Math.floor(Math.random() * 300) + 100,
      Glass: Math.floor(Math.random() * 250) + 80,
      BioHazard: Math.floor(Math.random() * 50) + 5,
    });
  }
  return data;
};

// Generate mock top bins data
const mockTopBins = [
  { name: 'Cafeteria North', volume: 854 },
  { name: 'Main Campus East', volume: 721 },
  { name: 'Library West', volume: 543 },
  { name: 'Student Union', volume: 490 },
  { name: 'Science Block', volume: 385 },
];

const COLORS = {
  Plastic: '#3b82f6', // Blue
  Metal: '#a855f7', // Purple
  Glass: '#06b6d4', // Cyan
  Paper: '#f59e0b', // Amber
  BioHazard: '#ef4444' // Red
};

export const WasteStats: React.FC = () => {
  const [dateRange, setDateRange] = useState<'today' | '7days' | '30days'>('7days');

  // Chart Data
  const timeSeriesData = useMemo(() => generateTimeSeriesData(), []);
  
  const pieData = useMemo(() => {
    return Object.entries(mockStats.wasteCategoryCounts).map(([name, value]) => ({
      name,
      value
    }));
  }, []);

  // Table Data with calculated metrics
  const tableData = useMemo(() => {
    const total = Object.values(mockStats.wasteCategoryCounts).reduce((acc, val) => acc + val, 0);
    
    return Object.entries(mockStats.wasteCategoryCounts).map(([category, count]) => {
      // Simulate contamination rate based on category
      let baseContamination = 5;
      if(category === 'Plastic' || category === 'Paper') baseContamination = 15;
      if(category === 'BioHazard') baseContamination = 2;
      
      const contaminationRate = baseContamination + (Math.random() * 5);

      return {
        category,
        count,
        percentage: ((count / total) * 100).toFixed(1),
        contaminationRate: contaminationRate.toFixed(1)
      };
    }).sort((a, b) => b.count - a.count);
  }, []);

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      
      {/* Top Header & Date Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--bg-card)] p-4 rounded-xl border border-[var(--border-color)] shadow-sm">
        <div className="flex items-center text-[var(--text-primary)] font-semibold">
          <Calendar className="w-5 h-5 mr-2 text-[var(--accent-primary)]" />
          Analytics Dashboard
        </div>
        
        <div className="flex bg-[var(--bg-surface)] p-1 rounded-lg border border-[var(--border-color)] self-start sm:self-auto">
          <button 
            onClick={() => setDateRange('today')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${dateRange === 'today' ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            Today
          </button>
          <button 
            onClick={() => setDateRange('7days')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${dateRange === '7days' ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            7 Days
          </button>
          <button 
            onClick={() => setDateRange('30days')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${dateRange === '30days' ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* ROW 1: Volume over Time & Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Line Chart (Volume Trends) */}
        <div className="lg:col-span-2 bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-6 shadow-sm flex flex-col min-h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-[var(--text-muted)]" />
              Detection Volume Trends
            </h3>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeSeriesData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-surface)', 
                    borderColor: 'var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '13px' }} />
                <Line type="monotone" dataKey="Plastic" stroke={COLORS.Plastic} strokeWidth={3} dot={{ r: 3, fill: COLORS.Plastic }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Paper" stroke={COLORS.Paper} strokeWidth={3} dot={{ r: 3, fill: COLORS.Paper }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Metal" stroke={COLORS.Metal} strokeWidth={3} dot={{ r: 3, fill: COLORS.Metal }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Glass" stroke={COLORS.Glass} strokeWidth={3} dot={{ r: 3, fill: COLORS.Glass }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="BioHazard" stroke={COLORS.BioHazard} strokeWidth={3} dot={{ r: 3, fill: COLORS.BioHazard }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Donut Chart (Composition) */}
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-6 shadow-sm flex flex-col min-h-[400px]">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center">
              <PieChartIcon className="w-5 h-5 mr-2 text-[var(--text-muted)]" />
              Waste Composition
            </h3>
          </div>
          <p className="text-sm text-[var(--text-muted)] mb-4">Percentage breakdown by detected category.</p>
          <div className="flex-1 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || '#94a3b8'} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-surface)', 
                    borderColor: 'var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" wrapperStyle={{ fontSize: '13px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none -mt-8">
              <span className="text-3xl font-bold text-[var(--text-primary)]">
                {pieData.reduce((acc, curr) => acc + curr.value, 0).toLocaleString()}
              </span>
              <span className="text-xs text-[var(--text-muted)] uppercase tracking-widest mt-1">Total Items</span>
            </div>
          </div>
        </div>

      </div>

      {/* ROW 2: Bar Chart & Metrics Table */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Left: Bar Chart (Top Locations) */}
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-6 shadow-sm flex flex-col min-h-[350px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center">
              <BarChart2 className="w-5 h-5 mr-2 text-[var(--text-muted)]" />
              Highest Volume Locations
            </h3>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockTopBins} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="var(--border-color)" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
                  width={120}
                />
                <Tooltip 
                  cursor={{ fill: 'var(--bg-surface)', opacity: 0.8 }}
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-surface)', 
                    borderColor: 'var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Bar dataKey="volume" fill="var(--accent-primary)" radius={[0, 4, 4, 0]} barSize={24}>
                  {mockTopBins.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--danger)' : index === 1 ? 'var(--warning)' : "var(--accent-primary)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Analytics Data Table */}
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden flex flex-col min-h-[350px]">
          <div className="p-6 border-b border-[var(--border-color)] flex justify-between items-center bg-[var(--bg-surface)]">
            <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center">
              Detailed Category Metrics
            </h3>
            <button className="text-sm text-[var(--accent-primary)] hover:text-[var(--accent-hover)] font-medium transition-colors">
              Export CSV
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-card)] border-b border-[var(--border-color)]">
                  <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Category</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider text-right">Detection Count</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider text-right">% of Total</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider text-right">Contamination Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {tableData.map((row) => (
                  <tr key={row.category} className="hover:bg-[var(--bg-surface)]/50 transition-colors">
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="flex items-center font-medium text-[var(--text-primary)]">
                        <div 
                          className="w-3 h-3 rounded-full mr-3" 
                          style={{ backgroundColor: COLORS[row.category as keyof typeof COLORS] }}
                        />
                        {row.category}
                      </div>
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap text-right font-mono text-[var(--text-primary)] font-medium">
                      {row.count.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap text-right text-[var(--text-secondary)]">
                      {row.percentage}%
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end">
                        <span className={`text-sm font-bold ${parseFloat(row.contaminationRate) > 10 ? 'text-[var(--danger)]' : 'text-[var(--text-primary)]'}`}>
                          {row.contaminationRate}%
                        </span>
                        {parseFloat(row.contaminationRate) > 10 && (
                          <AlertTriangle className="w-3.5 h-3.5 ml-1.5 text-[var(--danger)]" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
