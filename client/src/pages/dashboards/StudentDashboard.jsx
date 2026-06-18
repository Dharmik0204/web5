import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { StatCard } from "../../components/StatCard";
import { PageHeader } from "../../components/ui/PageHeader";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { dashboardApi } from "../../services/dashboardService";

export function StudentDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.student()
      .then((res) => setData(res.data))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load dashboard"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  const stats = data?.stats || {};

  return (
    <div className="stack-24">
      <PageHeader breadcrumb="Dashboard / Student" title="Student Portal" description="Track attendance, results, and academic updates." />
      <div className="grid-4">
        <StatCard title="Attendance" value={`${stats.attendance ?? 0}%`} />
        <StatCard title="CGPA" value={stats.cgpa ?? "0.0"} />
        <StatCard title="Pending Assignments" value={stats.pendingAssignments ?? 0} />
        <StatCard title="New Notices" value={stats.notices ?? 0} />
      </div>
      <div className="grid-2">
        <div className="card">
          <h2>Recent Notices</h2>
          <div className="list-stack">
            {(data?.notices || []).map((n) => (
              <div key={n._id} className="list-item">
                <strong>{n.title}</strong>
                <p className="small">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h2>My Recent Marks</h2>
          <div className="list-stack">
            {(data?.results || []).slice(0, 5).map((r) => (
              <div key={r._id} className="list-item">
                <strong>{r.subject?.name}</strong>
                <p className="small">{r.examType} · {r.marks}/{r.maxMarks} · Grade {r.grade || "-"}</p>
              </div>
            ))}
            {!data?.results?.length && <p className="small">No marks uploaded yet.</p>}
          </div>
        </div>
        <div className="card">
          <h2>Today's Timetable</h2>
          <div className="list-stack">
            {(data?.timetable || []).slice(0, 5).map((t) => (
              <div key={t._id} className="list-item">
                <strong>{t.subject?.name}</strong>
                <p className="small">{t.day} · {t.startTime} - {t.endTime} · Room {t.room || "TBA"}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
