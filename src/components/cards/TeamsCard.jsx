import React, { useState } from "react";
import { useNavigate } from "react-router";
import OpenTeamDetail from "../../dashboard/home/teams/OpenTeamDetail";

const TeamsCard = ({NavigateToDetails} ) => {


    const profiles = [
  {
    name: "Vishal Dharankar",
    role: "Software Engineer",
    email: "vishal@kritrim-ai.com",
    img: "/list/profile2.png",
  },
  {
    name: "Ananya Singh",
    role: "Product Manager",
    email: "ananya@kritrim-ai.com",
    img: "/list/profile2.png",
  },
  {
    name: "Rohit Mehta",
    role: "UI/UX Designer",
    email: "rohit@kritrim-ai.com",
    img: "/list/profile2.png",
  },
  {
    name: "Priya Sharma",
    role: "QA Engineer",
    email: "priya@kritrim-ai.com",
    img: "/list/profile2.png",
  },
  {
    name: "Amit Verma",
    role: "DevOps Engineer",
    email: "amit@kritrim-ai.com",
    img: "/list/profile2.png",
  },
  {
    name: "Neha Kapoor",
    role: "Frontend Developer",
    email: "neha@kritrim-ai.com",
    img: "/list/profile2.png",
  },
  {
    name: "Arjun Rao",
    role: "Backend Developer",
    email: "arjun@kritrim-ai.com",
    img: "/list/profile2.png",
  },
  {
    name: "Simran Kaur",
    role: "Data Scientist",
    email: "simran@kritrim-ai.com",
    img: "/list/profile2.png",
  },
];

 
    
   
 
  return (
    <div>
       
      <div className="flex flex-wrap gap-10">
      {profiles.map((profile, index) => (
        <div
          key={index}
          onClick={NavigateToDetails}
          className="border border-[#e0d5ee] cursor-pointer h-[100px] w-[291px] bg-white rounded-[10px]"
        >
          <div className="p-4 flex gap-4">
            <img src={profile.img} className="h-[40px] w-auto" />
            <div className="flex flex-col gap-[2px]">
              <h1 className="font-semibold text-[15px]">{profile.name}</h1>
              <p className="text-[11px] text-[#4b5563] font-medium">{profile.role}</p>
              <p className="text-[#4b5563] text-[9px] font-medium">{profile.email}</p>
            </div>
          </div>
          <div className="flex justify-end mr-4 -mt-[82px]">
            <img
              src="/list/arrow2.png"
              className="h-[20px] w-auto rounded-full border border-customPurple"
            />
          </div>
        </div>
      ))}
    </div>
      

         
    </div>
  );
};

export default TeamsCard;
