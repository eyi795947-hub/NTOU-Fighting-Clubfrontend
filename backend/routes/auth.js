const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {

    const { username, password } = req.body;

    const existingUser =
      await User.findOne({ username });

    if (existingUser) {
      return res.status(400).json({
        message: "帳號已存在"
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user =
      await User.create({
        username,
        password: hashedPassword
      });

    res.status(201).json({
        message: "註冊成功"
    });

  } catch (error) {

    res.status(500).json({
        message: "伺服器錯誤"
    });

  }
});

router.post("/login", async (req, res) => {

  try {

    const { username, password } = req.body;

    const user =
      await User.findOne({ username });

    if (!user) {

      return res.status(400).json({
        message: "帳號不存在"
      });

    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {

      return res.status(400).json({
        message: "密碼錯誤"
      });

    }

    res.json({
      message: "登入成功",
      userId: user._id
    });

  } catch (error) {

    res.status(500).json({
      message: "伺服器錯誤"
    });

  }
});

module.exports = router;