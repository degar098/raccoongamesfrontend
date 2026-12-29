import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { addressSchema } from '../schemas/addressSchema';
import ConfirmModal from './ConfirmModal';
import Campo from './ui/Campo';
import Icono from './ui/Icono';

function AddAddress() {
  const { address, updateAddress, updateStepOrder } = useProducts();
  const { t } = useIdioma();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      name: address?.name ?? '',
      address: address?.address ?? '',
      phone: address?.phone ?? ''
    },
  });

  const phoneField = register('phone');
  const handlePhoneChange = (e) => {
    e.target.value = e.target.value.replace(/[^\d\s+\-()]/g, '');
    return phoneField.onChange(e);
  };

  const onSubmit = (values) => {
    updateAddress(values);
    updateStepOrder(4);
  };

  return (
    <section className='pixel entra bg-panel p-5 sm:p-7'>
      <form onSubmit={handleSubmit(() => setIsModalOpen(true))} noValidate>
        <h1 className='mb-5 text-3xl font-bold'>{t.compra.direccion}</h1>
        <div className='gap-x-5 xl:grid xl:grid-cols-2'>
          <Campo etiqueta={t.compra.nombre} error={errors.name} autoComplete='name' {...register('name')} />
          <Campo etiqueta={t.compra.telefono} error={errors.phone} type='tel' autoComplete='tel' maxLength={15}
                 {...phoneField} onChange={handlePhoneChange} />
          <div className='xl:col-span-2'>
            <Campo etiqueta={t.compra.domicilio} error={errors.address} autoComplete='street-address' {...register('address')} />
          </div>
        </div>
        <div className='mt-6 flex flex-wrap justify-between gap-2'>
          <button type='button' className='boton' onClick={() => updateStepOrder(2)}>
            <Icono nombre='izquierda' /> {t.compra.volverPago}
          </button>
          <button type='submit' className='boton boton-principal'>
            {t.compra.finalizar} <Icono nombre='derecha' />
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

export default AddAddress
