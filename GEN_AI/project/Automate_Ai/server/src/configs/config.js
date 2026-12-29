import dotenv from "dotenv";
dotenv.config();

const config = {
  MONGO_SECRET: process.env.MONGO_URI,
  PORT_SECRET: process.env.PORT,
  EMAIL_PASS: process.env.EMAIL_PASS,
  EMAIL_USER: process.env.EMAIL_USER,
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
};
if (!config.MONGO_SECRET) {
  throw new Error("Please provide MONGO_SECRET");
}
if (!config.PORT_SECRET) {
  throw new Error("Please provide PORT_SECRET");
}
if (!config.EMAIL_PASS) {
  throw new Error("Please provide EMAIL_PASS");
}
if (!config.EMAIL_USER) {
  throw new Error("Please provide EMAIL_USER");
}
if (!config.ACCESS_TOKEN_SECRET) {
  throw new Error("Please provide ACCESS_TOKEN_SECRET");
}
if (!config.REFRESH_TOKEN_SECRET) {
  throw new Error("Please provide REFRESH_TOKEN_SECRET");
}
if (!config.GOOGLE_CLIENT_ID) {
  throw new Error("Please provide GOOGLE_CLIENT_ID");
}
if (!config.GOOGLE_CLIENT_SECRET) {
  throw new Error("Please provide GOOGLE_CLIENT_SECRET");
}
export default config;
