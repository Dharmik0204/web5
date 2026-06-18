import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "../ui/Button";
import { DataTable } from "../ui/Table";
import { resourceApi, userApi } from "../../services/resourceService";

const calcGrade = (marks, maxMarks) => {
  const pct = (Number(marks) / Number(maxMarks)) * 100;
  if (pct >= 90) return "A";
  if (pct >= 80) return "B";
  if (pct >= 70) return "C";
  if (pct >= 60) return "D";
  return "F";
};

export function BulkMarksPanel({ subjectId, onSaved }) {
  const [students, setStudents] = useState([]);
  const [rows, setRows] = useState({});
  const [examType, setExamType] = useState("Internal");
  const [maxMarks, setMaxMarks] = useState(100);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!subjectId) return;
    setLoading(true);
    Promise.all([
      userApi.listStudents({ limit: 100 }),
      resourceApi.list("results", { subject: subjectId, limit: 100 }),
    ]).then(([studentsRes, resultsRes]) => {
      const list = studentsRes.data || [];
      setStudents(list);

      const existing = {};
      (resultsRes.data || []).forEach((r) => {
        const sid = r.student?._id || r.student;
        if (r.examType === examType) {
          existing[sid] = { marks: r.marks, grade: r.grade, resultId: r._id };
        }
      });

      const initial = {};
      list.forEach((s) => {
        initial[s._id] = existing[s._id] || { marks: "", grade: "" };
      });
      setRows(initial);
    }).finally(() => setLoading(false));
  }, [subjectId, examType]);

  const updateMarks = (studentId, marks) => {
    const grade = marks === "" ? "" : calcGrade(marks, maxMarks);
    setRows((prev) => ({ ...prev, [studentId]: { ...prev[studentId], marks, grade } }));
  };

  const handleSave = async () => {
    if (!subjectId) return;
    setSaving(true);
    try {
      await Promise.all(
        students.map((student) => {
          const entry = rows[student._id];
          const marks = Number(entry?.marks);
          if (Number.isNaN(marks) || entry?.marks === "") return Promise.resolve();

          const payload = {
            student: student._id,
            subject: subjectId,
            examType,
            marks,
            maxMarks: Number(maxMarks),
            grade: entry.grade || calcGrade(marks, maxMarks),
          };

          if (entry?.resultId) return resourceApi.update("results", entry.resultId, payload);
          return resourceApi.create("results", payload);
        })
      );

      toast.success("Marks saved for all students");
      onSaved?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save marks");
    } finally {
      setSaving(false);
    }
  };

  if (!subjectId) return null;

  const tableRows = students.map((s) => ({
    _id: s._id,
    name: s.user?.name || "-",
    rollNumber: s.rollNumber,
    marks: rows[s._id]?.marks ?? "",
    grade: rows[s._id]?.grade ?? "",
  }));

  return (
    <div className="card bulk-panel">
      <div className="bulk-panel-header">
        <div>
          <h3>Enter Marks (Subject-wise)</h3>
          <p className="small">Add or update marks for all students in this subject.</p>
        </div>
        <div className="bulk-panel-actions">
          <label className="field">
            <span className="field-label">Exam Type</span>
            <input className="field-input" value={examType} onChange={(e) => setExamType(e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Max Marks</span>
            <input className="field-input" type="number" value={maxMarks} onChange={(e) => setMaxMarks(e.target.value)} />
          </label>
          <Button onClick={handleSave} loading={saving} disabled={loading || !students.length}>
            Save All Marks
          </Button>
        </div>
      </div>
      <DataTable
        loading={loading}
        columns={[
          { key: "name", label: "Student" },
          { key: "rollNumber", label: "Roll No." },
          {
            key: "marks",
            label: "Marks",
            render: (row) => (
              <input
                className="field-input marks-input"
                type="number"
                min="0"
                max={maxMarks}
                value={rows[row._id]?.marks ?? ""}
                onChange={(e) => updateMarks(row._id, e.target.value)}
                placeholder="0"
              />
            ),
          },
          {
            key: "grade",
            label: "Grade",
            render: (row) => <span className="badge badge-primary">{rows[row._id]?.grade || "-"}</span>,
          },
        ]}
        rows={tableRows}
      />
    </div>
  );
}
