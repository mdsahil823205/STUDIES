import "dotenv/config";
import express, { response } from "express";
import connectDB from "./config/dbConnect.js";
import userModel from "./models/userModel.js";

const app = express();
app.use(express.json());
connectDB();

app.get("/", (req, res) => {
  res.send("i am started");
});
// BASIC CRUD USING MONGODB DATABASE
// post Method to create a new user
app.post("/create-user", async (req, res) => {
  const { name, age } = req.body;
  const create = await userModel.create({ name, age });
  res.status(201).json({
    message: "user is created",
    create,
  });
});

// Get Method to retrieve all users
app.get("/get-user", async (req, res) => {
  const get = await userModel.find();
  res.status(200).json({
    message: "users retrieved",
    get,
  });
});
// Get Method to retrieve a single user by ID
app.get("/get-single", async (req, res) => {

  const { id } = req.query;
  const user = await userModel.findById(id);

  res.status(200).json({
    message: "User retrieved",
    user,
  });

});

// update Method to update a user by ID
app.put("/update-user", async (req, res) => {
  const { id } = req.query;
  const { name, age } = req.body;

  const user = await userModel.findByIdAndUpdate(id, { name, age }, { new: true });

  res.status(200).json({
    message: "User updated",
    user,
  });
});

// delete method delete single user by id
app.delete("/delet-single-user", async (req, res) => {
  const { id } = req.query
  const deleteUser = await userModel.findByIdAndDelete(id)
  res.status(201).json({
    message: "user deleted",
    deleteUser
  })
})

// delete all user
app.delete("/delet-all", async (req, res) => {
  const deleteUser = await userModel.deleteMany()
  res.status(201).json({
    message: "all user deleted",
    deleteUser
  })
})
app.listen(process.env.PORT || 3000, () => {
  console.log(`server is running on port ${process.env.PORT || 3000}`);
});
