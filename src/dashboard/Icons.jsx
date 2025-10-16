import React, { useState, useEffect, useRef } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import AddUser from "../dashboard/home/AddUser";
import Avatar from "react-avatar";


const Icons = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [members, setMembers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const menuRef = useRef(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);


  const toggleMenu = () => setShowMenu((prev) => !prev);

  // 1️⃣ Fetch logged-in user
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();
        if (error) throw error;
        if (!user) return;
        setCurrentUserId(user.id);
      } catch (err) {
        console.error("Error fetching logged-in user:", err.message);
      }
    };
    fetchCurrentUser();
  }, []);

  // 2️⃣ Fetch all members (m_id) for teams where user is owner
  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        if (!currentUserId) return;

        // Get teams where user is the owner
        const { data: teams, error: teamsError } = await supabase
          .from("teams")
          .select("m_id")
          .eq("owner_id", currentUserId)
          .limit(3);

        if (teamsError) throw teamsError;
        if (!teams || teams.length === 0) return;

        // Get all m_id values and filter out nulls
        const memberIds = teams.map((t) => t.m_id).filter((id) => id !== null);

        if (memberIds.length === 0) return;

        // Fetch member names from profiles
        const { data: profilesData, error: profilesError } = await supabase
          .from("profiles")
          .select("user_id, username, email")
          .in("user_id", memberIds);

        if (profilesError) throw profilesError;

        const formattedMembers = profilesData.map((p) => ({
          id: p.user_id,
          name: p.username,
          email: p.email,
          avatar: "/list/profile2.png",
        }));

        setMembers(formattedMembers);
      } catch (err) {
        console.error("Error fetching team members:", err.message);
      }
    };

    fetchTeamMembers();
  }, [currentUserId]);

const handleAddPeopleClick = () => {
  setShowAddUserModal(true); // open modal
};

const handleSaveUser = (newUserData) => {
  // Add new user to users list
  const newUser = {
    id: users.length + 1,
    name: newUserData.username || newUserData.name,
    avatar: "/list/profile2.png",
    email: newUserData.email,
    designation: newUserData.designation,
  };
  setUsers((prevUsers) => [...prevUsers, newUser]);
  setShowAddUserModal(false); // close modal
};

const handleCancelAddUser = () => {
  setShowAddUserModal(false); // close modal
};


  return (
    <div className="flex items-center gap-3 h-[24px] w-[128px]">
      <img
        src="/list/filter.png"
        className="h-[20px] w-auto"
        style={{ filter: "brightness(0)" }}
      />
      <img
        src="/list/dashboard.png"
        className="h-[20px] w-auto"
        style={{ filter: "brightness(0)" }}
      />
      <img
        src="/list/group (2).png"
        className="h-[20px] w-auto"
        style={{ filter: "brightness(0)" }}
      />

      <div className="relative">
        <img
          src="/list/arrow (3).png"
          ref={menuRef}
          onClick={toggleMenu}
          className="h-[20px] w-auto cursor-pointer"
          style={{
            filter:
              "invert(47%) sepia(86%) saturate(4896%) hue-rotate(258deg) brightness(0) contrast(101%)",
          }}
        />

        {showMenu && (
          <div className="absolute right-0 mt-2 w-[151px] h-auto rounded-sm border z-30 bg-white text-[#4b5563] shadow-sm shadow-[#662caa4d]">
            <div className="flex text-[10px] font-medium p-2">
              <h1>People </h1> <p> ({members.length}) </p>
            </div>
            <div>
              {members.map((user) => (
                <div
                  key={user.id}
                  className="flex ml-8 mb-3 gap-2"
                >
                  <Avatar
                    name={user.name || "User"}
                    size="25"
                    round
                    textSizeRatio={2.5}
                    fgColor="black"
                    colors={[
                      "#fae0e1ff", "#daf3f8ff", "#d6f9e2ff", "#f4e8c5ff",
                              "#ddddf0ff", "#f2c8f5ff", "#e4f8daff", "#eaf2fb",
                              "#ddc0c6ff", "#f9f5ff"
                    ]}
                    className="border"
                  />
                  <p className="text-[11px] text-[#4B5563] font-light">
                    {user.name}
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-[#662ca4d] h-[1px] "></div>
            <div
              className="flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-100 p-2"
              onClick={handleAddPeopleClick}
            >
              <img src="/list/pluspro.png" className="h-[25px] w-auto " />
              <p className="text-[9px] text-[#4b5563] font-semibold ">
                Add People
              </p>
            </div>
          </div>
        )}
      </div>
      {showAddUserModal && currentUserId && (
  <AddUser
    onSave={handleSaveUser}
    onCancel={handleCancelAddUser}
    ownerUserId={currentUserId}
  />
)}

    </div>
  );
};

export default Icons;
