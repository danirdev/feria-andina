import { describe, expect, it } from "vitest";
import { calcularTotalPedido } from "./db.js";

describe("calcularTotalPedido (API)", () => {
  it("calcula el total de un pedido con descuento", () => {
    const total = calcularTotalPedido([
      { productoId: "prod-1", precio: 4200, cantidad: 2, descuento: 0.1 },
    ]);
    expect(total).toBe(7560);
  });

  it("lanza error si la cantidad es negativa", () => {
    expect(() =>
      calcularTotalPedido([
        { productoId: "prod-1", precio: 4200, cantidad: -1 },
      ])
    ).toThrowError("Cantidad inválida");
  });
});

