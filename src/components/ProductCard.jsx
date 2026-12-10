import { useProducts } from "../context/UseProductContext";
import { useAuth } from "../context/UseAuthContext";
import { Link, useNavigate } from "react-router";
import { IoTrashBinSharp, IoPencilSharp, IoBagAddSharp, IoKeySharp } from 'react-icons/io5';
import ToolTip from '@mui/material/Tooltip';
import { toast } from "react-toastify";
import { PLATAFORMAS, FORMATOS, CONDICIONES, labelOf, formatPrice, maxAvailable } from "../utils/productOptions";
import Description from "./Description";

function ProductCard({product}){
    const { deleteProduct, addToCart } = useProducts();
    const { isAdmin, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const isDigital = product.formato === 'digital';
    const isSoldOut = maxAvailable(product) < 1;

    const handleAddToCart = () => {
        if(!isAuthenticated){
            toast.info('Inicia sesión para agregar productos al carrito');
            navigate('/login');
            return;
        }
        addToCart(product);
    };

    return(
        <div className="bg-zinc-800 max-w-md w-full p-6 rounded-sm">
            <header className="flex justify-between items-start gap-2">
                <h1 className="text-2xl font-bold">
                    {product.titulo}
                </h1>
                <span className="bg-sky-700 text-xs px-2 py-1 rounded-full whitespace-nowrap">
                    {labelOf(PLATAFORMAS, product.plataforma)}
                </span>
            </header>
            { isAdmin ? (
            <div className="flex gap-x-2 justify-end border-b-2 border-b-slate-200 my-2 py-2">
                <ToolTip title="Eliminar">
                    <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                            onClick={() => deleteProduct(product._id)}
                    >
                        <IoTrashBinSharp/>
                    </button>
                </ToolTip>
                <ToolTip title="Actualizar">
                    <Link to={'/products/' + product._id}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm flex items-center"
                    >
                        <IoPencilSharp/>
                    </Link>
                </ToolTip>
                {
                    isDigital && (
                        <ToolTip title="Códigos digitales">
                            <Link to={'/products/' + product._id + '/codes'}
                                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm flex items-center"
                            >
                                <IoKeySharp/>
                            </Link>
                        </ToolTip>
                    )
                }
            </div>
            ) : (
            <div className="flex items-center justify-end border-b-2 border-b-slate-200 my-2 py-2">
                <ToolTip title={isSoldOut ? "Agotado" : "Agregar al carrito"}>
                    <span>
                        <button type="button"
                                className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-zinc-600 disabled:cursor-not-allowed
                                           text-white px-4 py-2 rounded-lg text-sm"
                                disabled={isSoldOut}
                                onClick={handleAddToCart}
                        >
                            <IoBagAddSharp size={20}/>
                        </button>
                    </span>
                </ToolTip>
            </div>
            )}
            <div className="flex justify-center">
                <img
                    src={product.imagen}
                    alt={product.titulo}
                    width={200}
                    height={200}
                    className="max-h-50 object-contain flex my-2 py-2"
                />
            </div>
            <div className="flex flex-wrap gap-2 my-2 text-xs">
                <span className="bg-zinc-600 px-2 py-1 rounded">{labelOf(FORMATOS, product.formato)}</span>
                {
                    !isDigital && (
                        <span className="bg-zinc-600 px-2 py-1 rounded">{labelOf(CONDICIONES, product.condicion)}</span>
                    )
                }
                <span className="bg-zinc-600 px-2 py-1 rounded">{product.genero}</span>
            </div>
            <Description text={product.descripcion} className="my-2" />
            {
                product.condicion === 'seminuevo' && product.estadoDescripcion && (
                    <p className="text-sm text-zinc-300 my-2">
                        <span className="font-semibold">Estado:</span> {product.estadoDescripcion}
                    </p>
                )
            }
            <p className="text-slate-300 my-2">
                Precio: {formatPrice(product.precio)}
            </p>
            <p className="text-slate-300 my-2">
                {
                    isAdmin
                        ? (isDigital
                            ? `Códigos disponibles: ${product.disponibles ?? 0}`
                            : `Stock: ${product.stock}`)
                        : (isSoldOut ? 'Agotado' : `Disponibles: ${maxAvailable(product)}`)
                }
            </p>
        </div>
    )
}

export default ProductCard
