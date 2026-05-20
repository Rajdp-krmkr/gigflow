"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const leadController_1 = require("../controllers/leadController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const roleMiddleware_1 = require("../middleware/roleMiddleware");
const validateRequest_1 = require("../middleware/validateRequest");
const router = (0, express_1.Router)();
router.use(authMiddleware_1.protect);
router.get("/", [
    (0, express_validator_1.query)("status")
        .optional()
        .isIn(["new", "contacted", "qualified", "lost"])
        .withMessage("Invalid status filter"),
    (0, express_validator_1.query)("source")
        .optional()
        .isIn(["website", "instagram", "referral"])
        .withMessage("Invalid source filter"),
    (0, express_validator_1.query)("sort")
        .optional()
        .isIn(["latest", "oldest"])
        .withMessage("Sort must be latest or oldest"),
    (0, express_validator_1.query)("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be a positive integer"),
    validateRequest_1.validateRequest
], leadController_1.getLeads);
router.get("/:id", [(0, express_validator_1.param)("id").isMongoId().withMessage("Invalid lead id"), validateRequest_1.validateRequest], leadController_1.getLeadById);
router.post("/", [
    (0, express_validator_1.body)("name").trim().notEmpty().withMessage("Name is required"),
    (0, express_validator_1.body)("email").isEmail().withMessage("A valid email is required"),
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(["new", "contacted", "qualified", "lost"])
        .withMessage("Invalid status"),
    (0, express_validator_1.body)("source")
        .isIn(["website", "instagram", "referral"])
        .withMessage("Invalid source"),
    validateRequest_1.validateRequest
], leadController_1.createLead);
router.patch("/:id", [
    (0, express_validator_1.param)("id").isMongoId().withMessage("Invalid lead id"),
    (0, express_validator_1.body)("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
    (0, express_validator_1.body)("email").optional().isEmail().withMessage("A valid email is required"),
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(["new", "contacted", "qualified", "lost"])
        .withMessage("Invalid status"),
    (0, express_validator_1.body)("source")
        .optional()
        .isIn(["website", "instagram", "referral"])
        .withMessage("Invalid source"),
    validateRequest_1.validateRequest
], leadController_1.updateLead);
router.delete("/:id", [(0, express_validator_1.param)("id").isMongoId().withMessage("Invalid lead id"), validateRequest_1.validateRequest], (0, roleMiddleware_1.authorizeRoles)("admin"), leadController_1.deleteLead);
exports.default = router;
