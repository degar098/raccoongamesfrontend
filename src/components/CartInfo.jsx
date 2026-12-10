import { formatPrice, PLATAFORMAS, labelOf } from '../utils/productOptions';

function CartInfo({ items, paid }) {
  return (
    <div className="space-y-4 bg-white shadow-lg py-2 rounded-md text-gray-950 text-xs">
      <div className="flex flex-col px-4 pb-4">
        {
          items?.length > 0 ? (
            <table>
              <thead>
                <tr className='text-gray-700 text-xs font-bold py-1 px-1 text-left'>
                  <th>Cant.</th>
                  <th>Juego</th>
                  <th>Precio</th>
                  <th className='text-right'>Total</th>
                </tr>
              </thead>
              <tbody className='text-gray-950 text-xs font-semibold py-1 px-1'>
                {
                  items.map( (item)=> (
                    <tr key={item._id}
                        className='hover:bg-gray-100 align-top'
                    >
                      <td>{item.cantidad}</td>
                      <td>
                        {item.producto_id?.titulo ?? 'Producto eliminado'}
                        <span className='block font-normal text-gray-500'>
                          {labelOf(PLATAFORMAS, item.producto_id?.plataforma)}
                          {item.producto_id?.formato === 'digital' ? ' · Digital' : ' · Físico'}
                        </span>
                        {
                          item.producto_id?.formato === 'digital' && (
                            paid && item.codigos?.length > 0 ? (
                              <span className='block font-mono text-green-700'>
                                {item.codigos.join(', ')}
                              </span>
                            ) : (
                              <span className='block font-normal text-gray-500'>
                                El código se entrega al confirmar el pago
                              </span>
                            )
                          )
                        }
                      </td>
                      <td>{formatPrice(item.precio_unitario)}</td>
                      <td className='text-right'>
                        {formatPrice(item.cantidad * item.precio_unitario)}
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          ) : (
            <p className='text-center text-green-700'>
              No hay productos en el pedido
            </p>
          )
        }
      </div>
    </div>
  )
}

export default CartInfo
