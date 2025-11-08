import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config({});
import { connectDb } from "./db/db.js";
import authRoute from "./route/auth.route.js";
import cookieParser from "cookie-parser";
const port = process.env.PORT;

const app = express();
connectDb();

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded());

app.get("/", async (req, res) => {
  return res.status(200).json({
    message: "Hello World",
  });
});

app.use("api/auth/", authRoute);

app.listen(port, () => {
  console.log(`Server listening at port ${port}`);
});
