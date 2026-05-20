import { Router } from "express";
import { body, param, query } from "express-validator";
import {
  createLead,
  deleteLead,
  exportLeads,
  getLeadById,
  getLeads,
  updateLead
} from "../controllers/leadController";
import { protect } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";
import { validateRequest } from "../middleware/validateRequest";

const router = Router();

router.use(protect);

router.get(
  "/",
  [
    query("status")
      .optional()
      .isIn(["new", "contacted", "qualified", "lost"])
      .withMessage("Invalid status filter"),
    query("source")
      .optional()
      .isIn(["website", "instagram", "referral"])
      .withMessage("Invalid source filter"),
    query("sort")
      .optional()
      .isIn(["latest", "oldest"])
      .withMessage("Sort must be latest or oldest"),
    query("page")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Page must be a positive integer"),
    validateRequest
  ],
  getLeads
);

// Export CSV of leads (uses same query params as listing)
router.get(
  "/export",
  [
    query("status")
      .optional()
      .isIn(["new", "contacted", "qualified", "lost"])
      .withMessage("Invalid status filter"),
    query("source")
      .optional()
      .isIn(["website", "instagram", "referral"])
      .withMessage("Invalid source filter"),
    query("sort")
      .optional()
      .isIn(["latest", "oldest"])
      .withMessage("Sort must be latest or oldest"),
    validateRequest
  ],
  exportLeads
);

router.get(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid lead id"), validateRequest],
  getLeadById
);

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("A valid email is required"),
    body("status")
      .optional()
      .isIn(["new", "contacted", "qualified", "lost"])
      .withMessage("Invalid status"),
    body("source")
      .isIn(["website", "instagram", "referral"])
      .withMessage("Invalid source"),
    validateRequest
  ],
  createLead
);

router.patch(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid lead id"),
    body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
    body("email").optional().isEmail().withMessage("A valid email is required"),
    body("status")
      .optional()
      .isIn(["new", "contacted", "qualified", "lost"])
      .withMessage("Invalid status"),
    body("source")
      .optional()
      .isIn(["website", "instagram", "referral"])
      .withMessage("Invalid source"),
    validateRequest
  ],
  updateLead
);

router.delete(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid lead id"), validateRequest],
  authorizeRoles("admin"),
  deleteLead
);

export default router;
