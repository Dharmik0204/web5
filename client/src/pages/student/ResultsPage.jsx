import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { EmptyState } from "../../components/ui/EmptyState";
import { resourceApi } from "../../services/resourceService";

export function StudentResultsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceApi.list("results", { limit: 50 })
      .then((res) => setItems(res.data || []))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load results"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="stack-24">
      <PageHeader
        breadcrumb="Student / Results"
        title="My Marks & Results"
        description="Only your personal marks are shown here."
      />
      <div className="card table-card">
        {items.length ? (
          <DataTable
            columns={[
              { key: "subject", label: "Subject", render: (r) => r.subject?.name },
              { key: "examType", label: "Exam" },
              { key: "marks", label: "Marks", render: (r) => `${r.marks}/${r.maxMarks}` },
              { key: "grade", label: "Grade" },
            ]}
            rows={items}
          />
        ) : (
          <EmptyState title="No marks yet" description="Your marks will appear here once uploaded by faculty or admin." />
        )}
      </div>
    </div>
  );
}
