import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useNavigate, useParams } from 'react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { useProducts } from "../context/UseProductContext";
import { useIdioma } from "../i18n/IdiomaContext";
import { productSchema } from '../schemas/createProductSchema';
import { PLATAFORMAS, FORMATOS, CONDICIONES } from "../utils/productOptions";
import Avisos from "../components/ui/Avisos";
import Campo, { Grupo } from "../components/ui/Campo";
import Icono from "../components/ui/Icono";

function ProductsFormPage() {
  const { register, handleSubmit, control, setValue, getValues, formState:{errors, isSubmitting} } = useForm({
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
      image: null
    },
    resolver: zodResolver(productSchema)
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const { createProduct,
          getProducts,
          getProductById,
          updateProductNoUpdateImage,
          updateProduct,
          errors: productErrors } = useProducts();
  const { t: textos } = useIdioma();
  const t = textos.producto;
  const navigate = useNavigate();
  const params = useParams();
  const [updateImage, setUpdateImage] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const plataforma = useWatch({ control, name: 'plataforma' });
  const formato = useWatch({ control, name: 'formato' });
  const condicion = useWatch({ control, name: 'condicion' });
  const isDigital = formato === 'digital';
  const isSteam = plataforma === 'steam';

  // Steam no tiene juegos físicos
  useEffect(() => {
    if(isSteam && !params.id) setValue('formato', 'digital');
  }, [isSteam, params.id, setValue]);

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

    if(!imageValue){
      toast.error(t.faltaImagen);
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

    toast.success(isUpdating ? t.actualizado : t.agregado);
    await getProducts();
    navigate('/products');
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if(!file) return; 
    setSelectedImage(URL.createObjectURL(file));
    setValue('image', file);
    setUpdateImage(true);
  };

  return (
    <section className="pixel bg-panel p-6 sm:p-8">
      <h1 className="mb-5 text-3xl font-bold">{ isUpdating ? t.actualizar : t.agregar }</h1>
      <Avisos mensajes={productErrors} />

      <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-x-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="mb-6">
          <p className="mb-1 font-medium">{t.imagen}</p>
          <label className="pixel mx-0.75 flex h-72 w-[calc(100%-6px)] lg:h-96 cursor-pointer flex-col items-center justify-center gap-2 bg-panel2 p-2 text-center has-focus-visible:outline-3 has-focus-visible:outline-offset-5 has-focus-visible:outline-enlace">
            {
              selectedImage
                ? <img src={selectedImage} alt={t.elegirImagen} className="size-full object-contain" />
                : <><Icono nombre="imagen" size={48} /> {t.elegirImagen}</>
            }
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleImageChange} />
          </label>
        </div>
        <div>
        <Campo etiqueta={t.titulo} placeholder={t.tituloEjemplo} error={errors.titulo} {...register("titulo")} />
        <Grupo etiqueta={t.descripcion} error={errors.descripcion}>
          {(atributos) => (
            <textarea rows={3} className="campo" placeholder={t.descripcionEjemplo} {...atributos} {...register("descripcion")} />
          )}
        </Grupo>

        <div className="grid gap-x-5 sm:grid-cols-2">
          <Grupo etiqueta={t.plataforma} error={errors.plataforma}>
            {(atributos) => (
              <select className="campo" {...atributos} {...register("plataforma")}>
                <option value="">{t.selecciona}</option>
                {
                  PLATAFORMAS.map((p) => (
                    <option key={p.value} value={p.value} disabled={isUpdating && !isDigital && p.value === 'steam'}>{p.label}</option>
                  ))
                }
              </select>
            )}
          </Grupo>
          <Campo etiqueta={t.genero} placeholder={t.generoEjemplo} error={errors.genero} {...register("genero")} />

          {/* El formato no se puede cambiar después: los digitales usan códigos y los físicos existencias */}
          <Grupo etiqueta={t.formato}>
            {(atributos) => (
              <select className="campo" {...atributos} {...register("formato")}>
                {
                  FORMATOS.map((f) => (
                    <option key={f} value={f} disabled={(isUpdating && f !== formato) || (isSteam && f !== 'digital')}>{t.formatos[f]}</option>
                  ))
                }
              </select>
            )}
          </Grupo>
          <Grupo etiqueta={t.condicion} error={errors.condicion}>
            {(atributos) => (
              <select className="campo" {...atributos} {...register("condicion")}>
                {
                  CONDICIONES.map((c) => (
                    <option key={c} value={c} disabled={isDigital && c !== 'nuevo'}>{t.condiciones[c]}</option>
                  ))
                }
              </select>
            )}
          </Grupo>
        </div>

        {
          condicion === 'seminuevo' && (
            <Grupo etiqueta={t.estado} error={errors.estadoDescripcion}>
              {(atributos) => (
                <textarea rows={2} className="campo" placeholder={t.estadoEjemplo} {...atributos} {...register("estadoDescripcion")} />
              )}
            </Grupo>
          )
        }

        <div className="grid gap-x-5 sm:grid-cols-2">
          <Campo etiqueta={t.precio} type="number" step="0.01" min="0" error={errors.precio}
                 {...register("precio", { valueAsNumber: true })} />
          <Campo etiqueta={t.existencias} type="number" step="1" min="0" error={errors.stock} readOnly={isDigital}
                 ayuda={isDigital ? t.existenciasDigital : undefined}
                 {...register("stock", { valueAsNumber: true })} />
        </div>

        </div>
      </div>

        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className="boton" onClick={() => navigate('/products')}>{textos.comun.cancelar}</button>
          <button type="submit" disabled={isSubmitting} className="boton boton-principal">
            { isUpdating ? t.guardar : t.agregar }
          </button>
        </div>
      </form>
    </section>
  )
}

export default ProductsFormPage;
