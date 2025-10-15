import React, { useRef, useEffect, useState } from "react";
import Avatar from "react-avatar";

const TeamMembersModal = ({ show, onClose, teamMembers, loading, error, onRemove }) => {
  const modalRef = useRef(null);
const [selectedMembers, setSelectedMembers] = useState([]);


  // ✅ Close when clicking outside the modal card
  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    }

    if (show) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [show, onClose]);

  if (!show) return null;

  return (
    // Overlay Background
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      {/* Modal Card */}
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-lg w-[400px] max-h-[70vh] overflow-y-auto p-6 animate-fadeIn"
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-2 mb-3">
          <h3 className="font-semibold text-lg text-[#4b5563]">Team Members</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Loading / Error / Empty */}
        {loading && <p className="text-gray-500 text-sm">Loading...</p>}
        {error && <p className="text-red-500 text-sm">{error}</p>}
        {!loading && !error && teamMembers.length === 0 && (
          <p className="text-gray-400 text-sm text-center">
            No team members found
          </p>
        )}

        {/* Team Members List */}
        <ul className="space-y-3">
          {teamMembers.map((member) => (
           <li key={member.user_id} className="flex items-center gap-3 pb-2 last:border-none cursor-pointer"
           onClick={() => {
    setSelectedMembers(prev =>
      prev.includes(member.user_id)
        ? prev.filter(id => id !== member.user_id)
        : [...prev, member.user_id]
    );
  }}
>
  <input
    type="checkbox"
    checked={selectedMembers.includes(member.user_id)}
    onChange={() =>
      setSelectedMembers(prev =>
        prev.includes(member.user_id)
          ? prev.filter(id => id !== member.user_id)
          : [...prev, member.user_id]
      )
    }
  />
  <Avatar
    name={member.username}
    round={true}
    size="45"
    fgColor="black"
    colors={[
              "#fdebec", "#e8f7fa", "#ecf8f0", "#fdf8e9",
              "#f2f2f3", "#f6e9f7", "#f0faeb", "#eaf2fb",
              "#fdeef1", "#f9f5ff"
            ]}
    maxInitials={2}
  />
  <div className="flex flex-col">
    <span className="font-medium text-gray-800">{member.username}</span>
    <span className="text-xs text-gray-500">{member.designation}</span>
  </div>
</li>


          ))}
        </ul>

        {/* Footer */}
       <div className="flex justify-end gap-2 mt-4">
  <button
    onClick={onClose}
    className="bg-white text-[#662CAA] px-4 py-1.5 rounded-md text-xs border border-[#662CAA] font-medium"
  >
    Close
  </button>
  <button
    onClick={async () => {
      if (selectedMembers.length === 0) return;
      await onRemove(selectedMembers);
      setSelectedMembers([]);
    }}
    disabled={selectedMembers.length === 0}
    className={`px-4 py-1.5 rounded-md text-xs font-medium ${
      selectedMembers.length === 0
        ? "bg-purple-100 text-gray-400 cursor-not-allowed"
        : "bg-[#662CAA] text-white"
    }`}
  >
    Remove
  </button>
</div>


      </div>
    </div>
  );
};

export default TeamMembersModal;
