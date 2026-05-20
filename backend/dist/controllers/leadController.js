"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLead = exports.updateLead = exports.getLeadById = exports.getLeads = exports.createLead = void 0;
const Lead_1 = require("../models/Lead");
const apiError_1 = require("../utils/apiError");
const asyncHandler_1 = require("../utils/asyncHandler");
const PAGE_LIMIT = 10;
exports.createLead = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new apiError_1.ApiError(401, "Unauthorized");
    }
    const { name, email, status, source } = req.body;
    const lead = await Lead_1.Lead.create({
        name,
        email,
        status: status || "new",
        source,
        createdBy: req.user.userId
    });
    res.status(201).json({
        success: true,
        data: lead
    });
});
exports.getLeads = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const status = req.query.status;
    const source = req.query.source;
    const search = req.query.search;
    const sort = req.query.sort || "latest";
    const page = Math.max(Number(req.query.page) || 1, 1);
    const filter = {};
    if (status) {
        filter.status = status;
    }
    if (source) {
        filter.source = source;
    }
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } }
        ];
    }
    const total = await Lead_1.Lead.countDocuments(filter);
    const leads = await Lead_1.Lead.find(filter)
        .sort({ createdAt: sort === "oldest" ? 1 : -1 })
        .skip((page - 1) * PAGE_LIMIT)
        .limit(PAGE_LIMIT);
    res.status(200).json({
        success: true,
        data: leads,
        pagination: {
            page,
            limit: PAGE_LIMIT,
            total,
            pages: Math.ceil(total / PAGE_LIMIT)
        }
    });
});
exports.getLeadById = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const lead = await Lead_1.Lead.findById(req.params.id);
    if (!lead) {
        throw new apiError_1.ApiError(404, "Lead not found");
    }
    res.status(200).json({
        success: true,
        data: lead
    });
});
exports.updateLead = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new apiError_1.ApiError(401, "Unauthorized");
    }
    const { name, email, status, source } = req.body;
    const lead = await Lead_1.Lead.findById(req.params.id);
    if (!lead) {
        throw new apiError_1.ApiError(404, "Lead not found");
    }
    // Only allow owner (sales) or admin to update
    if (req.user.role === "sales" && lead.createdBy.toString() !== req.user.userId) {
        throw new apiError_1.ApiError(403, "Forbidden: You can only edit your own leads");
    }
    const updatedLead = await Lead_1.Lead.findByIdAndUpdate(req.params.id, {
        ...(name ? { name } : {}),
        ...(email ? { email } : {}),
        ...(status ? { status } : {}),
        ...(source ? { source } : {})
    }, {
        new: true,
        runValidators: true
    });
    res.status(200).json({
        success: true,
        data: updatedLead
    });
});
exports.deleteLead = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new apiError_1.ApiError(401, "Unauthorized");
    }
    const lead = await Lead_1.Lead.findById(req.params.id);
    if (!lead) {
        throw new apiError_1.ApiError(404, "Lead not found");
    }
    // Only allow owner (sales) or admin to delete
    if (req.user.role === "sales" && lead.createdBy.toString() !== req.user.userId) {
        throw new apiError_1.ApiError(403, "Forbidden: You can only delete your own leads");
    }
    await Lead_1.Lead.findByIdAndDelete(req.params.id);
    res.status(200).json({
        success: true,
        message: "Lead deleted successfully"
    });
});
