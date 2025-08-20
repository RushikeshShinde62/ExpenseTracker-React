import React, { useState } from 'react'
  import RecentList from './userdetail/RecentList';
import ActiveList from './userdetail/ActiveList';
import CloseList from './userdetail/CloseList';
import ViewAllList from './userdetail/ViewAllList';

const TeamsPageTables = () => {

       const [active, setActive] = useState("View All List");
     
     
     const buttons = [
       { id: 1, label: "View All List" },
       { id: 2, label: "Recent List" },
       { id: 3, label: "Active List" },
       { id: 4, label: "Closed List" },
     ];
     
     
     
       const renderComponent = () => {
         switch (active) {
           case "View All List":
             return <ViewAllList />;
           case "Recent List":
             return <RecentList />;
           case "Active List":
             return <ActiveList />;
           case "Closed List":
             return <CloseList />;
           default:
             return null;
         }
       };
     

  return (
    <div>
   
          <div className="flex flex-row gap-5 mx-4 mt-5">
  {buttons.map((btn) => (
    <div
      key={btn.id}
      className={`flex justify-center items-center rounded-full gap-2 border border-gray-300 w-[128px] h-[32px] text-[13px] font-medium cursor-pointer ${
        active === btn.label ? "bg-[#4b5563] text-white" : ""
      }`}
      onClick={() => setActive(btn.label)}
    >
    
      <p>{btn.label}</p>
    </div>
  ))}
</div>


      {/* component display */}
      <div className="mt-4">{renderComponent()}</div>


    </div>
  )
}

export default TeamsPageTables