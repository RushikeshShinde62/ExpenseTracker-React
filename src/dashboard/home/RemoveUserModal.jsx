// RemoveUserModal.jsx
import React, { useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";

const RemoveUserModal = ({ onClose, ownerId, memberId, onUserRemoved, teamId, listId }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConfirmRemove = async () => {
    setLoading(true);
    setError(null);

    try {
      // 1) Fetch all team rows (ids) for this owner -> member mapping
      const { data: teamsData, error: teamsError } = await supabase
        .from("teams")
        .select("id")
        .eq("m_id", memberId)
        .eq("owner_id", ownerId);

      if (teamsError) throw teamsError;

      const teamIds = (teamsData || []).map((t) => t.id);

      // 2) If there are team IDs, delete list_shares where team_id IN teamIds
      if (teamIds.length > 0) {
        // Supabase `.in()` expects an array
        const { error: listSharesError } = await supabase
          .from("list_shares")
          .delete()
          .in("team_id", teamIds);

        if (listSharesError) throw listSharesError;
      }

      // 3) Delete teams rows (owner_id + m_id)
      const { error: deleteTeamsError } = await supabase
        .from("teams")
        .delete()
        .eq("owner_id", ownerId)
        .eq("m_id", memberId);

      if (deleteTeamsError) throw deleteTeamsError;

      // All done
      setLoading(false);
      onClose();
      if (onUserRemoved) onUserRemoved();
    } catch (err) {
      console.error("Error removing user:", err);
      setError(err?.message || "Failed to remove user. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-[350px] text-center">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Remove User</h2>
        <p className="text-sm text-gray-600 mb-6">
          Are you sure you want to remove this user?
        </p>

        {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

        <div className="flex justify-center gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-2 hover:bg-gray-300 rounded-md text-sm"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmRemove}
            className="px-4 py-2 bg-purple-700 text-white rounded-md text-sm"
            disabled={loading}
          >
            {loading ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveUserModal;
