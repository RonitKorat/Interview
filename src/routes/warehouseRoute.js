import express from "express";
import {
  addProducts,
  createWarehouse,
  getWarehouses,
} from "../controllers/warehouseController.js";

const router = express.Router();

router.post("/create_location", createWarehouse);
router.get("/warehouse/tree", getWarehouses);

router.post("/transaction/receipt", addProducts);
export default router;
