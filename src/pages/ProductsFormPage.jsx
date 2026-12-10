import { useForm, useWatch, Controller } from "react-hook-form";
import uploadIcon from '../assets/addphoto.svg';
import { useState, useRef, useEffect } from "react";
import { useProducts } from "../context/UseProductContext";
import { useNavigate, useParams } from 'react-router';
import { IoBagAdd, IoCloseSharp, IoBagCheck } from "react-icons/io5";
import { productSchema } from '../schemas/createProductSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import ToolTip from "@mui/material/Tooltip";
import { toast } from 'react-toastify';
import { PLATAFORMAS, FORMATOS, CONDICIONES, labelOf } from "../utils/productOptions";

const inputClass = "w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2";
const errorBorder = (error) => ({ border: error ? '2px solid red' : '' });

function ProductsFormPage() {
  const { register, handleSubmit, control, setValue, getValues, formState:{errors} } = useForm({
    defaultValues: {
      titulo: '',
      descripcion: '',
      plataforma: '',
      genero: '',
      formato: 'fisico',
      condicion: 'nuevo',
      estadoDescripcion: '',
      precio: 0,
      stock: 0,
      image: uploadIcon
    },
    resolver: zodResolver(productSchema)
  });
  const [selectedImage, setSelectedImage] = useState(uploadIcon);
  const inputImage = useRef(null);
  const { createProduct,
          getProducts,
          getProductById,
          updateProductNoUpdateImage,
          updateProduct,
          errors: productErrors } = useProducts();
  const navigate = useNavigate();
  const params = useParams();
  const [updateImage, setUpdateImage] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const formato = useWatch({ control, name: 'formato' });
  const condicion = useWatch({ control, name: 'condicion' });
  const isDigital = formato === 'digital';

  useEffect(() => {
    if(isDigital){
      setValue('condicion', 'nuevo');
      setValue('stock', 0);
    }
  }, [isDigital, setValue]);

  useEffect(() => {
    async function loadProduct(){
      if(params.id){
        const product = await getProductById(params.id);
        if(!product) return; 
        setValue('titulo', product.titulo);
        setValue('descripcion', product.descripcion);
        setValue('plataforma', product.plataforma);
        setValue('genero', product.genero);
        setValue('formato', product.formato);
        setValue('condicion', product.condicion);
        setValue('estadoDescripcion', product.estadoDescripcion ?? '');
        setValue('precio', product.precio);
        setValue('stock', product.stock);
        setValue('image', product.imagen);
        setSelectedImage(product.imagen);
        setIsUpdating(true);
      }
    }
    loadProduct();
  }, []);

  const buildFields = (data, includeFormato) => {
    const fields = {
      titulo: data.titulo,
      descripcion: data.descripcion,
      plataforma: data.plataforma,
      genero: data.genero,
      condicion: data.condicion,
      precio: data.precio,
    };
    if(includeFormato) fields.formato = data.formato;
    if(data.formato === 'fisico') fields.stock = data.stock;
    if(data.condicion === 'seminuevo') fields.estadoDescripcion = data.estadoDescripcion;
    return fields;
  };

  const toFormData = (fields, image) => {
    const formData = new FormData();
    for (const [key, value] of Object.entries(fields)) formData.append(key, value);
    formData.append('image', image);
    return formData;
  };

  const onSubmit = handleSubmit(async (data) => {
    const imageValue = getValues('image');

    if(!imageValue || imageValue === uploadIcon){
      if(isUpdating)
        toast.error("No se ha seleccionado una imagen para actualizar el producto");
      else
        toast.error("No se ha seleccionado una imagen para el nuevo producto");
      return;
    }

    let ok;
    if(params.id){
      ok = updateImage
        ? await updateProduct(params.id, toFormData(buildFields(data, false), imageValue))
        : await updateProductNoUpdateImage(params.id, buildFields(data, false));
    }else{
      ok = await createProduct(toFormData(buildFields(data, true), imageValue));
    }

    if(!ok) return; 

    toast.success(isUpdating ? "Producto actualizado" : "Producto agregado");
    await getProducts();
    navigate('/products');
  });

  const handleImageClick = () => {
    inputImage.current.click();
  };

  const handleImageChange = (e, field) => {
    const file = e.target.files[0];
    if(!file) return; 
    setSelectedImage(URL.createObjectURL(file));
    field.onChange(file);
    setUpdateImage(true);
  };

  return (
    <div className="flex items-center justify-center py-5">
      <div className="bg-zinc-800 max-w-xl w-full p-10 rounded-md">
      <h1 className="text-3xl font-bold mb-5">
        {
          isUpdating ? "Actualizar Producto" : "Agregar Producto"
        }
      </h1>
      {
        productErrors.map((error, i) => (
          <div className="bg-red-500 p-2 my-2 text-white" key={i}>
            {error}
          </div>
        ))
      }
      <form onSubmit={onSubmit}>
        <div className="mb-2">
          <label>Título</label>
          <input type="text"
                className={inputClass}
                placeholder="Título del juego"
                style={errorBorder(errors.titulo)}
                {...register("titulo")}
                autoFocus
          />
          { errors.titulo && <span className="text-red-500">{errors.titulo.message}</span> }
        </div>

        <div className="mb-2">
          <label>Descripción</label>
          <textarea rows={3}
                className={inputClass}
                placeholder="Descripción del juego"
                style={errorBorder(errors.descripcion)}
                {...register("descripcion")}
          />
          { errors.descripcion && <span className="text-red-500">{errors.descripcion.message}</span> }
        </div>

        <div className="grid grid-cols-2 gap-x-4">
          <div className="mb-2">
            <label>Plataforma</label>
            <select className={inputClass}
                    style={errorBorder(errors.plataforma)}
                    {...register("plataforma")}
            >
              <option value="">Selecciona...</option>
              {
                PLATAFORMAS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)
              }
            </select>
            { errors.plataforma && <span className="text-red-500">{errors.plataforma.message}</span> }
          </div>

          <div className="mb-2">
            <label>Género</label>
            <input type="text"
                  className={inputClass}
                  placeholder="Acción, RPG, Deportes..."
                  style={errorBorder(errors.genero)}
                  {...register("genero")}
            />
            { errors.genero && <span className="text-red-500">{errors.genero.message}</span> }
          </div>

          <div className="mb-2">
            <label>Formato</label>
            {
              isUpdating
                ? (
                  <>
                    <input type="hidden" {...register("formato")}/>
                    <p className="px-4 py-2 my-2 text-zinc-300">{labelOf(FORMATOS, formato)}</p>
                  </>
                )
                : (
                  <select className={inputClass} {...register("formato")}>
                    {
                      FORMATOS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)
                    }
                  </select>
                )
            }
          </div>

          <div className="mb-2">
            <label>Condición</label>
            {
              isDigital
                ? (
                  <>
                    <input type="hidden" {...register("condicion")}/>
                    <p className="px-4 py-2 my-2 text-zinc-300">Nuevo</p>
                  </>
                )
                : (
                  <select className={inputClass}
                          style={errorBorder(errors.condicion)}
                          {...register("condicion")}
                  >
                    {
                      CONDICIONES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)
                    }
                  </select>
                )
            }
            { errors.condicion && <span className="text-red-500">{errors.condicion.message}</span> }
          </div>
        </div>

        {
          condicion === 'seminuevo' && (
            <div className="mb-2">
              <label>Estado del juego</label>
              <textarea rows={2}
                    className={inputClass}
                    placeholder="Ej. caja con detalles, disco sin rayones"
                    style={errorBorder(errors.estadoDescripcion)}
                    {...register("estadoDescripcion")}
              />
              { errors.estadoDescripcion && <span className="text-red-500">{errors.estadoDescripcion.message}</span> }
            </div>
          )
        }

        <div className="grid grid-cols-2 gap-x-4">
          <div className="mb-2">
            <label>Precio (MXN)</label>
            <input type="number" step="0.01" min="0"
                  className={inputClass}
                  placeholder="Precio"
                  style={errorBorder(errors.precio)}
                  {...register("precio", { valueAsNumber: true })}
            />
            { errors.precio && <span className="text-red-500">{errors.precio.message}</span> }
          </div>

          <div className="mb-2">
            <label>Stock</label>
            {
              isDigital
                ? <p className="px-4 py-2 my-2 text-zinc-300 text-sm">Se calcula con los códigos disponibles</p>
                : (
                  <input type="number" step="1" min="0"
                        className={inputClass}
                        placeholder="Unidades"
                        style={errorBorder(errors.stock)}
                        {...register("stock", { valueAsNumber: true })}
                  />
                )
            }
            { errors.stock && <span className="text-red-500">{errors.stock.message}</span> }
          </div>
        </div>

        <div className="py-2 my-2">
          <label>Imagen</label>
          {
            selectedImage && (
              <img
                src={selectedImage}
                alt='Imagen seleccionada'
                width={200}
                height={200}
                className="max-h-50 object-contain cursor-pointer bg-zinc-200 rounded-md my-2"
                onClick={handleImageClick}
              />
            )
          }
          <Controller
            name='image'
            control={control}
            render={({field}) => (
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                ref={inputImage}
                onChange={(e) => handleImageChange(e, field)}
                className="hidden"
              />
            )}
          />
        </div>

        <ToolTip title={isUpdating ? "Actualizar" : "Agregar"}>
          <button type="submit"
                  className={`
                    ${
                      isUpdating ? "bg-yellow-300 hover:bg-yellow-500"
                                 : "bg-green-300 hover:bg-green-500"
                    }
                    text-white font-semibold hover:text-zinc-800
                    py-2 px-4 border border-zinc-500
                    hover:border-transparent rounded
                  `}>
            {
              isUpdating ? <IoBagCheck size={30}/> : <IoBagAdd size={30}/>
            }
          </button>
        </ToolTip>
        <ToolTip title="Cancelar">
          <button type="button"
                  className="bg-red-300 hover:bg-red-700 ml-2
                             text-white font-semibold hover:text-zinc-800
                             py-2 px-4 border border-zinc-500
                             hover:border-transparent rounded"
                  onClick={() => navigate('/products')}
          >
            <IoCloseSharp size={30}/>
          </button>
        </ToolTip>
      </form>
    </div>
    </div>
  )
}

export default ProductsFormPage
