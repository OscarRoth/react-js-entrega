
import { Item } from "../Item/Item";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "./ItemList.css";

export const ItemList = ({ products }) => {
  if (!products.length) {
    return <p>No hay productos</p>;
  }

  return (
    <Container fluid className="catalog-grid">
      <Row xs={1} sm={2} xl={4} className="g-4 justify-content-center">
        {products.map((product) => (
          <Col key={product.id}>
            <Link
              to={`/product/${product.id}`}
              className="catalog-product-link"
            >
              <Item {...product} />
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};
