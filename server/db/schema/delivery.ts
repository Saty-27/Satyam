import { pgTable, text, varchar, uuid, timestamptz, boolean, date, jsonb } from "drizzle-orm/pg-core";
import { users } from "./users";

// Delivery Partners (Drivers)
export const deliveryPartners = pgTable("delivery_partners", {
  id: uuid("id").primaryKey().defaultRandom(),
  fullName: text("full_name").notNull(),
  email: text("email"),
  phone: varchar("phone", { length: 15 }).notNull().unique(),
  username: varchar("username", { length: 50 }).unique(),
  passwordHash: text("password_hash"),
  aadhaarNumber: varchar("aadhaar_number", { length: 20 }),
  panNumber: varchar("pan_number", { length: 20 }),
  dob: date("dob"),
  vehicleType: varchar("vehicle_type", { length: 50 }), // "bike", "car", "van"
  licenseNumber: varchar("license_number", { length: 50 }),
  address: text("address"),
  zone: varchar("zone", { length: 100 }), // "Bandra", "Santacruz", etc.
  status: varchar("status", { length: 50 }).default("pending_verification"), // active | blocked | suspended | pending_verification
  verified: boolean("verified").default(false),
  createdAt: timestamptz("created_at").defaultNow(),
  updatedAt: timestamptz("updated_at").defaultNow(),
});

// Driver Documents (Aadhaar, PAN, etc.)
export const driverDocuments = pgTable("driver_documents", {
  id: uuid("id").primaryKey().defaultRandom(),
  deliveryPartnerId: uuid("delivery_partner_id")
    .notNull()
    .references(() => deliveryPartners.id, { onDelete: "cascade" }),
  docType: varchar("doc_type", { length: 50 }).notNull(), // "aadhaar_front", "aadhaar_back", "pan", "address_proof", "profile"
  storagePath: text("storage_path").notNull(), // S3 key or local path
  uploadedAt: timestamptz("uploaded_at").defaultNow(),
  verified: boolean("verified").default(false),
  verifierId: uuid("verifier_id"),
  verifiedAt: timestamptz("verified_at"),
});

// Driver Assignments (Order assignments)
export const driverAssignments = pgTable("driver_assignments", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id"), // Foreign key to orders table (if exists)
  deliveryPartnerId: uuid("delivery_partner_id")
    .notNull()
    .references(() => deliveryPartners.id, { onDelete: "cascade" }),
  assignedBy: uuid("assigned_by"), // Admin user ID
  assignedAt: timestamptz("assigned_at").defaultNow(),
  status: varchar("status", { length: 50 }).default("assigned"), // assigned | accepted | declined | in_progress | completed | cancelled
  statusHistory: jsonb("status_history").default("[]"), // [{status, ts, actor}]
  proofImagePath: text("proof_image_path"), // POD image
  signaturePath: text("signature_path"), // Signature image
  notes: text("notes"),
  completedAt: timestamptz("completed_at"),
  createdAt: timestamptz("created_at").defaultNow(),
  updatedAt: timestamptz("updated_at").defaultNow(),
});

// Zones
export const zones = pgTable("zones", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  city: varchar("city", { length: 100 }),
  areaGeo: jsonb("area_geo"), // Polygon GeoJSON
  createdAt: timestamptz("created_at").defaultNow(),
});

// Audit Logs
export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  actorId: uuid("actor_id"),
  actorType: varchar("actor_type", { length: 50 }), // "admin", "system"
  action: varchar("action", { length: 100 }),
  meta: jsonb("meta"),
  createdAt: timestamptz("created_at").defaultNow(),
});
