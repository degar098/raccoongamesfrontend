import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { mensajesDeError } from '../i18n/servidor';
import { getCodesRequest, addCodesRequest, deleteCodeRequest } from '../api/codes';
import { codesSchema, parseCodes } from '../schemas/codesSchema';
import ConfirmModal from '../components/ConfirmModal';
import Plataforma from '../components/Plataforma';
import { Grupo } from '../components/ui/Campo';
import Cargando from '../components/ui/Cargando';
import Icono from '../components/ui/Icono';
import Opciones from '../components/ui/Opciones';
import Vacio from '../components/ui/Vacio';

function CodesPage() {
  const { isAdmin } = useAuth();
  const { getProductById } = useProducts();
  const i18n = useIdioma();
  const t = i18n.t.codigos;
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [data, setData] = useState({ disponibles: 0, vendidos: 0, codigos: [] });
  const [filtro, setFiltro] = useState('todos');
  const [codeToDelete, setCodeToDelete] = useState(null);

  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(codesSchema),
    defaultValues: { codigos: '' }
  });
  const pending = parseCodes(watch('codigos')).length;

  const mostrarError = (error) => toast.error(mensajesDeError(error, i18n).join(' '));

  const loadCodes = async () => {
    try {
      const res = await getCodesRequest(params.id);
      setData(res.data);
    } catch (error) {
      mostrarError(error);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    async function load() {
      const found = await getProductById(params.id);
      setProduct(found ?? false);
      if (found?.formato === 'digital') await loadCodes();
    }
    load();
  }, [params.id, isAdmin]);

  if (!isAdmin) return <Navigate to='/getallproducts' replace />;

  const onSubmit = handleSubmit(async (values) => {
    try {
      const res = await addCodesRequest(params.id, parseCodes(values.codigos));
      const { agregados, repetidos } = res.data;
      if (agregados > 0) toast.success(t.agregados(agregados));
      if (repetidos.length > 0) toast.warn(t.repetidos(repetidos.join(', ')));
      reset({ codigos: '' }, { keepFieldsRef: true });
      await loadCodes();
    } catch (error) {
      mostrarError(error);
    }
  });

  const handleDelete = async () => {
    const code = codeToDelete;
    setCodeToDelete(null);
    try {
      await deleteCodeRequest(params.id, code._id);
      toast.success(t.eliminado(code.codigo));
      await loadCodes();
    } catch (error) {
      mostrarError(error);
    }
  };

  const volver = <Link to='/products' className='boton'><Icono nombre='izquierda' /> {t.volver}</Link>;

  if (product === null) return <Cargando />;
  if (product === false) return <Vacio titulo={i18n.t.producto.noEncontrado}>{volver}</Vacio>;
  if (product.formato !== 'digital') return <Vacio titulo={t.soloDigital} animo='normal'>{volver}</Vacio>;

  const codigos = filtro === 'todos' ? data.codigos : data.codigos.filter((c) => c.estado === filtro);

  return (
    <div className='grid items-start gap-7 lg:grid-cols-2'>
      <div className='lg:col-span-2'>{volver}</div>
      <section className='pixel bg-panel p-6 sm:p-8'>
        <div className='mb-5 flex items-start justify-between gap-4'>
          <div>
            <h1 className='text-3xl font-bold'>{t.titulo}</h1>
            <p className='mt-1 mb-2'>{product.titulo}</p>
            <Plataforma valor={product.plataforma} />
          </div>
          <img src={product.imagen} alt='' className='h-24 w-20 bg-panel2 object-contain' />
        </div>

        <dl className='mb-6 grid grid-cols-2 gap-3 text-center'>
          {
            [[t.disponibles, data.disponibles], [t.vendidos, data.vendidos]].map(([nombre, total]) => (
              <div key={nombre} className='flex flex-col-reverse bg-panel2 p-3'>
                <dt className='text-sm'>{nombre}</dt>
                <dd className='font-pixel text-3xl font-bold'>{total}</dd>
              </div>
            ))
          }
        </dl>

        <form onSubmit={onSubmit} noValidate>
          <Grupo etiqueta={t.agregar} error={errors.codigos} ayuda={t.porAgregar(pending)}>
            {(atributos) => (
              <textarea rows={5} className='campo font-mono' placeholder={t.ejemplo} {...atributos} {...register('codigos')} />
            )}
          </Grupo>
          <div className='flex justify-end'>
            <button type='submit' disabled={isSubmitting} className='boton boton-principal'>{t.agregar}</button>
          </div>
        </form>
      </section>

      <section className='pixel bg-panel p-6 sm:p-8'>
        <Opciones valor={filtro} onCambiar={setFiltro} etiqueta={t.estado} opciones={[
          { value: 'todos', label: t.todos },
          { value: 'disponible', label: t.disponibles },
          { value: 'vendido', label: t.vendidos }
        ]} />
        {
          codigos.length === 0 ? (
            <p className='mt-5 text-suave'>{t.vacio}</p>
          ) : (
            <div className='mt-5 overflow-x-auto'>
              <table className='w-full text-left text-sm'>
                <thead>
                  <tr className='border-b-3 border-linea-suave font-pixel text-lg'>
                    <th className='py-1.5 pr-3'>{t.codigo}</th>
                    <th className='pr-3'>{t.estado}</th>
                    <th className='pr-3'>{t.pedido}</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {
                    codigos.map((c) => (
                      <tr key={c._id} className='border-b border-linea-suave'>
                        <td className='py-2 pr-3 font-mono'>{c.codigo}</td>
                        <td className={`pr-3 ${c.estado === 'disponible' ? 'text-verde' : 'text-suave'}`}>
                          { c.estado === 'disponible' ? t.disponible : t.vendido }
                        </td>
                        <td className='pr-3' title={c.detalle_pedido_id?.pedido_id}>
                          { c.detalle_pedido_id?.pedido_id?.slice(-6).toUpperCase() ?? '—' }
                        </td>
                        <td className='text-right'>
                          {
                            c.estado === 'disponible' && (
                              <button type='button' className='p-2 text-suave hover:text-rojo'
                                      aria-label={`${t.eliminar} ${c.codigo}`} onClick={() => setCodeToDelete(c)}>
                                <Icono nombre='basura' />
                              </button>
                            )
                          }
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          )
        }
        <ConfirmModal
          danger
          isOpen={codeToDelete !== null}
          onClose={() => setCodeToDelete(null)}
          onConfirm={handleDelete}
          title={t.eliminar}
          text={t.eliminarTexto(codeToDelete?.codigo ?? '')}
          btnAccept={i18n.t.comun.eliminar}
        />
      </section>
    </div>
  )
}

export default CodesPage
