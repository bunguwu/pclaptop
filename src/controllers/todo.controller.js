const todoModel = require("../models/todo.model");

// Lấy tất cả Todo theo userId trong session
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await todoModel.find({ userId: req.session.userId });
    res.render('todo', { todos });
  } catch (err) {
    res.status(500).send('Lỗi server');
  }
};

// Tạo mới Todo
exports.createTodo = async (req, res) => {
  try {
    await todoModel.create({
      title: req.body.title,
      userId: req.session.userId,
    });
    res.redirect('/todo');
  } catch (err) {
    res.status(500).send('Lỗi khi tạo todo');
  }
};
// Xóa Todo
exports.deleteTodo = async (req, res) => {
  try {
    await todoModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId, // chỉ xóa nếu thuộc về user này
    });
    res.redirect('/todo');
  } catch (err) {
    res.status(500).send('Lỗi khi xóa todo');
  }
};

