import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { calcularTotal } from "../carrito/calcularTotal";
import { Cooperativa, ItemPedido, Pedido, Producto } from "../types/dominio";

export interface EstadoFeria {
  cooperativas: Cooperativa[];
  productos: Producto[];
  carrito: ItemPedido[];
  pedidos: Pedido[];
  cooperativaSeleccionadaId: string | null;
}

const cooperativasIniciales: Cooperativa[] = [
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

const productosIniciales: Producto[] = [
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
    id: "prod-4",
    nombre: "Gorrito de Lana de Llama",
    categoria: "Textiles",
    precio: 12400,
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
  {
    id: "prod-6",
    nombre: "Dulce de Cayote con Nueces",
    categoria: "Conservas",
    precio: 5400,
    unidad: "frasco 500g",
    cooperativaId: "coop-3",
  },
];

const estadoInicial: EstadoFeria = {
  cooperativas: cooperativasIniciales,
  productos: productosIniciales,
  carrito: [],
  pedidos: [],
  cooperativaSeleccionadaId: null,
};

const feriaSlice = createSlice({
  name: "feria",
  initialState: estadoInicial,
  reducers: {
    seleccionarCooperativa(state, action: PayloadAction<string | null>) {
      state.cooperativaSeleccionadaId = action.payload;
    },
    agregarProductoAlPedido(state, action: PayloadAction<Producto>) {
      const existente = state.carrito.find(
        (item) => item.producto.id === action.payload.id
      );
      if (existente) {
        existente.cantidad += 1;
      } else {
        state.carrito.push({
          producto: action.payload,
          cantidad: 1,
        });
      }
    },
    actualizarCantidadProducto(
      state,
      action: PayloadAction<{ productoId: string; cantidad: number }>
    ) {
      const { productoId, cantidad } = action.payload;
      if (cantidad <= 0) {
        state.carrito = state.carrito.filter(
          (item) => item.producto.id !== productoId
        );
        return;
      }
      const item = state.carrito.find((i) => i.producto.id === productoId);
      if (item) {
        item.cantidad = cantidad;
      }
    },
    vaciarCarrito(state) {
      state.carrito = [];
    },
    confirmarPedido(state) {
      if (state.carrito.length === 0) {
        return;
      }

      const total = calcularTotal(
        state.carrito.map((item) => ({
          precio: item.producto.precio,
          cantidad: item.cantidad,
          descuento: item.producto.descuento,
        }))
      );

      const nuevoPedido: Pedido = {
        id: `PED-${state.pedidos.length + 1}`,
        items: state.carrito.map((item) => ({ ...item })),
        total,
        estado: "confirmado",
        fecha: new Date().toLocaleTimeString("es-AR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      state.pedidos.unshift(nuevoPedido);
      state.carrito = [];
    },
  },
});

export const {
  seleccionarCooperativa,
  agregarProductoAlPedido,
  actualizarCantidadProducto,
  vaciarCarrito,
  confirmarPedido,
} = feriaSlice.actions;

export default feriaSlice.reducer;

