export const adminNav = [
  { label: "Control Center", path: "/admin", icon: "D" },
  { label: "Students", path: "/admin/students", icon: "S" },
  { label: "Faculty", path: "/admin/faculty", icon: "F" },
  { label: "Courses", path: "/admin/courses", icon: "C" },
  { label: "Subjects", path: "/admin/subjects", icon: "J" },
  { label: "Timetable", path: "/admin/timetable", icon: "T" },
  { label: "Attendance", path: "/admin/attendance", icon: "A" },
  { label: "Marks", path: "/admin/results", icon: "M" },
  { label: "Notices", path: "/admin/notices", icon: "N" },
];

export const facultyNav = [
  { label: "Dashboard", path: "/faculty", icon: "D" },
  { label: "Attendance", path: "/faculty/attendance", icon: "A" },
  { label: "Marks", path: "/faculty/marks", icon: "M" },
  { label: "Assignments", path: "/faculty/assignments", icon: "G" },
  { label: "Materials", path: "/faculty/materials", icon: "L" },
  { label: "Students", path: "/faculty/students", icon: "S" },
  { label: "Timetable", path: "/faculty/timetable", icon: "T" },
];

export const studentNav = [
  { label: "Dashboard", path: "/student", icon: "D" },
  { label: "Attendance", path: "/student/attendance", icon: "A" },
  { label: "Results", path: "/student/results", icon: "R" },
  { label: "Timetable", path: "/student/timetable", icon: "T" },
  { label: "Materials", path: "/student/materials", icon: "M" },
  { label: "Assignments", path: "/student/assignments", icon: "G" },
  { label: "Notices", path: "/student/notices", icon: "N" },
];

export const navByRole = {
  admin: adminNav,
  faculty: facultyNav,
  student: studentNav,
};
