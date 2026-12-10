import { FaCreditCard, FaStore } from 'react-icons/fa';

function PaymentMethodIcon({ method }) {
  const paymentMethods = {
    tarjeta: {
      icon: FaCreditCard,
      color: 'text-indigo-500',
      label: 'Tarjeta'
    },
    tienda: {
      icon: FaStore,
      color: 'text-yellow-500',
      label: 'Pago en tienda'
    },
  };

  const config = paymentMethods[method];
  if (!config)
    return <span>{method ?? 'No registrado'}</span>;

  const IconComponent = config.icon;

  return (
    <span className='inline-flex items-center'>
      <IconComponent size={20} className={`${config.color} mr-1`} />
      <span>{config.label}</span>
    </span>
  );
}

export default PaymentMethodIcon;
