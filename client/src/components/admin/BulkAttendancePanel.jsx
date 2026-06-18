import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "../ui/Button";
import { DataTable } from "../ui/Table";
import { resourceApi, userApi } from "../../services/resourceService";

export function BulkAttendancePanel({ subjectId, onSaved }) {
  const [students, setStudents] = useState([]);
  const [rows, setRows] = useState({});
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!subjectId) return;
    setLoading(true);
    userApi.listStudents({ limit: 100 })
      .then((res) => {
        const list = res.data || [];
        setStudents(list);
        const initial = {};
        list.forEach((s) => { initial[s._id] = "present"; });
        setRows(initial);
      })
      .finally(() => setLoading(false));
  }, [subjectId]);

  const handleSave = async () => {
    if (!subjectId) return;
    setSaving(true);
    try {
      const existing = await resourceApi.list("attendance", { subject: subjectId, limit: 100 });
      const byStudent = {};
      (existing.data || []).forEach((a) => {
        const d = new Date(a.date).toISOString().slice(0, 10);
        if (d === date) byStudent[a.student?._id || a.student] = a;
      });

      await Promise.all(
        students.map((student) => {
          const status = rows[student._id] || "present";
          const found = byStudent[student._id];
          const payload = { student: student._id, subject: subjectId, date, status };
          if (found) return resourceApi.update("attendance", found._id, payload);
          return resourceApi.create("attendance", payload);
        })
      );

      toast.success("Attendance saved for all students");
      onSaved?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save attendance");
    } finally {
      setSaving(false);
    }
  };

  if (!subjectId) return null;

  const tableRows = students.map((s) => ({
    _id: s._id,
    name: s.user?.name || "-",
    rollNumber: s.rollNumber,
    status: rows[s._id] || "present",
  }));

  return (
    <div className="card bulk-panel">
      <div className="bulk-panel-header">
        <div>
          <h3>Mark Attendance (Subject-wise)</h3>
          <p className="small">Set attendance for all students on the selected date.</p>
        </div>
        <div className="bulk-panel-actions">
          <label className="field">
            <span className="field-label">Date</span>
            <input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <Button onClick={handleSave} loading={saving} disabled={loading || !students.length}>
            Save All
          </Button>
        </div>
      </div>
      <DataTable
        loading={loading}
        columns={[
          { key: "name", label: "Student" },
          { key: "rollNumber", label: "Roll No." },
          {
            key: "status",
            label: "Status",
            render: (row) => (
              <select
                className="field-input status-select"
                value={rows[row._id] || "present"}
                onChange={(e) => setRows((prev) => ({ ...prev, [row._id]: e.target.value }))}
              >
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
              </select>
            ),
          },
        ]}
        rows={tableRows}
      />
    </div>
  );
}
