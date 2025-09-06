const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const DOCUMENT_NAME = "User";
const COLLECTION_NAME = "users";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true, // username là duy nhất
      trim: true, // bỏ khoảng trắng thừa
      minlength: 3,
    },
    password: {
      type: String,
      required: true,
      //minlength: 6           // để tránh pass quá ngắn
    },
    email: {
      type: String,
      required: true, // 🔴 bắt buộc nhập email
      unique: true,
      match: [/\S+@\S+\.\S+/, "Email không hợp lệ"],
    },

    role: {
      type: String,
      enum: ["user", "admin"], // chỉ nhận 2 giá trị
      default: "user",
    },
    isActive: {
      type: Boolean, // user có bị khóa hay không
      default: true,
    },
  },
  {
    collection: COLLECTION_NAME,
    timestamps: true, // tự động thêm createdAt, updatedAt
  }
);

module.exports = mongoose.model(DOCUMENT_NAME, userSchema);
