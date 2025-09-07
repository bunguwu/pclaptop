const todoModel = require("../models/todo.model");

// Lấy tất cả Todo theo userId trong session
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await todoModel.find({ userId: req.session.userId });
    res.render("todo", { todos });
  } catch (err) {
    console.error("Get todos error:", err);
    res.status(500).send("Lỗi server khi lấy todo");
  }
};

// Tạo mới Todo
exports.createTodo = async (req, res) => {
  try {
    await todoModel.create({
      title: req.body.title,
      userId: req.session.userId,
    });
    res.redirect("/todo");
  } catch (err) {
    console.error("Create todo error:", err);
    res.status(500).send("Lỗi khi tạo todo");
  }
};

// Xóa Todo
exports.deleteTodo = async (req, res) => {
  try {
    await todoModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId, // chỉ xóa nếu thuộc user này
    });
    res.redirect("/todo");
  } catch (err) {
    console.error("Delete todo error:", err);
    res.status(500).send("Lỗi khi xóa todo");
  }
};
