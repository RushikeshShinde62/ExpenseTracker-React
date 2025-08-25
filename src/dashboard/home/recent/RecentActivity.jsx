import React, { useEffect, useState } from "react";
import { supabase } from "/01 MY DATA/kritrim/New folder (2)/vyay-frontend/src/supabase/SupaBaseClient"; // ✅ adjust import path to your createClient.js
import Btn1 from "../../../components/buttons/Btn1";

const RecentActivity = () => {
  const [expenses, setExpenses] = useState([]);

  // UseEffect for calling functions
    useEffect(() => {
    fetchExpenses()
  }, [])

  // Fetch Expenses
  const fetchExpenses = async () => {
      const { data, error } = await supabase
        .from("expenses")
        .select("*") // select specific columns
       

      if (error) {
        console.log("i am Error fetching expenses:", error.message);
        console.error(error)
      } else {
        console.log("i am Fetched expenses:", data)
        setExpenses(data)
      }
    }


  return (
    <div className="flex flex-col justify-start lg:flex-row lg:justify-between gap-14 3xl:w-[1400px] p-5">
      {/* Recent List (from Supabase) */}
      <div>
        <div className="flex justify-between max-w-[568px] items-center mb-3">
          <h1 className="text-[16px] text-[#662caa] font-light">Recent List</h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="table border-2 border-[#e0d5ee] h-[240px] w-[567px]">
            <thead>
              <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                <th>Product Name</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.details}</td>
                    <td>Rs.{expense.amount}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="text-center text-gray-500">
                    No expenses found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex justify-between  max-w-[628px] items-center mb-3">
          {" "}
          <h1 className="text-[16px] text-[#662caa] font-light">Recent Activity </h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div>
          <div className="overflow-x-auto">
            <table className="table border-2 border-[#e0d5ee] w-[630px] h-[239px]">
              {/* head */}
              <thead>
                <tr className="bg-[#f3eef8] text-[14px] font-semibold">
                  <th>12.00 pm</th>
                  <th>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {/* row 1 */}
                <tr>
                  <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
                </tr>
                {/* row 2 */}
                <tr>
              <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
   </tr>
                {/* row 3 */}
                <tr>
                <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
    </tr>
                {/* row 4 */}

                <tr>
              <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
      </tr>

               
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
