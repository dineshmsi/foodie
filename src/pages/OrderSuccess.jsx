
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle, Bike } from "lucide-react";

function OrderSuccess() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    const selectedOrder = savedOrders.find(
      (item) => String(item.id) === String(id)
    );

    setOrder(selectedOrder);
  }, [id]);

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Order not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <div className="text-center">
          <CheckCircle
            size={70}
            className="text-green-500 mx-auto"
          />

          <h1 className="text-3xl font-bold mt-4">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-2">
            Thank you for ordering with FoodieGo.
          </p>
        </div>

        <div className="border-t border-b my-6 py-5">
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Date:</strong> {order.orderDate}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>

        <h2 className="text-xl font-bold mb-3">
          Customer Details
        </h2>

        <p>Name: {order.customer.name}</p>
        <p>Phone: {order.customer.phone}</p>
        <p>Address: {order.customer.address}</p>

        <h2 className="text-xl font-bold mt-6 mb-3">
          Ordered Items
        </h2>

        {order.items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b py-3"
          >
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-gray-500">
                Quantity: {item.quantity}
              </p>
            </div>

            <p className="font-semibold">
              ₹{item.price * item.quantity}
            </p>
          </div>
        ))}

        <div className="mt-5 space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{order.subtotal}</span>
          </div>

          <div className="flex justify-between">
            <span>Discount</span>
            <span>₹{order.discount}</span>
          </div>

          <div className="flex justify-between text-xl font-bold border-t pt-3">
            <span>Total Paid</span>
            <span>₹{order.totalAmount}</span>
          </div>
        </div>

        {/* Track Order Button */}
        <button
          onClick={() => navigate("/track-order")}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg mt-6 font-bold flex items-center justify-center gap-2"
        >
          <Bike size={22} />
          Track Your Order
        </button>

        <button
          onClick={() => navigate("/")}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg mt-3 font-bold"
        >
          Back to Home
        </button>

      </div>
    </div>
  );
}

export default OrderSuccess;
