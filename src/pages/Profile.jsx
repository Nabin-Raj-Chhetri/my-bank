import { useState } from "react";

export default function Profile() {
  const [user] = useState({
    name: "Nabin Chhetri",
    email: "nabin@example.com",
    role: "Student",
    joined: "Jan 2025",
    location: "Kathmandu, Nepal",
    courses: 5,
    completed: 2,
  });

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-6">
      {/* HEADER */}
      <div className="bg-white border rounded-xl p-6 flex items-center gap-5 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xl font-bold">
          {user.name[0]}
        </div>

        <div>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </div>

      {/* ACCOUNT INFO */}
      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Account Information</h3>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <Info label="Role" value={user.role} />
          <Info label="Joined" value={user.joined} />
          <Info label="Location" value={user.location} />
          <Info label="Email" value={user.email} />
        </div>
      </div>

      {/* LEARNING STATS */}
      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Learning Stats</h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <Stat label="Courses Enrolled" value={user.courses} />
          <Stat label="Courses Completed" value={user.completed} />
        </div>
      </div>

      {/* ACTIONS */}
      <div className="bg-white border rounded-xl p-6 flex gap-3 shadow-sm">
        <button className="px-5 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition">
          Edit Profile
        </button>

        <button className="px-5 py-2 border rounded-lg hover:bg-gray-100 transition">Change Password</button>
      </div>
    </div>
  );
}

/* INFO CARD */
function Info({ label, value }) {
  return (
    <div className="bg-gray-50 p-3 rounded-lg">
      <p className="text-gray-500 text-xs">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

/* STAT CARD */
function Stat({ label, value }) {
  return (
    <div className="bg-gradient-to-r from-emerald-50 to-indigo-50 p-4 rounded-lg border">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-xl font-bold text-emerald-600">{value}</p>
    </div>
  );
}
