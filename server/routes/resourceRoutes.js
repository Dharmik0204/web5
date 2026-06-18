import express from "express";
import { allowRoles, protect } from "../middleware/authMiddleware.js";
import {
  attendanceStudentGuard,
  resultStudentGuard,
  studentCourseScope,
  studentDataScope,
} from "../middleware/studentScopeMiddleware.js";
import {
  assignmentController,
  attendanceController,
  courseController,
  getMySubmissions,
  noticeController,
  resultController,
  studyMaterialController,
  subjectController,
  submitAssignment,
  timetableController,
  uploadFile,
} from "../controllers/resourceController.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

const call = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

const crudRoutes = (path, controller, readRoles = ["admin", "faculty", "student"], writeRoles = ["admin", "faculty"]) => {
  router.get(`/${path}`, protect, allowRoles(...readRoles), call((req, res) => controller.list(req, res)));
  router.get(`/${path}/:id`, protect, allowRoles(...readRoles), call((req, res) => controller.getOne(req, res)));
  router.post(`/${path}`, protect, allowRoles(...writeRoles), call((req, res) => controller.create(req, res)));
  router.put(`/${path}/:id`, protect, allowRoles(...writeRoles), call((req, res) => controller.update(req, res)));
  router.delete(`/${path}/:id`, protect, allowRoles("admin"), call((req, res) => controller.remove(req, res)));
};

crudRoutes("courses", courseController);
crudRoutes("subjects", subjectController);

router.get("/attendance", protect, allowRoles("admin", "faculty", "student"), studentDataScope, call((req, res) => attendanceController.list(req, res)));
router.get("/attendance/:id", protect, allowRoles("admin", "faculty", "student"), attendanceStudentGuard, call((req, res) => attendanceController.getOne(req, res)));
router.post("/attendance", protect, allowRoles("admin", "faculty"), call((req, res) => attendanceController.create(req, res)));
router.put("/attendance/:id", protect, allowRoles("admin", "faculty"), call((req, res) => attendanceController.update(req, res)));
router.delete("/attendance/:id", protect, allowRoles("admin"), call((req, res) => attendanceController.remove(req, res)));

router.get("/results", protect, allowRoles("admin", "faculty", "student"), studentDataScope, call((req, res) => resultController.list(req, res)));
router.get("/results/:id", protect, allowRoles("admin", "faculty", "student"), resultStudentGuard, call((req, res) => resultController.getOne(req, res)));
router.post("/results", protect, allowRoles("admin", "faculty"), call((req, res) => resultController.create(req, res)));
router.put("/results/:id", protect, allowRoles("admin", "faculty"), call((req, res) => resultController.update(req, res)));
router.delete("/results/:id", protect, allowRoles("admin"), call((req, res) => resultController.remove(req, res)));

crudRoutes("assignments", assignmentController);
crudRoutes("study-materials", studyMaterialController);
crudRoutes("notices", noticeController, ["admin", "faculty", "student"], ["admin", "faculty"]);

router.get("/timetables", protect, allowRoles("admin", "faculty", "student"), studentCourseScope, call((req, res) => timetableController.list(req, res)));
router.get("/timetables/:id", protect, allowRoles("admin", "faculty", "student"), call((req, res) => timetableController.getOne(req, res)));
router.post("/timetables", protect, allowRoles("admin", "faculty"), call((req, res) => timetableController.create(req, res)));
router.put("/timetables/:id", protect, allowRoles("admin", "faculty"), call((req, res) => timetableController.update(req, res)));
router.delete("/timetables/:id", protect, allowRoles("admin"), call((req, res) => timetableController.remove(req, res)));

router.post("/upload", protect, allowRoles("admin", "faculty", "student"), upload.single("file"), uploadFile);
router.post("/assignments/:id/submit", protect, allowRoles("student"), submitAssignment);
router.get("/submissions/me", protect, allowRoles("student"), getMySubmissions);

export default router;
