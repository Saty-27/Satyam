import { Router, Request, Response } from "express";
import { db } from "../../db";
import { deliveryPartners, driverDocuments, driverAssignments, auditLogs } from "../../db/schema/delivery";
import { eq, ilike } from "drizzle-orm";
import bcrypt from "bcryptjs";

const router = Router();

// Create Delivery Partner
router.post("/delivery-partners", async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phone,
      aadhaarNumber,
      panNumber,
      dob,
      vehicleType,
      licenseNumber,
      address,
      zone,
    } = req.body;

    // Generate username and temporary password
    const username = `driver_${zone.toLowerCase()}_${Math.floor(Math.random() * 9000 + 1000)}`;
    const tempPassword = Math.random().toString(36).slice(-8);
    const passwordHash = await bcrypt.hash(tempPassword, 12);

    // Create driver in pending_verification status
    const driver = await db
      .insert(deliveryPartners)
      .values({
        fullName,
        email,
        phone,
        username,
        passwordHash,
        aadhaarNumber,
        panNumber,
        dob,
        vehicleType,
        licenseNumber,
        address,
        zone,
        status: "pending_verification",
      })
      .returning();

    // Audit log
    await db.insert(auditLogs).values({
      actorId: (req as any).user?.id,
      actorType: "admin",
      action: "create_driver",
      meta: { driverId: driver[0].id, phone },
    });

    res.json({
      success: true,
      driver: driver[0],
      credentials: {
        username,
        tempPassword,
        message: "Please copy credentials and share securely with driver",
      },
    });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// List Delivery Partners (with filters)
router.get("/delivery-partners", async (req: Request, res: Response) => {
  try {
    const { zone, status, verified, search } = req.query;
    let query = db.select().from(deliveryPartners);

    if (zone) query = query.where(eq(deliveryPartners.zone, zone as string));
    if (status) query = query.where(eq(deliveryPartners.status, status as string));
    if (verified === "true") query = query.where(eq(deliveryPartners.verified, true));
    if (search)
      query = query.where(ilike(deliveryPartners.fullName, `%${search}%`));

    const drivers = await query;
    res.json({ drivers });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Get Driver Detail with Documents
router.get("/delivery-partners/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const driver = await db.query.deliveryPartners.findFirst({
      where: eq(deliveryPartners.id, id),
    });

    const docs = await db
      .select()
      .from(driverDocuments)
      .where(eq(driverDocuments.deliveryPartnerId, id));

    const assignments = await db
      .select()
      .from(driverAssignments)
      .where(eq(driverAssignments.deliveryPartnerId, id));

    res.json({ driver, documents: docs, assignments });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Verify Driver Documents
router.patch("/delivery-partners/:id/verify", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { verified } = req.body;

    await db
      .update(deliveryPartners)
      .set({
        verified,
        status: verified ? "active" : "pending_verification",
        updatedAt: new Date(),
      })
      .where(eq(deliveryPartners.id, id));

    // Audit log
    await db.insert(auditLogs).values({
      actorId: (req as any).user?.id,
      actorType: "admin",
      action: "verify_driver",
      meta: { driverId: id, verified },
    });

    res.json({ success: true, verified });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Block/Unblock Driver
router.patch("/delivery-partners/:id/block", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { action, reason } = req.body;

    const status = action === "block" ? "blocked" : "active";
    await db
      .update(deliveryPartners)
      .set({
        status,
        updatedAt: new Date(),
      })
      .where(eq(deliveryPartners.id, id));

    // Audit log
    await db.insert(auditLogs).values({
      actorId: (req as any).user?.id,
      actorType: "admin",
      action: action === "block" ? "block_driver" : "unblock_driver",
      meta: { driverId: id, reason },
    });

    res.json({ success: true, status });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Reset Password
router.post("/delivery-partners/:id/reset-password", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const newPassword = Math.random().toString(36).slice(-8);
    const passwordHash = await bcrypt.hash(newPassword, 12);

    await db
      .update(deliveryPartners)
      .set({
        passwordHash,
        updatedAt: new Date(),
      })
      .where(eq(deliveryPartners.id, id));

    // Audit log
    await db.insert(auditLogs).values({
      actorId: (req as any).user?.id,
      actorType: "admin",
      action: "reset_password",
      meta: { driverId: id },
    });

    res.json({
      success: true,
      tempPassword: newPassword,
      message: "New password generated. Share securely with driver.",
    });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Assign Orders to Driver
router.post("/delivery-partners/:id/assign-orders", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { orderIds } = req.body;

    const assignments = [];
    for (const orderId of orderIds) {
      const assignment = await db
        .insert(driverAssignments)
        .values({
          orderId,
          deliveryPartnerId: id,
          assignedBy: (req as any).user?.id,
          status: "assigned",
        })
        .returning();
      assignments.push(assignment[0]);
    }

    // Audit log
    await db.insert(auditLogs).values({
      actorId: (req as any).user?.id,
      actorType: "admin",
      action: "assign_orders",
      meta: { driverId: id, orderCount: orderIds.length },
    });

    res.json({ success: true, assignments });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Update Driver Details
router.put("/delivery-partners/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { zone, vehicleType, licenseNumber, address } = req.body;

    await db
      .update(deliveryPartners)
      .set({
        zone,
        vehicleType,
        licenseNumber,
        address,
        updatedAt: new Date(),
      })
      .where(eq(deliveryPartners.id, id));

    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

export default router;
