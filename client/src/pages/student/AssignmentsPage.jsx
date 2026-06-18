import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { resourceApi } from "../../services/resourceService";

export function StudentAssignmentsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fileUrl, setFileUrl] = useState({});

  useEffect(() => {
    resourceApi.list("assignments", { limit: 50 })
      .then((res) => setItems(res.data || []))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load assignments"))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (id) => {
    try {
      await resourceApi.submitAssignment(id, { fileUrl: fileUrl[id] || "" });
      toast.success("Assignment submitted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Submission failed");
    }
  };

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="stack-24">
      <PageHeader breadcrumb="Student / Assignments" title="Assignments" description="View and submit your assignments." />
      <div className="card table-card">
        <DataTable
          columns={[
            { key: "title", label: "Title" },
            { key: "subject", label: "Subject", render: (r) => r.subject?.name },
            { key: "dueDate", label: "Due", render: (r) => new Date(r.dueDate).toLocaleDateString() },
            {
              key: "submit",
              label: "Submit",
              render: (r) => (
                <div className="submit-cell">
                  <Input
                    placeholder="File URL"
                    value={fileUrl[r._id] || ""}
                    onChange={(e) => setFileUrl((prev) => ({ ...prev, [r._id]: e.target.value }))}
                  />
                  <Button variant="secondary" onClick={() => handleSubmit(r._id)}>Submit</Button>
                </div>
              ),
            },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}
