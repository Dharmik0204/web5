import { useEffect, useState } from "react";
import { ResourcePage } from "../../components/ResourcePage";
import { resourceApi } from "../../services/resourceService";

export function AdminSubjectsPage({ embedded = false, onDataChange }) {
  const [courseOptions, setCourseOptions] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);

  useEffect(() => {
    resourceApi.list("courses", { limit: 100 })
      .then((res) => {
        setCourseOptions((res.data || []).map((c) => ({ value: c._id, label: `${c.name} (${c.code})` })));
      })
      .finally(() => setLoadingCourses(false));
  }, []);

  const headerBanner = !loadingCourses && courseOptions.length === 0 ? (
    <div className="card info-banner warning-banner">
      <h3>Step 1: Create a Course first</h3>
      <p className="small">Go to the <strong>Courses</strong> tab and click <strong>Add New</strong> before adding subjects.</p>
    </div>
  ) : (
    <div className="card info-banner">
      <h3>Add Subject</h3>
      <ol className="help-steps">
        <li>Click <strong>Add New</strong> below.</li>
        <li>Enter subject name and code (e.g. Data Structures — CS201).</li>
        <li>Select the course, semester, and credits — then save.</li>
        <li>Use the <strong>Timetable</strong>, <strong>Attendance</strong>, and <strong>Marks</strong> tabs with subject filter to manage each subject.</li>
      </ol>
    </div>
  );

  return (
    <ResourcePage
      embedded={embedded}
      onDataChange={onDataChange}
      title="Subjects"
      breadcrumb="Admin / Subjects"
      endpoint="subjects"
      canCreate={courseOptions.length > 0}
      headerBanner={headerBanner}
      columns={[
        { key: "name", label: "Name" },
        { key: "code", label: "Code" },
        { key: "courseName", label: "Course" },
        { key: "semester", label: "Semester" },
        { key: "credits", label: "Credits" },
      ]}
      mapRow={(row) => ({ ...row, courseName: row.course?.name || "-" })}
      fields={[
        { name: "name", label: "Subject Name" },
        { name: "code", label: "Subject Code" },
        { name: "course", label: "Course", type: "select", options: courseOptions },
        { name: "semester", label: "Semester", type: "number" },
        { name: "credits", label: "Credits", type: "number" },
      ]}
      getInitialForm={() => ({ semester: 1, credits: 3 })}
    />
  );
}
