// CreateList.jsx - Remove the outer wrapper div
import React, { useState, useEffect } from "react";
import { supabase } from "@/supabase/SupaBaseClient";

import { X } from "lucide-react";

const CreateList = ({ onClose, onListCreated }) => {
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);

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
        total: 0,
        user_id: userId,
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
      onListCreated(); // This will close the modal and trigger any refresh logic
    }
  };

  // Close modal on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Close modal on Escape key press
  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    
    // Cleanup event listener on component unmount
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [onClose]);

  const [open, setOpen] = useState(false);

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

        {/* Buttons */}
        <div className="flex justify-between gap-4 pt-2 ">
          <div className="relative inline-block text-left">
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
      
            {/* Dropdown (only shows when open = true) */}
            {open && (
              <ul className="absolute left-0 mt-1 w-28 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <span className="block px-3 py-1.5 font-medium text-xs text-gray-700">
                  People (3)
                </span>
                <li>
                  <button className="w-full px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 text-left">
                    User 1
                  </button>
                </li>
                <li>
                  <button className="w-full px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 text-left">
                    User 2
                  </button>
                </li>
                <li>
                  <button className="w-full px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 text-left">
                    User 3
                  </button>
                </li>
              </ul>
            )}
          </div>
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