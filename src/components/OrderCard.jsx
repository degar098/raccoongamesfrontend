import { useState } from 'react';
import { useAuth } from '../context/UseAuthContext';
import { useOrders } from '../context/UseOrdersContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { allowedStatus, ESTATUS, FINALES, orderHasPhysical } from '../utils/orderOptions';
import ConfirmModal from './ConfirmModal';
import Plataforma from './Plataforma';
import RutaPedido from './RutaPedido';
import Icono from './ui/Icono';

function Dato({ nombre, children }) {
  return (
    <div className='flex flex-wrap items-center justify-between gap-x-4 py-1.5'>
      <dt className='text-suave'>{nombre}</dt>
      <dd className='text-right wrap-anywhere'>{children ?? '—'}</dd>
    </div>
  )
}

function Juegos({ order }) {
  const { t, precio } = useIdioma();
  const pagado = order.estado_pago === 'pagado';
  return (
    <ul className='divide-y-3 divide-linea-suave'>
      {(order.items ?? []).map((item) => {
        const juego = item.producto_id;
        const digital = juego?.formato === 'digital';
        return (
          <li key={item._id} className='flex gap-3 py-3 first:pt-0'>
            { juego?.imagen && <img src={juego.imagen} alt='' className='h-16 w-12 shrink-0 bg-panel2 object-contain' loading='lazy' /> }
            <div className='min-w-0 flex-1'>
              <p className='font-medium'>{item.cantidad} × {juego?.titulo ?? t.pedidos.eliminado}</p>
              {
                juego && (
                  <div className='mt-1 flex flex-wrap gap-1.5'>
                    <Plataforma valor={juego.plataforma} />
                    <span className='etiqueta'>{ digital ? t.pedidos.digital : t.pedidos.fisico }</span>
                  </div>
                )
              }
              {
                digital && (
                  pagado && item.codigos?.length > 0
                    ? item.codigos.map((c) => (
                        <p key={c} className='mt-2 flex flex-wrap items-center gap-2 bg-panel2 px-2 py-1 text-sm'>
                          <Icono nombre='llave' size={16} /> {t.pedidos.codigo}: <code className='font-bold select-all'>{c}</code>
                        </p>
                      ))
                    : <p className='mt-1 text-sm text-suave'>{t.pedidos.codigoPendiente}</p>
                )
              }
            </div>
            <span className='shrink-0 tabular-nums'>{precio(item.cantidad * item.precio_unitario)}</span>
          </li>
        )
      })}
    </ul>
  )
}

