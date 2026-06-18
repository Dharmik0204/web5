import { ResourcePage } from "../../components/ResourcePage";

export function AdminNoticesPage({ embedded = false, onDataChange }) {
  return (
    <ResourcePage
      embedded={embedded}
      onDataChange={onDataChange}
      title="Notices"
      breadcrumb="Admin / Notices"
      endpoint="notices"
      columns={[
        { key: "title", label: "Title" },
        { key: "audience", label: "Audience" },
        { key: "priority", label: "Priority" },
      ]}
      fields={[
        { name: "title", label: "Title" },
        { name: "content", label: "Content", type: "textarea" },
        { name: "audience", label: "Audience", type: "select", options: [
          { value: "all", label: "All" },
          { value: "student", label: "Students" },
          { value: "faculty", label: "Faculty" },
        ] },
        { name: "priority", label: "Priority", type: "select", options: [
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High" },
        ] },
      ]}
      getInitialForm={() => ({ audience: "all", priority: "medium" })}
    />
  );
}
