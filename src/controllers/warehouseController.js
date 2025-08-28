import Warehouse from "../models/warehouse.js";
import Product from "../models/products.js";
export const createWarehouse = async (req, res) => {
  try {
    const { location_code, parent_location_code } = req.body;
    let warehousetype = "warehouse";
    if (parent_location_code != null) {
      warehousetype = "storage";
    }

    const data = { location_code, parent_location_code, warehousetype };

    const checkvalid = await Warehouse.find({
      location_code: parent_location_code,
    });

    console.log(checkvalid);

    if (!checkvalid) {
      return res.status(400).json({
        success: true,
        message: "Location is not created due to warehouse not present",
      });
    }

    const warehouse = await Warehouse.create(data);

    res.status(200).json({
      success: true,
      message: "Location created successfully",
      warehouse,
    });
  } catch (error) {
    console.log("error ", error);
    res.status(500).json({ success: false, data: error });
  }
};

export const getWarehouses = async (req, res) => {
  try {
    const { query } = req.query;

    const result = await Warehouse.find({
      location_code: { $regex: query, $options: "i" },
    });

    const warehouse = await Warehouse.find({ location_code: query });
    const data = { warehouse, childs: result };
    res.status(200).json({ success: true, data: data });
  } catch (error) {
    res.status(500).json({ success: false, data: error });
  }
};

export const addProducts = async (req, res) => {
  const data = req.body;

  data.products.forEach(async (teacher) => {
    for (let value in teacher) {
      if (value === "location_code") {
        console.log(`${teacher[value]}`);
        if (`${teacher[value]}`.startsWith(data.warehouse_code)) {
          const tmp = await Product.create(teacher);
          continue;
        } else {
          return res.status(400).json({
            success: false,
            message: "Location Doesn’t belong to a specific warehouse",
          });
        }
      }
    }
  });

  return res
    .status(200)
    .json({ success: true, message: "Products added successfully" });
};
