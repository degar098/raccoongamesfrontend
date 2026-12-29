import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import OrderCard from '../components/OrderCard';
import Cargando from '../components/ui/Cargando';
import Opciones from '../components/ui/Opciones';
import Vacio from '../components/ui/Vacio';
import { useAuth } from '../context/UseAuthContext';
import { useOrders } from '../context/UseOrdersContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { ESTATUS } from '../utils/orderOptions';

function OrdersPage() {
  const { getOrders, orders } = useOrders();
  const { isAdmin } = useAuth();
  const { t } = useIdioma();
  const [filtro, setFiltro] = useState('todos');

  useEffect(() => {
    getOrders();
  }, []);

  if (orders === null) return <Cargando />;
  if (orders.length === 0)
    return (
      <Vacio titulo={t.pedidos.vacio} texto={isAdmin ? undefined : t.pedidos.vacioTexto} animo='dormido'>
        { !isAdmin && <Link to='/getallproducts' className='boton boton-principal'>{t.carrito.irTienda}</Link> }
      </Vacio>
    );

  const filtered = filtro === 'todos' ? orders : orders.filter((order) => order.estatus === filtro);
  const opciones = [
    { value: 'todos', label: `${t.pedidos.todos} (${orders.length})` },
    ...ESTATUS.map((e) => ({
      value: e,
      label: `${t.pedidos.estatus[e]} (${orders.filter((order) => order.estatus === e).length})`
    }))
  ];

  return (
    <div>
      <h1 className='mb-5 text-3xl font-bold'>{ isAdmin ? t.nav.pedidos : t.nav.misPedidos }</h1>
      {
        isAdmin && (
          <div className='mb-6'>
            <Opciones opciones={opciones} valor={filtro} onCambiar={setFiltro} etiqueta={t.pedidos.estatusPedido} />
          </div>
        )
      }
      {
        filtered.length === 0
          ? <p>{t.pedidos.sinEstatus(t.pedidos.estatus[filtro])}</p>
          : (
            <div className='grid items-start gap-6 lg:grid-cols-2'>
              { filtered.map((order) => <OrderCard order={order} key={order._id} />) }
            </div>
          )
      }
    </div>
  )
}

export default OrdersPage
