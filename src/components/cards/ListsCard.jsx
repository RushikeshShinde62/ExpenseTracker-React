import { ArrowRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import { Link } from "react-router-dom";

const ListsCard = ({ onListClick }) => {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch lists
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
      <div className="flex flex-wrap gap-6 w-full">
        {loading ? (
          <p className="text-sm text-gray-500">Loading lists...</p>
        ) : lists.length === 0 ? (
          <p className="text-sm text-gray-500">No lists available.</p>
        ) : (
          lists.map((list) => (
            <Link
              key={list.id}
              to={`/app/bullets/openList/${list.id}`}  // ✅ dynamic route
              onClick={() => onListClick?.(list.id)}   // optional callback
              className="border-[#e0d5ee] border w-[304px] h-[128px] flex justify-between p-4 rounded-md hover:shadow-md transition-shadow"
            >
              <div>
                <h1 className="text-[#4B5563] text-[15px] font-bold">
                  {list.name}
                </h1>
                <p className="text-[11px] text-[#4B5563] font-light mt-1">
                  Budget: Rs.{list.budget}/-
                </p>
                <p className="text-[11px] text-[#4B5563] font-light mt-1">
                  Spent: Rs.{list.total}/-
                </p>
                <p className="text-[11px] text-[#4B5563] font-light mt-1">
                  Dated: {new Date(list.created_at).toLocaleDateString()}
                </p>
              </div>

              <div className="w-[100px] h-[25px] border b-1 rounded-[3px] border-[#662CAA33] flex justify-center items-center gap-2 text-[11px] text-[#662CAA] font-medium">
                <p>View List</p>
                <ArrowRight className="h-[14px] text-customPurple" />
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default ListsCard;
