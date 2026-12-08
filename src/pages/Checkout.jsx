
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  const minimumOrder = 200;

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  // Calculate total
  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const finalAmount = Math.max(0, totalAmount - discount);

  // Customer input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer({
      ...customer,
      [name]: value,
    });
  };

  // Apply coupon
  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (totalAmount < minimumOrder) {
      setDiscount(0);
      setCouponMessage("Minimum order ₹200 required");
      return;
    }

    if (code === "FOOD10") {
      setDiscount(Math.round(totalAmount * 0.10));
      setCouponMessage("FOOD10 applied successfully!");
    } else if (code === "SAVE50") {
      if (totalAmount < 500) {
        setDiscount(0);
        setCouponMessage("SAVE50 requires minimum ₹500");
        return;
      }

      setDiscount(50);
      setCouponMessage("SAVE50 applied successfully!");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code!");
    }
  };

  // Place order
  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (totalAmount < minimumOrder) {
      alert("Minimum order value is ₹200");
      return;
    }

    const order = {
      id: Date.now(),
      customer: customer,
      items: cart,
      subtotal: totalAmount,
      discount: discount,
      coupon: discount > 0 ? coupon.trim().toUpperCase() : "",
      totalAmount: finalAmount,
      orderDate: new Date().toLocaleString(),
      status: "Confirmed",
    };

    const existingOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, order])
    );

    setCart([]);

    navigate(`/order-success/${order.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-5">

        <h1 className="text-3xl font-bold mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Customer Details */}
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-5">
              Delivery Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={customer.name}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Enter mobile number"
                value={customer.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a valid 10 digit mobile number"
                required
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                name="address"
                placeholder="Enter delivery address"
                value={customer.address}
                onChange={handleChange}
                required
                rows="4"
                className="w-full border p-3 rounded-lg"
              />

              <button
                type="submit"
                disabled={
                  cart.length === 0 ||
                  totalAmount < minimumOrder
                }
                className="w-full bg-orange-500 text-white p-3 rounded-lg font-semibold hover:bg-orange-600 disabled:bg-gray-400"
              >
                Place Order
              </button>

            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white shadow-lg rounded-xl p-6">

            <h2 className="text-xl font-semibold mb-5">
              Order Summary
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500">
                Your cart is empty!
              </p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b py-4"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))
            )}

            {/* Coupon Section */}
            <div className="mt-6">

              <h3 className="font-bold mb-3">
                Apply Coupon
              </h3>

              <div className="flex gap-2">

                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => {
                    setCoupon(e.target.value);
                    setDiscount(0);
                    setCouponMessage("");
                  }}
                  placeholder="Enter coupon code"
                  className="border p-3 rounded-lg w-full"
                />

                <button
                  type="button"
                  onClick={applyCoupon}
                  disabled={cart.length === 0}
                  className="bg-black text-white px-4 rounded-lg disabled:bg-gray-400"
                >
                  Apply
                </button>

              </div>

              <p
                role="status"
                className={`text-sm mt-2 ${
                  couponMessage.includes("applied")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {couponMessage}
              </p>

              <p className="text-xs text-gray-500 mt-3">
                FOOD10 - 10% off (Min ₹200)
              </p>

              <p className="text-xs text-gray-500">
                SAVE50 - ₹50 off (Min ₹500)
              </p>

            </div>

            {/* Price Details */}
            <div className="border-t mt-6 pt-5">

              <div className="flex justify-between mb-3">
                <span>Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>

              <div className="flex justify-between mb-3 text-green-600">
                <span>Discount</span>
                <span>- ₹{discount}</span>
              </div>

              <div className="flex justify-between font-bold text-xl mt-4">
                <span>Final Amount</span>
                <span>₹{finalAmount}</span>
              </div>

            </div>

            {totalAmount < minimumOrder && (
              <p className="text-red-500 mt-4 text-sm">
                Minimum order ₹200 required.
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
