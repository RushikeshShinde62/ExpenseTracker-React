import React, { useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";

const AddUser = ({ onSave, onCancel, ownerUserId }) => {
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleCheckUser = async () => {
    setError("");
    setSuccess("");
    setUserId(null);

    if (!email || !email.trim()) {
      setError("Please enter an email.");
      return;
  } 

    setLoading(true);

    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, email")
      .eq("email", email.trim().toLowerCase())
      .single();

    setLoading(false);

    if (error || !data) {
      setError("User not registered in Vyay.");
      return;
    }

    setUserId(data.user_id);
    setSuccess("User found! Now enter designation.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!userId) {
      return handleCheckUser(); // If no user yet, run search
    }

    if (!designation.trim()) {
      setError("Please enter a designation.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: invokeError } = await supabase.functions.invoke(
        "addUser",
        {
          body: {
            ownerUserId,
            email: email.trim().toLowerCase(),
            designation: designation.trim(),
          },
        }
      );

      if (invokeError) throw new Error(invokeError.message);

      setSuccess("User added successfully!");
      onSave({ ...data.profile, designation });

      setTimeout(() => onCancel(), 1500);
    } catch (err) {
      setError(err.message || "Failed to add user.");
    } finally {
      setLoading(false);
    }
    window.location.reload();
  };

  return (
    // Overlay
    <div
      className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50"
      onClick={onCancel}
    >
      {/* Modal */}
      <div
        className="bg-white p-6 rounded-md shadow-xl w-96"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">
          Add User to Team
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Email field */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">
              User Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          {/* Designation field (only if user exists) */}
          {userId && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700">
                Designation
              </label>
              <input
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                placeholder="e.g., Manager, Developer"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          )}

          {/* Messages */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 mb-4 rounded-md text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 mb-4 rounded-md text-sm">
              {success}
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-purple-500 rounded-md hover:bg-purple-600"
            >
              {loading
                ? "Processing..."
                : userId
                ? "Add User"
                : "Search"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
