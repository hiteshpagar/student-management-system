const prisma = require("../config/db");

// Add marks to student
exports.addMarks = async (req, res) => {
  try {
    const { studentId, subject, score } = req.body;

    const student = await prisma.student.findUnique({
      where: {
        id: Number(studentId),
      },
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const mark = await prisma.mark.create({
      data: {
        studentId: Number(studentId),
        subject,
        score: Number(score),
      },
    });

    res.status(201).json(mark);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all marks
exports.getMarks = async (req, res) => {
  try {
    const marks = await prisma.mark.findMany({
      include: {
        student: true,
      },
    });

    res.json(marks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update marks
exports.updateMark = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const { subject, score } = req.body;

    const mark = await prisma.mark.update({
      where: { id },
      data: {
        subject,
        score: Number(score),
      },
    });

    res.json(mark);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete marks
exports.deleteMark = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.mark.delete({
      where: { id },
    });

    res.json({
      message: "Mark deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
