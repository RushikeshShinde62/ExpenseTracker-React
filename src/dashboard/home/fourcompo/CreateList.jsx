import React, { useState, useEffect } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import { X } from "lucide-react";

const CreateList = ({ onClose, onListCreated }) => {
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);
  const [open, setOpen] = useState(false);
  const [teams, setTeams] = useState([]);
  const [selectedTeams, setSelectedTeams] = useState([]);

  // ✅ Fetch current user
  useEffect(() => {
    const fetchUserId = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error("Error fetching user:", error.message);
        return;
      }

      if (user) {
        setUserId(user.id);
      }
    };

    fetchUserId();
  }, []);

  // ✅ Fetch teams from Supabase
  useEffect(() => {
  const fetchTeams = async () => {
    const { data, error } = await supabase
      .from("teams")
      .select(`
        id,
        designation,
        owner:owner_id ( username ),
        member:m_id ( username )
      `);

    if (error) {
      console.error("Error fetching teams:", error.message);
    } else {
      setTeams(data);
    }
  };

  fetchTeams();
}, []);


  // ✅ Handle selecting / unselecting teams
  const handleTeamSelect = (teamId) => {
    setSelectedTeams((prev) =>
      prev.includes(teamId)
        ? prev.filter((id) => id !== teamId)
        : [...prev, teamId]
    );
  };

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("User not found. Please log in again.");
      return;
    }

    if (!name || !budget) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Create List
      const { data: listData, error: listError } = await supabase
        .from("lists")
        .insert([
          {
            name,
            budget: parseFloat(budget),
            total: 0,
            user_id: userId,
          },
        ])
        .select("id")
        .single();

      if (listError) throw listError;

      const newListId = listData.id;

      // Step 2: Insert selected teams into list_shares
      if (selectedTeams.length > 0) {
        const listSharesData = selectedTeams.map((teamId) => ({
          list_id: newListId,
          team_id: teamId,
        }));

        const { error: shareError } = await supabase
          .from("list_shares")
          .insert(listSharesData);

        if (shareError) throw shareError;
      }

      alert("List created successfully!");
      setName("");
      setBudget("");
      setSelectedTeams([]);
      setOpen(false);
      onListCreated();

    } catch (err) {
      console.error("Error creating list:", err.message);
      alert("Failed to create list!");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Close modal on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // ✅ Close modal on Escape key press
  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscapeKey);
    return () => document.removeEventListener("keydown", handleEscapeKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md mx-4 relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800 text-center w-full">
            Create List
          </h2>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              List Name
            </label>
            <input
              type="text"
              placeholder="Enter List Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-customPurple focus:border-customPurple outline-none text-xs transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Budget
            </label>
            <input
              type="number"
              placeholder="Enter Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-customPurple focus:border-customPurple outline-none text-xs transition-colors"
            />
          </div>

          {/* Add Teams Dropdown */}
          <div className="flex justify-between gap-4 pt-2">
            <div className="relative inline-block text-left w-full">
              {/* Button */}
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="px-3 py-1.5 bg-purple-800 text-white rounded-md text-sm flex items-center"
              >
                Add
                <img
                  src="/list/pluspro.png"
                  alt="icon"
                  className="ms-2 w-5 h-5"
                />
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown */}
{open && (
  <ul className="absolute left-0 mt-2 w-full bg-white border border-gray-200 rounded-md shadow-lg z-10 max-h-48 overflow-y-auto p-2">
    <span className="block px-2 py-1.5 font-medium text-xs text-gray-700">
      People ({teams.length})
    </span>
    {teams.length === 0 ? (
      <li className="px-3 py-2 text-sm text-gray-500">
        No teams found
      </li>
    ) : (
      teams.map((team) => (
        <li
          key={team.id}
          className="flex items-center justify-between px-3 py-2.5 hover:bg-gray-50 rounded-md cursor-pointer"
        >
          <div className="text-sm text-gray-700">
            {team.member?.username || "Unknown"}{" "}
            <span className="text-gray-500">
              ({team.designation || "No Designation"})
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleTeamSelect(team.id)}
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              selectedTeams.includes(team.id)
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }`}
          >
            {selectedTeams.includes(team.id) ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <span className="text-lg font-light">+</span>
            )}
          </button>
        </li>
      ))
    )}
  </ul>
)}

            </div>

            {/* Create List Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex bg-white border border-purple-300 transition-colors duration-200 text-purple-700 py-2.5 px-4 rounded-lg text-sm font-medium shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Create List"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateList;
