import express from "express";
import { isAuthenticated } from "./../utils/isAuthenticated.js";
import {
  login,
  register,
  logout,
  onboard,
  getUser,
} from "../controller/auth.controller.js";

const route = express.Router();

route.post("/register", register);
route.post("/login", login);
route.post("/logout", logout);

route.post("/onboarding", isAuthenticated, onboard);

route.get("/me", isAuthenticated, getUser);

export default route;
