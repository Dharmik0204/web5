import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { resourceApi } from "../../services/resourceService";

export function StudentMaterialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceApi.list("study-materials", { limit: 50 })
      .then((res) => setItems(res.data || []))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load materials"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="stack-24">
      <PageHeader breadcrumb="Student / Materials" title="Study Materials" />
      <div className="card table-card">
        <DataTable
          columns={[
            { key: "title", label: "Title" },
            { key: "subject", label: "Subject", render: (r) => r.subject?.name },
            { key: "fileUrl", label: "Download", render: (r) => r.fileUrl ? <a href={r.fileUrl} target="_blank" rel="noreferrer">Open</a> : "-" },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}
