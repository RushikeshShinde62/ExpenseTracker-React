import React, { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import TeamsCard from "../../components/cards/TeamsCard";
import OpenTeamDetail from "./teams/OpenTeamDetail";
import AddUser from "./AddUser"; // AddUser modal component
import { supabase } from "@/supabase/SupaBaseClient";
import { useLocation } from "react-router-dom";

const Teams = ({ setActivePage }) => {
  const [displayDetail, setDisplayDetail] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [teamUsers, setTeamUsers] = useState([]);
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

  // Dropdown toggle
  const toggleMenu = () => setShowMenu((prev) => !prev);

  // Open AddUser modal
  const handleAddPeopleClick = () => {
    setShowAddUserModal(true);
    setShowMenu(false);
  };

  // Handle saving new user
  const handleSaveUser = (newUserData) => {
    const newUser = {
      user_id: newUserData.id || teamUsers.length + 1,
      name: newUserData.username || newUserData.name,
      role: newUserData.designation,
      email: newUserData.email,
      avatar: "/list/profile2.png",
    };

    setTeamUsers((prev) => [...prev, newUser]);
    setShowAddUserModal(false);
  };

  // Handle cancel
  const handleCancelAddUser = () => setShowAddUserModal(false);

  return (
    <div>
      {!displayDetail ? (
        <>
          {/* HeaderBar */}
          <div className="flex justify-between -mt-[21px] -ml-8 border-b-2 items-center h-[60px] bg-white lg:w-[calc(100vw-70px)]">
            <div className="flex gap-3 mx-11 mt-1 text-[15px]">              
              <p
                onClick={() => setActivePage("home")}
                className="font-normal cursor-pointer"
              >
                Home
              </p>
              <img
                src="/list/arrow.png"
                className="h-[11px] w-auto mt-2"
                alt="arrow"
              />
                <p className="font-semibold text-[#4b5563]">Teams</p>
            </div>
            <div>
              <img src="/list/bell.png" className="h-[40px] w-auto mr-6" />
            </div>
          </div>

          {/* TEAMS AND SEARCHBAR */}
          <div className="p-3 flex items-center justify-between relative">
            {/* Left Side: Teams Heading */}
            <div className="flex items-center justify-between mb-6 max-w-[500px]">
              <h1 className="text-[24px] font-semibold">Teams</h1>

              {/* Search box */}
              <div className="relative flex items-center">
                <Search
                  strokeWidth={2}
                  className="absolute left-3 ml-3 text-[#b194d3] cursor-pointer h-[15px] w-[15px]"
                  onClick={() => console.log("Search clicked")}
                />
                <input
                  type="text"
                  className="w-[250px] h-[32px] pl-10 pr-3 ms-2 text-sm font-normal rounded-full text-gray-800 border border-gray-200 placeholder-[#333333CC] focus:outline-none focus:border-gray-400"
                  placeholder="Search..."
                />
              </div>
            </div>

            {/* Right Side: Logos */}
            <div className="flex gap-3 items-center">
              <img src="/list/filter.png" className="h-[20px] w-auto" />
              <img src="/list/dashboard.png" className="h-[20px] w-auto" />
              <img src="/list/group (2).png" className="h-[20px] w-auto" />
              <img
                src="/list/arrow (3).png"
                ref={menuRef}
                onClick={toggleMenu}
                className="h-[20px] cursor-pointer w-auto"
              />

              {/* Dropdown */}
              {showMenu && (
                <div className="absolute right-0 top-full mt-2 w-[151px] rounded-sm border z-30 bg-white text-[#4b5563] shadow-sm shadow-[#662caa4d] p-2">
                  <div
                    className="flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-100 p-2"
                    onClick={handleAddPeopleClick}
                  >
                    <img src="/list/pluspro.png" className="h-[25px] w-auto" />
                    <p className="text-[9px] text-[#4b5563] font-medium">
                      Add People
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MAIN TEAMS CARDS */}
          <TeamsCard
            displayDetail={displayDetail}
            NavigateToDetails={NavigateToDetails}
          />

          {/* AddUser Modal */}
          {showAddUserModal && currentUserId && (
            <AddUser
              onSave={handleSaveUser}
              onCancel={handleCancelAddUser}
              ownerUserId={currentUserId}
            />
          )}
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
