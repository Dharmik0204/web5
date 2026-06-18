import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { EmptyState } from "../../components/ui/EmptyState";
import { resourceApi } from "../../services/resourceService";

export function StudentTimetablePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceApi.list("timetables", { limit: 50 })
      .then((res) => setItems(res.data || []))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load timetable"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="stack-24">
      <PageHeader
        breadcrumb="Student / Timetable"
        title="My Timetable"
        description="Class schedule for your course only."
      />
      <div className="card table-card">
        {items.length ? (
          <DataTable
            columns={[
              { key: "subject", label: "Subject", render: (r) => r.subject?.name },
              { key: "day", label: "Day" },
              { key: "time", label: "Time", render: (r) => `${r.startTime} - ${r.endTime}` },
              { key: "room", label: "Room" },
            ]}
            rows={items}
          />
        ) : (
          <EmptyState title="No timetable available" description="Your course timetable will appear here once added by admin." />
        )}
      </div>
    </div>
  );
}
