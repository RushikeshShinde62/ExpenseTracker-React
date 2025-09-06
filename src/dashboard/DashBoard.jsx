import React from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/supabase/SupaBaseClient";
import HomePage from './home/HomePage';
import MainSideBar from '../components/sidebar/MainSideBar';


const Dashboard = () => {

  
  // logout logic written bellow
  // const navigate = useNavigate();

  // const handleLogout = async () => {
  //   const { error } = await supabase.auth.signOut();
  //   if (error) {
  //     console.error('Logout failed:', error.message);
  //   } else {
  //     navigate('/'); // 👈 redirect back to login or home page
  //   }
  // };

  return (
    <div >
      {/* <h1 className="text-xl font-semibold mb-4">Welcome to Dashboard</h1> */}
  

      {/* ✅ Logout Button */} 
       {/* <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
      >
        Logout
      </button> */}
    

    <div className='flex'>
        <MainSideBar/>
       

        </div>


    </div>
  );
};

export default Dashboard;
