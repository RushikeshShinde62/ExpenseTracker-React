import React, { useEffect, useState } from "react";
import { supabase } from "/01 MY DATA/kritrim/New folder (2)/vyay-frontend/src/supabase/SupaBaseClient"; 
import Btn1 from "../../../components/buttons/Btn1";
import ChartComponent from "../../../components/chart/ChartComponent";

const PendingRefur = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPendingReimbursements();
  }, []);

  const fetchPendingReimbursements = async () => {
  try {
    setLoading(true);

    // Fetch expenses
    const { data: expenses, error } = await supabase
      .from("expenses")
      .select(`
        id,
        amount,
        list_name,
        user_id,
        created_at
      `)
      .order("created_at", { ascending: false });

    // Fetch profiles
    const { data: profiles } = await supabase.from("profiles").select("*");

    if (error) {
      console.error("Error fetching reimbursements:", error.message);
      return;
    }

    const formatted = [];

    // ✅ Use if condition to match user_id with profile.user_id
    expenses.forEach((row) => {
      const profile = profiles.find((p) => p.user_id === row.user_id);

      if (profile) {
        formatted.push({
          id: row.id,
          username: profile.username,
          listName: row.list_name || "Default",
          amount: row.amount,
        });
      }
    });

    setLogs(formatted);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="p-5 flex-col lg:flex-row flex justify-between mb-3">
      {/* Pending Reimbusment */}
      <div>
        <div className="flex justify-between items-center mb-3 max-w-[567px]">
          <h1 className="text-[16px] text-[#662caa] font-light">Pending Reimbusment</h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div>
          <div className="overflow-x-auto">
            <table className="table table-fixed border-2 border-[#e0d5ee] w-[567px]">
              <thead>
                <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                  <th>Name</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody className="bg-white">
  {loading ? (
    <tr>
      <td colSpan="2" className="text-center text-gray-500">Loading...</td>
    </tr>
  ) : logs.length > 0 ? (
    [...logs, ...Array(Math.max(0, 5 - logs.length)).fill(null)].map((log, index) =>
      log ? (
        <tr key={log.id}>
          <td>
            {log.username} <br />
            “{log.listName}” List
          </td>
          <td>Rs.{log.amount}</td>
        </tr>
      ) : (
        <tr key={`empty-${index}`}>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
        </tr>
      )
    )
  ) : (
    [...Array(5)].map((_, i) => (
      <tr key={`empty-${i}`}>
        <td colSpan="2" className="text-center text-gray-500">
          {i === 0 ? "No reimbursements found" : ""}
        </td>
      </tr>
    ))
  )}
</tbody>

            </table>
          </div>
        </div>
      </div>

      {/* Expenses this week */}
      <div>
        <h1 className="text-[16px] text-[#662caa] font-light mb-3">Expenses This Week</h1>
        <div className="outer-box">
          <ChartComponent />
        </div>
      </div>
    </div>
  );
};

export default PendingRefur;
