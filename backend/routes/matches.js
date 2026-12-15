const express = require("express");
const Match = require("../models/Match");

const router = express.Router();


// 取得全部約戰
router.get("/", async (req, res) => {
  try {

    const matches = await Match.find();

    res.json(matches);

  } catch (error) {

    res.status(500).json({
      message: "取得資料失敗"
    });

  }
});


// 最新約戰
router.get("/latest", async (req, res) => {

  try {

    const matches =
      await Match.find()
      .sort({ _id: -1 })
      .limit(3);

    res.json(matches);

  } catch (error) {

    res.status(500).json({
      message: "取得資料失敗"
    });

  }
});


// 建立約戰
router.post("/", async (req, res) => {

  try {

    const match =
      await Match.create(req.body);

    res.status(201).json(match);

  } catch (error) {

    res.status(500).json({
      message: "建立失敗"
    });

  }
});


// 修改約戰
router.put("/:id", async (req, res) => {

  try {

    const match =
      await Match.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true
        }
      );

    res.json(match);

  } catch (error) {

    res.status(500).json({
      message: "修改失敗"
    });

  }
});


// 刪除約戰
router.delete("/:id", async (req, res) => {

  try {

    await Match.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "刪除成功"
    });

  } catch (error) {

    res.status(500).json({
      message: "刪除失敗"
    });

  }
});

module.exports = router;