function OrderCard({ order }) {
  const { isAdmin } = useAuth();
  const { updateStatusOrder, confirmPayment, deleteOrder } = useOrders();
  const { t, precio, fechaHora } = useIdioma();
  const [activeTab, setActiveTab] = useState('info');
  const [modal, setModal] = useState(null);

  const p = t.pedidos;
  const pagado = order.estado_pago === 'pagado';
  const permitidos = allowedStatus(order);
  const conTarjeta = order.metodo_pago === 'tarjeta';

  const tabs = [
    { value: 'info', label: p.info, icono: 'recibo' },
    { value: 'items', label: p.juegos, icono: 'control' },
    { value: 'payment', label: p.pago, icono: conTarjeta ? 'tarjeta' : 'tienda' },
    ...(order.direccion_envio ? [{ value: 'shipping', label: p.envio, icono: 'camion' }] : [])
  ];

  // El administrador cancela mientras no se haya pagado; el cliente, solo si está pendiente
  const canCancel = isAdmin
    ? !pagado && !FINALES.includes(order.estatus)
    : order.estatus === 'pendiente';
  const canConfirmPayment = isAdmin && !pagado && order.estatus === 'pendiente';
  const canDelete = isAdmin && order.estatus === 'cancelado';

  const modales = {
    cancelar: {
      danger: true, title: p.cancelar, text: p.cancelarTexto, btnAccept: p.cancelar, btnCancel: p.noCancelar,
      accion: () => updateStatusOrder(order._id, { estatus: 'cancelado' })
    },
    eliminar: { danger: true, title: p.eliminar, text: p.eliminarTexto, btnAccept: t.comun.eliminar, accion: () => deleteOrder(order._id) },
    pago: { title: p.confirmarPago, text: p.confirmarPagoTexto, btnAccept: p.confirmarPago, accion: () => confirmPayment(order._id) }
  };
  const estadoPago = (
    <span className={`font-semibold ${pagado ? 'text-verde' : 'text-aviso'}`}>{ pagado ? p.pagado : p.pendiente }</span>
  );

  return (
    <article className='pixel @container flex min-w-0 flex-col bg-panel p-5'>
      <div className='mb-5 flex flex-wrap items-baseline justify-between gap-x-4'>
        {/* Los últimos 6 alcanzan para distinguirlos; el id completo queda en el title */}
        <h2 className='text-xl font-semibold' title={order._id}>{p.pedido(order._id.slice(-6).toUpperCase())}</h2>
        <span className='font-pixel text-xl font-bold'>{precio(order.total)}</span>
      </div>

      <RutaPedido order={order} />

      <div className='mt-5 flex flex-wrap border-b-3 border-linea-suave'>
        {
          tabs.map(({ value, label, icono }) => (
            <button key={value}
                    type='button'
                    aria-pressed={activeTab === value}
                    onClick={() => setActiveTab(value)}
                    className={`-mb-0.75 flex items-center gap-1.5 border-b-3 px-2.5 py-2 font-pixel ${
                      activeTab === value ? 'border-tinta' : 'border-transparent text-suave hover:text-tinta'
                    }`}
            >
              <Icono nombre={icono} size={18} /> {label}
            </button>
          ))
        }
      </div>

      <div key={activeTab} className='entra grow py-4'>
        {
          activeTab === 'info' && (
            <dl className='gap-x-16 @3xl:grid @3xl:grid-cols-2'>
              {
                isAdmin && order.usuario_id?.username && (
                  <Dato nombre={p.cliente}>{order.usuario_id.username} ({order.usuario_id.email})</Dato>
                )
              }
              {
                isAdmin && permitidos.length > 0 && (
                  <Dato nombre={p.estatusPedido}>
                    <select value={order.estatus} aria-label={p.cambiarEstatus} className='campo py-1! text-sm'
                            onChange={(e) => {
                              if (e.target.value === 'cancelado') setModal('cancelar');
                              else updateStatusOrder(order._id, { estatus: e.target.value });
                            }}
                    >
                      {
                        ESTATUS.filter((e) => e === order.estatus || permitidos.includes(e))
                          .map((e) => <option key={e} value={e}>{p.estatus[e]}</option>)
                      }
                    </select>
                  </Dato>
                )
              }
              <Dato nombre={p.estadoPago}>{estadoPago}</Dato>
              <Dato nombre={p.fecha}>{fechaHora(order.createdAt)}</Dato>
              <Dato nombre={p.productos}>{order.total_productos}</Dato>
              <Dato nombre={t.carrito.subtotal}>{precio(order.subtotal)}</Dato>
              <Dato nombre={t.carrito.iva}>{precio(order.iva)}</Dato>
            </dl>
          )
        }
        { activeTab === 'items' && <Juegos order={order} /> }
        {
          activeTab === 'payment' && (
            <dl className='gap-x-16 @3xl:grid @3xl:grid-cols-2'>
              <Dato nombre={p.metodo}>{ conTarjeta ? p.tarjeta : order.metodo_pago === 'tienda' ? p.tienda : p.sinMetodo }</Dato>
              { conTarjeta && <Dato nombre={p.terminacion}>{order.tarjeta_ultimos4}</Dato> }
              {
                order.metodo_pago === 'tienda' && (
                  <>
                    <Dato nombre={p.entrega}>{ orderHasPhysical(order) ? p.recoger : p.entregaDigital }</Dato>
                    <Dato nombre={orderHasPhysical(order) ? p.recoge : p.cliente}>{order.nombre_recoge}</Dato>
                  </>
                )
              }
              <Dato nombre={p.estadoPago}>{estadoPago}</Dato>
            </dl>
          )
        }
        {
          activeTab === 'shipping' && (
            <dl className='gap-x-16 @3xl:grid @3xl:grid-cols-2'>
              <Dato nombre={p.destinatario}>{order.nombre_destinatario}</Dato>
              <Dato nombre={t.compra.domicilio}>{order.direccion_envio}</Dato>
              <Dato nombre={t.compra.telefono}>{order.telefono_envio}</Dato>
            </dl>
          )
        }
      </div>

      {
        (canCancel || canConfirmPayment || canDelete) && (
          <div className='flex flex-wrap justify-end gap-1'>
            {
              canCancel && (
                <button type='button' className='boton text-lg' onClick={() => setModal('cancelar')}>{p.cancelar}</button>
              )
            }
            {
              canConfirmPayment && (
                <button type='button' className='boton boton-principal text-lg' onClick={() => setModal('pago')}>
                  <Icono nombre='moneda' /> {p.confirmarPago}
                </button>
              )
            }
            {
              canDelete && (
                <button type='button' className='boton text-lg' onClick={() => setModal('eliminar')}>
                  <Icono nombre='basura' className='text-rojo' /> {p.eliminar}
                </button>
              )
            }
          </div>
        )
      }
      {
        Object.entries(modales).map(([nombre, { accion, ...props }]) => (
          <ConfirmModal key={nombre}
                        {...props}
                        isOpen={modal === nombre}
                        onClose={() => setModal(null)}
                        onConfirm={() => { setModal(null); accion(); }}
          />
        ))
      }
    </article>
  )
}

export default OrderCard
