import React, { useState, useEffect, useRef } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import AddUser from "../../dashboard/home/AddUser";
import { Link } from "react-router";
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Avatar from "react-avatar";


const TeamsCard = ({ NavigateToDetails }) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  const menuRef = useRef(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const getCurrentUser = async () => {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) return console.error("Error fetching user:", userError.message);
      if (!user) return;
      setCurrentUserId(user.id);
      fetchTeamMembers(user.id);
    };
    getCurrentUser();
  }, []);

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
        user_id: member.profiles?.user_id,
        name: member.profiles?.username,
        role: member.designation,
        email: member.profiles?.email,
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

  const handleAddPeopleClick = () => setShowAddUserModal(true);

  const handleSaveUser = async (newUserData) => {
    setShowAddUserModal(false);
    if (currentUserId) await fetchTeamMembers(currentUserId);
  };

  const handleCancelAddUser = () => setShowAddUserModal(false);
  const toggleMenu = () => setShowMenu((prev) => !prev);

if (loading)
  return (
    <div className="p-2 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
  {[...Array(4)].map((_, i) => (
    <div
      key={i}
      className="border border-[#e0d5ee] h-[100px] bg-white rounded-[10px] relative p-4 flex gap-2 "
    >
      <Skeleton circle width={40} height={40} />
      <div className="flex flex-col flex-1">
        <Skeleton width="50%" height={15} />
        <div className="-gap-10">
          <Skeleton width="25%" height={12} />
          <Skeleton width="25%" height={10} />
        </div>
      </div>

      
    </div>
  ))}
</div>
  );
  if (error) return <div className="flex items-center justify-center p-10"><p className="text-red-600">Error: {error}</p></div>;

  return (
    <div>
      {profiles.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-10 gap-4">
          <p className="text-gray-600">No team members found. Add some team members to get started!</p>
          <button
            onClick={handleAddPeopleClick}
            className="bg-customPurple text-white px-4 py-2 rounded-lg font-medium hover:bg-[#8c6bbd] transition-colors"
          >
            + Create Team
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-x-[44px] gap-y-8">
        {profiles.map((profile, index) => (
         <Link to="/app/teams/openTeam" key={profile.user_id || index}>
        <div
          key={profile.user_id || index}
          onClick={() => NavigateToDetails(profile)} // <-- pass the whole profile
          className="border border-[#662CAA33] cursor-pointer h-[100px] w-[310px] bg-[#FFFFFF] rounded-[10px]"
          >
          <div className="p-4 flex gap-4">
                <Avatar
                  name={profile.name || "User"} // Fallback to "User" if name is missing
                  size="40"
                  round
                  textSizeRatio={2.5}
                  fgColor="black"
                  maxInitials={2} // <-- limit to 2 initials
                  colors={[
                    "#fae0e1ff", "#daf3f8ff", "#d6f9e2ff", "#f4e8c5ff",
                    "#ddddf0ff", "#f2c8f5ff", "#e4f8daff", "#eaf2fb",
                    "#ddc0c6ff", "#f9f5ff"
                  ]}
                  className="border"
                  />
                <div className="flex flex-col gap-y-[1px]">
                  <p className="font-semibold text-[#1A1F2C] -mb-1 text-[18px]">{profile.name}</p>
                  <p className="text-[13px] text-[#4B5563] font-medium">{profile.role}</p>
                  <p className="text-[#4B5563] text-[11px] font-medium">{profile.email}</p>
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
          </Link>
        ))}
      </div>
  )}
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
