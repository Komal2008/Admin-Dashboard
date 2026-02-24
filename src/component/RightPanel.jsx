import React from "react";

const RightPanel = () => {
  return (
    <div className="h-screen p-5 overflow-y-auto">
      {/* Profile Card */}
      <div className="bg-blue-50 p-4 rounded-2xl mb-6 text-center">
        <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
          <img
            src="/src/assets/Avatar.jpg"
            alt="Admin Profile"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <h3 className="mt-3 font-semibold text-gray-800">Admin User</h3>
        <p className="text-sm text-gray-500">Administrator</p>
      </div>

      {/* Online Users */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-gray-700">
          Online Users
        </h4>
        <ul className="space-y-2 text-sm">
          <li className="text-blue-600">● User 1</li>
          <li className="text-green-600">● User 2</li>
          <li className="text-purple-600">● User 3</li>
        </ul>
      </div>

      {/* Notifications 1 */}
      <div>
        <h4 className="font-semibold mb-3 text-gray-700">
          Notifications
          <img 
          src="/src/assets/notification.png" 
          alt="Notification Icon"
           className="w-5 h-5 inline mr-2"
          />
        </h4>
        <div className="bg-gray-100 p-3 rounded-lg text-sm mb-2">
          <img
          src="/src/assets/add.png"
          alt="Add Icon"
          className="w-4 h-4 inline mr-2"
          />
          New course added
        </div>
        <div className="bg-gray-100 p-3 rounded-lg text-sm">
           <img
          src="/src/assets/schedule.gif"
          alt="Update Icon"
          className="w-4 h-4 inline mr-2"
           />

          Timetable updated
        </div>
      </div>

    </div>
  );
};

export default RightPanel;