import { Routes, Route } from "react-router-dom";
import JunctionPage from "./pages/JunctionPage";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SideMenu from "./components/SideMenu";
import Analytics from "./pages/analytics";
import AlertNotification from "./pages/Alert&Notification";

export default function App() {
  return (
    <div className="h-screen w-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden bg-bg-lightGray">
        <div className="w-64 shrink-0">
          <SideMenu />
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/junction/:id" element={<JunctionPage />} />
            <Route path="alerts" element={<AlertNotification />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
