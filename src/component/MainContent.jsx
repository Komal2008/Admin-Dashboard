import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  ClipboardCheck,
  BarChart3,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", attendance: 90 },
  { name: "Tue", attendance: 40 },
  { name: "Wed", attendance: 80 },
  { name: "Thu", attendance: 50 },
  { name: "Fri", attendance: 50 },
];

const MainContent = () => {
  const today = new Date().toDateString();

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold">
          Welcome back, Dear Admin
        </h2>
        <p className="text-sm mt-1 opacity-90">
          Here's what's happening with your schedule today.
        </p>

        <div className="mt-4 inline-block bg-white/20 px-4 py-2 rounded-lg text-sm">
          {today}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

        <StatCard
          title="Total Classes"
          value="200"
          icon={<BookOpen />}
          growth="+10%"
        />

        <StatCard
          title="Attendance Rate"
          value="70%"
          icon={<ClipboardCheck />}
          growth="+3%"
        />

        <StatCard
          title="Active Courses"
          value="8"
          icon={<BarChart3 />}
          growth="This semester"
        />

        <StatCard
          title="Total Students"
          value="100"
          icon={<Users />}
          growth="+10%"
        />

      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm mt-8">
        <h3 className="text-lg font-semibold mb-4">
          Weekly Attendance Overview
        </h3>

        <ResponsiveContainer width="75%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="attendance" fill="#6366F1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
        {/* Table Section */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Recent Courses
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 text-left text-gray-600 text-sm">
              <tr>
                <th className="p-3">Course</th>
                <th className="p-3">Faculty</th>
                <th className="p-3">Students</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">Data Structures</td>
                <td className="p-3">Prof.Komal</td>
                <td className="p-3">60</td>
                <td className="p-3 text-green-600 font-medium">
                  Active
                </td>
              </tr>

              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">Operating Systems</td>
                <td className="p-3">Prof. Kirti</td>
                <td className="p-3">45</td>
                <td className="p-3 text-green-600 font-medium">
                  Active
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

const StatCard = ({ title, value, icon, growth }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition duration-300">
      <div className="flex justify-between items-center">
        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
          {icon}
        </div>
        <span className="text-green-500 text-sm">{growth}</span>
      </div>

      <h3 className="text-2xl font-bold mt-4">{value}</h3>
      <p className="text-gray-500 text-sm mt-1">{title}</p>
    </div>
    
  );
};

export default MainContent;