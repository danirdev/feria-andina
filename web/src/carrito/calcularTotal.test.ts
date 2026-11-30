import { describe, expect, it } from "vitest";
import { calcularTotal } from "./calcularTotal";

describe("calcularTotal", () => {
  it("devuelve 0 cuando el carrito está vacío", () => {
    expect(calcularTotal([])).toBe(0);
  });

  it("calcula el total aplicando el descuento de un producto redondeado a 2 decimales", () => {
    const productos = [{ precio: 19.99, cantidad: 2, descuento: 0.15 }];

    expect(calcularTotal(productos)).toBe(33.98);
  });

  it('lanza un error "Cantidad inválida" si alguna cantidad es negativa', () => {
    const productos = [{ precio: 100, cantidad: -1 }];

    expect(() => calcularTotal(productos)).toThrowError("Cantidad inválida");
  });
});

