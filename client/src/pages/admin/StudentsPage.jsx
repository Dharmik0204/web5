import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "../../components/ui/PageHeader";
import { DataTable } from "../../components/ui/Table";
import { Pagination } from "../../components/ui/Pagination";
import { Input } from "../../components/ui/Input";
import { userApi } from "../../services/resourceService";

export function AdminStudentsPage({ embedded = false }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await userApi.listStudents({ page, search, limit: 8 });
      setItems(res.data);
      setTotalPages(res.pagination?.totalPages || 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [page, search]);

  return (
    <div className={embedded ? "embedded-resource" : "stack-24"}>
      {!embedded && (
        <PageHeader breadcrumb="Admin / Students" title="Student Management" description="View enrolled students and academic profiles." />
      )}
      {embedded && <h3>Students</h3>}
      <div className={embedded ? "toolbar" : "card toolbar"}>
        <Input label="Search" value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} placeholder="Search by roll number..." />
      </div>
      <div className={embedded ? "table-card" : "card table-card"}>
        <DataTable
          loading={loading}
          columns={[
            { key: "name", label: "Name", render: (r) => r.user?.name },
            { key: "email", label: "Email", render: (r) => r.user?.email },
            { key: "rollNumber", label: "Roll No." },
            { key: "course", label: "Course", render: (r) => r.course?.name || "-" },
            { key: "semester", label: "Semester" },
            { key: "status", label: "Status" },
          ]}
          rows={items}
        />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  );
}
