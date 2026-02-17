import { useCart } from "../context/CartContext";

function Payment() {
  const { totalAmount, clearCart } = useCart();

  const handlePayment = () => {
    alert("Payment Successful 🎉");
    clearCart();
  };

  return (
    <div className="container mt-5">
      <h2>Payment</h2>
      <h4 className="mt-3">Total Amount: ₹{totalAmount}</h4>

      <button className="btn btn-success mt-3" onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default Payment;
