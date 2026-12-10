import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { useProducts } from "../context/UseProductContext";
import { useAuth } from "../context/UseAuthContext";
import ProductCard from "../components/ProductCard";
import GameCard from "../components/GameCard";
import { maxAvailable } from "../utils/productOptions";
import { readFilters, applyFilters, hasFilters, groupGames } from "../utils/catalogFilters";

function AllProductPage() {
    const { products, getAllProducts, errors: productErrors } = useProducts();
    const { isAdmin } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const filters = readFilters(searchParams);

    useEffect(() => {
        getAllProducts();
    }, []);

    const filtered = applyFilters(products, filters);
    const games = isAdmin ? [] : groupGames(filtered, maxAvailable);
    const total = isAdmin ? filtered.length : games.length;

    return (
        <div>
            {
                productErrors.map((error, i) => (
                    <div className="bg-red-500 p-2 my-2 text-white" key={i}>
                        {error}
                    </div>
                ))
            }
            {
                hasFilters(filters) && (
                    <div className="flex items-center justify-between mb-3 text-sm text-zinc-300">
                        <span>
                            { total === 1 ? '1 resultado' : `${total} resultados` }
                        </span>
                        <button type="button"
                                className="underline hover:text-white"
                                onClick={() => setSearchParams({}, { replace: true })}
                        >
                            Limpiar filtros
                        </button>
                    </div>
                )
            }
            {
                products.length === 0
                    ? <h1>No hay productos que listar</h1>
                    : total === 0
                        ? <h1>No hay juegos que coincidan con la búsqueda</h1>
                        : isAdmin
                            ? (
                                <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-2">
                                    {
                                        filtered.map((product) => (
                                            <ProductCard product={product}
                                                         key={product._id}
                                            />
                                        ))
                                    }
                                </div>
                            )
                            : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {
                                        games.map((game) => (
                                            <GameCard game={game} key={game.key} />
                                        ))
                                    }
                                </div>
                            )
            }
        </div>
    )
}

export default AllProductPage
