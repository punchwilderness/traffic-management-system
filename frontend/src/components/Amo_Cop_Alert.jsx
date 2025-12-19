import { Ambulance, Siren } from "lucide-react";

const alerts = [
  {
    id: 1,
    type: "Ambulance",
    place: "Connaught Place, Delhi",
    coordinates: { lat: 28.6315, lng: 77.2167 },
    timestamp: "2025-09-17T14:32:00Z",
  },
  {
    id: 2,
    type: "Police",
    place: "Karol Bagh, Delhi",
    coordinates: { lat: 28.6512, lng: 77.1909 },
    timestamp: "2025-09-17T15:10:00Z",
  },
  {
    id: 3,
    type: "Ambulance",
    place: "AIIMS Hospital, Delhi",
    coordinates: { lat: 28.5672, lng: 77.21 },
    timestamp: "2025-09-17T15:45:00Z",
  },
  {
    id: 4,
    type: "Police",
    place: "India Gate, Delhi",
    coordinates: { lat: 28.6129, lng: 77.2295 },
    timestamp: "2025-09-17T16:05:00Z",
  },
  {
    id: 5,
    type: "Ambulance",
    place: "Dwarka Sector 21, Delhi",
    coordinates: { lat: 28.5562, lng: 77.086 },
    timestamp: "2025-09-17T16:30:00Z",
  },
];

function Amo_Cop_Alert() {
  return (
    <div className="mt-3.5 bg-bg-mediumGray/10 p-3 rounded-xl shadow-md border border-traffic-yellow">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="flex items-center gap-3 p-2 mb-2 rounded-lg shadow-sm"
        >
          <div className="text-traffic-red">
            {alert.type === "Ambulance" ? (
              <Ambulance size={24} />
            ) : (
              <Siren size={24} />
            )}
          </div>
          <div>
            <div className="font-semibold text-bg-darkGray">{alert.place}</div>
            <div className="text-xs text-bg-mediumGray">
              {new Date(alert.timestamp).toLocaleString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Amo_Cop_Alert;
