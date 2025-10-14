import React from "react";
import Avatar from "react-avatar";

const TeamAvatars = ({
  teamMembers,
  setShowTeam,
  setShowAddPeople,
  teamList,
  fetchTeams,
}) => {
  return (
    <div className="flex items-center gap-2">
      {/* === Team Avatars === */}
      {teamMembers.length > 0 ? (
        teamMembers.slice(0, 5).map((member) => (
          <Avatar
            key={member.user_id}
            name={member.username || "User"}
            round
            size="34"
            textSizeRatio={2.5}
            colors={[
              "#fdebec", "#e8f7fa", "#ecf8f0", "#fdf8e9",
              "#f2f2f3", "#f6e9f7", "#f0faeb", "#eaf2fb",
              "#fdeef1", "#f9f5ff"
            ]}
            textColor="black"
            fgColor="black"
            title={`${member.username} (${member.designation || "—"})`}
            className="border border-1 cursor-pointer"
            onClick={() => setShowTeam(true)}
          />
        ))
      ) : (
        <p className="text-gray-400 text-sm">No members</p>
      )}

      {/* === "+x more" indicator === */}
      {teamMembers.length > 5 && (
        <div
          className="flex items-center justify-center w-9 h-9 rounded-full bg-purple-100 text-[#4b5563] font-semibold text-sm cursor-pointer mr-3"
          title={`${teamMembers.length - 5} more members`}
          onClick={() => setShowTeam(true)}
        >
          +{teamMembers.length - 5}
        </div>
      )}

      {/* === Add People Button === */}
      <div
        onClick={() => {
          setShowAddPeople(true);
          if (teamList.length === 0) fetchTeams();
        }}
        className="cursor-pointer flex items-center justify-center rounded-full border-2 border-[#8b5cf6] text-[#8b5cf6] font-semibold hover:bg-purple-100 transition w-[35px] h-[35px]"
        title="Add People"
      >
        <img src="/list/group (2).png" alt="add" className="h-5" />
      </div>
    </div>
  );
};

export default TeamAvatars;
