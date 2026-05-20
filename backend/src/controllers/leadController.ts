import { Response } from "express";
import { FilterQuery } from "mongoose";
import { Lead, ILead, LeadSource, LeadStatus } from "../models/Lead";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";
import { AuthenticatedRequest } from "../types/request";

const PAGE_LIMIT = 10;

export const createLead = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    throw new ApiError(401, "Unauthorized");
  }

  const { name, email, status, source } = req.body as {
    name: string;
    email: string;
    status?: LeadStatus;
    source: LeadSource;
  };

  const lead = await Lead.create({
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

export const getLeads = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const status = req.query.status as LeadStatus | undefined;
  const source = req.query.source as LeadSource | undefined;
  const search = req.query.search as string | undefined;
  const sort = (req.query.sort as "latest" | "oldest" | undefined) || "latest";
  const page = Math.max(Number(req.query.page) || 1, 1);

  const filter: FilterQuery<ILead> = {};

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

  const total = await Lead.countDocuments(filter);
  const leads = await Lead.find(filter)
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

export const getLeadById = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new ApiError(404, "Lead not found");
  }

  res.status(200).json({
    success: true,
    data: lead
  });
});

export const updateLead = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    throw new ApiError(401, "Unauthorized");
  }

  const { name, email, status, source } = req.body as {
    name?: string;
    email?: string;
    status?: LeadStatus;
    source?: LeadSource;
  };

  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new ApiError(404, "Lead not found");
  }

  // Only allow owner (sales) or admin to update
  if (req.user.role === "sales" && lead.createdBy.toString() !== req.user.userId) {
    throw new ApiError(403, "Forbidden: You can only edit your own leads");
  }

  const updatedLead = await Lead.findByIdAndUpdate(
    req.params.id,
    {
      ...(name ? { name } : {}),
      ...(email ? { email } : {}),
      ...(status ? { status } : {}),
      ...(source ? { source } : {})
    },
    {
      new: true,
      runValidators: true
    }
  );

  res.status(200).json({
    success: true,
    data: updatedLead
  });
});

export const deleteLead = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    throw new ApiError(401, "Unauthorized");
  }

  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new ApiError(404, "Lead not found");
  }

  // Only allow owner (sales) or admin to delete
  if (req.user.role === "sales" && lead.createdBy.toString() !== req.user.userId) {
    throw new ApiError(403, "Forbidden: You can only delete your own leads");
  }

  await Lead.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Lead deleted successfully"
  });
});
