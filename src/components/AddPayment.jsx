import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { paymentSchema } from '../schemas/paymentSchema';
import ConfirmModal from './ConfirmModal';
import Campo from './ui/Campo';
import Icono from './ui/Icono';

const soloDigitos = (value, max) => value.replace(/\D/g, '').slice(0, max);

function AddPayment() {
  const { user } = useAuth();
  const { t } = useIdioma();
  const { updatePayment, updateStepOrder, cartHasPhysical, payment } = useProducts();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      paymentMethod: payment?.paymentMethod ?? 'pickup',
      userName: payment?.userName ?? user?.username ?? '',
      cardName: payment?.cardDetails?.cardName ?? '',
      cardNumber: '',
      expirationDate: '',
      ccv: ''
    }
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const esTarjeta = watch('paymentMethod') === 'card';
  const needsAddress = esTarjeta && cartHasPhysical;

  const onSubmit = (data) => {
    // De la tarjeta solo se guardan los últimos 4 dígitos, el resto no sale de este formulario
    updatePayment(data.paymentMethod === 'card'
      ? {
          paymentMethod: 'card',
          cardDetails: { cardName: data.cardName, last4: data.cardNumber.slice(-4) }
        }
      : { paymentMethod: 'pickup', userName: data.userName });
    updateStepOrder(needsAddress ? 3 : 4);
  };

  // Acomoda lo que se escribe antes de pasárselo a react-hook-form
  const conFormato = (nombre, formato) => {
    const campo = register(nombre);
    return {
      ...campo,
      onChange: (e) => {
        e.target.value = formato(e.target.value);
        return campo.onChange(e);
      }
    };
  };

  const metodos = [
    { value: 'pickup', icono: 'tienda', texto: cartHasPhysical ? t.compra.recoger : t.compra.tienda },
    { value: 'card', icono: 'tarjeta', texto: t.compra.tarjeta }
  ];

  return (
    <section className='pixel entra bg-panel p-5 sm:p-7'>
      <form onSubmit={handleSubmit(needsAddress ? onSubmit : () => setIsModalOpen(true))} noValidate>
        <h1 className='text-3xl font-bold'>{t.compra.metodo}</h1>
        <div role='radiogroup' aria-label={t.compra.metodo} className='my-5 grid gap-4 sm:grid-cols-2'>
          {
            metodos.map((m) => (
              <label key={m.value}
                     className='pixel flex cursor-pointer items-center gap-3 bg-fondo p-4 font-pixel text-xl has-checked:bg-amarillo has-checked:text-sobre-amarillo has-focus-visible:outline-3 has-focus-visible:outline-offset-5 has-focus-visible:outline-enlace'
              >
                <input type='radio' value={m.value} className='sr-only' {...register('paymentMethod')} />
                <Icono nombre={m.icono} size={28} /> {m.texto}
              </label>
            ))
          }
        </div>

        {
          esTarjeta ? (
            <div key='card' className='entra gap-x-4 xl:grid xl:grid-cols-2'>
              <p className='mb-4 flex items-center gap-2 bg-panel2 p-3 text-sm xl:col-span-2'>
                <Icono nombre='alerta' /> {t.compra.simulado}
              </p>
              <Campo etiqueta={t.compra.numero} error={errors.cardNumber} inputMode='numeric' autoComplete='off'
                     placeholder='1234 5678 9012 3456'
                     {...conFormato('cardNumber', (v) => soloDigitos(v, 19).match(/.{1,4}/g)?.join(' ') ?? '')} />
              <Campo etiqueta={t.compra.nombreTarjeta} error={errors.cardName} autoComplete='off' {...register('cardName')} />
              <div className='grid grid-cols-2 gap-4 xl:col-span-2'>
                <Campo etiqueta={t.compra.vence} error={errors.expirationDate} inputMode='numeric' autoComplete='off'
                       placeholder='12/29' maxLength={5}
                       {...conFormato('expirationDate', (v) => {
                         const d = soloDigitos(v, 4);
                         return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
                       })} />
                <Campo etiqueta={t.compra.ccv} error={errors.ccv} inputMode='numeric' autoComplete='off'
                       placeholder='123' maxLength={3} {...conFormato('ccv', (v) => soloDigitos(v, 3))} />
              </div>
            </div>
          ) : (
            <div key='pickup' className='entra'>
              <Campo etiqueta={cartHasPhysical ? t.compra.quienRecoge : t.compra.cliente}
                     error={errors.userName} autoComplete='name' {...register('userName')} />
              <p className='text-sm text-suave'>{t.compra.aviso}</p>
            </div>
          )
        }

        <div className='mt-6 flex flex-wrap justify-between gap-2'>
          <button type='button' className='boton' onClick={() => updateStepOrder(1)}>
            <Icono nombre='izquierda' /> {t.compra.volverPedido}
          </button>
          <button type='submit' className='boton boton-principal'>
            { needsAddress ? t.compra.agregarDireccion : t.compra.finalizar } <Icono nombre='derecha' />
          </button>
        </div>
      </form>
      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => { setIsModalOpen(false); handleSubmit(onSubmit)(); }}
        title={t.compra.confirmarTitulo}
        text={t.compra.confirmarTexto}
      />
    </section>
  )
}

export default AddPayment
