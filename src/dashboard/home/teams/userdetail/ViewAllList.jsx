import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";

const ViewAllList = ({ userId }) => { // receive userId from parent
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return; // do nothing if no userId

    const fetchActivities = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("expenses")
          .select(`
            id,
            expense_date,
            list_name,
            amount
          `)
          .eq("user_id", userId)  // filter by selected user
          .order("expense_date", { ascending: false });

        if (error) throw error;

        const formattedData = data.map((item) => ({
          id: item.id,
          date: new Date(item.expense_date).toLocaleDateString(),
          listName: item.list_name || "N/A",
          amount: item.amount,
          status: "Active", // static
        }));

        setActivities(formattedData);
      } catch (err) {
        console.error("Error fetching activities:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [userId]);

  if (loading)
    return <p className="text-center text-gray-500">Loading activities...</p>;

  return (
  <div className="overflow-x-auto">
  {activities.length === 0 ? (
    <p className="text-center text-gray-500 py-4">No records found</p>
  ) : (
    <table className="w-full bg-white border border-gray-200 rounded-lg">
      <thead className="bg-[#662CAA14] text-[#4B5563] h-[40px]">
        <tr>
          <th className="py-2 px-2 border-b text-center border text-[15px] h-[18px] font-semibold  border-[#E6E6E6]">Date</th>
          <th className="py-2 px-2 border-b text-center border text-[15px] h-[18px] font-semibold  border-[#E6E6E6]">List</th>
          <th className="py-2 px-2 border-b text-center border text-[15px] h-[18px] font-semibold  border-[#E6E6E6]">Amount</th>
          <th className="py-2 px-2 border-b text-center border text-[15px] h-[18px] font-semibold  border-[#E6E6E6]">Status</th>
        </tr>
      </thead>
        <tbody>
    {[
      ...activities,
      ...Array(Math.max(0, 11 - activities.length)).fill({
        id: null,
        date: "",
        listName: "",
        amount: "",
        status: "",
      }),
    ].map((act, index) => (
      <tr
        key={act.id || `empty-${index}`}
        className={`text-[12px] text-[#4B5563] ${!act.id ? "opacity-60" : ""}`}
      >
        <td className="py-2 px-2 text-center border border-[#E6E6E6]">
          {act.date || "\u00A0"}
        </td>
        <td className="py-2 px-2 text-center border border-[#E6E6E6]">
          {act.listName || "\u00A0"}
        </td>
        <td className="py-2 px-2 text-center border border-[#E6E6E6] text-[#662CAA] font-medium">
          {act.amount || "\u00A0"}
        </td>
        <td className="py-2 px-2 border-b text-center border border-[#E6E6E6] font-semibold">
          {act.status || "\u00A0"}
        </td>
      </tr>
    ))}
  </tbody>
    </table>
  )}
  <div className="flex justify-end items-center gap-6 mt-4 text-sm cursor-pointer text-[#4b5563]">
          <button><img src="/list/arrow.png" alt="back" className="h-3 w-2 scale-x-[-1]"/></button>
          <span className="px-2 font-semibold text-[#4B5563] border-b-1 ">1</span>
          <span className="text-[#4B5563]">2</span>
          <span className="text-[#4B5563]">3</span>
          <span className="text-[#4B5563]">...</span>
          <span className="text-[#4B5563]">9</span>
          <span className="text-[#4B5563]">10</span>
          <button><img src="/list/arrow.png" alt="back" className="h-3 w-2"/></button>
        </div>
</div>

  );
};

export default ViewAllList;
