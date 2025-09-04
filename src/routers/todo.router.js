const express = require('express')
const router = express.Router()
const todoController = require('../controllers/todo.controller')
const authMiddleware = require('../middlewares/auth.middleware')

//router.get('/', todoController.findAllTodo); view -> router
module.exports = router
router.use(authMiddleware);
/**
 * => Bất kỳ request nào vào / todo/* đều phải login trước
 */
router.use(authMiddleware);

/**
 * GET /todo
 * -> Hiển thị danh sách todos của user đang đăng nhập
 */
router.get('/',  todoController.getAllTodos, async (req, res) => {
    const userId = req.session.user._id
    // lấy tất cả todo đang có, và đưa và res
    const result = await todoController.findAllTodo(userId)
    res.render("todo", { todos: result })
})


/**
 * POST /todo/create
 * -> Tạo todo mới cho user hiện tại
 */
router.post('/create', todoController.createTodo);

/**
 * POST /todo/delete/:id
 * -> Xóa todo theo id (chỉ xóa nếu thuộc user hiện tại)
 */
router.post('/delete/:id', todoController.deleteTodo);

module.exports = router;


/*router.get('/', todoController.getTodos);
// READ
router.get('', authMiddleware, async (req, res) => {
    const userId = req.session.user._id
    // lấy tất cả todo đang có, và đưa và res
    const result = await todoController.findAllTodo(userId)
    res.render("todo", { todos: result })
})


//CREATE

router.post('/create', authMiddleware, async (req, res) => {
    //req.body.title
    //req.session.user.userId
    const title = req.body.title
    const userId = req.session.user._id
    // validate: title != null ||
    const result = await todoController.createTodo(title, userId)
    //controller: xử lý việc tạo mới
    res.redirect('/todo')
})
//UPDATE

//DELETE
router.delete('/delete/:id', authMiddleware, async (req, res) => {
    const todoId = req.params.id
    // console.log(todoId)
    // controller: xử lý việc xóa todo
    const result = await todoController.deleteTodo(todoId)
    if (result.statusCode == 200) {
        res.json({ message: "Delete successfully" })
    }
    else {
        res.status(400).json({ message: "Delete failed" })
    }
})*/
