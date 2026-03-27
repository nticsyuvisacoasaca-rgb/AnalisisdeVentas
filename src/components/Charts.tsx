import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { SalesData } from '../types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '../lib/utils';

interface ChartsProps {
  data: SalesData[];
}

const COLORS = ['#4ECDC4', '#6A5ACD', '#FF6B6B', '#FFE66D', '#1A535C', '#8DC26F', '#06b6d4'];

export const Charts: React.FC<ChartsProps> = ({ data }) => {
  const salesTrend = useMemo(() => {
    const daily = data.reduce((acc, item) => {
      const date = format(item.fecha, 'yyyy-MM-dd');
      acc[date] = (acc[date] || 0) + item.ventas;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(daily)
      .map(([date, value]) => ({ date, value }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [data]);

  const salesByCountry = useMemo(() => {
    const countries = data.reduce((acc, item) => {
      acc[item.pais] = (acc[item.pais] || 0) + item.ventas;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(countries)
      .map(([name, value]) => ({ name, value: Number(value) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 7);
  }, [data]);

  const salesByChannel = useMemo(() => {
    const channels = data.reduce((acc, item) => {
      acc[item.canal] = (acc[item.canal] || 0) + item.ventas;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(channels)
      .map(([name, value]) => ({ name, value: Number(value) }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Tendencia Temporal */}
      <div className="glass-card p-8">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Tendencia de Ventas Diarias</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                tickFormatter={(val) => format(new Date(val), 'dd MMM', { locale: es })}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                tickFormatter={(val: number) => `$${val >= 1000000 ? (val / 1000000).toFixed(1) + 'M' : val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val}`}
              />
              <Tooltip
                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px 16px' }}
                formatter={(val: number) => [new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val), 'Ventas']}
              />
              <Line type="monotone" dataKey="value" stroke="#4ECDC4" strokeWidth={4} dot={{ r: 6, fill: '#4ECDC4', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ventas por País */}
      <div className="glass-card p-8">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Ventas por País (Top 7)</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesByCountry} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis
                dataKey="name"
                type="category"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: '#475569', fontWeight: 700 }}
                width={100}
              />
              <Tooltip
                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px 16px' }}
                formatter={(val: number) => [new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val), 'Ventas']}
              />
              <Bar dataKey="value" fill="#6A5ACD" radius={[0, 20, 20, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ventas por Canal */}
      <div className="glass-card p-8">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Distribución por Canal</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={salesByChannel}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {salesByChannel.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px 16px' }}
                formatter={(val: number) => [new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val), 'Ventas']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-6 mt-4">
          {salesByChannel.map((item, index) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabla de Rankings */}
      <div className="glass-card p-8">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Top Vendedores</h3>
        <div className="space-y-4">
          {Array.from(data.reduce((map, item) => {
            map.set(item.vendedor, (map.get(item.vendedor) || 0) + item.ventas);
            return map;
          }, new Map<string, number>()).entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, value], idx) => (
              <div key={name} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 border border-slate-100 transition-all hover:bg-white hover:shadow-md group">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm",
                    idx === 0 ? "bg-dashboard-card-teal text-white" : "bg-white text-slate-400 border border-slate-100"
                  )}>
                    {idx + 1}
                  </div>
                  <span className="font-bold text-slate-700 group-hover:text-dashboard-sidebar transition-colors">{name}</span>
                </div>
                <span className="font-bold text-slate-900">
                  {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value)}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
