import { useEffect, useState } from "react";
import { supabase } from "../../supabase/SupaBaseClient";
import {Search } from "lucide-react"
import RecentActivity from "./recent/RecentActivity";
import PendingRefur from "./recent/PendingRefur";

export default function HomePage() {
  const [userName, setUserName] = useState("");


  const buttons = [
  { id: 1, label: "Create List", icon: "/home/list.png", onClick: () => console.log("Create List clicked") },
  { id: 2, label: "All List", icon: "/sidebar/bullets.png", onClick: () => console.log("All List clicked") },
  { id: 3, label: "Team", icon: "/home/team.png", onClick: () => console.log("Team clicked") },
  { id: 4, label: "Report", icon: "/home/report.png", onClick: () => console.log("Report clicked") },
];

 useEffect(() => {
  const fetchUser = async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error("Error fetching user:", error.message);
      return;
    }
    if (data.user) {
      const fullName = data.user.user_metadata?.name || data.user.email;
      const firstName = fullName.split(" ")[0];
      setUserName(firstName);
    }
  };

  fetchUser();
}, []);

  return (
    <div>
     <div className="flex justify-between items-center gap-5 -mt-7 ml-4">

     <div className="flex  items-center gap-1">      
     <p className="text-[28px] font-semibold"> Hi ! {userName}, </p>
     <p className="font-normal text-[20px] text-customPurple mt-2">  how do we help you today ? </p>

<div className="relative flex items-center mt-7 ml-10 mb-5 max-w-[306px]">
  <Search
    strokeWidth={2}
    className="absolute left-3 text-gray-400 cursor-pointer h-[15px] w-[15px]"
    onClick={() => console.log("Search clicked")}
  />
  <input
    type="text"
    className="w-[306px] h-[32px] pl-10 pr-3 text-sm font-normal rounded-full text-gray-800 border border-gray-300 placeholder-[#333333CC] focus:outline-none focus:border-gray-400"
  />
</div>
   </div>

   <div >
    <img src="/list/bell.png" className="h-[40px] w-auto" />
   </div>


    

     </div>
  
     
     <div className="flex flex-row gap-3 mx-4">
  {buttons.map((btn) => (
    <div
      key={btn.id}
      className="flex justify-center items-center rounded-full gap-2 border border-gray-300 w-[128px] h-[32px] text-[13px] font-medium cursor-pointer"
      onClick={btn.onClick}
    >
      <img src={btn.icon} alt={btn.label} className="w-[17px] h-auto" />
      <p>{btn.label}</p>
    </div>
  ))}
</div>

       {/* Recent List And  Activity  */}
 
        <RecentActivity/>
       <div className="-mt-3">
         <PendingRefur />
       </div>
    </div>
  );
}


