const express = require('express'); 
const morgan = require("morgan");
const dotenv = require('dotenv');
const postRoute = require('./routes/post');
const userRoute = require('./routes/user');
const uploadRoute = require('./routes/image');
const userroute1 = require("./routes/userroute");
const session = require("express-session");
const app = express();
dotenv.config();

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(morgan("dev"));
app.use('/uploads',express.static('uploads'));

//session
app.use(session({
    secret: "my secret key",
    saveUninitialized :true,
    resave: false
}))
app.use((req,res,next) => {
    res.locals.message = req.session.message;
    delete req.session.message;
    next();
})

app.use("", userroute1);

app.use("/image",uploadRoute);
app.use("/post", postRoute);
app.use("/user", userRoute);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: err.message, stack: err.stack });
});

const PORT = process.env.PORT || 8000;
// console.log(process.env.PORT);
app.listen(PORT);