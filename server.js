// thư viện
const express = require('express')
const {engine} = require('express-handlebars')
const session = require('express-session')
const connectDatabase = require('./src/models/init.database')

const i18n = require('i18n');
// router
const userRouter = require('./src/routers/user.router')
const authRouter = require('./src/routers/auth.router')
const todoRouter = require('./src/routers/todo.router')

const app = express()

app.use(session({
    secret: 'XBI1E#BRb&lBKVr&qQbZ5bS46CM0JXEtuRNAhRCOspxZdmN@SEmFlrhNk*4h3kJ2',
    resave: false,
    saveUninitialized: false
}))
// tạo ứng dụng express
app.use(express.json())
// tạo ứng dụng express
app.use(express.urlencoded())
// cài đặt engine HTML
app.engine('hbs', engine({
  extname: 'hbs',
  defaultLayout: 'main',   // layout mặc định
  layoutsDir: './src/views/layouts' // thư mục chứa layout
}));
app.set('view engine', 'hbs');
app.set('views', './src/views')

app.use(express.static('./public'))
// Middlewares chung
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  secret: 'super-secret-key',
  resave: false,
  saveUninitialized: false
}));


// Cấu hình i18n
i18n.configure({
  locales: ['en', 'vi'], // Các ngôn ngữ hỗ trợ
  directory: __dirname + '/locales', // Nơi lưu file JSON ngôn ngữ
  defaultLocale: 'vi',
  cookie: 'lang', // Tên cookie lưu ngôn ngữ
  queryParameter: 'lang' // Cho phép đổi ngôn ngữ qua URL ?lang=en
});

app.use(i18n.init);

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