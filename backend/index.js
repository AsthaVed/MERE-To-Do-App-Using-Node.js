import express from "express";
// Express helps you create a server and build APIs easily
// Think of Express as a tool to handle requests (like GET, POST, PUT, DELETE)
import dotenv from "dotenv";
import connectDB from "./config/dbconfig.js";
import Todo from "./models/todoModel.js";
import User from "./models/userModels.js";
import cors from "cors";
import jwt, { decode } from "jsonwebtoken";
import cookieParser from "cookie-parser";

dotenv.config();
// To .env file ke values process.env me store ho jati hain.
connectDB();

const app = express();
// app is your server instance
// It gives you functions like app.get(), app.post(), etc.

app.use(express.json());
// jo bhi data hum form or api se get krte h vo directly nhi kr skte soo we need to use middleware
// console.log('📁 Collection Names:', Todo.collection.name);
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());

app.post("/add-task", verifyJWTToken, async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    res.status(200).json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/signup", async (req, res) => {
  try {
    console.log(req.body);
    // const signup = await signup.create(req.body)
    // res.status(200).json(signup)
    const userData = req.body;
    // console.log(userData)
    const sign = await User.create(req.body);
    if (userData.email && userData.password && userData.name) {
      jwt.sign(userData, "google", { expiresIn: "5d" }, (error, token) => {
        console.log(token);
        res.status(200).json({
          success: true,
          msg: "SignUp Successfull!",
          token,
        });
      });
    } else {
      res.status(200).json({
        success: false,
        msg: "Enter all the fields.",
      });
    }
  } catch (err) {
    res.status(500).json({
      msg: err.message,
      success: false,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    console.log(req.body);
    const userData = req.body;
    if (userData.email && userData.password) {
      const user = await User.findOne({ email: userData.email });

      if (!user) {
        return res.status(400).json({
          success: false,
          msg: "User not found",
        });
      }

      // ✅ Match password
      if (user.password !== userData.password) {
        return res.status(400).json({
          success: false,
          msg: "Incorrect password",
        });
      }

      jwt.sign(userData, "google", { expiresIn: "5d" }, (error, token) => {
        console.log(token);

        res.status(200).json({
          success: true,
          msg: "Login successful",
          token,
        });
      });
    } else {
      res.status(200).json({
        success: false,
        msg: "Enter all the fields.",
      });
    }
  } catch (err) {
    res.status(500).json({
      message: err.message,
      success: false,
    });
  }
});

app.get("/tasks", verifyJWTToken, async (req, res) => {
  try {
    const tasks = await Todo.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete("/delete/:id", verifyJWTToken, async (req, res) => {
  const id = req.params.id;
  try {
    await Todo.findByIdAndDelete(id);
    res.status(200).json({ message: "Task Delete" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// for update functionality
app.get("/task/:id", verifyJWTToken, async (req, res) => {
  const id = req.params.id;
  try {
    const result = await Todo.findById(id); //findOne or findById
    if (!result) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put("/update-task/:id", verifyJWTToken, async (req, res) => {
  try {
    const task = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({msg: "Update Task Successfully!", success: true});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete("/delete-all", verifyJWTToken, async (req, res) => {
  try {
    const { selectedIds } = req.body;
    // Delete all tasks whose _id is in selectedIds array
    await Todo.deleteMany({ _id: { $in: selectedIds } });
    // console.log("seletedIds", seletedIds)
    res.status(200).json({ message: "Selected tasks deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//test api
app.get("/", (req, res) => {
  res.send({
    message: "Basic api done",
    success: true,
  });
});
// This line creates a GET API route for the URL
// "/" means home route
// (req, res) — request and response objects
// res.send({...}) sends JSON response to browser / Postman
function verifyJWTToken(req, res, next) {
  console.log("verifyJWTToken", req.cookies["token"]);
  const token = req.cookies["token"];
  jwt.verify(token, "google", (error, decoded) => {
    if (error) {
      return res.send({ msg: "invalid token", success: false });
    }
    next();
    console.log(decoded);
  });
}

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
// Starts server on port 5000
// So your API will run at

// browser me ek feature hota h if ek website dusri website ko request krti h toh cors issue aayega because of security
// npm i cors
