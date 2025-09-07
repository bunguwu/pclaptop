const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const Product = require("../models/product.model");
const router = express.Router();

router.get("/dang-nhap", (req, res) => {
  res.render("home");
});

router.get("/chua-dang-nhap", (req, res) => {
  // request | 1: yêu cầu người dùng
  // response | 2: tín hiệu trả về

  //name được lấy từ database
  res.render("home");
});
router.get("/index", (req, res) => {
  res.render("index");
});
router.get("/blank", (req, res) => {
  res.render("blank");
});

// 🛒 Trang hiển thị toàn bộ sản phẩm (store)
router.get("/store", async (req, res) => {
  try {
    const products = await Product.find();
    res.render("store", { products });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server khi lấy sản phẩm");
  }
});

router.get("/about", (req, res) => {
  res.render("about");
});
router.get("/contact", (req, res) => {
  res.render("contact");
});
router.get("/user", (req, res) => {
  res.render("user");
});
router.get("/login", (req, res) => {
  res.render("login");
});

router.get("/register", (req, res) => {
  res.render("register");
});

router.get("/", (req, res) => {
  res.render("index", { title: "Trang chủ" }); // home.hbs
});

// req.session.user
// middleware: client -> middleware: kiểm tra đăng nhập người dùng | thay đổi req.client -> router
// Kiểm tra phiên đăng nhập của người dùng
// C1: viết middleware tới đằng trước function của router
// CRUD

router.get("/check-out", (req, res) => { });
router.get("/cart", (req, res) => { });

// key: "không ai biết được" -> mã hóa
module.exports = router;
