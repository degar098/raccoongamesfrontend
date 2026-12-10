import { useEffect } from "react";
import { useProducts } from "../context/UseProductContext";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  const { products, getProducts, errors: productErrors } = useProducts();

  useEffect(() => {
    getProducts();
  }, []);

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
        products.length === 0
          ? <h1>No hay productos para listar</h1>
          : (
            <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-2">
              {
                products.map((product) => (
                  <ProductCard product={product}
                               key={product._id}
                  />
                ))
              }
            </div>
          )
      }
    </div>
  )
}

export default ProductsPage
