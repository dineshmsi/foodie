
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Star,
  Clock,
  ArrowRight,
  ChefHat,
  Sparkles
} from "lucide-react";

function Home() {
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/restaurants")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to fetch restaurants");
        }
        return res.json();
      })
      .then((data) => {
        setRestaurants(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Restaurant API Error:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredRestaurants = restaurants.filter((restaurant) =>
    (restaurant.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (restaurant.cuisine || restaurant.type || "")
      .toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="text-center p-20 text-2xl">Loading Foodie...</div>;
  }

  if (error) {
    return (
      <div className="text-center p-20 text-red-600">
        {error}
        <p>Check whether JSON Server is running on port 3000.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#faf8f3] min-h-screen text-[#171717]">

      <section className="relative bg-[#111111] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600"
            className="w-full h-full object-cover"
            alt="Luxury restaurant"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36">
          <div className="max-w-3xl">
            <p className="text-[#d6b46a] tracking-[5px] uppercase text-sm mb-6">
              <Sparkles size={16} className="inline mr-2" />
              Premium Food Experience
            </p>

            <h1 className="text-5xl md:text-7xl font-serif leading-tight">
              Taste The Art
              <br />
              Of <span className="text-[#d6b46a] italic">Fine Dining.</span>
            </h1>

            <p className="text-gray-300 text-lg mt-7 max-w-xl leading-8">
              Discover extraordinary flavours, exceptional restaurants
              and unforgettable dining experiences.
            </p>

            <button
              onClick={() =>
                document.getElementById("restaurants")?.scrollIntoView({
                  behavior: "smooth"
                })
              }
              className="mt-9 bg-[#d6b46a] text-black px-8 py-4 font-semibold hover:bg-white transition flex items-center gap-3"
            >
              Explore Restaurants
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <ChefHat size={38} className="text-[#b28b3f]" />
            <div>
              <h3 className="font-serif text-xl">Master Chefs</h3>
              <p className="text-gray-500 text-sm">Expertly crafted dishes</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Star size={38} className="text-[#b28b3f]" />
            <div>
              <h3 className="font-serif text-xl">Premium Quality</h3>
              <p className="text-gray-500 text-sm">Exceptional ingredients</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Clock size={38} className="text-[#b28b3f]" />
            <div>
              <h3 className="font-serif text-xl">Fast Delivery</h3>
              <p className="text-gray-500 text-sm">Luxury at your doorstep</p>
            </div>
          </div>
        </div>
      </section>

      <section id="restaurants" className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-[#b28b3f] tracking-[4px] uppercase text-sm">
            Discover Excellence
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Our Exclusive Restaurants
          </h2>

          <p className="text-gray-500 mt-4">
            Explore carefully selected dining destinations.
          </p>
        </div>

        <div className="max-w-xl mx-auto mb-12 bg-white border border-gray-200 flex items-center px-5 py-4 shadow-sm">
          <Search className="text-[#b28b3f]" />

          <input
            type="text"
            placeholder="Search restaurants or cuisine..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none px-4 bg-transparent"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRestaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white group shadow-sm hover:shadow-2xl transition duration-500"
            >
              <div className="relative overflow-hidden">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute top-4 left-4 bg-[#d6b46a] text-black px-4 py-2 text-xs tracking-widest uppercase">
                  Premium
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-serif">
                    {restaurant.name}
                  </h3>

                  <span className="flex items-center gap-1 text-[#b28b3f]">
                    <Star size={16} fill="currentColor" />
                    {restaurant.rating || "4.5"}
                  </span>
                </div>

                <p className="text-gray-500 mt-3">
                  {restaurant.cuisine || restaurant.type || "Fine Dining"}
                </p>

                <div className="flex justify-between text-gray-500 text-sm mt-5">
                  <span className="flex items-center gap-2">
                    <Clock size={16} />
                    {restaurant.time || "30 min"}
                  </span>

                  <span>{restaurant.price || "Premium Menu"}</span>
                </div>

                <button
                  onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                  className="mt-5 w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-lg font-semibold hover:bg-[#d6b46a] hover:text-black transition"
                >
                  Explore Menu
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No restaurants found.
          </p>
        )}
      </section>
    </div>
  );
}

export default Home;
