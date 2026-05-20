import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import path from "path";

// Load env from root
config({ path: path.join(__dirname, "../.env") });

import { User } from "../src/models/User";
import { Lead } from "../src/models/Lead";

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/smart-leads-dashboard";

const seed = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log("✓ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Lead.deleteMany({});
    console.log("✓ Cleared existing data");

    // Create test users
    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@gigflow.com",
      password: "admin123",
      role: "admin"
    });
    console.log(`✓ Created admin: ${adminUser.email}`);

    const salesUser1 = await User.create({
      name: "John Sales",
      email: "john@gigflow.com",
      password: "sales123",
      role: "sales"
    });
    console.log(`✓ Created sales user 1: ${salesUser1.email}`);

    const salesUser2 = await User.create({
      name: "Jane Sales",
      email: "jane@gigflow.com",
      password: "sales123",
      role: "sales"
    });
    console.log(`✓ Created sales user 2: ${salesUser2.email}`);

    // Create test leads
    const leads = await Lead.insertMany([
      {
        name: "Acme Corporation",
        email: "contact@acme.com",
        status: "qualified",
        source: "website",
        createdBy: salesUser1._id
      },
      {
        name: "Tech Startup Inc",
        email: "hello@techstartup.com",
        status: "new",
        source: "instagram",
        createdBy: salesUser1._id
      },
      {
        name: "Global Services Ltd",
        email: "sales@globalservices.com",
        status: "contacted",
        source: "referral",
        createdBy: salesUser2._id
      },
      {
        name: "Innovation Labs",
        email: "info@innovationlabs.io",
        status: "lost",
        source: "website",
        createdBy: salesUser2._id
      },
      {
        name: "E-Commerce Platform",
        email: "partnerships@ecomm.com",
        status: "new",
        source: "instagram",
        createdBy: adminUser._id
      }
    ]);
    console.log(`✓ Created ${leads.length} test leads`);

    console.log("\n📊 Seed Complete!\n");
    console.log("Test Credentials:");
    console.log("─────────────────");
    console.log("Admin:  admin@gigflow.com / admin123");
    console.log("Sales1: john@gigflow.com / sales123");
    console.log("Sales2: jane@gigflow.com / sales123");
    console.log("");
  } catch (error) {
    console.error("❌ Seed failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("✓ Disconnected from MongoDB");
  }
};

seed();
