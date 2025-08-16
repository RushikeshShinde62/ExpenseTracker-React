import { ArrowRight } from "lucide-react";
import React from "react";



const ClosedCard = () => {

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
  
];

  return (
    <div>

          <div className="flex flex-wrap gap-5">
      {data.map((item, idx) => (
        <div
          key={idx}
          className="border-[#e0d5ee] border w-[304px] h-[128px] flex justify-between p-4 rounded-md"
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
              <ArrowRight className="h-[14px] text-[#4b5563]" />
            </div>
          </div>
        </div>
      ))}
    </div>

          
    </div>
  );
};

export default ClosedCard;
