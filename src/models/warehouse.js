import mongoose from "mongoose";

const warehouseSchema = new mongoose.Schema({
  location_code: { type: String, require: true },
  parent_location_code: { type: String, default: null },
  warehousetype: { type: String },
});

const warehouse = mongoose.model("Warehouse", warehouseSchema);

export default warehouse;
