import express from "express";
import { isAuthenticated } from "../utils/isAuthenticated.js";
import {
  getRecommendedFriends,
  getMyFriends,
  sendFriendRequest,
  acceptFriendRequest,
  getFriendrequests,
  getOutGoingReq,
} from "../controller/user.controller.js";

const router = express.Router();

// apply isAuthenticated middleware to all the routes
router.use(isAuthenticated);

router.get("/getrecommendedfriends", getRecommendedFriends);
router.get("/getmyfriends", getMyFriends);

router.post("/send-friend-request/:recipientId", sendFriendRequest);
router.put("/accept-friend-request/:recipientId/accept", acceptFriendRequest);

router.get("/get-friend-request", getFriendrequests);
router.get("/get-outgoing-friend-request", getOutGoingReq);

export default router;
