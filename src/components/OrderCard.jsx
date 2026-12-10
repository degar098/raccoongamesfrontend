import { IoReceiptOutline, IoGameControllerOutline,
         IoRocketOutline, IoStorefrontOutline,
         IoTrashBinOutline
       } from "react-icons/io5";
import OrderInfo from "./OrderInfo";
import ShippingInfo from "./ShippingInfo";
import CartInfo from './CartInfo';
import PaymentInfo from './PaymentInfo';
import { useState } from "react";
import { useOrders } from "../context/UseOrdersContext";
import ToolTip from '@mui/material/Tooltip';
import { MdOutlineCancel } from "react-icons/md";
import ConfirmModal from './ConfirmModal';
import { useAuth } from "../context/UseAuthContext";
import { FINALES, orderHasPhysical } from "../utils/orderOptions";

function OrderCard({ order }) {
  const [activeTab, setActiveTab] = useState('info');
  const { updateStatusOrder, deleteOrder } = useOrders();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isAdmin } = useAuth();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  if (!order){
    return <div>No hay datos para el pedido</div>
  }

  const hasPhysical = orderHasPhysical(order);

  const tabs = [
    {
      label: 'Información del pedido',
      value: 'info',
      icon: <IoReceiptOutline size={20} className="mr-2" />,
      content: <OrderInfo order={order} />
    },
    {
      label: 'Juegos del pedido',
      value: 'items',
      icon: <IoGameControllerOutline size={20} className="mr-2" />,
      content: <CartInfo items={order.items}
                         paid={order.estado_pago === 'pagado'} />
    },
    {
      label: 'Detalles de pago',
      value: 'payment',
      icon: <IoStorefrontOutline size={20} className="mr-2" />,
      content: <PaymentInfo
                  method={order.metodo_pago}
                  last4={order.tarjeta_ultimos4}
                  pickupName={order.nombre_recoge}
                  hasPhysical={hasPhysical}
                  paymentStatus={order.estado_pago}
                />
    }
  ]; 


  if (order.direccion_envio){
    tabs.push({
      label: 'Datos de envío',
      value: 'shipping',
      icon: <IoRocketOutline size={20} className="mr-2" />,
      content: <ShippingInfo
                  name={order.nombre_destinatario}
                  address={order.direccion_envio}
                  phone={order.telefono_envio}
                />
    });
  }; 

  const canCancel = isAdmin
    ? order.estado_pago !== 'pagado' && !FINALES.includes(order.estatus)
    : order.estatus === 'pendiente';

  const cancellOrder = (orderId) => {
    setIsModalOpen(false);
    updateStatusOrder(orderId, { estatus: 'cancelado' });
  }; 

  const handleDeleteOrder = (orderId) => {
    if (order.estatus === 'cancelado'){
      setIsDeleteModalOpen(false);
      deleteOrder(orderId);
    };
  }; 

  return (
    <div className='w-full min-w-0 grow bg-white shadow-md rounded-lg overflow-hidden'>
      <div className='border-b border-gray-200'>
        <div className='flex justify-around items-center m-2'>
          <div>
            <h2 className='text-xl sm:text-sm font-semibold p-2 text-blue-700 text-center'>
              Información del pedido
            </h2>
          </div>
          <div>
            <ToolTip title="Cancelar pedido"
                     className={ canCancel ? '' : 'hidden' }
            >
              <button
                type='button'
                className='bg-red-400 hover:bg-red-500 text-white p-2
                          rounded-lg text-sm'
                onClick={ ()=>{ setIsModalOpen(true) } }
              >
                <MdOutlineCancel size={20} />
              </button>
            </ToolTip>
            <ConfirmModal
              isOpen={ isModalOpen }
              onClose={ ()=>setIsModalOpen(false) }
              onConfirm={ ()=>cancellOrder(order._id) }
              title={'Cancelar pedido'}
              text={'¿Estás seguro que deseas cancelar este pedido? Esta acción no se puede deshacer'}
              btnAccept={'Confirmar'}
              btnCancel={'Cancelar'}
            />
            <ToolTip title='Eliminar pedido'
                     className={ isAdmin && order.estatus === 'cancelado' ? '' : 'hidden' }
            >
              <button
                type='button'
                className='bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-lg text-sm ml-1'
                onClick={ ()=>{ setIsDeleteModalOpen(true) } }
              >
                <IoTrashBinOutline size={20} />
              </button>
            </ToolTip>
            <ConfirmModal
              isOpen={ isDeleteModalOpen }
              onClose={ ()=>setIsDeleteModalOpen(false) }
              onConfirm={ ()=>handleDeleteOrder(order._id) }
              title={'Eliminar pedido'}
              text={'¿Estás seguro que deseas eliminar este pedido? Esta acción no se puede deshacer'}
              btnAccept={'Eliminar'}
              btnCancel={'Cancelar'}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b">
          {
            tabs.map( ({ label, value, icon }) => (
              <button
                type='button'
                key={value}
                onClick={ ()=>setActiveTab(value) }
                className={`min-w-0 flex flex-col items-center justify-center gap-1
                            px-1 sm:px-2 py-2 text-[11px] sm:text-xs font-medium text-center leading-tight
                  ${
                    activeTab === value
                      ? 'border-b-2 border-blue-500 text-blue-600'
                      : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                {icon} {label}
              </button>
            ))
          }
        </div>
      </div>
      <div className="p-0">
        {tabs.find( (tab)=> tab.value === activeTab)?.content}
      </div>
    </div>
  )
}

export default OrderCard
