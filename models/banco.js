const { Sequelize, DataTypes } = require("sequelize");

class Banco {
    constructor() {
        this.db = null;
        this.tabelaSimples = null;
        this.connected = false;
    }

    async connect() {
        try {
            if (this.connected) return this.db;
            
            this.db = new Sequelize({
                dialect: "sqlite",
                storage: "database.sqlite",
                logging: false
            });

            await this.db.authenticate();
            this.connected = true;
            console.log("✅ Conectado com SQLite");
            return this.db;
        } catch(err) {
            console.log("❌ Erro ao conectar:", err); 
            throw err;
        }
    }

    async createTable() {
        if(!this.db) await this.connect();

        this.tabelaSimples = this.db.define("taskTable", {
            taskName: {
                type: DataTypes.STRING,
                allowNull: false
            }
        });

        await this.tabelaSimples.sync({ force: false }); 
        console.log("✅ Tabela verificada/criada");
        return this.tabelaSimples; 
    }

    async insertInto(name) {
        if (!this.tabelaSimples) {
            await this.createTable();
        }
    
        try {
            const result = await this.tabelaSimples.create({
                taskName: name
            });
            console.log(`✅ Tarefa "${name}" inserida com ID: ${result.id}`);
            return result;
        } catch (error) {
            console.error("❌ Erro ao inserir tarefa:", error);
            throw error;
        }
    }

    async selectAll() {
        if (!this.tabelaSimples) {
            await this.createTable();
        }
        const tasks = await this.tabelaSimples.findAll({
            order: [['id', 'ASC']]
        });
        console.log(`📋 Encontradas ${tasks.length} tarefas`);
        return tasks;
    }

    async deleteTask(id) {
        try {
            if (!this.tabelaSimples) {
                await this.createTable();
            }
            
            const taskId = parseInt(id);
            console.log(`🗑️ Tentando deletar tarefa ID: ${taskId}`);
            
            if (isNaN(taskId)) {
                throw new Error(`ID inválido: ${id}`);
            }
            
            const result = await this.tabelaSimples.destroy({
                where: { id: taskId }
            });
            
            console.log(`✅ ${result} tarefa(s) deletada(s)`);
            
            if (result === 0) {
                throw new Error(`Tarefa com ID ${taskId} não encontrada`);
            }
            
            return result;
        } catch(error) {
            console.error(`❌ Erro ao deletar tarefa ${id}:`, error.message);
            throw error;
        }
    }
}

module.exports = Banco;