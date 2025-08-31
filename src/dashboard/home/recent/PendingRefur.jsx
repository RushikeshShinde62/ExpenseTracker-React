import React, { useEffect, useState } from "react";
import { supabase } from "/01 MY DATA/kritrim/New folder (2)/vyay-frontend/src/supabase/SupaBaseClient"; 
import Btn1 from "../../../components/buttons/Btn1";
import ChartComponent from "../../../components/chart/ChartComponent";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const PendingRefur = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPendingReimbursements();
  }, []);

  const fetchPendingReimbursements = async () => {
    try {
      setLoading(true);

      // ✅ Get logged-in user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        console.error("Error fetching user:", userError.message);
        return;
      }

      if (!user) {
        console.error("No authenticated user found");
        setLogs([]);
        return;
      }

      // ✅ Fetch expenses for this user
      const { data: expenses, error } = await supabase
        .from("expenses")
        .select(`
          id,
          amount,
          list_name,
          user_id,
          created_at
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      const { data: profiles } = await supabase.from("profiles").select("*");

      if (error) {
        console.error("Error fetching reimbursements:", error.message);
        return;
      }

      // NOTE: Data mapping intentionally disabled
      const formatted = [];

      // Uncomment this if you want to display data
      // expenses.forEach((row) => {
      //   const profile = profiles.find((p) => p.user_id === row.user_id);
      //   if (profile) {
      //     formatted.push({
      //       id: row.id,
      //       username: profile.username,
      //       listName: row.list_name || "Default",
      //       amount: row.amount,
      //     });
      //   }
      // });

      setLogs(formatted);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 flex-col lg:flex-row flex justify-between mb-3">
      {/* ==================== Pending Reimbursements Table ==================== */}
      <div>
        <div className="flex justify-between w-[630px] items-center mb-3">
          <h1 className="text-[16px] text-[#662caa] font-light">Pending Reimbursements</h1>
          <Btn1 />
        </div>

        <div className="overflow-x-auto">
          <table className="table table-fixed border-2 border-[#e0d5ee] w-[647px]">
            <thead>
              <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                <th>Name</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {loading ? (
                // ✅ Skeleton loader when fetching
                [...Array(5)].map((_, i) => (
                  <tr key={`skeleton-${i}`}>
                    <td className="px-4 py-3">
                      <Skeleton height={20} />
                    </td>
                    <td className="px-4 py-3">
                      <Skeleton height={20} />
                    </td>
                  </tr>
                ))
              ) : logs.length > 0 ? (
                // ✅ Data rows (currently disabled since formatted = [])
                [...logs.slice(0, 4), ...Array(Math.max(0, 5 - logs.length)).fill(null)].map(
                  (log, index) =>
                    log ? (
                      <tr key={log.id}>
                        <td>
                          {log.username} <br />“{log.listName}” List
                        </td>
                        <td>Rs.{log.amount}</td>
                      </tr>
                    ) : (
                      <tr key={`empty-${index}`}>
                        <td className="h-[40px]">&nbsp;</td>
                        <td className="h-[40px]">&nbsp;</td>
                      </tr>
                    )
                )
              ) : (
                // ✅ No reimbursements found message + placeholder rows
                [...Array(5)].map((_, i) => (
                  <tr key={`empty-${i}`}>
                    <td colSpan="2" className="text-center text-gray-500 h-[54px]">
                      {i === 0 ? "No reimbursements found!!!" : ""}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ==================== Expenses This Week Chart ==================== */}
      <div>
        <h1 className="text-[16px] text-[#662caa] font-light mb-3">
          Expenses This Week
        </h1>
        <div className="outer-box">
          <ChartComponent />
        </div>
      </div>
    </div>
  );
};

export default PendingRefur;
