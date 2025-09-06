// thư viện
const express = require('express')
const { engine } = require('express-handlebars')
const session = require('express-session')
const connectDatabase = require('./src/models/init.database')

const i18n = require('i18n');
// router
const userRouter = require('./src/routers/user.router')
const authRouter = require('./src/routers/auth.router')
const todoRouter = require('./src/routers/todo.router')

// tạo ứng dụng express
const app = express()

// Middlewares xử lý body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session (chỉ khai báo 1 lần)
app.use(
  session({
    secret: "super-secret-key", // 🔑 bạn chỉ cần 1 secret là đủ
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // ⚠️ để false khi chạy localhost
  })
);
// cài đặt engine HTML
app.engine('hbs', engine({
  extname: 'hbs',
  defaultLayout: 'main',   // layout mặc định
  layoutsDir: './src/views/layouts' // thư mục chứa layout
}));

app.set('view engine', 'hbs');
app.set('views', './src/views')

//static file
app.use(express.static('./public'))

// Cấu hình i18n
i18n.configure({
  locales: ['en', 'vi'], // Các ngôn ngữ hỗ trợ
  directory: __dirname + '/locales', // Nơi lưu file JSON ngôn ngữ
  defaultLocale: 'vi',
  cookie: 'lang', // Tên cookie lưu ngôn ngữ
  queryParameter: 'lang' // Cho phép đổi ngôn ngữ qua URL ?lang=en
});

app.use(i18n.init);

// Middleware để gọi trực tiếp {{__ 'key'}} trong view
app.use((req, res, next) => {
  res.locals.__ = res.__;
  next();
});

app.use("/", userRouter)
app.use('/todo', todoRouter)
app.use("/auth", authRouter)
// localhost:3000/auth/login
// localhost:3000/auth/register

// client*  | -> router -> controler <- model *
connectDatabase()
// arrow function: ngắn hơn
app.listen(3000, () => {
  console.log("Express application is running | port: 3000")
})
// chạy trên cổng 3000: 