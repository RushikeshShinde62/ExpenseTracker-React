import React, { useState } from "react";
import ViewAllList from "./userdetail/ViewAllList";
import RecentList from "./userdetail/RecentList";
import ActiveList from "./userdetail/ActiveList";
import CloseList from "./userdetail/CloseList";

const TeamsPageTables = ({ userId }) => {
  const [active, setActive] = useState("View All List");

  const buttons = [
    { id: 1, label: "View All List" },
    { id: 2, label: "Recent List" },
    { id: 3, label: "Active List" },
    { id: 4, label: "Closed List" },
  ];

  const renderComponent = () => {
    switch (active) {
      case "View All List":
        return <ViewAllList userId={userId} />;
      case "Recent List":
        return <RecentList userId={userId} />;
      case "Active List":
        return <ActiveList userId={userId} />;
      case "Closed List":
        return <CloseList userId={userId} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="flex flex-row gap-5 mx-4 mt-5">
        {buttons.map((btn) => (
          <div
            key={btn.id}
            className={`flex justify-center items-center rounded-full gap-2 border border-gray-300 w-[100px] h-[25px] text-[13px] font-medium cursor-pointer ${
              active === btn.label ? "bg-[#4b5563] text-white" : ""
            }`}
            onClick={() => setActive(btn.label)}
          >
            <p className="text-[11px] font-semibold">{btn.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4">{renderComponent()}</div>
    </div>
  );
};

export default TeamsPageTables;
