import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchStudents();
  }, [page, search]);

  const fetchStudents = async () => {
    try {
      const res = await api.get(
        `/students?page=${page}&limit=5&search=${search}`,
      );

      setStudents(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      const confirmed = window.confirm("Delete this student?");

      if (!confirmed) return;

      await api.delete(`/students/${id}`);

      fetchStudents();
    } catch (error) {
      console.error(error);

      alert("Failed to delete student");
    }
  };
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Students</h1>

        <Link
          to="/add-student"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Add Student
        </Link>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6">
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-6"
        />

        <p className="text-gray-500">Total Students: {students.length}</p>

        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Age</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{student.id}</td>

                <td className="p-3">
                  <Link
                    to={`/students/${student.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    {student.firstName} {student.lastName}
                  </Link>
                </td>

                <td className="p-3">{student.email}</td>

                <td className="p-3">{student.age}</td>

                <td className="p-3">
                  <div className="flex gap-2">
                    <Link
                      to={`/students/${student.id}`}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      View
                    </Link>

                    <Link
                      to={`/edit-student/${student.id}`}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteStudent(student.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {students.length === 0 && (
          <p className="text-center text-gray-500 py-6">No students found</p>
        )}

        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="bg-gray-200 px-4 py-2 rounded disabled:opacity-50"
          >
            Previous
          </button>

          <span className="font-medium">Page {page}</span>

          <button
            onClick={() => setPage(page + 1)}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
