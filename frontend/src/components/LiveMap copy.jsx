/* eslint-disable no-unused-vars */
import React, { memo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import SideMenu from "./SideMenu";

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

// Custom red marker icon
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

const TrafficFlowChart = memo(({ data }) => (
  <ResponsiveContainer width="100%" height={250}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="time" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="vehicles"
        stroke="#3b82f6"
        dot={false}
        isAnimationActive={false}
      />
    </LineChart>
  </ResponsiveContainer>
));

const IntersectionWaitTimeChart = memo(({ data }) => (
  <ResponsiveContainer width="100%" height={250}>
    <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="waitTime" fill="#3b82f6" />
    </BarChart>
  </ResponsiveContainer>
));

const trafficFlowData = [
  { time: "06:00", vehicles: 120 },
  { time: "07:00", vehicles: 340 },
  { time: "08:00", vehicles: 780 },
  { time: "09:00", vehicles: 1100 },
  { time: "10:00", vehicles: 850 },
  { time: "11:00", vehicles: 600 },
  { time: "12:00", vehicles: 500 },
  { time: "13:00", vehicles: 480 },
  { time: "14:00", vehicles: 620 },
  { time: "15:00", vehicles: 750 },
  { time: "16:00", vehicles: 980 },
  { time: "17:00", vehicles: 1300 },
  { time: "18:00", vehicles: 1500 },
  { time: "19:00", vehicles: 1200 },
  { time: "20:00", vehicles: 800 },
];

const junctionWaitTimes = [
  { name: "AIIMS Crossing", waitTime: 65 },
  { name: "Rajiv Chowk", waitTime: 120 },
  { name: "Dhaula Kuan", waitTime: 80 },
  { name: "India Gate", waitTime: 45 },
  { name: "Kashmere Gate", waitTime: 95 },
  { name: "Karol Bagh", waitTime: 70 },
];

export default function LiveMap() {
  const navigate = useNavigate();
  const [trafficData, setTrafficData] = useState(trafficFlowData);
  const [waitTimes, setWaitTimes] = useState(junctionWaitTimes);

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
    <div className="flex gap-x-5 overflow-y-hidden h-dvh">
      <SideMenu />
      <div className="p-6 w-full flex flex-col gap-y-5">
        <h1 className="text-2xl font-bold mb-4">Delhi Traffic Map</h1>
        <MapContainer
          center={[28.6448, 77.216721]} // [lat, lng] format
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
        <div className="w-full h-full flex">
          <TrafficFlowChart data={trafficData} />
          <IntersectionWaitTimeChart data={waitTimes} />
          {/* More charts */}
        </div>
      </div>
    </div>
  );
}
