
import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { getProducts } from "../../services/productsService";
import "./ItemListContainer.css";
import { Spinner } from "../Spinner/Spinner";

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  if (loading) return <Spinner message="Cargando productos..." />;

  if (errors) {
    return <p role="alert">Error al cargar los productos: {errors}</p>;
  }

  return (
    <section>
      <h1>Productos</h1>

      <div className="product-search">
        <input
          type="search"
          placeholder="Buscar productos..."
          aria-label="Buscar productos"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredProducts.length > 0 ? (
        <ItemList products={filteredProducts} />
      ) : (
        <p className="no-products">
          No se encontraron productos.
        </p>
      )}
    </section>
  );
};
