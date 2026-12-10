import OrderCard from '../components/OrderCard';
import { useEffect, useState } from 'react';
import { useOrders } from '../context/UseOrdersContext';
import { useAuth } from '../context/UseAuthContext';
import { ESTATUS } from '../utils/orderOptions';
import { labelOf } from '../utils/productOptions';

function OrdersPage() {
  const { getOrders, orders } = useOrders();
  const { isAdmin } = useAuth();
  const [filtro, setFiltro] = useState('todos');

  useEffect(() => {
    getOrders();
  }, []);

  if (orders.length === 0)
    return (<h1>No hay pedidos para listar</h1>)

  const filtered = filtro === 'todos'
    ? orders
    : orders.filter((order) => order.estatus === filtro);

  const opciones = [
    { value: 'todos', label: 'Todos', total: orders.length },
    ...ESTATUS.map((e) => ({
      ...e,
      total: orders.filter((order) => order.estatus === e.value).length
    }))
  ];

  return (
    <div>
      {
        isAdmin && (
          <div className='flex flex-wrap gap-2 mb-3'>
            {
              opciones.map((o) => (
                <button key={o.value}
                        type='button'
                        onClick={() => setFiltro(o.value)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          filtro === o.value
                            ? 'bg-sky-600 text-white'
                            : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                        }`}
                >
                  {o.label} ({o.total})
                </button>
              ))
            }
          </div>
        )
      }
      {
        filtered.length === 0 ? (
          <p>No hay pedidos con estatus "{labelOf(ESTATUS, filtro)}"</p>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2'>
            {
              filtered.map((order) => (
                <OrderCard
                  order={order}
                  key={order._id}
                />
              ))
            }
          </div>
        )
      }
    </div>
  )
}

export default OrdersPage
