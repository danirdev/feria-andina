import pg from "pg";
import { Cooperativa, ItemPedido, Pedido, Producto } from "./types/dominio.js";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const cooperativasMemoria: Cooperativa[] = [
  {
    id: "coop-1",
    nombre: "Cooperativa Agrícola Quebrada",
    region: "Quebrada de Humahuaca, Jujuy",
    descripcion: "Productores familiares de papines andinos, quinua y maíz morado agroecológico.",
  },
  {
    id: "coop-2",
    nombre: "Cooperativa Textil Puna",
    region: "Abra Pampa, Jujuy",
    descripcion: "Tejedoras artesanales de fibra de llama y oveja con tintes naturales.",
  },
  {
    id: "coop-3",
    nombre: "Cooperativa Valles Calchaquíes",
    region: "Cachi, Salta",
    descripcion: "Elaboración comunitaria de especias, pimentón dulce y dulces regionales.",
  },
];

const productosMemoria: Producto[] = [
  {
    id: "prod-1",
    nombre: "Quinua Real Orgánica",
    categoria: "Granos Andinos",
    precio: 4200,
    descuento: 0.1,
    unidad: "kg",
    cooperativaId: "coop-1",
  },
  {
    id: "prod-2",
    nombre: "Papines Andinos Seleccionados",
    categoria: "Huerta",
    precio: 3100,
    unidad: "kg",
    cooperativaId: "coop-1",
  },
  {
    id: "prod-3",
    nombre: "Manta Tejida en Telar",
    categoria: "Textiles",
    precio: 38500,
    descuento: 0.15,
    unidad: "unidad",
    cooperativaId: "coop-2",
  },
  {
    id: "prod-5",
    nombre: "Pimentón Dulce de Cachi",
    categoria: "Especias",
    precio: 2950,
    descuento: 0.05,
    unidad: "250g",
    cooperativaId: "coop-3",
  },
];

const pedidosMemoria: Pedido[] = [];

export function calcularTotalPedido(items: ItemPedido[]): number {
  let total = 0;
  for (const item of items) {
    if (item.cantidad < 0) {
      throw new Error("Cantidad inválida");
    }
    const descuento = item.descuento ?? 0;
    total += item.precio * item.cantidad * (1 - descuento);
  }
  return Math.round((total + Number.EPSILON) * 100) / 100;
}

export async function listarCooperativas(): Promise<Cooperativa[]> {
  if (!process.env.DATABASE_URL) {
    return cooperativasMemoria;
  }
  const resultado = await pool.query<Cooperativa>(
    "SELECT id, nombre, region, descripcion FROM cooperativas ORDER BY nombre ASC"
  );
  return resultado.rows;
}

export async function listarProductos(): Promise<Producto[]> {
  if (!process.env.DATABASE_URL) {
    return productosMemoria;
  }
  const resultado = await pool.query<Producto>(
    'SELECT id, nombre, categoria, precio, descuento, unidad, cooperativa_id AS "cooperativaId" FROM productos ORDER BY nombre ASC'
  );
  return resultado.rows;
}

export async function listarPedidos(): Promise<Pedido[]> {
  if (!process.env.DATABASE_URL) {
    return pedidosMemoria;
  }
  const resultado = await pool.query<Pedido>(
    'SELECT id, cooperativa_id AS "cooperativaId", items, total, estado, creado_en AS "creadoEn" FROM pedidos ORDER BY creado_en DESC'
  );
  return resultado.rows;
}

export async function crearPedido(
  cooperativaId: string,
  items: ItemPedido[]
): Promise<Pedido> {
  const total = calcularTotalPedido(items);
  const nuevoPedido: Pedido = {
    id: `PED-${pedidosMemoria.length + 1}`,
    cooperativaId,
    items,
    total,
    estado: "confirmado",
    creadoEn: new Date().toISOString(),
  };

  if (!process.env.DATABASE_URL) {
    pedidosMemoria.unshift(nuevoPedido);
    return nuevoPedido;
  }

  const resultado = await pool.query<Pedido>(
    'INSERT INTO pedidos (id, cooperativa_id, items, total, estado, creado_en) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, cooperativa_id AS "cooperativaId", items, total, estado, creado_en AS "creadoEn"',
    [
      nuevoPedido.id,
      nuevoPedido.cooperativaId,
      JSON.stringify(nuevoPedido.items),
      nuevoPedido.total,
      nuevoPedido.estado,
      nuevoPedido.creadoEn,
    ]
  );
  return resultado.rows[0];
}

