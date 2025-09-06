import { ArrowRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "@/supabase/SupaBaseClient";

// ✅ Accept only one prop: onListClick
const ListsCard = ({ onListClick }) => {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ Fetch lists only
  const fetchLists = async () => {
    const { data, error } = await supabase
      .from("lists")
      .select("id, name, budget, total, created_at");

    if (error) { 
      console.error("Error fetching lists:", error.message);
      return [];
    }
    return data || [];
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const lsts = await fetchLists();
      setLists(lsts);
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div>
      {/* ================= Lists Section ================= */}
      <h2 className="text-lg font-semibold mb-3">Lists</h2>
      <div className="flex flex-wrap gap-6 w-full">
        {loading ? (
          <p className="text-sm text-gray-500">Loading lists...</p>
        ) : lists.length === 0 ? (
          <p className="text-sm text-gray-500">No lists available.</p>
        ) : (
          lists.map((list) => (
            
            <div
              key={list.id}
              // {/* ✅ just call the parent handler */}
              onClick={() => onListClick(list.id)}   
              className="border-[#e0d5ee] cursor-pointer border w-[304px] h-[128px] flex justify-between p-4 rounded-md"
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
                  <ArrowRight className="h-[14px] text-customPurple" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListsCard;
