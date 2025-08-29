import React, { useEffect, useState } from "react";
import { supabase } from "/01 MY DATA/kritrim/New folder (2)/vyay-frontend/src/supabase/SupaBaseClient"; 
import Btn1 from "../../../components/buttons/Btn1";

const RecentActivity = () => {
  const [expenses, setExpenses] = useState([]);
  const [expenseLogs, setExpenseLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  // UseEffect for calling functions
  useEffect(() => {
    fetchExpenses();
    fetchRecentActivity();
  }, []);

  // Fetch Expenses
  const fetchExpenses = async () => {
  try {
    // ✅ Get the logged-in user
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
      setExpenses([]); // clear state if no user
      return;
    }

    // ✅ Fetch only expenses for the logged-in user
    const { data, error } = await supabase
      .from("lists")
      .select("id, name, total")
      .eq("user_id", user.id) // filter by user_id
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching expenses:", error.message);
    } else {
      setExpenses(data || []);
    }
  } catch (err) {
    console.error("Unexpected error fetching expenses:", err);
  }
};

  // Fetch Recent Activity
  // More efficient approach with a single query using JOIN:

const fetchRecentActivity = async () => {
  try {
    setLoading(true);

    // Single query with JOIN to get expenses and profiles data
    const { data: expenses, error } = await supabase
      .from("expenses")
      .select(`
        id, 
        amount, 
        details, 
        list_name, 
        created_at,
        user_id
        )
      `)
      .order("created_at", { ascending: false });

      const { data: profiles } = await supabase.from("profiles").select("*");

    if (error) {
      console.error("Error fetching expenses:", error.message);
      return;
    }

    // Format logs with usernames from profiles
    const formattedLogs = expenses.map((expense) => {
  const createdAt = new Date(expense.created_at);
  const timeString = createdAt
    .toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    })
    .replace(":", ".");

  // 🔑 Find the matching profile for this expense.user_id
  const profile = profiles.find((p) => p.user_id === expense.user_id);

    if (!profile) {
      // no matching profile → skip this expense
      return null;
    }

    return {
      id: expense.id,
      time: timeString,
      mainMessage: `${profile.username} logged Rs.${expense.amount}/-`,
      subMessage: ` For "${expense.details || "Expense"}" in "${expense.list_name || "Default"}" list`,
    };
  }).filter((log) => log !== null);



    setExpenseLogs(formattedLogs);
  } catch (err) {
    console.error("Error fetching expenses:", err);
  } finally {
    console.log("Fetch complete");
    setLoading(false);
  }
};

  return (
    <>
      <div className="flex flex-col justify-start lg:flex-row lg:justify-between gap-14 3xl:w-[1400px] p-5">
        {/* Recent List */}
        <div> 
          <div className="flex justify-between max-w-[568px] items-center mb-3">
            <h1 className="text-[16px] text-[#662caa] font-light">Recent List</h1>
            <Btn1 />
          </div>

          <div className="overflow-x-auto">
            <table className="table border-2 border-[#e0d5ee] w-[567px]">
              <thead>
                <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                  <th>Recent List</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody className="bg-white">
               {expenses.length > 0 ? (
                  [...expenses, ...Array(Math.max(0, 5 - expenses.length)).fill(null)].map(
                    (expense, index) =>
                      expense ? (
                        <tr key={expense.id}>
                          <td>{expense.name}</td>
                          <td>{expense.total}</td>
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
                       <td colSpan="2" className="text-center text-gray-500">
                         {i === 0 ? "No expenses found" : ""}
                       </td>
                     </tr>
                   ))
                 )}
                </tbody>
              </table>
            </div>
          </div>

        {/* Recent Activity */}
        <div>
          <div className="flex justify-between max-w-[628px] items-center mb-3">
            <h1 className="text-[16px] text-[#662caa] font-light">Recent Activity</h1>
            <Btn1 />
          </div>

          <div className="overflow-x-auto">
            <table className="table table-fixed border-2 border-[#e0d5ee] w-[630px]">
              <thead>

                <tr className="bg-[#f3eef8] text-[14px] font-semibold">
                  <th>Time</th>
                  <th>Activity</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {loading ? (
                  <tr>
                    <td colSpan={2} className="text-center text-gray-500 h-[200px]">
                      Loading...
                    </td>
                  </tr>
                ) : expenseLogs.length > 0 ? (
                  [...expenseLogs, ...Array(Math.max(0, 4 - expenseLogs.length)).fill(null)].map(
                    (log, index) =>
                      log ? (
                        <tr key={log.id}>
                          <td className="text-[13px] font-medium">{log.time}</td>
                          <td className="text-[13px]">
                            {log.mainMessage}{log.subMessage}
                          </td>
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
                      <td colSpan={2} className="text-center text-gray-500 h-[200px]">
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
