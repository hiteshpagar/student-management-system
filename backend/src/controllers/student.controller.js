const prisma = require("../config/db");

// CREATE STUDENT
exports.createStudent = async (req, res) => {
  try {
    const { firstName, lastName, email, age } = req.body;

    const existing = await prisma.student.findUnique({
      where: { email },
    });

    if (existing) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const student = await prisma.student.create({
      data: {
        firstName,
        lastName,
        email,
        age,
      },
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL STUDENTS WITH PAGINATION
exports.getStudents = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            {
              firstName: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              lastName: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              email: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : {};

    const total = await prisma.student.count({
      where,
    });

    const students = await prisma.student.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        id: "desc",
      },
    });

    res.json({
      data: students,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE STUDENT
exports.getStudentById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const student = await prisma.student.findUnique({
      where: { id },
      include: {
        marks: true,
      },
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE STUDENT
exports.updateStudent = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const { firstName, lastName, email, age } = req.body;

    const student = await prisma.student.update({
      where: { id },
      data: {
        firstName,
        lastName,
        email,
        age,
      },
    });

    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE STUDENT
exports.deleteStudent = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Delete marks first
    await prisma.mark.deleteMany({
      where: {
        studentId: id,
      },
    });

    // Delete student
    await prisma.student.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
