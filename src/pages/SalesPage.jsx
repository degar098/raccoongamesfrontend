import CartResume from "../components/CartResume";
import AddAddress from "../components/AddAddress";
import AddPayment from "../components/AddPayment";
import { useProducts } from "../context/UseProductContext";
import { useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router";
import { useOrders } from "../context/UseOrdersContext";

function SalesPage() {
  const { address, payment, cart, updateStepOrder, cartHasPhysical,
          initOrder, stepOrder, clearCart } = useProducts();
  const { createOrder } = useOrders();

  const navigate = useNavigate();

  const isProcessing = useRef(false);

  const steps = [
    "Confirmar pedido",
    "Información de pago",
    cartHasPhysical ? "Dirección de envío" : "Sin envío (digital)",
    "Finalizar"
  ];


  useEffect( ()=>{
    if (cart.length === 0)
      navigate('/getallproducts');
    initOrder();
  }, []); 

  const finalizingSale = async ()=>{
    if (isProcessing.current) return;
    isProcessing.current = true;

    const dataPayment = payment.paymentMethod === 'card'
      ? {
          metodo_pago: 'tarjeta',
          tarjeta_ultimos4: String(payment.cardDetails?.last4 ?? '').replace(/\D/g, '').slice(-4),
          ...(cartHasPhysical && {
            nombre_destinatario: address.name,
            direccion_envio: address.address,
            telefono_envio: address.phone
          })
        }
      : {
          metodo_pago: 'tienda',
          nombre_recoge: payment.userName
        };

    const orderData = {
      items: cart.map( item=>({
        producto_id: item._id,
        cantidad: item.toSell
      })),
      ...dataPayment
    };

    const ok = await createOrder(orderData);

    if (!ok){
      updateStepOrder(1);
      isProcessing.current = false;
      return;
    }

    updateStepOrder(0);

    clearCart();

    setTimeout( ()=>{
      isProcessing.current = false;
    }, 1000 );

    navigate('/orders');
  }; 

  useEffect( ()=>{
    if (stepOrder === 4)
      finalizingSale();
  }, [stepOrder]);

  return (
    <div className='w-full max-w-4xl mx-auto p-6'>

      {/*Stepper*/}
      <div className='flex items-center justify-between mb-8'>
        {
          steps.map( (step, index)=>(
            <div key={index} className='flex-1'>
              <div className='relative flex items-center justify-center'>
                <div
                  className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-full text-white
                    ${
                      stepOrder >= index + 1
                        ? "bg-blue-500"
                        : "bg-gray-300"
                    }
                  `}
                >
                  { index + 1}
                </div>
                {
                  index < steps.length - 1 && (
                    <div
                      className={`absolute w-full h-1
                        ${
                          stepOrder > index + 1
                            ? "bg-blue-500"
                            : "bg-gray-300"
                        }
                      `}
                      style={{ left: "10%", transform: "translateX(50%)" }}
                    ></div>
                  )
                }
              </div>
              <p className={`text-center text-xs mt-2
                    ${ stepOrder >= index + 1 ? "text-blue-500" : "text-gray-400" }`}>
                {step}
              </p>
            </div>
          ))
        }
      </div>

      {/* Step Content*/}
      <div className='mb-4'>
        { stepOrder === 1 && <CartResume /> }
        { stepOrder === 2 && <AddPayment /> }
        { stepOrder === 3 && <AddAddress /> }
        { stepOrder === 4 && (
          <p className='text-center text-lg font-bold'>Procesando pedido...</p>
        )}
        { stepOrder === 0 && (
          <div className='text-center'>
            <p className='text-lg font-bold mb-4'>¡Pedido realizado!</p>
            <Link to='/getallproducts' className='text-sky-500'>Seguir comprando</Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default SalesPage
