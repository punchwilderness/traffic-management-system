import { Ambulance, Siren, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const alerts = [
  {
    id: 1,
    type: "Ambulance",
    place: "Connaught Place, Delhi",
    coordinates: { lat: 28.6315, lng: 77.2167 },
    timestamp: "2025-09-17T14:32:00Z",
    severity: "High",
    status: "Active",
    reportedBy: "Citizen via Mobile App",
    description:
      "Accident involving a two-wheeler and car. One person unconscious.",
    contact: "+91-9810012345",
    responseUnit: "Ambulance A-21",
    expectedETA: "2025-09-17T14:45:00Z",
    media: ["https://dummyimage.com/300x100/ff0000/ffffff&text=Accident"],
  },
  {
    id: 2,
    type: "Police",
    place: "Karol Bagh, Delhi",
    coordinates: { lat: 28.6512, lng: 77.1909 },
    timestamp: "2025-09-17T15:10:00Z",
    severity: "Medium",
    status: "Acknowledged",
    reportedBy: "Local Shopkeeper",
    description:
      "Snatching reported near the market area. Suspect fled on motorbike.",
    contact: "+91-9876543210",
    responseUnit: "PCR Van P-12",
    expectedETA: "2025-09-17T15:25:00Z",
    media: ["https://dummyimage.com/300x100/0000ff/ffffff&text=Police+Alert"],
  },
  {
    id: 3,
    type: "Ambulance",
    place: "AIIMS Hospital, Delhi",
    coordinates: { lat: 28.5672, lng: 77.21 },
    timestamp: "2025-09-17T15:45:00Z",
    severity: "Critical",
    status: "Resolved",
    reportedBy: "Hospital Staff",
    description: "Emergency patient transfer required to trauma center.",
    contact: "+91-8800123456",
    responseUnit: "Ambulance A-09",
    expectedETA: "2025-09-17T15:50:00Z",
    media: ["https://dummyimage.com/300x100/ff9900/ffffff&text=Ambulance"],
  },
  {
    id: 4,
    type: "Police",
    place: "India Gate, Delhi",
    coordinates: { lat: 28.6129, lng: 77.2295 },
    timestamp: "2025-09-17T16:05:00Z",
    severity: "Low",
    status: "Pending",
    reportedBy: "Tourist",
    description: "Lost child reported near India Gate lawns.",
    contact: "+91-9812233445",
    responseUnit: "Police Unit P-34",
    expectedETA: "2025-09-17T16:20:00Z",
    media: ["https://dummyimage.com/300x100/008000/ffffff&text=Missing+Child"],
  },
  {
    id: 5,
    type: "Ambulance",
    place: "Dwarka Sector 21, Delhi",
    coordinates: { lat: 28.5562, lng: 77.086 },
    timestamp: "2025-09-17T16:30:00Z",
    severity: "Medium",
    status: "Active",
    reportedBy: "Metro Station Authority",
    description:
      "Passenger fainted on metro platform. Needs immediate attention.",
    contact: "+91-9998877665",
    responseUnit: "Ambulance A-45",
    expectedETA: "2025-09-17T16:40:00Z",
    media: [
      "https://dummyimage.com/300x100/ff66cc/ffffff&text=Medical+Emergency",
    ],
  },
  {
    id: 6,
    type: "Police",
    place: "Rajouri Garden, Delhi",
    coordinates: { lat: 28.6426, lng: 77.1209 },
    timestamp: "2025-09-17T17:00:00Z",
    severity: "Medium",
    status: "Active",
    reportedBy: "Resident",
    description: "Chain snatching reported near metro station.",
    contact: "+91-9123456780",
    responseUnit: "PCR Van P-07",
    expectedETA: "2025-09-17T17:15:00Z",
    media: [
      "https://dummyimage.com/300x100/3333ff/ffffff&text=Chain+Snatching",
    ],
  },
  {
    id: 7,
    type: "Ambulance",
    place: "Saket, Delhi",
    coordinates: { lat: 28.5286, lng: 77.2193 },
    timestamp: "2025-09-17T17:20:00Z",
    severity: "High",
    status: "Active",
    reportedBy: "Mall Security",
    description: "Elderly person collapsed inside mall premises.",
    contact: "+91-9011223344",
    responseUnit: "Ambulance A-33",
    expectedETA: "2025-09-17T17:35:00Z",
    media: [
      "https://dummyimage.com/300x100/ff3300/ffffff&text=Medical+Emergency",
    ],
  },
  {
    id: 8,
    type: "Police",
    place: "Lajpat Nagar, Delhi",
    coordinates: { lat: 28.5677, lng: 77.2433 },
    timestamp: "2025-09-17T17:45:00Z",
    severity: "High",
    status: "Acknowledged",
    reportedBy: "Shopkeeper",
    description: "Robbery attempt at jewelry shop foiled.",
    contact: "+91-9900887766",
    responseUnit: "Police Unit P-21",
    expectedETA: "2025-09-17T18:00:00Z",
    media: ["https://dummyimage.com/300x100/ffcc00/000000&text=Robbery+Alert"],
  },
  {
    id: 9,
    type: "Ambulance",
    place: "Vasant Kunj, Delhi",
    coordinates: { lat: 28.5205, lng: 77.1557 },
    timestamp: "2025-09-17T18:15:00Z",
    severity: "Critical",
    status: "Active",
    reportedBy: "Citizen via Emergency Call",
    description: "Severe accident on flyover involving multiple vehicles.",
    contact: "+91-9811122233",
    responseUnit: "Ambulance A-72",
    expectedETA: "2025-09-17T18:30:00Z",
    media: [
      "https://dummyimage.com/300x100/cc0000/ffffff&text=Severe+Accident",
    ],
  },
  {
    id: 10,
    type: "Police",
    place: "Chandni Chowk, Delhi",
    coordinates: { lat: 28.6562, lng: 77.2301 },
    timestamp: "2025-09-17T18:40:00Z",
    severity: "Medium",
    status: "Pending",
    reportedBy: "Vendor",
    description: "Pickpocketing incident in crowded market.",
    contact: "+91-9877001122",
    responseUnit: "PCR Van P-19",
    expectedETA: "2025-09-17T18:55:00Z",
    media: ["https://dummyimage.com/300x100/0066cc/ffffff&text=Pickpocketing"],
  },
  {
    id: 11,
    type: "Ambulance",
    place: "Janakpuri, Delhi",
    coordinates: { lat: 28.6215, lng: 77.0917 },
    timestamp: "2025-09-17T19:05:00Z",
    severity: "Low",
    status: "Active",
    reportedBy: "Resident",
    description: "Minor injury case reported at local park.",
    contact: "+91-9988776655",
    responseUnit: "Ambulance A-19",
    expectedETA: "2025-09-17T19:20:00Z",
    media: ["https://dummyimage.com/300x100/66ccff/000000&text=Minor+Injury"],
  },
  {
    id: 12,
    type: "Police",
    place: "Sarojini Nagar, Delhi",
    coordinates: { lat: 28.5756, lng: 77.1991 },
    timestamp: "2025-09-17T19:25:00Z",
    severity: "Low",
    status: "Resolved",
    reportedBy: "Market Association",
    description: "Lost wallet reported, returned by police patrol.",
    contact: "+91-9776655443",
    responseUnit: "Police Unit P-09",
    expectedETA: "2025-09-17T19:40:00Z",
    media: ["https://dummyimage.com/300x100/009900/ffffff&text=Lost+Wallet"],
  },
  {
    id: 13,
    type: "Ambulance",
    place: "Hauz Khas, Delhi",
    coordinates: { lat: 28.5494, lng: 77.201 },
    timestamp: "2025-09-17T19:50:00Z",
    severity: "Medium",
    status: "Active",
    reportedBy: "Passerby",
    description: "Cyclist hit by car near crossing.",
    contact: "+91-9123004455",
    responseUnit: "Ambulance A-28",
    expectedETA: "2025-09-17T20:05:00Z",
    media: ["https://dummyimage.com/300x100/ff6600/ffffff&text=Cyclist+Injury"],
  },
  {
    id: 14,
    type: "Police",
    place: "Dwarka Mor, Delhi",
    coordinates: { lat: 28.6217, lng: 77.0301 },
    timestamp: "2025-09-17T20:15:00Z",
    severity: "High",
    status: "Active",
    reportedBy: "Metro Staff",
    description: "Unattended bag found at metro station.",
    contact: "+91-9344556677",
    responseUnit: "Police Bomb Squad",
    expectedETA: "2025-09-17T20:30:00Z",
    media: ["https://dummyimage.com/300x100/000000/ff0000&text=Suspicious+Bag"],
  },
  {
    id: 15,
    type: "Ambulance",
    place: "Noida Sector 18",
    coordinates: { lat: 28.57, lng: 77.324 },
    timestamp: "2025-09-17T20:40:00Z",
    severity: "Critical",
    status: "Acknowledged",
    reportedBy: "Traffic Police",
    description: "Severe pile-up on expressway, multiple casualties.",
    contact: "+91-9555667788",
    responseUnit: "Ambulance A-88",
    expectedETA: "2025-09-17T21:00:00Z",
    media: [
      "https://dummyimage.com/300x100/cc3300/ffffff&text=Expressway+Crash",
    ],
  },
];

function AlertNotification() {
  const [activeId, setActiveId] = useState(null);
  const containerRef = useRef(null);

  function toggleArrow(Id) {
    setActiveId(activeId === Id ? null : Id);
  }

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setActiveId(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });

  return (
    <div ref={containerRef}>
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="mb-2 rounded-lg bg-white shadow-lg hover:bg-gray-50 transition cursor-pointer bg-gradient-to-r from-bg-mediumGray to-bg-lightGray"
        >
          {/* Header Row */}
          <div
            onClick={() => toggleArrow(alert.id)}
            className="flex items-center justify-between p-2"
          >
            <div className="flex items-center gap-3">
              <div className="text-traffic-red">
                {alert.type === "Ambulance" ? (
                  <Ambulance size={24} />
                ) : (
                  <Siren size={24} />
                )}
              </div>
              <div>
                <div className="font-semibold text-white">{alert.place}</div>
                <div className="text-xs text-white">
                  {new Date(alert.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
            <div
              className={`transition-transform text-white ${
                activeId === alert.id ? "rotate-180" : "rotate-0"
              }`}
            >
              <ChevronDown size={24} color="#000000" />
            </div>
          </div>

          {activeId === alert.id && (
            <div className="flex justify-between px-4 pb-3 text-sm text-white border-t">
              <div>
                <p>
                  <strong>Severity:</strong> {alert.severity}
                </p>
                <p>
                  <strong>Status:</strong> {alert.status}
                </p>
                <p>
                  <strong>Reported By:</strong> {alert.reportedBy}
                </p>
                <p>
                  <strong>Description:</strong> {alert.description}
                </p>
                <p>
                  <strong>Contact:</strong> {alert.contact}
                </p>
                <p>
                  <strong>Response Unit:</strong> {alert.responseUnit}
                </p>
                <p>
                  <strong>ETA:</strong>{" "}
                  {new Date(alert.expectedETA).toLocaleString()}
                </p>
              </div>
              <img
                src={alert.media[0]}
                alt="Alert"
                className="mt-2 rounded-lg shadow-md"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default AlertNotification;
