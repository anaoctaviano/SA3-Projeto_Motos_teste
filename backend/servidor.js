// Imports
import express from "express";
import {fileURLToPath} from "node:url";
import { manipuladorLeads, manipuladorManutencao } from "./Manipulador/manipulador.js";

// Configurações do servidor
export const app = express();
app.use(express.json());


// Coisa nova - Fazer o Back ver o Front

// Caminho absoluto da pasta frontend
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));

// Serve arquivos estáticos da pasta frontend, como HTML, CSS e JS
app.use(express.static(pastaFront));

// urlencoded é necessário para processar dados de formulários enviados via POST
app.use(express.urlencoded({extended: true}));


// Rotas

// Rota 1 - Bem vindo - LP (Landing Page)

app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

// Rota 2 - Post do Leads

app.post("/inscrever", async (req, res) => {

    try{
        const lead = await manipuladorLeads(req.body);
        res.status(201).json({mensagem: "Cadastro realizado com sucesso!"});
    }
    catch(error){
        
        // Para o cliente
        res.status(400).json({erro: error.message});

        // Para o desenvolvedor
        console.log("erro", error);
    }
});

// Rota 3 - Post do Formulário de manutenção

app.post("/manutencao", async (req, res) => {

    try{
        const manutencao = await manipuladorManutencao(req.body);
        res.status(201).json({mensagem: "Entrada de manutenção realizada com sucesso"});
    }
    catch(error){

        // Para o cliente
        res.status(400).json({erro: error.mensagem});

        // Para o desenvolvedor
        console.log("erro", error);
    }
});

// Funções Auxiliares

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});