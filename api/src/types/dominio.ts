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
  productoId: string;
  precio: number;
  cantidad: number;
  descuento?: number;
}

export type EstadoPedido = "pendiente" | "confirmado";

export interface Pedido {
  id: string;
  cooperativaId: string;
  items: ItemPedido[];
  total: number;
  estado: EstadoPedido;
  creadoEn: string;
}

export interface NuevoPedidoInput {
  cooperativaId: string;
  items: ItemPedido[];
}

