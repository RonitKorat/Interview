import mongoose from "mongoose";

export const connect = async () => {
  try {
    const connectdb = await mongoose.connect(process.env.MONGO_URL);
    console.log("connected with database");
  } catch (error) {
    console.log("error in connection", error);
  }
};
