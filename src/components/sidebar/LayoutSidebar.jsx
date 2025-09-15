// LayoutSidebar.jsx
import React from "react";
import MainSideBar from "../sidebar/MainSideBar";
import { Outlet } from "react-router-dom";

const LayoutSidebar = () => {
  return (
    <div className="flex min-h-screen">
      <MainSideBar />
      <div className="flex p-6 ">
        <Outlet /> {/* Page content here */}
      </div>
    </div>
  );
};

export default LayoutSidebar;
