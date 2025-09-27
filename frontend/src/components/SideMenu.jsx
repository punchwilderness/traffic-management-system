/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function SideMenu() {
  const [active, setActive] = useState("Dashboard");
  const navigate = useNavigate();
  const location = useLocation();

  // Map menu items to their corresponding paths
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Analytics Panels", path: "/analytics" },
    { name: "Alert & Notifications", path: "/alerts" },
    { name: "Settings", path: "/settings" },
    { name: "Help", path: "/help" },
  ];

  // Update active menu item based on current URL
  useEffect(() => {
    const currentPath = location.pathname;

    // Special case for dashboard which can be at root path
    const normalizedPath = currentPath === "/dashboard" ? "/" : currentPath;
    // Find the menu item that matches the current path
    const activeItem = menuItems.find(
      (item) =>
        normalizedPath === item.path ||
        normalizedPath.startsWith(item.path + "/")
    );

    if (activeItem) {
      setActive(activeItem.name);
    }
  }, [location.pathname]);

  const handleMenuItemClick = (item) => {
    setActive(item.name);
    navigate(item.path);
  };

  return (
    <div className="bg-bg-darkGray w-full pt-3 h-full">
      <ul className="flex flex-col gap-y-5 text-secondary flex-between">
        {menuItems.map((item) => (
          <li
            key={item.name}
            onClick={() => handleMenuItemClick(item)}
            className={`cursor-pointer px-3 py-2 rounded-lg transition-colors duration-200 
              ${
                active === item.name
                  ? "bg-secondary text-white font-semibold"
                  : "hover:bg-bg-mediumGray hover:text-tertiary"
              }`}
          >
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SideMenu;
