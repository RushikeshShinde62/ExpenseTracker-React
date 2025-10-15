import React, { useEffect, useRef } from "react";
import Avatar from "react-avatar";

const AddPeopleModal = ({
  show,
  onClose,
  onAdd,
  loading,
  error,
  teamList,
  selectedTeams,
  setSelectedTeams,
}) => {
  const modalRef = useRef();

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (show) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [show, onClose]);

  if (!show) return null;

  return (
    // Dimmed background overlay
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      {/* Modal */}
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-lg w-[400px] max-h-[70vh] overflow-y-auto p-6 animate-fadeIn"
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-2 mb-3">
          <h3 className="font-semibold text-lg text-[#4b5563]">
            Select Users to Add
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Loading / Error */}
        {loading && <p className="text-gray-500 text-sm">Loading...</p>}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Team List */}
        <div className="max-h-[295px] overflow-y-auto space-y-2">
          {teamList.map((member) => (
            <label
              key={member.team_id}
              className="flex items-center gap-3 py-2 pl-4 border-b last:border-none cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedTeams.includes(member.team_id)}
                onChange={() =>
                  setSelectedTeams((prev) =>
                    prev.includes(member.team_id)
                      ? prev.filter((id) => id !== member.team_id)
                      : [...prev, member.team_id]
                  )
                }
              />

              <Avatar
                name={member.username}
                round={true}
                size="30"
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

              <div className="flex flex-col flex-1">
                <span className="text-[#1A1F2C] font-medium text-sm">
                  {member.username}
                </span>
                <span className="text-[#1A1F2C] font-light text-xs">
                  {member.designation}
                </span>
              </div>
            </label>
          ))}

          {teamList.length === 0 && !loading && (
            <p className="text-gray-400 text-sm text-center mt-3">
              No team members found
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={onClose}
            className="text-sm text-gray-600 hover:underline"
          >
            Cancel
          </button>
          <button
            onClick={onAdd}
            disabled={loading || selectedTeams.length === 0}
            className={`px-4 py-1.5 rounded-md text-sm font-medium ${
              loading || selectedTeams.length === 0
                ? "bg-purple-100 text-gray-400 cursor-not-allowed"
                : "bg-purple-200 hover:bg-purple-300 text-[#4b5563]"
            }`}
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPeopleModal;