import express from "express";
import {
  login,
  register,
  logout,
  onboard,
} from "../controller/auth.controller.js";

const route = express.Router();

route.post("/register", register);
route.post("/login", login);
route.post("/logout", logout);
route.post("/onboarding", onboard);

export default route;
