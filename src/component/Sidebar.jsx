import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Folder,
  Settings,
  Menu,
  GraduationCap
} from "lucide-react";

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <motion.div
  animate={{ width: isOpen ? 230 : 80 }}
  transition={{ duration: 0.3 }}
  className="h-[95vh] mt-4 mb-4 bg-gradient-to-b from-indigo-700 to-purple-700 
text-white fixed left-0 p-4 flex flex-col 
rounded-tr-[40px] rounded-br-[40px] shadow-2xl overflow-hidden"
  >

      {/* Toggle */}
      <div className="flex items-center mb-8 relative">
  {isOpen && <h2 className="text-lg font-bold">Schedula</h2>}

  <Menu
    className="cursor-pointer absolute right-4 top-4 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200  "
    onClick={() => setIsOpen(!isOpen)}
  />
</div>

      {/* Menu */}
      <ul className="space-y-3 flex-1">

        <SidebarLink
          to="/"
          icon={<LayoutDashboard size={18} />}
          text="Dashboard"
          isOpen={isOpen}
        />

        <SidebarLink
          to="/courses"
          icon={<BookOpen size={18} />}
          text="All Courses"
          isOpen={isOpen}
        />

        <SidebarLink
          to="/faculty"
          icon={<GraduationCap size={18} />}
          text="Faculty"
          isOpen={isOpen}
        />

        <SidebarLink
          to="/students"
          icon={<Users size={18} />}
          text="Students"
          isOpen={isOpen}
        />

        <SidebarLink
          to="/timetable"
          icon={<Folder size={18} />}
          text="Timetable"
          isOpen={isOpen}
        />

      </ul>

      {/* Bottom Section (OUTSIDE UL) */}
      <div className="border-t border-indigo-400 pt-4">
        <SidebarLink
          to="/settings"
          icon={<Settings size={18} />}
          text="Settings"
          isOpen={isOpen}
        />
      </div>
    </motion.div>
  );
};

const SidebarLink = ({ to, icon, text, isOpen }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 p-3 rounded-xl transition-all duration-300
        ${isActive ? "bg-black text-white" : "hover:bg-black/40"}`
      }
    >
      {icon}
      {isOpen && <span>{text}</span>}
    </NavLink>
  );
};

export default Sidebar;