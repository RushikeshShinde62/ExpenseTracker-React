import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import Btn1 from "../../../components/buttons/Btn1";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link } from "react-router-dom";

const RecentActivity = () => {
  const [expenses, setExpenses] = useState([]);
  const [expenseLogs, setExpenseLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchExpenses();
    fetchRecentActivity();
  }, []);

  // ✅ Fetch user's lists
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) return;

      const { data, error } = await supabase
        .from("lists")
        .select("id, name, total, user_id, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!error) setExpenses(data || []);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch recent expense logs
  const fetchRecentActivity = async () => {
    try {
      setLoading(true);
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) return;

      const { data: expensesData, error } = await supabase
        .from("expenses")
        .select("id, amount, details, list_name, list_id, created_at, user_id")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      const { data: profiles } = await supabase.from("profiles").select("*");
      if (error) return console.error(error.message);

      const formattedLogs = (expensesData || [])
        .map((expense) => {
          const createdAt = new Date(expense.created_at);
          const dateString = createdAt.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          });
          const profile = profiles.find((p) => p.user_id === expense.user_id);
          if (!profile) return null;

          return {
            id: expense.id,
            listId: expense.list_id,
            time: dateString,
            mainMessage: (
              <>
                {profile.username} logged <span>Rs.{expense.amount}</span> /-
              </>
            ),
            subMessage: (
              <>
                For <b>"{expense.details || "Expense"}"</b> in{" "}
                <b>"{expense.list_name || "Default"}"</b> list
              </>
            ),
          };
        })
        .filter(Boolean);

      setExpenseLogs(formattedLogs);
    } catch (err) {
      console.error("Error fetching recent activity:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-start lg:flex-row lg:justify-between gap-14 3xl:w-[1400px] p-5">
      {/* ====================== Recent List ====================== */}
      <div>
        <div className="flex justify-between w-[645px] items-center mb-3">
          <h1 className="text-[16px] text-[#4B5563] font-light">Recent List</h1>
          <Btn1 />
        </div>

        <div className="overflow-x-auto">
          <table className="table border-2 border-[#e0d5ee] w-[647px] h-[294px]">
            <thead>
              <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                <th className="text-left text-[17px]">Recent List</th>
                <th className="text-right px-6">Price</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {loading
                ? [...Array(5)].map((_, i) => (
                    <tr key={`skeleton-${i}`}>
                      <td className="text-center">
                        <Skeleton height={21} />
                      </td>
                      <td className="text-center">
                        <Skeleton height={21} />
                      </td>
                    </tr>
                  ))
                : expenses.length > 0
                ? expenses.slice(0, 5).map((expense) => (
                    <tr key={expense.id} className="hover:bg-[#f9f5ff] ">
                      <td className="text-left px-4 text-sm py-2 ">
                        <Link
                          to={`/app/bullets/openList/${expense.id}`}
                          className="text-[#4B5563] hover:text-[#662caa] cursor-pointer"
                        >
                          {expense.name}
                        </Link>
                      </td>
                      <td className="text-right px-6 text-sm py-2">
                        <Link
                          to={`/app/bullets/openList/${expense.id}`}
                          className="text-[#4B5563] hover:text-[#662caa] cursor-pointer"
                        >
                          Rs.{expense.total}
                        </Link>
                      </td>
                    </tr>
                  ))
                : (
                  <tr>
                    <td colSpan="2" className="text-center text-gray-500">
                      No lists available.
                    </td>
                  </tr>
                )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ====================== Recent Activity ====================== */}
      <div>
        <div className="flex justify-between w-[630px] items-center mb-3">
          <h1 className="text-[16px] text-[#4B5563] font-light">Recent Activity</h1>
          <Btn1 />
        </div>

        <div className="overflow-x-auto">
          <table className="table border-2 border-[#e0d5ee] w-[630px]">
            <tbody className="bg-white">
              {loading
                ? [...Array(5)].map((_, i) => (
                    <tr key={`skeleton-${i}`}>
                      <td colSpan={2}>
                        <Skeleton height={25} />
                      </td>
                    </tr>
                  ))
                : expenseLogs.length > 0
                ? expenseLogs.slice(0, 5).map((log) => (
                    <tr
                      key={log.id}
                      className="text-sm border border-[#e0d5ee]"
                    >
                      <td className="px-4 py-2 align-top text-sm">
                        <Link
                          to={`/app/bullets/openList/${log.listId}`}
                          className="text-[#4B5563] hover:text-[#662caa]  cursor-pointer"
                        >
                          {log.time}
                        </Link>
                      </td>
                      <td className="px-4 py-2 text-[13px]">
                        <Link
                          to={`/app/bullets/openList/${log.listId}`}
                          className="text-[#4B5563] text-sm hover:text-[#662caa]  cursor-pointer"
                        >
                          {log.mainMessage}
                          <br />
                          {log.subMessage}
                        </Link>
                      </td>
                    </tr>
                  ))
                : (
                   <>
                    {[...Array(5)].map((_, i) => (
                      <tr key={`empty-${i}`} className="border border-[#e0d5ee]">
                        <td colSpan="2" className="px-4 py-3 text-center text-gray-300">
                          &nbsp; 
                        </td>
                      </tr>
                    ))}
                  </>
                )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
