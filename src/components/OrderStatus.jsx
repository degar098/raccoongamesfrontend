import { FaClock, FaCogs, FaTruck, FaBoxOpen, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

function OrderStatus({ status, showLabel = true }) {
  const statusConfig = {
    pendiente: {
      icon: FaClock,
      color: 'text-blue-500',
      label: 'Pendiente'
    },
    procesando: {
      icon: FaCogs,
      color: 'text-yellow-500',
      label: 'Procesando'
    },
    enviado: {
      icon: FaTruck,
      color: 'text-indigo-500',
      label: 'Enviado'
    },
    entregado: {
      icon: FaBoxOpen,
      color: 'text-purple-500',
      label: 'Entregado'
    },
    completado: {
      icon: FaCheckCircle,
      color: 'text-green-500',
      label: 'Completado'
    },
    cancelado: {
      icon: FaTimesCircle,
      color: 'text-red-500',
      label: 'Cancelado'
    },
  };

  const config = statusConfig[status];

  if (!config)
    return <span>{status}</span>;

  return (
    <span className='inline-flex items-center'>
      <config.icon size={20} className={`${config.color} mr-1`} />
      { showLabel && <span>{config.label}</span> }
    </span>
  );
}

export default OrderStatus
