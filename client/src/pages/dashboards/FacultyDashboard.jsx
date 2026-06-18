import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { StatCard } from "../../components/StatCard";
import { PageHeader } from "../../components/ui/PageHeader";
import { Button } from "../../components/ui/Button";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { dashboardApi } from "../../services/dashboardService";

export function FacultyDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.faculty()
      .then((res) => setData(res.data))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load dashboard"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  const stats = data?.stats || {};

  return (
    <div className="stack-24">
      <PageHeader breadcrumb="Dashboard / Faculty" title="Faculty Workspace" description="Manage classes, marks, and learning resources." />
      <div className="grid-4">
        <StatCard title="Classes Today" value={stats.classesToday ?? 0} />
        <StatCard title="Marks Uploaded" value={stats.marksUploaded ?? 0} />
        <StatCard title="Assignments" value={stats.assignments ?? 0} />
        <StatCard title="Study Materials" value={stats.materials ?? 0} />
      </div>
      <div className="card">
        <h2>Quick Actions</h2>
        <div className="btn-row">
          <Link to="/faculty/attendance"><Button>Mark Attendance</Button></Link>
          <Link to="/faculty/marks"><Button variant="secondary">Upload Marks</Button></Link>
          <Link to="/faculty/assignments"><Button variant="outline">Upload Assignment</Button></Link>
          <Link to="/faculty/materials"><Button variant="outline">Upload Materials</Button></Link>
        </div>
      </div>
    </div>
  );
}
