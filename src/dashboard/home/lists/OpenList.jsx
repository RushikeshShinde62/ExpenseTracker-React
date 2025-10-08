import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import { Link } from "react-router-dom";

const OpenList = ({ handleListclick, setActivePage, listId }) => {
  const [list, setList] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  const [showTeam, setShowTeam] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamLoading, setTeamLoading] = useState(false);
  const [teamError, setTeamError] = useState(null);

const [showAddPeople, setShowAddPeople] = useState(false);
const [teamList, setTeamList] = useState([]);
const [selectedTeams, setSelectedTeams] = useState([]);
const [addLoading, setAddLoading] = useState(false);
const [addError, setAddError] = useState(null);


  useEffect(() => {
    if (listId) fetchListData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listId]);

const fetchTeamMembers = async () => {
  setTeamLoading(true);
  setTeamError(null);

  try {
  // 1️⃣ Get all teams associated with this list
  const { data: listShareData, error: listShareError } = await supabase
    .from('list_shares')
    .select('team_id')
    .eq('list_id', listId);

  if (listShareError) throw new Error(listShareError.message);
  if (!listShareData || listShareData.length === 0) {
    throw new Error('No team associated with this list');
  }

  const teamIds = listShareData.map(row => row.team_id).filter(Boolean);

  // 2️⃣ Fetch all members for all these teams
  const { data: teamRows, error: teamError } = await supabase
    .from('teams')
    .select('m_id, designation')
    .in('id', teamIds); // fetch all team members for these team IDs

  if (teamError) throw new Error(teamError.message);
  if (!teamRows || teamRows.length === 0) {
    setTeamMembers([]);
    return;
  }

  // 3️⃣ Collect all valid member IDs
  const memberIds = teamRows.map(t => t.m_id).filter(Boolean);

  let profiles = [];
  if (memberIds.length > 0) {
    const { data: profileData, error: profError } = await supabase
      .from('profiles')
      .select('user_id, username')
      .in('user_id', memberIds);

    if (profError) throw new Error(profError.message);
    profiles = profileData || [];
  }

  // 4️⃣ Merge team rows with profile info
  const enrichedMembers = teamRows.map(t => {
    const profile = profiles.find(p => p.user_id === t.m_id);
    return {
      user_id: t.m_id || null,
      username: profile?.username || '—',
      designation: t.designation || '—',
    };
  });

  setTeamMembers(enrichedMembers);

} catch (err) {
  console.error("❌ fetchTeamMembers error:", err.message);
  setTeamError(err.message);
  setTeamMembers([]);
} finally {
  setTeamLoading(false);
}

};

// 
const fetchTeams = async () => {
  setAddLoading(true);
  setAddError(null);
  try {
    // ✅ Get current user (the org owner)
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) throw new Error("User not authenticated");

    // ✅ Fetch all team members in this org (where owner_id = current user)
    const { data, error } = await supabase
      .from("teams")
      .select("id, m_id, designation, profiles:profiles!teams_m_id_fkey(user_id, username)")
      .eq("owner_id", user.id)
      .not("m_id", "is", null);

    if (error) throw new Error(error.message);

    const formatted = data.map((row) => ({
      team_id: row.id,
      user_id: row.m_id,
      username: row.profiles.username,
      designation: row.designation || "—",
    }));

    setTeamList(formatted);
  } catch (err) {
    console.error("❌ fetchTeams error:", err.message);
    setAddError(err.message);
  } finally {
    setAddLoading(false);
  }
};

