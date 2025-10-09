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
    <table className="min-w-full bg-white border border-gray-200 rounded-lg">
      <thead className="bg-purple-100 text-gray-700">
        <tr>
          <th className="py-2 px-2 border-b text-center border border-gray-200">Date</th>
          <th className="py-2 px-2 border-b text-center border border-gray-200">List</th>
          <th className="py-2 px-2 border-b text-center border border-gray-200">Amount</th>
          <th className="py-2 px-2 border-b text-center border border-gray-200">Status</th>
        </tr>
      </thead>
      <tbody>
        {activities.map((act) => (
          <tr key={act.id} className="text-sm text-gray-700">
            <td className="py-2 px-2 border-b text-center border border-gray-200">{act.date}</td>
            <td className="py-2 px-2 border-b text-center border border-gray-200">{act.listName}</td>
            <td className="py-2 px-2 border-b text-center border border-gray-200 text-purple-700">
              <b>{act.amount}</b>
            </td>
            <td className="py-2 px-2 border-b text-center border border-gray-200">{act.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>

  );
};

export default ViewAllList;
