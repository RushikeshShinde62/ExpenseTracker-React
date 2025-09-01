import React, { useEffect, useState } from "react";
import { supabase } from "/01 MY DATA/kritrim/New folder (2)/vyay-frontend/src/supabase/SupaBaseClient"; 
import Btn1 from "../../../components/buttons/Btn1";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'


const RecentActivity = () => {
  const [expenses, setExpenses] = useState([]);
  const [expenseLogs, setExpenseLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchExpenses();
    fetchRecentActivity();
  }, []);

  // Fetch Expenses
  const fetchExpenses = async () => {
    try {
      setLoading(true);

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
        setExpenses([]);
        return;
      }

      const { data, error } = await supabase
        .from("lists")
        .select("id, name, total, user_id")
        .eq("user_id", user.id)   // ✅ filter by logged in user
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching expenses:", error.message);
      } else {
        setExpenses(data || []);
      }
    } catch (err) {
      console.error("Unexpected error fetching expenses:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Recent Activity
  const fetchRecentActivity = async () => {
  try {
    setLoading(true);

    // ✅ get the logged in user here as well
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
      setExpenseLogs([]);
      return;
    }

    const { data: expenses, error } = await supabase
      .from("expenses")
      .select(`
        id, 
        amount, 
        details, 
        list_name, 
        created_at,
        user_id
      `)
      .eq("user_id", user.id)   // ✅ now works (user is defined)
      .order("created_at", { ascending: false });

    const { data: profiles } = await supabase.from("profiles").select("*");

    if (error) {
      console.error("Error fetching expenses:", error.message);
      return;
    }

    const formattedLogs = (expenses || [])
      .map((expense) => {
        const createdAt = new Date(expense.created_at);

        // ✅ dd-MonthName-YYYY
        const day = String(createdAt.getDate()).padStart(2, "0");
        const month = createdAt.toLocaleString("en-US", { month: "short" }); 
        // use "long" if you want full name like "August"
        const year = createdAt.getFullYear();
        const dateString = `${day}-${month}-${year}`;

        const profile = profiles.find((p) => p.user_id === expense.user_id);
        if (!profile) return null;

        return {
          id: expense.id,
          time: dateString, // ✅ replaced with formatted date
          mainMessage: (
            <>
              {profile.username} logged{" "}
              <span className="text-purple-600">Rs.{expense.amount}</span> /-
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
      .filter((log) => log !== null);

    setExpenseLogs(formattedLogs);
  } catch (err) {
    console.error("Error fetching expenses:", err);
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <div className="flex flex-col justify-start lg:flex-row lg:justify-between gap-14 3xl:w-[1400px] p-5">
        {/* Recent List */}
        <div>
          <div className="flex justify-between w-[630px] items-center mb-3">
            <h1 className="text-[16px] text-[#662caa] font-light">Recent List</h1>
            <Btn1 />
          </div>

          <div className="overflow-x-auto">
            {/* <div className="max-h-[280px] overflow-y-auto"> */}
              <table className="table border-2 border-[#e0d5ee] w-[647px] h-[287px]">
                <thead>
                  <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                    <th className="text-left">Recent List</th>
                    <th className="text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {expenses.length > 0 ? (
                    [...expenses, ...Array(Math.max(0, 5 - expenses.length)).fill(null)].map(
                      (expense, index) =>
                        expense ? (
                          <tr key={expense.id} >
                            <td className="text-left">{expense.name}</td>
                            <td className="text-right">Rs.{expense.total}</td>
                          </tr>
                        ) : (
                          <tr key={`empty-${index}`}>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                          </tr>
                        )
                    )
                  ) : (
                    [...Array(4)].map((_, i) => (
                      <tr key={`empty-${i}`}>
                        <td className="text-center text-gray-500 px-4 py-2">
                          <Skeleton height={21} />
                        </td>
                        <td className="text-center text-gray-500 px-4 py-2">
                          <Skeleton height={21} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            {/* </div> */}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
            <div className="flex justify-between w-[630px] items-center mb-3">
              <h1 className="text-[16px] text-[#662caa] font-light">Recent Activity</h1>
              <Btn1 />
            </div>

            <div className="overflow-x-auto">
              <table className="table border-2 border-[#e0d5ee] w-[630px]">
                <tbody className="bg-white">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <tr key={`skeleton-${i}`}>
                        <td className="px-1 py-2">
                          <Skeleton height={25} />
                        </td>
                        <td className="px-4 py-2">
                          <Skeleton height={25} />
                        </td>
                      </tr>
                    ))
                  ) : expenseLogs.length > 0 ? (
                    [...expenseLogs.slice(0, 5), ...Array(Math.max(0, 5 - expenseLogs.length)).fill(null)].map(
                      (log, index) =>
                        log ? (
                          <tr key={log.id} className="text-sm border border-[#e0d5ee]">
                            <td className="px-4 py-2 text-[13px] font-medium">{log.time} <br /> &nbsp;</td>
                            <td className="px-4 py-2 text-[13px]">
                              {log.mainMessage}
                              <br />
                              {log.subMessage}
                            </td>
                          </tr>
                        ) : (
                          <tr key={`empty-${index}`} className="text-sm">
                            <td className="px-4 py-2">&nbsp;</td>
                            <td className="px-4 py-2">&nbsp;</td>
                          </tr>
                        )
                    )
                  ) : (
                    [...Array(5)].map((_, i) => (
                      <tr key={`empty-${i}`} className="text-sm">
                        <td colSpan={2} className="text-center text-gray-500 px-4 py-2">
                          {i === 0 ? "No recent activity found" : ""}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
    </>
  );
};

export default RecentActivity;
