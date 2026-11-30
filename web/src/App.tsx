import React from "react";
import { calcularTotal } from "./carrito/calcularTotal";
import {
  actualizarCantidadProducto,
  agregarProductoAlPedido,
  confirmarPedido,
  seleccionarCooperativa,
  vaciarCarrito,
} from "./store/feriaSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

export function App(): React.ReactElement {
  const dispatch = useAppDispatch();
  const {
    cooperativas,
    productos,
    carrito,
    pedidos,
    cooperativaSeleccionadaId,
  } = useAppSelector((state) => state.feria);

  const productosFiltrados = cooperativaSeleccionadaId
    ? productos.filter(
        (producto) => producto.cooperativaId === cooperativaSeleccionadaId
      )
    : productos;

  const totalCarrito = calcularTotal(
    carrito.map((item) => ({
      precio: item.producto.precio,
      cantidad: item.cantidad,
      descuento: item.producto.descuento,
    }))
  );

  const obtenerNombreCooperativa = (cooperativaId: string): string => {
    const cooperativa = cooperativas.find((c) => c.id === cooperativaId);
    return cooperativa ? cooperativa.nombre : "Cooperativa Andina";
  };

  return (
    <div className="contenedor-principal">
      <header className="encabezado">
        <div>
          <span className="etiqueta-superior">Comercio Justo y Solidario</span>
          <h1>Feria Andina</h1>
          <p className="subtitulo">
            Catálogo directo de cooperativas productoras del Noroeste Argentino
          </p>
        </div>
        <div className="resumen-encabezado">
          <div className="stat">
            <strong>{cooperativas.length}</strong>
            <span>Cooperativas</span>
          </div>
          <div className="stat">
            <strong>{productos.length}</strong>
            <span>Productos</span>
          </div>
          <div className="stat">
            <strong>{pedidos.length}</strong>
            <span>Pedidos</span>
          </div>
        </div>
      </header>

      <section className="seccion-cooperativas">
        <div className="cabecera-seccion">
          <h2>Cooperativas Productoras</h2>
          <button
            type="button"
            className={`boton-filtro ${
              cooperativaSeleccionadaId === null ? "activo" : ""
            }`}
            onClick={() => dispatch(seleccionarCooperativa(null))}
          >
            Ver todas las cooperativas
          </button>
        </div>

        <div className="grilla-cooperativas">
          {cooperativas.map((cooperativa) => {
            const seleccionada = cooperativaSeleccionadaId === cooperativa.id;
            return (
              <article
                key={cooperativa.id}
                className={`tarjeta-cooperativa ${
                  seleccionada ? "seleccionada" : ""
                }`}
                onClick={() =>
                  dispatch(
                    seleccionarCooperativa(seleccionada ? null : cooperativa.id)
                  )
                }
              >
                <span className="region-cooperativa">{cooperativa.region}</span>
                <h3>{cooperativa.nombre}</h3>
                <p>{cooperativa.descripcion}</p>
              </article>
            );
          })}
        </div>
      </section>

      <main className="disposicion-tienda">
        <section className="seccion-productos">
          <h2>Productos Disponibles ({productosFiltrados.length})</h2>
          <div className="grilla-productos">
            {productosFiltrados.map((producto) => {
              const porcentajeDescuento = producto.descuento
                ? Math.round(producto.descuento * 100)
                : 0;
              const precioFinal = calcularTotal([
                {
                  precio: producto.precio,
                  cantidad: 1,
                  descuento: producto.descuento,
                },
              ]);

              return (
                <article key={producto.id} className="tarjeta-producto">
                  <div className="cabecera-producto">
                    <span className="categoria-producto">
                      {producto.categoria}
                    </span>
                    {porcentajeDescuento > 0 && (
                      <span className="insignia-descuento">
                        -{porcentajeDescuento}%
                      </span>
                    )}
                  </div>
                  <h3>{producto.nombre}</h3>
                  <p className="cooperativa-producto">
                    {obtenerNombreCooperativa(producto.cooperativaId)}
                  </p>
                  <div className="pie-producto">
                    <div className="bloque-precio">
                      {porcentajeDescuento > 0 && (
                        <span className="precio-original">
                          ${producto.precio.toFixed(2)}
                        </span>
                      )}
                      <span className="precio-actual">
                        ${precioFinal.toFixed(2)}
                      </span>
                      <span className="unidad-producto">
                        / {producto.unidad}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="boton-primario"
                      onClick={() => dispatch(agregarProductoAlPedido(producto))}
                    >
                      Agregar
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="panel-pedido">
          <div className="tarjeta-carrito">
            <div className="cabecera-carrito">
              <h2>Tu Pedido</h2>
              {carrito.length > 0 && (
                <button
                  type="button"
                  className="boton-texto"
                  onClick={() => dispatch(vaciarCarrito())}
                >
                  Vaciar
                </button>
              )}
            </div>

            {carrito.length === 0 ? (
              <p className="mensaje-vacio">
                Tu carrito está vacío. Seleccioná productos de las cooperativas
                para armar tu pedido.
              </p>
            ) : (
              <>
                <ul className="lista-carrito">
                  {carrito.map((item) => {
                    const subtotalItem = calcularTotal([
                      {
                        precio: item.producto.precio,
                        cantidad: item.cantidad,
                        descuento: item.producto.descuento,
                      },
                    ]);
                    return (
                      <li key={item.producto.id} className="item-carrito">
                        <div>
                          <strong>{item.producto.nombre}</strong>
                          <span className="detalle-item">
                            ${item.producto.precio.toFixed(2)} × {item.cantidad}
                            {item.producto.descuento
                              ? ` (-${Math.round(
                                  item.producto.descuento * 100
                                )}%)`
                              : ""}
                          </span>
                        </div>
                        <div className="acciones-item">
                          <button
                            type="button"
                            className="boton-cantidad"
                            onClick={() =>
                              dispatch(
                                actualizarCantidadProducto({
                                  productoId: item.producto.id,
                                  cantidad: item.cantidad - 1,
                                })
                              )
                            }
                          >
                            -
                          </button>
                          <span>{item.cantidad}</span>
                          <button
                            type="button"
                            className="boton-cantidad"
                            onClick={() =>
                              dispatch(
                                actualizarCantidadProducto({
                                  productoId: item.producto.id,
                                  cantidad: item.cantidad + 1,
                                })
                              )
                            }
                          >
                            +
                          </button>
                          <strong className="subtotal-item">
                            ${subtotalItem.toFixed(2)}
                          </strong>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="resumen-total">
                  <span>Total del pedido</span>
                  <strong>${totalCarrito.toFixed(2)}</strong>
                </div>

                <button
                  type="button"
                  className="boton-confirmar"
                  onClick={() => dispatch(confirmarPedido())}
                >
                  Confirmar pedido
                </button>
              </>
            )}
          </div>

          {pedidos.length > 0 && (
            <div className="tarjeta-historial">
              <h3>Pedidos Confirmados</h3>
              <ul className="lista-pedidos">
                {pedidos.map((pedido) => (
                  <li key={pedido.id} className="item-pedido">
                    <div className="cabecera-item-pedido">
                      <strong>{pedido.id}</strong>
                      <span className="estado-pedido">{pedido.estado}</span>
                    </div>
                    <p>
                      {pedido.items.reduce((acc, i) => acc + i.cantidad, 0)}{" "}
                      unidades · {pedido.fecha}
                    </p>
                    <strong className="total-item-pedido">
                      Total: ${pedido.total.toFixed(2)}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}

