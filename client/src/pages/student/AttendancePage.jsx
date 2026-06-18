import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { EmptyState } from "../../components/ui/EmptyState";
import { resourceApi } from "../../services/resourceService";

export function StudentAttendancePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceApi.list("attendance", { limit: 50 })
      .then((res) => setItems(res.data || []))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load attendance"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="stack-24">
      <PageHeader
        breadcrumb="Student / Attendance"
        title="My Attendance"
        description="Only your personal attendance records are shown here."
      />
      <div className="card table-card">
        {items.length ? (
          <DataTable
            columns={[
              { key: "subject", label: "Subject", render: (r) => r.subject?.name },
              { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleDateString() },
              { key: "status", label: "Status" },
            ]}
            rows={items}
          />
        ) : (
          <EmptyState title="No attendance yet" description="Your attendance records will appear here once marked by faculty or admin." />
        )}
      </div>
    </div>
  );
}
