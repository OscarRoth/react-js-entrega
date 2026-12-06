
import { Link } from "react-router-dom";
import { FiHome, FiShoppingCart } from "react-icons/fi";
import "./Nav.css";
import { useCart } from "../../context/CartContext";

export const Nav = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav>
      <ul className="nav-list">
        <li>
          <Link to="/" className="nav-icon-link">
            <FiHome aria-hidden="true" />
            Home
          </Link>
        </li>

        <li>
          <Link to="/cart" className="nav-icon-link">
            <FiShoppingCart aria-hidden="true" />
            Carrito

            {totalItems > 0 && (
              <span className="incart">
                {totalItems}
              </span>
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
};
