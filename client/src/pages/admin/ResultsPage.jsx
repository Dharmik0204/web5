import { useEffect, useMemo, useState } from "react";
import { ResourcePage } from "../../components/ResourcePage";
import { SubjectFilterBar, useSubjects } from "../../components/admin/SubjectFilterBar";
import { BulkMarksPanel } from "../../components/admin/BulkMarksPanel";
import { userApi } from "../../services/resourceService";

export function AdminResultsPage({ embedded = false, onDataChange }) {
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
        label="Select Subject for Marks"
      />
      {selectedSubject ? (
        <BulkMarksPanel key={`${selectedSubject}-${refreshKey}`} subjectId={selectedSubject} onSaved={handleSaved} />
      ) : (
        <div className="card info-banner warning-banner">
          <h3>Select a subject</h3>
          <p className="small">Choose a subject above to enter marks for all students, or use the table below for individual records.</p>
        </div>
      )}
    </div>
  );

  return (
    <ResourcePage
      embedded={embedded}
      onDataChange={onDataChange}
      title="Marks & Results"
      breadcrumb="Admin / Results"
      endpoint="results"
      extraParams={selectedSubject ? { subject: selectedSubject } : {}}
      prefillSubject={prefillSubject}
      headerBanner={headerBanner}
      columns={[
        { key: "studentName", label: "Student" },
        { key: "subjectName", label: "Subject" },
        { key: "examType", label: "Exam" },
        { key: "marks", label: "Marks" },
        { key: "grade", label: "Grade" },
      ]}
      mapRow={(row) => ({
        ...row,
        studentName: row.student?.user?.name || "-",
        subjectName: row.subject?.name || "-",
      })}
      fields={[
        { name: "student", label: "Student", type: "select", options: studentOptions },
        { name: "subject", label: "Subject", type: "select", options: filteredSubjectOptions },
        { name: "examType", label: "Exam Type" },
        { name: "marks", label: "Marks", type: "number" },
        { name: "maxMarks", label: "Max Marks", type: "number" },
        { name: "grade", label: "Grade" },
      ]}
      getInitialForm={() => ({ examType: "Internal", maxMarks: 100 })}
    />
  );
}
