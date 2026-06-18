import { useEffect, useMemo, useState } from "react";
import { ResourcePage } from "../../components/ResourcePage";
import { SubjectFilterBar, useSubjects } from "../../components/admin/SubjectFilterBar";
import { resourceApi } from "../../services/resourceService";

export function AdminTimetablePage({ embedded = false, onDataChange }) {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [courseOptions, setCourseOptions] = useState([]);
  const { subjects } = useSubjects();

  const subjectOptions = useMemo(
    () => subjects.map((s) => ({ value: s._id, label: `${s.name} (${s.code})` })),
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
    resourceApi.list("courses", { limit: 100 }).then((res) => {
      setCourseOptions((res.data || []).map((c) => ({ value: c._id, label: c.name })));
    });
  }, []);

  const headerBanner = (
    <div className="stack-16">
      <SubjectFilterBar
        value={selectedSubject}
        onChange={setSelectedSubject}
        label="Filter by Subject"
      />
      <div className="card info-banner">
        <h3>Timetable for Selected Subject</h3>
        <p className="small">
          Pick a subject above to view its schedule. Click <strong>Add New</strong> to add a class slot — course and subject are pre-filled when a subject is selected.
        </p>
      </div>
    </div>
  );

  return (
    <ResourcePage
      embedded={embedded}
      onDataChange={onDataChange}
      title="Timetable"
      breadcrumb="Admin / Timetable"
      endpoint="timetables"
      extraParams={selectedSubject ? { subject: selectedSubject } : {}}
      prefillSubject={prefillSubject}
      headerBanner={headerBanner}
      columns={[
        { key: "courseName", label: "Course" },
        { key: "subjectName", label: "Subject" },
        { key: "day", label: "Day" },
        { key: "time", label: "Time" },
        { key: "room", label: "Room" },
      ]}
      mapRow={(row) => ({
        ...row,
        courseName: row.course?.name || "-",
        subjectName: row.subject?.name || "-",
        time: `${row.startTime} - ${row.endTime}`,
      })}
      fields={[
        { name: "course", label: "Course", type: "select", options: courseOptions },
        { name: "subject", label: "Subject", type: "select", options: filteredSubjectOptions },
        { name: "day", label: "Day", type: "select", options: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => ({ value: d, label: d })) },
        { name: "startTime", label: "Start Time" },
        { name: "endTime", label: "End Time" },
        { name: "room", label: "Room" },
      ]}
      getInitialForm={() => ({ day: "Mon", startTime: "09:00", endTime: "10:00" })}
    />
  );
}
