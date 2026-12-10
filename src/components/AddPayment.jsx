import { useForm } from 'react-hook-form';
import { useProducts } from '../context/UseProductContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { paymentSchema } from '../schemas/paymentSchema';
import { IoCardOutline, IoPersonOutline } from 'react-icons/io5';
import { BsCalendar2Date } from 'react-icons/bs';
import { FaCcMastercard } from 'react-icons/fa6';
import { GrFormNextLink, GrFormPreviousLink } from 'react-icons/gr';
import ToolTip from '@mui/material/Tooltip';
import { useAuth } from '../context/UseAuthContext';
import { useState } from 'react';
import ConfirmModal from './ConfirmModal';

function AddPayment() {
  const { user } = useAuth();
  const { updatePayment, updateStepOrder, cartHasPhysical, payment } = useProducts();
  const initialMethod = payment?.paymentMethod ?? 'pickup';
  const { register, handleSubmit, formState:{errors}, setValue, watch, trigger } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      paymentMethod: initialMethod,       
      userName: payment?.userName ?? user?.username ?? '',
      cardName: payment?.cardDetails?.cardName ?? '',
      cardNumber: '',
      expirationDate: '',
      ccv: ''
    }
  });
  const [paymentType, setPaymentType] = useState(initialMethod);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const paymentMethod = watch('paymentMethod');
  const cardNumber = watch('cardNumber');
  const expirationDate = watch('expirationDate');

  const handlePaymentMethodChange = (method)=>{
    if( method==='card'){
      setValue('paymentMethod', 'card');
      setPaymentType("card");
    }else {
      setValue('paymentMethod', 'pickup');
      setPaymentType('pickup');
    }
  }; 

  const needsAddress = paymentType === 'card' && cartHasPhysical;
  const onSubmit = ( data ) =>{
    if ( paymentMethod ==="card"){
     updatePayment({
       paymentMethod,
       cardDetails: {
         cardName: data.cardName,
         last4: data.cardNumber.slice(-4),
         expirationDate: data.expirationDate
       }
     })
    } else {
      updatePayment( { paymentMethod, userName: data.userName } )
    }
    updateStepOrder( paymentMethod === 'card' && cartHasPhysical ? 3 : 4 );
  }; 

  const reviewConfirm = ()=>{
    updateStepOrder(1);
  }; 

  const formatCardNumber = (value) =>{
    const digits = value.replace(/\D/g, '');
    const groups = digits.match(/.{1,4}/g);
    return groups ? groups.join(' ').slice(0, 19) : '';
  }; 

  const handleDateChange = (e)=>{
    const val = e.target.value.replace(/\D/g, '').slice(0,4);
    const formatted = val.length >=3 ? val.slice(0,2) + '/' + val.slice(2) : val;
    setValue('expirationDate', formatted);
    trigger('expirationDate'); 
  };

  const handleCardNumberChange = ( e ) =>{
    const inputValue = e.target.value;

    const formatted = formatCardNumber(inputValue);
    setValue('cardNumber', formatted);

    const cleanValue = formatted.replace(/\s/g, '');
    setValue('cardNumberClean', cleanValue);
    trigger('cardNumber');
  }; 

  return (
    <div className='w-full border-t border-gray-500 mt-4'>
      <div className='bg-zinc-800 p-5 rounded-md w-full pb-2'>
        <h1 className='text-2xl font-bold h-full items-center pb-2 ml-4'>
          Método de pago
        </h1>
      </div>
      <div className='flex justify-around bg-zinc-800 rounded-md w-full'>
        <div className='flex items-center flex-row'>
          {/* Radio Button para pagar (y recoger los juegos físicos) en tienda */}
          <input
            id='pickup'
            type='radio'
            value='pickup'
            { ...register('paymentMethod') }
            onClick={ ()=> handlePaymentMethodChange('pickup')}
            className='h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500'
          />
          <div className='p-1 m-1'>
            <label htmlFor='pickup'
                className='text-white'
            >
              { cartHasPhysical ? 'Recoger y pagar en tienda' : 'Pagar en tienda' }
            </label>
          </div>
          {/* Fin de pago en tienda */}

          {/* Radio Button para pago con tarjeta */}
          <input
            id='card'
            type='radio'
            value='card'
            { ...register('paymentMethod') }
            onClick={ ()=>handlePaymentMethodChange('card')}
            className='h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500'
          />
          <div className='p-1 m-1'>
            <label htmlFor='card'
                className='text-white'
            >
              Pago con tarjeta
            </label>
          </div>
          {/* Fin de pago con tarjeta */}
        </div>

        {/* Formulario para datos con tarjeta */}
        { paymentType === 'card' && (
          <div>
          <h1 className='text-2xl font-bold items-center'>Datos de la tarjeta</h1>
          <form onSubmit={handleSubmit(onSubmit)}
            className='space-y-4 mt-4'>
            {/* Número de tarjeta */}
            <div className='text-sm font-medium text-gray-100'>
              <label htmlFor='cardNumber'>Número de tarjeta</label>
            </div>
            <div className='relative flex'>
              <input
                type="text"
                {...register('cardNumber') }
                className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                placeholder='1234 5678 9012 3456'
                onChange={handleCardNumberChange}
                value={cardNumber}
              />
              <div className='absolute inset-y-0 left-0 pl-3 pointer-events-none
                          flex items-center text-yellow-500'>
                <IoCardOutline size={20} />
              </div>
            </div>
            {
              errors?.cardNumber && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>
                  {errors.cardNumber.message}
                </div>
              )
            }

            {/* Nombre en la tarjeta */}
            <div className='text-sm font-medium text-gray-100'>
              <label htmlFor='cardName'>Nombre en la tarjeta</label>
            </div>
            <div className='relative flex'>
              <input
                type="text"
                {...register('cardName') }
                className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                placeholder='Juanito Alcachofas'
              />
              <div className='absolute inset-y-0 left-0 pl-3 pointer-events-none
                          flex items-center text-green-500'>
                <IoPersonOutline size={20} />
              </div>
            </div>
            {
              errors?.cardName && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>
                  {errors.cardName.message}
                </div>
              )
            }

            {/* Fecha de expiración */}
            <div className='text-sm font-medium text-gray-100'>
              <label htmlFor='expirationDate'>Fecha de expiración (mm/aa)</label>
            </div>
            <div className='relative flex'>
              <input
                value={expirationDate}
                type="text"
                {...register('expirationDate') }
                className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                placeholder='mm/aa'
                onChange={ handleDateChange }
                onBlur={ ()=>trigger('expirationDate')}
                maxLength={5}
              />
              <div className='absolute inset-y-0 left-0 pl-3 pointer-events-none
                          flex items-center text-blue-500'>
                <BsCalendar2Date size={20} />
              </div>
            </div>
            {
              errors?.expirationDate && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>
                  {errors.expirationDate.message}
                </div>
              )
            }

            {/* CCV de la tarjeta */}
            <div className='text-sm font-medium text-gray-100'>
              <label htmlFor='ccv'>CCV</label>
            </div>
            <div className='relative flex'>
              <input
                type="text"
                inputMode="numeric"
                maxLength={3}
                {...register('ccv') }
                className='pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white'
                placeholder='123'
                autoComplete='false'
                onChange={ (e)=>{
                  const val = e.target.value.replace(/\D/g, '').slice(0,3);
                  setValue('ccv', val);
                  trigger('ccv');
                } }
              />
              <div className='absolute inset-y-0 left-0 pl-3 pointer-events-none
                          flex items-center text-orange-500'>
                <FaCcMastercard size={20} />
              </div>
            </div>
            {
              errors?.ccv && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>
                  {errors.ccv.message}
                </div>
              )
            }
          </form>
          </div>
        )}
        {/* Fin de formulario para datos con tarjeta */}

        {/* Formulario para pago en tienda */}
        { paymentType === "pickup" && (
          <form onSubmit={handleSubmit(onSubmit)}
              className='space-y-4 mt-4' >
            {/* Nombre del cliente */}
            <div className='text-sm font-medium text-gray-100'>
              <label htmlFor='userName'>
                { cartHasPhysical ? 'Nombre de quien recoge' : 'Nombre del cliente' }
              </label>
            </div>
            <div className='relative flex'>
              <input
                type='text'
                {...register('userName')}
                className='pl-10 pr-4 border rounded-lg flex-1 text-gray-700 bg-white'
                placeholder='Nombre del cliente'
              />
              <div className='absolute inset-y-0 left-0 pl-3 pointer-events-none
                          flex items-center text-green-500'>
                <IoPersonOutline size={20} />
              </div>
            </div>
            {
              errors?.userName && (
                <div className='text-red-500 flex justify-items-end text-end mb-2 pb-2'>
                  { errors.userName.message}
                </div>
              )
            }
            <p className='text-xs text-zinc-400'>
              El pedido queda pendiente hasta que confirmemos tu pago.
              Los códigos digitales se entregan al confirmar el pago.
            </p>
          </form>
        )
        }
        {/* Fin de formulario para pago en tienda */}
      </div>
      <div className='bg-zinc-800 p-5 rounded-md w-full pb-2 flex justify-between'>
        <ToolTip title="Revisar orden" placement='left' className='text-gray-700'>
          <button className='bg-transparent hover:bg-lime-700
                          text-lime-500 font-semibold hover:text-white
                          py-2 px-4 border border-gray-700
                          hover:border-transparent rounded mb-2 mt-2 flex'
                  onClick={reviewConfirm}
                  type='button'
          >
            Revisar Orden <GrFormPreviousLink className='ml-2 w-5 h-5' size={30} />
          </button>
        </ToolTip>
        <ToolTip title={ needsAddress ? "Agregar dirección" : "Finalizar pedido" } placement='right-end'>

          <button className='bg-transparent hover:bg-lime-700
                          text-lime-500 font-semibold hover:text-white
                          py-2 px-4 border border-gray-700
                          hover:border-transparent rounded mb-2 mt-2 flex'
                  onClick={ ()=>{
                    if (needsAddress)
                      handleSubmit(onSubmit)();
                    else
                      handleSubmit( ()=>setIsModalOpen(true) )();
                  }}
                  type='button'
          >
            { needsAddress ? 'Agregar Dirección' : 'Finalizar Pedido' } <GrFormNextLink className='ml-2 w-5 h-5' size={30} />
          </button>
        </ToolTip>
        <ConfirmModal
          isOpen={ isModalOpen }
          onClose={ ()=>setIsModalOpen(false) }
          onConfirm={ ()=>{ setIsModalOpen(false); handleSubmit(onSubmit)(); } }
          title={"Confirmar Pedido"}
          text={"¿Estás seguro que deseas confirmar este pedido? Esta acción no se puede deshacer"}
          btnAccept={"Confirmar"}
          btnCancel={"Cancelar"}
        />
      </div>
    </div>
  )
}

export default AddPayment