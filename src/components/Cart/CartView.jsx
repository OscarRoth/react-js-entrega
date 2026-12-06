
import { useCart } from "../../context/CartContext";
import "./Cart.css";
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";
import { Link } from "react-router-dom";
import { SEO } from "../SEO/SEO";

export const CartView = () => {
  const { cart } = useCart();

  return (
    <section className="cart-container">
      <SEO title="Carrito de compras" />
      <h1>Tu carrito de compras</h1>

      {cart.length ? (
        <>
          <CartList />
          <CartSummary />
        </>
      ) : (
        <>
          <p className="empty-cart">El carrito está vacío</p>
          <Link className="btn primary bg-primary" to="/">
            Volver
          </Link>
        </>
      )}
    </section>
  );
};
