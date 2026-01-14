import express from "express";
import { isAuthenticated } from "./../utils/isAuthenticated.js";
import { getSteamToken } from "../controller/chat.controller.js";

const router = express.Router();

router.post("/token", isAuthenticated, getSteamToken);
