
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
} from "lucide-react";

function Cart() {
  const { cart, setCart, removeFromCart } = useCart();

  const navigate = useNavigate();

  // Minimum Order Amount
  const minimumOrder = 200;

  // Increase Quantity
  const increase = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decrease = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Total Items
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // Minimum Order Validation
  const isMinimumReached = totalPrice >= minimumOrder;

  // Empty Cart
  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">

        <ShoppingCart
          size={80}
          className="text-gray-300 mb-5"
        />

        <h1 className="text-3xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          Add some delicious food to your cart!
        </p>

        <button
          onClick={() => navigate("/foods")}
          className="bg-orange-500 text-white px-6 py-3 rounded-lg mt-6 hover:bg-orange-600"
        >
          Explore Foods
        </button>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">

      <div className="max-w-6xl mx-auto px-5">

        <h1 className="text-3xl font-bold mb-8">
          My Cart 🛒
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Cart Items */}

          <div className="md:col-span-2 space-y-5">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-white shadow-md rounded-xl p-5 flex flex-col sm:flex-row gap-5"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full sm:w-32 h-32 object-cover rounded-lg"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    ₹{item.price}
                  </p>

                  {/* Quantity Controls */}

                  <div className="flex items-center gap-4 mt-4">

                    <button
                      onClick={() => decrease(item.id)}
                      className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increase(item.id)}
                      className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg"
                    >
                      <Plus size={16} />
                    </button>

                  </div>

                  {/* Remove Item */}

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 text-red-500 mt-4 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>

                </div>

                <div className="font-bold text-lg">
                  ₹{item.price * item.quantity}
                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}

          <div className="bg-white shadow-md rounded-xl p-6 h-fit">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Delivery Fee</span>
              <span>Free</span>
            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

            {/* Minimum Order Message */}

            {!isMinimumReached && (

              <div className="bg-red-50 text-red-600 p-3 rounded-lg mt-5 text-sm">

                <p className="font-semibold">
                  Minimum order ₹200 required.
                </p>

                <p className="mt-1">
                  Add ₹{minimumOrder - totalPrice} more to proceed.
                </p>

              </div>

            )}

            {isMinimumReached && (

              <div className="bg-green-50 text-green-600 p-3 rounded-lg mt-5 text-sm">
                Minimum order requirement completed!
              </div>

            )}

            {/* Checkout Button */}

            <button
              onClick={() => navigate("/checkout")}
              disabled={!isMinimumReached}
              className={`w-full py-3 rounded-lg mt-6 font-semibold text-white transition ${
                isMinimumReached
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Proceed to Checkout
            </button>

            {/* Continue Shopping */}

            <button
              onClick={() => navigate("/foods")}
              className="w-full border border-orange-500 text-orange-500 py-3 rounded-lg mt-3 hover:bg-orange-50"
            >
              Continue Shopping
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Cart;
