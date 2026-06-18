import { ResourcePage } from "../../components/ResourcePage";

export function AdminCoursesPage({ embedded = false, onDataChange }) {
  return (
    <ResourcePage
      embedded={embedded}
      onDataChange={onDataChange}
      title="Courses"
      breadcrumb="Admin / Courses"
      endpoint="courses"
      columns={[
        { key: "name", label: "Name" },
        { key: "code", label: "Code" },
        { key: "department", label: "Department" },
        { key: "seats", label: "Seats" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "name", label: "Course Name" },
        { name: "code", label: "Course Code" },
        { name: "department", label: "Department" },
        { name: "duration", label: "Duration" },
        { name: "seats", label: "Seats", type: "number" },
        { name: "status", label: "Status", type: "select", options: [{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }] },
      ]}
      getInitialForm={() => ({ status: "active", seats: 60, duration: "4 Years" })}
    />
  );
}
