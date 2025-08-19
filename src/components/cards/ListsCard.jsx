import { ArrowRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";



const ListsCard = ({setShowOpenList}) => {

  const navigate = useNavigate();

 const data = [
  {
    title: "Office Renovation",
    budget: "Rs 2000/-",
    spent: "Rs 1000/-",
    date: "25th June 2025",
  },
  {
    title: "Team Lunch",
    budget: "Rs 5000/-",
    spent: "Rs 3000/-",
    date: "12th July 2025",
  },
  {
    title: "Software Licenses",
    budget: "Rs 10000/-",
    spent: "Rs 7000/-",
    date: "1st Aug 2025",
  },
  {
    title: "Marketing",
    budget: "Rs 8000/-",
    spent: "Rs 2500/-",
    date: "10th Aug 2025",
  },
  {
    title: "Travel",
    budget: "Rs 12000/-",
    spent: "Rs 9000/-",
    date: "20th Aug 2025",
  },
  {
    title: "Office Supplies",
    budget: "Rs 1500/-",
    spent: "Rs 800/-",
    date: "5th Sep 2025",
  },
  {
    title: "Conference",
    budget: "Rs 20000/-",
    spent: "Rs 15000/-",
    date: "15th Sep 2025",
  },
];
  
    const NavigateToOpen = () => {
       setShowOpenList(true);
    }
   
  return (
    <div >

          {/* <div className="flex flex-wrap gap-6 ">
      {data.map((item, idx) => (
        <div
          key={idx}
          onClick={NavigateToOpen}
          className="border-[#e0d5ee] cursor-pointer border w-[304px] h-[128px] flex justify-between p-4 rounded-md"
        >
          <div>
            <h1 className="text-[#4b5563] text-[13px] font-bold">
              {item.title}
            </h1>
            <p className="text-[11px] font-light mt-1">Budget: {item.budget}</p>
            <p className="text-[11px] font-light mt-1">Spent: {item.spent}</p>
            <p className="text-[11px] font-light mt-1">Dated: {item.date}</p>
          </div>

          <div>
            <div className="w-[100px] h-[25px] border-2 rounded-[3px] border-[#662caa4d] flex justify-center items-center gap-2 text-[11px] text-[#4b5563] font-medium cursor-pointer">
              <p>View List</p>
              <ArrowRight className="h-[14px] text-customPurple" />
            </div>
          </div>
        </div>
      ))}
    </div> */}

        
     
      <div className="flex flex-wrap gap-6 ">
      {data.map((item, idx) => (
        <div
          key={idx}
          onClick={NavigateToOpen}
          className="border-[#e0d5ee] cursor-pointer border w-[304px] h-[128px] flex justify-between p-4 rounded-md"
        >
          <div>
            <h1 className="text-[#4b5563] text-[13px] font-bold">
              {item.title}
            </h1>
            <p className="text-[11px] font-light mt-1">Budget: {item.budget}</p>
            <p className="text-[11px] font-light mt-1">Spent: {item.spent}</p>
            <p className="text-[11px] font-light mt-1">Dated: {item.date}</p>
          </div>

          <div>
            <div className="w-[100px] h-[25px] border-2 rounded-[3px] border-[#662caa4d] flex justify-center items-center gap-2 text-[11px] text-[#4b5563] font-medium cursor-pointer">
              <p>View List</p>
              <ArrowRight className="h-[14px] text-customPurple" />
            </div>
          </div>
        </div>
      ))}
    </div>


          
    </div>
  );
};

export default ListsCard;
