import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get("/dashboard");

      setStats(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!stats) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Dashboard</h1>

        <p className="text-gray-500 mt-2">Student Management Overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            Total Students
          </h3>

          <h2 className="text-5xl font-bold text-blue-600 mt-3">
            {stats.totalStudents}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            Total Marks
          </h3>

          <h2 className="text-5xl font-bold text-green-600 mt-3">
            {stats.totalMarks}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            Average Score
          </h3>

          <h2 className="text-5xl font-bold text-purple-600 mt-3">
            {stats.averageScore}
          </h2>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-2">Project Summary</h2>

        <p className="text-gray-600">
          Student Management System built with React, Node.js, Express,
          PostgreSQL and Prisma ORM.
        </p>
      </div>
    </div>
  );
}