// insert function
const handleAddPeople = async () => {
  if (selectedTeams.length === 0) return;
  setAddLoading(true);
  setAddError(null);

  try {
    const inserts = selectedTeams.map((teamId) => ({
      list_id: listId,
      team_id: teamId,
    }));

    // Use upsert with conflict target to avoid duplicate errors
    const { error } = await supabase
      .from("list_shares")
      .upsert(inserts, { onConflict: ['list_id', 'team_id'] });

    if (error) throw new Error(error.message);

    setShowAddPeople(false);
    setSelectedTeams([]);
    await fetchTeamMembers(); // refresh existing list members
  } catch (err) {
    console.error("❌ handleAddPeople error:", err.message);
    setAddError(err.message);
  } finally {
    setAddLoading(false);
  }
};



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

  <div className="flex flex-row gap-4 px-4 mt-3">
  <button
    onClick={() => {
      setShowTeam(!showTeam);
      if (!showTeam && teamMembers.length === 0) fetchTeamMembers();
    }}
    className="bg-purple-200 hover:bg-purple-300 text-[#4b5563] px-4 py-2 rounded-md"
  >
    Added People
  </button>

  <button
    onClick={() => {
      setShowAddPeople(true);
      if (teamList.length === 0) fetchTeams();
    }}
    className="bg-purple-200 hover:bg-purple-300 text-[#4b5563] px-4 py-2 rounded-md"
  >
    Add People
  </button>
</div>

{showTeam && (
  <div className="absolute bg-white border mt-2 rounded shadow p-4 z-20 w-[300px]">
    <h3 className="font-semibold text-md mb-2 text-[#4b5563]">Team Members</h3>
    {teamLoading && <p>Loading...</p>}
    {teamError && <p className="text-red-500">{teamError}</p>}
    <ul>
      {teamMembers.map((member) => (
        <li key={member.user_id} className="py-1 border-b text-gray-700">{member.username}</li>
      ))}
      {teamMembers.length === 0 && !teamLoading && !teamError && (
        <li className="text-gray-400">No members</li>
      )}
    </ul>
    <button className="mt-3 text-sm underline text-purple-600" onClick={() => setShowTeam(false)}>
      Close
    </button>
  </div>
)}

{showAddPeople && (
  <div className="absolute bg-white border mt-2 rounded shadow p-4 z-30 w-[350px]">
    <h3 className="font-semibold text-md mb-2 text-[#4b5563]">Select Users to Add</h3>

    {addLoading && <p>Loading...</p>}
    {addError && <p className="text-red-500">{addError}</p>}

    <div className="max-h-[250px] overflow-y-auto">
      {teamList.map((member) => (
        <label key={member.team_id} className="flex items-center gap-2 py-1">
          <input
            type="checkbox"
            checked={selectedTeams.includes(member.team_id)}
            onChange={() =>
              setSelectedTeams((prev) =>
                prev.includes(member.team_id)
                  ? prev.filter((id) => id !== member.team_id)
                  : [...prev, member.team_id]
              )
            }
          />
          <span className="text-gray-700">{member.username}</span>
          <span className="text-gray-400 text-xs ml-auto">{member.designation}</span>
        </label>
      ))}

      {teamList.length === 0 && !addLoading && (
        <p className="text-gray-400">No team members found</p>
      )}
    </div>

    <div className="flex justify-end gap-3 mt-3">
      <button
        onClick={() => setShowAddPeople(false)}
        className="text-sm underline text-gray-500"
      >
        Cancel
      </button>
      <button
        onClick={handleAddPeople}
        disabled={addLoading || selectedTeams.length === 0}
        className="bg-purple-200 hover:bg-purple-300 text-[#4b5563] px-3 py-1 rounded-md text-sm"
      >
        {addLoading ? "Adding..." : "Add"}
      </button>
    </div>
  </div>
)}



      {/* Purple line */}
      <div className='max-w-full mx-4 mt-3 bg-[#cfbee3] h-[1px]'></div>

      {/* Two-column layout */}
      <div className='flex items-center gap-5'>
        {/* LEFT: Table */}
        <div className="overflow-x-auto p-4 mt-6">
          <table className="table-fixed border border-[#e0d5ee] w-[762px] h-[514px]">
            <thead>
              <tr className="bg-[#f3eef8] text-[14px] h-[40px] text-[#4b5563] font-semibold">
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
