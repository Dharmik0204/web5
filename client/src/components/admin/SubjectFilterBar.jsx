import { useEffect, useState } from "react";
import { resourceApi } from "../../services/resourceService";

export function SubjectFilterBar({ value, onChange, label = "Select Subject" }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceApi.list("subjects", { limit: 100 })
      .then((res) => setSubjects(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const selected = subjects.find((s) => s._id === value);

  return (
    <div className="subject-filter-bar card">
      <div className="subject-filter-row">
        <label className="field subject-filter-field">
          <span className="field-label">{label}</span>
          <select
            className="field-input"
            value={value || ""}
            onChange={(e) => onChange(e.target.value || null)}
            disabled={loading}
          >
            <option value="">{loading ? "Loading subjects..." : "All subjects"}</option>
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name} ({s.code}) — {s.course?.name || "No course"} · Sem {s.semester}
              </option>
            ))}
          </select>
        </label>
        {selected && (
          <div className="subject-filter-meta">
            <span className="badge badge-primary">{selected.code}</span>
            <span className="small">{selected.course?.name || "No course linked"} · Semester {selected.semester}</span>
          </div>
        )}
      </div>
      {!loading && subjects.length === 0 && (
        <p className="small warning-text">No subjects found. Add a course first, then create subjects from the Subjects tab.</p>
      )}
    </div>
  );
}

export function useSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceApi.list("subjects", { limit: 100 })
      .then((res) => setSubjects(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  return { subjects, loading };
}
