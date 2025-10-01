import React, { useState } from "react";
import { Search } from "lucide-react";
import TeamsCard from "../../components/cards/TeamsCard";
import OpenTeamDetail from "./teams/OpenTeamDetail";

const Teams = ({setActivePage}) => {
 
    const [displayDetail ,setDisplayDetail] = useState(false);

    const NavigateToDetails = () => {
     setDisplayDetail(true);
    }

    const NaviagteBacktoTeams = () =>{
      setDisplayDetail(false);
    }


  return (
    <div>

     {!displayDetail && ( 

     <>
      {/* HeaderBar */}

      <div className="flex justify-between  -mt-[21px] -ml-8 border-b-2 items-center h-[60px] bg-white lg:w-[calc(100vw-70px)] ">
        <div className="flex gap-3 mx-11 mt-1 text-[15px] ">
          <p 
          onClick={() => setActivePage("home")}
          className="font-normal cursor-pointer ">Home</p>
          <img
            src="/list/arrow.png"
            className="h-[11px] w-auto mt-2"
            alt="arrow"
          />
          <p className="font-semibold text-[#4b5563]">Teams</p>
        </div>
        <div>
          <img src="/list/bell.png" className="h-[40px] w-auto mr-6" />
        </div>
      </div>

      {/* TEAMS AND SEARCHBAR */}

      <div className="flex items-center gap-3">
        <h1 className="text-[28px] font-semibold p-3 "> Teams </h1>
        <div className="relative flex items-center mt-7 mb-5 max-w-[306px]">
          <Search
            strokeWidth={2}
            className="absolute left-3 text-gray-400 cursor-pointer h-[15px] w-[15px]"
            onClick={() => console.log("Search clicked")}
          />
          <input
            type="text"
            className="w-[306px] h-[32px] pl-10 pr-3 text-sm font-normal rounded-full text-gray-800 border border-gray-200 placeholder-[#333333CC] focus:outline-none focus:border-gray-400"
          />
        </div> 
      </div>

            {/* MAIN TEAMS CARDS */}

          <TeamsCard
             displayDetail={displayDetail}
             NavigateToDetails={NavigateToDetails} 
          />
   </>
           )}
           
           {displayDetail && (
            <div>
              <OpenTeamDetail 
               NaviagteBacktoTeams={NaviagteBacktoTeams}
               setActivePage={setActivePage}
              />
              </div>
           )}
            
    </div>
  );
};

export default Teams;
