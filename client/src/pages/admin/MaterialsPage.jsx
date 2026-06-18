import { useEffect, useState } from "react";
import { ResourcePage } from "../../components/ResourcePage";
import { resourceApi } from "../../services/resourceService";

export function AdminMaterialsPage({ embedded = false, onDataChange }) {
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
      title="Study Materials"
      breadcrumb="Admin / Materials"
      endpoint="study-materials"
      columns={[
        { key: "title", label: "Title" },
        { key: "subjectName", label: "Subject" },
        { key: "fileUrl", label: "File" },
      ]}
      mapRow={(row) => ({ ...row, subjectName: row.subject?.name || "-" })}
      fields={[
        { name: "title", label: "Title" },
        { name: "subject", label: "Subject", type: "select", options: subjectOptions },
        { name: "description", label: "Description", type: "textarea" },
        { name: "fileUrl", label: "File URL" },
      ]}
    />
  );
}
