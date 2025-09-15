import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import { Link } from "react-router-dom";

const OpenList = ({ handleListclick, setActivePage, listId }) => {
  const [list, setList] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (listId) fetchListData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listId]);

  const fetchListData = async () => {
    try {
      setLoading(true);
      setErrorMsg(null);

      // Fetch list info
      const { data: listData, error: listError } = await supabase
        .from("lists")
        .select("*")
        .eq("id", listId)
        .single();

      if (listError || !listData) throw new Error(listError?.message || "List not found");

      // Fetch expenses for this list
      const { data: expData, error: expError } = await supabase
        .from("expenses")
        .select("id, amount, created_at, details, user_id, cat_id, list_name")
        .eq("user_id", listData.user_id)
        .eq("list_name", listData.name)
        .order("created_at", { ascending: false });

      if (expError) throw expError;

      // Fetch categories
      const { data: catData, error: catError } = await supabase.from("categories").select("id, name");
      if (catError) throw catError;

      // Fetch profiles
      const { data: profData, error: profError } = await supabase.from("profiles").select("user_id, username");
      if (profError) throw profError;

      // Merge categories & profiles into expenses for display
      const enrichedExpenses = (expData || []).map((exp) => {
        const category = (catData || []).find((c) => c.id === exp.cat_id);
        const profile = (profData || []).find((p) => p.user_id === exp.user_id);
        return {
          ...exp,
          categoryName: category ? category.name : "—",
          username: profile ? profile.username : "—",
        };
      });

      const totalSpent = enrichedExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);
      const lastAdded = enrichedExpenses.length > 0 ? enrichedExpenses[0].created_at : null;

      setList({ ...listData, totalSpent, lastAdded });
      setExpenses(enrichedExpenses);
    } catch (err) {
      console.error("❌ Error fetching list data:", err.message);
      setErrorMsg(err.message);
      setList(null);
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  };

  // === UI ===
  if (loading) return <div className="p-6"><p className="text-gray-600">Loading...</p></div>;
  if (errorMsg) return <div className="p-6"><p className="text-red-500">Error: {errorMsg}</p></div>;
  if (!list) return <div className="p-6"><p className="text-gray-600">List not found</p></div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb bar */}
      <div className="flex justify-between -mt-[21px] -ml-8 border-b-2 items-center h-[60px] bg-white w-[calc(100vw-70px)]">
        <div className="flex gap-3 mx-11 mt-1 text-[15px]">
          <Link to="/app/home">
          <p onClick={() => setActivePage("home")} className="font-normal cursor-pointer">Home</p>
          </Link>
          <img src="/list/arrow.png" className="h-[11px] w-auto mt-2" alt="arrow" />
          <Link to="/app/bullets">
          <p onClick={handleListclick} className="font-semibold text-[#4b5563] cursor-pointer">Lists</p>
          </Link>
          <img src="/list/arrow.png" className="h-[11px] w-auto mt-2" alt="arrow" />
          <p className="font-semibold text-[#4b5563]">{list.name}</p>
        </div>
        <div>
          <img src="/list/bell.png" className="h-[40px] w-auto mr-6" alt="bell" />
        </div>
      </div>

      {/* Title + Status */}
      <div className="flex gap-3 items-center p-4">
        <h1 className="text-[28px] font-semibold">{list.name} -</h1>
        <p className="bg-[#e4dbee] text-customPurple w-[110px] h-[30px] text-center rounded-md text-[18px] font-medium">Active</p>
      </div>

      {/* Stats */}
      <div className='flex items-center gap-20 p-4'>
        <div className='flex gap-2 text-[#4b5563]'>
          <p className='text-[15px]'>Total Cash :</p>
          <p className='font-medium'>Rs {list.totalSpent ? Number(list.totalSpent).toLocaleString() : 0}/-</p>
        </div>
        <div className='flex gap-2 text-[#4b5563]'>
          <p className='text-[15px]'>Budget :</p>
          <p className='font-medium'>Rs {list.budget ? Number(list.budget).toLocaleString() : 0}/-</p>
        </div>
      </div>

      <div className='flex items-center gap-20 ml-4'>
        <div className='flex gap-2 text-[#4b5563] font-normal'>
          <p className='text-[15px]'>Dated :</p>
          <p>{list.created_at ? new Date(list.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "—"}</p>
        </div>
        <div className='flex gap-2 font-normal text-[#4b5563]'>
          <p className='text-[15px]'>Last Added :</p>
          <p>{list.lastAdded ? new Date(list.lastAdded).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "—"}</p>
        </div>
      </div>

      {/* Purple line */}
      <div className='max-w-full mx-4 mt-3 bg-[#cfbee3] h-[1px]'></div>

      {/* Two-column layout */}
      <div className='flex items-center gap-5'>
        {/* LEFT: Table */}
        <div className="overflow-x-auto p-4 mt-6">
          <table className="table-fixed border border-[#e0d5ee] w-[762px] h-[514px]">
            <thead>
              <tr className="bg-black text-[14px] h-[40px] text-[#4b5563] text-white font-semibold">
                <th className="border border-[#e0d5ee]">Date</th>
                <th className="border border-[#e0d5ee]">Category</th>
                <th className="border border-[#e0d5ee]">Amount</th>
                <th className="border border-[#e0d5ee]">Logged By</th>
              </tr>
            </thead>
            <tbody className="bg-white text-[14px] text-[#4b5563]">
              {expenses.length > 0 ? (
                expenses.map((exp) => (
                  <tr key={exp.id} className="text-center">
                    <td className="border border-[#e0d5ee]">{exp.created_at ? new Date(exp.created_at).toLocaleDateString('en-GB') : "—"}</td>
                    <td className="border border-[#e0d5ee]">{exp.categoryName}</td>
                    <td className="border border-[#e0d5ee]">Rs.{exp.amount}</td>
                    <td className="border border-[#e0d5ee]">{exp.username}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">No expenses found</td>
                </tr>
              )}

              {/* empty rows to maintain height */}
              {expenses.length > 0 && expenses.length < 10 && Array.from({ length: 10 - expenses.length }).map((_, i) => (
                <tr key={`empty-${i}`}>
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination footer */}
          <div className="flex justify-end items-center gap-6 mt-4 text-sm cursor-pointer text-[#4b5563]">
            <button>{"<"}</button>
            <span className="px-2 font-semibold">1</span>
            <span>2</span>
            <span>3</span>
            <span>...</span>
            <span>9</span>
            <span>10</span>
            <button>{">"}</button>
          </div>
        </div>

        {/* RIGHT: Details card */}
        <div className="w-[499px] border border-[#e0d5ee] h-[514px]">
          <div className="h-[77px] bg-[#f3eef8] flex justify-between items-center px-7">
            <h2 className="text-[16px] font-semibold text-[#374151]">Details</h2>
            <span className="text-[14px] text-customPurple">
              {expenses[0]?.created_at ? new Date(expenses[0].created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : (list.created_at ? new Date(list.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "—")}
            </span>
          </div>

          <div className="text-[#4b5563] text-[12px] p-7 flex flex-col gap-6">
            <div className="grid grid-cols-3 text-center items-center">
              <span>Amount</span>
              <span>—</span>
              <span className="font-semibold">Rs.{expenses[0]?.amount ?? list.totalSpent ?? 0}/-</span>
            </div>

            <div className="grid grid-cols-3 text-center items-center">
              <span>By User</span>
              <span>—</span>
              <span className="font-semibold">{expenses[0]?.username ?? "—"}</span>
            </div>

            <div className="grid grid-cols-3 text-center items-center">
              <span>Category</span>
              <span>—</span>
              <span className="font-semibold">{expenses[0]?.categoryName ?? "—"}</span>
            </div>

            <div className="grid grid-cols-3 text-center items-center">
              <span>Description</span>
              <span>—</span>
              <span className="font-semibold">{expenses[0]?.details ?? "—"}</span>
            </div>

            <div className="grid grid-cols-3 text-center items-center">
              <span>Type</span>
              <span>—</span>
              <span className="font-semibold">Automatic</span>
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <span>Image</span>
              <div className="border border-[#9ca3af] w-[200px] h-[120px]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenList;
