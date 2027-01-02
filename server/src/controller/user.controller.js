import { friendModel } from "../models/friends.model.js";
import { userModel } from "../models/user.model.js";

export const getRecommendedFriends = async (req, res) => {
  try {
    const userId = req.id;
    const currentUser = await userModel.findById(userId);
    if (!currentUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const recommendedFriends = await userModel.find({
      $and: [
        { _id: { $ne: userId } }, // excludes the current user
        { _id: { $nin: currentUser.friends } }, // excludes existing friends
        { isOnboarded: true },
      ],
    });

    return res.status(200).json({
      success: true,
      message: "Successfully get recommended friends",
      recommendedFriends,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getMyFriends = async (req, res) => {
  try {
    const userId = req.id;

    const user = await userModel
      .findById(userId)
      .select("friends")
      .populate({ path: "friends" });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Successfully get all the friends",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const sendFriendRequest = async (req, res) => {
  try {
    const userId = req.id; // sender
    // console.log(userId);
    const { recipientId } = req.params; // receiver
    // console.log("recipientId is ", recipientId);

    // prevent sending request to me
    if (userId === recipientId) {
      return res.status(400).json({
        message: "You can't send request to yourself",
      });
    }

    // check whether the user is present or not in the db
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(400).json({
        message: "User can't found",
      });
    }

    // check whether the recipient is present or not in the db
    const recipient = await userModel.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: "Recipient is not found",
      });
    }

    // check if we are already friend
    if (user.friends.includes(recipientId)) {
      return res.status(400).json({
        message: "We are already friends",
      });
    }

    // check if there is a existing request
    const existing = await friendModel.findOne({
      $or: [
        { sender: recipientId, recipient: userId },
        { sender: userId, recipient: recipientId },
      ],
    });

    if (existing) {
      return res.status(400).json({
        message: "An existing request is already there",
      });
    }

    const createRequest = await friendModel.create({
      sender: userId, // here the sender is the currentUser
      recipient: recipientId,
    });

    return res.status(201).json({
      success: true,
      message: "Friend request has been created",
      createRequest,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const acceptFriendRequest = async (req, res) => {
  try {
    // Now, see from receiver point of view
    const userId = req.id; // receiver
    // console.log("userId ", userId);

    const { recipientId } = req.params;
    // console.log("recipientId ", recipientId);

    // check the recipient exists or not in the db
    const recipient = await userModel.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: "Recipient could't found",
      });
    }

    // check actually a friend req is there or not
    const friendReq = await friendModel.findOne({ recipient: recipientId }); // returns a document
    if (!friendReq) {
      return res.status(404).json({
        message: "Friend request is not found",
      });
    }

    // check the recipient is actually recipient or not or verify that the logged-in user is the RECIPIENT
    if (userId.toString() !== recipientId) {
      return res.status(403).json({
        message: "You are not authorize to accept this request",
      });
    }

    friendReq.status = "accepted";
    await friendReq.save();

    // add the recipientId to the sender friend list
    await userModel.findByIdAndUpdate(friendReq.sender, {
      $addToSet: { friends: friendReq.recipient },
    });

    // add the senderId to the recipientId friend list
    await userModel.findByIdAndUpdate(friendReq.recipient, {
      $addToSet: { friends: friendReq.sender },
    });

    return res.status(200).json({
      success: true,
      message: "Friend request has been accepted",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getFriendrequests = async (req, res) => {
  try {
    const currentUserId = req.id; // recipient
    // console.log(currentUserId);

    const showAllFriendReq = await friendModel
      .find({
        recipient: currentUserId, // receiver's view
        status: "pending",
      })
      .populate(
        "sender",
        "fullName nativeLanguage learningLanguage profilePic",
      );

    const acceptedFriendReqMsg = await friendModel
      .find({
        sender: currentUserId, // sender's view
        status: "accepted",
      })
      .populate("recipient", "fullName profilePic");

    return res.status(200).json({
      success: true,
      showAllFriendReq,
      acceptedFriendReqMsg,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getOutGoingReq = async (req, res) => {
  try {
    const currentUserId = req.id;

    const getOutGoingReq = await friendModel
      .find({
        sender: currentUserId,
        status: "pending",
      })
      .populate(
        "recipient",
        "fullName profilePic bio nativeLanguage learningLanguage location",
      );

    return res.status(200).json({
      success: true,
      getOutGoingReq,
    });
  } catch (error) {
    console.log(error);
    return res.status(200).json({
      success: false,
      message: "Internal Server error",
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const userId = req.id;
    const { name, email } = req.body.data ? JSON.parse(req.body.data) : {};
    // console.log(name, email);

    const image = req.file;
    // console.log("image from BE ", image);

    const missingFields = [!name && name, !email && email].filter(Boolean);

    if (!name || !email) {
      return res.status(404).json({
        success: false,
        message: "All fields are required",
        missingFields,
      });
    }

    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Could not find the User",
      });
    }
    
    const updatedData = {
      fullName: name,
      email: email,
      ...(req.file && {
        profilePic: `http://localhost:3000/uploads/${req.file.filename}`,
      }), // if image then update profilePic
    };

    const updatedUser = await userModel
      .findByIdAndUpdate(userId, updatedData, { new: true })
      .select("-password");

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      updatedUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};
