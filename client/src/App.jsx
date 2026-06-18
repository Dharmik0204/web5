import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { AdminDashboard } from "./pages/dashboards/AdminDashboard";
import { FacultyDashboard } from "./pages/dashboards/FacultyDashboard";
import { StudentDashboard } from "./pages/dashboards/StudentDashboard";
import { ProtectedRoute, PublicRoute } from "./routes/ProtectedRoute";
import { RoleRoute } from "./routes/RoleRoute";
import { AdminCoursesPage } from "./pages/admin/CoursesPage";
import { AdminSubjectsPage } from "./pages/admin/SubjectsPage";
import { AdminNoticesPage } from "./pages/admin/NoticesPage";
import { AdminResultsPage } from "./pages/admin/ResultsPage";
import { AdminTimetablePage } from "./pages/admin/TimetablePage";
import { AdminAttendancePage } from "./pages/admin/AttendancePage";
import { AdminStudentsPage } from "./pages/admin/StudentsPage";
import { AdminFacultyPage } from "./pages/admin/FacultyPage";
import { FacultyAttendancePage } from "./pages/faculty/AttendancePage";
import { FacultyMarksPage } from "./pages/faculty/MarksPage";
import { FacultyAssignmentsPage } from "./pages/faculty/AssignmentsPage";
import { FacultyMaterialsPage } from "./pages/faculty/MaterialsPage";
import { FacultyStudentsPage } from "./pages/faculty/StudentsPage";
import { FacultyTimetablePage } from "./pages/faculty/TimetablePage";
import { StudentAttendancePage } from "./pages/student/AttendancePage";
import { StudentResultsPage } from "./pages/student/ResultsPage";
import { StudentTimetablePage } from "./pages/student/TimetablePage";
import { StudentMaterialsPage } from "./pages/student/MaterialsPage";
import { StudentAssignmentsPage } from "./pages/student/AssignmentsPage";
import { StudentNoticesPage } from "./pages/student/NoticesPage";
import { ErrorBoundary } from "./components/ErrorBoundary";

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
        <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
        <Route path="/reset-password/:token" element={<PublicRoute><ResetPasswordPage /></PublicRoute>} />

        <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/login" replace />} />

          <Route path="admin" element={<RoleRoute roles={["admin"]}><AdminDashboard /></RoleRoute>} />
          <Route path="admin/students" element={<RoleRoute roles={["admin"]}><AdminStudentsPage /></RoleRoute>} />
          <Route path="admin/faculty" element={<RoleRoute roles={["admin"]}><AdminFacultyPage /></RoleRoute>} />
          <Route path="admin/courses" element={<RoleRoute roles={["admin"]}><AdminCoursesPage /></RoleRoute>} />
          <Route path="admin/subjects" element={<RoleRoute roles={["admin"]}><AdminSubjectsPage /></RoleRoute>} />
          <Route path="admin/timetable" element={<RoleRoute roles={["admin"]}><AdminTimetablePage /></RoleRoute>} />
          <Route path="admin/attendance" element={<RoleRoute roles={["admin"]}><AdminAttendancePage /></RoleRoute>} />
          <Route path="admin/notices" element={<RoleRoute roles={["admin"]}><AdminNoticesPage /></RoleRoute>} />
          <Route path="admin/results" element={<RoleRoute roles={["admin"]}><AdminResultsPage /></RoleRoute>} />

          <Route path="faculty" element={<RoleRoute roles={["faculty"]}><FacultyDashboard /></RoleRoute>} />
          <Route path="faculty/attendance" element={<RoleRoute roles={["faculty"]}><FacultyAttendancePage /></RoleRoute>} />
          <Route path="faculty/marks" element={<RoleRoute roles={["faculty"]}><FacultyMarksPage /></RoleRoute>} />
          <Route path="faculty/assignments" element={<RoleRoute roles={["faculty"]}><FacultyAssignmentsPage /></RoleRoute>} />
          <Route path="faculty/materials" element={<RoleRoute roles={["faculty"]}><FacultyMaterialsPage /></RoleRoute>} />
          <Route path="faculty/students" element={<RoleRoute roles={["faculty"]}><FacultyStudentsPage /></RoleRoute>} />
          <Route path="faculty/timetable" element={<RoleRoute roles={["faculty"]}><FacultyTimetablePage /></RoleRoute>} />

          <Route path="student" element={<RoleRoute roles={["student"]}><StudentDashboard /></RoleRoute>} />
          <Route path="student/attendance" element={<RoleRoute roles={["student"]}><StudentAttendancePage /></RoleRoute>} />
          <Route path="student/results" element={<RoleRoute roles={["student"]}><StudentResultsPage /></RoleRoute>} />
          <Route path="student/timetable" element={<RoleRoute roles={["student"]}><StudentTimetablePage /></RoleRoute>} />
          <Route path="student/materials" element={<RoleRoute roles={["student"]}><StudentMaterialsPage /></RoleRoute>} />
          <Route path="student/assignments" element={<RoleRoute roles={["student"]}><StudentAssignmentsPage /></RoleRoute>} />
          <Route path="student/notices" element={<RoleRoute roles={["student"]}><StudentNoticesPage /></RoleRoute>} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </ErrorBoundary>
  );
}
