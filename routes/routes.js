const express = require("express");
const routes = express.Router();
const todoController = require("../controller/todoController.js");

routes.use(todoController);

module.exports = routes