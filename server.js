import express from "express";
import dotenv from "dotenv";
import { connect } from "./src/config/db.js";

dotenv.config();

const app = express();

app.use(express.json());

import router from "./src/routes/warehouseRoute.js";
app.use("/api", router);

connect();
app.listen(process.env.PORT, () => {
  console.log("server is running");
});
