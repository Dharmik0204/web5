import { useEffect, useState } from "react";
import { resourceApi } from "../services/resourceService";

export function useLookup() {
  const [courses, setCourses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    Promise.all([
      resourceApi.list("courses", { limit: 100 }),
      resourceApi.list("subjects", { limit: 100 }),
    ]).then(([c, s]) => {
      setCourses(c.data || []);
      setSubjects(s.data || []);
    }).catch(() => {});
  }, []);

  const loadStudents = async () => {
    const res = await resourceApi.list("users/students".replace("users/", ""), { limit: 100 });
    // students come from /users/students - use userApi instead
  };

  const courseOptions = courses.map((c) => ({ value: c._id, label: `${c.name} (${c.code})` }));
  const subjectOptions = subjects.map((s) => ({ value: s._id, label: `${s.name} (${s.code})` }));

  return { courses, subjects, courseOptions, subjectOptions };
}
