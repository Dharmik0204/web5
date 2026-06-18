import { useEffect, useMemo, useState } from "react";
import { ResourcePage } from "../../components/ResourcePage";
import { SubjectFilterBar, useSubjects } from "../../components/admin/SubjectFilterBar";
import { BulkAttendancePanel } from "../../components/admin/BulkAttendancePanel";
import { userApi } from "../../services/resourceService";

export function AdminAttendancePage({ embedded = false, onDataChange }) {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [studentOptions, setStudentOptions] = useState([]);
  const { subjects } = useSubjects();
  const [refreshKey, setRefreshKey] = useState(0);

  const subjectOptions = useMemo(
    () => subjects.map((s) => ({ value: s._id, label: s.name })),
    [subjects]
  );

  const prefillSubject = useMemo(
    () => subjects.find((s) => s._id === selectedSubject) || null,
    [subjects, selectedSubject]
  );

  const filteredSubjectOptions = useMemo(() => {
    if (!selectedSubject) return subjectOptions;
    return subjectOptions.filter((o) => o.value === selectedSubject);
  }, [subjectOptions, selectedSubject]);

  useEffect(() => {
    userApi.listStudents({ limit: 100 }).then((res) => {
      setStudentOptions((res.data || []).map((s) => ({ value: s._id, label: `${s.user?.name} (${s.rollNumber})` })));
    });
  }, []);

  const handleSaved = () => {
    setRefreshKey((k) => k + 1);
    onDataChange?.();
  };

  const headerBanner = (
    <div className="stack-16">
      <SubjectFilterBar
        value={selectedSubject}
        onChange={setSelectedSubject}
        label="Select Subject for Attendance"
      />
      {selectedSubject ? (
        <BulkAttendancePanel key={`${selectedSubject}-${refreshKey}`} subjectId={selectedSubject} onSaved={handleSaved} />
      ) : (
        <div className="card info-banner warning-banner">
          <h3>Select a subject</h3>
          <p className="small">Choose a subject above to mark attendance for all students, or use the table below to manage individual records.</p>
        </div>
      )}
    </div>
  );

  return (
    <ResourcePage
      embedded={embedded}
      onDataChange={onDataChange}
      title="Attendance"
      breadcrumb="Admin / Attendance"
      endpoint="attendance"
      extraParams={selectedSubject ? { subject: selectedSubject } : {}}
      prefillSubject={prefillSubject}
      headerBanner={headerBanner}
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
        { name: "subject", label: "Subject", type: "select", options: filteredSubjectOptions },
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
