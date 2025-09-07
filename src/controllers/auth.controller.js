const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
// Đăng ký
exports.register = async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).send("Mật khẩu không khớp");
    }

    const existingUser = await userModel.findOne({ username });
    if (existingUser) {
      return res.status(409).send("Tên tài khoản đã tồn tại");
    }

    const existingEmail = await userModel.findOne({ email });
    if (existingEmail) {
      return res.status(409).send("Email đã được sử dụng");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });

    req.session.userId = newUser._id;
    res.redirect("/todo"); // chuyển hướng đến trang todo
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).send("Lỗi server khi đăng ký");
  }
};

// Đăng nhập
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Tìm user theo username
    const user = await userModel.findOne({ username });
    if (!user) {
      return res.status(401).send("Sai tên tài khoản hoặc mật khẩu");
    }

    // So sánh password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send("Sai tên tài khoản hoặc mật khẩu");
    }

    // Lưu session
    req.session.userId = user._id;
    res.redirect("/todo");
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).send("Lỗi server khi đăng nhập");
  }
};

// Đăng xuất
exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/auth/login");
  });
};
