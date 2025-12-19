import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function AnalyticsPanel() {
  const [timeRange, setTimeRange] = useState("today");
  const [selectedJunction, setSelectedJunction] = useState("all");

  // Mock data
  const junctions = [
    { id: "01", name: "Connaught Place" },
    { id: "02", name: "West Delhi" },
    { id: "03", name: "Kashmere Gate" },
    { id: "04", name: "AIIMS" },
    { id: "05", name: "Lajpat Nagar" },
    { id: "06", name: "Saket" },
  ];

  const trafficData = {
    today: {
      totalVehicles: 12482,
      avgSpeed: 38,
      congestionLevel: "Moderate",
      peakHour: "8:00 AM - 9:00 AM",
      junctions: [
        {
          id: "01",
          name: "Connaught Place",
          efficiency: 92,
          vehicles: 2841,
          avgWait: 45,
        },
        {
          id: "02",
          name: "West Delhi",
          efficiency: 87,
          vehicles: 3124,
          avgWait: 68,
        },
        {
          id: "03",
          name: "Kashmere Gate",
          efficiency: 95,
          vehicles: 2457,
          avgWait: 32,
        },
        {
          id: "04",
          name: "AIIMS",
          efficiency: 78,
          vehicles: 4060,
          avgWait: 92,
        },
        {
          id: "05",
          name: "Lajpat Nagar",
          efficiency: 85,
          vehicles: 1987,
          avgWait: 57,
        },
        {
          id: "06",
          name: "Saket",
          efficiency: 91,
          vehicles: 2013,
          avgWait: 41,
        },
      ],
      hourlyData: [
        { hour: "6 AM", vehicles: 720, congestion: 25 },
        { hour: "7 AM", vehicles: 1450, congestion: 45 },
        { hour: "8 AM", vehicles: 2180, congestion: 78 },
        { hour: "9 AM", vehicles: 1950, congestion: 65 },
        { hour: "10 AM", vehicles: 1620, congestion: 52 },
        { hour: "11 AM", vehicles: 1480, congestion: 48 },
        { hour: "12 PM", vehicles: 1350, congestion: 42 },
        { hour: "1 PM", vehicles: 1280, congestion: 38 },
        { hour: "2 PM", vehicles: 1420, congestion: 45 },
        { hour: "3 PM", vehicles: 1680, congestion: 55 },
        { hour: "4 PM", vehicles: 1950, congestion: 68 },
        { hour: "5 PM", vehicles: 2230, congestion: 82 },
        { hour: "6 PM", vehicles: 1980, congestion: 72 },
        { hour: "7 PM", vehicles: 1720, congestion: 58 },
        { hour: "8 PM", vehicles: 1350, congestion: 45 },
      ],
      vehicleTypes: [
        { name: "Cars", value: 65 },
        { name: "Bikes", value: 20 },
        { name: "Buses", value: 8 },
        { name: "Trucks", value: 5 },
        { name: "Others", value: 2 },
      ],
    },
    week: {
      totalVehicles: 82357,
      avgSpeed: 42,
      congestionLevel: "Low",
      peakHour: "8:00 AM - 9:00 AM",
      junctions: [],
      hourlyData: [],
      vehicleTypes: [],
    },
    month: {
      totalVehicles: 352148,
      avgSpeed: 40,
      congestionLevel: "Moderate",
      peakHour: "8:00 AM - 9:00 AM",
      junctions: [],
      hourlyData: [],
      vehicleTypes: [],
    },
  };

  // Filter data based on selected junction
  const filteredJunctions =
    selectedJunction === "all"
      ? trafficData[timeRange].junctions
      : trafficData[timeRange].junctions.filter(
          (j) => j.id === selectedJunction
        );

  // Chart options and data
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Hourly Traffic Volume",
      },
    },
  };

  const lineData = {
    labels: trafficData[timeRange].hourlyData.map((data) => data.hour),
    datasets: [
      {
        label: "Vehicles",
        data: trafficData[timeRange].hourlyData.map((data) => data.vehicles),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.5)",
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Congestion Levels Throughout the Day",
      },
    },
  };

  const barData = {
    labels: trafficData[timeRange].hourlyData.map((data) => data.hour),
    datasets: [
      {
        label: "Congestion Level (%)",
        data: trafficData[timeRange].hourlyData.map((data) => data.congestion),
        backgroundColor: "#06b6d4",
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Vehicle Type Distribution",
      },
    },
  };

  const doughnutData = {
    labels: trafficData[timeRange].vehicleTypes.map((item) => item.name),
    datasets: [
      {
        label: "Distribution (%)",
        data: trafficData[timeRange].vehicleTypes.map((item) => item.value),
        backgroundColor: [
          "#3b82f6",
          "#10b981",
          "#f59e0b",
          "rgba(255, 128, 66, 0.8)",
          "#6366f1",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Traffic Analytics Dashboard
        </h1>
        <div className="flex gap-4">
          <select
            value={selectedJunction}
            onChange={(e) => setSelectedJunction(e.target.value)}
            className="px-4 py-2 border rounded-lg bg-white"
          >
            <option value="all">All Junctions</option>
            {junctions.map((junction) => (
              <option key={junction.id} value={junction.id}>
                {junction.name}
              </option>
            ))}
          </select>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border rounded-lg bg-white"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow border-bg-mediumGray">
          <h3 className="text-bg-mediumGray text-sm">Total Vehicles</h3>
          <p className="text-2xl font-bold text-Primary">
            {trafficData[timeRange].totalVehicles.toLocaleString()}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-bg-mediumGray">
          <h3 className="text-bg-mediumGray text-sm">Avg Speed</h3>
          <p className="text-2xl font-bold text-Primary">
            {trafficData[timeRange].avgSpeed} km/h
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-bg-mediumGray">
          <h3 className="text-bg-mediumGray text-sm">Congestion Level</h3>
          <p className="text-2xl font-bold text-Primary">
            {trafficData[timeRange].congestionLevel}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-bg-mediumGray">
          <h3 className="text-bg-mediumGray text-sm">Peak Hour</h3>
          <p className="text-2xl font-bold text-Primary">
            {trafficData[timeRange].peakHour}
          </p>
        </div>
      </div>

      {/* Junction Performance */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Junction Performance</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left">Junction</th>
                <th className="px-4 py-2 text-left">Efficiency</th>
                <th className="px-4 py-2 text-left">Vehicles</th>
                <th className="px-4 py-2 text-left">Avg Wait Time</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredJunctions.map((junction) => (
                <tr key={junction.id}>
                  <td className="px-4 py-2 font-medium">{junction.name}</td>
                  <td className="px-4 py-2">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-blue-600 h-2.5 rounded-full"
                        style={{ width: `${junction.efficiency}%` }}
                      ></div>
                    </div>
                    <span className="text-sm">{junction.efficiency}%</span>
                  </td>
                  <td className="px-4 py-2">
                    {junction.vehicles.toLocaleString()}
                  </td>
                  <td className="px-4 py-2">{junction.avgWait} seconds</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        junction.efficiency > 90
                          ? "bg-traffic-green/20 text-traffic-green"
                          : junction.efficiency > 80
                          ? "bg-traffic-yellow/20 text-traffic-yellow"
                          : "bg-traffic-red/20 text-traffic-red"
                      }`}
                    >
                      {junction.efficiency > 90
                        ? "Excellent"
                        : junction.efficiency > 80
                        ? "Good"
                        : "Needs Attention"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Traffic Volume Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Hourly Traffic Volume</h2>
          <div className="h-72">
            <Line options={lineOptions} data={lineData} />
          </div>
        </div>

        {/* Vehicle Type Distribution */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">
            Vehicle Type Distribution
          </h2>
          <div className="h-72">
            <Doughnut options={doughnutOptions} data={doughnutData} />
          </div>
        </div>
      </div>

      {/* Congestion Level Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">
          Congestion Levels Throughout the Day
        </h2>
        <div className="h-72">
          <Bar options={barOptions} data={barData} />
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPanel;
