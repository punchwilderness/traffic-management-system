import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate(`/`);
  };
  return (
    <nav className="bg-bg-darkGray text-white p-4 shadow-md cursor-pointer">
      <div className="text-xl font-bold" onClick={handleLogoClick}>
        Traffic Intello
      </div>
    </nav>
  );
}
