export interface SalesData {
  cliente: string;
  pais: string;
  canal: string;
  formaPago: string;
  producto: string;
  vendedor: string;
  fecha: Date;
  ventas: number;
  cantidad: number;
}

export interface FilterState {
  fechaInicio: string;
  fechaFin: string;
  pais: string[];
  canal: string[];
  vendedor: string[];
  producto: string[];
  formaPago: string[];
  minVentas: string;
  maxVentas: string;
  minCantidad: string;
  maxCantidad: string;
}
