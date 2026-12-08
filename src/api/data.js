import db from "../../db.json";

export async function getRestaurants() {
  return db.restaurants;
}

export async function getFoods(restaurantId) {
  if (!restaurantId) return db.foods;
  return db.foods.filter((food) => String(food.restaurantId) === String(restaurantId));
}
