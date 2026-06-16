import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [subject, setSubject] = useState("");
  const [score, setScore] = useState("");

  useEffect(() => {
    fetchStudent();
  }, []);

  const fetchStudent = async () => {
    try {
      const res = await api.get(`/students/${id}`);

      setStudent(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!student) {
    return <h2>Loading...</h2>;
  }

  const averageScore =
    student.marks.length > 0
      ? (
          student.marks.reduce((sum, mark) => sum + mark.score, 0) /
          student.marks.length
        ).toFixed(2)
      : 0;

  const addMark = async (e) => {
    e.preventDefault();

    try {
      await api.post("/marks", {
        studentId: Number(id),
        subject,
        score: Number(score),
      });

      setSubject("");
      setScore("");

      fetchStudent(); // refresh marks list
    } catch (error) {
      console.error(error);
    }
  };

  const deleteMark = async (markId) => {
    await api.delete(`/marks/${markId}`);

    fetchStudent();
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Student Info Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
        <h1 className="text-3xl font-bold">
          {student.firstName} {student.lastName}
        </h1>

        <div className="mt-4 text-gray-600 space-y-2">
          <p>
            <strong>Email:</strong> {student.email}
          </p>

          <p>
            <strong>Age:</strong> {student.age}
          </p>
        </div>
      </div>

      {/* Add Mark Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Add Mark</h2>

        <form onSubmit={addMark} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            className="flex-1 border border-gray-300 rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Score"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            required
            className="w-full md:w-40 border border-gray-300 rounded-lg p-3"
          />

          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Add Mark
          </button>
        </form>
      </div>

      {/* Marks Table */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Marks</h2>

          <h3 className="text-xl font-bold text-blue-600">
            Average: {averageScore}
          </h3>
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left p-3">Subject</th>

              <th className="text-left p-3">Score</th>

              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {student.marks.map((mark) => (
              <tr key={mark.id} className="border-t">
                <td className="p-3">{mark.subject}</td>

                <td className="p-3">{mark.score}</td>

                <td className="p-3">
                  <button
                    onClick={() => deleteMark(mark.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {student.marks.length === 0 && (
          <p className="text-gray-500 mt-4">No marks added yet.</p>
        )}
      </div>
    </div>
  );
}
