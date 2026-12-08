
import { useEffect, useState } from "react";
import FoodCard from "../components/FoodCard";
import { useCart } from "../context/CartContext";

function RestaurantMenu() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    fetch("https://foodie-axh3.onrender.com/restaurants")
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
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default RestaurantMenu;
