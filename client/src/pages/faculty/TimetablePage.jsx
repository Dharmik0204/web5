import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { resourceApi } from "../../services/resourceService";

export function FacultyTimetablePage() {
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
      <PageHeader breadcrumb="Faculty / Timetable" title="Timetable View" />
      <div className="card table-card">
        <DataTable
          columns={[
            { key: "course", label: "Course", render: (r) => r.course?.name },
            { key: "subject", label: "Subject", render: (r) => r.subject?.name },
            { key: "day", label: "Day" },
            { key: "time", label: "Time", render: (r) => `${r.startTime} - ${r.endTime}` },
            { key: "room", label: "Room" },
          ]}
          rows={items.map((r) => ({ ...r, _id: r._id }))}
        />
      </div>
    </div>
  );
}
