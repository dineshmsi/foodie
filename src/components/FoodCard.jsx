
function FoodCard({ food, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">

      <img
        src={food.image}
        alt={food.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {food.name}
        </h2>

        <p className="text-gray-500 mt-2">
          {food.type}
        </p>

        <p className="text-xl font-bold text-[#b38b3e] mt-3">
          ₹{food.price}
        </p>

        <button
          onClick={() => onAddToCart(food)}
          className="w-full bg-black text-white py-3 rounded-lg mt-4 hover:bg-[#b38b3e]"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default FoodCard;
