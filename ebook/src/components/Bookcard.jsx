import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function BookCard({ book }) {
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!isLoggedIn) return navigate("/login");
    addToCart(book);
  };

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{book.title}</h5>
        <p className="mb-1 text-muted">Author: {book.author}</p>
        <span className="badge bg-secondary align-self-start mb-3">{book.category}</span>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <strong>₹{book.price}</strong>
          <button className="btn btn-primary" onClick={handleAdd}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
