import React from 'react';
import { TrendingUp, Users, Package, CreditCard, DollarSign, ShoppingBag } from 'lucide-react';
import { SalesData } from '../types';
import { cn } from '../lib/utils';

interface StatsProps {
  data: SalesData[];
}

export const Stats: React.FC<StatsProps> = ({ data }) => {
  const totalSales = data.reduce((sum, item) => sum + item.ventas, 0);
  const totalQty = data.reduce((sum, item) => sum + item.cantidad, 0);
  const avgTicket = data.length > 0 ? totalSales / data.length : 0;
  const uniqueCustomers = new Set(data.map(item => item.cliente)).size;
  const uniqueProducts = new Set(data.map(item => item.producto)).size;

  const stats = [
    {
      label: 'Ventas Totales',
      value: new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(totalSales),
      icon: DollarSign,
      className: 'gradient-card-teal',
    },
    {
      label: 'Cantidad Vendida',
      value: totalQty.toLocaleString(),
      icon: ShoppingBag,
      className: 'gradient-card-green',
    },
    {
      label: 'Ticket Promedio',
      value: new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(avgTicket),
      icon: TrendingUp,
      className: 'gradient-card-blue',
    },
    {
      label: 'Clientes Únicos',
      value: uniqueCustomers.toLocaleString(),
      icon: Users,
      className: 'glass-card !rounded-[2rem] !p-6',
    },
    {
      label: 'Productos',
      value: uniqueProducts.toLocaleString(),
      icon: Package,
      className: 'glass-card !rounded-[2rem] !p-6',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className={cn("p-8 flex flex-col justify-between min-h-[160px] transition-transform hover:scale-[1.02]", stat.className)}>
          <div className="flex items-center justify-between">
            <div className={cn("p-2.5 rounded-2xl", !stat.className.includes('gradient') ? "bg-slate-100 text-slate-600" : "bg-white/20 text-white")}>
              <stat.icon size={24} />
            </div>
          </div>
          <div>
            <p className={cn("text-[10px] font-bold uppercase tracking-[0.2em]", !stat.className.includes('gradient') ? "text-slate-400" : "text-white/60")}>
              {stat.label}
            </p>
            <h3 className={cn("text-2xl font-bold mt-1", !stat.className.includes('gradient') ? "text-slate-900" : "text-white")}>
              {stat.value}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
};
