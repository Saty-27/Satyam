import { Router, Request, Response } from "express";
import { db } from "../../db";
import { deliveryPartners, driverAssignments } from "../../db/schema/delivery";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();

// Driver Login
router.post("/login", async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const driver = await db.query.deliveryPartners.findFirst({
      where: eq(deliveryPartners.username, username),
    });

    if (!driver) return res.status(401).json({ error: "Invalid credentials" });
    if (driver.status === "blocked")
      return res.status(403).json({ error: "Account blocked" });

    const isPasswordValid = await bcrypt.compare(password, driver.passwordHash || "");
    if (!isPasswordValid) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: driver.id, type: "driver" },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "24h" }
    );

    res.json({ token, driver });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Get Driver Profile
router.get("/me", async (req: Request, res: Response) => {
  try {
    const driverId = (req as any).user?.id;
    const driver = await db.query.deliveryPartners.findFirst({
      where: eq(deliveryPartners.id, driverId),
    });

    if (!driver) return res.status(404).json({ error: "Driver not found" });
    if (driver.status === "blocked")
      return res.status(403).json({ error: "Account blocked" });

    res.json({ driver });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Get Today's Assignments
router.get("/assignments", async (req: Request, res: Response) => {
  try {
    const driverId = (req as any).user?.id;
    const assignments = await db
      .select()
      .from(driverAssignments)
      .where(eq(driverAssignments.deliveryPartnerId, driverId));

    res.json({ assignments });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Get Assignment Detail
router.get("/assignments/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const driverId = (req as any).user?.id;

    const assignment = await db.query.driverAssignments.findFirst({
      where: eq(driverAssignments.id, id),
    });

    if (!assignment || assignment.deliveryPartnerId !== driverId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    res.json({ assignment });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Accept Assignment
router.post("/assignments/:id/accept", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const driverId = (req as any).user?.id;

    const assignment = await db.query.driverAssignments.findFirst({
      where: eq(driverAssignments.id, id),
    });

    if (!assignment || assignment.deliveryPartnerId !== driverId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await db
      .update(driverAssignments)
      .set({
        status: "accepted",
        statusHistory: JSON.stringify([
          ...(assignment.statusHistory ? JSON.parse(assignment.statusHistory as string) : []),
          { status: "accepted", ts: new Date().toISOString(), actor: driverId },
        ]),
        updatedAt: new Date(),
      })
      .where(eq(driverAssignments.id, id));

    res.json({ success: true, status: "accepted" });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Decline Assignment
router.post("/assignments/:id/decline", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const driverId = (req as any).user?.id;

    const assignment = await db.query.driverAssignments.findFirst({
      where: eq(driverAssignments.id, id),
    });

    if (!assignment || assignment.deliveryPartnerId !== driverId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await db
      .update(driverAssignments)
      .set({
        status: "declined",
        statusHistory: JSON.stringify([
          ...(assignment.statusHistory ? JSON.parse(assignment.statusHistory as string) : []),
          { status: "declined", ts: new Date().toISOString(), actor: driverId, reason },
        ]),
        updatedAt: new Date(),
      })
      .where(eq(driverAssignments.id, id));

    res.json({ success: true, status: "declined" });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Update Assignment Status (picked_up, out_for_delivery, delivered)
router.patch("/assignments/:id/status", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const driverId = (req as any).user?.id;

    const assignment = await db.query.driverAssignments.findFirst({
      where: eq(driverAssignments.id, id),
    });

    if (!assignment || assignment.deliveryPartnerId !== driverId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const updateData: any = {
      status,
      notes,
      statusHistory: JSON.stringify([
        ...(assignment.statusHistory ? JSON.parse(assignment.statusHistory as string) : []),
        { status, ts: new Date().toISOString(), actor: driverId },
      ]),
      updatedAt: new Date(),
    };

    if (status === "delivered") {
      updateData.completedAt = new Date();
    }

    await db.update(driverAssignments).set(updateData).where(eq(driverAssignments.id, id));

    res.json({ success: true, status });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

// Get Earnings Summary
router.get("/earnings", async (req: Request, res: Response) => {
  try {
    const driverId = (req as any).user?.id;

    const assignments = await db
      .select()
      .from(driverAssignments)
      .where(eq(driverAssignments.deliveryPartnerId, driverId));

    const completed = assignments.filter((a) => a.status === "completed").length;
    const totalEarnings = completed * 50; // Mock: ₹50 per delivery

    res.json({
      totalDeliveries: completed,
      totalEarnings,
      averageEarningsPerDay: totalEarnings / 30, // Mock avg
    });
  } catch (error) {
    res.status(400).json({ error: String(error) });
  }
});

export default router;
