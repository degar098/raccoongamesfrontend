import { useEffect } from "react";
import { Link } from "react-router";
import { useProducts } from "../context/UseProductContext";
import { useIdioma } from "../i18n/IdiomaContext";
import ProductCard from "../components/ProductCard";
import Avisos from "../components/ui/Avisos";
import Cargando from "../components/ui/Cargando";
import Vacio from "../components/ui/Vacio";

function ProductsPage() {
  const { products, isLoading, getProducts, errors: productErrors } = useProducts();
  const { t } = useIdioma();

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <Avisos mensajes={productErrors} />
      {
        isLoading && products.length === 0
          ? <Cargando />
          : products.length === 0
            ? (
              <Vacio titulo={t.producto.vacio} animo="dormido">
                <Link to="/add-product" className="boton boton-principal">{t.producto.agregar}</Link>
              </Vacio>
            )
            : (
              <>
                <h1 className="mb-5 text-3xl font-bold">{t.nav.inventario}</h1>
                <div className="grid gap-6 lg:grid-cols-2">
                  { products.map((product) => <ProductCard product={product} key={product._id} />) }
                </div>
              </>
            )
      }
    </div>
  )
}

export default ProductsPage;
