import { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import { Search } from "lucide-react";
import RecentActivity from "./recent/RecentActivity";
import PendingRefur from "./recent/PendingRefur";
import AllList from "./fourcompo/AllList";
import CreateList from "./fourcompo/CreateList";
import TeamsForDashBoard from "./fourcompo/TeamsForDashBoard";
import Report from "./fourcompo/Report";

export default function HomePage() {
  const [userName, setUserName] = useState("");
  const [active, setActive] = useState("All List");

  const buttons = [
    { id: 1, label: "Create List", icon: "/home/list.png", activeIcon: "/home/list.png" },
    { id: 2, label: "All List", icon: "/home/alllist.png", activeIcon: "/home/alllist.png" },
    { id: 3, label: "Team", icon: "/home/team.png", activeIcon: "/home/team.png" },
    { id: 4, label: "Report", icon: "/home/report.png", activeIcon: "/home/report.png" },
  ];

  const renderComponent = () => {
    switch (active) {
      case "Create List":
        return <CreateList />;  
      case "All List":
        return <AllList />;     
      case "Team":
        return <TeamsForDashBoard />;
      case "Report":
        return <Report />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        console.error("Error fetching user:", error.message);
        return;
      }
      if (data.user) {
        const fullName = data.user.user_metadata?.name || data.user.email;
        const firstName = fullName.split(" ")[0];
        setUserName(firstName);
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="">
      <div className="flex justify-between items-center gap-5 -mt-7 ml-4">
        <div className="flex items-center gap-1">
          <p className="text-sm md:text-[28px] font-semibold">Hi ! {userName},</p>
          <p className="font-normal text-sm md:text-[20px] text-customPurple mt-2">
            how do we help you today ?
          </p>

          <div className="relative flex items-center mt-7 ml-10 mb-5 max-w-[306px]">
            <Search
              strokeWidth={2}
              className="absolute left-3 text-gray-400 cursor-pointer h-[15px] w-[15px]"
              onClick={() => console.log("Search clicked")}
            />
            <input
              type="text"
              className="w-[306px] h-[32px] pl-10 pr-3 text-sm font-normal rounded-full text-gray-800 border border-gray-300 placeholder-[#333333CC] focus:outline-none focus:border-gray-400"
            />
          </div>
        </div>

        <div>
          <img src="/list/bell.png" className="h-[40px] w-auto" />
        </div>
      </div>

      <div className="flex flex-row gap-3 mx-4">
        {buttons.map((btn) => (
          <div
            key={btn.id}
            className={`flex justify-center items-center rounded-full gap-2 border border-gray-300 w-[128px] h-[32px] text-[13px] font-medium cursor-pointer`}
            onClick={() => setActive(btn.label)}
          >
            <img
              src={active === btn.label ? btn.activeIcon : btn.icon}
              alt={btn.label}
              className="w-[17px] h-auto"
            />
            <p>{btn.label}</p>
          </div>
        ))}
      </div>

      {/* component display */}
      <div className="mt-4">{renderComponent()}</div>
    </div>
  );
}
