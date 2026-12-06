
import { Link } from "react-router-dom";
import { SEO } from "../../SEO/SEO";

export const ProductFormUI = ({
  product,
  errors,
  loading,
  isEditing,
  onChange,
  onFileChange,
  onSubmit,
}) => {
  return (
    <section>
      <SEO
        title={isEditing ? "Modificar producto" : "Agregar producto"}
      />
      <form className="product-form" onSubmit={onSubmit}>
        <h2>
          {isEditing
            ? "Modificar producto"
            : "Agregar nuevo producto"}
        </h2>

        <div>
          <label>Nombre:</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={onChange}
          />
          {errors.name && (
            <p className="error">{errors.name}</p>
          )}
        </div>

        <div>
          <label>Precio:</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={onChange}
            min="0"
          />
          {errors.price && (
            <p className="error">{errors.price}</p>
          )}
        </div>

        <div>
          <label>Categoría:</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={onChange}
          />
          {errors.category && (
            <p className="error">{errors.category}</p>
          )}
        </div>

        <div>
          <label>Descripción:</label>
          <textarea
            name="description"
            value={product.description}
            onChange={onChange}
          />
          {errors.description && (
            <p className="error">{errors.description}</p>
          )}
        </div>

        {isEditing && product.image && (
          <div>
            <label>Imagen actual:</label>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "150px",
                maxWidth: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        )}

        <div>
          <label>
            {isEditing
              ? "Cambiar imagen (opcional):"
              : "Imagen:"}
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={onFileChange}
          />

          {errors.file && (
            <p className="error">{errors.file}</p>
          )}
        </div>

        <button
          className="btn bg-primary"
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Guardando..."
            : isEditing
              ? "Guardar cambios"
              : "Guardar"}
        </button>

        {!loading && (
          <Link
            className="btn btn-secondary"
            to={
              isEditing
                ? "/admin/products"
                : "/admin/dashboard"
            }
          >
            Cancelar
          </Link>
        )}

        {errors.general && (
          <p className="error" role="alert">
            {errors.general}
          </p>
        )}
      </form>
    </section>
  );
};
