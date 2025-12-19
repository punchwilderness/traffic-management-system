import Amo_Cop_Alert from "../components/Amo_Cop_Alert";
import LiveMap from "../components/LiveMap";
import HeatMap from "../components/HeatMap";

function Dashboard() {
  return (
    <div className="flex flex-row flex-wrap gap-3 bg-bg-lightGray min-h-screen p-4">
      <div className="flex-1/2">
        <LiveMap />
      </div>
      <div className="flex-1">
        <Amo_Cop_Alert />
      </div>
      <div className="w-full">
        <HeatMap />
      </div>
    </div>
  );
}

export default Dashboard;
