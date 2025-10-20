// LayoutSidebar.jsx
import React from "react";
import MainSideBar from "../sidebar/MainSideBar";
import { Outlet } from "react-router-dom";

const LayoutSidebar = () => {
  return (
    <div className="flex min-h-screen bg-[#FCFCFC]">
      <MainSideBar />
      <div className="flex-1 pl-24 pt-4 ">
        <Outlet /> {/* Page content here */}
      </div>
    </div>
  );
};

export default LayoutSidebar;