import { useEffect, useState } from "react";
import { ResourcePage } from "../../components/ResourcePage";
import { resourceApi } from "../../services/resourceService";
import { userApi } from "../../services/resourceService";

export function FacultyAttendancePage() {
  const [subjectOptions, setSubjectOptions] = useState([]);
  const [studentOptions, setStudentOptions] = useState([]);

  useEffect(() => {
    Promise.all([
      resourceApi.list("subjects", { limit: 100 }),
      userApi.listStudents({ limit: 100 }),
    ]).then(([subjects, students]) => {
      setSubjectOptions((subjects.data || []).map((s) => ({ value: s._id, label: s.name })));
      setStudentOptions((students.data || []).map((s) => ({ value: s._id, label: `${s.user?.name} (${s.rollNumber})` })));
    });
  }, []);

  return (
    <ResourcePage
      title="Attendance"
      breadcrumb="Faculty / Attendance"
      endpoint="attendance"
      canDelete={false}
      columns={[
        { key: "studentName", label: "Student" },
        { key: "subjectName", label: "Subject" },
        { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleDateString() },
        { key: "status", label: "Status" },
      ]}
      mapRow={(row) => ({
        ...row,
        studentName: row.student?.user?.name || "-",
        subjectName: row.subject?.name || "-",
      })}
      fields={[
        { name: "student", label: "Student", type: "select", options: studentOptions },
        { name: "subject", label: "Subject", type: "select", options: subjectOptions },
        { name: "date", label: "Date", type: "date" },
        { name: "status", label: "Status", type: "select", options: [
          { value: "present", label: "Present" },
          { value: "absent", label: "Absent" },
          { value: "late", label: "Late" },
        ] },
      ]}
      getInitialForm={() => ({ status: "present", date: new Date().toISOString().slice(0, 10) })}
    />
  );
}
