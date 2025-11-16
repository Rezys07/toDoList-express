const express = require("express");
const controller = express.Router();
const Banco = require("../models/banco");
const db = new Banco();
let allTasks;

controller.get("/"  , async (req ,res) => {
    try {
        await db.connect();
        await db.createTable();
        allTasks = await db.selectAll(); 
        res.render("todolist", { allTasks }); 
    } catch (error) {
        console.error("Erro:", error);
        res.status(500).send("Erro interno");
    }
});

controller.post("/create" , async (req , res) => {
    try {
        const { task } = req.body;
        await db.insertInto(task);
        res.redirect("/");
    } catch (error) {
        console.error("Erro:", error);
        res.status(500).send("Erro ao criar tarefa");
    }
});

controller.get("/delete/:id" , async (req , res) => {
    const { id } = req.params;
    res.render("delete", { id });
})

controller.post("/delete/:id" , async (req , res) => {
    try {
        const { id } = req.params;
        await db.deleteTask(id);
        res.redirect("/");
    } catch (error) {
        console.error("Erro ao deletar tarefa:", error);
        res.status(500).send("Erro ao deletar tarefa");
    }
})

module.exports = controller;