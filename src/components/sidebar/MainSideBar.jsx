import { Menu } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";

const MainSideBar = () => {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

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

  const menuItems = [
    { id: "home", defaultIcon: "/sidebar/home.png", activeIcon: "/sidebar/activehome.png", path: "/app/home" },
    { id: "bullets", defaultIcon: "/sidebar/bullets.png", activeIcon: "/sidebar/activebullets.png", path: "/app/bullets" },
    { id: "teams", defaultIcon: "/sidebar/teams.png", activeIcon: "/sidebar/activeteams.png", path: "/app/teams" },
    { id: "notes", defaultIcon: "/sidebar/note.png", activeIcon: "/sidebar/note.png", path: "/app/notes" },
  ];

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout failed:", error.message);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="drawer lg:drawer-open min-h-screen">
  <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

  {/* SIDEBAR */}
  <div className="drawer-side z-30">
    <label htmlFor="my-drawer-2" className="drawer-overlay"></label>

    {/* FIXED SIDEBAR (border moved here) */}
    <div className="flex flex-col justify-between items-center w-80 max-w-[71px] h-screen bg-#E4E4E4 border-r-2 fixed left-0 top-0">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <Link to="/app/home">
          <img
            src="/logos/logo.png"
            onClick={() => navigate("/home")}
            className="h-[70px] w-auto cursor-pointer"
            alt="App Logo"
          />
        </Link>

        {/* Menu */}
        <div className="flex flex-col justify-center items-center gap-7 mt-10">
          {menuItems.map((item) => (
            <Link key={item.id} to={item.path}>
              <img
                src={location.pathname === item.path ? item.activeIcon : item.defaultIcon}
                className="h-[30px] w-auto cursor-pointer"
                alt={item.id}
              />
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-12 h-12 flex items-center justify-center rounded-full mt-8"
        >
          <img
            src="/sidebar/logout.png"
            className="w-6 h-6 rounded-full bg-gray-200 hover:bg-red-300 transition"
            alt="logout"
          />
        </button>
      </div>

      {/* Profile */}
      <div className="flex flex-col items-center gap-2 mb-6">
        <img src="/sidebar/profile.png" className="h-[30px] w-auto" alt="Profile" />
        <p className="text-[12px]">{userName || "...."}</p>
      </div>
    </div>
  </div>
</div>

  );
};

export default MainSideBar;
