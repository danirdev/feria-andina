export interface Cooperativa {
  id: string;
  nombre: string;
  region: string;
  descripcion: string;
}

export interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  precio: number;
  descuento?: number;
  unidad: string;
  cooperativaId: string;
}

export interface ItemPedido {
  producto: Producto;
  cantidad: number;
}

export type EstadoPedido = "pendiente" | "confirmado";

export interface Pedido {
  id: string;
  items: ItemPedido[];
  total: number;
  estado: EstadoPedido;
  fecha: string;
}

