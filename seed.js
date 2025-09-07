// seed.js
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const Product = require("./src/models/product.model"); // model sản phẩm
mongoose.connect("mongodb+srv://minhcanoscgamer:buronkanzaki123@myapp.mqnuz24.mongodb.net/web_data", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("✅ Kết nối MongoDB thành công"))
    .catch(err => console.error("❌ Lỗi kết nối:", err));
async function seedProducts() {
    try {
        // Xóa dữ liệu cũ (nếu có)
        await Product.deleteMany({});
        console.log("🗑 Xóa dữ liệu cũ xong!");

        // Đọc ảnh mẫu từ thư mục /public/img
        const imgPath = path.join(__dirname, "public/img/product01.png");
        const imgData = fs.readFileSync(imgPath);

        // Tạo sản phẩm mẫu
        const products = [
            {
                name: "Laptop Gaming",
                category: "Laptop",
                price: 1500,
                imageUrl: "/img/product02.png"
            },
            {
                name: "PC Văn Phòng",
                category: "PC",
                price: 700,
                imageUrl: "/img/product02.png"
            },
            {
                name: "Chuột Logitech",
                category: "Phụ kiện",
                price: 25,
                imageUrl: "/img/product02.png"
            }
        ];

        await Product.insertMany(products);
        console.log("✅ Seed dữ liệu thành công!");

        mongoose.connection.close();
    } catch (err) {
        console.error("❌ Lỗi seed dữ liệu:", err);
    }
}

seedProducts();
