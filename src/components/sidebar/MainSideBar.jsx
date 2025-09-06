import { Menu } from "lucide-react";
import React, { useEffect, useState } from "react";
import HomePage from "../../dashboard/home/HomePage";
import Bullets from "../../dashboard/home/Bullets";
import Note from "../../dashboard/home/Note";
import Teams from "../../dashboard/home/Teams";
import OpenTeamDetail from "../../dashboard/home/teams/OpenTeamDetail";
import { supabase } from "@/supabase/SupaBaseClient";
import { useNavigate } from "react-router-dom";

const MainSideBar = () => {
  const [userName, setUserName] = useState("");
  const [activePage, setActivePage] = useState("home");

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

  const menuItems = [
    {
      id: "home",
      defaultIcon: "/sidebar/home.png",
      activeIcon: "/sidebar/activehome.png",
    },
    {
      id: "bullets",
      defaultIcon: "/sidebar/bullets.png",
      activeIcon: "/sidebar/activebullets.png",
    },
    {
      id: "teams",
      defaultIcon: "/sidebar/teams.png",
      activeIcon: "/sidebar/activeteams.png",
    },
    {
      id: "notes",
      defaultIcon: "/sidebar/note.png",
      activeIcon: "/sidebar/note.png",
    },
  ];

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage />;
      case "bullets":
        return <Bullets setActivePage={setActivePage} />;
      case "teams":
        return <Teams setActivePage={setActivePage} />;
      case "notes":
        return <Note />;
      case "profile":
        return <ProfilePage />;

      default:
        return <HomePage />;
    }
  };

 // handle logout
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Logout failed:', error.message);
    } else {
      navigate('/'); // 👈 redirect back to login or home page
    }
  };

  return (
    <div className="">
      <div className="drawer lg:drawer-open min-h-screen ">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        {/* MAIN CONTENT AREA */}
        <div className="drawer-content flex flex-col  p-6 w-full">
          {/* Mobile toggle */}
          <label
            htmlFor="my-drawer-2"
            className="bg-customPurple rounded-md p-2 absolute  mt-7 cursor-pointer max-w-[50px] text-center justify-center flex z-20 text-white drawer-button lg:hidden"
          >
            <Menu />
          </label>

          {/* Render the active page here */}
          <div className="flex-1">{renderPage()}</div>
        </div>

        {/* SIDEBAR */}
    <div className="drawer-side z-30 border-r-2">
  <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
  
  {/* Sidebar wrapper as flex column */}
  <div className="flex flex-col justify-between items-center w-80 max-w-[71px] min-h-full bg-white">
    
    {/* Top section: Logo + Menu */}
    <div className="flex flex-col items-center">
      <img
        src="/logos/logo.png"
        onClick={() => setActivePage("home")}
        className="h-[70px] w-auto cursor-pointer"
        /> 

      <div className="flex flex-col justify-center items-center gap-7 mt-10">
        {menuItems.map((item) => (
          <img
            key={item.id}
            src={activePage === item.id ? item.activeIcon : item.defaultIcon}
            onClick={() => setActivePage(item.id)}
            className="h-[30px] w-auto cursor-pointer"
            />
          ))}
      </div>

      {/* ✅ Logout Button */} 
      <button
        onClick={handleLogout}
        className="w-12 h-12 flex items-center justify-center 
             rounded-full
             "
           >
              <img src="./public/sidebar/logout.png" className="w-6 h-6 ms-2 mt-8 flex items-center justify-center 
               rounded-full bg-gray-200 
               hover:bg-red-300 transition" alt="" />
        </button>

    </div>

    {/* Bottom section: Profile */}
    <div className="flex flex-col items-center gap-2 mb-6">
      <img src="/sidebar/profile.png" className="h-[30px] w-auto" />
      <p className="text-[12px]">{userName || "...."}</p>
    </div>
  </div>
</div>

      </div>
    </div>
  );
};

export default MainSideBar;
