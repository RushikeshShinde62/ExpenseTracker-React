import { Menu } from "lucide-react";
import React, { useEffect, useState } from "react";
import { supabase } from "../../supabase/SupaBaseClient";
import HomePage from "../../dashboard/home/HomePage";
import Bullets from "../../dashboard/home/Bullets";
import Note from "../../dashboard/home/Note";
import Teams from "../../dashboard/home/Teams";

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

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage />;
      case "bullets":
        return <Bullets />;
      case "teams":
        return <Teams />;
      case "notes":
        return <Note />;
      case "profile":
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div>
      <div className="drawer lg:drawer-open h-full">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        {/* MAIN CONTENT AREA */}
        <div className="drawer-content flex flex-col mt-[95px] p-4 w-full">
          {/* Mobile toggle */}
          <label
            htmlFor="my-drawer-2"
            className="bg-customPurple rounded-md p-2 ml-2 mt-2 cursor-pointer max-w-[50px] text-center justify-center flex z-20 text-white drawer-button lg:hidden"
          >
            <Menu />
          </label>

          {/* Render the active page here */}
          <div className="flex-1 -mt-10">{renderPage()}</div>
        </div>

        {/* SIDEBAR */}
        <div className="drawer-side z-30 border-r-2">
          <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
          <ul className="menu p-0 w-80 max-w-[71px] min-h-full bg-white text-base-content relative z-40">
            {/* Logo */}
            <img
              src="/logos/logo.png"
              onClick={() => setActivePage("home")}
              className="h-[70px] w-auto cursor-pointer"
            />

            {/* Menu items */}
            <div className="flex flex-col justify-center items-center gap-7 mt-10">
              <img
                src="/sidebar/home.png"
                onClick={() => setActivePage("home")}
                className="h-[30px] w-auto cursor-pointer"
              />
              <img
                src="/sidebar/bullets.png"
                onClick={() => setActivePage("bullets")}
                className="h-[30px] w-auto cursor-pointer"
              />
              <img
                src="/sidebar/teams.png"
                onClick={() => setActivePage("teams")}
                className="h-[30px] w-auto cursor-pointer"
              />
              <img
                src="/sidebar/note.png"
                onClick={() => setActivePage("notes")}
                className="h-[30px] w-auto cursor-pointer"
              />

              {/* Profile pinned at bottom */}
             {/* Bottom section pinned */}
<div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
  <img src="/sidebar/profile.png" className="h-[30px] w-auto " />
  <p className="text-[12px]">{userName || "No User Name"}</p>
</div>

            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MainSideBar;
