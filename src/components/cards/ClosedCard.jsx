import { ArrowRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { supabase } from "/01 MY DATA/kritrim/New folder (2)/vyay-frontend/src/supabase/SupaBaseClient"; 

const ClosedCard = () => {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(false);

  // fetch lists
  const fetchLists = async () => {
    try {
      const { data, error } = await supabase
        .from("lists")
        .select("id, name, budget, total, created_at");

      if (error) throw error;
      setLists(data);
    } catch (err) {
      console.error("Error fetching lists:", err.message);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchLists().finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Lists</h2>
      <div className="flex flex-wrap gap-5">
        {loading ? (
          <p className="text-sm text-gray-500">Loading lists...</p>
        ) : lists.length === 0 ? (
          <p className="text-sm text-gray-500">No lists available.</p>
        ) : (
          lists.map((list) => (
            <div
              key={list.id}
              className="border-[#e0d5ee] border w-[304px] h-[128px] flex justify-between p-4 rounded-md"
            >
              <div>
                <h1 className="text-[#4b5563] text-[13px] font-bold">
                  {list.name}
                </h1>
                <p className="text-[11px] font-light mt-1">
                  Budget: Rs.{list.budget}/-
                </p>
                <p className="text-[11px] font-light mt-1">
                  Spent: Rs.{list.total}/-
                </p>
                <p className="text-[11px] font-light mt-1">
                  Dated: {new Date(list.created_at).toLocaleDateString()}
                </p>
              </div>

              <div>
                <div className="w-[100px] h-[25px] border-2 rounded-[3px] border-[#662caa4d] flex justify-center items-center gap-2 text-[11px] text-[#4b5563] font-medium cursor-pointer">
                  <p>View List</p>
                  <ArrowRight className="h-[14px] text-[#4b5563]" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ClosedCard;
