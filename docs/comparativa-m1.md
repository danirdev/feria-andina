# Comparativa M1 · calcularTotal

## Herramientas usadas

- Herramienta A: Antigravity
- Herramienta B: Cursor

## Comparación

| Criterio                             | Herramienta A                                  | Herramienta B                             |
| ------------------------------------ | ---------------------------------------------- | ----------------------------------------- |
| Tiempo hasta una versión aceptable   | menos de un 1 minuto                           | menos de 1 minuto                         |
| Correcciones necesarias              | Ninguna en código (agregó `package-lock.json`) | Ninguna (commit limpio)                   |
| Tests (¿pasan? ¿cubren casos borde?) | Pasan los 3 tests pedidos                      | Pasan los 3 tests pedidos                 |
| Fidelidad a AGENTS.md                | Alta (sin `any`, español, commit `feat:`)      | Alta (sin `any`, español, commit `feat:`) |

## Qué acepté, qué corregí y por qué

- **Acepté:** La función `calcularTotal`, la interfaz `ItemCarrito`, el redondeo a 2 decimales y los 3 tests en Vitest.
- **Diferencia:** Antigravity usó una variable `subtotal` (más legible) y Cursor sumó directo en `total += ...` (más conciso).
- **Corrección:** En Antigravity hubo que cuidar que no se suban archivos extra como `package-lock.json`.

## Un caso borde que el prompt no contemplaba

- **Descuento inválido (`< 0` o `> 1`) o precio negativo:** Si se pasa `descuento: 15` (en vez de `0.15`) o un precio negativo, la función no lanza error y devuelve un total negativo.

## Para qué tarea usaría cada herramienta

- **Antigravity:** Tareas grandes de varios archivos donde sirve que el agente corra tests y comandos solo.
- **Cursor:** Cambios rápidos y puntuales mientras escribo código en un archivo.
