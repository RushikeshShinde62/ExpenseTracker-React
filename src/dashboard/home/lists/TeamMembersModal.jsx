import React, { useRef, useEffect } from "react";
import Avatar from "react-avatar";

const TeamMembersModal = ({ show, onClose, teamMembers, loading, error }) => {
  const modalRef = useRef(null);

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
        <div className="flex justify-between items-center border-b pb-2 mb-3">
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
            <li
              key={member.user_id}
              className="flex items-center gap-3 border-b pb-2 last:border-none"
            >
              {/* ✅ Avatar with initials */}
              <Avatar
                name={member.username}
                round={true}
                size="45"
                fgColor="black"
                colors={[
                    "#F8D7DA", // soft pink
                    "#D1ECF1", // light cyan
                    "#D4EDDA", // mint green
                    "#FFF3CD", // pale yellow
                    "#E2E3E5", // soft gray
                    "#E0BBE4", // light lavender
                    "#CDE7BE", // pastel green
                    "#BDE0FE", // baby blue
                    "#FFCAD4", // blush
                  ]} // soft pastel colors
                maxInitials={2} // show max 2 letters
              />

              <div className="flex flex-col">
                <span className="font-medium text-gray-800">
                  {member.username}
                </span>
                <span className="text-xs text-gray-500">
                  {member.designation}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="bg-purple-100 hover:bg-purple-200 text-[#4b5563] px-4 py-1.5 rounded-md text-sm font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamMembersModal;
