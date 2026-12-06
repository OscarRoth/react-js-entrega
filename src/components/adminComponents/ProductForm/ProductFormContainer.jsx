
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../../services/productsService";
import "./ProductFormContainer.css";
import { Spinner } from "../../Spinner/Spinner";

export const ProductFormContainer = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(isEditing);
  const [loadError, setLoadError] = useState("");
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    let active = true;

    setFile(null);
    setErrors({});
    setLoadError("");

    if (!id) {
      setProduct({
        name: "",
        price: "",
        category: "",
        description: "",
        image: "",
      });
      setLoadingProduct(false);
      return;
    }

    setLoadingProduct(true);

    getProductById(id)
      .then((data) => {
        if (!active) return;

        if (!data) {
          setLoadError("El producto no existe.");
          return;
        }

        setProduct({
          name: data.name,
          price: data.price,
          category: data.category,
          description: data.description,
          image: data.image || "",
        });
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setLoadingProduct(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0] || null;
    setFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || loadingProduct || loadError) return;

    setErrors({});
    setLoading(true);

    const newErrors = validateProduct({ ...product, file });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      // Conservar la imagen existente si no se selecciona otra
      const imageUrl = file
        ? await uploadImage(file)
        : product.image;

      const productData = {
        ...product,
        price: Number(product.price),
        image: imageUrl,
      };

      if (isEditing) {
        await updateProduct(id, productData);

        navigate("/admin/products", { replace: true });
      } else {
        const newId = await createProduct(productData);

        setProduct({
          name: "",
          price: "",
          category: "",
          description: "",
          image: "",
        });

        setFile(null);

        navigate(`/admin/products/success/${newId}`, {
          replace: true,
        });
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  if (loadingProduct) {
    return <Spinner message="Cargando producto..." />;
  }

  if (loadError) {
    return (
      <section>
        <p className="error" role="alert">{loadError}</p>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/admin/products")}
        >
          Volver al listado
        </button>
      </section>
    );
  }

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      isEditing={isEditing}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
    />
  );
};
