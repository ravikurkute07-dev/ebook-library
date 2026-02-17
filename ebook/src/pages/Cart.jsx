import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, incQty, decQty, removeFromCart, totalAmount, clearCart } =
    useCart();

  return (
    <div className="container mt-4">
      <h2 className="mb-3">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <div className="alert alert-info">Cart is empty.</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Book</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th style={{ width: 160 }}>Qty</th>
                  <th>Total</th>
                  <th style={{ width: 120 }}>Remove</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <strong>{b.title}</strong>
                      <div className="text-muted">{b.author}</div>
                    </td>
                    <td>{b.category}</td>
                    <td>₹{b.price}</td>
                    <td>
                      <div className="d-flex gap-2 align-items-center">
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => decQty(b.id)}
                        >
                          -
                        </button>
                        <span className="fw-bold">{b.qty}</span>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => incQty(b.id)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>₹{b.price * b.qty}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeFromCart(b.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <h4>Total: ₹{totalAmount}</h4>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-danger" onClick={clearCart}>
                Clear Cart
              </button>
              <button className="btn btn-success">Proceed to Pay</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
