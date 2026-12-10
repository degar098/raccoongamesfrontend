import OrderStatus from './OrderStatus';
import { ESTATUS } from '../utils/orderOptions';

function SelectOrderStatus({ status, onChange, allowed = [] }) {
  const isDisabled = allowed.length === 0;

  const handleSelectChange = (e)=>{
    const newStatus = e.target.value;
    if (newStatus !== status)
      onChange(newStatus);
  }; 

  return (
    <div className="relative flex select text-xs">
      <div className="flex items-center space-x-3 mb-4">
        <select
          value={status}
          disabled={isDisabled}
          onChange={handleSelectChange}
          className="flex-1 py-1 bg-transparent focus:outline-none disabled:cursor-not-allowed"
        >
          {ESTATUS.map((option) => (
            <option key={option.value}
                    value={option.value}
                    disabled={option.value !== status && !allowed.includes(option.value)}
            >
              {option.label}
            </option>
          ))}
        </select>
        <OrderStatus status={status} showLabel={false} />
      </div>
    </div>
  )
}

export default SelectOrderStatus
