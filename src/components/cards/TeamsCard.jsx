import React, { useState, useEffect } from "react";
import { supabase } from "@/supabase/SupaBaseClient";

const TeamsCard = ({ NavigateToDetails }) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setLoading(true);

        // Get current logged-in user
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) throw userError;
        if (!user) throw new Error("No authenticated user found");

        const currentUserId = user.id;
        console.log("Current User ID:", currentUserId);

        // Fetch team members where current user is the owner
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
          .eq("owner_id", currentUserId);

        if (teamError) throw teamError;

        console.log("Team Data:", teamData);

        // Transform data to match UI structure
        const transformedProfiles = teamData.map((member) => ({
          user_id: member.profiles.user_id,
          name: member.profiles.username,
          role: member.designation,
          email: member.profiles.email,
          img: "/list/profile2.png", // Default avatar
        }));

        setProfiles(transformedProfiles);
      } catch (err) {
        console.error("Error fetching team members:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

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

  if (profiles.length === 0) {
    return (
      <div className="flex items-center justify-center p-10">
        <p className="text-gray-600">No team members found. Add some team members to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-10">
        {profiles.map((profile, index) => (
          <div
            key={profile.user_id || index}
            onClick={() => NavigateToDetails(profile)}
            className="border border-[#e0d5ee] cursor-pointer h-[100px] w-[291px] bg-white rounded-[10px]"
          >
            <div className="p-4 flex gap-4">
              <img src={profile.img} className="h-[40px] w-auto" alt={profile.name} />
              <div className="flex flex-col gap-[2px]">
                <h1 className="font-semibold text-[15px]">{profile.name}</h1>
                <p className="text-[11px] text-[#4b5563] font-medium">{profile.role}</p>
                <p className="text-[#4b5563] text-[9px] font-medium">{profile.email}</p>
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
    </div>
  );
};

export default TeamsCard;