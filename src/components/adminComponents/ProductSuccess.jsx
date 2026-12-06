import { Link, useParams } from "react-router-dom";
import "./ProductSuccess.css";
import { SEO } from "../SEO/SEO";

export const ProductSuccess = () => {
  const { id } = useParams();

  return (
    <section className="success-page">
      <SEO title="Producto cargado correctamente" />
      <div className="success-icon">✅</div>

      <h2>Producto cargado con exito</h2>
      <p>ID de producto: {id}</p>
      <p>Puede cargar otro haciendo click en el boton.</p>

      <div className="success-actions">
        <Link className="btn bg-success primary" to="/admin">
          Cargar otro producto
        </Link>
        <Link
  to="/admin/products"
  className="btn btn-secondary"
>
  Volver al listado de productos
</Link>
      </div>
    </section>
  );
};
