import { useState } from 'react';
import OrderStatus from './OrderStatus';
import SelectOrderStatus from './SelectOrderStatus';
import ConfirmModal from './ConfirmModal';
import { useAuth } from '../context/UseAuthContext';
import { useOrders } from '../context/UseOrdersContext';
import { formatPrice } from '../utils/productOptions';
import { allowedStatus } from '../utils/orderOptions';
import { IoCashOutline } from 'react-icons/io5';
import ToolTip from '@mui/material/Tooltip';

function OrderInfo({ order }) {
  const { isAdmin } = useAuth();
  const { updateStatusOrder, confirmPayment } = useOrders();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    };
    return new Date(dateString).toLocaleDateString('es-MX', options);
  }; 

  const handleStatusChange = (newStatus) => {
    updateStatusOrder(order._id, { estatus: newStatus });
  }; 

  const handleConfirmPayment = () => {
    setIsPaymentModalOpen(false);
    confirmPayment(order._id);
  }; 

  const canConfirmPayment = isAdmin &&
    order.estado_pago !== 'pagado' && order.estatus === 'pendiente';

  return (
    <div className='space-y-4 p-4 bg-white shadow-lg py-2 rounded-md text-gray-950 text-xs'>
      <div className='flex justify-between gap-2'>
        <span className='font-semibold'>ID del pedido:</span>
        <span className='break-all text-right'>{order._id}</span>
      </div>
      {
        isAdmin && order.usuario_id?.username && (
          <div className='flex justify-between gap-2'>
            <span className='font-semibold'>Cliente:</span>
            <span className='text-right'>{order.usuario_id.username} ({order.usuario_id.email})</span>
          </div>
        )
      }
      <div className='flex justify-between'>
        <span className='font-semibold'>Estatus del pedido:</span>
        {
          isAdmin ? (
            <SelectOrderStatus status={order.estatus}
                               allowed={allowedStatus(order)}
                               onChange={ handleStatusChange }
            />
          ) : <OrderStatus
                status={order.estatus}
                showLabel={true}
              />
        }
      </div>
      <div className='flex justify-between items-center'>
        <span className='font-semibold'>Estado del pago:</span>
        <span className='flex items-center gap-2'>
          <span className={ order.estado_pago === 'pagado' ? 'text-green-700 font-semibold' : 'text-yellow-600 font-semibold' }>
            { order.estado_pago === 'pagado' ? 'Pagado' : 'Pendiente' }
          </span>
          {
            canConfirmPayment && (
              <ToolTip title='Confirmar pago'>
                <button type='button'
                        className='bg-green-500 hover:bg-green-600 text-white p-1 rounded-lg'
                        onClick={ ()=>setIsPaymentModalOpen(true) }
                >
                  <IoCashOutline size={18} />
                </button>
              </ToolTip>
            )
          }
        </span>
      </div>
      <ConfirmModal
        isOpen={ isPaymentModalOpen }
        onClose={ ()=>setIsPaymentModalOpen(false) }
        onConfirm={ handleConfirmPayment }
        title={'Confirmar pago'}
        text={'¿Confirmas que se recibió el pago de este pedido? Se entregarán los códigos digitales al cliente.'}
        btnAccept={'Confirmar'}
        btnCancel={'Cancelar'}
      />
      <div className='flex justify-between'>
        <span className='font-semibold'>Cantidad de productos:</span>
        <span>{order.total_productos}</span>
      </div>
      <div className='flex justify-between'>
        <span className='font-semibold'>Subtotal (sin IVA):</span>
        <span>{formatPrice(order.subtotal)}</span>
      </div>
      <div className='flex justify-between'>
        <span className='font-semibold'>IVA (16%) incluido:</span>
        <span>{formatPrice(order.iva)}</span>
      </div>
      <div className='flex justify-between'>
        <span className='font-semibold'>Total:</span>
        <span>{formatPrice(order.total)}</span>
      </div>
      <div className='flex justify-between'>
        <span className='font-semibold'>Fecha del pedido:</span>
        <span>{formatDate(order.createdAt)}</span>
      </div>
    </div>
  )
}

export default OrderInfo
