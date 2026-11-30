import express, { Request, Response } from "express";
import {
  crearPedido,
  listarCooperativas,
  listarPedidos,
  listarProductos,
} from "./db.js";
import { NuevoPedidoInput } from "./types/dominio.js";

export const app = express();

app.use(express.json());

app.get("/api/cooperativas", async (_req: Request, res: Response) => {
  const cooperativas = await listarCooperativas();
  res.json(cooperativas);
});

app.get("/api/productos", async (_req: Request, res: Response) => {
  const productos = await listarProductos();
  res.json(productos);
});

app.get("/api/pedidos", async (_req: Request, res: Response) => {
  const pedidos = await listarPedidos();
  res.json(pedidos);
});

app.post(
  "/api/pedidos",
  async (req: Request<Record<string, never>, unknown, NuevoPedidoInput>, res: Response) => {
    try {
      const { cooperativaId, items } = req.body;
      if (!cooperativaId || !Array.isArray(items) || items.length === 0) {
        res.status(400).json({ error: "Datos de pedido inválidos" });
        return;
      }
      const pedido = await crearPedido(cooperativaId, items);
      res.status(201).json(pedido);
    } catch (error) {
      const mensaje =
        error instanceof Error ? error.message : "Error al procesar el pedido";
      res.status(400).json({ error: mensaje });
    }
  }
);

