
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Taansen Restaurant, Mahindra World City
const restaurantLocation = [12.73805, 80.00069];

// Custom map icons
const restaurantIcon = L.divIcon({
  className: "custom-marker",
  html: "<div style='font-size:30px'>🍽️</div>",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

const customerIcon = L.divIcon({
  className: "custom-marker",
  html: "<div style='font-size:30px'>🏠</div>",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

const bikeIcon = L.divIcon({
  className: "custom-marker",
  html: "<div style='font-size:32px'>🛵</div>",
  iconSize: [42, 42],
  iconAnchor: [21, 21],
});

// Automatically fit the map to the route
function MapAutoFit({ routeCoords }) {
  const map = useMap();

  useEffect(() => {
    if (routeCoords.length > 1) {
      map.fitBounds(routeCoords, { padding: [40, 40] });
    }
  }, [routeCoords, map]);

  return null;
}

// Find a smooth position along the route
function getBikePosition(route, percentage) {
  if (!route.length) return restaurantLocation;

  if (route.length === 1) return route[0];

  const position = (percentage / 100) * (route.length - 1);
  const index = Math.floor(position);
  const fraction = position - index;

  if (index >= route.length - 1) {
    return route[route.length - 1];
  }

  const start = route[index];
  const end = route[index + 1];

  return [
    start[0] + (end[0] - start[0]) * fraction,
    start[1] + (end[1] - start[1]) * fraction,
  ];
}

function OrderTracking() {
  const [customerLocation, setCustomerLocation] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [progress, setProgress] = useState(0);
  const [distanceKm, setDistanceKm] = useState(null);

  const [loading, setLoading] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [routeError, setRouteError] = useState("");

  // Get customer's current browser GPS location
  const getCustomerLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(
        "Your browser does not support GPS location."
      );
      return;
    }

    setLoading(true);
    setLocationError("");
    setRouteError("");
    setCustomerLocation(null);
    setRouteCoords([]);
    setProgress(0);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = [
          position.coords.latitude,
          position.coords.longitude,
        ];

        setCustomerLocation(location);
        setLoading(false);
      },
      (error) => {
        setLoading(false);

        if (error.code === 1) {
          setLocationError(
            "Location permission denied. Please allow location access in your browser."
          );
        } else if (error.code === 2) {
          setLocationError(
            "Your current location is unavailable. Please check GPS."
          );
        } else if (error.code === 3) {
          setLocationError(
            "Location request timed out. Please try again."
          );
        } else {
          setLocationError("Unable to get your location.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Get road route from Taansen to customer
  useEffect(() => {
    if (!customerLocation) return;

    let cancelled = false;

    async function getRoute() {
      try {
        const [restaurantLat, restaurantLng] =
          restaurantLocation;

        const [customerLat, customerLng] =
          customerLocation;

        const url =
          `https://router.project-osrm.org/route/v1/driving/` +
          `${restaurantLng},${restaurantLat};` +
          `${customerLng},${customerLat}` +
          `?overview=full&geometries=geojson`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Route service unavailable");
        }

        const data = await response.json();

        if (!data.routes || !data.routes.length) {
          throw new Error("No road route found");
        }

        const route = data.routes[0];

        // OSRM gives [longitude, latitude].
        // Leaflet needs [latitude, longitude].
        const coordinates = route.geometry.coordinates.map(
          ([lng, lat]) => [lat, lng]
        );

        if (!cancelled) {
          setRouteCoords(coordinates);
          setDistanceKm(
            (route.distance / 1000).toFixed(2)
          );
          setRouteError("");
        }
      } catch (error) {
        console.error("Route error:", error);

        if (!cancelled) {
          // Fallback: straight line between both locations
          setRouteCoords([
            restaurantLocation,
            customerLocation,
          ]);
          setDistanceKm(null);
          setRouteError(
            "Road route unavailable. Showing a direct line instead."
          );
        }
      }
    }

    getRoute();

    return () => {
      cancelled = true;
    };
  }, [customerLocation]);

  // Demo bike animation
  useEffect(() => {
    if (routeCoords.length < 2) return;

    const timer = setInterval(() => {
      setProgress((previous) =>
        Math.min(previous + 1, 100)
      );
    }, 800);

    return () => clearInterval(timer);
  }, [routeCoords]);

  const bikePosition = getBikePosition(
    routeCoords,
    progress
  );

  const status =
    progress === 100
      ? "Delivered"
      : progress >= 20
      ? "Out for Delivery"
      : "Preparing Your Food";

  const estimatedMinutes =
    distanceKm !== null
      ? Math.max(1, Math.ceil((Number(distanceKm) / 25) * 60))
      : null;

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-900">
          Live Order Tracking 🛵
        </h1>

        <p className="text-gray-500 mt-2 mb-6">
          Track your FoodieGo order from Taansen Restaurant.
        </p>

        {/* Restaurant details */}
        <div className="bg-white rounded-2xl shadow p-5 mb-5">
          <p className="text-sm text-gray-500">
            Pickup Restaurant
          </p>

          <h2 className="text-xl font-bold mt-1">
            Taansen Restaurant
          </h2>

          <p className="text-gray-600 text-sm mt-1">
            72, Bharathi Street, Mahindra World City,
            Veerapuram, Chengalpattu.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=12.73805%2C80.00069"
            target="_blank"
            rel="noreferrer"
            className="text-orange-600 text-sm font-semibold mt-2 inline-block"
          >
            View Restaurant Location
          </a>
        </div>

        {/* Get GPS */}
        {!customerLocation && (
          <div className="bg-white rounded-2xl shadow p-6 mb-5 text-center">
            <div className="text-4xl mb-3">📍</div>

            <h2 className="text-xl font-bold">
              Get Your Delivery Location
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Allow browser location access to find your
              current GPS position.
            </p>

            <button
              onClick={getCustomerLocation}
              disabled={loading}
              className="mt-5 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-3 rounded-xl font-bold"
            >
              {loading
                ? "Getting Location..."
                : "Get My Current Location"}
            </button>

            {locationError && (
              <p className="text-red-600 text-sm mt-4">
                {locationError}
              </p>
            )}
          </div>
        )}

        {/* Tracking details */}
        {customerLocation && (
          <>
            <div className="bg-white rounded-2xl shadow p-6 mb-5">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-500">
                    Order Status
                  </p>

                  <h2 className="text-2xl font-bold text-green-600 mt-1">
                    {status}
                  </h2>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Road Distance
                  </p>

                  <h2 className="text-2xl font-bold">
                    {distanceKm !== null
                      ? `${distanceKm} km`
                      : "Calculating..."}
                  </h2>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Estimated Time
                  </p>

                  <h2 className="text-2xl font-bold">
                    {estimatedMinutes !== null
                      ? `${estimatedMinutes} min`
                      : "N/A"}
                  </h2>
                </div>
              </div>

              <div className="mt-6 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-right text-sm text-gray-500 mt-2">
                Demo tracking: {progress}%
              </p>
            </div>

            {routeError && (
              <p className="text-orange-600 text-sm mb-3">
                {routeError}
              </p>
            )}

            {/* Map */}
            <div className="bg-white rounded-2xl shadow overflow-hidden">
              <MapContainer
                center={restaurantLocation}
                zoom={13}
                scrollWheelZoom={true}
                style={{
                  height: "480px",
                  width: "100%",
                }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapAutoFit routeCoords={routeCoords} />

                {routeCoords.length > 1 && (
                  <Polyline
                    positions={routeCoords}
                    pathOptions={{
                      color: "#16a34a",
                      weight: 5,
                    }}
                  />
                )}

                <Marker
                  position={restaurantLocation}
                  icon={restaurantIcon}
                >
                  <Popup>Taansen Restaurant – Pickup</Popup>
                </Marker>

                <Marker
                  position={customerLocation}
                  icon={customerIcon}
                >
                  <Popup>Your Current Location – Delivery</Popup>
                </Marker>

                {routeCoords.length > 1 && (
                  <Marker
                    position={bikePosition}
                    icon={bikeIcon}
                  >
                    <Popup>FoodieGo Delivery Bike</Popup>
                  </Marker>
                )}
              </MapContainer>
            </div>

            {/* Delivery updates */}
            <div className="bg-white rounded-2xl shadow p-6 mt-5">
              <h2 className="text-xl font-bold mb-5">
                Delivery Updates
              </h2>

              <div className="space-y-5">
                <div className="flex gap-3 items-center">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-semibold">
                      Order Placed
                    </p>
                    <p className="text-sm text-gray-500">
                      Your order has been received.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-2xl">
                    {progress >= 20 ? "✅" : "⏳"}
                  </span>
                  <div>
                    <p className="font-semibold">
                      Preparing Food
                    </p>
                    <p className="text-sm text-gray-500">
                      Taansen Restaurant is preparing your food.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-2xl">
                    {progress >= 20 ? "🛵" : "⏳"}
                  </span>
                  <div>
                    <p className="font-semibold">
                      Out for Delivery
                    </p>
                    <p className="text-sm text-gray-500">
                      Your delivery partner is on the way.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-2xl">
                    {progress === 100 ? "✅" : "📦"}
                  </span>
                  <div>
                    <p className="font-semibold">
                      Delivered
                    </p>
                    <p className="text-sm text-gray-500">
                      Enjoy your food!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={getCustomerLocation}
              className="w-full mt-5 bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-xl font-semibold"
            >
              Refresh My GPS Location
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default OrderTracking;
