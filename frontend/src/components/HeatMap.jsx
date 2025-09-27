/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom icons based on traffic intensity
const createTrafficIcon = (intensity) => {
  let iconUrl;
  if (intensity >= 0.8) {
    // Very High - Purple/Pink
    iconUrl =
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png";
  } else if (intensity >= 0.6) {
    // High - Red
    iconUrl =
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png";
  } else if (intensity >= 0.4) {
    // Medium - Orange
    iconUrl =
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png";
  } else {
    // Low - Green
    iconUrl =
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png";
  }

  return new L.Icon({
    iconUrl,
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
};

// Heat Layer Component (CSS-based heat effect)
const HeatLayer = ({ heatData }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !heatData.length) return;

    // Create heat circles for each junction
    const heatCircles = heatData.map((point) => {
      const intensity = point.intensity || 0.5;
      const radius = 1000 + intensity * 2000; // 1-3km radius based on intensity

      let color;
      if (intensity >= 0.8) color = "#ef4444"; // Red
      else if (intensity >= 0.6) color = "#ea580c"; // Orange-red
      else if (intensity >= 0.4) color = "#f59e0b"; // Orange
      else color = "#10b981"; // Green

      const circle = L.circle([point.lat, point.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.1 + intensity * 0.3, // 0.1-0.4 opacity
        radius: radius,
        weight: 2,
        opacity: 0.4 + intensity * 0.4, // 0.4-0.8 border opacity
      }).addTo(map);

      return circle;
    });

    // Cleanup function
    return () => {
      heatCircles.forEach((circle) => map.removeLayer(circle));
    };
  }, [map, heatData]);

  return null;
};

export default function LiveMap() {
  const navigate = useNavigate();
  const [heatData, setHeatData] = useState([]);
  const [showHeatMap, setShowHeatMap] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Enhanced junction data with traffic info
  const [junctions, setJunctions] = useState([
    {
      id: "01",
      name: "Connaught Place",
      coords: [28.6139, 77.2295],
      intensity: 0.9,
      vehicles: 45,
      waitTime: 68,
    },
    {
      id: "02",
      name: "West Delhi",
      coords: [28.7041, 77.1025],
      intensity: 0.4,
      vehicles: 22,
      waitTime: 28,
    },
    {
      id: "03",
      name: "Kashmere Gate",
      coords: [28.6672, 77.2293],
      intensity: 0.75,
      vehicles: 38,
      waitTime: 52,
    },
    {
      id: "04",
      name: "AIIMS",
      coords: [28.5665, 77.21],
      intensity: 0.85,
      vehicles: 42,
      waitTime: 61,
    },
    {
      id: "05",
      name: "Lajpat Nagar",
      coords: [28.5708, 77.243],
      intensity: 0.55,
      vehicles: 28,
      waitTime: 38,
    },
    {
      id: "06",
      name: "Saket",
      coords: [28.5245, 77.2167],
      intensity: 0.6,
      vehicles: 31,
      waitTime: 42,
    },
  ]);

  // Fetch traffic data from your Python backend
  useEffect(() => {
    const fetchTrafficData = async () => {
      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const enhancedJunctions = junctions.map((junction) => ({
          ...junction,

          intensity: Math.max(
            0.1,
            Math.min(1.0, junction.intensity + (Math.random() - 0.5) * 0.2)
          ),
          vehicles: junction.vehicles + Math.floor((Math.random() - 0.5) * 10),
          waitTime: Math.max(
            15,
            junction.waitTime + Math.floor((Math.random() - 0.5) * 20)
          ),
        }));

        setJunctions(enhancedJunctions);

        const heatPoints = enhancedJunctions.map((junction) => ({
          lat: junction.coords[0],
          lng: junction.coords[1],
          intensity: junction.intensity,
          name: junction.name,
          id: junction.id,
        }));

        setHeatData(heatPoints);
      } catch (error) {
        console.error("Error fetching traffic data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrafficData();

    // Update every 30 seconds
    const interval = setInterval(fetchTrafficData, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleMarkerClick = (junctionId) => {
    navigate(`/junction/${junctionId}`);
  };

  const getCongestionLevel = (intensity) => {
    if (intensity >= 0.8) return "Very High";
    if (intensity >= 0.6) return "High";
    if (intensity >= 0.4) return "Medium";
    return "Low";
  };

  const getCongestionColor = (intensity) => {
    if (intensity >= 0.8) return "text-traffic-critical";
    if (intensity >= 0.6) return "text-traffic-red";
    if (intensity >= 0.4) return "text-orange-600";
    return "text-traffic-green";
  };

  return (
    <div className="p-6 w-full flex flex-col gap-y-5 h-full">
      {/* Map Container */}
      <div className="flex-1 rounded shadow overflow-hidden bg-white">
        <MapContainer
          center={[28.6448, 77.216721]}
          zoom={11}
          className="h-full w-full rounded"
          style={{ minHeight: "500px" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Heat Layer */}
          {showHeatMap && <HeatLayer heatData={heatData} />}

          {/* Junction Markers */}
          {junctions.map((junction) => (
            <Marker
              key={junction.id}
              position={junction.coords}
              icon={createTrafficIcon(junction.intensity)}
              eventHandlers={{
                click: () => handleMarkerClick(junction.id),
              }}
            >
              <Popup>
                <div className="text-center min-w-[200px]">
                  <h3 className="font-semibold text-lg mb-2">
                    {junction.name}
                  </h3>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-bg-mediumGray">Status:</span>
                      <span
                        className={`font-semibold ${getCongestionColor(
                          junction.intensity
                        )}`}
                      >
                        {getCongestionLevel(junction.intensity)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-bg-mediumGray">Vehicles:</span>
                      <span className="font-semibold text-blue-600">
                        {junction.vehicles}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-bg-mediumGray">Avg Wait:</span>
                      <span className="font-semibold text-orange-600">
                        {junction.waitTime}s
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-bg-mediumGray">Traffic Level:</span>
                      <span className="font-semibold text-purple-600">
                        {Math.round(junction.intensity * 100)}%
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleMarkerClick(junction.id)}
                    className="mt-3 w-full px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm font-medium transition-colors"
                  >
                    View Junction Details
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-traffic-green to-green-600 text-white p-4 rounded-lg">
          <div className="text-sm opacity-90">Normal Traffic</div>
          <div className="text-2xl font-bold">
            {junctions.filter((j) => j.intensity < 0.4).length}
          </div>
        </div>

        <div className="bg-gradient-to-r from-traffic-yellow to-orange-600 text-white p-4 rounded-lg">
          <div className="text-sm opacity-90">Medium Traffic</div>
          <div className="text-2xl font-bold">
            {
              junctions.filter((j) => j.intensity >= 0.4 && j.intensity < 0.6)
                .length
            }
          </div>
        </div>

        <div className="bg-gradient-to-r from-traffic-red to-red-600 text-white p-4 rounded-lg">
          <div className="text-sm opacity-90">High Traffic</div>
          <div className="text-2xl font-bold">
            {
              junctions.filter((j) => j.intensity >= 0.6 && j.intensity < 0.8)
                .length
            }
          </div>
        </div>

        <div className="bg-gradient-to-r from-traffic-critical to-purple-600 text-white p-4 rounded-lg">
          <div className="text-sm opacity-90">Critical</div>
          <div className="text-2xl font-bold">
            {junctions.filter((j) => j.intensity >= 0.8).length}
          </div>
        </div>
      </div>
    </div>
  );
}
