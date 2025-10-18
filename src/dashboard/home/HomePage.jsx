import { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import { Search } from "lucide-react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import CreateListModal from "./fourcompo/CreateList";

export default function HomePage() {
  const [userName, setUserName] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const location = useLocation();

  const buttons = [
    { id: 1, label: "Create List", path: "create-list", icon: "/home/list.png", activeIcon: "/home/list.png" },
    { id: 2, label: "All List", path: "all-list", icon: "/home/alllist.png", activeIcon: "/home/alllist.png" },
    { id: 3, label: "Team", path: "team", icon: "/home/team.png", activeIcon: "/home/team.png" },
    { id: 4, label: "Report", path: "report", icon: "/home/report.png", activeIcon: "/home/report.png" },
  ];

  // Determine active tab based on current path
  const getCurrentTab = () => {
    const currentPath = location.pathname;
    if (currentPath.endsWith('/home') || currentPath.endsWith('/all-list')) return 'all-list';
    if (currentPath.includes('/create-list')) return 'create-list';
    if (currentPath.includes('/team')) return 'team';
    if (currentPath.includes('/report')) return 'report';
    return 'all-list'; // default
  };
 
  const activeTab = getCurrentTab();

  useEffect(() => {
  const fetchUser = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      console.error("Error fetching auth user:", userError.message);
      return;
    }

    if (!user) return;

    // Fetch profile data from your 'profiles' table using user.id
    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("username, email")
      .eq("user_id", user.id)
      .single();

    if (profileError) {
      console.error("Error fetching profile:", profileError.message);
      // fallback: display auth email if profile missing
      setUserName(user.email);
      return;
    }

    // Prefer username if available, else email
    setUserName(profileData.username || profileData.email);
  };

  fetchUser();
}, []);

  const handleCreateListClick = (e) => {
    e.preventDefault();
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  const handleListCreated = () => {
    setShowCreateModal(false);
    // You can add additional logic here like refreshing data
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center gap-5 -mt-7 ml-4">
        <div className="flex items-center gap-1 flex-1">
          <p className="text-sm md:text-[28px] font-semibold text-[#1A1F2C]">Hi ! {userName},</p>
          <p className="font-light text-sm md:text-[20px] text-customPurple mt-2">
            how do we help you today ?
          </p>

          <div className="relative flex items-center mt-7 ml-10 mb-5 max-w-[306px]">
          <Search
            strokeWidth={2}
            className="absolute left-3 text-purple-400 cursor-pointer h-[15px] w-[15px]"
            onClick={() => console.log("Search clicked")}
          />
          <input
            type="text"
            className="w-[306px] h-[32px] pl-10 pr-3 text-sm font-normal rounded-full 
                       text-gray-800 border-none shadow-sm bg-white
                       focus:outline-none focus:ring-1 focus:ring-gray-200"
          />
          </div>
        </div>

        <div className="flex-shrink-0">
          <img src="/list/bell.png" className="h-[40px] w-auto" />
        </div>
      </div>

      <div className="flex flex-row gap-3 mx-4">
        {buttons.map((btn) => (
          btn.path === 'create-list' ? (
            <button
              key={btn.id}
              onClick={handleCreateListClick}
              className={`flex justify-center items-center rounded-full gap-2 border border-gray-300 w-[128px] h-[32px] text-[13px] font-medium cursor-pointer transition-colors ${
                activeTab === btn.path 
                  ? 'bg-gray-400 text-white border-customPurple' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <img
                src={activeTab === btn.path ? btn.activeIcon : btn.icon}
                alt={btn.label}
                className="w-[17px] h-auto"
              />
              <p>{btn.label}</p>
            </button>
          ) : (
            <NavLink
              key={btn.id}
              to={btn.path}
              className={`flex justify-center items-center rounded-full gap-2 border border-gray-300 w-[128px] h-[32px] text-[13px] font-medium cursor-pointer transition-colors ${
                activeTab === btn.path 
                  ? 'text-black' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <img
                src={activeTab === btn.path ? btn.activeIcon : btn.icon}
                alt={btn.label}
                className="w-[17px] h-auto"
              />
              <p>{btn.label}</p>
            </NavLink>
          )
        ))}
      </div>

      {/* Create List Modal */}
      {showCreateModal && (
        <CreateListModal 
          onClose={handleCloseModal}
          onListCreated={handleListCreated}
        />
      )}

      {/* Component display via React Router */}
      <div className="mt-4 w-full">
        <Outlet />
      </div>
    </div>
  );
}