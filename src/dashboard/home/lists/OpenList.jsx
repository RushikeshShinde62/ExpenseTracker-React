import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase/SupaBaseClient";
import { Link } from "react-router-dom";
import ListDetails from "./ListDetails";
import TeamMembersModal from "./modal/TeamMembersModal";
import AddPeopleModal from "./modal/AddPeopleModal";
import TeamAvatars from "./modal/TeamAvatars";
import ExportButtons from "./excel/ExportButtons";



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
  if (listId) {
    fetchListData();
    fetchTeamMembers(); // 👈 Load team members as soon as list loads
  }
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
        .select("id, amount, created_at, expense_date, details, user_id, cat_id, list_name")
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

const handleRemoveMembers = async (userIds) => {
  try {
    if (userIds.length === 0) return;

    // 1️⃣ Find team_ids in list_shares for these members
    const { data: teamsToDelete, error: fetchError } = await supabase
      .from('teams')
      .select('id')
      .in('m_id', userIds);

    if (fetchError) throw new Error(fetchError.message);

    const teamIds = teamsToDelete.map(t => t.id);

    if (teamIds.length === 0) return;

    // 2️⃣ Delete from list_shares where list_id = listId and team_id IN teamIds
    const { error } = await supabase
      .from('list_shares')
      .delete()
      .eq('list_id', listId)
      .in('team_id', teamIds);

    if (error) throw new Error(error.message);

    // 3️⃣ Update UI
    setTeamMembers(prev =>
      prev.filter(member => !userIds.includes(member.user_id))
    );
    window.location.reload();
  } catch (err) {
    console.error("❌ Failed to remove members:", err.message);
  }
};




  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb bar */}
      <div className="flex justify-between -mt-[21px] -ml-8 border border-b-[#E4E4E4] items-center h-[60px] bg-white w-[calc(99vw-70px)] border-t border-l border-b border-r-0">
        <div className="flex gap-3 mx-11 mt-1 text-[15px]">
          <Link to="/app/home">
          <p onClick={() => setActivePage("home")} className="font-light text-[#4B5563] text-sm cursor-pointer">Home</p>
          </Link>
          <img src="/list/arrow.png" className="h-[10px] w-auto mt-1" alt="arrow" />
          <Link to="/app/bullets">
          <p onClick={handleListclick} className="font-light text-[#4B5563] text-sm cursor-pointer">Lists</p>
          </Link>
          <img src="/list/arrow.png" className="h-[10px] w-auto mt-1" alt="arrow" />
          <p className="font-semibold text-[#4b5563]">{list.name}</p>
        </div>
        <div>
          <img src="/list/bell.png" className="h-[40px] w-auto mr-6 align-center" alt="bell" />
        </div>
      </div>

      {/* Title + Status + Avatars */}
<div className="flex justify-between items-center p-4">
  {/* Left: List name + status */}
  <div className="flex gap-3 items-center font-semibold h-[32px]">
    <h1 className="text-[28px] text-[#1A1F2C]">{list.name} -</h1>
    <p className="bg-[#662CAA26] text-customPurple w-[110px] h-[30px] text-center rounded-md text-[18px] opacity-100">
      Active
    </p>
  </div>

  {/* Right: Avatars row */}
<TeamAvatars
  teamMembers={teamMembers}
  setShowTeam={setShowTeam}
  setShowAddPeople={setShowAddPeople}
  teamList={teamList}
  fetchTeams={fetchTeams}
/>

</div>

      {/* Stats */}
      <div className='flex items-center gap-20 p-4'>
        <div className='flex gap-2 text-[#4B5563]'>
          <p className='text-[15px]'>Total Cash :</p>
          <p className='font-semibold'>Rs {list.totalSpent ? Number(list.totalSpent).toLocaleString() : 0}/-</p>
        </div>
        <div className='flex gap-2 text-[#4B5563]'>
          <p className='text-[15px]'>Budget :</p>
          <p className='font-semibold'>Rs {list.budget ? Number(list.budget).toLocaleString() : 0}/-</p>
        </div>
      </div>

      <div className='flex items-center gap-20 ml-4'>
        <div className='flex gap-2 text-[#4B5563]'>
          <p className='text-[15px]'>Dated :</p>
          <p>{list.created_at ? new Date(list.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "—"}</p>
        </div>
        <div className='flex gap-2 font-normal text-[#4B5563]'>
          <p className='text-[15px] text-semibold'>Last Added :</p>
          <p>{list.lastAdded ? new Date(list.lastAdded).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "—"}</p>
        </div>
      </div>
      <ExportButtons data={expenses} filename={list.name} />





  <div className="flex flex-row gap-4 px-4 mt-3">
  <div className="flex flex-row gap-4 px-4 mt-3">
</div>

</div>

<TeamMembersModal
  show={showTeam}
  onClose={() => setShowTeam(false)}
  teamMembers={teamMembers}
  loading={teamLoading}
  error={teamError}
  onRemove={handleRemoveMembers}
/>


<AddPeopleModal
  show={showAddPeople}
  onClose={() => setShowAddPeople(false)}
  onAdd={handleAddPeople}
  loading={addLoading}
  error={addError}
  teamList={teamList}
  selectedTeams={selectedTeams}
  setSelectedTeams={setSelectedTeams}
/>



      {/* Purple line */}
      <div className='max-w-full mx-4 bg-[#662CAA4D] h-[1px]'></div>

      <ListDetails expenses={expenses} list={list} />

    </div>
  );
};

export default OpenList;
