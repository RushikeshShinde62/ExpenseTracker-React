import React, { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import TeamsCard from "../../components/cards/TeamsCard";
import OpenTeamDetail from "./teams/OpenTeamDetail";
import AddUser from "./AddUser"; 
import { supabase } from "@/supabase/SupaBaseClient";
import { useLocation } from "react-router-dom";
import Icons from "../Icons";

const Teams = ({ setActivePage }) => {
  const [displayDetail, setDisplayDetail] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null); // New state
  const menuRef = useRef(null);

  // Fetch current logged-in user ID
  useEffect(() => {
    const getCurrentUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error("Error fetching user:", error.message);
        return;
      }
      if (!user) return;

      setCurrentUserId(user.id);
      fetchTeamMembers(user.id);
    };

    getCurrentUser();
  }, []);

const location = useLocation();

// Sync state with URL
useEffect(() => {
  if (location.pathname.endsWith("/openTeam")) {
    setDisplayDetail(true);
  } else {
    setDisplayDetail(false);
    setSelectedMember(null);
  }
}, [location.pathname]);


  // Fetch team members
  const fetchTeamMembers = async (ownerId) => {
    try {
      const { data: teamData, error: teamError } = await supabase
        .from("teams")
        .select(`
          m_id,
          designation,
          profiles:m_id (
            user_id,
            username,
            email
          )
        `)
        .eq("owner_id", ownerId);

      if (teamError) throw teamError;

      const transformedUsers = teamData.map((member) => ({
        user_id: member.profiles.user_id,
        name: member.profiles.username,
        role: member.designation,
        email: member.profiles.email,
        avatar: "/list/profile2.png",
      }));

      setTeamUsers(transformedUsers);
    } catch (err) {
      console.error("Error fetching team members:", err.message);
    }
  };

  // Navigate to detail page and store selected member
  const NavigateToDetails = (member) => {
    setSelectedMember(member); // store clicked member
    setDisplayDetail(true);    // show detail view
  };

  // Navigate back to teams and clear selected member
  const NaviagteBacktoTeams = () => {
    setDisplayDetail(false);
    setSelectedMember(null);
  };


  return (
    <div className="ml-2">
      {!displayDetail ? (
        <>
          {/* HeaderBar */}
          <div className="flex justify-between -mt-[21px] -ml-8 border-b-2 items-center h-[60px] bg-white lg:w-[calc(100vw-70px)]">
            <div className="flex gap-3 mx-11 mt-1 text-[15px]">              
              <p
                onClick={() => setActivePage("home")}
                className="font-light text-[#4B5563] cursor-pointer"
              >
                Home
              </p>
              <img
                src="/list/arrow.png"
                className="h-[10px] w-auto mt-1"
                alt="arrow"
              />
                <p className="font-semibold text-[#4B5563]">Teams</p>
            </div>
            <div>
              <img src="/list/bell.png" className="h-[40px] w-auto mr-14 mt-1" />
            </div>
          </div>

          {/* TEAMS AND SEARCHBAR */}
          <div className="pr-3 pt-3 flex items-center justify-between mb-6">
            {/* Left Side: Teams Heading */}
            <div className="flex items-center max-w-[480px]">
              <h1 className="text-[28px] font-inter text-[#1A1F2C] font-semibold">Teams</h1>

              {/* Search box */}
              <div className="ml-2 relative flex items-center">
                <Search
                  strokeWidth={2}
                  className="absolute left-3 ml-3 text-[#b194d3] cursor-pointer h-[15px] w-[15px]"
                  onClick={() => console.log("Search clicked")}
                />
                <input
                  type="text"
                  className="w-[306px] h-[32px] pl-10 pr-3 text-sm ml-4 font-normal rounded-full 
                       text-gray-800 border-none shadow-sm bg-white
                       focus:outline-none focus:ring-1 focus:ring-gray-200"
                  placeholder="Search..."
                />
              </div>
            </div>
            <div className="flex items-center mr-10">
              <Icons />
            </div>
            
          </div>

          {/* MAIN TEAMS CARDS */}
          <TeamsCard
            displayDetail={displayDetail}
            NavigateToDetails={NavigateToDetails}
          />
        </>
      ) : (
        <OpenTeamDetail
          NaviagteBacktoTeams={NaviagteBacktoTeams}
          setActivePage={setActivePage}
          selectedMember={selectedMember} // Pass selected member here
          ownerId={currentUserId}
        />
      )}
    </div>
  );
};

export default Teams;
