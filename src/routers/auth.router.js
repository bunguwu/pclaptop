// login
// register
const express = require('express')
const router = express.Router()
// định tuyến đường dẫn mà người dùng cần tới
const authController = require('../controllers/auth.controller');

// GET form đăng ký
router.get('/register', (req, res) => {
  res.render('register'); // view: register.hbs
});

// POST đăng ký
router.post('/register', authController.register);

// GET form đăng nhập
router.get('/login', (req, res) => {
  res.render('login'); // view: login.hbs
});

// POST đăng nhập
router.post('/login', authController.login);

// Đăng xuất
router.get('/logout', authController.logout);

module.exports = router;
/*
const { login, register } = require('../controllers/auth.controller')
// client -> router -> controller <- model
router.post('/login', async(req, res) => {
    console.log(req.body)
    // controller
    // fetch('/..', { body: {username: .. , password: ..} })
    const username = req.body.username
    const password = req.body.password
    const result = await login(username, password)
    // 401
    console.log(result)
    if(result.statusCode == 401) {
        res.redirect('/login')
    }
    else if(result.statusCode == 400) {
        res.render('login', {message: result.message})
    }
    else if(result.statusCode == 200) {
        // truy cập tới request.session và lưu người dùng
        // lưu phiên đăng nhập của người dùng | mã hóa thông tin của người dùng -> server
        req.session.user = result.user
        res.redirect('/todo')
    }
})


router.post('/register', async(req, res) => {
    // lấy ra thông tin từ client
    const username = req.body.username
    const password = req.body.password
    // validate: username: password
    if(!username) return res.redirect('/register')
    const result = await register(username, password) //goi controller de su dung
    // register controller
    if(result.statusCode == 400) {
        res.render('register', {message: result.message})
    }
    else if(result.statusCode == 201) {
        res.render('register', {user: result.user})
        res.redirect('/login')
    }
})
// CREATE / UPDATE / DELETE / READ

router.post('/logout', (req, res) => {
    req.session.user = null
})

module.exports = router
*/