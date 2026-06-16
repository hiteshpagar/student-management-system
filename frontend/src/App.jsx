import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import StudentDetails from "./pages/StudentDetails";
import EditStudent from "./pages/EditStudent";
import Dashboard from "./pages/Dashboard";
import { FaUserGraduate } from "react-icons/fa";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <FaUserGraduate />
            Student Management System
          </h1>

          <div className="flex gap-6">
            <Link to="/dashboard" className="hover:text-blue-600 font-medium">
              Dashboard
            </Link>

            <Link to="/" className="hover:text-blue-600 font-medium">
              Students
            </Link>

            <Link
              to="/add-student"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Add Student
            </Link>
          </div>
        </nav>

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Students />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/edit-student/:id" element={<EditStudent />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
