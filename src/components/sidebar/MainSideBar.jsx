import { Menu } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { supabase } from '../../supabase/SupaBaseClient';

const MainSideBar = () => {

      const [userName, setUserName] = useState("");
    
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
            <div className="drawer lg:drawer-open h-full">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content relative w-full flex flex-col items-center justify-start mt-[95px]">
          <label
            htmlFor="my-drawer-2"
            className="bg-customPurple rounded-md p-2 ml-2 mt-2 cursor-pointer max-w-[50px] text-center justify-center flex z-20 text-white drawer-button lg:hidden"
          >
            <Menu />
          </label>
        </div>

        <div className="drawer-side z-30  border-r-2">{/*  for sidebar shadow*/}
          <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
          <ul className="menu p-0 w-80 max-w-[71px] min-h-full bg-white text-base-content  relative z-40">
          
              {/* Main Logo */}

                <img src='/logos/logo.png' className='h-[70px] w-auto' />
  
            {/* User Info */}
                
                <div className='flex flex-col justify-center items-center gap-7 mt-10'>
                <img src='/sidebar/home.png' className='h-[30px] w-auto' />
                <img src='/sidebar/bullets.png' className='h-[30px] w-auto' />
                <img src='/sidebar/teams.png' className='h-[30px] w-auto' />
                <img src='/sidebar/note.png' className='h-[30px] w-auto' />


                <img src='/sidebar/profile.png' className='h-[30px] w-auto mt-52' />
                <p className='-mt-5'>{userName || 'No User Name'}</p>
                </div>

          </ul>
        </div>
      </div>
    </div>
  )
}

export default MainSideBar
