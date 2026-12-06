
import { useEffect, useState } from "react";
import { ProductListUI } from "./ProductListUI";
import {
  getProducts,
  deleteProduct,
} from "../../../services/productsService";
import "./ProductList.css";

export const ProductListContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectProduct = (product) => {
    setErrors(null);
    setSelectedProduct(product);
  };

  const handleCancelDelete = () => {
    if (!deleting) {
      setSelectedProduct(null);
    }
  };

  const handleDelete = async () => {
    if (!selectedProduct || deleting) return;

    setDeleting(true);
    setErrors(null);

    try {
      await deleteProduct(selectedProduct.id);

      setProducts((previous) =>
        previous.filter(
          (product) => product.id !== selectedProduct.id
        )
      );

      setSelectedProduct(null);
    } catch (error) {
      setErrors(error.message);
      setSelectedProduct(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <ProductListUI
      products={products}
      loading={loading}
      errors={errors}
      selectedProduct={selectedProduct}
      deleting={deleting}
      onSelectProduct={handleSelectProduct}
      onCancelDelete={handleCancelDelete}
      onDelete={handleDelete}
    />
  );
};
