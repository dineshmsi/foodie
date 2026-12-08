
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FoodCard from "../components/FoodCard";
import { useCart } from "../context/CartContext";

function RestaurantMenu() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();
  const { id: restaurantId } = useParams();

  const visibleFoods = Array.isArray(foods)
    ? foods.filter(
        (food) =>
          !restaurantId || String(food.restaurantId) === String(restaurantId)
      )
    : [];

  useEffect(() => {
    fetch("http://localhost:3000/foods")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
      })
      .catch((error) => {
        console.log("API Error:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">
        Explore Our Menu
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {visibleFoods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      {visibleFoods.length === 0 && (
        <p className="text-gray-500 py-10 text-center">
          No dishes found.
        </p>
      )}
    </div>
  );
}

export default RestaurantMenu;
