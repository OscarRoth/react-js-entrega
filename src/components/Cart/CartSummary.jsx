
import { useCart } from "../../context/CartContext";

export const CartSummary = () => {
  const {
    getCartTotal,
    getTotalItems,
    clearCart,
    checkout,
  } = useCart();

  const total = getCartTotal();

  return (
    <div className="cart-actions">
      <p>Productos en el carrito: {getTotalItems()}</p>

      <p>
        TOTAL A PAGAR: ${total.toLocaleString("es-AR")}
      </p>

      <button
        className="btn bg-success primary"
        onClick={checkout}
      >
        FINALIZAR COMPRA
      </button>

      <button
        className="btn bg-delete primary"
        onClick={clearCart}
      >
        VACIAR CARRITO
      </button>
    </div>
  );
};
