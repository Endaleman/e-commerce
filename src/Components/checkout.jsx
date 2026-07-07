import { useCart } from "../context/cartContext";

export default function Checkout() {
    const { cartItems } = useCart();

    return (
        <div className="container">
            <h2>Shopping Cart</h2>

            {cartItems.length === 0 ? (
                <h3>Your cart is empty.</h3>
            ) : (
                cartItems.map((item) => (
                    <div key={item.id}>
                        <img
                            src={item.image}
                            width="100"
                            alt={item.name}
                        />

                        <h3>{item.name}</h3>

                        <p>ETB {item.price}</p>

                        <p>Quantity: {item.quantity}</p>
                    </div>
                ))
            )}
        </div>
    );
}