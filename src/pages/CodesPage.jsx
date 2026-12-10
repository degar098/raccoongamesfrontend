import { useEffect, useState } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import ToolTip from '@mui/material/Tooltip';
import { IoKeySharp, IoTrashBinOutline, IoArrowBack } from 'react-icons/io5';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { getCodesRequest, addCodesRequest, deleteCodeRequest } from '../api/codes';
import { codesSchema, parseCodes } from '../schemas/codesSchema';
import { PLATAFORMAS, labelOf } from '../utils/productOptions';
import ConfirmModal from '../components/ConfirmModal';

const FILTROS = [
  { value: 'todos', label: 'Todos' },
  { value: 'disponible', label: 'Disponibles' },
  { value: 'vendido', label: 'Vendidos' },
];

const errorMessage = (error, defaultMessage) => {
  const message = error.response?.data?.message;
  return Array.isArray(message) ? message.join(', ') : (message ?? defaultMessage);
};

function CodesPage() {
  const { isAdmin } = useAuth();
  const { getProductById } = useProducts();
  const params = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [data, setData] = useState({ disponibles: 0, vendidos: 0, codigos: [] });
  const [filtro, setFiltro] = useState('todos');
  const [codeToDelete, setCodeToDelete] = useState(null);

  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(codesSchema),
    defaultValues: { codigos: '' }
  });
  const pending = parseCodes(watch('codigos')).length;

  const loadCodes = async () => {
    try {
      const res = await getCodesRequest(params.id);
      setData(res.data);
    } catch (error) {
      toast.error(errorMessage(error, 'Error al obtener los códigos'));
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
      if (agregados > 0)
        toast.success(agregados === 1 ? '1 código agregado' : `${agregados} códigos agregados`);
      if (repetidos.length > 0)
        toast.warn(`Ya existían y no se agregaron: ${repetidos.join(', ')}`);
      reset({ codigos: '' }, { keepFieldsRef: true });
      await loadCodes();
    } catch (error) {
      toast.error(errorMessage(error, 'Error al agregar los códigos'));
    }
  });

  const handleDelete = async () => {
    const code = codeToDelete;
    setCodeToDelete(null);
    try {
      await deleteCodeRequest(params.id, code._id);
      toast.success(`Código ${code.codigo} eliminado`);
      await loadCodes();
    } catch (error) {
      toast.error(errorMessage(error, 'Error al eliminar el código'));
    }
  };

  if (product === null)
    return <p className='text-center my-5'>Cargando...</p>;

  if (product === false)
    return <p className='text-center my-5'>Producto no encontrado</p>;

  if (product.formato !== 'digital')
    return (
      <div className='text-center my-5'>
        <p>Solo los juegos digitales tienen códigos.</p>
        <button className='underline mt-2' onClick={() => navigate('/products')}>Volver al inventario</button>
      </div>
    );

  const codigos = filtro === 'todos'
    ? data.codigos
    : data.codigos.filter((c) => c.estado === filtro);

  return (
    <div className='flex flex-col items-center py-5 gap-4'>
      <div className='bg-zinc-800 max-w-2xl w-full p-8 rounded-md'>
        <div className='flex justify-between items-start gap-4 mb-4'>
          <div>
            <h1 className='text-3xl font-bold flex items-center gap-2'>
              <IoKeySharp className='text-yellow-400' /> Códigos digitales
            </h1>
            <p className='text-zinc-300 mt-1'>
              {product.titulo} · {labelOf(PLATAFORMAS, product.plataforma)}
            </p>
          </div>
          <img src={product.imagen} alt={product.titulo}
               className='w-20 h-20 object-contain rounded' />
        </div>

        <div className='grid grid-cols-2 gap-2 mb-6 text-center'>
          <div className='bg-zinc-700 rounded p-3'>
            <p className='text-2xl font-bold text-green-400'>{data.disponibles}</p>
            <p className='text-xs text-zinc-300'>Disponibles para vender</p>
          </div>
          <div className='bg-zinc-700 rounded p-3'>
            <p className='text-2xl font-bold text-sky-400'>{data.vendidos}</p>
            <p className='text-xs text-zinc-300'>Vendidos</p>
          </div>
        </div>

        <form onSubmit={onSubmit}>
          <label htmlFor='codigos'>Agregar códigos</label>
          <textarea id='codigos'
                    rows={5}
                    className='w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2 font-mono'
                    placeholder={'Uno por línea o separados por comas\nABCD-1234-EFGH\nIJKL-5678-MNOP'}
                    style={ errors.codigos ? { borderColor: 'red', borderWidth: 2 } : {} }
                    {...register('codigos')}
          />
          { errors.codigos && <p className='text-red-500 text-sm'>{errors.codigos.message}</p> }
          <div className='flex justify-between items-center mt-2'>
            <span className='text-sm text-zinc-400'>
              { pending === 1 ? '1 código para agregar' : `${pending} códigos para agregar` }
            </span>
            <button type='submit'
                    disabled={isSubmitting}
                    className='bg-yellow-500 hover:bg-yellow-600 disabled:bg-zinc-600 text-white font-semibold px-4 py-2 rounded-md'
            >
              Agregar códigos
            </button>
          </div>
        </form>
      </div>

      <div className='bg-zinc-800 max-w-2xl w-full p-8 rounded-md'>
        <div className='flex gap-2 mb-4'>
          {
            FILTROS.map((f) => (
              <button key={f.value}
                      type='button'
                      onClick={() => setFiltro(f.value)}
                      className={`px-3 py-1 rounded-full text-sm ${
                        filtro === f.value ? 'bg-sky-600 text-white' : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                      }`}
              >
                {f.label}
              </button>
            ))
          }
        </div>
        {
          codigos.length === 0 ? (
            <p className='text-zinc-400'>No hay códigos para mostrar</p>
          ) : (
            <table className='w-full text-sm'>
              <thead>
                <tr className='text-left text-zinc-400 border-b border-zinc-600'>
                  <th className='py-1'>Código</th>
                  <th>Estado</th>
                  <th>Pedido</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {
                  codigos.map((c) => (
                    <tr key={c._id} className='border-b border-zinc-700'>
                      <td className='py-2 font-mono'>{c.codigo}</td>
                      <td>
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          c.estado === 'disponible' ? 'bg-green-700' : 'bg-sky-700'
                        }`}>
                          { c.estado === 'disponible' ? 'Disponible' : 'Vendido' }
                        </span>
                      </td>
                      <td className='text-xs text-zinc-400 break-all'>
                        { c.detalle_pedido_id?.pedido_id ?? '—' }
                      </td>
                      <td className='text-right'>
                        {
                          c.estado === 'disponible' && (
                            <ToolTip title='Eliminar código'>
                              <button type='button'
                                      className='bg-red-500 hover:bg-red-600 text-white p-1.5 rounded'
                                      onClick={() => setCodeToDelete(c)}
                              >
                                <IoTrashBinOutline />
                              </button>
                            </ToolTip>
                          )
                        }
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          )
        }
        <ConfirmModal
          isOpen={ codeToDelete !== null }
          onClose={ () => setCodeToDelete(null) }
          onConfirm={ handleDelete }
          title={'Eliminar código'}
          text={`¿Eliminar el código ${codeToDelete?.codigo ?? ''}? Esta acción no se puede deshacer`}
          btnAccept={'Eliminar'}
          btnCancel={'Cancelar'}
        />
      </div>

      <button type='button'
              className='flex items-center gap-2 text-zinc-300 hover:text-white'
              onClick={() => navigate('/products')}
      >
        <IoArrowBack /> Volver al inventario
      </button>
    </div>
  )
}

export default CodesPage
