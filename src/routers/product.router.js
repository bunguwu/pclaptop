const express = require('express')
const router = express.Router()
const Product = require("../models/product.model");

// 📦 Trang chi tiết sản phẩm
router.get("/product/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send("Không tìm thấy sản phẩm");

    res.render("product", { product });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server khi lấy chi tiết sản phẩm");
  }
});
// Trả ảnh sản phẩm
router.get("/product/image/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product && product.image && product.image.data) {
      res.contentType(product.image.contentType);
      res.send(product.image.data);
    } else {
      res.status(404).send("Không có ảnh");
    }
  } catch (err) {
    res.status(500).send("Lỗi server");
  }
});

module.exports = router;