
export const DeleteProductModal = ({
  product,
  deleting,
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="modal-overlay">
      <div
        className="delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <h3 id="delete-title">
          Confirmar eliminación
        </h3>

        <p>
          ¿Deseás eliminar el producto{" "}
          <strong>{product.name}</strong>?
        </p>

        <p>Esta acción no se puede deshacer.</p>

        <div className="modal-actions">
          <button
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancelar
          </button>

          <button
            className="btn bg-delete primary"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
};
