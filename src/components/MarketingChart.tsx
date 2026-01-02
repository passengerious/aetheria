'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  ComposedChart,
} from 'recharts';

interface ChartData {
  date: string;
  spend: number;
  conversions: number;
}

export default function MarketingChart({ data }: { data: ChartData[] }) {
  return (
    <div className="w-full h-[450px] bg-slate-900/50 p-6 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-sm">
      <h3 className="text-lg font-semibold mb-6 text-slate-200 flex items-center gap-2">
        <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></span>
        Аналіз витрат та конверсій
      </h3>
      
      <ResponsiveContainer width="100%" height="80%">
        <ComposedChart data={data}>
          <defs>
            <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="date" 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />
          <YAxis 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              border: '1px solid #1e293b',
              borderRadius: '12px',
              color: '#f8fafc'
            }} 
          />
          <Legend verticalAlign="top" align="right" iconType="circle" />
          
          {/* Витрати як заповнена область */}
          <Area 
            type="monotone" 
            dataKey="spend" 
            stroke="#8b5cf6" 
            fillOpacity={1} 
            fill="url(#colorSpend)" 
            name="Витрати ($)"
          />
          
          {/* Конверсії як стовпці */}
          <Bar 
            dataKey="conversions" 
            fill="#10b981" 
            radius={[4, 4, 0, 0]} 
            barSize={20} 
            name="Конверсії"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}