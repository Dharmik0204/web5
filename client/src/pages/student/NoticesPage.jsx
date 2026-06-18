import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { resourceApi } from "../../services/resourceService";

export function StudentNoticesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceApi.list("notices", { limit: 50 })
      .then((res) => setItems(res.data || []))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load notices"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="stack-24">
      <PageHeader breadcrumb="Student / Notices" title="Campus Notices" />
      <div className="card table-card">
        <DataTable
          columns={[
            { key: "title", label: "Title" },
            { key: "content", label: "Content" },
            { key: "priority", label: "Priority" },
            { key: "createdAt", label: "Posted", render: (r) => new Date(r.createdAt).toLocaleDateString() },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}
