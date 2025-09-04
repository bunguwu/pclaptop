// req -> ||
// client -> middleware -> router -> controller
// next: dùng để cho phép req tiếp tục đi tới router
const express = require('express')
const app = express()
const authMiddleware = (req, res, next) => {
    const user = req.session.userId
    if(user){
        return next()
    }
    res.redirect('/login')
}
// Middleware để truyền i18n vào view
app.use((req, res, next) => {
  res.locals.__ = res.__; // Để gọi trực tiếp {{__ 'key'}} trong Handlebars
  next();
});
module.exports = authMiddleware
// middle: xác thực đăng nhập sẽ kiểm tra nếu đăng nhập rồi thì cho đi tiếp
// đến router còn chưa thì chặn req lại