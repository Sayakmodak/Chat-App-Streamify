import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config({});
import { connectDb } from "./db/db.js";
import authRoute from "./route/auth.route.js";
import userRoute from "./route/user.route.js";
import chatRoute from "./route/chat.route.js";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import path from "path";
const port = process.env.PORT;
const app = express();
connectDb();

app.use(express.json());
app.use(bodyParser.json()); // to support JSON bodies
app.use(bodyParser.urlencoded());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173", // that allows sending cookies to the FE, that allows a server to indicate any origins
    credentials: true,
  }),
);
app.use(cookieParser());

app.get("/", async (req, res) => {
  return res.status(200).json({
    message: "Hello World",
  });
});

// any file inside uploads/ is accessible over HTTP
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/auth/", authRoute);
app.use("/api/user/", userRoute);
app.use("/api/chat/", chatRoute);

app.listen(port, () => {
  console.log(`Server listening at port ${port}`);
});
