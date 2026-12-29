import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { useProducts } from "../context/UseProductContext";
import { useAuth } from "../context/UseAuthContext";
import { useIdioma } from "../i18n/IdiomaContext";
import ProductCard from "../components/ProductCard";
import GameCard from "../components/GameCard";
import Tienda from "../components/Tienda";
import Avisos from "../components/ui/Avisos";
import Cargando from "../components/ui/Cargando";
import Vacio from "../components/ui/Vacio";
import { maxAvailable } from "../utils/productOptions";
import { readFilters, applyFilters, hasFilters, groupGames } from "../utils/catalogFilters";

function AllProductPage() {
    const { products, isLoading, getAllProducts, errors: productErrors } = useProducts();
    const { isAdmin } = useAuth();
    const { t } = useIdioma();
    const [searchParams, setSearchParams] = useSearchParams();
    const [contento, setContento] = useState(false);
    const timer = useRef(null);
    const filters = readFilters(searchParams);
    const filtrando = hasFilters(filters);

    useEffect(() => {
        getAllProducts();
        return () => clearTimeout(timer.current);
    }, []);

    const celebrar = () => {
        clearTimeout(timer.current);
        setContento(true);
        timer.current = setTimeout(() => setContento(false), 2500);
    };

    const filtered = applyFilters(products, filters);
    // Los clientes ven una tarjeta por juego con sus versiones; el administrador, cada producto
    const games = isAdmin ? [] : groupGames(filtered, maxAvailable);
    const total = isAdmin ? filtered.length : games.length;
    const limpiar = () => setSearchParams({}, { replace: true });

    return (
        <div>
            <Avisos mensajes={productErrors} />
            {
                // Al buscar se quita la escena, para que los resultados queden arriba
                !isAdmin && !filtrando && (
                    <section className="mb-10">
                        <div className="mb-6 grid items-end gap-x-12 gap-y-2 lg:grid-cols-2">
                            <h1 className="text-4xl leading-tight font-bold text-balance sm:text-5xl">{t.catalogo.titulo}</h1>
                            <p className="text-lg text-suave">{t.catalogo.texto}</p>
                        </div>
                        <div className="sangrado border-y-3 border-linea">
                            <Tienda animo={contento ? 'feliz' : 'normal'} className="escena" />
                        </div>
                    </section>
                )
            }
            {
                filtrando && (
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                        <h1 className="text-2xl" role="status">{t.catalogo.resultados(total)}</h1>
                        <button type="button" className="enlace" onClick={limpiar}>{t.catalogo.limpiar}</button>
                    </div>
                )
            }
            {
                isLoading && products.length === 0
                    ? <Cargando />
                    : products.length === 0
                        ? productErrors.length === 0 && <Vacio titulo={t.catalogo.sinProductos} animo="dormido" />
                        : total === 0
                            ? (
                                <Vacio titulo={t.catalogo.sinCoincidencias}>
                                    <button type="button" className="boton boton-principal" onClick={limpiar}>{t.catalogo.limpiar}</button>
                                </Vacio>
                            )
                            : isAdmin
                                ? (
                                    <div className="rejilla [--minimo:26rem]">
                                        { filtered.map((product) => <ProductCard product={product} key={product._id} />) }
                                    </div>
                                )
                                : (
                                    // Al filtrar quedan pocos y no se estiran, una sola tarjeta de orilla a orilla se ve mal
                                    <div className={`rejilla [--minimo:16rem] ${filtrando && total < 4 ? 'rejilla-fija' : ''}`}>
                                        { games.map((game) => <GameCard game={game} key={game.key} onAgregar={celebrar} />) }
                                    </div>
                                )
            }
        </div>
    )
}

export default AllProductPage;
