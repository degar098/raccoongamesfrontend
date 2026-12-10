import { IoCardOutline, IoStorefrontOutline, IoPersonOutline, IoCashOutline } from 'react-icons/io5';
import PaymentMethodIcon from './PaymentMethodIcon';

function PaymentInfo({ method, last4, pickupName, hasPhysical, paymentStatus }) {
  return (
    <div className='space-y-4 p-4 bg-white shadow-lg py-2 rounded-md text-gray-950 text-xs'>
      <div className='flex justify-between border-b border-gray-300'>
        <span className='flex font-semibold mb-1'>
          Tipo de pago
        </span>
        <span>
          <PaymentMethodIcon method={method} />
        </span>
      </div>
      {
        method === 'tarjeta' ? (
          <div className='flex justify-between'>
            <span className='flex font-semibold mb-1'>
              <IoCardOutline size={20} className='mr-2' />Últimos cuatro dígitos de la tarjeta:
            </span>
            <span>{last4}</span>
          </div>
        ) : method === 'tienda' ? (
          <>
            <div className='flex justify-between'>
              <span className='flex font-semibold mb-1'>
                <IoStorefrontOutline size={20} className='mr-2' />Método de entrega
              </span>
              <span>
                { hasPhysical ? 'Recoger en tienda' : 'Códigos digitales en el pedido' }
              </span>
            </div>
            <div className='flex justify-between'>
              <span className='flex font-semibold mb-1'>
                <IoPersonOutline size={20} className='mr-2' />
                { hasPhysical ? 'Nombre de quien recoge:' : 'Nombre del cliente:' }
              </span>
              <span>{pickupName}</span>
            </div>
          </>
        ) : (
          <div>
            <span>Método de pago no registrado</span>
          </div>
        )
      }
      <div className='flex justify-between'>
        <span className='flex font-semibold mb-1'>
          <IoCashOutline size={20} className='mr-2' />Estado del pago:
        </span>
        <span className={ paymentStatus === 'pagado' ? 'text-green-700 font-semibold' : 'text-yellow-600 font-semibold' }>
          { paymentStatus === 'pagado' ? 'Pagado' : 'Pendiente' }
        </span>
      </div>
    </div>
  )
}

export default PaymentInfo
