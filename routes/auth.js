// routes/auth.js
import express from "express";
import User from "../models/usermodel.js"; // adjust the path to your model
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/api/login", async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    // Example: find user (assuming you store password hash in DB)
    const user = await User.findOne(); // change filter for your use-case
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // compare entered password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    return res.json({ message: "Login successful 🎉" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
