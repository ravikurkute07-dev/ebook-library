import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { totalItems } = useCart();
  const { isLoggedIn, user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">📚 EBook Library</Link>

        <div className="d-flex gap-2 align-items-center">
          <Link className="btn btn-outline-light" to="/cart">
            Cart <span className="badge bg-warning text-dark">{totalItems}</span>
          </Link>

          {isLoggedIn ? (
            <>
              <span className="text-white small d-none d-md-inline">
                Hi, {user?.name || "User"}
              </span>
              <button className="btn btn-outline-warning" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light" to="/login">Login</Link>
              <Link className="btn btn-warning" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
