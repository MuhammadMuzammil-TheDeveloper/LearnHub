
const express = require("express");
const cors = require("cors");
const students = require("./students");

const app = express();

app.use(cors());
app.use(express.json());

const courses = [
  {
    id: 1,
    code: "CS-301",
    title: "Web Engineering",
    creditHours: 3,
    instructor: "Ms. Bushra Waheed",
    seats: 40,
  },
  {
    id: 2,
    code: "CS-302",
    title: "Database Systems",
    creditHours: 4,
    instructor: "Dr. Muzammil Hameed",
    seats: 35,
  },
  {
    id: 3,
    code: "CS-303",
    title: "Compiler Construction",
    creditHours: 3,
    instructor: "Dr. Usman Khan",
    seats: 30,
  },
  {
    id: 4,
    code: "CS-304",
    title: "Operating Systems",
    creditHours: 4,
    instructor: "Ms. Hira Siddiqui",
    seats: 32,
  },
  {
    id: 5,
    code: "CS-305",
    title: "Artificial Intelligence",
    creditHours: 3,
    instructor: "Dr. Omar Farooq",
    seats: 45,
  },
  {
    id: 6,
    code: "CS-306",
    title: "Software Engineering",
    creditHours: 3,
    instructor: "Mr. Moel Raza",
    seats: 38,
  },
];

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const course = courses.find(
    (c) => c.id === Number(req.params.id)
  );

  if (!course) {
    return res.status(404).send(
      "The course with the given ID was not found."
    );
  }

  res.json(course);
});

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.listen(2000, () => {
  console.log(
    "NOW MY API IS RUNNING !! AT http://localhost:2000"
  );
});
