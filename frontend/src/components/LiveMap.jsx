import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function LiveMap() {
  const navigate = useNavigate();

  const junctions = [
    { id: "01", name: "Connaught Place", coords: [28.6139, 77.2295] },
    { id: "02", name: "West Delhi", coords: [28.7041, 77.1025] },
    { id: "03", name: "Kashmere Gate", coords: [28.6672, 77.2293] },
    { id: "04", name: "AIIMS", coords: [28.5665, 77.21] },
    { id: "05", name: "Lajpat Nagar", coords: [28.5708, 77.243] },
    { id: "06", name: "Saket", coords: [28.5245, 77.2167] },
  ];

  const handleMarkerClick = (junctionId) => {
    navigate(`/junction/${junctionId}`);
  };

  return (
    <div className="pt-3.5 w-full flex flex-col gap-y-5 h-full">
      <MapContainer
        center={[28.6448, 77.216721]}
        zoom={11}
        // style={{ height: "550px", width: "100%" }}
        className="rounded shadow h-[500px] max-h-[45vh] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {junctions.map((junction) => (
          <Marker
            key={junction.id}
            position={junction.coords}
            icon={redIcon}
            eventHandlers={{
              click: () => handleMarkerClick(junction.id),
            }}
          >
            <Popup>
              <div className="text-center">
                <h3 className="font-semibold">{junction.name}</h3>
                <button
                  onClick={() => handleMarkerClick(junction.id)}
                  className="mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                >
                  View Junction
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
