import React, { useState, useEffect } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import RecentActivity from '../recent/RecentActivity'

const CreateList = ({ onListCreated }) => {
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);

  // 🔹 Fetch logged-in user's id once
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
        setUserId(user.id); // ✅ save logged-in user's id
      }
    };

    fetchUserId();
  }, []);

  // 🔹 Handle form submit (insert list)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("User not found. Please log in again.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("lists").insert([
      {
        name,
        budget: parseFloat(budget),
        total: 0, // start with 0 spent
        user_id: userId, // ✅ logged-in user
      },
    ]);

    setLoading(false);

    if (error) {
      console.error("Error creating list:", error.message);
      alert("Failed to create list!");
    } else {
      alert("List created successfully!");
      setName("");
      setBudget("");
      if (onListCreated) onListCreated(); // ✅ notify parent to refresh
    }
  };

  return (
    <>
      <div className="flex justify-center min-w-screen absolute">
        <form
          onSubmit={handleSubmit}
          className="p-6 border border-gray-200 rounded-2xl shadow-md bg-white flex flex-col gap-4 w-full max-w-md"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
            Create New List
          </h2>

          {/* List Name */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">List Name</label>
            <input
              type="text"
              placeholder="Enter list name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-customPurple focus:border-customPurple outline-none text-sm"
            />
          </div>

          {/* Budget */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">Budget (Rs.)</label>
            <input
              type="number"
              placeholder="Enter budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-customPurple focus:border-customPurple outline-none text-sm"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full bg-customPurple hover:bg-purple-800 transition-colors duration-200 text-white py-2 rounded-lg text-sm font-medium shadow-sm disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create List"}
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateList;