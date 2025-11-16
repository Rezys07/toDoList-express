const express = require("express");
const routes = require("./routes/routes.js");
const app = express();
const path = require("path");
const PORT = 3000;

app.set("view engine" , "ejs");
app.set("views" , "./views");
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname,  "public")));
app.use(routes);

app.listen(PORT , () => console.log(`http://localhost:${PORT}`));