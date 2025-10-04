import React, { useState, useEffect, useRef } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import AddUser from "../../dashboard/home/AddUser";

const TeamsCard = ({ NavigateToDetails }) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  const menuRef = useRef(null);
  const [showMenu, setShowMenu] = useState(false);

  // Fetch current user ID
  useEffect(() => {
    const getCurrentUser = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        console.error("Error fetching user:", userError.message);
        return;
      }
      if (!user) return;

      setCurrentUserId(user.id);
      fetchTeamMembers(user.id);
    };

    getCurrentUser();

  }, []);

  // Fetch team members
  const fetchTeamMembers = async (ownerId) => {
    try {
      setLoading(true);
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

      const transformedProfiles = teamData.map((member) => ({
        user_id: member.profiles.user_id,
        name: member.profiles.username,
        role: member.designation,
        email: member.profiles.email,
        img: "/sidebar/profile.png",
      }));

      setProfiles(transformedProfiles);
    } catch (err) {
      console.error("Error fetching team members:", err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Add user handlers
  const handleAddPeopleClick = () => setShowAddUserModal(true);

  // **Updated handleSaveUser** to refresh after submission
  const handleSaveUser = async (newUserData) => {
    console.log("New User Added:", newUserData);
    setShowAddUserModal(false);

    if (currentUserId) {
      await fetchTeamMembers(currentUserId); // refresh the list from Supabase
    }
  };

  const handleCancelAddUser = () => setShowAddUserModal(false);

  const toggleMenu = () => setShowMenu((prev) => !prev);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-10">
        <p className="text-gray-600">Loading team members...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-10">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  

  return (
    <div>
      {/* ================= Team Members ================= */}
      {profiles.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-10 gap-4">
          <p className="text-gray-600">
            No team members found. Add some team members to get started!
          </p>
          <button
            onClick={handleAddPeopleClick}
            className="bg-customPurple text-white px-4 py-2 rounded-lg font-medium hover:bg-[#8c6bbd] transition-colors"
          >
            + Create Team
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-10">
          {profiles.map((profile, index) => (
            <div
              key={profile.user_id || index}
              onClick={() => NavigateToDetails(profile)}
              className="border border-[#e0d5ee] cursor-pointer h-[100px] w-[291px] bg-white rounded-[10px]"
            >
              <div className="p-4 flex gap-4">
                <img
                  src={profile.img}
                  className="h-[40px] w-auto"
                  alt={profile.name}
                />
                <div className="flex flex-col gap-[2px]">
                  <h1 className="font-semibold text-[15px]">{profile.name}</h1>
                  <p className="text-[11px] text-[#4b5563] font-medium">
                    {profile.role}
                  </p>
                  <p className="text-[#4b5563] text-[9px] font-medium">
                    {profile.email}
                  </p>
                </div>
              </div>
              <div className="flex justify-end mr-4 -mt-[82px]">
                <img
                  src="/list/arrow2.png"
                  className="h-[20px] w-auto rounded-full border border-customPurple"
                  alt="arrow"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= AddUser Modal ================= */}
      {showAddUserModal && (
        <AddUser
          onSave={handleSaveUser}
          onCancel={handleCancelAddUser}
          ownerUserId={currentUserId}
        />
      )}
    </div>
  );
};

export default TeamsCard;
