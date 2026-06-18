import express from "express";
import { adminAnalytics, facultyAnalytics, studentAnalytics } from "../controllers/dashboardController.js";
import { allowRoles, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/admin", protect, allowRoles("admin"), adminAnalytics);
router.get("/faculty", protect, allowRoles("faculty"), facultyAnalytics);
router.get("/student", protect, allowRoles("student"), studentAnalytics);

export default router;
