import React, { useCallback } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { SalesData } from '../types';
import { parse, isValid } from 'date-fns';

interface FileUploadProps {
  onDataLoaded: (data: SalesData[]) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onDataLoaded }) => {
  const [error, setError] = React.useState<string | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const processFile = async (file: File) => {
    setError(null);
    const extension = file.name.split('.').pop()?.toLowerCase();

    try {
      if (extension === 'csv') {
        Papa.parse(file, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const mappedData = mapData(results.data as any[]);
            onDataLoaded(mappedData);
          },
          error: (err) => setError(`Error al procesar CSV: ${err.message}`),
        });
      } else if (extension === 'xlsx' || extension === 'xls') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          const mappedData = mapData(jsonData as any[]);
          onDataLoaded(mappedData);
        };
        reader.readAsArrayBuffer(file);
      } else {
        setError('Formato de archivo no soportado. Use .xls, .xlsx o .csv');
      }
    } catch (err) {
      setError('Error al leer el archivo');
      console.error(err);
    }
  };

  const mapData = (raw: any[]): SalesData[] => {
    return raw.map((row) => {
      // Normalizar nombres de columnas (ignorar mayúsculas/minúsculas, acentos y espacios)
      const getVal = (keys: string[]) => {
        const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
        const normalizedKeys = keys.map(normalize);
        const key = Object.keys(row).find(k => normalizedKeys.includes(normalize(k)));
        return key ? row[key] : null;
      };

      const fechaRaw = getVal(['fecha', 'date']);
      let fecha: Date;

      if (typeof fechaRaw === 'number') {
        // Excel serial date
        fecha = XLSX.utils.format_cell({ v: fechaRaw, t: 'd' }) ? new Date((fechaRaw - 25569) * 86400 * 1000) : new Date();
      } else if (typeof fechaRaw === 'string') {
        const formats = ['dd/MM/yyyy', 'MM/dd/yyyy', 'yyyy-MM-dd', 'dd-MM-yyyy'];
        let parsedDate = new Date(fechaRaw);
        if (!isValid(parsedDate)) {
          for (const f of formats) {
            const p = parse(fechaRaw, f, new Date());
            if (isValid(p)) {
              parsedDate = p;
              break;
            }
          }
        }
        fecha = isValid(parsedDate) ? parsedDate : new Date();
      } else {
        fecha = new Date();
      }

      return {
        cliente: String(getVal(['cliente', 'customer']) || 'N/A').trim(),
        pais: String(getVal(['pais', 'country']) || 'N/A').trim(),
        canal: String(getVal(['canal', 'channel']) || 'N/A').trim(),
        formaPago: String(getVal(['forma de pago', 'forma pago', 'payment method', 'payment']) || 'N/A').trim(),
        producto: String(getVal(['producto', 'product']) || 'N/A').trim(),
        vendedor: String(getVal(['vendedor', 'seller', 'salesperson']) || 'N/A').trim(),
        fecha,
        ventas: Number(getVal(['ventas', 'sales', 'amount']) || 0),
        cantidad: Number(getVal(['cantidad', 'quantity', 'qty']) || 0),
      };
    });
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200
          ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 bg-white hover:border-slate-400'}
        `}
      >
        <input
          type="file"
          accept=".xlsx, .xls, .csv"
          onChange={onFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
            <Upload size={32} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Cargar archivo de ventas</h3>
            <p className="text-slate-500 mt-1">Arrastra y suelta tu archivo Excel o CSV aquí, o haz clic para seleccionar</p>
          </div>
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1 text-xs font-medium text-slate-400 uppercase tracking-wider">
              <FileText size={14} /> .XLSX
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-slate-400 uppercase tracking-wider">
              <FileText size={14} /> .CSV
            </span>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-700">
          <AlertCircle size={20} />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      <div className="mt-8 bg-indigo-50 rounded-xl p-6 border border-indigo-100">
        <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-widest mb-3">Columnas requeridas</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {['Cliente', 'País', 'Canal', 'Forma de Pago', 'Producto', 'Vendedor', 'Fecha', 'Ventas', 'Cantidad'].map(col => (
            <div key={col} className="text-xs text-indigo-700 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              {col}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
