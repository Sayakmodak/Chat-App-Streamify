import { StreamChat } from "stream-chat";
import dotenv from "dotenv";
dotenv.config({});

const api_key = process.env.STREAM_API_KEY;
const api_secret_key = process.env.STREAM_API_SECRET;
console.log(api_key, api_secret_key);

if (!api_key || !api_secret_key) {
  console.log("STREAM API and SECRET is missing");
  throw new Error("STREAM API and SECRET is missing");
}

// using this streamClient, this ensures communicating with the Stream application
const streamClient = StreamChat.getInstance(api_key, api_secret_key);

export const upsertUsers = async (userData) => {
  try {
    // if not present create new one if present updates
    await streamClient.upsertUsers([userData]);
    return userData;
  } catch (error) {
    console.log("Error in upserting a user ", error);
  }
};

export const generateStreamToken = (userId) => {
  try {
    const userIdStr = userId.toString();
    console.log(api_key, api_secret_key);

    const createToken = streamClient.createToken(userIdStr);
    return createToken;
  } catch (error) {
    console.log("Error in generating stream token ", error);
  }
};
