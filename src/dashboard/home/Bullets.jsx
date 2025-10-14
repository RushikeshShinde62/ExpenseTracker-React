import { Search } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom"; // ✅ added useParams
import ListsCard from "../../components/cards/ListsCard";
import ClosedCard from "../../components/cards/ClosedCard";
import OpenList from "../../dashboard/home/lists/OpenList";
import { supabase } from "@/supabase/SupaBaseClient";
import AddUser from "./AddUser";

const Bullets = ({ setActivePage }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showOpenList, setShowOpenList] = useState(false);
  const [selectedListId, setSelectedListId] = useState(null);
  const [activeCount, setActiveCount] = useState(0);
  const [totalCash, setTotalCash] = useState(0);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, name: "Vishal Dharankar", avatar: "/list/profile2.png" },
    { id: 2, name: "Vishal Dharankar", avatar: "/list/profile2.png" },
    { id: 3, name: "Vishal Dharankar", avatar: "/list/profile2.png" },
  ]);

  const menuRef = useRef(null);
  const location = useLocation();
  const { listId } = useParams(); // ✅ NEW: get listId from URL

  // ✅ Fetch current logged-in user's ID
  useEffect(() => {
    const getCurrentUser = async () => {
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
        return;
      }

      setCurrentUserId(user.id);
      console.log("Current User ID:", user.id);
    };

    getCurrentUser();
  }, []);

  // ✅ Sync with URL — works for both programmatic & manual navigation
  useEffect(() => {
    if (listId) {
      setSelectedListId(listId);
      setShowOpenList(true);
    } else {
      setShowOpenList(false);
      setSelectedListId(null);
    }
  }, [listId]);

  const toggleMenu = () => {
    setShowMenu((prev) => !prev);
  };

  const handleListClick = (listId) => {
    setSelectedListId(listId);
    setShowOpenList(true);
  };

  const handleAddPeopleClick = () => {
    console.log("Add People Clicked");
    setShowAddUserModal(true);
  };

  const handleSaveUser = (newUserData) => {
    console.log("New User Added from Edge Function:", newUserData);
    const newUser = {
      id: users.length + 1,
      name: newUserData.username || newUserData.name,
      avatar: "/list/profile2.png",
      email: newUserData.email,
      designation: newUserData.designation,
    };
    setUsers((prevUsers) => [...prevUsers, newUser]);
    setShowAddUserModal(false);
  };

  const handleCancelAddUser = () => {
    setShowAddUserModal(false);
  };

  // ✅ Fetch list count + total cash
  useEffect(() => {
    const fetchListStats = async () => {
      try {
        const { data, error } = await supabase.from("lists").select("id, budget");
        if (error) throw error;

        setActiveCount(data.length);
        const total = data.reduce((acc, item) => acc + (item.budget || 0), 0);
        setTotalCash(total);
      } catch (err) {
        console.error("Error fetching list stats:", err.message);
      }
    };

    fetchListStats();
  }, []);

  return (
    <div>
      {!showOpenList ? (
        <>
          {/* ===== HeaderBar ===== */}
          <div className="flex justify-between -mt-[21px] -ml-8 border-b-2 items-center h-[60px] bg-white lg:w-[calc(100vw-70px)]">
            <div className="flex gap-3 mx-11 mt-1 text-[15px]">
              <Link to="/app/home">
                <p
                  onClick={() => setActivePage("home")}
                  className="font-light text-[#4B5563] cursor-pointer"
                >
                  Home
                </p>
              </Link>
              <img
                src="/list/arrow.png"
                className="h-[10px] w-auto mt-1"
                alt="arrow"
              />
              <Link to="/app/bullets">
                <p className="font-semibold text-[#4B5563]">Lists</p>
              </Link>
            </div>
            <div>
              <img src="/list/bell.png" className="h-[40px] w-auto mr-6" />
            </div>
          </div>

          <div className="flex items-center justify-between w-full p-3 gap-3">
            {/* Left side: Title + Search */}
            <div className="flex items-center gap-3">
              <h1 className="text-[28px] font-semibold -ml-3">Lists</h1>
              <div className="relative flex items-center max-w-[306px] w-full">
                <Search
                  strokeWidth={2}
                  className="absolute left-3 text-[#b194d3] cursor-pointer h-[15px] w-[15px]"
                  onClick={() => console.log("Search clicked")}
                />
                <input
                  type="text"
                  className="w-full h-[32px] pl-10 pr-3 text-sm font-normal rounded-full text-gray-800 border border-gray-200 placeholder-[#333333CC] focus:outline-none focus:border-gray-400"
                />
              </div>
            </div>

            {/* Right side: Icons */}
            {/* Right side: Icons */}
            <div className="flex items-center gap-3">
              <img src="/list/filter.png" className="h-[20px] w-auto" style={{ filter: "brightness(0)" }} />
              <img src="/list/dashboard.png" className="h-[20px] w-auto" style={{ filter: "brightness(0)" }}  />
              <img src="/list/group (2).png" className="h-[20px] w-auto" style={{ filter: "brightness(0)" }}  />

              {/* Arrow button with relative wrapper */}
              <div className="relative">
               <img
                 src="/list/arrow (3).png"
                  ref={menuRef}
                  onClick={toggleMenu}
                  className="h-[20px] w-auto cursor-pointer"  
                  style={{ filter: "invert(47%) sepia(86%) saturate(4896%) hue-rotate(258deg) brightness(0) contrast(101%)" }} // purple
                />

                {/* Dropdown menu */}
                { showMenu && (
                  <div className="absolute  right-0 mt-2 w-[151px] h-[194px] rounded-sm border z-30 bg-white text-[#4b5563]   shadow-sm shadow-[#662caa4d]">
                    <div className="flex text-[10px] font-medium p-2">
                      <h1>People </h1> <p> ({users.length}) </p>
                    </div>
                    <div>
                      {users.map((user) => (
                        <div key={user.id} className="flex items-center justify-center mb-3 gap-2">
                          <img src={user.avatar} className="h-[25px] w-auto" />
                          <p className="text-[9px] text-[#4B5563] font-light">{user.name}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-[#662caa4d] h-[1px]  "></div>
                    <div
                      className="flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-100 p-2"
                      onClick={handleAddPeopleClick}
                    >
                      <img src="/list/pluspro.png" className="h-[25px] w-auto " />
                      <p className="text-[9px] text-[#4B5563] font-semibold ">Add People</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>


          {/* ===== Active Cash ===== */}
          <div className=" flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[18px] font-semibold  text-[#662CAA]">
                  Active
                </h1>
                <h1 className="bg-[#662CAA80] rounded-full h-[17px] w-[17px] flex items-center justify-center text-[12px]">
                  {activeCount}
                </h1>
              </div>

              <div className="text-[16px] flex gap-2">
                <div className="font-normal text-gray-600 ">Total Cash :</div>
                <div className="font-semibold text-[#4b5563]">
                  Rs {totalCash}/-
                </div>
              </div>
            </div>
          </div>

          {/* ===== Active Lists ===== */}
          <div className="mt-1">
            <ListsCard onListClick={handleListClick} />
          </div>

          {/* ===== Closed Lists ===== */}
          <div className="flex items-center justify-between mt-3">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[18px] font-semibold text-[#4B5563]">Closed</h1>
                <h1 className="bg-gray-400 rounded-full h-[17px] w-[17px] flex items-center justify-center text-[12px]">
                  1
                </h1>
              </div>

              <div className="text-[16px] flex gap-2">
                <div className="font-normal text-gray-600">Total Cash :</div>
                <div className="font-semibold text-[#4b5563]">Rs 20,000/-</div>
              </div>
            </div>
          </div>

          <div className="mt-1">
            <ClosedCard />
          </div>

          {showAddUserModal && currentUserId && (
            <AddUser
              onSave={handleSaveUser}
              onCancel={handleCancelAddUser}
              ownerUserId={currentUserId}
            />
          )}
        </>
      ) : (
        <OpenList
          listId={selectedListId}
          handleListclick={() => setShowOpenList(false)}
          setActivePage={setActivePage}
        />
      )}
    </div>
  );
};

export default Bullets;