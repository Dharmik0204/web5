import express from "express";
import { allowRoles, protect } from "../middleware/authMiddleware.js";
import {
  createUserWithProfile,
  deleteUser,
  listFacultyProfiles,
  listStudents,
  listUsers,
  updateUser,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/students", protect, allowRoles("admin", "faculty"), listStudents);
router.get("/faculty", protect, allowRoles("admin"), listFacultyProfiles);
router.get("/:role", protect, allowRoles("admin"), listUsers);
router.post("/", protect, allowRoles("admin"), createUserWithProfile);
router.put("/:id", protect, allowRoles("admin"), updateUser);
router.delete("/:id", protect, allowRoles("admin"), deleteUser);

export default router;
