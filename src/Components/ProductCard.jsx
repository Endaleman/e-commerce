import { Link } from "react-router-dom";
import { useCart } from "../context/cartContext";

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <img
                src={product.image}
                alt={product.name}
                className="product-image"
            />

            <h3>{product.name}</h3>

            <p>ETB {product.price}</p>

            <div className="product-buttons">
                <Link to={`/products/${product.id}`}>
                    <button>View Details</button>
                </Link>

                <button onClick={() => addToCart(product)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}