import { Link } from "react-router-dom";
import { useAuth} from "../context/Authcontext"
import "../app.css"
export default function Navbar() {
    const {user, Logout} = useAuth();
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    ShopHub
                </Link>

                <div className="navbar-links">
                    <Link to="/">Home</Link>
                    <Link to="/checkout">Cart</Link>
                </div>
                <div className="navbar-auth">
                    <Link to="/auth" className="btn btn-secondary">
                        Login
                    </Link>
                    <Link to="/auth" className="btn btn-primary">
                        Sign Up
                    </Link>
                </div>

            </div>
        </nav>
    );
}