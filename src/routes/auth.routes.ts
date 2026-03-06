import { Router } from "express";

const router = Router();

router.get("/status", (req, res) => {
  res.json({ message: "payment-service is up and running" });
});

export default router;
