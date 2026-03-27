import React from 'react';
import { SalesData } from '../types';
import { format } from 'date-fns';

interface DataTableProps {
  data: SalesData[];
}

export const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const paginatedData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-8 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Detalle de Transacciones</h3>
        <span className="px-3 py-1 bg-dashboard-card-teal/10 text-dashboard-card-teal text-[10px] font-bold rounded-full uppercase tracking-wider">
          {data.length} registros encontrados
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-bold uppercase tracking-[0.15em]">
              <th className="px-8 py-5">Fecha</th>
              <th className="px-8 py-5">Cliente</th>
              <th className="px-8 py-5">Producto</th>
              <th className="px-8 py-5">País</th>
              <th className="px-8 py-5">Vendedor</th>
              <th className="px-8 py-5 text-right">Cantidad</th>
              <th className="px-8 py-5 text-right">Ventas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginatedData.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-5 text-sm text-slate-500 font-medium">{format(item.fecha, 'dd/MM/yyyy')}</td>
                <td className="px-8 py-5 text-sm font-bold text-slate-700 group-hover:text-dashboard-sidebar">{item.cliente}</td>
                <td className="px-8 py-5 text-sm text-slate-500 font-medium">{item.producto}</td>
                <td className="px-8 py-5">
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg uppercase">
                    {item.pais}
                  </span>
                </td>
                <td className="px-8 py-5 text-sm text-slate-500 font-medium">{item.vendedor}</td>
                <td className="px-8 py-5 text-sm text-slate-500 font-bold text-right">{item.cantidad}</td>
                <td className="px-8 py-5 text-sm font-black text-slate-900 text-right">
                  {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(item.ventas)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="p-6 border-t border-slate-50 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Página <span className="text-slate-900">{currentPage}</span> de {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-100 rounded-xl disabled:opacity-30 transition-all"
            >
              Anterior
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-white bg-dashboard-sidebar hover:bg-dashboard-sidebar/90 rounded-xl disabled:opacity-30 transition-all shadow-lg"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
