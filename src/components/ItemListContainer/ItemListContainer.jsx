
import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { getProducts } from "../../services/productsService";
import { ProductSearch } from "./ProductSearch";
import { Spinner } from "../Spinner/Spinner";
import Pagination from "react-bootstrap/Pagination";
import "./ItemListContainer.css";
import { SEO } from "../SEO/SEO";

const PRODUCTS_PER_PAGE = 4;

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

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

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const activePage = Math.min(
    currentPage,
    Math.max(1, totalPages)
  );

  const startIndex = (activePage - 1) * PRODUCTS_PER_PAGE;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  if (loading) {
    return <Spinner message="Cargando productos..." />;
  }

  if (errors) {
    return (
      <p role="alert">
        Error al cargar los productos: {errors}
      </p>
    );
  }

  return (
    <section>
      <SEO
        title="Tienda de calzado"
        description="Descubrí nuestro catálogo de calzado para damas, hombres y niños."
      />
      <h1>Productos</h1>

      <ProductSearch
        value={search}
        onChange={handleSearch}
      />

      {filteredProducts.length > 0 ? (
        <>
          <ItemList products={visibleProducts} />

          <p className="pagination-info">
            Mostrando {startIndex + 1}–
            {Math.min(
              startIndex + PRODUCTS_PER_PAGE,
              filteredProducts.length
            )} de {filteredProducts.length} productos
          </p>

          {totalPages > 1 && (
            <Pagination className="catalog-pagination">
              <Pagination.Prev
                disabled={activePage === 1}
                onClick={() =>
                  setCurrentPage(activePage - 1)
                }
              />

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <Pagination.Item
                  key={page}
                  active={page === activePage}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Pagination.Item>
              ))}

              <Pagination.Next
                disabled={activePage === totalPages}
                onClick={() =>
                  setCurrentPage(activePage + 1)
                }
              />
            </Pagination>
          )}
        </>
      ) : (
        <p className="no-products">
          No se encontraron productos.
        </p>
      )}
    </section>
  );
};
