
import { Link } from "react-router-dom";
import { DeleteProductModal } from "./DeleteProductModal";
import { Spinner } from "../../Spinner/Spinner";
import { SEO } from "../../SEO/SEO";

export const ProductListUI = ({
  products,
  loading,
  errors,
  selectedProduct,
  deleting,
  onSelectProduct,
  onCancelDelete,
  onDelete,
}) => {
  return (
    <section className="product-list-admin">
      <SEO title="Gestionar productos" />
      <header className="product-list-header">
        <h2>Gestionar productos</h2>

        <Link
          to="/admin/dashboard"
          className="btn btn-secondary"
        >
          Volver al panel
        </Link>

        <Link
          to="/admin/products/new"
          className="btn bg-primary"
        >
          Cargar producto
        </Link>
      </header>

      {loading && (
        <Spinner message="Cargando productos..." />
        )}
      {errors && (
        <p className="error" role="alert">{errors}</p>
      )}

      {!loading && !errors && products.length === 0 && (
        <p>No hay productos disponibles.</p>
      )}

      <div className="admin-products-list">
        {products.map((product) => (
          <article
            key={product.id}
            className="admin-product"
          >
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="admin-product-info">
              <h3>{product.name}</h3>
              <p>${product.price.toLocaleString("es-AR")}</p>
              <p>Categoría: {product.category}</p>
            </div>

            <div className="admin-product-actions">
              <Link
                to={`/admin/products/edit/${product.id}`}
                className="btn btn-secondary"
              >
                Modificar
              </Link>

              <button
                className="btn bg-delete primary"
                onClick={() => onSelectProduct(product)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedProduct && (
        <DeleteProductModal
          product={selectedProduct}
          deleting={deleting}
          onCancel={onCancelDelete}
          onConfirm={onDelete}
        />
      )}
    </section>
  );
};
