import { useEffect, useState } from "react";
import { supabase } from "../../supabase/SupaBaseClient";
import {Search } from "lucide-react"

export default function HomePage() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        console.error("Error fetching user:", error.message);
        return;
      }
      if (data.user) {
        // Default is email unless you stored a "name" in user_metadata
        const name = data.user.user_metadata?.name || data.user.email;
        setUserName(name);
      }
    };

    fetchUser();
  }, []);

  return (
    <div>
     <div className="flex justify-start items-center gap-2">
           
     <p className="text-[28px] font-semibold"> Hi ! {userName}, </p>
     <p className="font-light text-[20px] text-customPurple mt-2">  how do we help you today ? </p>
    <p className="">
         <Search size={20} className="" color="#969292" strokeWidth={1.5} /> </p>
      <input type="text"  className="input  w-[306px] h-[32px] rounded-full" /> 
     </div>
  
  


    </div>
  );
}


