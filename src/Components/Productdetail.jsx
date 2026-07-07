import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../data/products";
import { useCart } from "../context/cartContext"
import "../App.css";

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
      
        const { addToCart, cartItems}= useCart();
        const productInCart= cartItems.find(item=> item.id ===product.id);
        const productQuantityLabel= prooductInCart? `(${productInCart.Quantity})` : "";

    useEffect(() => {
        const foundProduct = getProductById(id);

        if (!foundProduct) {
            navigate("/");
            return;
        }

        setProduct(foundProduct);
    }, [id, navigate]);

    if (!product) {
        return <h2>Loading...</h2>;
    }

    return (
        <div className="page">
            <div className="container">
                <div className="product-detail">

                    <div className="product-detail-image">
                        <img src={product.image} alt={product.name} />
                    </div>

                    <div className="product-detail-content">
                        <h2 className="product-detail-name">
                            {product.name}
                        </h2>

                        <p className="product-detail-description">
                            {product.description}
                        </p>

                        <p className="product-detail-price">
                            ${product.price.toFixed(2)}
                        </p>

                        <button className="btn btn-primary" onClick={()=>addToCart(product.id)}> 
                            Add to Cart {productQuantityLabel}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}