
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function loadOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem("orders") || "[]");
    return Array.isArray(saved) ? [...saved].reverse() : [];
  } catch {
    return [];
  }
}

function OrderHistory() {
  const [orders] = useState(loadOrders);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-10">

      <div className="max-w-6xl mx-auto px-5">

        <h1 className="text-3xl font-bold mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (

          <div className="text-center py-20 bg-white rounded-xl shadow">

            <h2 className="text-2xl font-bold">
              No Orders Found
            </h2>

            <p className="text-gray-500 mt-3">
              You haven't placed any orders yet.
            </p>

            <button
              onClick={() => navigate("/foods")}
              className="bg-orange-500 text-white px-6 py-3 rounded-lg mt-6"
            >
              Explore Foods
            </button>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order.id}
                className="bg-white shadow-md rounded-xl p-6"
              >

                <div className="flex justify-between flex-wrap gap-3 border-b pb-4">

                  <div>
                    <h2 className="text-xl font-bold">
                      Order #{order.id}
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                      {order.orderDate}
                    </p>
                  </div>

                  <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg h-fit">
                    {order.status}
                  </span>

                </div>

                <div className="py-4">

                  <h3 className="font-bold mb-2">
                    Customer Details
                  </h3>

                  <p>Name: {order.customer.name}</p>
                  <p>Phone: {order.customer.phone}</p>
                  <p>Address: {order.customer.address}</p>

                </div>

                <div className="border-t pt-4">

                  <h3 className="font-bold mb-3">
                    Ordered Items
                  </h3>

                  {order.items.map((item) => (

                    <div
                      key={item.id}
                      className="flex justify-between py-2"
                    >

                      <span>
                        {item.name} × {item.quantity}
                      </span>

                      <span>
                        ₹{item.price * item.quantity}
                      </span>

                    </div>

                  ))}

                </div>

                <div className="border-t mt-4 pt-4 flex justify-between text-xl font-bold">

                  <span>Total Amount</span>

                  <span className="text-orange-500">
                    ₹{order.totalAmount}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default OrderHistory;
