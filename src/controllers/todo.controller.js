const { Types } = require('mongoose')
const todoModel = require('../models/todo.model')
// READ
// runtime error: int, string
//router -> controller <- model
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.session.userId });
    res.render('todo', { todos });
  } catch (err) {
    res.status(500).send('Lỗi server');
  }
};

// Lấy tất cả Todo theo userId trong session
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.session.userId });
    res.render('todo', { todos });
  } catch (err) {
    res.status(500).send('Lỗi server'); 
  }
};

// Tạo mới Todo
exports.createTodo = async (req, res) => {
  try {
    await Todo.create({
      title: req.body.title,
      userId: req.session.userId
    });
    res.redirect('/todo');
  } catch (err) {
    res.status(500).send('Lỗi khi tạo todo');
  }
};
// DELETE
exports.deleteTodo = async (req, res) => {
  try {
    await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId // chỉ xóa nếu thuộc về user này
    });
    res.redirect('/todo');
  } catch (err) {
    res.status(500).send('Lỗi khi xóa todo');
  }
};

