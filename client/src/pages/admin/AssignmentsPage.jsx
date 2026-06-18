import { useEffect, useState } from "react";
import { ResourcePage } from "../../components/ResourcePage";
import { resourceApi } from "../../services/resourceService";

export function AdminAssignmentsPage({ embedded = false, onDataChange }) {
  const [subjectOptions, setSubjectOptions] = useState([]);

  useEffect(() => {
    resourceApi.list("subjects", { limit: 100 }).then((res) => {
      setSubjectOptions((res.data || []).map((s) => ({ value: s._id, label: s.name })));
    });
  }, []);

  return (
    <ResourcePage
      embedded={embedded}
      onDataChange={onDataChange}
      title="Assignments"
      breadcrumb="Admin / Assignments"
      endpoint="assignments"
      columns={[
        { key: "title", label: "Title" },
        { key: "subjectName", label: "Subject" },
        { key: "dueDate", label: "Due Date", render: (r) => new Date(r.dueDate).toLocaleDateString() },
        { key: "status", label: "Status" },
      ]}
      mapRow={(row) => ({ ...row, subjectName: row.subject?.name || "-" })}
      fields={[
        { name: "title", label: "Title" },
        { name: "subject", label: "Subject", type: "select", options: subjectOptions },
        { name: "description", label: "Description", type: "textarea" },
        { name: "dueDate", label: "Due Date", type: "date" },
        { name: "fileUrl", label: "File URL (optional)" },
      ]}
      getInitialForm={() => ({ dueDate: new Date().toISOString().slice(0, 10), status: "active" })}
    />
  );
}
