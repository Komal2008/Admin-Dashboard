import React, { useState } from "react";
import Sidebar from "../component/Sidebar";
import RightPanel from "../component/RightPanel";
import { Outlet } from "react-router-dom";

const Adash = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">

      {/* Sidebar */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* Main Content (Dynamic Routing Area) */}
      <div
        className={`flex-1 h-screen overflow-y-auto p-6 transition-all duration-300 ${
          isOpen ? "ml-[230px]" : "ml-[80px]"
        } mr-80`}
      >
        <Outlet />
      </div>

      {/* Right Panel */}
      <div className="w-80 h-screen fixed right-0 top-0 border-l bg-white">
        <RightPanel />
      </div>

    </div>
  );
};

export default Adash;