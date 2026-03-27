import React from 'react';
import { Filter, X } from 'lucide-react';
import { FilterState, SalesData } from '../types';
import { cn } from '../lib/utils';

interface FiltersProps {
  data: SalesData[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export const Filters: React.FC<FiltersProps> = ({ data, filters, setFilters }) => {
  const getUniqueValues = (key: keyof SalesData) => {
    return Array.from(new Set(data.map(item => String(item[key])))).sort();
  };

  const countries = getUniqueValues('pais');
  const channels = getUniqueValues('canal');
  const sellers = getUniqueValues('vendedor');
  const products = getUniqueValues('producto');
  const payments = getUniqueValues('formaPago');

  const toggleFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => {
      const current = prev[key] as string[];
      if (current.includes(value)) {
        return { ...prev, [key]: current.filter(v => v !== value) };
      } else {
        return { ...prev, [key]: [...current, value] };
      }
    });
  };

  const clearFilters = () => {
    setFilters({
      fechaInicio: '',
      fechaFin: '',
      pais: [],
      canal: [],
      vendedor: [],
      producto: [],
      formaPago: [],
      minVentas: '',
      maxVentas: '',
      minCantidad: '',
      maxCantidad: '',
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-white uppercase tracking-widest text-xs">
          <Filter size={16} className="text-dashboard-card-teal" />
          Filtros de Análisis
        </div>
        <button
          onClick={clearFilters}
          className="text-[10px] text-white/40 font-bold uppercase tracking-widest hover:text-dashboard-card-teal transition-colors"
        >
          Resetear
        </button>
      </div>

      <div className="space-y-8">
        {/* Fechas */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] block">Periodo de Tiempo</label>
          <div className="flex flex-col gap-2">
            <div className="relative">
              <input
                type="date"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-dashboard-card-teal/50 focus:border-dashboard-card-teal transition-all"
                value={filters.fechaInicio}
                onChange={(e) => setFilters(prev => ({ ...prev, fechaInicio: e.target.value }))}
              />
            </div>
            <div className="relative">
              <input
                type="date"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-dashboard-card-teal/50 focus:border-dashboard-card-teal transition-all"
                value={filters.fechaFin}
                onChange={(e) => setFilters(prev => ({ ...prev, fechaFin: e.target.value }))}
              />
            </div>
          </div>
        </div>

        {/* Rango de Ventas */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] block">Volumen de Ventas (COP)</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Mín"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-dashboard-card-teal/50 focus:border-dashboard-card-teal transition-all"
              value={filters.minVentas}
              onChange={(e) => setFilters(prev => ({ ...prev, minVentas: e.target.value }))}
            />
            <input
              type="number"
              placeholder="Máx"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-dashboard-card-teal/50 focus:border-dashboard-card-teal transition-all"
              value={filters.maxVentas}
              onChange={(e) => setFilters(prev => ({ ...prev, maxVentas: e.target.value }))}
            />
          </div>
        </div>

        {/* Rango de Cantidad */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] block">Cantidad de Productos</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Mín"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-dashboard-card-teal/50 focus:border-dashboard-card-teal transition-all"
              value={filters.minCantidad}
              onChange={(e) => setFilters(prev => ({ ...prev, minCantidad: e.target.value }))}
            />
            <input
              type="number"
              placeholder="Máx"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-dashboard-card-teal/50 focus:border-dashboard-card-teal transition-all"
              value={filters.maxCantidad}
              onChange={(e) => setFilters(prev => ({ ...prev, maxCantidad: e.target.value }))}
            />
          </div>
        </div>

        {/* Multi-selects */}
        {(
          [
            { label: 'Países', key: 'pais', options: countries },
            { label: 'Canales de Venta', key: 'canal', options: channels },
            { label: 'Equipo de Ventas', key: 'vendedor', options: sellers },
            { label: 'Catálogo de Productos', key: 'producto', options: products },
            { label: 'Métodos de Pago', key: 'formaPago', options: payments },
          ] as const
        ).map((group) => (
          <div key={group.key} className="space-y-3">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] block">{group.label}</label>
            <div className="max-h-48 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
              {group.options.map((option: string) => {
                const isActive = (filters[group.key] as any).includes(option);
                return (
                  <label 
                    key={option} 
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-all border border-transparent",
                      isActive ? "bg-dashboard-card-teal/10 border-dashboard-card-teal/20 text-dashboard-card-teal" : "hover:bg-white/5 text-white/50 hover:text-white/80"
                    )}
                  >
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={isActive}
                      onChange={() => toggleFilter(group.key as any, option)}
                    />
                    <div className={cn(
                      "w-4 h-4 rounded flex items-center justify-center border transition-all",
                      isActive ? "bg-dashboard-card-teal border-dashboard-card-teal text-dashboard-sidebar" : "border-white/20"
                    )}>
                      {isActive && <X size={10} strokeWidth={4} />}
                    </div>
                    <span className="text-xs font-medium truncate">{option}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
