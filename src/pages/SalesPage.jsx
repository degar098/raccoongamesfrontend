import CartResume from "../components/CartResume";
import AddAddress from "../components/AddAddress";
import AddPayment from "../components/AddPayment";
import { useProducts } from "../context/UseProductContext";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import PasosCompra from "../components/PasosCompra";
import Cargando from "../components/ui/Cargando";
import { useIdioma } from "../i18n/IdiomaContext";
import { useOrders } from "../context/UseOrdersContext";

function SalesPage() {
  const { address, payment, cart, updateStepOrder, cartHasPhysical,
          initOrder, stepOrder, clearCart } = useProducts();
  const { createOrder } = useOrders();

  const { t } = useIdioma();
  const navigate = useNavigate();

  const isProcessing = useRef(false);

  const [pedido, pago, envio, listo] = t.compra.pasos;
  const steps = [pedido, pago, cartHasPhysical ? envio : t.compra.sinEnvio, listo];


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
    <div>
      { stepOrder > 0 && <PasosCompra pasos={steps} actual={stepOrder} /> }
      { stepOrder === 1 && <CartResume /> }
      {
        (stepOrder === 2 || stepOrder === 3) && (
          <div className='grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_24rem]'>
            { stepOrder === 2 ? <AddPayment /> : <AddAddress /> }
            <CartResume lateral />
          </div>
        )
      }
      { (stepOrder === 4 || stepOrder === 0) && <Cargando texto={t.compra.procesando} /> }
    </div>
  )
}

export default SalesPage
