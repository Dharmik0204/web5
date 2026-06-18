import { useEffect, useState } from "react";
import { Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar, Cell } from "recharts";
import toast from "react-hot-toast";
import { StatCard } from "../../components/StatCard";
import { PageHeader } from "../../components/ui/PageHeader";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { TabBar } from "../../components/ui/TabBar";
import { dashboardApi } from "../../services/dashboardService";
import { AdminCoursesPage } from "../admin/CoursesPage";
import { AdminSubjectsPage } from "../admin/SubjectsPage";
import { AdminStudentsPage } from "../admin/StudentsPage";
import { AdminFacultyPage } from "../admin/FacultyPage";
import { AdminNoticesPage } from "../admin/NoticesPage";
import { AdminResultsPage } from "../admin/ResultsPage";
import { AdminTimetablePage } from "../admin/TimetablePage";
import { AdminAttendancePage } from "../admin/AttendancePage";
import { AdminAssignmentsPage } from "../admin/AssignmentsPage";
import { AdminMaterialsPage } from "../admin/MaterialsPage";

const TAB_COMPONENTS = {
  courses: AdminCoursesPage,
  subjects: AdminSubjectsPage,
  students: AdminStudentsPage,
  faculty: AdminFacultyPage,
  attendance: AdminAttendancePage,
  results: AdminResultsPage,
  assignments: AdminAssignmentsPage,
  materials: AdminMaterialsPage,
  notices: AdminNoticesPage,
  timetable: AdminTimetablePage,
};

function OverviewPanel({ data, onSelectTab }) {
  const stats = data?.stats || {};
  const workflow = [
    { step: 1, title: "Courses", tab: "courses", desc: "Create courses (e.g. B.Sc CS)" },
    { step: 2, title: "Subjects", tab: "subjects", desc: "Add subjects under each course" },
    { step: 3, title: "Timetable", tab: "timetable", desc: "Build schedule per subject" },
    { step: 4, title: "Attendance", tab: "attendance", desc: "Mark attendance subject-wise" },
    { step: 5, title: "Marks", tab: "results", desc: "Enter marks per subject & exam" },
  ];
  const allStats = [
    { title: "Students", value: stats.students ?? 0, tab: "students" },
    { title: "Faculty", value: stats.faculty ?? 0, tab: "faculty" },
    { title: "Courses", value: stats.courses ?? 0, tab: "courses" },
    { title: "Subjects", value: stats.subjects ?? 0, tab: "subjects" },
    { title: "Attendance", value: stats.attendance ?? 0, tab: "attendance" },
    { title: "Results", value: stats.results ?? 0, tab: "results" },
    { title: "Assignments", value: stats.assignments ?? 0, tab: "assignments" },
    { title: "Materials", value: stats.materials ?? 0, tab: "materials" },
    { title: "Notices", value: stats.notices ?? 0, tab: "notices" },
    { title: "Timetables", value: stats.timetables ?? 0, tab: "timetable" },
  ];

  return (
    <div className="stack-24">
      <div className="card info-banner">
        <h3>Admin Workflow — Subject-wise Management</h3>
        <div className="workflow-grid">
          {workflow.map((w) => (
            <button key={w.step} type="button" className="workflow-card" onClick={() => onSelectTab(w.tab)}>
              <span className="workflow-step">{w.step}</span>
              <strong>{w.title}</strong>
              <p className="small">{w.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid-4 clickable-stats">
        {allStats.map((s) => (
          <button key={s.title} type="button" className="stat-card-btn" onClick={() => onSelectTab(s.tab)}>
            <StatCard title={s.title} value={s.value} />
          </button>
        ))}
      </div>

      <div className="grid-2">
        <div className="card h-340">
          <h2>Attendance Trend</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data?.weeklyAttendance || []}>
              <XAxis dataKey="name" /><YAxis /><Tooltip />
              <Line type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card h-340">
          <h2>Attendance Distribution</h2>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={data?.distribution || []} dataKey="value" outerRadius={90}>
                {(data?.distribution || []).map((_, i) => <Cell key={i} fill={i ? "#EF4444" : "#10B981"} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>Recent Courses</h2>
          <div className="list-stack">
            {(data?.recentCourses || []).map((c) => (
              <div key={c._id} className="list-item">
                <strong>{c.name}</strong>
                <p className="small">{c.code} · {c.department}</p>
              </div>
            ))}
            {!data?.recentCourses?.length && <p className="small">No courses yet. Add one from the Courses tab.</p>}
          </div>
        </div>
        <div className="card">
          <h2>Recent Subjects</h2>
          <div className="list-stack">
            {(data?.recentSubjects || []).map((s) => (
              <div key={s._id} className="list-item">
                <strong>{s.name}</strong>
                <p className="small">{s.code} · {s.course?.name || "No course"} · Sem {s.semester}</p>
              </div>
            ))}
            {!data?.recentSubjects?.length && <p className="small">No subjects yet. Create a course first, then add subjects.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const load = () => {
    setLoading(true);
    dashboardApi.admin()
      .then((res) => setData(res.data))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load dashboard"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const stats = data?.stats || {};
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "courses", label: "Courses", count: stats.courses },
    { id: "subjects", label: "Subjects", count: stats.subjects },
    { id: "students", label: "Students", count: stats.students },
    { id: "faculty", label: "Faculty", count: stats.faculty },
    { id: "attendance", label: "Attendance", count: stats.attendance },
    { id: "results", label: "Marks", count: stats.results },
    { id: "assignments", label: "Assignments", count: stats.assignments },
    { id: "materials", label: "Materials", count: stats.materials },
    { id: "notices", label: "Notices", count: stats.notices },
    { id: "timetable", label: "Timetable", count: stats.timetables },
  ];

  const ActiveComponent = TAB_COMPONENTS[activeTab];

  if (loading && !data) return <LoadingSkeleton rows={6} />;

  return (
    <div className="stack-24">
      <PageHeader
        breadcrumb="Dashboard / Admin"
        title="Admin Control Center"
        description="View analytics and manage all campus data from one place."
      />

      <div className="grid-4">
        <StatCard title="Total Students" value={stats.students ?? 0} />
        <StatCard title="Total Faculty" value={stats.faculty ?? 0} />
        <StatCard title="Total Courses" value={stats.courses ?? 0} />
        <StatCard title="Attendance %" value={`${stats.attendancePercentage ?? 0}%`} />
      </div>

      <div className="card manage-hub">
        <div className="manage-hub-header">
          <h2>Manage All Data</h2>
          <p className="small">Select a tab to view, add, edit, or delete records.</p>
        </div>
        <TabBar tabs={tabs} active={activeTab} onChange={setActiveTab} />
        <div className="tab-panel">
          {activeTab === "overview" ? (
            <OverviewPanel data={data} onSelectTab={setActiveTab} />
          ) : ActiveComponent ? (
            <ActiveComponent embedded onDataChange={load} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
