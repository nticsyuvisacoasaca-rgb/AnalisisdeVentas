import React, { useState, useMemo } from 'react';
import { SalesData, FilterState } from './types';
import { FileUpload } from './components/FileUpload';
import { Stats } from './components/Stats';
import { Filters } from './components/Filters';
import { Charts } from './components/Charts';
import { DataTable } from './components/DataTable';
import { LayoutDashboard, LogOut, BarChart3, Table as TableIcon, FileSpreadsheet } from 'lucide-react';
import { isWithinInterval, parseISO, startOfDay, endOfDay } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [data, setData] = useState<SalesData[] | null>(null);
  const [filters, setFilters] = useState<FilterState>({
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

  const filteredData = useMemo(() => {
    if (!data) return [];
    return data.filter(item => {
      const dateMatch = (!filters.fechaInicio || item.fecha >= startOfDay(parseISO(filters.fechaInicio))) &&
                        (!filters.fechaFin || item.fecha <= endOfDay(parseISO(filters.fechaFin)));
      const countryMatch = filters.pais.length === 0 || filters.pais.includes(item.pais);
      const channelMatch = filters.canal.length === 0 || filters.canal.includes(item.canal);
      const sellerMatch = filters.vendedor.length === 0 || filters.vendedor.includes(item.vendedor);
      const productMatch = filters.producto.length === 0 || filters.producto.includes(item.producto);
      const paymentMatch = filters.formaPago.length === 0 || filters.formaPago.includes(item.formaPago);
      
      const salesMatch = (!filters.minVentas || item.ventas >= Number(filters.minVentas)) &&
                         (!filters.maxVentas || item.ventas <= Number(filters.maxVentas));
      const quantityMatch = (!filters.minCantidad || item.cantidad >= Number(filters.minCantidad)) &&
                            (!filters.maxCantidad || item.cantidad <= Number(filters.maxCantidad));

      return dateMatch && countryMatch && channelMatch && sellerMatch && productMatch && paymentMatch && salesMatch && quantityMatch;
    });
  }, [data, filters]);

  const handleDataLoaded = (loadedData: SalesData[]) => {
    setData(loadedData);
  };

  const handleLogout = () => {
    setData(null);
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
    <div className="min-h-screen flex bg-dashboard-bg p-4 md:p-6 gap-6 overflow-hidden">
      {/* Sidebar / Filters */}
      <aside className="hidden lg:flex flex-col w-80 bg-dashboard-sidebar rounded-[2.5rem] shadow-2xl overflow-hidden shrink-0">
        <div className="p-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-dashboard-card-teal rounded-xl flex items-center justify-center text-white shadow-lg shadow-dashboard-card-teal/20">
              <BarChart3 size={24} />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight uppercase tracking-wider">Análisis</h1>
              <p className="text-dashboard-card-teal text-[10px] font-bold uppercase tracking-widest">de Ventas</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {data ? (
            <Filters data={data} filters={filters} setFilters={setFilters} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/20 mb-4">
                <FileSpreadsheet size={24} />
              </div>
              <p className="text-white/40 text-sm font-medium italic">Sube un archivo para habilitar los filtros</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all font-medium text-sm"
          >
            <LogOut size={18} />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-6 overflow-hidden">
        <AnimatePresence mode="wait">
          {!data ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex items-center justify-center"
            >
              <div className="glass-card p-12 max-w-2xl w-full text-center">
                <div className="w-20 h-20 bg-dashboard-card-teal/10 text-dashboard-card-teal rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                  <FileSpreadsheet size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Análisis de Ventas</h2>
                <p className="text-slate-500 text-lg mb-10 leading-relaxed">
                  Genera dashboards dinámicos y KPIs en tiempo real subiendo tus reportes de ventas.
                </p>
                <FileUpload onDataLoaded={handleDataLoaded} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2"
            >
              {/* Header / Mobile Toggle */}
              <div className="lg:hidden flex items-center justify-between bg-white/10 p-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-dashboard-card-teal rounded-lg flex items-center justify-center text-white">
                    <BarChart3 size={20} />
                  </div>
                  <span className="text-white font-bold uppercase tracking-wider">Análisis de Ventas</span>
                </div>
                <button onClick={handleLogout} className="text-white/60 hover:text-white">
                  <LogOut size={20} />
                </button>
              </div>

              {/* Stats Grid */}
              <Stats data={filteredData} />

              {/* Charts Grid */}
              <Charts data={filteredData} />

              {/* Data Table */}
              <DataTable data={filteredData} />

              {/* Footer */}
              <footer className="mt-auto py-8 text-center">
                <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">
                  Creado por: <span className="text-white">Yuvisa Fersamad Coasaca Pacovilca-Curso de Excel con IA</span>
                </p>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
