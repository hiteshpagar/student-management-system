const prisma = require("../config/db");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await prisma.student.count();

    const marks = await prisma.mark.findMany();

    const averageScore =
      marks.length > 0
        ? marks.reduce((sum, mark) => sum + mark.score, 0) / marks.length
        : 0;

    res.json({
      totalStudents,
      totalMarks: marks.length,
      averageScore: Number(averageScore.toFixed(2)),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
