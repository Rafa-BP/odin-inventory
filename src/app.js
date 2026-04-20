const express = require("express")
const path = require("node:path")
const app = express()

const indexRouter = require("./routes/indexRoute")
const categoriesRouter = require("./routes/categoriesRoute")
const gamesRouter = require("./routes/gamesRoute")

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use("/category", categoriesRouter);
app.use("/games", gamesRouter);
app.use("/", indexRouter);

const PORT = process.env.port || 8080;

app.listen(PORT, (error) => 
    console.log(error)
)